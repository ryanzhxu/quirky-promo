#!/bin/bash
# Composites raw/hubplay.webm + raw-yue/hubplay.webm into the branded
# out45-exp/hubplay*.mp4 clips, using the frame-q-hub*.png overlays.
#
# The crop (652x470 at 314,189, from the 1280x900 capture) is NOT the overlay's
# transparent-window geometry — that's a separate, correct constant (0,280 to
# 1078,1058, i.e. scale target 1080x778) baked into every filter graph below.
# This crop exists because the hub page includes its own top nav, hero
# headline and below-the-fold app list around the actual #hub-play widget;
# without it, scaling the full page to fit the window just brings that nav
# bar and headline along for the ride instead of cropping it out (verified by
# diffing a naive `scale=1080:778:increase` render against the shipped
# out45-exp/connections.mp4 — SSIM 0.81, extra nav row visible in the diff).
#
# Values come from Playwright's getBoundingClientRect() on #hub-play at
# 1280x900: left/right stay 360/920 across the whole flow, top stays ~260,
# bottom grows from ~569 (fresh board) to ~589 (one group solved, banner
# shown). The crop below covers both states with margin, at the overlay
# window's exact aspect ratio (1080:778 = 1.3882) so scale=1080:778 never
# stretches it.

set -euo pipefail
cd "$(dirname "$0")"

compose() {
  local src="$1" overlay="$2" dest="$3"
  local dur
  dur=$(ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$src")
  local filter="[0:v]crop=652:470:314:189,scale=1080:778[v];color=c=0x0c0d17:s=1080x1350:d=${dur}[bg];[bg][v]overlay=0:280[base];[base][1:v]overlay=0:0,format=yuv420p[out]"
  ffmpeg -y -i "$src" -i "$overlay" -filter_complex "$filter" -map "[out]" -r 30 -c:v libx264 -crf 20 -pix_fmt yuv420p "$dest"
  echo "OK $dest"
}

compose raw/hubplay.webm      brand/frame-q-hub.png      out45-exp/hubplay.mp4
compose raw-yue/hubplay.webm  brand/frame-q-hub-yue.png  out45-exp/hubplay-yue.mp4
