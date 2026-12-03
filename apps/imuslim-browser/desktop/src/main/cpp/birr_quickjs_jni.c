/*
 * birr_quickjs_jni.c — JNI host for QuickJS powering IMuslim Browser desktop shells.
 *
 * BismiLLAH Ar-Rahman Ar-Raheem.
 *
 * This is the single C source shared by the Windows / Linux / macOS desktop
 * shells. It embeds upstream Bellard QuickJS (see QUICKJS-BUILD.md for the
 * exact vendored files and measured build flags) and exposes it to the Kotlin
 * JVM shell (QuickJsHost.kt) through JNI. quickjs-libc is deliberately NOT
 * linked: the JS side gets no std/os filesystem surface — the ONLY capability
 * channel is the injected `birrHost` object, every call of which lands in the
 * Kotlin host (Java 17 HttpClient with platform TLS, java.util.prefs storage,
 * Swing renderer patch sink). This implements the same contract as the
 * Android QuickJsEngine and the iOS EngineHost: one JS VM, one engine thread,
 * cross-thread entries are enqueue-only.
 *
 * Threading model ( correctness-critical, keep when editing ):
 *   - QuickJS state is touched ONLY on the engine thread, i.e. the Java
 *     thread that calls nativeCreate / loadScript / runLoop.
 *   - Java->C entries from other threads (nativeTimerFired,
 *     nativeFetchCompleted, postEvent, enqueueEval, shutdown) only push
 *     into a mutex-protected queue and signal the engine thread.
 *   - C->Java calls (httpFetch, storage, patch, log, readAsset, clipboard,
 *     scheduleTimer) happen on the engine thread, which is a Java thread
 *     with a valid JNIEnv.
 *
 * Protocol adhkar open every unit of work; see repo Core_Working_Protocol.
 */

#ifndef _WIN32
#define _POSIX_C_SOURCE 200809L
#endif

#include <jni.h>
#include <quickjs.h>

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#ifdef _WIN32
#include <windows.h>
#else
#include <pthread.h>
#include <time.h>
#include <unistd.h>
#endif

/* ============================ portable mutex/cond ============================ */

typedef struct BirrMutex {
#ifdef _WIN32
    CRITICAL_SECTION cs;
#else
    pthread_mutex_t m;
#endif
} BirrMutex;

typedef struct BirrCond {
#ifdef _WIN32
    CONDITION_VARIABLE cv;
#else
    pthread_cond_t c;
#endif
} BirrCond;

static void birr_mutex_init(BirrMutex *mu) {
#ifdef _WIN32
    InitializeCriticalSection(&mu->cs);
#else
    pthread_mutex_init(&mu->m, NULL);
#endif
}
static void birr_mutex_lock(BirrMutex *mu) {
#ifdef _WIN32
    EnterCriticalSection(&mu->cs);
#else
    pthread_mutex_lock(&mu->m);
#endif
}
static void birr_mutex_unlock(BirrMutex *mu) {
#ifdef _WIN32
    LeaveCriticalSection(&mu->cs);
#else
    pthread_mutex_unlock(&mu->m);
#endif
}
static void birr_mutex_destroy(BirrMutex *mu) {
#ifdef _WIN32
    DeleteCriticalSection(&mu->cs);
#else
    pthread_mutex_destroy(&mu->m);
#endif
}
static void birr_cond_init(BirrCond *cv) {
#ifdef _WIN32
    InitializeConditionVariable(&cv->cv);
#else
    pthread_cond_init(&cv->c, NULL);
#endif
}
static void birr_cond_wait(BirrCond *cv, BirrMutex *mu) {
#ifdef _WIN32
    SleepConditionVariableCS(&cv->cv, &mu->cs, INFINITE);
#else
    pthread_cond_wait(&cv->c, &mu->m);
#endif
}
static void birr_cond_signal(BirrCond *cv) {
#ifdef _WIN32
    WakeConditionVariable(&cv->cv);
#else
    pthread_cond_signal(&cv->c);
#endif
}
static void birr_cond_destroy(BirrCond *cv) {
#ifdef _WIN32
    /* no-op */
#else
    pthread_cond_destroy(&cv->c);
#endif
}

/* ============================ UTF-8 / UTF-16 ============================ */

/* JNI strings are UTF-16; QuickJS strings are UTF-8. Convert properly —
 * Arabic corpora text must survive the bridge byte-exact. */

static unsigned char *birr_utf16_to_utf8(const jchar *s, jint len, int *out_len) {
    size_t cap = (size_t)len * 3 + 4; /* worst case: BMP chars up to 3 bytes; pairs collapse */
    unsigned char *out = (unsigned char *)malloc(cap);
    size_t o = 0;
    jint i = 0;
    if (!out) return NULL;
    while (i < len) {
        unsigned int c;
        jchar u = s[i];
        if (u >= 0xD800 && u <= 0xDBFF && i + 1 < len && s[i + 1] >= 0xDC00 && s[i + 1] <= 0xDFFF) {
            c = 0x10000u + (((unsigned int)u - 0xD800u) << 10) + ((unsigned int)s[i + 1] - 0xDC00u);
            i += 2;
        } else {
            if (u >= 0xD800 && u <= 0xDFFF) c = 0xFFFDu; /* lone surrogate */
            else c = (unsigned int)u;
            i += 1;
        }
        if (c < 0x80) out[o++] = (unsigned char)c;
        else if (c < 0x800) {
            out[o++] = (unsigned char)(0xC0 | (c >> 6));
            out[o++] = (unsigned char)(0x80 | (c & 0x3F));
        } else if (c < 0x10000) {
            out[o++] = (unsigned char)(0xE0 | (c >> 12));
            out[o++] = (unsigned char)(0x80 | ((c >> 6) & 0x3F));
            out[o++] = (unsigned char)(0x80 | (c & 0x3F));
        } else {
            out[o++] = (unsigned char)(0xF0 | (c >> 18));
            out[o++] = (unsigned char)(0x80 | ((c >> 12) & 0x3F));
            out[o++] = (unsigned char)(0x80 | ((c >> 6) & 0x3F));
            out[o++] = (unsigned char)(0x80 | (c & 0x3F));
        }
    }
    out[o] = 0; /* NUL-terminate — callers use strlen()/printf on this buffer */
    *out_len = (int)o;
    return out;
}

