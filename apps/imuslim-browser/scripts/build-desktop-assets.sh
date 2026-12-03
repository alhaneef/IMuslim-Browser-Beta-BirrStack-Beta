#!/usr/bin/env bash
#
# build-desktop-assets.sh — stage the IMuslim Browser desktop + iOS runtime
# assets and write the pinned integrity manifests.
#
# BismiLLAH Ar-Rahman Ar-Raheem.
#
# Stages the SAME verified asset set into BOTH native shells:
#
#   apps/imuslim-browser/desktop/resources/   (Kotlin JVM Swing shell, jpackage)
#   apps/imuslim-browser/ios/Resources/       (Swift UIKit shell, xcodebuild)
#
# with, in each:
#   birr-engine.js            the BirrBrowserEngine bundle (real engine, never a stub)
#   quran/chapters.json       real Qur'an corpus (114 surahs index)
#   quran/uthmani.json        real Qur'an corpus (6236 ayat, Uthmani script)
#   hadith/bukhari.json       real Sahih al-Bukhari corpus
#   hadith/muslim.json        real Sahih Muslim corpus
#   imuslim-app.js            OPTIONAL — only when BIRR_APP_BUNDLE points at the
#                             BirrStack compiler output (CI); never invented here.
#   integrity-manifest.json   generated: path -> sha256 + byte size per file.
#
# Fail-fast honesty rules:
#   - any missing source file aborts the staging (no placeholders, ever);
#   - if a previously pinned file drifts (sha256 changed), the script aborts
#     and demands a deliberate re-pin (BIRR_ALLOW_DRIFT=1 overrides), so the
#     committed manifest stays a supply-chain contract, not decoration;
#   - measured byte sizes are printed for every staged file in both targets;
#   - after writing both manifests every entry is independently re-hashed
#     against the staged bytes (the writer's own numbers are never trusted).
#
# The desktop shell re-verifies every manifest entry from its classpath at
# startup (Integrity.kt) and refuses to boot on any mismatch; the iOS shell
# does the same from the app bundle (EngineHost.swift). No mock fallback.
#
# Usage (from anywhere):
#   apps/imuslim-browser/scripts/build-desktop-assets.sh
# Env:
#   BIRR_ENGINE_BUNDLE  path to dist/birr-engine.js (default: sibling engine repo)
#   BIRR_APP_BUNDLE     path to the compiled IMuslim app bundle (optional)
#   BIRR_ALLOW_DRIFT    1 to re-pin drifted files deliberately
#
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/../../.." && pwd)"
DESKTOP_DIR="${REPO_ROOT}/apps/imuslim-browser/desktop"
IOS_DIR="${REPO_ROOT}/apps/imuslim-browser/ios"
CORPORA_DIR="${REPO_ROOT}/corpora"
DESKTOP_RES="${DESKTOP_DIR}/resources"
IOS_RES="${IOS_DIR}/Resources"

log() { printf '%s\n' "$*"; }
fail() { printf 'build-desktop-assets.sh: ERROR: %s\n' "$*" >&2; exit 1; }

# ---------------- inputs ----------------

ENGINE_BUNDLE="${BIRR_ENGINE_BUNDLE:-}"
if [ -z "${ENGINE_BUNDLE}" ]; then
    for candidate in \
        "${REPO_ROOT}/../BirrBrowserEngine-Modern-Lightweight-Browser-Engine-Beta/dist/birr-engine.js" \
        "${REPO_ROOT}/BirrBrowserEngine-Modern-Lightweight-Browser-Engine-Beta/dist/birr-engine.js"; do
        if [ -f "${candidate}" ]; then
            ENGINE_BUNDLE="${candidate}"
            break
        fi
    done
fi
[ -n "${ENGINE_BUNDLE}" ] || fail "engine bundle not found. Set BIRR_ENGINE_BUNDLE to dist/birr-engine.js of BirrBrowserEngine-Modern-Lightweight-Browser-Engine-Beta."
[ -f "${ENGINE_BUNDLE}" ] || fail "BIRR_ENGINE_BUNDLE is set but not a file: ${ENGINE_BUNDLE}"

APP_BUNDLE="${BIRR_APP_BUNDLE:-}"
if [ -n "${APP_BUNDLE}" ]; then
    [ -f "${APP_BUNDLE}" ] || fail "BIRR_APP_BUNDLE is set but not a file: ${APP_BUNDLE}"
fi

# ---------------- required real sources (no mock data law) ----------------

require_file() {
    local path="$1" what="$2"
    [ -f "${path}" ] || fail "missing required ${what}: ${path}"
}
require_file "${CORPORA_DIR}/quran/chapters.json"  "Qur'an corpus (chapters index)"
require_file "${CORPORA_DIR}/quran/uthmani.json"   "Qur'an corpus (Uthmani script)"
require_file "${CORPORA_DIR}/hadith/bukhari.json"  "Hadith corpus (Sahih al-Bukhari)"
require_file "${CORPORA_DIR}/hadith/muslim.json"   "Hadith corpus (Sahih Muslim)"

