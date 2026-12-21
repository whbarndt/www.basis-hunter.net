#!/usr/bin/env bash
# Copy the published pages of the projects made with Claude into this site, under vibe-jects/.
#
#   vibe-jects/order-and-chaos/  <- ~/Desktop/Jordan_Peterson/data/peterson/site/
#       (Order & Chaos, the website version: built there with `python3 -m ideamap peterson site`;
#        never site-analysis/, which is for the user only)
#
# The folder is a copy. Change a page in its own project, then run this script from the root
# of this repository and commit the result:
#
#   bash scripts/sync_vibe_jects.sh
#
# The copies must reach the built site byte for byte. Jekyll copies a file unchanged only when
# it has no front matter, so the script refuses a source file that starts with "---" and a file
# whose name starts with "_", "." or "#" (Jekyll would leave it out). Markdown files (the
# picture credits' source table) are not copied: Jekyll would turn them into pages; the credits
# are on the site's own How it was made page.
set -euo pipefail

PETERSON_SRC="${PETERSON_SRC:-$HOME/Desktop/Jordan_Peterson/data/peterson/site}"

root="$(git rev-parse --show-toplevel)"
cd "$root"
[ -f _config.yml ] || { echo "not the website repository: $root" >&2; exit 1; }
[ -f "$PETERSON_SRC/index.html" ] || { echo "missing $PETERSON_SRC/index.html" >&2; exit 1; }
case "$PETERSON_SRC" in *site-analysis*) echo "refusing the analysis version" >&2; exit 1 ;; esac
grep -q 'class="analysis"' -r "$PETERSON_SRC" && { echo "$PETERSON_SRC holds analysis pages" >&2; exit 1; }

check() {  # refuse files Jekyll would process or drop
  local f="$1" name
  name="$(basename "$f")"
  case "$name" in *.md) return 0 ;; _*|.*|\#*|*~) echo "Jekyll would leave out $f" >&2; return 1 ;; esac
  if [ "$(head -c 3 "$f")" = "---" ]; then
    echo "$f starts with front matter; Jekyll would run Liquid over it" >&2; return 1
  fi
}
while IFS= read -r -d '' f; do check "$f"; done < <(find "$PETERSON_SRC" -type f -print0)

out=vibe-jects/order-and-chaos
rm -rf "$out"
mkdir -p "$out"
cp -R "$PETERSON_SRC"/. "$out"/
find "$out" -name '*.md' -delete
chmod -R u=rwX,go=rX "$out"

rev="$(git -C "$PETERSON_SRC/../../.." log -1 --format=%h 2>/dev/null || echo '?')"
echo "$out/: $(find "$out" -type f | wc -l) files, $(du -sh "$out" | cut -f1), from Jordan_Peterson $rev"
