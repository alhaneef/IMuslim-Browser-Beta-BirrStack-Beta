# BismiLLAH Ar-Rahman Ar-Roheem.

# IMuslim Browser — iOS shell (Edition A)

UIKit renderer implementing the BirrStack NativeDOM patch protocol; BirrBrowserEngine hosted in JavaScriptCore (a real JS VM — NOT a WebView); network via URLSession with platform audited TLS. Resources staged by `scripts/build-desktop-assets.sh` with integrity manifest.

## Honest ledger (protocol 2.15)
- No Xcode/macOS in the authoring sandbox: the .ipa is CI-produced by .github/workflows/release-ios.yml (macos-latest + xcodegen + xcodebuild). Unsigned staging IPA by default; signed release requires Apple distribution secrets (documented in the workflow).
- `project.yml` (XcodeGen) is the source of truth for the Xcode project; the pbxproj is generated, never committed by hand.

Alhamdulillah.
