#!/usr/bin/env bash
# Rebuilds the reel from the saved narration. Needs node + playwright, ffmpeg, python3 + numpy.
set -euo pipefail; cd "$(dirname "$0")"
rm -rf frames; node render.mjs frames all
python3 audio.py
ffmpeg -v error -y -framerate 30 -i frames/f%04d.jpg -i mix.wav \
  -af "volume=7dB,alimiter=limit=0.8:level=false:attack=3:release=80,aresample=48000" \
  -c:v libx264 -crf 21 -preset medium -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart reel.mp4
