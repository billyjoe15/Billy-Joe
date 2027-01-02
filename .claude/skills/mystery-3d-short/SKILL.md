---
name: mystery-3d-short
description: Use when the user wants a vertical animated story short or reel with cartoon characters in a realistic, sunlit 3D world - "make a 3D mystery short", "3D reel", "like the bridge video", "the realistic cartoon style" - or wants to tune how real that 3D look is. For flat papercraft reels use reels/clock-shop instead.
---

# Mystery 3D short

Cartoon characters (flat drawings, shaded round) in a three.js world, rendered frame by frame with Remotion. No AI video generator and no paid service. Each frame is a pure function of its frame number.

Based on [claude-animated-shorts](https://github.com/mromidev/claude-animated-shorts) (MIT, see `LICENSE`). The bridge film in `project/src/bridge/` is the worked example: learn from it, never repost its story, characters or shots.

## Rules

- This repo is public. Make each short in a folder outside it. Commit nothing about an unposted short.
- The story is original. Read `.claude/instagram/voice.md` first and write it with `ig-reel`.
- Get the script approved before building anything.
- Look at the picture after every change. Rendering without an error proves nothing about how it looks.

## Make a short

1. **Set up:** `bash .claude/skills/mystery-3d-short/setup.sh <folder outside the repo>`. It ends by rendering `out/check_60.jpg`; open it.
2. **Script:** ordinary person + small repeated action + one detail that does not add up. Then escalation, reveal, and a last line that changes the first one. Each line must give the camera something to show.
3. **Voice:** put the script in `story.json` and run `voice.py` (copy both from `reels/clock-shop/`; its README has the format and the voice download). `data.json` then holds each line as `tl[i] = [start, end]` in seconds. Frame = seconds x 30.
4. **Shots:** copy `src/bridge/` to `src/<name>/`, point `src/index.tsx` at it, then replace the bridge story:

   | File | Change |
   |---|---|
   | `story.ts` | `TOTAL`, `SHOTS` (frames from `data.json`), `CAMS`, `XFADE`, `FLASH_AT`, `dofAt`; delete the bridge physics |
   | `world.ts` | the set: ground, buildings, props; delete the bridge and river if unused |
   | `cast.ts` | who stands where per shot (`stage()`), using `person()` |
   | `toon.ts` | outfits and faces |
   | `lights.ts` | time of day; add a `night` preset here, and in `grade.ts`, if the story needs one. Street lamps and lit windows: set `LAMP` from `shade.ts` each frame (up to 4, view-space position and colour) and lower `uCardAmb` so the characters darken too |

   Keep `look.ts`, `shade.ts`, `cardshade.ts`, `ink.ts`, `lensblur.ts` and `Bridge.tsx` as they are: they are the look.
5. **Stills:** `node scripts/render.mjs stills out/s_ 30,90,200`, at least one per shot. Fix what looks wrong, then repeat.
6. **Motion:** `node scripts/render.mjs video out/clip.mp4 0-119`, one shot at a time. Step through the frames: no popping, sliding feet or frozen holds.
7. **Full render:** `node scripts/render.mjs video out/picture.mp4 all 1`.
   - Without a GPU (cloud sessions) expect about 5 s per full-size frame, so 2 to 2.5 hours per minute of film; drafts at the default half size are about 4x faster. Tell the user before starting.
   - In the cloud, render one shot per command in the background (`0-129`, `130-282`, ...) and join them with ffmpeg's concat demuxer, so a restart loses one shot, not the film.
   - On a computer with a graphics card, `GL=angle` uses it.
8. **Sound:** write music and effects at the `data.json` line times. The helpers in `reels/clock-shop/audio.py` (`put`, `pl`, `noise`) are reusable; its tune and cues are not. Then:
   `ffmpeg -i out/picture.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -shortest out/final.mp4`
9. **Check:** `python3 scripts/qa.py out/final.mp4 out/qa` (needs numpy and pillow) finds black, white and frozen frames and measures loudness. Watch the whole film before sending it.

## Dial the realism

All in `DIAL` in `look.ts`. Change one, re-render the same frame, compare. `LOOK=cartoon` before any render command gives the original flat style.

| Looks like | Change |
|---|---|
| A cartoon | `ink` and `cardInk` down (0 = no outlines), `sat` down |
| Flat cut-out people | `round` up (max 1) |
| Plastic walls and floors | `relief` up to 0.1 |
| Things floating | `ao` up to 1.6 |
| Washed out | `sun` down |
| Crushed, black shadows | `sky` up |
| A toy set | lower the camera to eye height (1.4 m), fov 30-40, more blur in `dofAt` |

Beyond the dials, in order of payoff: one strong light direction per scene; photo textures (CC0) in place of painted ones in `paint.ts`; characters built as 3D meshes. The last is the real ceiling: a flat card cannot turn its head.

## Traps

- A character card must not read the shadow map: it shadows itself and gets vertical stripes.
- Post effects that read depth must be `CONVOLUTION`, or the lens blur silently discards them.
- Sizes in pixels must scale with height / 1920, or stills and the final differ.
- A flat hold reads as a freeze: every hold needs a slow push-in.
- A swing drawn with one rope looks like a hanging. Use two ropes and a seat.
- Anything closer than 2 m to the lens becomes a cut-off blob.
- `404 ... kenney/*.glb` is expected: those optional props (flowers, stalls, lanterns, cart) are not bundled. To add them, put CC0 models from kenney.nl in `public/bridge/kenney/` under the names in `world.ts`.
- Run one or two render commands at a time, not more.