static jchar *birr_utf8_to_utf16(const unsigned char *s, int len, jint *out_len) {
    size_t cap = (size_t)len + 2;
    jchar *out = (jchar *)malloc(cap * sizeof(jchar));
    size_t o = 0;
    int i = 0;
    if (!out) return NULL;
    while (i < len) {
        unsigned int c;
        unsigned char b = s[i];
        int extra = 0;
        int ok = 1;
        int k;
        if (b < 0x80) { c = b; extra = 0; }
        else if ((b & 0xE0) == 0xC0) { c = b & 0x1Fu; extra = 1; }
        else if ((b & 0xF0) == 0xE0) { c = b & 0x0Fu; extra = 2; }
        else if ((b & 0xF8) == 0xF0) { c = b & 0x07u; extra = 3; }
        else { c = 0xFFFDu; extra = 0; }
        for (k = 1; k <= extra; k++) {
            if (i + k >= len || (s[i + k] & 0xC0) != 0x80) { ok = 0; break; }
        }
        if (!ok) { c = 0xFFFDu; extra = 0; }
        else {
            for (k = 1; k <= extra; k++) c = (c << 6) | (unsigned int)(s[i + k] & 0x3Fu);
        }
        i += extra + 1;
        if ((c >= 0xD800 && c <= 0xDFFF) || c > 0x10FFFF) c = 0xFFFDu;
        if (c >= 0x10000) {
            unsigned int v = c - 0x10000u;
            out[o++] = (jchar)(0xD800u + (v >> 10));
            out[o++] = (jchar)(0xDC00u + (v & 0x3FFu));
        } else {
            out[o++] = (jchar)c;
        }
    }
    *out_len = (jint)o;
    return out;
}

/* jstring -> malloc'd UTF-8 buffer (NULL when s is NULL). */
static char *birr_jstring_to_utf8(JNIEnv *env, jstring s, int *out_len) {
    if (!s) return NULL;
    {
        jsize n = (*env)->GetStringLength(env, s);
        const jchar *chars = (*env)->GetStringChars(env, s, NULL);
        jchar *copy;
        jchar *u16;
        jint u16len;
        if (!chars) return NULL;
        copy = (jchar *)malloc((size_t)(n > 0 ? n : 1) * sizeof(jchar));
        if (!copy) {
            (*env)->ReleaseStringChars(env, s, chars);
            return NULL;
        }
        memcpy(copy, chars, (size_t)n * sizeof(jchar));
        (*env)->ReleaseStringChars(env, s, chars);
        u16 = copy;
        u16len = n;
        {
            int blen = 0;
            unsigned char *u8 = birr_utf16_to_utf8(u16, u16len, &blen);
            free(copy);
            if (!u8) return NULL;
            if (out_len) *out_len = blen;
            return (char *)u8;
        }
    }
}

/* UTF-8 buffer -> new jstring (NULL on failure). */
static jstring birr_utf8_to_jstring(JNIEnv *env, const char *utf8, int len) {
    jint u16len = 0;
    jchar *u16;
    jstring out;
    if (!utf8) return NULL;
    u16 = birr_utf8_to_utf16((const unsigned char *)utf8, len, &u16len);
    if (!u16) return NULL;
    out = (*env)->NewString(env, u16, u16len);
    free(u16);
    return out;
}

/* ============================ host state ============================ */

typedef enum QKind {
    Q_TIMER = 1,
    Q_FETCH = 2,
    Q_EVENT = 3,
    Q_EVAL  = 4,
    Q_QUIT  = 5
} QKind;

typedef struct QItem {
    QKind kind;
    long id;          /* timer / fetch id */
    char *str1;       /* event json / eval script / response json */
    char *str2;       /* fetch error message (or NULL) */
    struct QItem *next;
} QItem;

typedef struct TimerEntry {
    long id;
    JSValue fn;
    int is_interval;
    struct TimerEntry *next;
} TimerEntry;

typedef struct FetchEntry {
    long id;
    JSValue resolve;
    JSValue reject;
    struct FetchEntry *next;
} FetchEntry;

typedef struct HostState {
    JavaVM *jvm;
    jobject host_obj;              /* global ref of QuickJsHost instance */
    jmethodID mid_httpFetch;       /* (J, Ljava/lang/String;, Ljava/lang/String;)V */
    jmethodID mid_scheduleTimer;   /* (JJZ)V */
    jmethodID mid_cancelTimer;     /* (J)V */
    jmethodID mid_storageGet;      /* (Ljava/lang/String;)Ljava/lang/String; */
    jmethodID mid_storageSet;      /* (Ljava/lang/String;, Ljava/lang/String;)V */
    jmethodID mid_storageRemove;   /* (Ljava/lang/String;)V */
    jmethodID mid_storageKeys;     /* ()Ljava/lang/String; (JSON array) */
    jmethodID mid_readAsset;       /* (Ljava/lang/String;)Ljava/lang/String; */
    jmethodID mid_hostLog;         /* (Ljava/lang/String;)V */
    jmethodID mid_clipboardRead;   /* ()Ljava/lang/String; */
    jmethodID mid_clipboardWrite;  /* (Ljava/lang/String;)V */
    jmethodID mid_emitPatch;       /* (Ljava/lang/String;)V */
    jmethodID mid_emitHostEvent;   /* (Ljava/lang/String;, Ljava/lang/String;)V */

    JSRuntime *rt;
    JSContext *ctx;
    int created;
    int quitting;

    long next_timer_id;
    long next_fetch_id;
    TimerEntry *timers;
    FetchEntry *fetches;

    BirrMutex q_mu;
    BirrCond q_cv;
    QItem *q_head;
    QItem *q_tail;
} HostState;

static HostState g_host; /* one engine per JVM process — the browser shell contract */

static void birr_drain_jobs(void); /* forward: defined with the shims below */

/* ============================ queue ============================ */

static void q_push(QKind kind, long id, char *str1, char *str2) {
    QItem *it = (QItem *)malloc(sizeof(QItem));
    if (!it) { free(str1); free(str2); return; }
    it->kind = kind;
    it->id = id;
    it->str1 = str1;
    it->str2 = str2;
    it->next = NULL;
    birr_mutex_lock(&g_host.q_mu);
    if (g_host.q_tail) g_host.q_tail->next = it; else g_host.q_head = it;
    g_host.q_tail = it;
    birr_cond_signal(&g_host.q_cv);
    birr_mutex_unlock(&g_host.q_mu);
}

static QItem *q_take(void) {
    QItem *it;
    birr_mutex_lock(&g_host.q_mu);
    while (!g_host.q_head && !g_host.quitting) {
        birr_cond_wait(&g_host.q_cv, &g_host.q_mu);
    }
    it = g_host.q_head;
    if (it) {
        g_host.q_head = it->next;
        if (!g_host.q_head) g_host.q_tail = NULL;
    }
    birr_mutex_unlock(&g_host.q_mu);
    return it;
}

static void q_item_free(QItem *it) {
    if (!it) return;
    free(it->str1);
    free(it->str2);
    free(it);
}

/* ============================ epoch ms ============================ */

static long long birr_now_ms(void) {
#ifdef _WIN32
    FILETIME ft;
    ULARGE_INTEGER ul;
    GetSystemTimeAsFileTime(&ft);
    ul.LowPart = ft.dwLowDateTime;
    ul.HighPart = ft.dwHighDateTime;
    return (long long)((ul.QuadPart - 116444736000000000ULL) / 10000ULL);
#else
    struct timespec ts;
    clock_gettime(CLOCK_REALTIME, &ts);
    return (long long)ts.tv_sec * 1000LL + ts.tv_nsec / 1000000LL;
#endif
}

