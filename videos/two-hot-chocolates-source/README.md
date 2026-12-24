# Two Hot Chocolates: animation source

Run `./build.sh` to make `out.mp4` (with captions). Needs Node with Playwright and Chromium, ffmpeg, and Python 3 with numpy and scipy.

- `film.js`: characters, diner, the 8 shots (`s1` to `s8`) and captions (`CAP`: start, end, text). For no captions, remove the `caption(t);` line in `draw`.
- `render.js`: saves the frames. `node render.js still 1.6,7.3` saves test pictures at those seconds.
- `audio.py`: makes the music and sound effects and mixes them under `voice.wav`.
- `say.py`: makes the narration (`voice.wav`, `timing.json`). Only needed to change the words or voice. Needs `pip install kokoro-onnx soundfile`, plus `kokoro-v1.0.onnx` and `voices-v1.0.bin` from the `model-files-v1.0` release of github.com/thewh1teagle/kokoro-onnx. New timing means updating the shot and caption times in `film.js` and the sound times in `audio.py`.
- `fredoka.woff2`: caption font, license in `fredoka-LICENSE.txt`.
