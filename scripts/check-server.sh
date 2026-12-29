#!/bin/sh
# Checks redirects, headers and routing on a running container.
# Usage: scripts/check-server.sh [base URL]
BASE=${1:-http://localhost:3002}
SITE=${SITE_URL:-https://atlasagents.dev}
APP=${APP_URL:-https://app.atlasagents.dev}
fails=0

# expect <host or -> <path> <status> [location]
expect() {
  [ "$1" = - ] && host=localhost || host=$1
  got=$(curl -s -m 15 -o /dev/null -H "Host: $host" -w '%{http_code} %header{location}' "$BASE$2")
  want="$3 $4"
  if [ "$got" = "$want" ]; then echo "ok    $1 $2"
  else echo "FAIL  $1 $2: got '$got', want '$want'"; fails=$((fails + 1)); fi
}
# header <path> <text the response headers must contain>
header() {
  if curl -s -m 15 -D - -o /dev/null "$BASE$1" | grep -qiF "$2"; then echo "ok    $1 $2"
  else echo "FAIL  $1 is missing '$2'"; fails=$((fails + 1)); fi
}

for path in / /terms /terms/ /agents /agents/support /pricing /robots.txt /sitemap.xml /assets/favicon.png; do
  expect - $path 200
done
expect - /nope 404
expect - /agents/nope 404
expect - "/login?deploy=true" 307 "$APP/login?deploy=true"
expect - /login 307 "$APP/login"
expect - "/register?deploy=true" 307 "$APP/register?deploy=true"
expect - /dashboard/byos/connect 307 "$APP/dashboard/byos/connect"
expect - /reset-password/abc 307 "$APP/reset-password/abc"
expect - /admin 307 "$APP/admin"
expect - "/signup?a=1" 307 "$APP/register?a=1"
expect - /signup 307 "$APP/register"
expect - /loginx 404
expect sovereignml.com "/a/b?c=1" 307 "$SITE/a/b?c=1"
expect www.sovereignml.com /pricing 307 "$SITE/pricing"
expect app.sovereignml.com /x/y 308 "$APP/x/y"
expect www.atlasagents.dev /pricing 308 "$SITE/pricing"
expect - /ingest/static/array.js 200

for path in / /nope; do
  header $path "x-content-type-options: nosniff"
  header $path "x-frame-options: DENY"
  header $path "referrer-policy: strict-origin-when-cross-origin"
  header $path "permissions-policy: camera=(), microphone=(), geolocation=()"
  header $path "strict-transport-security: max-age=63072000; includeSubDomains; preload"
done

[ "$fails" -eq 0 ] && echo "all passed" || { echo "$fails failed"; exit 1; }