# ---------------- staging (both targets, identical bytes) ----------------

log "BismiLLAH Ar-Rahman Ar-Raheem — staging IMuslim Browser desktop + iOS assets"

mkdir -p "${DESKTOP_RES}/quran" "${DESKTOP_RES}/hadith" \
         "${IOS_RES}/quran"     "${IOS_RES}/hadith"

for RES in "${DESKTOP_RES}" "${IOS_RES}"; do
    install -m 0644 "${ENGINE_BUNDLE}"                  "${RES}/birr-engine.js"
    install -m 0644 "${CORPORA_DIR}/quran/chapters.json" "${RES}/quran/chapters.json"
    install -m 0644 "${CORPORA_DIR}/quran/uthmani.json"  "${RES}/quran/uthmani.json"
    install -m 0644 "${CORPORA_DIR}/hadith/bukhari.json" "${RES}/hadith/bukhari.json"
    install -m 0644 "${CORPORA_DIR}/hadith/muslim.json"  "${RES}/hadith/muslim.json"
    if [ -n "${APP_BUNDLE}" ]; then
        install -m 0644 "${APP_BUNDLE}" "${RES}/imuslim-app.js"
    else
        rm -f "${RES}/imuslim-app.js"
    fi
done

# ---------------- pin drift check (per target) ----------------
# The committed manifests are a contract. If a file that was previously PINNED
# now hashes differently, refuse until the re-pin is deliberate.

check_drift() {
    local manifest="$1" root="$2" shellname="$3"
    if [ -f "${manifest}" ] && [ "${BIRR_ALLOW_DRIFT:-0}" != "1" ]; then
        python3 - "${manifest}" "${root}" "${shellname}" <<'PYDRIFT'
import hashlib, json, os, sys

manifest_path, root, shellname = sys.argv[1], sys.argv[2], sys.argv[3]
manifest = json.load(open(manifest_path))
drifted = []
for entry in manifest.get("entries", []):
    if not entry.get("pinned"):
        continue
    path, expected = entry["path"], entry["sha256"]
    staged = os.path.join(root, path)
    if not os.path.isfile(staged):
        continue  # absence is reported by the writer below, not here
    digest = hashlib.sha256(open(staged, "rb").read()).hexdigest()
    if digest.lower() != expected.lower():
        drifted.append((path, expected, digest))
if drifted:
    sys.stderr.write("build-desktop-assets.sh: PIN DRIFT detected (%s supply-chain contract):\n" % shellname)
    for path, expected, digest in drifted:
        sys.stderr.write("  %s\n    committed pin: %s\n    staged hash:   %s\n" % (path, expected, digest))
    sys.stderr.write(
        "A pinned asset changed. If this change is DELIBERATE (engine/corpus "
        "upgrade), re-run with BIRR_ALLOW_DRIFT=1 so the new pins are an "
        "explicit, reviewed commit. Aborting.\n")
    sys.exit(1)
PYDRIFT
    fi
}
check_drift "${DESKTOP_RES}/integrity-manifest.json" "${DESKTOP_RES}" "desktop/resources"
check_drift "${IOS_RES}/integrity-manifest.json"     "${IOS_RES}"     "ios/Resources"

# ---------------- integrity manifests (deterministic, per target) ----------------

