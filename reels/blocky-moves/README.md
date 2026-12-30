# Blocky moves

Movement kit for blocky, Roblox-style characters (original design, not affiliated with Roblox). Every character made with `avatar()` can use every pose.

See all the poses: `npm install && npm run demo`, then open http://localhost:8000 (`?pose=cheer` shows one).

## Use it

```js
const a = avatar(scene, {shirt: '#2f9bd8', style: 'spike', name: 'Zed', lv: 3});
// every frame: [time in seconds, pose, changes to that pose]
act(a, t, [[0, 'proud'], [.8, 'pointUp'], [1.6, 'gasp', {f: 'worry'}]], {talk: 0});
```

Poses: `idle proud pointUp cheer gasp shout shrug sigh wave give self stop angry beg think grab hug`.

Any pose can be changed: `l` `r` arm target, `hl` `hr` hand (`fist` `open` `point`), `h` head and `b` body `[nod, turn, tilt]`, `f` face, `y` lift, `k: 1` kneel. Arm targets are the names in `A`, or `[out, up, forward]`.

Faces: `smile smug flat soft grin shock shout sigh sad worry mad evil side shut`.

## The rules behind the style

- Hit a clear pose, hold it, then snap to the next in about 0.2 seconds. `act()` adds the wind-up and bounce. Leave at least 0.4 seconds between keys.
- Put each pose on the word it belongs to: `sync(data).word(line, 'word')` gives its time.
- The speaker acts and the listener reacts just after. `talk` (0 to 1) moves the mouth: `sync(data).env(line)(t)` reads it from the voice.
- Add `hop()` after `act()` for jumping crowds and `stride()` for walking.

## Files

- `move.js`: poses, faces, arm bending, timing
- `cast.js`: the avatar, and props (bucket, sword, coin, tree)
- `real.js`: realistic materials, sky, grass, lava, soft shadows and camera blur
- `kit.js`: basic shapes and painted signs

Font: Fredoka, see `fredoka-LICENSE.txt`.
