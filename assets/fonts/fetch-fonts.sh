#!/usr/bin/env sh
# Downloads the webfonts this design system uses into this directory.
#
#   sh assets/fonts/fetch-fonts.sh
#
# All three families are SIL Open Font License 1.1, which permits
# redistribution — commit the .woff2 files and the system works offline.

cd "$(dirname "$0")" || exit 1

# Google only serves .woff2 to a user agent it recognises as a modern browser.
# A short UA string gets you .ttf URLs instead, and the script finds nothing.
UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

command -v curl >/dev/null 2>&1 || { echo "error: curl is not installed."; exit 1; }

# get_font <css-url> <output-file>
#   Fetches the CSS, takes the woff2 URL from the *latin* subset block
#   (the last @font-face Google emits), downloads it, and checks it is real.
get_font() {
  css=$(curl -fsS -A "$UA" "$1" 2>/dev/null)

  if [ -z "$css" ]; then
    echo "  FAILED — could not reach $1"
    return 1
  fi

  url=$(printf '%s' "$css" \
    | tr '}' '\n' \
    | grep 'unicode-range' \
    | grep -v 'U+0[45]' \
    | grep -o 'https://[^)]*\.woff2' \
    | tail -n 1)

  # fall back to any woff2 in the response
  [ -z "$url" ] && url=$(printf '%s' "$css" | grep -o 'https://[^)]*\.woff2' | tail -n 1)

  if [ -z "$url" ]; then
    echo "  FAILED — no .woff2 URL in the response (Google may have served TTF)."
    return 1
  fi

  curl -fsS -A "$UA" -o "$2" "$url" || { echo "  FAILED — download error"; return 1; }

  # a woff2 file starts with the ASCII bytes "wOF2"
  case $(head -c 4 "$2" 2>/dev/null) in
    wOF2) echo "  ok  $2  ($(wc -c < "$2" | tr -d ' ') bytes)" ;;
    *)    echo "  FAILED — $2 is not a woff2 file"; rm -f "$2"; return 1 ;;
  esac
}

fail=0

echo "Caveat 400-700"
get_font 'https://fonts.googleapis.com/css2?family=Caveat:wght@400..700&display=swap' caveat-latin.woff2 || fail=1

for W in 300 400 700; do
  echo "Kalam $W"
  get_font "https://fonts.googleapis.com/css2?family=Kalam:wght@$W&display=swap" "kalam-$W-latin.woff2" || fail=1
done

echo "Cutive Mono 400"
get_font 'https://fonts.googleapis.com/css2?family=Cutive+Mono&display=swap' cutive-mono-latin.woff2 || fail=1

echo
if [ "$fail" -eq 0 ]; then
  echo "All five fonts downloaded. Next:"
  echo "  1. Delete the CDN @import line in tokens/typography.css (it is labelled)."
  echo "  2. Commit the .woff2 files."
else
  echo "Some fonts failed. Download them by hand instead:"
  echo "  https://fonts.google.com/specimen/Caveat"
  echo "  https://fonts.google.com/specimen/Kalam"
  echo "  https://fonts.google.com/specimen/Cutive+Mono"
  echo "Then convert the .ttf files to .woff2 and name them as listed in README.md."
  exit 1
fi
