#!/usr/bin/env bash
# Uploads a zipped extension to the Chrome Web Store with the V2 API.
#
#   scripts/cws-upload.sh path/to/extension.zip
#
# Required environment:
#   CWS_CLIENT_ID, CWS_CLIENT_SECRET, CWS_REFRESH_TOKEN   OAuth credentials
#       whose refresh token carries the scope
#       https://www.googleapis.com/auth/chromewebstore
#   CWS_PUBLISHER_ID, CWS_EXTENSION_ID                    from the Developer Dashboard
# Optional:
#   CWS_PUBLISH=true    also submit the uploaded draft for review
#
# If any required value is missing the script prints a notice and exits 0, so
# a release without store credentials is not a failure.
#
# By default the package is only uploaded as a draft. Nothing reaches users
# until it is submitted for review, by CWS_PUBLISH=true or in the dashboard.
#
# The API cannot create an item: the first version has to be uploaded by hand
# in the Developer Dashboard. It also rejects a package whose manifest version
# is not higher than the one already uploaded.
set -euo pipefail

zip_file=${1:?usage: cws-upload.sh <extension.zip>}
[ -f "$zip_file" ] || { echo "::error::$zip_file does not exist" >&2; exit 1; }

missing=()
for name in CWS_CLIENT_ID CWS_CLIENT_SECRET CWS_REFRESH_TOKEN CWS_PUBLISHER_ID CWS_EXTENSION_ID; do
  [ -n "${!name:-}" ] || missing+=("$name")
done
if [ "${#missing[@]}" -gt 0 ]; then
  echo "::notice::Skipping the Chrome Web Store upload; not set: ${missing[*]}"
  exit 0
fi

# Overridable so the script can be tested against a local stand-in server.
token_url=${CWS_TOKEN_URL:-https://oauth2.googleapis.com/token}
api=${CWS_API_BASE:-https://chromewebstore.googleapis.com}
item="publishers/$CWS_PUBLISHER_ID/items/$CWS_EXTENSION_ID"
poll_seconds=${CWS_POLL_SECONDS:-5}

# request <label> <curl args...>: prints the body, fails with the body on HTTP >= 400.
request() {
  local label=$1 body status
  shift
  body=$(mktemp)
  status=$(curl --silent --show-error --max-time 120 --output "$body" --write-out '%{http_code}' "$@")
  if [ "$status" -ge 400 ]; then
    # The token response never gets here on success, and error bodies carry no credentials.
    echo "::error::Chrome Web Store $label failed with HTTP $status: $(tr -d '\n' < "$body" | cut -c1-600)" >&2
    rm -f "$body"
    return 1
  fi
  cat "$body"
  rm -f "$body"
}

echo "Requesting an access token"
token=$(request "token exchange" --request POST "$token_url" \
  --data-urlencode "client_id=$CWS_CLIENT_ID" \
  --data-urlencode "client_secret=$CWS_CLIENT_SECRET" \
  --data-urlencode "refresh_token=$CWS_REFRESH_TOKEN" \
  --data-urlencode "grant_type=refresh_token" | jq -r '.access_token // empty')
[ -n "$token" ] || { echo "::error::The token response had no access_token." >&2; exit 1; }
echo "::add-mask::$token"
auth=(--header "Authorization: Bearer $token")

echo "Uploading $(basename "$zip_file") to item $CWS_EXTENSION_ID"
response=$(request "upload" --request POST "${auth[@]}" --upload-file "$zip_file" "$api/upload/v2/$item:upload")
state=$(jq -r '.uploadState // "UNKNOWN"' <<<"$response")

tries=0
while [[ "$state" == *IN_PROGRESS* ]]; do
  tries=$((tries + 1))
  if [ "$tries" -gt 60 ]; then
    echo "::error::The upload was still in progress after $((tries * poll_seconds)) seconds." >&2
    exit 1
  fi
  sleep "$poll_seconds"
  response=$(request "status check" "${auth[@]}" "$api/v2/$item:fetchStatus")
  state=$(jq -r '.lastAsyncUploadState // .uploadState // "UNKNOWN"' <<<"$response")
done

if [ "$state" != "SUCCEEDED" ]; then
  echo "::error::Upload state is '$state', expected SUCCEEDED. Response: $(tr -d '\n' <<<"$response" | cut -c1-600)" >&2
  exit 1
fi
echo "Upload succeeded."

if [ "${CWS_PUBLISH:-}" = "true" ]; then
  echo "Submitting the draft for review"
  response=$(request "publish" --request POST "${auth[@]}" --header "Content-Length: 0" "$api/v2/$item:publish")
  echo "Submitted. State: $(jq -r '.state // "not reported"' <<<"$response")"
else
  echo "::notice::Uploaded to the Chrome Web Store as a draft. Submit it for review in the Developer Dashboard, or set the repository variable CWS_PUBLISH to true."
fi
