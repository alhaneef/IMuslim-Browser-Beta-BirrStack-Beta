# BismiLLAH Ar-Rahman Ar-Raheem — IMuslim Browser Edition A (desktop shell).
#
# Builds the desktop JNI library `birrquickjs`:
#   - upstream Bellard QuickJS, vendored UNPATCHED (see QUICKJS-BUILD.md for
#     the pinned commit, the exact file list and the sha256 verification the
#     CI performs);
#   - birr_quickjs_jni.c, the JNI host bridge (the ONLY capability channel:
#     no quickjs-libc, no std/os surface in JS).
#
# Consumed by the Gradle `cmakeConfigure` / `buildJni` tasks in
# apps/imuslim-browser/desktop/build.gradle.kts. Output per platform:
#   Windows  birrquickjs.dll   (MinGW-w64 gcc — see QUICKJS-BUILD.md flags)
#   Linux    libbirrquickjs.so
#   macOS    libbirrquickjs.dylib
#
# The QuickJS sources live in src/main/cpp/quickjs/ and are staged by the
# release-desktop workflow (clone upstream at the pinned commit, copy the
# exact file list from QUICKJS-BUILD.md). If they are missing, this build
# fails loudly instead of silently producing a broken shell — no WebView
# substitute exists and none may be introduced (Edition A Law 2).

cmake_minimum_required(VERSION 3.16)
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
            "The release-desktop workflow vendors QuickJS by cloning "
            "https://github.com/bellard/quickjs at the pinned commit recorded "
            "in QUICKJS-BUILD.md and copying the file list into "
            "src/main/cpp/quickjs/ . Run that vendoring step before building. "
            "No WebView substitute exists and none may be introduced.")
    endif()
endforeach()

find_package(JNI REQUIRED)

add_library(birrquickjs SHARED
    birr_quickjs_jni.c
    ${QUICKJS_SOURCES}
)

target_include_directories(birrquickjs PRIVATE
    ${QUICKJS_DIR}
    ${JNI_INCLUDE_DIRS}
)

target_compile_definitions(birrquickjs PRIVATE
    _GNU_SOURCE
    CONFIG_VERSION="bellard-quickjs-1febd3c"
)

if(WIN32)
    # MinGW/Windows: no libm (msvcrt covers it); winmm links the time APIs
    # QuickJS core uses for its internal clock on Windows.
    target_link_libraries(birrquickjs winmm)
else()
    target_link_libraries(birrquickjs m)
endif()

# Hardening + visibility: only the JNI exports leave the library.
if(NOT WIN32)
    target_compile_options(birrquickjs PRIVATE
        -O2
        -fvisibility=hidden
        -fno-strict-aliasing   # QuickJS casts function pointers (js_call_c_function)
    )
    target_link_options(birrquickjs PRIVATE -fvisibility=hidden)
endif()
if(WIN32 AND MINGW)
    target_compile_options(birrquickjs PRIVATE -O2 -fno-strict-aliasing)
endif()
