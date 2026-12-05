#!/bin/sh
# 1) build without import -> reference theme   2) import catalog against it   3) final build with import
set -e
cd "$(dirname "$0")"
CAT="${1:-}"
OUT="${2:-../weyland-icons}"
rm -f data/imported.json
NO_IMPORT=1 node build.mjs "$OUT" >/dev/null
if [ -n "$CAT" ]; then python3 -I import_catalog.py "$CAT" "$OUT/theme/weyland-icons-theme.json" data/imported.json; fi
node build.mjs "$OUT"
python3 -I -c "from PIL import Image; Image.open('assets/icon-main-512.png').resize((256,256), Image.LANCZOS).save('$OUT/icon.png', optimize=True)"
