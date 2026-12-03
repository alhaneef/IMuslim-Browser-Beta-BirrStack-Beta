# BismiLLAH Ar-Rahman Ar-Raheem — IMuslim Browser Edition A (Android shell).
# R8 / ProGuard rules (release runs with minifyEnabled true + shrinkResources true).
#
# The JS <-> native surface is JNI, resolved BY NAME at runtime:
#   - QuickJsEngine.native* methods are entry points called from C (JNI) — names
#     must survive R8.
#   - QuickJsEngine.NativeBridge methods are called from libbirrquickjs via
#     GetMethodID by name — every member must survive R8.
# The BirrNativeRuntime addresses views via JSON, never reflection, but keeping
# the runtime package intact keeps stack traces and the patch protocol debuggable.

-keep class com.birrstack.native.** { *; }
-keep class com.imuslim.browser.MainActivity { *; }

# JNI native method entry points (name-preserving, defensive).
-keepclasseswithmembernames class * {
    native <methods>;
}

# Keep stack traces honest in release builds.
-keepattributes SourceFile,LineNumberTable
-renamesourcefileattribute SourceFile

# org.json is provided by the Android platform; never strip its API contract.
-dontwarn org.json.**
