#!/bin/bash

set -euo pipefail

: "${GITHUB_APP_TOKEN:?Missing GITHUB_APP_TOKEN}"
: "${DRONE_PULL_REQUEST:?Missing DRONE_PULL_REQUEST}"
: "${DRONE_REPO:?Missing DRONE_REPO}"
: "${DRONE_BUILD_NUMBER:?Missing DRONE_BUILD_NUMBER}"
: "${DRONE_BUILD_LINK:?Missing DRONE_BUILD_LINK}"

REPORT_FILE="allure-report/index.html"
if [ ! -s "$REPORT_FILE" ]; then
  echo "Missing single-file Allure report at ${REPORT_FILE}" >&2
  exit 1
fi

REPORT_ASSET="allure-report-pr-${DRONE_PULL_REQUEST}-build-${DRONE_BUILD_NUMBER}.html"

GH_API="https://api.github.com/repos/${DRONE_REPO}"
TAG_NAME="pr-${DRONE_PULL_REQUEST}-playwright-report"

RELEASE_RESPONSE_FILE="$(mktemp)"
RELEASE_HTTP_CODE="$(curl -sS -o "$RELEASE_RESPONSE_FILE" -w "%{http_code}" \
  -H "Authorization: Bearer ${GITHUB_APP_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  "${GH_API}/releases/tags/${TAG_NAME}")"

if [ "$RELEASE_HTTP_CODE" = "404" ]; then
  RELEASE_HTTP_CODE="$(curl -sS -o "$RELEASE_RESPONSE_FILE" -w "%{http_code}" -X POST \
    -H "Authorization: Bearer ${GITHUB_APP_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    "${GH_API}/releases" \
    -d "$(jq -n --arg tag "$TAG_NAME" --arg name "Allure Report PR #${DRONE_PULL_REQUEST}" '{tag_name:$tag,name:$name,prerelease:true,draft:false}')")"
fi

if ! [[ "$RELEASE_HTTP_CODE" =~ ^2 ]]; then
  echo "Failed to fetch/create release (HTTP ${RELEASE_HTTP_CODE})"
  echo "Response (first 30 lines):"
  sed -n '1,30p' "$RELEASE_RESPONSE_FILE"
  rm -f "$RELEASE_RESPONSE_FILE"
  exit 1
fi

if ! jq -e . "$RELEASE_RESPONSE_FILE" >/dev/null 2>&1; then
  echo "Release API returned non-JSON response"
  sed -n '1,30p' "$RELEASE_RESPONSE_FILE"
  rm -f "$RELEASE_RESPONSE_FILE"
  exit 1
fi

RELEASE_ID="$(jq -r '.id // empty' "$RELEASE_RESPONSE_FILE")"
if [ -z "$RELEASE_ID" ]; then
  echo "Release response missing id"
  sed -n '1,30p' "$RELEASE_RESPONSE_FILE"
  rm -f "$RELEASE_RESPONSE_FILE"
  exit 1
fi

OLD_ASSET_IDS="$(jq -r \
  --arg old_prefix "playwright-report-pr-${DRONE_PULL_REQUEST}-" \
  --arg new_prefix "allure-report-pr-${DRONE_PULL_REQUEST}-build-" \
  '.assets[]? | select((.name | startswith($old_prefix)) or (.name | startswith($new_prefix))) | .id' \
  "$RELEASE_RESPONSE_FILE")"

rm -f "$RELEASE_RESPONSE_FILE"

ASSET_RESPONSE_FILE="$(mktemp)"
UPLOAD_HTTP_CODE="$(curl -sS -o "$ASSET_RESPONSE_FILE" -w "%{http_code}" -X POST \
  -H "Authorization: Bearer ${GITHUB_APP_TOKEN}" \
  -H "Content-Type: text/html" \
  --data-binary @"${REPORT_FILE}" \
  "https://uploads.github.com/repos/${DRONE_REPO}/releases/${RELEASE_ID}/assets?name=${REPORT_ASSET}")"

if ! [[ "$UPLOAD_HTTP_CODE" =~ ^2 ]]; then
  echo "Failed to upload report asset (HTTP ${UPLOAD_HTTP_CODE})"
  echo "Response (first 30 lines):"
  sed -n '1,30p' "$ASSET_RESPONSE_FILE"
  rm -f "$ASSET_RESPONSE_FILE"
  exit 1
fi

if ! jq -e . "$ASSET_RESPONSE_FILE" >/dev/null 2>&1; then
  echo "Asset upload returned non-JSON response"
  sed -n '1,30p' "$ASSET_RESPONSE_FILE"
  rm -f "$ASSET_RESPONSE_FILE"
  exit 1
fi

DOWNLOAD_URL="$(jq -r '.browser_download_url // empty' "$ASSET_RESPONSE_FILE")"
rm -f "$ASSET_RESPONSE_FILE"
if [ -z "$DOWNLOAD_URL" ]; then
  echo "Upload succeeded but browser_download_url is missing"
  exit 1
fi

COMMENT_BODY=$(cat <<EOF
Allure report for this PR build (download and open in a browser):
* ${DOWNLOAD_URL}

Drone build: ${DRONE_BUILD_LINK}
EOF
)

GH_COMMENT_RESPONSE=$(curl -sS -X POST \
  -H "Authorization: Bearer ${GITHUB_APP_TOKEN}" \
  -H "Accept: application/vnd.github+json" \
  "${GH_API}/issues/${DRONE_PULL_REQUEST}/comments" \
  -d "$(jq -n --arg body "$COMMENT_BODY" '{body: $body}')")

if ! echo "$GH_COMMENT_RESPONSE" | jq -e . >/dev/null 2>&1; then
  echo "GitHub comment API returned non-JSON response"
  echo "$GH_COMMENT_RESPONSE"
  exit 1
fi

GH_COMMENT_URL="$(echo "$GH_COMMENT_RESPONSE" | jq -r '.html_url // empty')"
if [ -z "$GH_COMMENT_URL" ]; then
  echo "Failed to create GitHub PR comment"
  echo "$GH_COMMENT_RESPONSE"
  exit 1
fi

for ASSET_ID in $OLD_ASSET_IDS; do
  curl -fsS -o /dev/null -X DELETE \
    -H "Authorization: Bearer ${GITHUB_APP_TOKEN}" \
    -H "Accept: application/vnd.github+json" \
    "${GH_API}/releases/assets/${ASSET_ID}"
done

echo "Uploaded report asset: ${DOWNLOAD_URL}"
echo "Posted PR comment: ${GH_COMMENT_URL}"
