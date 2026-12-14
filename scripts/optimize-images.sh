#!/usr/bin/env bash
# Regenerates the optimised WebP image variants used by the site.
#
# Usage:
#   1. Place the original photographs in src/assets/images/raw/
#      (see the filenames below — not committed to git).
#   2. Run: npm run optimize:images
#
# Requires ImageMagick (`convert`). Install with: apt-get install imagemagick
# (or `brew install imagemagick` on macOS).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
RAW="$ROOT/src/assets/images/raw"
OUT="$ROOT/src/assets/images"

if ! command -v convert >/dev/null 2>&1; then
  echo "ImageMagick 'convert' not found. Install ImageMagick and re-run." >&2
  exit 1
fi

if [ ! -d "$RAW" ]; then
  echo "No raw images directory at $RAW" >&2
  echo "Place the original photos there (hero-support.png, about-team.png, career-guidance.png, office-floor.png) and re-run." >&2
  exit 1
fi

variant() {
  local src="$1" width="$2" quality="$3" out="$4"
  if [ ! -f "$RAW/$src" ]; then
    echo "skip   $src (missing in raw/)"
    return 0
  fi
  convert "$RAW/$src" -resize "${width}x" -quality "$quality" -define webp:method=6 "$OUT/$out"
  echo "wrote  $out ($(du -h "$OUT/$out" | cut -f1))"
}

# name, width, quality, output file
variant hero-support.png    840  80  hero-support-840.webp
variant hero-support.png    560  80  hero-support-560.webp
variant about-team.png     1080  80  about-team-1080.webp
variant about-team.png      640  80  about-team-640.webp
variant career-guidance.png 1080 80  career-guidance-1080.webp
variant career-guidance.png  640 80  career-guidance-640.webp
variant office-floor.png   1200  78  office-floor-1200.webp
variant office-floor.png    680  78  office-floor-680.webp

echo "Done. Variants written to src/assets/images/."
