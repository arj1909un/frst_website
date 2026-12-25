#!/usr/bin/env bash
set -euo pipefail

root="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$root/pragyabakery"
npm ci
npm run build
cd dist/dessert-trail/browser
archive="$root/pragyabakery-site.zip"
rm -f "$archive"
zip -qr "$archive" .
echo "Packaging complete. Output: $archive"
