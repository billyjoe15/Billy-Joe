#!/bin/bash
# Rebuilds the captioned video from voice.wav and film.js.
set -euo pipefail
cd "$(dirname "$0")"
python3 audio.py
node render.js film
ffmpeg -v error -y -framerate 30 -i frames/%04d.jpg -i mix.wav -af "volume=5.4dB,alimiter=limit=0.89:level=false" -c:v libx264 -crf 17 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart out.mp4
