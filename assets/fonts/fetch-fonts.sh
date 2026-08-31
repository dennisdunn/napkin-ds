#!/usr/bin/env sh
# Downloads the three webfonts this system uses into this directory.
# Run once after cloning:  sh assets/fonts/fetch-fonts.sh
#
# Sources are the Google Fonts static hosts. All three are licensed under the
# SIL Open Font License 1.1, which permits redistribution — so once fetched you
# can commit the .woff2 files and the design system becomes fully offline.

set -e
cd "$(dirname "$0")"

UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64)"  # ask Google for woff2, not ttf

fetch_css() {
  curl -sS -A "$UA" "$1"
}

extract() {
  # $1 = css text, $2 = output file — takes the first latin woff2 url
  echo "$1" | grep -o 'https://fonts.gstatic.com[^)]*\.woff2' | head -n 1 | xargs curl -sS -o "$2"
}

echo "Caveat 400-700..."
extract "$(fetch_css 'https://fonts.googleapis.com/css2?family=Caveat:wght@400..700')" caveat-latin.woff2

for W in 300 400 700; do
  echo "Kalam $W..."
  extract "$(fetch_css "https://fonts.googleapis.com/css2?family=Kalam:wght@$W")" "kalam-$W-latin.woff2"
done

echo "Cutive Mono 400..."
extract "$(fetch_css 'https://fonts.googleapis.com/css2?family=Cutive+Mono')" cutive-mono-latin.woff2

echo "Done. Files:"
ls -1 *.woff2
