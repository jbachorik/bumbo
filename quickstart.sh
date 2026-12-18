#!/usr/bin/env bash
# Bumbo quick start: install, build, say how to load the extension, serve the demo.
#
#   ./quickstart.sh            install + build + serve the demo
#   ./quickstart.sh --no-demo  install + build only
#   PORT=8080 ./quickstart.sh  serve the demo on another port
set -euo pipefail
cd "$(dirname "$0")"

serve_demo=1
for arg in "$@"; do
  case "$arg" in
    --no-demo) serve_demo=0 ;;
    -h|--help) sed -n '2,6s/^# \{0,1\}//p' "$0"; exit 0 ;;
    *) echo "unknown option: $arg (try --help)" >&2; exit 2 ;;
  esac
done

command -v node >/dev/null || { echo "Node.js is required (22.18 or newer): https://nodejs.org/" >&2; exit 1; }
node -e '
  const [maj, min] = process.versions.node.split(".").map(Number);
  if (maj < 22 || (maj === 22 && min < 18)) {
    console.error(`Node.js 22.18 or newer is required; found ${process.versions.node}.`);
    process.exit(1);
  }'

# Skip the browser download: it is only needed for `npm test`.
if [ ! -d node_modules ] || [ package-lock.json -nt node_modules ]; then
  echo "==> Installing dependencies"
  PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm ci --no-audit --no-fund
fi

echo "==> Building"
node scripts/build.ts

cat <<MSG

Built:
  Chromium extension  $PWD/dist/extension
  Firefox extension   $PWD/dist/firefox   (not tested in Firefox)

Load in Chrome, Edge or Brave:
  1. Open chrome://extensions and turn on Developer mode.
  2. Click "Load unpacked" and choose dist/extension.

Load in Firefox 140+:
  1. Open about:debugging#/runtime/this-firefox
  2. Click "Load Temporary Add-on" and choose dist/firefox/manifest.json.

Then open a supported AI chat site and click the round button at the lower right.

MSG

if [ "$serve_demo" = 1 ]; then
  echo "==> Serving the demo (Ctrl+C to stop)"
  exec node scripts/serve.ts
fi
