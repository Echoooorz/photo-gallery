#!/bin/bash
# process-photos.sh
# Converts all HEIC files to JPEG and compresses all photos to max 1920px.
# Run this any time you add new photos before pushing to GitHub.
#
# Usage: bash process-photos.sh

PHOTOS_DIR="$(dirname "$0")/photos"
MAX_PX=1920

echo "==> Converting HEIC to JPEG..."
find "$PHOTOS_DIR" -type f \( -iname "*.heic" \) | while read f; do
  out="${f%.*}.JPEG"
  sips -s format jpeg "$f" --out "$out" > /dev/null 2>&1
  rm "$f"
  echo "  converted: $(basename "$f") -> $(basename "$out")"
done

echo "==> Compressing all photos to max ${MAX_PX}px..."
find "$PHOTOS_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" \) | while read f; do
  sips -Z $MAX_PX "$f" --out "$f" > /dev/null 2>&1
  echo "  compressed: $(basename "$f")"
done

echo "==> Done! Summary:"
find "$PHOTOS_DIR" -type f \( -iname "*.jpg" -o -iname "*.jpeg" \) | wc -l | xargs echo "  Total photos:"
du -sh "$PHOTOS_DIR" | awk '{print "  Total size: " $1}'