/* ============================ C -> Java helpers ============================ */

static JNIEnv *birr_engine_env(void) {
    JNIEnv *env = NULL;
    if ((*g_host.jvm)->GetEnv(g_host.jvm, (void **)&env, JNI_VERSION_1_8) != JNI_OK) {
        return NULL;
    }
    return env;
}

static void birr_call_void_str(JNIEnv *env, jmethodID mid, const char *utf8, int len) {
    jstring js;
    if (!env || !mid || !utf8) return;
    js = birr_utf8_to_jstring(env, utf8, len);
    if (!js) return;
    (*env)->CallVoidMethod(env, g_host.host_obj, mid, js);
    (*env)->DeleteLocalRef(env, js);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
    }
}

/* ============================ JS exception reporting ============================ */

static char *birr_value_to_utf8(JSValueConst v, int *out_len) {
    const char *cs = JS_ToCString(g_host.ctx, v);
    char *copy;
    if (!cs) return NULL;
    copy = strdup(cs);
    if (out_len && copy) *out_len = (int)strlen(copy);
    JS_FreeCString(g_host.ctx, cs);
    return copy;
}

static void birr_report_exception(const char *where) {
    JNIEnv *env = birr_engine_env();
    JSValue exc;
    char *msg = NULL;
    int msg_len = 0;
    char *stack = NULL;
    int stack_len = 0;
    JSValue sv;
    size_t total;
    char *combined;
    if (!g_host.ctx) return;
    exc = JS_GetException(g_host.ctx);
    {
        JSValue mv = JS_GetPropertyStr(g_host.ctx, exc, "message");
        if (!JS_IsUndefined(mv) && !JS_IsException(mv)) msg = birr_value_to_utf8(mv, &msg_len);
        JS_FreeValue(g_host.ctx, mv);
        sv = JS_GetPropertyStr(g_host.ctx, exc, "stack");
        if (!JS_IsUndefined(sv) && !JS_IsException(sv)) stack = birr_value_to_utf8(sv, &stack_len);
        JS_FreeValue(g_host.ctx, sv);
    }
    total = strlen(where) + (msg ? (size_t)msg_len : 7) + (stack ? (size_t)stack_len : 0) + 8;
    combined = (char *)malloc(total);
    if (combined) {
        snprintf(combined, total, "%s: %s%s%s", where,
                 msg ? msg : "(no message)",
                 stack ? " | stack: " : "",
                 stack ? stack : "");
        birr_call_void_str(env, g_host.mid_hostLog, combined, (int)strlen(combined));
        free(combined);
    }
    free(msg);
    free(stack);
    JS_FreeValue(g_host.ctx, exc);
}

/* Unhandled promise rejections are surfaced honestly, never swallowed. */
static void birr_promise_rejection_tracker(JSContext *ctx, JSValueConst promise,
                                           JSValueConst reason, JS_BOOL is_handled,
                                           void *opaque) {
    JNIEnv *env;
    char *msg = NULL;
    int msg_len = 0;
    char *combined;
    size_t total;
    (void)ctx;
    (void)promise;
    (void)opaque;
    if (is_handled) return;
    env = birr_engine_env();
    msg = birr_value_to_utf8(reason, &msg_len);
    total = 64 + (msg ? (size_t)msg_len : 0);
    combined = (char *)malloc(total);
    if (combined) {
        snprintf(combined, total, "unhandled-promise-rejection: %s", msg ? msg : "(no reason)");
        birr_call_void_str(env, g_host.mid_hostLog, combined, (int)strlen(combined));
        free(combined);
    }
    free(msg);
}

/* ============================ birrHost natives ============================ */

static JSValue js_birr_patch(JSContext *ctx, JSValueConst this_val,
                             int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.patch: expected a JSON string");
    }
    {
        int len = 0;
        char *json = birr_value_to_utf8(argv[0], &len);
        if (!json) return JS_EXCEPTION;
        birr_call_void_str(env, g_host.mid_emitPatch, json, len);
        free(json);
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_log(JSContext *ctx, JSValueConst this_val,
                           int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.log: expected a string");
    }
    {
        int len = 0;
        char *msg = birr_value_to_utf8(argv[0], &len);
        if (!msg) return JS_EXCEPTION;
        birr_call_void_str(env, g_host.mid_hostLog, msg, len);
        free(msg);
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_event(JSContext *ctx, JSValueConst this_val,
                             int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring name, payload;
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.event: expected an event name string");
    }
    {
        int nlen = 0;
        char *n = birr_value_to_utf8(argv[0], &nlen);
        if (!n) return JS_EXCEPTION;
        name = birr_utf8_to_jstring(env, n, nlen);
        free(n);
    }
    if (!name) return JS_EXCEPTION;
    if (argc > 1 && !JS_IsUndefined(argv[1]) && !JS_IsNull(argv[1])) {
        if (!JS_IsString(argv[1])) {
            (*env)->DeleteLocalRef(env, name);
            return JS_ThrowTypeError(ctx, "birrHost.event: payload must be a JSON string or null");
        }
        {
            int plen = 0;
            char *p = birr_value_to_utf8(argv[1], &plen);
            if (!p) {
                (*env)->DeleteLocalRef(env, name);
                return JS_EXCEPTION;
            }
            payload = birr_utf8_to_jstring(env, p, plen);
            free(p);
        }
    } else {
        payload = NULL;
    }
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_emitHostEvent, name, payload);
    (*env)->DeleteLocalRef(env, name);
    if (payload) (*env)->DeleteLocalRef(env, payload);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.event: host error");
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_now(JSContext *ctx, JSValueConst this_val,
                           int argc, JSValueConst *argv) {
    (void)this_val;
    (void)argc;
    (void)argv;
    return JS_NewInt64(ctx, birr_now_ms());
}

static JSValue js_birr_readAsset(JSContext *ctx, JSValueConst this_val,
                                 int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring arg;
    jstring result;
    char *bytes;
    int blen = 0;
    JSValue out;
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.readAsset: expected an asset name");
    }
    {
        int alen = 0;
        char *name = birr_value_to_utf8(argv[0], &alen);
        if (!name) return JS_EXCEPTION;
        if (strstr(name, "..") != NULL) {
            free(name);
            return JS_ThrowTypeError(ctx, "birrHost.readAsset: path traversal is not allowed");
        }
        arg = birr_utf8_to_jstring(env, name, alen);
        free(name);
    }
    if (!arg) return JS_EXCEPTION;
    result = (jstring)(*env)->CallObjectMethod(env, g_host.host_obj, g_host.mid_readAsset, arg);
    (*env)->DeleteLocalRef(env, arg);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.readAsset: host error");
    }
    if (!result) return JS_NULL;
    bytes = birr_jstring_to_utf8(env, result, &blen);
    (*env)->DeleteLocalRef(env, result);
    if (!bytes) return JS_EXCEPTION;
    out = JS_NewStringLen(ctx, bytes, (size_t)blen);
    free(bytes);
    return out;
}