write_manifest() {
    local root="$1" shellname="$2"
    python3 - "${root}" "${shellname}" "${APP_BUNDLE}" <<'PYWRITE'
import hashlib, json, os, sys

root, shellname, app_bundle = sys.argv[1], sys.argv[2], sys.argv[3]

SOURCES = {
    "birr-engine.js": "BirrBrowserEngine dist bundle (BirrBrowserEngine-Modern-Lightweight-Browser-Engine-Beta#main)",
    "quran/chapters.json": "corpora/quran/chapters.json (114 surahs index)",
    "quran/uthmani.json": "corpora/quran/uthmani.json (6236 ayat, Uthmani script)",
    "hadith/bukhari.json": "corpora/hadith/bukhari.json (Sahih al-Bukhari)",
    "hadith/muslim.json": "corpora/hadith/muslim.json (Sahih Muslim)",
    "imuslim-app.js": "BirrStack compiler output staged via BIRR_APP_BUNDLE (unpinned: produced by CI)",
}

def entry_for(path):
    full = os.path.join(root, path)
    data = open(full, "rb").read()
    return {
        "path": path,
        "bytes": len(data),
        "sha256": hashlib.sha256(data).hexdigest(),
        "pinned": path != "imuslim-app.js",
        "source": SOURCES[path],
    }

def entry_sha(m, p):
    for e in m["entries"]:
        if e["path"] == p:
            return e["sha256"]
    return "?"

def print_report(m, paths):
    total = 0
    print("Staged assets (%s, measured):" % shellname)
    for p in paths:
        size = os.path.getsize(os.path.join(root, p))
        total += size
        pin = "unpinned" if p == "imuslim-app.js" else "pinned"
        print("  %-24s %10d bytes  %-8s  %s" % (p, size, pin, entry_sha(m, p)))
    print("  %-24s %10d bytes" % ("TOTAL", total))
    print("integrity-manifest.json written: %d entries" % len(paths))

required = ["birr-engine.js", "quran/chapters.json", "quran/uthmani.json",
            "hadith/bukhari.json", "hadith/muslim.json"]
missing = [p for p in required if not os.path.isfile(os.path.join(root, p))]
if missing:
    sys.stderr.write("build-desktop-assets.sh: %s staging incomplete, missing: %s\n" % (shellname, ", ".join(missing)))
    sys.exit(1)

paths = sorted(required + (["imuslim-app.js"] if app_bundle else []))
manifest = {
    "format": "imuslim-desktop-ios-assets-integrity",
    "formatVersion": 1,
    "shell": shellname,
    "notes": (
        "Pinned sha256 record for the staged runtime assets. The engine bundle "
        "and the four corpora files are PINNED: scripts/build-desktop-assets.sh "
        "fails if the staged files drift from these hashes (deliberate re-pins "
        "require BIRR_ALLOW_DRIFT=1). The app bundle imuslim-app.js is CI-built "
        "and appended as an unpinned entry when BIRR_APP_BUNDLE is provided. "
        "The desktop shell re-verifies every entry from its classpath at startup "
        "(Integrity.kt) and the iOS shell from the app bundle (EngineHost.swift); "
        "both refuse to run on any mismatch."
    ),
    "entries": [entry_for(p) for p in paths],
}

with open(os.path.join(root, "integrity-manifest.json"), "w", encoding="utf-8") as out:
    json.dump(manifest, out, indent=2, ensure_ascii=False)
    out.write("\n")

print_report(manifest, paths)
PYWRITE
}
write_manifest "${DESKTOP_RES}" "desktop"
write_manifest "${IOS_RES}" "ios"

# ---------------- independent verification pass (both manifests) ----------------
# Re-hash every staged file against the written manifests (the writer's own
# numbers are never trusted alone).

python3 - "${DESKTOP_RES}" "${IOS_RES}" <<'PYVERIFY'
import hashlib, json, os, sys

desktop, ios = sys.argv[1], sys.argv[2]
for root, shellname in ((desktop, "desktop/resources"), (ios, "ios/Resources")):
    manifest = json.load(open(os.path.join(root, "integrity-manifest.json")))
    assert manifest["format"] == "imuslim-desktop-ios-assets-integrity", shellname
    assert manifest["shell"] == shellname.split("/")[0], shellname
    assert len(manifest["entries"]) >= 5, shellname
    for entry in manifest["entries"]:
        full = os.path.join(root, entry["path"])
        data = open(full, "rb").read()
        assert len(data) == entry["bytes"], entry["path"]
        assert hashlib.sha256(data).hexdigest() == entry["sha256"], entry["path"]
print("integrity manifests self-verified in both shells: every entry re-hashed against the staged bytes")
PYVERIFY

# ---------------- cross-shell byte equality ----------------
# Both shells must carry IDENTICAL bytes for every entry — one verified asset
# set, two native deliveries.

python3 - "${DESKTOP_RES}" "${IOS_RES}" <<'PYEQ'
import hashlib, json, os, sys

desktop, ios = sys.argv[1], sys.argv[2]
d_manifest = json.load(open(os.path.join(desktop, "integrity-manifest.json")))
i_manifest = json.load(open(os.path.join(ios, "integrity-manifest.json")))
d_paths = {e["path"] for e in d_manifest["entries"]}
i_paths = {e["path"] for e in i_manifest["entries"]}
if d_paths != i_paths:
    sys.stderr.write("build-desktop-assets.sh: staged entry sets differ between shells: %s vs %s\n"
                     % (sorted(d_paths), sorted(i_paths)))
    sys.exit(1)
for entry in d_manifest["entries"]:
    d_bytes = open(os.path.join(desktop, entry["path"]), "rb").read()
    i_bytes = open(os.path.join(ios, entry["path"]), "rb").read()
    if d_bytes != i_bytes:
        sys.stderr.write("build-desktop-assets.sh: byte mismatch between shells for %s\n" % entry["path"])
        sys.exit(1)
print("cross-shell byte equality verified: desktop/resources and ios/Resources carry identical bytes")
PYEQ

log "Staging complete. Commit the staged files in desktop/resources/ and ios/Resources/."
