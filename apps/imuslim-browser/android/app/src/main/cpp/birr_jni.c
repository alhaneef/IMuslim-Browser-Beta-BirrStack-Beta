/*
 * birr_jni.c — JNI host binding QuickJS to the Android platform for
 * IMuslim Browser (Edition A).
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * This is the ONLY JS VM host of the Android shell. There is no WebView and
 * no android.webkit involvement anywhere: QuickJS is vendored upstream C
 * (see QUICKJS-VENDOR.md; the CI clones upstream and applies nothing) and
 * this wrapper exposes exactly one capability surface to the engine bundle
 * and the app bundle:
 *
 *   globalThis.__birrNativeHost (raw functions, built by birr_jni.c):
 *     httpFetch(url, optionsJson) -> Promise   (platform audited TLS via
 *                                               HttpURLConnection, resolved by
 *                                               nativeResolveFetch)
 *     now(), log(msg), patch(json), event(name, payloadJson)
 *     storageGet/Set/Delete/Keys(prefix)       (SQLite via android.database.sqlite)
 *     isCapabilityGranted(name), capabilitiesJson (deny-by-default allowlist)
 *     decodeUtf8(buffer) -> string, encodeUtf8(string) -> ArrayBuffer
 *   globalThis.setTimeout / clearTimeout (single-threaded timer wheel driven
 *     by the Kotlin pump: nativeNextTimerDeadline / nativeRunTimers).
 *
 * The Kotlin glue (QuickJsEngine.HOST_GLUE_JS) wraps __birrNativeHost into the
 * friendly `birrHost` object documented in android/README.md.
 *
 * Threading: all JS entry points (nativeEvaluate, nativeResolveFetch,
 * nativeRejectFetch, nativeRunTimers) are invoked from the single
 * "BirrJsThread" HandlerThread; no locking is needed and none is used.
 * Strings crossing JNI use modified UTF-8; helpers below convert both ways
 * so supplementary characters survive the boundary intact.
 */

#include <jni.h>
#include <string.h>
#include <stdlib.h>
#include <stdint.h>
#include <stdio.h>
#include <time.h>
#include "quickjs.h"

/* ------------------------------------------------------------------ */
/* Engine handle                                                       */
/* ------------------------------------------------------------------ */

typedef struct PendingFetch {
    int id;
    JSValue resolve;
    JSValue reject;
    struct PendingFetch *next;
} PendingFetch;

typedef struct JsTimer {
    int id;
    int64_t deadline_ms; /* CLOCK_MONOTONIC milliseconds */
    JSValue func;
    struct JsTimer *next;
} JsTimer;

typedef struct EngineHandle {
    JSRuntime *rt;
    JSContext *ctx;
    jobject bridge; /* global ref to QuickJsEngine.NativeBridge */
    jmethodID mid_httpFetchAsync;
    jmethodID mid_now;
    jmethodID mid_log;
    jmethodID mid_storageGet;
    jmethodID mid_storageSet;
    jmethodID mid_storageDelete;
    jmethodID mid_storageKeys;
    jmethodID mid_patch;
    jmethodID mid_hostEvent;
    jmethodID mid_isCapabilityGranted;
    PendingFetch *pending;
    JsTimer *timers;
    int next_fetch_id;
    int next_timer_id;
} EngineHandle;

static JavaVM *g_vm = NULL;

/* Forward declarations (mutually referencing helpers). */
static void call_java_log(JNIEnv *env, EngineHandle *h, const char *message);
static void report_js_exception(JNIEnv *env, JSContext *ctx, const char *where);
static void drain_jobs(EngineHandle *h);

/* Pop and discard a pending exception (bellard QuickJS clears on
   JS_GetException; there is no separate clear call). */
static void clear_pending_exception(JSContext *ctx) {
    JSValue ex = JS_GetException(ctx);
    JS_FreeValue(ctx, ex);
}

static EngineHandle *handle_of(jlong h) {
    return (EngineHandle *)(intptr_t)h;
}

static EngineHandle *handle_for_ctx(JSContext *ctx) {
    return (EngineHandle *)JS_GetContextOpaque(ctx);
}

static JNIEnv *env_of(void) {
    JNIEnv *env = NULL;
    if (g_vm == NULL) return NULL;
    if ((*g_vm)->GetEnv(g_vm, (void **)&env, JNI_VERSION_1_6) == JNI_OK) return env;
    if ((*g_vm)->AttachCurrentThread(g_vm, (void **)&env, NULL) == JNI_OK) return env;
    return NULL;
}

static int64_t mono_ms(void) {
    struct timespec ts;
    clock_gettime(CLOCK_MONOTONIC, &ts);
    return (int64_t)ts.tv_sec * 1000 + ts.tv_nsec / 1000000;
}

/* ------------------------------------------------------------------ */
/* JNI <-> standard UTF-8 conversion                                   */
/*                                                                     */
/* GetStringUTFChars / NewStringUTF speak JNI "modified UTF-8": BMP    */
/* code points match UTF-8, U+0000 is C0 80, and supplementary planes  */
/* are encoded as surrogate pairs. The corpora carry Arabic (BMP), but */
/* web content may carry any code point, so both directions convert.   */
/* ------------------------------------------------------------------ */