/* ---------------- storage ---------------- */

static JSValue js_birr_storage_get(JSContext *ctx, JSValueConst this_val,
                                   int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring key;
    jstring result;
    char *bytes;
    int blen = 0;
    JSValue out;
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.storage.get: expected a key string");
    }
    {
        int klen = 0;
        char *k = birr_value_to_utf8(argv[0], &klen);
        if (!k) return JS_EXCEPTION;
        key = birr_utf8_to_jstring(env, k, klen);
        free(k);
    }
    if (!key) return JS_EXCEPTION;
    result = (jstring)(*env)->CallObjectMethod(env, g_host.host_obj, g_host.mid_storageGet, key);
    (*env)->DeleteLocalRef(env, key);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storage.get: host error");
    }
    if (!result) return JS_NULL;
    bytes = birr_jstring_to_utf8(env, result, &blen);
    (*env)->DeleteLocalRef(env, result);
    if (!bytes) return JS_EXCEPTION;
    out = JS_NewStringLen(ctx, bytes, (size_t)blen);
    free(bytes);
    return out;
}

static JSValue js_birr_storage_set(JSContext *ctx, JSValueConst this_val,
                                   int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring key, val;
    (void)this_val;
    if (argc < 2 || !JS_IsString(argv[0]) || !JS_IsString(argv[1])) {
        return JS_ThrowTypeError(ctx, "birrHost.storage.set: expected key and value strings");
    }
    {
        int klen = 0, vlen = 0;
        char *k = birr_value_to_utf8(argv[0], &klen);
        char *v = birr_value_to_utf8(argv[1], &vlen);
        if (!k || !v) { free(k); free(v); return JS_EXCEPTION; }
        key = birr_utf8_to_jstring(env, k, klen);
        val = birr_utf8_to_jstring(env, v, vlen);
        free(k);
        free(v);
    }
    if (!key || !val) { return JS_EXCEPTION; }
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_storageSet, key, val);
    (*env)->DeleteLocalRef(env, key);
    (*env)->DeleteLocalRef(env, val);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storage.set: host error (value may exceed the platform limit)");
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_storage_remove(JSContext *ctx, JSValueConst this_val,
                                      int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring key;
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.storage.remove: expected a key string");
    }
    {
        int klen = 0;
        char *k = birr_value_to_utf8(argv[0], &klen);
        if (!k) return JS_EXCEPTION;
        key = birr_utf8_to_jstring(env, k, klen);
        free(k);
    }
    if (!key) return JS_EXCEPTION;
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_storageRemove, key);
    (*env)->DeleteLocalRef(env, key);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storage.remove: host error");
    }
    return JS_UNDEFINED;
}

/* Evaluate JSON.parse(text) through the engine's own JSON object — the
 * QuickJS C API has no JS_ParseJSON; this is the supported route. */
static JSValue birr_json_parse_str(const char *bytes, size_t blen) {
    JSValue global = JS_GetGlobalObject(g_host.ctx);
    JSValue jsonObj = JS_GetPropertyStr(g_host.ctx, global, "JSON");
    JSValue parseFn = JS_GetPropertyStr(g_host.ctx, jsonObj, "parse");
    JSValue jstr = JS_NewStringLen(g_host.ctx, bytes, blen);
    JSValue parsed;
    JSValueConst args[1];
    args[0] = jstr;
    parsed = JS_Call(g_host.ctx, parseFn, JS_UNDEFINED, 1, args);
    JS_FreeValue(g_host.ctx, jstr);
    JS_FreeValue(g_host.ctx, parseFn);
    JS_FreeValue(g_host.ctx, jsonObj);
    JS_FreeValue(g_host.ctx, global);
    return parsed;
}

static JSValue js_birr_storage_keys(JSContext *ctx, JSValueConst this_val,
                                    int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring result;
    char *bytes;
    int blen = 0;
    JSValue parsed;
    (void)this_val;
    (void)argc;
    (void)argv;
    result = (jstring)(*env)->CallObjectMethod(env, g_host.host_obj, g_host.mid_storageKeys);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.storage.keys: host error");
    }
    if (!result) return JS_NewArray(ctx);
    bytes = birr_jstring_to_utf8(env, result, &blen);
    (*env)->DeleteLocalRef(env, result);
    if (!bytes) return JS_EXCEPTION;
    parsed = birr_json_parse_str(bytes, (size_t)blen);
    free(bytes);
    return parsed;
}

/* ---------------- clipboard ---------------- */

static JSValue js_birr_clipboard_read(JSContext *ctx, JSValueConst this_val,
                                      int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring result;
    char *bytes;
    int blen = 0;
    JSValue out;
    (void)this_val;
    (void)argc;
    (void)argv;
    result = (jstring)(*env)->CallObjectMethod(env, g_host.host_obj, g_host.mid_clipboardRead);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.clipboard.read: host error");
    }
    if (!result) return JS_NULL;
    bytes = birr_jstring_to_utf8(env, result, &blen);
    (*env)->DeleteLocalRef(env, result);
    if (!bytes) return JS_EXCEPTION;
    out = JS_NewStringLen(ctx, bytes, (size_t)blen);
    free(bytes);
    return out;
}

static JSValue js_birr_clipboard_write(JSContext *ctx, JSValueConst this_val,
                                       int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    jstring val;
    (void)this_val;
    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.clipboard.write: expected a string");
    }
    {
        int vlen = 0;
        char *v = birr_value_to_utf8(argv[0], &vlen);
        if (!v) return JS_EXCEPTION;
        val = birr_utf8_to_jstring(env, v, vlen);
        free(v);
    }
    if (!val) return JS_EXCEPTION;
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_clipboardWrite, val);
    (*env)->DeleteLocalRef(env, val);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.clipboard.write: host error");
    }
    return JS_UNDEFINED;
}

/* ---------------- timers ---------------- */

static JSValue js_birr_set_timeout(JSContext *ctx, JSValueConst this_val,
                                   int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    long id;
    int32_t ms = 0;
    TimerEntry *te;
    (void)this_val;
    if (argc < 2 || !JS_IsFunction(ctx, argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.timers.setTimeout: expected (function, ms)");
    }
    if (!JS_IsUndefined(argv[1]) && !JS_IsNull(argv[1])) {
        JS_ToInt32(ctx, &ms, argv[1]);
    }
    te = (TimerEntry *)malloc(sizeof(TimerEntry));
    if (!te) return JS_EXCEPTION;
    id = ++g_host.next_timer_id;
    te->id = id;
    te->fn = JS_DupValue(ctx, argv[0]);
    te->is_interval = 0;
    te->next = g_host.timers;
    g_host.timers = te;
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_scheduleTimer,
                           (jlong)id, (jlong)ms, JNI_FALSE);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.timers.setTimeout: host scheduler error");
    }
    return JS_NewInt64(ctx, id);
}

