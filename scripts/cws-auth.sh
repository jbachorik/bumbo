#!/usr/bin/env bash
# Gets a Chrome Web Store refresh token and stores the three OAuth values the
# release workflow needs as GitHub Actions secrets.
#
#   scripts/cws-auth.sh [owner/repo]
#
# Sets CWS_CLIENT_ID, CWS_CLIENT_SECRET and CWS_REFRESH_TOKEN on the repository
# (default: the one `gh repo view` reports for the current checkout).
#
# Needs: gh (logged in, with access to the repository's secrets), curl, node,
# and a Google Cloud OAuth client of type "Desktop app" in a project with the
# Chrome Web Store API enabled (docs/PUBLISHING.md §1.6).
#
# Flow: opens Google sign-in for the scope
# https://www.googleapis.com/auth/chromewebstore with a loopback redirect.
# Nothing listens on that port, so the browser then shows "can't connect to
# localhost"; copy the `code` value from its address bar. Desktop clients
# accept any loopback port (Google's "Loopback IP address" redirect option),
# which replaces the deprecated out-of-band flow.
#
# Secrets are read without echo, never printed, and never written to disk.
set -euo pipefail

repo=${1:-$(gh repo view --json nameWithOwner --jq .nameWithOwner)}
redirect=http://localhost:8818
scope=https://www.googleapis.com/auth/chromewebstore

read -rp  "OAuth client ID: " client_id
read -rsp "OAuth client secret (hidden): " client_secret
echo

url="https://accounts.google.com/o/oauth2/v2/auth?response_type=code&access_type=offline&prompt=consent&client_id=${client_id}&redirect_uri=${redirect}&scope=${scope}"
echo
echo "Sign in as the account that owns the Chrome Web Store item."
echo "If Google warns that the app is unverified: Advanced -> continue."
echo "The browser then shows \"can't connect to localhost\". That is expected:"
echo "copy the value of 'code=' from the address bar (up to '&scope')."
open "$url" 2>/dev/null || xdg-open "$url" 2>/dev/null || echo "Open this URL: $url"
echo
read -rsp "Authorization code (hidden): " code
echo

resp=$(curl --silent --show-error https://oauth2.googleapis.com/token \
  --data-urlencode "code=$code" \
  --data-urlencode "client_id=$client_id" \
  --data-urlencode "client_secret=$client_secret" \
  --data-urlencode "redirect_uri=$redirect" \
  --data-urlencode "grant_type=authorization_code")
# Prints only the refresh token; on failure prints Google's error, which carries no secret.
refresh=$(printf '%s' "$resp" | node -e '
  let s = "";
  process.stdin.on("data", (d) => (s += d)).on("end", () => {
    const j = JSON.parse(s);
    if (!j.refresh_token) {
      console.error("No refresh_token in the token response: " + (j.error_description || j.error || "unknown error"));
      process.exit(1);
    }
    process.stdout.write(j.refresh_token);
  });
')

printf '%s' "$client_id"     | gh secret set CWS_CLIENT_ID     --repo "$repo"
printf '%s' "$client_secret" | gh secret set CWS_CLIENT_SECRET --repo "$repo"
printf '%s' "$refresh"       | gh secret set CWS_REFRESH_TOKEN --repo "$repo"
echo "Stored CWS_CLIENT_ID, CWS_CLIENT_SECRET and CWS_REFRESH_TOKEN on $repo."
