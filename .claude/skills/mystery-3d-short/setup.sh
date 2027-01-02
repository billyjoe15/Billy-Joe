#!/usr/bin/env bash
# bash setup.sh <new project folder>   copies the 3D project there and installs it (node 20+, ffmpeg)
set -euo pipefail
dest=${1:?usage: setup.sh <new project folder>}
[ ! -e "$dest" ] || { echo "$dest already exists, pick a new folder" >&2; exit 1; }
for c in node npm ffmpeg; do command -v $c >/dev/null || { echo "missing: $c" >&2; exit 1; }; done
src=$(cd "$(dirname "$0")" && pwd)/project
mkdir -p "$dest"
tar -C "$src" --exclude=node_modules --exclude=out --exclude=public -cf - . | tar -C "$dest" -xf -
cd "$dest"
npm install --no-audit --no-fund
npm run -s check
node scripts/render.mjs stills out/check_ 60
[ -s out/check_60.jpg ] && echo "ready: $dest (look at out/check_60.jpg)"