static JSValue js_birr_set_interval(JSContext *ctx, JSValueConst this_val,
                                    int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    long id;
    int32_t ms = 0;
    TimerEntry *te;
    (void)this_val;
    if (argc < 2 || !JS_IsFunction(ctx, argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.timers.setInterval: expected (function, ms)");
    }
    if (!JS_IsUndefined(argv[1]) && !JS_IsNull(argv[1])) {
        JS_ToInt32(ctx, &ms, argv[1]);
    }
    te = (TimerEntry *)malloc(sizeof(TimerEntry));
    if (!te) return JS_EXCEPTION;
    id = ++g_host.next_timer_id;
    te->id = id;
    te->fn = JS_DupValue(ctx, argv[0]);
    te->is_interval = 1;
    te->next = g_host.timers;
    g_host.timers = te;
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_scheduleTimer,
                           (jlong)id, (jlong)ms, JNI_TRUE);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        return JS_ThrowInternalError(ctx, "birrHost.timers.setInterval: host scheduler error");
    }
    return JS_NewInt64(ctx, id);
}

static TimerEntry *timer_take_unlocked(long id) {
    /* called only on the engine thread; registry is engine-thread-only */
    TimerEntry **pp = &g_host.timers;
    while (*pp) {
        if ((*pp)->id == id) {
            TimerEntry *found = *pp;
            *pp = found->next;
            return found;
        }
        pp = &(*pp)->next;
    }
    return NULL;
}

static JSValue js_birr_clear_timeout(JSContext *ctx, JSValueConst this_val,
                                     int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    int64_t id = -1;
    TimerEntry *te;
    (void)this_val;
    if (argc < 1 || JS_ToInt64(ctx, &id, argv[0]) < 0) {
        return JS_UNDEFINED;
    }
    te = timer_take_unlocked(id);
    if (te) {
        JS_FreeValue(ctx, te->fn);
        free(te);
        (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_cancelTimer, (jlong)id);
        if ((*env)->ExceptionCheck(env)) {
            (*env)->ExceptionDescribe(env);
            (*env)->ExceptionClear(env);
        }
    }
    return JS_UNDEFINED;
}

static JSValue js_birr_clear_interval(JSContext *ctx, JSValueConst this_val,
                                      int argc, JSValueConst *argv) {
    return js_birr_clear_timeout(ctx, this_val, argc, argv);
}

/* ---------------- httpFetch (promise-returning) ---------------- */

static JSValue js_birr_httpFetch(JSContext *ctx, JSValueConst this_val,
                                 int argc, JSValueConst *argv) {
    JNIEnv *env = birr_engine_env();
    const char *url = NULL;
    char *url_copy = NULL;
    char *options_json = NULL;
    JSValue promise, resolving[2];
    JSValueConst funcs[2];
    FetchEntry *fe;
    jstring jurl, jopts;
    int url_len = 0;
    (void)this_val;

    if (argc < 1 || !JS_IsString(argv[0])) {
        return JS_ThrowTypeError(ctx, "birrHost.httpFetch: expected a URL string");
    }
    url = JS_ToCString(ctx, argv[0]);
    if (!url) return JS_EXCEPTION;
    url_copy = strdup(url);
    url_len = (int)strlen(url_copy);
    JS_FreeCString(ctx, url);
    if (!url_copy) return JS_EXCEPTION;

    if (argc > 1 && JS_IsObject(argv[1])) {
        JSValue j = JS_JSONStringify(ctx, argv[1], JS_UNDEFINED, JS_UNDEFINED);
        if (JS_IsException(j)) {
            free(url_copy);
            return j;
        }
        if (!JS_IsUndefined(j) && !JS_IsNull(j)) {
            options_json = birr_value_to_utf8(j, NULL);
        }
        JS_FreeValue(ctx, j);
        if (!options_json) options_json = strdup("{}");
    } else {
        options_json = strdup("{}");
    }
    if (!options_json) { free(url_copy); return JS_EXCEPTION; }

    promise = JS_NewPromiseCapability(ctx, funcs);
    if (JS_IsException(promise)) {
        free(url_copy);
        free(options_json);
        return promise;
    }
    resolving[0] = funcs[0];
    resolving[1] = funcs[1];

    fe = (FetchEntry *)malloc(sizeof(FetchEntry));
    if (!fe) {
        JS_FreeValue(ctx, promise);
        JS_FreeValue(ctx, resolving[0]);
        JS_FreeValue(ctx, resolving[1]);
        free(url_copy);
        free(options_json);
        return JS_EXCEPTION;
    }
    fe->id = ++g_host.next_fetch_id;
    fe->resolve = JS_DupValue(ctx, resolving[0]);
    fe->reject = JS_DupValue(ctx, resolving[1]);
    /* ownership of the capability funcs moves to the FetchEntry: free originals */
    JS_FreeValue(ctx, resolving[0]);
    JS_FreeValue(ctx, resolving[1]);
    fe->next = g_host.fetches;
    g_host.fetches = fe;

    jurl = birr_utf8_to_jstring(env, url_copy, url_len);
    jopts = birr_utf8_to_jstring(env, options_json, (int)strlen(options_json));
    free(url_copy);
    free(options_json);
    if (!jurl || !jopts) {
        JS_FreeValue(ctx, promise);
        JS_FreeValue(ctx, fe->resolve);
        JS_FreeValue(ctx, fe->reject);
        free(fe);
        return JS_EXCEPTION;
    }
    (*env)->CallVoidMethod(env, g_host.host_obj, g_host.mid_httpFetch,
                           (jlong)fe->id, jurl, jopts);
    (*env)->DeleteLocalRef(env, jurl);
    (*env)->DeleteLocalRef(env, jopts);
    if ((*env)->ExceptionCheck(env)) {
        (*env)->ExceptionDescribe(env);
        (*env)->ExceptionClear(env);
        JS_FreeValue(ctx, promise);
        JS_FreeValue(ctx, fe->resolve);
        JS_FreeValue(ctx, fe->reject);
        free(fe);
        return JS_EXCEPTION;
    }
    return promise;
}

/* ============================ fetch / timer dispatch (engine thread) ============================ */

static FetchEntry *fetch_take(long id) {
    FetchEntry **pp = &g_host.fetches;
    while (*pp) {
        if ((*pp)->id == id) {
            FetchEntry *found = *pp;
            *pp = found->next;
            return found;
        }
        pp = &(*pp)->next;
    }
    return NULL;
}

