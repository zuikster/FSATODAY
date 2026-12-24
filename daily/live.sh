#!/bin/bash
# Compare the live site with this folder.   bash live.sh        (exit 0 when every file matches)
site=https://fsatoday.vercel.app; home=$(cd "$(dirname "$0")/.." && pwd); bad=0
same(){ a=$(curl -sSf -m 40 "$site/$1" | sha256sum); b=$(sha256sum < "$home/$1"); [ "$a" = "$b" ] || { echo "differs or missing: $1"; bad=1; }; }
for f in index.html days.js $(grep -ohE '"id": "[0-9]+"' "$home"/days/*.json | grep -oE '[0-9]+' | sort -u | sed 's|.*|img/&.jpg|'); do same "$f"; done
[ $bad = 0 ] && echo "live site matches"; exit $bad