static char *utf8_to_modified(const char *in) {
    size_t n, i, o;
    char *out;
    if (in == NULL) return NULL;
    n = strlen(in);
    out = (char *)malloc(n * 3 + 1); /* worst case: 4-byte seq -> 6 bytes */
    if (out == NULL) return NULL;
    i = 0; o = 0;
    while (i < n) {
        unsigned char c = (unsigned char)in[i];
        if (c < 0x80) {
            if (c == 0x00) { out[o++] = (char)0xC0; out[o++] = (char)0x80; }
            else { out[o++] = (char)c; }
            i += 1;
        } else if ((c & 0xE0) == 0xC0 && i + 1 < n) {
            out[o++] = in[i]; out[o++] = in[i + 1]; i += 2;
        } else if ((c & 0xF0) == 0xE0 && i + 2 < n) {
            out[o++] = in[i]; out[o++] = in[i + 1]; out[o++] = in[i + 2]; i += 3;
        } else if ((c & 0xF8) == 0xF0 && i + 3 < n) {
            uint32_t cp, hi, lo;
            cp = ((uint32_t)(c & 0x07) << 18)
               | ((uint32_t)((unsigned char)in[i + 1] & 0x3F) << 12)
               | ((uint32_t)((unsigned char)in[i + 2] & 0x3F) << 6)
               | (uint32_t)((unsigned char)in[i + 3] & 0x3F);
            hi = 0xD800 + ((cp - 0x10000) >> 10);
            lo = 0xDC00 + ((cp - 0x10000) & 0x3FF);
            out[o++] = (char)(0xE0 | (hi >> 12));
            out[o++] = (char)(0x80 | ((hi >> 6) & 0x3F));
            out[o++] = (char)(0x80 | (hi & 0x3F));
            out[o++] = (char)(0xE0 | (lo >> 12));
            out[o++] = (char)(0x80 | ((lo >> 6) & 0x3F));
            out[o++] = (char)(0x80 | (lo & 0x3F));
            i += 4;
        } else {
            /* Invalid or truncated sequence: drop the byte. */
            i += 1;
        }
    }
    out[o] = '\0';
    return out;
}

static char *modified_to_utf8(const char *in) {
    size_t n, i, o;
    char *out;
    if (in == NULL) return NULL;
    n = strlen(in);
    out = (char *)malloc(n + 1); /* pairs shrink; C0 80 shrinks; never grows */
    if (out == NULL) return NULL;
    i = 0; o = 0;
    while (i < n) {
        unsigned char c = (unsigned char)in[i];
        if (c == 0xC0 && i + 1 < n && (unsigned char)in[i + 1] == 0x80) {
            out[o++] = '\0'; i += 2;
        } else if (c == 0xED && i + 2 < n
                   && (unsigned char)in[i + 1] >= 0xA0 && (unsigned char)in[i + 1] <= 0xBF
                   && (unsigned char)in[i + 2] >= 0x80 && (unsigned char)in[i + 2] <= 0xBF) {
            if (i + 5 < n && (unsigned char)in[i + 3] == 0xED
                && (unsigned char)in[i + 4] >= 0xB0 && (unsigned char)in[i + 4] <= 0xBF
                && (unsigned char)in[i + 5] >= 0x80 && (unsigned char)in[i + 5] <= 0xBF) {
                uint32_t hi = ((uint32_t)((unsigned char)in[i + 1] & 0x1F) << 6)
                            | (uint32_t)((unsigned char)in[i + 2] & 0x3F);
                uint32_t lo = ((uint32_t)((unsigned char)in[i + 4] & 0x0F) << 6)
                            | (uint32_t)((unsigned char)in[i + 5] & 0x3F);
                uint32_t cp = 0x10000 + ((hi - 0xD800) << 10) + (lo - 0xDC00);
                out[o++] = (char)(0xF0 | (cp >> 18));
                out[o++] = (char)(0x80 | ((cp >> 12) & 0x3F));
                out[o++] = (char)(0x80 | ((cp >> 6) & 0x3F));
                out[o++] = (char)(0x80 | (cp & 0x3F));
                i += 6;
            } else {
                /* Unpaired surrogate: keep verbatim (strictly invalid UTF-8). */
                out[o++] = in[i]; out[o++] = in[i + 1]; out[o++] = in[i + 2];
                i += 3;
            }
        } else {
            out[o++] = in[i]; i += 1;
        }
    }
    out[o] = '\0';
    return out;
}

/* Create a jstring from a standard UTF-8 C string. */
static jstring java_string_from_utf8(JNIEnv *env, const char *utf8) {
    char *modified;
    jstring result;
    if (utf8 == NULL) return NULL;
    modified = utf8_to_modified(utf8);
    result = (*env)->NewStringUTF(env, modified ? modified : "");
    free(modified);
    return result;
}

/* Copy a JS string into a malloc'd standard UTF-8 C string (caller frees). */
static char *js_string_to_utf8(JSContext *ctx, JSValueConst value) {
    size_t len = 0;
    const char *raw = JS_ToCStringLen(ctx, &len, value);
    char *out;
    if (raw == NULL) return NULL;
    out = (char *)malloc(len + 1);
    if (out != NULL) {
        memcpy(out, raw, len);
        out[len] = '\0';
    }
    JS_FreeCString(ctx, raw);
    return out;
}

/* Read a jstring as malloc'd standard UTF-8 (caller frees). */
static char *java_string_to_utf8(JNIEnv *env, jstring jstr) {
    const char *modified;
    char *utf8;
    if (jstr == NULL) return NULL;
    modified = (*env)->GetStringUTFChars(env, jstr, NULL);
    if (modified == NULL) return NULL;
    utf8 = modified_to_utf8(modified);
    (*env)->ReleaseStringUTFChars(env, jstr, modified);
    return utf8;
}

/* ------------------------------------------------------------------ */
/* Java bridge helpers                                                 */
/* ------------------------------------------------------------------ */

static void call_java_log(JNIEnv *env, EngineHandle *h, const char *message) {
    jstring jmsg;
    if (env == NULL || h == NULL || h->mid_log == NULL) return;
    jmsg = java_string_from_utf8(env, message ? message : "");
    if (jmsg == NULL) return;
    (*env)->CallVoidMethod(env, h->bridge, h->mid_log, jmsg);
    (*env)->DeleteLocalRef(env, jmsg);
    if ((*env)->ExceptionCheck(env)) (*env)->ExceptionClear(env);
}