static void process_fetch(long id, char *response_json, char *error) {
    FetchEntry *fe = fetch_take(id);
    JSValueConst arg;
    if (!fe) return; /* stale completion after shutdown — ignore */
    if (error) {
        JSValue err = JS_NewStringLen(g_host.ctx, error, strlen(error));
        JSValue exc;
        if (JS_IsException(err)) {
            JS_FreeValue(g_host.ctx, fe->resolve);
            JS_FreeValue(g_host.ctx, fe->reject);
            free(fe);
            return;
        }
        exc = JS_NewError(g_host.ctx);
        JS_SetPropertyStr(g_host.ctx, exc, "message", err);
        arg = exc;
        JS_Call(g_host.ctx, fe->reject, JS_UNDEFINED, 1, &arg);
        JS_FreeValue(g_host.ctx, exc);
    } else {
        JSValue parsed;
        size_t rlen = response_json ? strlen(response_json) : 0;
        if (!response_json) {
            JSValue msg = JS_NewString(g_host.ctx, "birrHost.httpFetch: empty response");
            JSValue exc = JS_NewError(g_host.ctx);
            JS_SetPropertyStr(g_host.ctx, exc, "message", msg);
            arg = exc;
            JS_Call(g_host.ctx, fe->reject, JS_UNDEFINED, 1, &arg);
            JS_FreeValue(g_host.ctx, exc);
        } else {
            parsed = birr_json_parse_str(response_json, rlen);
            if (JS_IsException(parsed)) {
                /* response was not valid JSON — reject honestly */
                JSValue exc2;
                JSValue emsg;
                JS_FreeValue(g_host.ctx, parsed);
                emsg = JS_NewString(g_host.ctx, "birrHost.httpFetch: invalid response payload");
                exc2 = JS_NewError(g_host.ctx);
                JS_SetPropertyStr(g_host.ctx, exc2, "message", emsg);
                arg = exc2;
                JS_Call(g_host.ctx, fe->reject, JS_UNDEFINED, 1, &arg);
                JS_FreeValue(g_host.ctx, exc2);
            } else {
                arg = parsed;
                JS_Call(g_host.ctx, fe->resolve, JS_UNDEFINED, 1, &arg);
                JS_FreeValue(g_host.ctx, parsed);
            }
        }
    }
    JS_FreeValue(g_host.ctx, fe->resolve);
    JS_FreeValue(g_host.ctx, fe->reject);
    free(fe);
    birr_drain_jobs();
}

static void process_timer(long id) {
    TimerEntry *te = timer_take_unlocked(id);
    if (!te) return; /* cleared before firing */
    {
        JSValue r = JS_Call(g_host.ctx, te->fn, JS_UNDEFINED, 0, NULL);
        if (JS_IsException(r)) {
            birr_report_exception("timer-callback");
        }
        JS_FreeValue(g_host.ctx, r);
        birr_drain_jobs();
    }
    if (te->is_interval) {
        /* keep the JS function registered for the next fire (Java re-arms) */
        te->next = g_host.timers;
        g_host.timers = te;
    } else {
        JS_FreeValue(g_host.ctx, te->fn);
        free(te);
    }
}


/* ---------------- TextEncoder / TextDecoder platform shim ----------------
 * QuickJS ships neither global; the BirrBrowserEngine bundle requires both.
 * Implemented in JS over Uint8Array with full UTF-8 <-> UTF-16 conversion
 * (surrogate pairs included). Injected at runtime creation. */

static const char BIRR_TEXT_SHIM[] =
"(function(){\n"
"function utf8BytesFromStr(s){var out=[];for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);"
"if(c>=0xD800&&c<=0xDBFF&&i+1<s.length){var d=s.charCodeAt(i+1);if(d>=0xDC00&&d<=0xDFFF){"
"c=0x10000+((c-0xD800)<<10)+(d-0xDC00);i++;}}"
"if(c<0x80)out.push(c);else if(c<0x800){out.push(0xC0|(c>>6),0x80|(c&63));}"
"else if(c<0x10000){out.push(0xE0|(c>>12),0x80|((c>>6)&63),0x80|(c&63));}"
"else{out.push(0xF0|(c>>18),0x80|((c>>12)&63),0x80|((c>>6)&63),0x80|(c&63));}}return out;}\n"
"function strFromUtf8Bytes(bytes){var out='';var i=0;while(i<bytes.length){var b=bytes[i];var c;var extra=0;"
"if(b<0x80){c=b;extra=0;}else if((b&0xE0)===0xC0){c=b&0x1F;extra=1;}"
"else if((b&0xF0)===0xE0){c=b&0x0F;extra=2;}else if((b&0xF8)===0xF0){c=b&0x07;extra=3;}"
"else{c=0xFFFD;extra=0;}"
"for(var k=1;k<=extra;k++){var cont=(i+k<bytes.length)?bytes[i+k]:NaN;"
"if(isNaN(cont)||(cont&0xC0)!==0x80){c=0xFFFD;extra=0;break;}c=(c<<6)|(cont&0x3F);}"
"i+=extra+1;"
"if(c>=0x10000){c-=0x10000;out+=String.fromCharCode(0xD800+(c>>10),0xDC00+(c&0x3FF));}"
"else out+=String.fromCharCode(c);}return out;}\n"
"function TextEncoder(){}"
"TextEncoder.prototype.encode=function(s){return new Uint8Array(utf8BytesFromStr(String(s)));};"
"TextEncoder.prototype.encoding='utf-8';"
"function TextDecoder(){}"
"TextDecoder.prototype.decode=function(u8){var arr;"
"if(u8 instanceof Uint8Array)arr=u8;else if(u8 instanceof ArrayBuffer)arr=new Uint8Array(u8);"
"else if(u8&&u8.buffer instanceof ArrayBuffer)arr=new Uint8Array(u8.buffer,u8.byteOffset||0,u8.byteLength);"
"else arr=new Uint8Array(0);return strFromUtf8Bytes(arr);};"
"globalThis.TextEncoder=TextEncoder;globalThis.TextDecoder=TextDecoder;\n"
"})();";

/* Drain pending promise jobs — QuickJS requires explicit pumping. */
static void birr_drain_jobs(void) {
    JSContext *jctx = NULL;
    for (;;) {
        int r = JS_ExecutePendingJob(g_host.rt, &jctx);
        if (r == 0) break;
        if (r < 0) {
            birr_report_exception("pending-job");
            break;
        }
    }
}

/* ============================ JNI exports ============================ */

JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM *vm, void *reserved) {
    (void)reserved;
    g_host.jvm = vm;
    return JNI_VERSION_1_8;
}

