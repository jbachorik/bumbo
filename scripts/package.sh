#!/usr/bin/env bash
# Zips the built extensions for store upload or a GitHub release.
#
#   npm run package        build, then write dist/release/*.zip and SHA256SUMS
#
# Each archive has manifest.json at its root, which is what the Chrome Web
# Store and addons.mozilla.org expect.
set -euo pipefail
cd "$(dirname "$0")/.."

command -v zip >/dev/null || { echo "the 'zip' command is required" >&2; exit 1; }

version=$(node -p 'require("./package.json").version')
out="$PWD/dist/release"
rm -rf "$out"
mkdir -p "$out"

pack() { # pack <built dir> <archive name>
  local dir="dist/$1" archive="$out/$2"
  [ -f "$dir/manifest.json" ] || { echo "$dir is not built; run 'npm run build' first" >&2; exit 1; }
  local built
  built=$(node -p "require('./$dir/manifest.json').version")
  [ "$built" = "$version" ] || { echo "$dir is version $built, package.json is $version; rebuild" >&2; exit 1; }
  # -X drops extra file attributes; sorted input keeps the entry order stable.
  (cd "$dir" && find . -type f | LC_ALL=C sort | zip -X -q -9 "$archive" -@)
  echo "  $archive"
}

echo "Packaging Bumbo $version"
pack extension "bumbo-chromium-$version.zip"
pack firefox "bumbo-firefox-$version.zip"
(cd "$out" && sha256sum ./*.zip | sed 's# \./# #' > SHA256SUMS)
echo "  $out/SHA256SUMS"
