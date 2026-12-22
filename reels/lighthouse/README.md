# Lighthouse reel (papercraft)

`./build.sh` renders `reel.mp4` (1080x1920, 52 seconds).

- `index.html`: all the drawing. Characters are `keeper()` and `post()`, props and sets are the functions above them, and `S` lists the shots with their start times in seconds.
- `render.mjs`: saves frames. For stills: `node render.mjs stills 1.8,20.7`.
- `audio.py`: music, sound effects and the mix. Effect times are hard-coded to this story.
- `say.py`, `words.py`: narration and caption timing.
- `script.txt`, `caption.txt`: the script and the Instagram caption.

## New story or new voice

1. Edit the lines in `say.py` and the matching caption lines in `words.py` (`*` marks a highlighted word).
2. `pip install piper-tts faster-whisper`, and download `en_GB-northern_english_male-medium.onnx` and its `.onnx.json` from huggingface.co/rhasspy/piper-voices as `northern_english_male.onnx` and `northern_english_male.onnx.json`.
3. Run `python3 say.py northern_english_male 0.92`, then `python3 words.py` (if a model download is blocked, set `HF_HUB_DISABLE_XET=1`).
4. Update the shot times in `S`, the effect times in `audio.py`, and the length (51.8) in `index.html`, `render.mjs` and `audio.py`. The voice varies a little on every run.

## Credits

Voice: Piper TTS, data from OpenSLR 83 (CC BY-SA 4.0). Fonts: Bitter and Caveat, see the LICENSE files.
