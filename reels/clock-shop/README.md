# The Clock Shop reel (papercraft)

`./build.sh` renders `reel.mp4` (1080x1920, 48 seconds). Needs node + playwright, ffmpeg, python3 + numpy.

Start new reels from this folder: shots, captions and length follow the narration automatically.

- `story.json`: the script. `say` is spoken, `show` is the caption (`*` highlights a word), `gap` is the pause after it, and `sfx` lines are sound only.
- `voice.py`: records `story.json` and writes `voice.wav` and `data.json` (all timings). Run `python3 voice.py northern_english_male.onnx`; see `../lighthouse/README.md` for the voice download.
- `index.html`: the drawing. Characters are `maker()`, `cop()` and `gran()`, all built on `person()`, plus `mouse()`. The lighthouse `keeper()` and `post()` are here too. `S` lists the shots by script line number.
- `audio.py`: music, ticking and sound effects, placed by script line number. Rewrite these for a new story.
- `render.mjs`: saves frames. For stills: `node render.mjs stills 2.9,8.5`.

## Credits

Voice: Piper TTS, data from OpenSLR 83 (CC BY-SA 4.0). Fonts: Bitter and Caveat, see the LICENSE files.