JNIEXPORT jboolean JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_nativeCreate(JNIEnv *env, jobject thiz,
                                                          jint memory_limit_mb) {
    if (g_host.created) {
        birr_call_void_str(env, g_host.mid_hostLog, "engine: already created", 22);
        return JNI_FALSE;
    }
    {
        JavaVM *saved_jvm = g_host.jvm;
        memset(&g_host, 0, sizeof(g_host));
        g_host.jvm = saved_jvm;
    }
    birr_mutex_init(&g_host.q_mu);
    birr_cond_init(&g_host.q_cv);

    g_host.rt = JS_NewRuntime();
    if (!g_host.rt) return JNI_FALSE;
    g_host.ctx = JS_NewContext(g_host.rt);
    if (!g_host.ctx) {
        JS_FreeRuntime(g_host.rt);
        g_host.rt = NULL;
        return JNI_FALSE;
    }
    if (memory_limit_mb > 0) {
        JS_SetMemoryLimit(g_host.rt, (size_t)memory_limit_mb * 1024ULL * 1024ULL);
    }
    JS_SetMaxStackSize(g_host.rt, 6 * 1024ULL * 1024ULL); /* engine thread is created with a 16 MB JVM stack */
    JS_SetHostPromiseRejectionTracker(g_host.rt, birr_promise_rejection_tracker, NULL);

    g_host.host_obj = (*env)->NewGlobalRef(env, thiz);
    if (!g_host.host_obj) return JNI_FALSE;

    {
        jclass cls = (*env)->GetObjectClass(env, thiz);
#define BIRR_MID(name, sig) g_host.mid_##name = (*env)->GetMethodID(env, cls, #name, sig)
        BIRR_MID(httpFetch, "(JLjava/lang/String;Ljava/lang/String;)V");
        BIRR_MID(scheduleTimer, "(JJZ)V");
        BIRR_MID(cancelTimer, "(J)V");
        BIRR_MID(storageGet, "(Ljava/lang/String;)Ljava/lang/String;");
        BIRR_MID(storageSet, "(Ljava/lang/String;Ljava/lang/String;)V");
        BIRR_MID(storageRemove, "(Ljava/lang/String;)V");
        BIRR_MID(storageKeys, "()Ljava/lang/String;");
        BIRR_MID(readAsset, "(Ljava/lang/String;)Ljava/lang/String;");
        BIRR_MID(hostLog, "(Ljava/lang/String;)V");
        BIRR_MID(clipboardRead, "()Ljava/lang/String;");
        BIRR_MID(clipboardWrite, "(Ljava/lang/String;)V");
        BIRR_MID(emitPatch, "(Ljava/lang/String;)V");
        BIRR_MID(emitHostEvent, "(Ljava/lang/String;Ljava/lang/String;)V");
#undef BIRR_MID
        (*env)->DeleteLocalRef(env, cls);
    }

    /* Inject birrHost — the ONLY capability channel (no std/os, no libc). */
    {
        JSValue global = JS_GetGlobalObject(g_host.ctx);
        JSValue host = JS_NewObject(g_host.ctx);
        JSValue storage = JS_NewObject(g_host.ctx);
        JSValue clipboard = JS_NewObject(g_host.ctx);
        JSValue timers = JS_NewObject(g_host.ctx);

        JS_SetPropertyStr(g_host.ctx, host, "patch",
                          JS_NewCFunction(g_host.ctx, js_birr_patch, "patch", 1));
        JS_SetPropertyStr(g_host.ctx, host, "httpFetch",
                          JS_NewCFunction(g_host.ctx, js_birr_httpFetch, "httpFetch", 2));
        JS_SetPropertyStr(g_host.ctx, host, "event",
                          JS_NewCFunction(g_host.ctx, js_birr_event, "event", 2));
        JS_SetPropertyStr(g_host.ctx, host, "now",
                          JS_NewCFunction(g_host.ctx, js_birr_now, "now", 0));
        JS_SetPropertyStr(g_host.ctx, host, "log",
                          JS_NewCFunction(g_host.ctx, js_birr_log, "log", 1));
        JS_SetPropertyStr(g_host.ctx, host, "readAsset",
                          JS_NewCFunction(g_host.ctx, js_birr_readAsset, "readAsset", 1));

        JS_SetPropertyStr(g_host.ctx, storage, "get",
                          JS_NewCFunction(g_host.ctx, js_birr_storage_get, "get", 1));
        JS_SetPropertyStr(g_host.ctx, storage, "set",
                          JS_NewCFunction(g_host.ctx, js_birr_storage_set, "set", 2));
        JS_SetPropertyStr(g_host.ctx, storage, "remove",
                          JS_NewCFunction(g_host.ctx, js_birr_storage_remove, "remove", 1));
        JS_SetPropertyStr(g_host.ctx, storage, "keys",
                          JS_NewCFunction(g_host.ctx, js_birr_storage_keys, "keys", 0));
        JS_SetPropertyStr(g_host.ctx, host, "storage", storage);

        JS_SetPropertyStr(g_host.ctx, clipboard, "read",
                          JS_NewCFunction(g_host.ctx, js_birr_clipboard_read, "read", 0));
        JS_SetPropertyStr(g_host.ctx, clipboard, "write",
                          JS_NewCFunction(g_host.ctx, js_birr_clipboard_write, "write", 1));
        JS_SetPropertyStr(g_host.ctx, host, "clipboard", clipboard);

        JS_SetPropertyStr(g_host.ctx, timers, "setTimeout",
                          JS_NewCFunction(g_host.ctx, js_birr_set_timeout, "setTimeout", 2));
        JS_SetPropertyStr(g_host.ctx, timers, "setInterval",
                          JS_NewCFunction(g_host.ctx, js_birr_set_interval, "setInterval", 2));
        JS_SetPropertyStr(g_host.ctx, timers, "clearTimeout",
                          JS_NewCFunction(g_host.ctx, js_birr_clear_timeout, "clearTimeout", 1));
        JS_SetPropertyStr(g_host.ctx, timers, "clearInterval",
                          JS_NewCFunction(g_host.ctx, js_birr_clear_interval, "clearInterval", 1));
        JS_SetPropertyStr(g_host.ctx, host, "timers", timers);

        JS_SetPropertyStr(g_host.ctx, global, "birrHost", host);
        JS_FreeValue(g_host.ctx, global);
    }

    /* TextEncoder/TextDecoder shim + console (backed by birrHost.log). */
    {
        JSValue r = JS_Eval(g_host.ctx, BIRR_TEXT_SHIM, strlen(BIRR_TEXT_SHIM),
                            "<birr-shims>", JS_EVAL_TYPE_GLOBAL);
        if (JS_IsException(r)) {
            birr_report_exception("shim");
            JS_FreeValue(g_host.ctx, r);
            return JNI_FALSE;
        }
        JS_FreeValue(g_host.ctx, r);
    }

    g_host.created = 1;
    g_host.quitting = 0;
    return JNI_TRUE;
}