/* Build "name: message\n stack" from the pending exception; frees it. */
static void report_js_exception(JNIEnv *env, JSContext *ctx, const char *where) {
    JSValue ex = JS_GetException(ctx);
    char *msg = NULL;
    char *stack = NULL;
    size_t total;
    char *full;
    JSValue stack_val;
    EngineHandle *h;
    if (JS_IsNull(ex) || JS_IsUndefined(ex)) {
        JS_FreeValue(ctx, ex);
        call_java_log(env, handle_for_ctx(ctx), "exception reported with no value");
        return;
    }
    msg = js_string_to_utf8(ctx, ex);
    stack_val = JS_GetPropertyStr(ctx, ex, "stack");
    if (!JS_IsUndefined(stack_val) && !JS_IsNull(stack_val)) {
        stack = js_string_to_utf8(ctx, stack_val);
    }
    JS_FreeValue(ctx, stack_val);
    JS_FreeValue(ctx, ex);
    h = handle_for_ctx(ctx);
    total = strlen(where) + 2 + (msg ? strlen(msg) : 0) + 2 + (stack ? strlen(stack) : 0) + 1;
    full = (char *)malloc(total);
    if (full != NULL) {
        snprintf(full, total, "%s: %s%s%s", where, msg ? msg : "(exception)",
                 stack ? "\n" : "", stack ? stack : "");
        call_java_log(env, h, full);
        free(full);
    }
    free(msg);
    free(stack);
}

/* Drain pending promise jobs (microtasks). */
static void drain_jobs(EngineHandle *h) {
    JNIEnv *env = env_of();
    for (;;) {
        JSContext *job_ctx = NULL;
        int r = JS_ExecutePendingJob(h->rt, &job_ctx);
        if (r <= 0) {
            if (r < 0 && job_ctx != NULL) {
                if (env != NULL) report_js_exception(env, job_ctx, "<microtask>");
                else clear_pending_exception(job_ctx);
            }
            break;
        }
    }
}

/* ------------------------------------------------------------------ */
/* birrHost capability functions (called BY QuickJS)                   */
/* ------------------------------------------------------------------ */

static JSValue js_birr_now(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    jdouble now;
    (void)this_val; (void)argc; (void)argv;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.now: host unavailable");
    now = (*env)->CallDoubleMethod(env, h->bridge, h->mid_now);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.now failed");
    }
    return JS_NewFloat64(ctx, (double)now);
}

static JSValue js_birr_log(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *message;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.log: host unavailable");
    if (argc < 1) return JS_UNDEFINED;
    message = js_string_to_utf8(ctx, argv[0]);
    if (message == NULL) return JS_EXCEPTION;
    call_java_log(env, h, message);
    free(message);
    return JS_UNDEFINED;
}

