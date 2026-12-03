# BismiLLAH Ar-Rahman Ar-Raheem — IMuslim Browser Edition A (Android shell).
#
# Builds libbirrquickjs.so: the vendored QuickJS interpreter (upstream sources,
# unpatched — see QUICKJS-VENDOR.md) plus the JNI host bridge (birr_jni.c).
#
# The QuickJS sources live in app/src/main/cpp/quickjs/ and are staged by the
# release-android workflow (clone upstream at the pinned commit, copy the exact
# file list from QUICKJS-VENDOR.md). If they are missing, this build fails
# loudly instead of silently producing a broken shell.

cmake_minimum_required(VERSION 3.22.1)
project(birrquickjs C)

set(QUICKJS_DIR ${CMAKE_CURRENT_SOURCE_DIR}/quickjs)
set(QUICKJS_SOURCES
    ${QUICKJS_DIR}/quickjs.c
    ${QUICKJS_DIR}/cutils.c
    ${QUICKJS_DIR}/libregexp.c
    ${QUICKJS_DIR}/libunicode.c
    ${QUICKJS_DIR}/dtoa.c
)

foreach(quickjs_source IN LISTS QUICKJS_SOURCES)
    if(NOT EXISTS ${quickjs_source})
        message(FATAL_ERROR
            "QuickJS upstream source missing: ${quickjs_source}\n"
            "The release-android workflow vendors QuickJS by cloning "
            "https://github.com/bellard/quickjs at the pinned commit recorded "
            "in QUICKJS-VENDOR.md and copying the file list into "
            "app/src/main/cpp/quickjs/ . Run that vendoring step before "
            "building. No WebView substitute exists and none may be introduced.")
    endif()
endforeach()

add_library(birrquickjs SHARED
    birr_jni.c
    ${QUICKJS_SOURCES}
)

target_include_directories(birrquickjs PRIVATE ${QUICKJS_DIR})
target_compile_definitions(birrquickjs PRIVATE
    _GNU_SOURCE
    CONFIG_VERSION="bellard-quickjs-1febd3c"
)

# Pure C, no C++ runtime needed (ANDROID_STL=none). libm for the math used by
# QuickJS; liblog is intentionally NOT linked: all diagnostics route through
# the JNI bridge (birrHost.log) so behavior stays auditable from one channel.
target_link_libraries(birrquickjs m)
