#!/bin/bash
# Composites raw/<app>.webm + raw-yue/<app>.webm into the branded 1080x1350
# promo clips this campaign posts to Threads.
#
#   ./compose-app.sh greatcircle [dest]
#
# The overlay window is the constant every clip in this set uses:
# (0,280) to (1080,1058), i.e. scale target 1080x778.
#
# The crop exists because the app pages grew a top nav bar (Quirky | title |
# EN/台灣/香港/简体 | theme toggle) AFTER the original 2026-08 clips were shot,
# so a naive full-frame scale drags that nav into the window and pushes the app
# title ~53px lower than every other clip in the set. crop y=61 drops the nav;
# width 1165 keeps the 1080:778 aspect (1.3882) so nothing stretches, and clips
# 57px of empty margin per side that holds no content at 1280x900. Verified by
# diffing the app-title baseline against a shipped 2026-08-23 clip: old y~325,
# new y~330 in output coordinates.
#
# Requires a 1280x900 capture. record-greatcircle.js and record-prism.js both
# shoot at 900; record-expansion.js shoots some apps at 720, which this crop
# would not fit - re-shoot those at 900 before composing them here.

set -euo pipefail
cd "$(dirname "$0")"

APP="${1:?usage: compose-app.sh <app> [dest-dir]}"
DEST="${2:-$HOME/Developer/quirky/promo}"

compose() {
  local src="$1" overlay="$2" dest="$3"
  [ -f "$src" ] || { echo "missing $src" >&2; exit 1; }
  local dur
  dur=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$src")
  local filter="[0:v]crop=1165:839:57:61,scale=1080:778[v];color=c=0x0c0d17:s=1080x1350:d=${dur}[bg];[bg][v]overlay=0:280[base];[base][1:v]overlay=0:0,format=yuv420p[out]"
  ffmpeg -y -v error -i "$src" -i "$overlay" -filter_complex "$filter" -map "[out]" -r 30 -c:v libx264 -crf 20 -pix_fmt yuv420p "$dest"
  echo "OK $dest"
}

mkdir -p "$DEST/yue"
compose "raw/$APP.webm"      brand/frame-q.png      "$DEST/$APP.mp4"
compose "raw-yue/$APP.webm"  brand/frame-q-yue.png  "$DEST/yue/$APP.mp4"