static JSValue js_birr_storage_get(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *key;
    jstring jkey, jval;
    char *uval;
    JSValue out;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageGet: host unavailable");
    if (argc < 1) return JS_ThrowTypeError(ctx, "storageGet(key) requires a key");
    key = js_string_to_utf8(ctx, argv[0]);
    if (key == NULL) return JS_EXCEPTION;
    jkey = java_string_from_utf8(env, key);
    free(key);
    if (jkey == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageGet: key conversion failed");
    jval = (jstring)(*env)->CallObjectMethod(env, h->bridge, h->mid_storageGet, jkey);
    (*env)->DeleteLocalRef(env, jkey);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storageGet: storage error");
    }
    if (jval == NULL) return JS_UNDEFINED;
    uval = java_string_to_utf8(env, jval);
    (*env)->DeleteLocalRef(env, jval);
    if (uval == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageGet: value conversion failed");
    out = JS_NewStringLen(ctx, uval, strlen(uval));
    free(uval);
    return out;
}

static JSValue js_birr_storage_set(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *key, *value;
    jstring jkey, jval;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageSet: host unavailable");
    if (argc < 2) return JS_ThrowTypeError(ctx, "storageSet(key, value) requires two arguments");
    key = js_string_to_utf8(ctx, argv[0]);
    value = js_string_to_utf8(ctx, argv[1]);
    if (key == NULL || value == NULL) { free(key); free(value); return JS_EXCEPTION; }
    jkey = java_string_from_utf8(env, key);
    jval = java_string_from_utf8(env, value);
    free(key); free(value);
    if (jkey == NULL || jval == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageSet: conversion failed");
    (*env)->CallVoidMethod(env, h->bridge, h->mid_storageSet, jkey, jval);
    (*env)->DeleteLocalRef(env, jkey);
    (*env)->DeleteLocalRef(env, jval);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storageSet: storage error");
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_storage_delete(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *key;
    jstring jkey;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageDelete: host unavailable");
    if (argc < 1) return JS_ThrowTypeError(ctx, "storageDelete(key) requires a key");
    key = js_string_to_utf8(ctx, argv[0]);
    if (key == NULL) return JS_EXCEPTION;
    jkey = java_string_from_utf8(env, key);
    free(key);
    if (jkey == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageDelete: key conversion failed");
    (*env)->CallVoidMethod(env, h->bridge, h->mid_storageDelete, jkey);
    (*env)->DeleteLocalRef(env, jkey);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storageDelete: storage error");
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_storage_keys(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *prefix;
    jstring jprefix, jjson;
    char *ujson;
    JSValue out;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageKeys: host unavailable");
    if (argc < 1) return JS_ThrowTypeError(ctx, "storageKeys(prefix) requires a prefix (empty string for all)");
    prefix = js_string_to_utf8(ctx, argv[0]);
    if (prefix == NULL) return JS_EXCEPTION;
    jprefix = java_string_from_utf8(env, prefix);
    free(prefix);
    if (jprefix == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageKeys: prefix conversion failed");
    jjson = (jstring)(*env)->CallObjectMethod(env, h->bridge, h->mid_storageKeys, jprefix);
    (*env)->DeleteLocalRef(env, jprefix);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storageKeys: storage error");
    }
    if (jjson == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageKeys: null key list");
    ujson = java_string_to_utf8(env, jjson);
    (*env)->DeleteLocalRef(env, jjson);
    if (ujson == NULL) return JS_ThrowInternalError(ctx, "birrHost.storageKeys: conversion failed");
    out = JS_ParseJSON(ctx, ujson, strlen(ujson), "<birr-storage-keys>");
    free(ujson);
    return out;
}

static JSValue js_birr_patch(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *json;
    jstring jjson;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.patch: host unavailable");
    if (argc < 1) return JS_ThrowTypeError(ctx, "patch(json) requires a JSON patch string");
    json = js_string_to_utf8(ctx, argv[0]);
    if (json == NULL) return JS_EXCEPTION;
    jjson = java_string_from_utf8(env, json);
    free(json);
    if (jjson == NULL) return JS_ThrowInternalError(ctx, "birrHost.patch: conversion failed");
    (*env)->CallVoidMethod(env, h->bridge, h->mid_patch, jjson);
    (*env)->DeleteLocalRef(env, jjson);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.patch: forwarding failed");
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_event(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *name, *payload;
    jstring jname, jpayload;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.event: host unavailable");
    if (argc < 1) return JS_ThrowTypeError(ctx, "event(name, payloadJson?) requires a name");
    name = js_string_to_utf8(ctx, argv[0]);
    if (name == NULL) return JS_EXCEPTION;
    payload = (argc >= 2 && !JS_IsUndefined(argv[1]) && !JS_IsNull(argv[1]))
        ? js_string_to_utf8(ctx, argv[1]) : NULL;
    jname = java_string_from_utf8(env, name);
    jpayload = payload != NULL ? java_string_from_utf8(env, payload) : NULL;
    free(name); free(payload);
    if (jname == NULL) return JS_ThrowInternalError(ctx, "birrHost.event: conversion failed");
    (*env)->CallVoidMethod(env, h->bridge, h->mid_hostEvent, jname, jpayload);
    (*env)->DeleteLocalRef(env, jname);
    if (jpayload != NULL) (*env)->DeleteLocalRef(env, jpayload);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.event: forwarding failed");
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_is_capability_granted(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *name;
    jstring jname;
    jboolean granted;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.isCapabilityGranted: host unavailable");
    if (argc < 1) return JS_FALSE;
    name = js_string_to_utf8(ctx, argv[0]);
    if (name == NULL) return JS_EXCEPTION;
    jname = java_string_from_utf8(env, name);
    free(name);
    if (jname == NULL) return JS_ThrowInternalError(ctx, "birrHost.isCapabilityGranted: conversion failed");
    granted = (*env)->CallBooleanMethod(env, h->bridge, h->mid_isCapabilityGranted, jname);
    (*env)->DeleteLocalRef(env, jname);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        return JS_FALSE;
    }
    return JS_NewBool(ctx, granted ? 1 : 0);
}

/* decodeUtf8(buffer) -> string : pure C, no Java round-trip. */
static JSValue js_birr_decode_utf8(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    uint8_t *buf = NULL;
    size_t size = 0;
    (void)this_val;
    if (argc < 1 || !JS_IsObject(argv[0])) {
        return JS_ThrowTypeError(ctx, "decodeUtf8 expects an ArrayBuffer or typed array");
    }
    buf = JS_GetArrayBuffer(ctx, &size, argv[0]);
    if (buf == NULL) {
        size_t offset = 0, length = 0, bytes_per_element = 0;
        JSValue ab;
        clear_pending_exception(ctx);
        ab = JS_GetTypedArrayBuffer(ctx, argv[0], &offset, &length, &bytes_per_element);
        if (JS_IsException(ab)) {
            JS_FreeValue(ctx, ab);
            return JS_ThrowTypeError(ctx, "decodeUtf8 expects an ArrayBuffer or typed array");
        }
        buf = JS_GetArrayBuffer(ctx, &size, ab);
        JS_FreeValue(ctx, ab);
        if (buf == NULL) {
            clear_pending_exception(ctx);
            return JS_ThrowTypeError(ctx, "decodeUtf8: detached or invalid buffer");
        }
        if (offset + length > size) {
            return JS_ThrowTypeError(ctx, "decodeUtf8: view exceeds buffer");
        }
        return JS_NewStringLen(ctx, (const char *)(buf + offset), length);
    }
    return JS_NewStringLen(ctx, (const char *)buf, size);
}

/* encodeUtf8(string) -> ArrayBuffer : pure C, no Java round-trip. */
static JSValue js_birr_encode_utf8(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    size_t len = 0;
    const char *raw;
    JSValue out;
    (void)this_val;
    if (argc < 1) return JS_ThrowTypeError(ctx, "encodeUtf8(string) requires a string");
    raw = JS_ToCStringLen(ctx, &len, argv[0]);
    if (raw == NULL) return JS_EXCEPTION;
    out = JS_NewArrayBufferCopy(ctx, (const uint8_t *)raw, len);
    JS_FreeCString(ctx, raw);
    return out;
}

/* ------------------------------------------------------------------ */
/* Timers (setTimeout / clearTimeout)                                  */
/* ------------------------------------------------------------------ */

static JSValue js_set_timeout(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JsTimer *t;
    int32_t delay = 0;
    (void)this_val;
    if (h == NULL) return JS_ThrowInternalError(ctx, "setTimeout: host unavailable");
    if (argc < 1 || !JS_IsFunction(ctx, argv[0])) {
        return JS_ThrowTypeError(ctx, "setTimeout(callback, delayMs?) requires a function");
    }
    if (argc >= 2 && !JS_IsUndefined(argv[1])) {
        if (JS_ToInt32(ctx, &delay, argv[1]) < 0) return JS_EXCEPTION;
        if (delay < 0) delay = 0;
    }
    t = (JsTimer *)malloc(sizeof(JsTimer));
    if (t == NULL) return JS_ThrowInternalError(ctx, "setTimeout: out of memory");
    t->id = ++h->next_timer_id;
    t->deadline_ms = mono_ms() + (int64_t)delay;
    t->func = JS_DupValue(ctx, argv[0]);
    t->next = h->timers;
    h->timers = t;
    return JS_NewInt32(ctx, t->id);
}

static JSValue js_clear_timeout(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JsTimer **pp;
    int32_t id = 0;
    (void)this_val;
    if (h == NULL) return JS_UNDEFINED;
    if (argc < 1 || JS_ToInt32(ctx, &id, argv[0]) < 0) return JS_UNDEFINED;
    pp = &h->timers;
    while (*pp != NULL) {
        JsTimer *t = *pp;
        if (t->id == id) {
            *pp = t->next;
            JS_FreeValue(ctx, t->func);
            free(t);
            return JS_UNDEFINED;
        }
        pp = &t->next;
    }
    return JS_UNDEFINED;
}

/* Run every due timer, drain microtasks, return the next deadline (0 = none). */
static int64_t run_due_timers(EngineHandle *h) {
    JNIEnv *env = env_of();
    JsTimer *due = NULL;
    JsTimer **pp = &h->timers;
    int64_t now = mono_ms();
    int64_t next = 0;
    JsTimer *cursor;
    while (*pp != NULL) {
        JsTimer *t = *pp;
        if (t->deadline_ms <= now) {
            *pp = t->next;
            t->next = due;
            due = t;
        } else {
            pp = &t->next;
        }
    }
    while (due != NULL) {
        JsTimer *t = due;
        due = t->next;
        {
            JSValue ret = JS_Call(h->ctx, t->func, JS_UNDEFINED, 0, NULL);
            if (JS_IsException(ret)) {
                if (env != NULL) report_js_exception(env, h->ctx, "<timer>");
                else clear_pending_exception(h->ctx);
            }
            JS_FreeValue(h->ctx, ret);
            JS_FreeValue(h->ctx, t->func);
            free(t);
        }
    }
    drain_jobs(h);
    for (cursor = h->timers; cursor != NULL; cursor = cursor->next) {
        if (next == 0 || cursor->deadline_ms < next) next = cursor->deadline_ms;
    }
    return next;
}

/* ------------------------------------------------------------------ */
/* Pending fetch bookkeeping                                           */
/* ------------------------------------------------------------------ */

static PendingFetch *take_pending(EngineHandle *h, int id) {
    PendingFetch **pp = &h->pending;
    while (*pp != NULL) {
        PendingFetch *pf = *pp;
        if (pf->id == id) {
            *pp = pf->next;
            pf->next = NULL;
            return pf;
        }
        pp = &pf->next;
    }
    return NULL;
}

static void free_pending(JSContext *ctx, PendingFetch *pf) {
    if (pf == NULL) return;
    JS_FreeValue(ctx, pf->resolve);
    JS_FreeValue(ctx, pf->reject);
    free(pf);
}

/* Reject the pending fetch inline (used when the Java layer cannot queue it). */
static void reject_pending(EngineHandle *h, PendingFetch *pf, const char *code, const char *message) {
    JSValue err;
    JSValue ret;
    JSValueConst err_arg;
    err = JS_NewObject(h->ctx);
    JS_SetPropertyStr(h->ctx, err, "code", JS_NewString(h->ctx, code));
    JS_SetPropertyStr(h->ctx, err, "message", JS_NewString(h->ctx, message));
    err_arg = err;
    ret = JS_Call(h->ctx, pf->reject, JS_UNDEFINED, 1, &err_arg);
    if (JS_IsException(ret)) clear_pending_exception(h->ctx);
    JS_FreeValue(h->ctx, ret);
    JS_FreeValue(h->ctx, err);
    drain_jobs(h);
}

/* ------------------------------------------------------------------ */
/* birrHost.httpFetch                                                  */
/* ------------------------------------------------------------------ */

static JSValue js_birr_http_fetch(JSContext *ctx, JSValueConst this_val, int argc, JSValueConst *argv) {
    EngineHandle *h = (EngineHandle *)JS_GetContextOpaque(ctx);
    JNIEnv *env = env_of();
    char *url = NULL;
    char *options = NULL;
    jstring jurl = NULL, joptions = NULL;
    int id;
    JSValue resolving[2];
    JSValue promise;
    PendingFetch *pf;
    (void)this_val;
    if (h == NULL || env == NULL) return JS_ThrowInternalError(ctx, "birrHost.httpFetch: host unavailable");
    if (argc < 1) return JS_ThrowTypeError(ctx, "httpFetch(url, options?) requires a url");

    url = js_string_to_utf8(ctx, argv[0]);
    if (url == NULL) return JS_EXCEPTION;
    if (argc >= 2 && !JS_IsUndefined(argv[1]) && !JS_IsNull(argv[1])) {
        JSValue json = JS_JSONStringify(ctx, argv[1], JS_UNDEFINED, JS_UNDEFINED);
        if (JS_IsException(json)) return JS_EXCEPTION;
        options = js_string_to_utf8(ctx, json);
        JS_FreeValue(ctx, json);
        if (options == NULL) return JS_EXCEPTION;
    } else {
        options = (char *)malloc(3);
        if (options == NULL) { free(url); return JS_ThrowInternalError(ctx, "out of memory"); }
        memcpy(options, "{}", 3);
    }

    pf = (PendingFetch *)malloc(sizeof(PendingFetch));
    if (pf == NULL) { free(url); free(options); return JS_ThrowInternalError(ctx, "out of memory"); }

    promise = JS_NewPromiseCapability(ctx, resolving);
    if (JS_IsException(promise)) { free(pf); free(url); free(options); return JS_EXCEPTION; }

    id = ++h->next_fetch_id;
    pf->id = id;
    pf->resolve = resolving[0];
    pf->reject = resolving[1];
    pf->next = h->pending;
    h->pending = pf;

    jurl = java_string_from_utf8(env, url);
    joptions = java_string_from_utf8(env, options);
    free(url);
    free(options);
    if (jurl == NULL || joptions == NULL) {
        reject_pending(h, pf, "INTERNAL", "url conversion failed");
        return promise;
    }

    (*env)->CallVoidMethod(env, h->bridge, h->mid_httpFetchAsync,
                           (jlong)(intptr_t)h, (jint)id, jurl, joptions);
    (*env)->DeleteLocalRef(env, jurl);
    (*env)->DeleteLocalRef(env, joptions);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionClear(env);
        reject_pending(h, pf, "INTERNAL", "native transport unavailable");
    }
    return promise;
}

/* ------------------------------------------------------------------ */
/* JNI entry points (called BY Kotlin)                                 */
/* ------------------------------------------------------------------ */

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM *vm, void *reserved) {
    (void)reserved;
    g_vm = vm;
    return JNI_VERSION_1_6;
}

JNIEXPORT jlong JNICALL Java_com_birrstack_native_QuickJsEngine_nativeCreate(
        JNIEnv *env, jobject thiz, jobject bridge, jstring capabilities_json) {
    EngineHandle *h;
    jclass cls;
    JSValue host, global;
    char *caps = NULL;
    (void)thiz;

    h = (EngineHandle *)calloc(1, sizeof(EngineHandle));
    if (h == NULL) return 0;
    h->rt = JS_NewRuntime();
    if (h->rt == NULL) { free(h); return 0; }
    h->ctx = JS_NewContext(h->rt);
    if (h->ctx == NULL) { JS_FreeRuntime(h->rt); free(h); return 0; }
    JS_SetContextOpaque(h->ctx, h);
    h->bridge = (*env)->NewGlobalRef(env, bridge);
    if (h->bridge == NULL) {
        JS_FreeContext(h->ctx); JS_FreeRuntime(h->rt); free(h); return 0;
    }

    cls = (*env)->GetObjectClass(env, bridge);
    if (cls == NULL) goto fail;
    h->mid_httpFetchAsync = (*env)->GetMethodID(env, cls, "httpFetchAsync",
        "(JILjava/lang/String;Ljava/lang/String;)V");
    h->mid_now = (*env)->GetMethodID(env, cls, "now", "()D");
    h->mid_log = (*env)->GetMethodID(env, cls, "log", "(Ljava/lang/String;)V");
    h->mid_storageGet = (*env)->GetMethodID(env, cls, "storageGet",
        "(Ljava/lang/String;)Ljava/lang/String;");
    h->mid_storageSet = (*env)->GetMethodID(env, cls, "storageSet",
        "(Ljava/lang/String;Ljava/lang/String;)V");
    h->mid_storageDelete = (*env)->GetMethodID(env, cls, "storageDelete",
        "(Ljava/lang/String;)V");
    h->mid_storageKeys = (*env)->GetMethodID(env, cls, "storageKeys",
        "(Ljava/lang/String;)Ljava/lang/String;");
    h->mid_patch = (*env)->GetMethodID(env, cls, "patch", "(Ljava/lang/String;)V");
    h->mid_hostEvent = (*env)->GetMethodID(env, cls, "hostEvent",
        "(Ljava/lang/String;Ljava/lang/String;)V");
    h->mid_isCapabilityGranted = (*env)->GetMethodID(env, cls, "isCapabilityGranted",
        "(Ljava/lang/String;)Z");
    (*env)->DeleteLocalRef(env, cls);
    if (h->mid_httpFetchAsync == NULL || h->mid_now == NULL || h->mid_log == NULL
            || h->mid_storageGet == NULL || h->mid_storageSet == NULL
            || h->mid_storageDelete == NULL || h->mid_storageKeys == NULL
            || h->mid_patch == NULL || h->mid_hostEvent == NULL
            || h->mid_isCapabilityGranted == NULL) {
        goto fail;
    }

    /* Inject the raw host surface. */
    host = JS_NewObject(h->ctx);
    if (JS_IsException(host)) goto fail;
    JS_SetPropertyStr(h->ctx, host, "httpFetch", JS_NewCFunction(h->ctx, js_birr_http_fetch, "httpFetch", 2));
    JS_SetPropertyStr(h->ctx, host, "now", JS_NewCFunction(h->ctx, js_birr_now, "now", 0));
    JS_SetPropertyStr(h->ctx, host, "log", JS_NewCFunction(h->ctx, js_birr_log, "log", 1));
    JS_SetPropertyStr(h->ctx, host, "storageGet", JS_NewCFunction(h->ctx, js_birr_storage_get, "storageGet", 1));
    JS_SetPropertyStr(h->ctx, host, "storageSet", JS_NewCFunction(h->ctx, js_birr_storage_set, "storageSet", 2));
    JS_SetPropertyStr(h->ctx, host, "storageDelete", JS_NewCFunction(h->ctx, js_birr_storage_delete, "storageDelete", 1));
    JS_SetPropertyStr(h->ctx, host, "storageKeys", JS_NewCFunction(h->ctx, js_birr_storage_keys, "storageKeys", 1));
    JS_SetPropertyStr(h->ctx, host, "patch", JS_NewCFunction(h->ctx, js_birr_patch, "patch", 1));
    JS_SetPropertyStr(h->ctx, host, "event", JS_NewCFunction(h->ctx, js_birr_event, "event", 2));
    JS_SetPropertyStr(h->ctx, host, "decodeUtf8", JS_NewCFunction(h->ctx, js_birr_decode_utf8, "decodeUtf8", 1));
    JS_SetPropertyStr(h->ctx, host, "encodeUtf8", JS_NewCFunction(h->ctx, js_birr_encode_utf8, "encodeUtf8", 1));
    JS_SetPropertyStr(h->ctx, host, "isCapabilityGranted", JS_NewCFunction(h->ctx, js_birr_is_capability_granted, "isCapabilityGranted", 1));

    caps = java_string_to_utf8(env, capabilities_json);
    if (caps == NULL) caps = strdup("[]");
    JS_SetPropertyStr(h->ctx, host, "capabilitiesJson", JS_NewString(h->ctx, caps));
    free(caps);

    global = JS_GetGlobalObject(h->ctx);
    JS_SetPropertyStr(h->ctx, global, "__birrNativeHost", host);
    JS_SetPropertyStr(h->ctx, global, "setTimeout", JS_NewCFunction(h->ctx, js_set_timeout, "setTimeout", 2));
    JS_SetPropertyStr(h->ctx, global, "clearTimeout", JS_NewCFunction(h->ctx, js_clear_timeout, "clearTimeout", 1));
    JS_FreeValue(h->ctx, global);

    return (jlong)(intptr_t)h;

fail:
    if (h->bridge != NULL) (*env)->DeleteGlobalRef(env, h->bridge);
    if (h->ctx != NULL) JS_FreeContext(h->ctx);
    if (h->rt != NULL) JS_FreeRuntime(h->rt);
    free(h);
    return 0;
}

JNIEXPORT jstring JNICALL Java_com_birrstack_native_QuickJsEngine_nativeEvaluate(
        JNIEnv *env, jobject thiz, jlong handle, jbyteArray script, jstring filename) {
    EngineHandle *h = handle_of(handle);
    jsize len;
    jbyte *buf;
    char *fname = NULL;
    const char *fname_arg;
    JSValue ret;
    jstring out = NULL;
    (void)thiz;
    if (h == NULL || h->ctx == NULL) {
        return java_string_from_utf8(env, "QuickJsEngine: runtime destroyed");
    }
    len = (*env)->GetArrayLength(env, script);
    buf = (*env)->GetByteArrayElements(env, script, NULL);
    if (buf == NULL) return java_string_from_utf8(env, "QuickJsEngine: script read failed");
    fname_arg = filename != NULL ? (*env)->GetStringUTFChars(env, filename, NULL) : NULL;
    if (fname_arg != NULL) {
        fname = modified_to_utf8(fname_arg);
        (*env)->ReleaseStringUTFChars(env, filename, fname_arg);
    }
    ret = JS_Eval(h->ctx, (const char *)buf, (size_t)len,
                  fname != NULL ? fname : "<eval>", JS_EVAL_TYPE_GLOBAL);
    (*env)->ReleaseByteArrayElements(env, script, buf, JNI_ABORT);
    free(fname);
    if (JS_IsException(ret)) {
        /* Surface the error to Kotlin as a string; NULL means success. */
        JSValue ex = JS_GetException(h->ctx);
        char *emsg = NULL;
        char *stack = NULL;
        JSValue stack_val;
        if (!JS_IsNull(ex) && !JS_IsUndefined(ex)) {
            emsg = js_string_to_utf8(h->ctx, ex);
            stack_val = JS_GetPropertyStr(h->ctx, ex, "stack");
            if (!JS_IsUndefined(stack_val) && !JS_IsNull(stack_val)) {
                stack = js_string_to_utf8(h->ctx, stack_val);
            }
            JS_FreeValue(h->ctx, stack_val);
        }
        JS_FreeValue(h->ctx, ex);
        {
            size_t total = strlen("JS exception: ") + (emsg ? strlen(emsg) : 0)
                + (stack ? strlen(stack) + 1 : 0) + 1;
            char *full = (char *)malloc(total);
            if (full != NULL) {
                snprintf(full, total, "JS exception: %s%s%s", emsg ? emsg : "",
                         stack ? "\n" : "", stack ? stack : "");
                out = java_string_from_utf8(env, full);
                free(full);
            } else {
                out = java_string_from_utf8(env, "JS exception (out of memory formatting it)");
            }
        }
        free(emsg);
        free(stack);
        return out;
    }
    JS_FreeValue(h->ctx, ret);
    drain_jobs(h);
    return NULL;
}

JNIEXPORT void JNICALL Java_com_birrstack_native_QuickJsEngine_nativeDestroy(
        JNIEnv *env, jobject thiz, jlong handle) {
    EngineHandle *h = handle_of(handle);
    PendingFetch *pf;
    JsTimer *t;
    (void)thiz;
    if (h == NULL) return;
    pf = h->pending;
    while (pf != NULL) {
        PendingFetch *n = pf->next;
        free_pending(h->ctx, pf);
        pf = n;
    }
    t = h->timers;
    while (t != NULL) {
        JsTimer *n = t->next;
        JS_FreeValue(h->ctx, t->func);
        free(t);
        t = n;
    }
    if (h->ctx != NULL) JS_FreeContext(h->ctx);
    if (h->rt != NULL) JS_FreeRuntime(h->rt);
    if (h->bridge != NULL) (*env)->DeleteGlobalRef(env, h->bridge);
    free(h);
}

static void set_string_or_null(JSContext *ctx, JSValue obj, const char *name,
                               JNIEnv *env, jstring value) {
    char *utf8;
    if (value == NULL) {
        JS_SetPropertyStr(ctx, obj, name, JS_NULL);
        return;
    }
    utf8 = java_string_to_utf8(env, value);
    if (utf8 != NULL) {
        JS_SetPropertyStr(ctx, obj, name, JS_NewStringLen(ctx, utf8, strlen(utf8)));
        free(utf8);
    } else {
        JS_SetPropertyStr(ctx, obj, name, JS_NULL);
    }
}

JNIEXPORT void JNICALL Java_com_birrstack_native_QuickJsEngine_nativeResolveFetch(
        JNIEnv *env, jobject thiz, jlong handle, jint fetch_id, jint status,
        jstring status_text, jstring headers_json, jbyteArray body,
        jstring final_url, jboolean redirected) {
    EngineHandle *h = handle_of(handle);
    PendingFetch *pf;
    JSValue response;
    char *headers_utf8 = NULL;
    JSValue headers;
    jbyte *body_buf;
    jsize body_len;
    JSValueConst response_arg;
    JSValue ret;
    (void)thiz;
    if (h == NULL || h->ctx == NULL) return;
    pf = take_pending(h, (int)fetch_id);
    if (pf == NULL) return;

    response = JS_NewObject(h->ctx);
    JS_SetPropertyStr(h->ctx, response, "status", JS_NewInt32(h->ctx, (int)status));
    set_string_or_null(h->ctx, response, "statusText", env, status_text);

    headers_utf8 = java_string_to_utf8(env, headers_json);
    headers = (headers_utf8 != NULL)
        ? JS_ParseJSON(h->ctx, headers_utf8, strlen(headers_utf8), "<birr-fetch-headers>")
        : JS_NewObject(h->ctx);
    if (JS_IsException(headers)) {
        clear_pending_exception(h->ctx);
        headers = JS_NewObject(h->ctx);
    }
    free(headers_utf8);
    JS_SetPropertyStr(h->ctx, response, "headers", headers);

    body_buf = (*env)->GetByteArrayElements(env, body, NULL);
    body_len = (*env)->GetArrayLength(env, body);
    if (body_buf != NULL && body_len > 0) {
        JS_SetPropertyStr(h->ctx, response, "body",
            JS_NewArrayBufferCopy(h->ctx, (const uint8_t *)body_buf, (size_t)body_len));
        /* Convenience UTF-8 decode; the canonical body is the ArrayBuffer. */
        {
            JSValue text = JS_NewStringLen(h->ctx, (const char *)body_buf, (size_t)body_len);
            if (JS_IsException(text)) {
                clear_pending_exception(h->ctx);
                JS_SetPropertyStr(h->ctx, response, "bodyText", JS_NULL);
            } else {
                JS_SetPropertyStr(h->ctx, response, "bodyText", text);
            }
        }
    } else {
        JS_SetPropertyStr(h->ctx, response, "body", JS_NewArrayBufferCopy(h->ctx, (const uint8_t *)"", 0));
        JS_SetPropertyStr(h->ctx, response, "bodyText", JS_NewString(h->ctx, ""));
    }
    if (body_buf != NULL) (*env)->ReleaseByteArrayElements(env, body, body_buf, JNI_ABORT);

    set_string_or_null(h->ctx, response, "finalUrl", env, final_url);
    JS_SetPropertyStr(h->ctx, response, "redirected", JS_NewBool(h->ctx, redirected ? 1 : 0));

    response_arg = response;
    ret = JS_Call(h->ctx, pf->resolve, JS_UNDEFINED, 1, &response_arg);
    if (JS_IsException(ret)) report_js_exception(env, h->ctx, "<fetch-resolve>");
    JS_FreeValue(h->ctx, ret);
    JS_FreeValue(h->ctx, response);
    free_pending(h->ctx, pf);
    drain_jobs(h);
}

JNIEXPORT void JNICALL Java_com_birrstack_native_QuickJsEngine_nativeRejectFetch(
        JNIEnv *env, jobject thiz, jlong handle, jint fetch_id, jstring error_json) {
    EngineHandle *h = handle_of(handle);
    PendingFetch *pf;
    char *error_utf8;
    JSValue error;
    JSValue ret;
    JSValueConst error_arg;
    (void)thiz;
    if (h == NULL || h->ctx == NULL) return;
    pf = take_pending(h, (int)fetch_id);
    if (pf == NULL) return;
    error_utf8 = java_string_to_utf8(env, error_json);
    if (error_utf8 != NULL) {
        error = JS_ParseJSON(h->ctx, error_utf8, strlen(error_utf8), "<birr-fetch-error>");
        free(error_utf8);
    } else {
        error = JS_NewObject(h->ctx);
        JS_SetPropertyStr(h->ctx, error, "code", JS_NewString(h->ctx, "INTERNAL"));
        JS_SetPropertyStr(h->ctx, error, "message", JS_NewString(h->ctx, "fetch failed"));
    }
    if (JS_IsException(error)) {
        JSValue ex = JS_GetException(h->ctx);
        error_arg = ex;
        ret = JS_Call(h->ctx, pf->reject, JS_UNDEFINED, 1, &error_arg);
        JS_FreeValue(h->ctx, ex);
    } else {
        error_arg = error;
        ret = JS_Call(h->ctx, pf->reject, JS_UNDEFINED, 1, &error_arg);
        JS_FreeValue(h->ctx, error);
    }
    if (JS_IsException(ret)) clear_pending_exception(h->ctx);
    JS_FreeValue(h->ctx, ret);
    free_pending(h->ctx, pf);
    drain_jobs(h);
}

JNIEXPORT jlong JNICALL Java_com_birrstack_native_QuickJsEngine_nativeNextTimerDeadline(
        JNIEnv *env, jobject thiz, jlong handle) {
    EngineHandle *h = handle_of(handle);
    JsTimer *t;
    int64_t next = 0;
    (void)env; (void)thiz;
    if (h == NULL) return 0;
    for (t = h->timers; t != NULL; t = t->next) {
        if (next == 0 || t->deadline_ms < next) next = t->deadline_ms;
    }
    return (jlong)next;
}

JNIEXPORT jlong JNICALL Java_com_birrstack_native_QuickJsEngine_nativeRunTimers(
        JNIEnv *env, jobject thiz, jlong handle) {
    EngineHandle *h = handle_of(handle);
    (void)env; (void)thiz;
    if (h == NULL || h->ctx == NULL) return 0;
    return (jlong)run_due_timers(h);
}