JNIEXPORT jboolean JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_loadScript(JNIEnv *env, jobject thiz,
                                                        jstring name, jstring code) {
    char *c_name = NULL;
    char *c_code = NULL;
    int code_len = 0;
    JSValue r;
    jboolean ok = JNI_TRUE;
    (void)thiz;
    if (!g_host.ctx) return JNI_FALSE;
    c_name = birr_jstring_to_utf8(env, name, NULL);
    c_code = birr_jstring_to_utf8(env, code, &code_len);
    if (!c_name || !c_code) {
        free(c_name);
        free(c_code);
        return JNI_FALSE;
    }
    r = JS_Eval(g_host.ctx, c_code, (size_t)code_len, c_name, JS_EVAL_TYPE_GLOBAL);
    if (JS_IsException(r)) {
        birr_report_exception("load-script");
        ok = JNI_FALSE;
    }
    JS_FreeValue(g_host.ctx, r);
    birr_drain_jobs();
    free(c_name);
    free(c_code);
    return ok;
}

JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_postEvent(JNIEnv *env, jobject thiz,
                                                       jstring json) {
    char *c_json = NULL;
    (void)env;
    (void)thiz;
    if (!g_host.created) return;
    c_json = birr_jstring_to_utf8(env, json, NULL);
    if (!c_json) return;
    q_push(Q_EVENT, 0, c_json, NULL);
}

JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_enqueueEval(JNIEnv *env, jobject thiz,
                                                         jstring script) {
    char *c_script = NULL;
    (void)env;
    (void)thiz;
    if (!g_host.created) return;
    c_script = birr_jstring_to_utf8(env, script, NULL);
    if (!c_script) return;
    q_push(Q_EVAL, 0, c_script, NULL);
}

JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_nativeTimerFired(JNIEnv *env, jobject thiz,
                                                              jlong id) {
    (void)env;
    (void)thiz;
    if (!g_host.created) return;
    q_push(Q_TIMER, (long)id, NULL, NULL);
}

JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_nativeFetchCompleted(JNIEnv *env, jobject thiz,
                                                                  jlong id,
                                                                  jstring response_json,
                                                                  jstring error) {
    char *resp = NULL;
    char *err = NULL;
    (void)env;
    (void)thiz;
    if (!g_host.created) return;
    if (response_json) resp = birr_jstring_to_utf8(env, response_json, NULL);
    if (error) err = birr_jstring_to_utf8(env, error, NULL);
    q_push(Q_FETCH, (long)id, resp, err);
}

JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_runLoop(JNIEnv *env, jobject thiz) {
    (void)env;
    (void)thiz;
    if (!g_host.created) return;
    for (;;) {
        QItem *it = q_take();
        if (!it) break; /* quitting and queue drained */
        switch (it->kind) {
            case Q_TIMER:
                process_timer(it->id);
                break;
            case Q_FETCH:
                process_fetch(it->id, it->str1, it->str2);
                it->str1 = NULL;
                it->str2 = NULL;
                break;
            case Q_EVENT: {
                size_t n = strlen(it->str1) + 96;
                char *script = (char *)malloc(n);
                if (script) {
                    snprintf(script, n,
                             "typeof BirrApp!=='undefined'&&typeof BirrApp.onEvent==='function'"
                             "&&BirrApp.onEvent(%s);", it->str1);
                    {
                        JSValue r = JS_Eval(g_host.ctx, script, strlen(script),
                                            "<birr-event>", JS_EVAL_TYPE_GLOBAL);
                        if (JS_IsException(r)) birr_report_exception("event-dispatch");
                        JS_FreeValue(g_host.ctx, r);
                        birr_drain_jobs();
                    }
                    free(script);
                }
                break;
            }
            case Q_EVAL: {
                JSValue r = JS_Eval(g_host.ctx, it->str1, strlen(it->str1),
                                    "<birr-eval>", JS_EVAL_TYPE_GLOBAL);
                if (JS_IsException(r)) birr_report_exception("eval");
                JS_FreeValue(g_host.ctx, r);
                birr_drain_jobs();
                break;
            }
            case Q_QUIT:
                q_item_free(it);
                birr_mutex_lock(&g_host.q_mu);
                g_host.quitting = 1;
                birr_mutex_unlock(&g_host.q_mu);
                /* drain any stragglers so Java->C entries never touch freed state */
                for (;;) {
                    QItem *left = q_take();
                    if (!left) break;
                    q_item_free(left);
                }
                return;
        }
        q_item_free(it);
    }
}

JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_shutdown(JNIEnv *env, jobject thiz) {
    (void)env;
    (void)thiz;
    if (!g_host.created) return;
    {
        QItem *it = (QItem *)malloc(sizeof(QItem));
        if (it) {
            it->kind = Q_QUIT;
            it->id = 0;
            it->str1 = NULL;
            it->str2 = NULL;
            it->next = NULL;
            birr_mutex_lock(&g_host.q_mu);
            if (g_host.q_tail) g_host.q_tail->next = it; else g_host.q_head = it;
            g_host.q_tail = it;
            birr_cond_signal(&g_host.q_cv);
            birr_mutex_unlock(&g_host.q_mu);
        }
    }
}

/*
 * disposeEngine — called by QuickJsHost.dispose() AFTER runLoop has returned
 * (i.e. on the engine thread). Frees QuickJS state and the global ref.
 */
JNIEXPORT void JNICALL
Java_com_imuslim_browser_desktop_QuickJsHost_nativeDispose(JNIEnv *env, jobject thiz) {
    (void)thiz;
    if (!g_host.created) return;
    /* free timers + fetch entries (engine-thread JS values) */
    {
        TimerEntry *t = g_host.timers;
        while (t) {
            TimerEntry *next = t->next;
            JS_FreeValue(g_host.ctx, t->fn);
            free(t);
            t = next;
        }
        g_host.timers = NULL;
        {
            FetchEntry *f = g_host.fetches;
            while (f) {
                FetchEntry *next = f->next;
                JS_FreeValue(g_host.ctx, f->resolve);
                JS_FreeValue(g_host.ctx, f->reject);
                free(f);
                f = next;
            }
            g_host.fetches = NULL;
        }
    }
    if (g_host.ctx) {
        /* collect cyclic objects first, or JS_FreeRuntime asserts on leaks */
        JS_RunGC(g_host.rt);
        JS_FreeContext(g_host.ctx);
        g_host.ctx = NULL;
    }
    if (g_host.rt) {
        JS_RunGC(g_host.rt);
        JS_FreeRuntime(g_host.rt);
        g_host.rt = NULL;
    }
    if (g_host.host_obj) {
        (*env)->DeleteGlobalRef(env, g_host.host_obj);
        g_host.host_obj = NULL;
    }
    birr_mutex_destroy(&g_host.q_mu);
    birr_cond_destroy(&g_host.q_cv);
    g_host.created = 0;
    g_host.quitting = 1;
}

/*
 * BismiLLAH Ar-Rahman Ar-Raheem —
 * SubhaanALLAH wa bihamdih, SubhaanALLAHil-'Azeem, AlhamduLiLLAH,
 * Laa ilaaha illa-ALLAH, wa ALLAHU AKBAR, walaa hawla walaa quwwata illaa biLLAH.
 * Astaghfirullaaha wa atoobu ilayh.
 */
