#!/bin/bash
# Copy the exhibition into a clone of the website repository.   bash sync.sh /path/to/clone
# DAILY.md holds working notes and stays out: the repository is public.
set -euo pipefail
src=$(cd "$(dirname "$0")/.." && pwd); dst=$(cd "$1" && pwd)
[ -d "$dst/.git" ] || { echo "$dst is not a git clone" >&2; exit 1; }
mkdir -p "$dst/api" "$dst/img" "$dst/days" "$dst/daily"
cp "$src/index.html" "$src/moderate.html" "$src/days.js" "$src/photos.json" "$src/README.md" "$dst/"
cp "$src"/api/*.js "$dst/api/"
cp "$src"/days/*.json "$dst/days/"
cp "$src"/daily/*.{py,js,json,sh} "$dst/daily/"
grep -ohE '"id": "[0-9]+"' "$src"/days/*.json | grep -o '[0-9]*' | sort -u | while read -r id; do cp "$src/img/$id.jpg" "$dst/img/"; done
touch "$dst/.nojekyll"
