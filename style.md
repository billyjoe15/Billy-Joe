# Style in numbers

Three reference Shorts by Ricks Clips. Two are measured so far, frame by frame, with FFmpeg.

| # | Video | Length | Frames | Status |
|---|---|---|---|---|
| 1 | "Why Perfect Railroads Don't Work" (`7xS87iActkU`) | 65.167 s | 1,955 | measured |
| 2 | "The Spike Effect" (`fRiuArwaa5E`) | 60.167 s | 1,805 | measured |
| 3 | "What the Grave Bell Really Meant" (`GM9UKnZ6JFw`) | about 60 s | – | **not measured yet** |

Both measured videos are 1080 × 1920 pixels at 30 frames per second. Frame numbers start at 0. Time in seconds = frame ÷ 30. A `~` means a rough reading.

**Jump to:** [The recipe](#the-recipe) · [Video 1](#video-1-why-perfect-railroads-dont-work) · [Video 2](#video-2-the-spike-effect) · [How exact this is](#how-exact-this-is)

## The recipe

| Part | Video 1 | Video 2 |
|---|---|---|
| Shot length | 5.0 s average, 4.5 s median, from 1.9 to 11.7 s | 2.9 s average, 1.7 s median, from 0.8 to 9.3 s |
| Change of shot | 11 crossfades of about 12 frames, 1 hard cut | 16 crossfades of 4–16 frames, 4 hard cuts |
| Pace | a new shot or fast move every 1.8 s | a new shot or fast move every 1.3 s |
| Camera | still 6.5%, slow drift 52.6%, fast 40.9% of the time | still 16.2%, slow drift 53.2%, fast 30.6% of the time |
| Big turns | 45–180° in about 1 s, peak 110–210° per second | 20–60° in 0.5–1.1 s, peak 40–170° per second |
| Lens, tall view | typically 73° (24 mm), from 26° to 101° | typically 77° (23 mm), from 37° to 118° |
| Colour | orange-red rock 45%, blue sky 27%, plum shadows | blue 31%, orange-beige 13%, teal 7%, with small spots of strong colour |
| Saturation | 49% | 33% |
| Sun against shadow, day | mostly 7–11 times brighter; shadows violet or navy | mostly 5–11 times brighter; shadows navy |
| Faces | `#FCF7F4`, almost the same in any light | `#FDF2E0` in the sun, but they change with the light |
| Outline | plum `#3B2932`, 4–9% of the head's width | plum-brown `#362930`, 4–7% of the head's width |
| Sharpening at the outlines | light: 9–10 steps out of 255 | strong: 21–30 steps out of 255 |
| Captions | 1–2 words, a new one every 0.37 s | 1–2 words, a new one every 0.33 s |

### The same in both videos

- **Shots change with the sentences.** 19 of the 32 changes come within half a second after a new sentence starts, and 11 more sit on a new half-sentence. Single words don't matter: the changes are no closer to a caption change than chance.
- **Crossfade curve:** opacity = 3t² − 2t³ (a normal ease-in-out), whatever the length.
- **Camera moves** start and stop smoothly. Average speed is about 0.6 of the peak speed; a perfect ease-in-out gives 0.67.
- **No hand-held shake, and almost no motion blur.** Every frame is a new picture.
- **Heads** are typically 25–26% of the picture's width and 42–43% of the way down. The biggest are 51–53% wide.
- **Horizon:** most often 34–53% of the way down.
- **Captions** use the same font, size and place.

## Video 1: Why Perfect Railroads Don't Work

### Cuts

There are 12 changes of shot, so 13 shots. "Starts" is the first frame where the next shot shows through (2% or more). "Middle" is the 50/50 point. "Done" is the first frame that shows only the next shot. The last column is the sentence or half-sentence that starts nearest to the change, and when its caption appears compared with the middle (−0.11 s = 0.11 s earlier).

| # | Type | Starts (frame · time) | Middle (frame · time) | Done (frame · time) | Fade length | Sentence that starts nearest |
|---|---|---|---|---|---|---|
| 1 | crossfade | 345 · 11.500 s | 350.2 · **11.674 s** | 356 · 11.867 s | 11.2 frames | “He's the youngest…” −0.11 s |
| 2 | crossfade | 402 · 13.400 s | 406.4 · **13.545 s** | 412 · 13.733 s | 11.9 frames | “And when his boss…” −0.21 s |
| 3 | crossfade | 646 · 21.533 s | 651.9 · **21.731 s** | 658 · 21.933 s | 12.7 frames | “The other company…” −0.16 s |
| 4 | crossfade | 783 · 26.100 s | 787.9 · **26.263 s** | 793 · 26.433 s | 12.1 frames | “…trains glide across” −0.13 s |
| 5 | crossfade | 851 · 28.367 s | 855.1 · **28.502 s** | 861 · 28.700 s | 11.4 frames | “while his go…” +0.06 s |
| 6 | crossfade | 933 · 31.100 s | 937.3 · **31.243 s** | 943 · 31.433 s | 11.8 frames | “The newspapers…” −0.11 s |
| 7 | crossfade | 1079 · 35.967 s | 1083.2 · **36.106 s** | 1089 · 36.300 s | 11.5 frames | “Then summer comes…” −0.27 s |
| 8 | **hard cut** | – | 1321 · **44.033 s** | – | 0 | “and his boss is…” −0.10 s |
| 9 | crossfade | 1434 · 47.800 s | 1438.4 · **47.947 s** | 1444 · 48.133 s | 11.6 frames | “Meanwhile, on the…” −0.18 s |
| 10 | crossfade | 1628 · 54.267 s | 1633.4 · **54.447 s** | 1639 · 54.633 s | 11.9 frames | “On the hottest day…” −0.21 s |
| 11 | crossfade | 1776 · 59.200 s | 1781.8 · **59.392 s** | 1789 · 59.633 s | 14.6 frames | “And halfway across…” −0.16 s |
| 12 | crossfade | 1885 · 62.833 s | 1889.0 · **62.967 s** | 1894 · 63.133 s | 10.2 frames | “right as a…” +0.23 s |

**Copy the crossfade:** 12 frames, opacity = 3t² − 2t³ (a normal ease-in-out). Frame by frame, the next shot is at 2, 7, 16, 26, 38, 50, 62, 74, 84, 93, 98, 100%.

**Timing with the words:** 9 of the 12 changes come 0.1–0.3 s after a new sentence starts. Changes 5, 8 and 12 sit on a new half-sentence.

#### Shots

"Clean frames" show only that shot, with no fade on top.

| Shot | Time (s) | Clean frames | Length | What you see |
|---|---|---|---|---|
| 1 | 0.000 – 11.674 | 0 – 344 | 11.674 s | Engineer saws the rail; canyon; man on the plank; flight into the station; tycoon with the gold |
| 2 | 11.674 – 13.545 | 356 – 401 | 1.872 s | Four engineers on a beam over the canyon |
| 3 | 13.545 – 21.731 | 412 – 645 | 8.186 s | Boss in the bowler hat, his face turns purple |
| 4 | 21.731 – 26.263 | 658 – 782 | 4.532 s | Steel bridge: workers, conductor, rail joint, tycoon |
| 5 | 26.263 – 28.502 | 793 – 850 | 2.239 s | Train carriage, then the tycoon inside on the red chair |
| 6 | 28.502 – 31.243 | 861 – 932 | 2.741 s | Old wooden train, boss rattling at the window |
| 7 | 31.243 – 36.106 | 943 – 1078 | 4.862 s | Newspaper reader; station square; "ALL ABOARD!" sign |
| 8 | 36.106 – 44.033 | 1089 – 1320 | 7.928 s | Calendar and trunk; close-up of the rail gap |
| 9 | 44.033 – 47.947 | 1321 – 1433 | 3.913 s | Boss and engineer talk over the hot rail |
| 10 | 47.947 – 54.447 | 1444 – 1627 | 6.500 s | Tracks heat up; tycoon under the umbrella |
| 11 | 54.447 – 59.392 | 1639 – 1775 | 4.946 s | Engineer smiles; the gap closes; he sits by the rail |
| 12 | 59.392 – 62.967 | 1789 – 1884 | 3.575 s | Sunset bridge; the rails buckle |
| 13 | 62.967 – 65.167 | 1894 – 1954 | 2.200 s | Train falls and explodes; both characters watch |

Changes of shot in each 10 seconds: 0, 2, 3, 2, 2, 2, and 1 in the last 5 seconds.

These moments look like cuts but are one unbroken shot: 3.7 s (camera passes the smoke), 9.7–10.1 s (blurred flight), 10.4–10.7 s (under the station arch), 36.9 s (character enters), 50.6–51.2 s (rail changes colour), 61.8 s (rail kicks), 64.2 s (explosion flash).

### Camera

**Speed.** Measured as how far the picture slides per frame, on the 1080-pixel width:

| | Slide per frame | Share of the video |
|---|---|---|
| Still | under 1 px | 6.5% |
| Slow drift | 1–15 px | 52.6% |
| Fast | over 15 px | 40.9% |

- There are 24 fast moves. They last 0.95 s (median), from 0.17 to 2.6 s.
- Moves speed up and slow down smoothly. Average speed is about 0.63 of the peak speed; a normal ease-in-out gives 0.67.
- There is no hand-held shake. During holds the picture wobbles by less than 1 px.
- The one exception is shot 6, where the train rattle is on purpose: jolts up to 64 px sideways and 30 px up or down, 2–3 per second.
- Fast turns are sharp, with no motion blur. Only the flight and push-in at about 9.7–11.2 s is blurred.
- Every frame is a new picture. Nothing is held for 2 frames.

#### Lens

The angle is how much the camera sees from top to bottom. The mm number is the same view on a full-frame camera held upright.

| Shot | Angle | Lens (mm) |
|---|---|---|
| 1 | 45° in the push-in, 80° in the half circle, 88° over the canyon | 43 → 21 → 19 |
| 2 | ~80–100° (rough: two methods disagree) | ~21–15 |
| 3 | 77° → **100°** in the close-up (14.7 s) → 72° (17.7 s) → 76° | 23 → **15** → 25 → 23 |
| 4 | 88° → 72° (23.3 s) → **34°** on the rail joint (24.1–24.7 s) → 94° (25.5 s) | 19 → 25 → **59** → 17 |
| 5 | 90° → 101° | 18 → 15 |
| 6 | 72° → 65° | 25 → 28 |
| 7 | 66–70° → about 75° at the end | 28–26 → 23 |
| 8 | 65° → 71° → 65° | 28 → 25 → 28 |
| 9 | 66° → 71° → 62–68° | 28 → 25 → 30–27 |
| 10 | 86° → 75° | 19 → 23 |
| 11 | 78° → about 68° along the hot rail | 22 → 27 |
| 12 | 82° → 64° | 21 → 29 |
| 13 | **26°** on the falling train → 101° at the end | **78** → 15 |

For 80% of the time the lens is between 65° and 90° (28–18 mm). In shot 1, it could not be measured from 8.8 s to the end of the shot.

#### Every move

Peak speed is in degrees per second. Head size is the width of the round white face (no outline, hair or hat) as a share of the picture's width.

| Shot | Time (s) | Move | Turn | Peak | Head size |
|---|---|---|---|---|---|
| 1 | 0.00 – 1.67 | slow push-in | under 2° | – | 19% → 33% |
| 1 | 1.70 – 2.90 | half circle around the engineer | 178° left | 207 | 33% → 20% |
| 1 | 2.90 – 3.47 | hold while the train passes | 0° | – | 20% |
| 1 | 3.47 – 6.67 | rise over the train, glide out over the canyon | ~10° left, ~7° down | – | – |
| 1 | 7.07 – 8.07 | swing around the man on the plank, look down | 67° left, 39° down | 115 | 5% → 9% |
| 1 | 8.17 – 8.90 | look back up, rise out of the canyon | 45° up | 110 | – |
| 1 | 8.90 – 10.40 | high-speed flight over desert and town | almost none | – | – |
| 1 | 10.40 – 11.20 | push-in to the tycoon | ~4° left | – | → 24% |
| 2 | 11.90 – 13.40 | slow drift | ~10° left | 12 | 13% and 19% |
| 3 | 13.80 – 14.73 | push-in while circling | 65° left | 112 | 22% → 46% |
| 3 | 14.73 – 15.27 | hold on the close-up | under 4° | – | 49% |
| 3 | 15.27 – 17.73 | pull back and circle the other way | 125° right, 17° up and back | 79 | 49% → 24% → 34% |
| 3 | 17.80 – 20.00 | circle back to show both characters | 92° left | 60 | → 26% |
| 3 | 20.00 – 21.07 | hold | under 3° | – | 26% |
| 3 | 21.07 – 21.53 | whip away to empty ground | 33° left, 27° down | 118 | – |
| 4 | 22.00 – 23.33 | turn to the conductor and push in | 65° left, 10° up | ~130 | – |
| 4 | 23.33 – 23.87 | hold | under 3° | – | – |
| 4 | 23.87 – 24.40 | push past the conductor to the rail joint, lens closes to 34° | ~8° left | – | – |
| 4 | 24.47 – 25.47 | turn to the tycoon, lens opens to 94° | ~70° right | ~140 | → 12% |
| 4 | 25.47 – 26.10 | slow drift | 2° left | 6 | 12% → 10% |
| 5 | 26.47 – 27.07 | push through the train window | 3° left, 7° down | 16 | 9% → 15% |
| 5 | 27.07 – 28.33 | slow push, look back up | 4° right, 13° up | 23 | 15% → 23% |
| 6 | 28.73 – 29.77 | push to the train window | 16° left | ~50 | 6% → 39% |
| 6 | 29.77 – 31.07 | hold with the train rattle | – | – | 39% |
| 7 | 31.47 – 33.00 | slow push | 11° left | ~10 | – |
| 7 | 33.00 – 34.33 | quarter circle | 94° left | 149 | → 31% |
| 7 | 34.33 – 35.40 | keep turning after the thrown newspaper | 22° left | 27 | – |
| 7 | 35.40 – 35.93 | hold | under 1° | – | 18% |
| 8 | 36.33 – 36.77 | pull out and whip left | 48° left | 179 | – |
| 8 | 36.77 – 37.33 | whip back | 31° right | 113 | → 21% |
| 8 | 37.33 – 37.93 | hold | under 1° | – | 21% |
| 8 | 37.93 – 38.50 | push to the rail gap | 4° right, 9° down and back | 46 | – |
| 8 | 38.50 – 41.83 | nearly still | ~9° right | – | – |
| 8 | 41.83 – 42.53 | pull back | 3° right, 6° down | 14 | – |
| 8 | 42.53 – 44.00 | hold | under 2° | – | – |
| 9 | 44.03 – 44.83 | pull back to both characters | 22° left, 9° up | 40 | → 30% |
| 9 | 44.83 – 45.47 | hold | under 2° | – | 30% |
| 9 | 45.47 – 46.40 | push-in | 10° left, 6° down | 20 | 30% → 43% |
| 9 | 46.40 – 47.73 | slow drift | 8° left | 7 | 43% and 31% |
| 10 | 48.17 – 49.17 | slow drift | 4° left | 12 | 3% |
| 10 | 49.17 – 50.50 | turn down to the rail | 60° left, 13° down | 67 | – |
| 10 | 50.50 – 50.93 | hold while the rail heats up | under 3° | – | – |
| 10 | 50.93 – 53.73 | turn back, push to the tycoon | ~65° right, 25° up | ~40 | 3% → 22% |
| 10 | 53.73 – 54.27 | slow push | under 2° | – | 22% → 27% |
| 11 | 54.67 – 56.07 | look down at the rail | 15° left, 13° down | 47 | 51% → 39% |
| 11 | 56.07 – 57.13 | turn along the glowing rail | 47° left, 5° up | 63 | – |
| 11 | 57.13 – 57.77 | hold | 0° | – | – |
| 11 | 57.77 – 58.40 | fast pull-back | 12° left | 47 | → 16% |
| 11 | 58.40 – 59.20 | slow push | under 1° | – | 16% → 18% |
| 12 | 59.70 – 61.67 | rise over the bridge deck and turn | 43° right | 27 | – |
| 12 | 61.70 – 62.80 | hold | 2° left | – | – |
| 13 | 63.20 – 64.23 | look down after the falling train | 11° down | 17 | – |
| 13 | 64.27 – 65.17 | fast pull-back, lens opens to 101° | ~13° up | – | → 18% and 16% |

#### Framing

From 97 heads in 326 sampled frames:

| | Small (10%) | Typical | Large (90%) |
|---|---|---|---|
| Head width, share of picture width | 12% | 26% | 43% |
| Head position, left to right | 24% | 49% | 83% |
| Head position, top to bottom | 23% | 42% | 51% |

- 89% of heads sit above the middle of the picture. The biggest is 51% of the width (shot 11, 54.6 s).
- The horizon sits 20–65% of the way down, most often 34–50%.

### Colours

#### Whole video, 12 colours

| Share | Colour | Hue | Saturation | Brightness |
|---|---|---|---|---|
| 12.9% | `#3F2932` | 335° | 35% | 25% |
| 11.3% | `#722F2F` | 0° | 59% | 45% |
| 10.3% | `#8B6C75` | 343° | 22% | 55% |
| 9.7% | `#DED0C8` | 22° | 10% | 87% |
| 9.5% | `#A97660` | 18° | 43% | 66% |
| 9.1% | `#5282D5` | 218° | 62% | 84% |
| 9.0% | `#9BB0E1` | 222° | 31% | 88% |
| 7.1% | `#332C58` | 250° | 50% | 35% |
| 6.9% | `#E8782C` | 24° | 81% | 91% |
| 6.2% | `#C53F1E` | 12° | 85% | 77% |
| 4.6% | `#F0A764` | 29° | 58% | 94% |
| 3.4% | `#162C9B` | 230° | 86% | 61% |

- Average saturation is 49%.
- Share of all colour by hue: warm 63%, blue 32%, violet 5%, green under 1%.
- The two peaks are orange-red (hue 0–30°, 45%) and sky blue (hue 210–240°, 27%).

#### Every shot, 6 colours

| Shot | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | `#382A53` 22% | `#7E434A` 20% | `#5C8BD6` 19% | `#A3B1D2` 15% | `#132C96` 14% | `#E07840` 10% |
| 2 | `#AA2E51` 23% | `#377BD6` 22% | `#D95A46` 20% | `#966A53` 17% | `#18299A` 11% | `#A0B3E1` 7% |
| 3 | `#805E61` 23% | `#3E2838` 18% | `#C4CBE9` 18% | `#95ACE8` 16% | `#DC6D28` 15% | `#56508B` 10% |
| 4 | `#4582D8` 24% | `#4B2E30` 22% | `#985443` 16% | `#89AEE1` 15% | `#AA7A8C` 13% | `#2E375C` 9% |
| 5 | `#11193D` 30% | `#401A1D` 23% | `#C03B17` 21% | `#822221` 15% | `#A7ADD1` 5% | `#745E31` 5% |
| 6 | `#692717` 44% | `#4E262C` 26% | `#2D383C` 17% | `#4F86D5` 6% | `#E4DCE3` 5% | `#1B2F98` 2% |
| 7 | `#986E51` 37% | `#593634` 31% | `#F2E2D0` 11% | `#9999AF` 10% | `#5978C6` 6% | `#AC522E` 5% |
| 8 | `#E37428` 32% | `#B58F80` 28% | `#832714` 14% | `#3D2A2F` 12% | `#F5AF6C` 11% | `#7C4FD0` 2% |
| 9 | `#C83D19` 22% | `#F19739` 21% | `#AF9B94` 18% | `#A06E5C` 16% | `#3F3536` 13% | `#F9F0EF` 9% |
| 10 | `#2D2137` 33% | `#5D8ADB` 22% | `#7E403E` 17% | `#AFB4D2` 13% | `#9B6D8C` 12% | `#C36B38` 4% |
| 11 | `#AD857A` 25% | `#D85B27` 18% | `#D8C6BE` 17% | `#5D3136` 15% | `#F5A464` 14% | `#6D8CD7` 12% |
| 12 | `#64363E` 29% | `#D4C9C8` 26% | `#E3AA90` 18% | `#D05B43` 16% | `#A52A66` 8% | `#5327A1` 4% |
| 13 | `#E0D5D1` 30% | `#916279` 25% | `#F3D6A1` 16% | `#AE674B` 13% | `#EC933A` 9% | `#728DE0` 7% |

#### Characters and props

| Item | Colour | Shade side |
|---|---|---|
| Face | `#FCF7F4` | `#EADFE9` (lilac, under the chin) |
| Outline, arms, legs | `#3B2932` | – |
| Engineer: shirt | `#29ABA6` | `#1C7C78` |
| Engineer: scarf / hair / trousers | `#C53332` / `#4E3128` / `#675042` | – |
| Boss: waistcoat | `#D5A22A` | `#996C15` |
| Boss: hat / angry face | `#403947` / `#9146BA` | – |
| Tycoon: suit (in the train) | `#855385` | `#5D375D` |
| Conductor: uniform / cap | `#253867` / `#3D5993` | – |
| Red chair / navy carpet | `#FF2044` / `#11173C` | – |
| Green trunk / blue flag / newspaper | `#317D5A` / `#0A43CE` / `#FEF3DF` | – |

#### The hot rail, cold to hot

`#B6AECB` steel → `#74159F` purple → `#C92652` magenta → `#E44429` red-orange → `#F1963B` orange → `#E8A932` yellow → `#FFFEFA` white-hot

#### Sky, top to horizon

| Sky | Colours |
|---|---|
| Deep noon (shot 10) | `#3769C9` → `#3772D7` → `#4081E5` |
| Hazy noon (shot 3) | `#A9ABC9` → `#A6B2DB` → `#A5BAEC` → `#99B8EB` |
| Sunset (shot 12) | `#AFA7BA` → `#D4C7C6` → `#EBE1CB` → `#F7B09C` |

**Distance:** rock gets bluer and paler as it gets further away. Near `#FC8643`, further along the cliff `#EC594E`, far mesa `#696FB0`.

### Lighting

Brightness runs from 0 (black) to 255 (white). Contrast is how much brightness varies across the picture.

| Shot | Average brightness | Contrast | Darkest 5% | Brightest 5% | Dark area (under 64) | Bright area (over 192) | Saturation | Warm / blue / violet % |
|---|---|---|---|---|---|---|---|---|
| 1 | 99 | 45% | 41 | 171 | 37% | 3% | 54% | 39 / 57 / 4 |
| 2 | 104 | 42% | 44 | 178 | 21% | 3% | 63% | 54 / 42 / 4 |
| 3 | 124 | 46% | 34 | 205 | 21% | 16% | 39% | 47 / 48 / 6 |
| 4 | 107 | 46% | 27 | 182 | 21% | 3% | 48% | 33 / 63 / 3 |
| 5 | 58 | 73% | 23 | 125 | 67% | 2% | 70% | 77 / 20 / 2 |
| 6 | 65 | 66% | 30 | 153 | 77% | 4% | 59% | 80 / 18 / 2 |
| 7 | 116 | 44% | 49 | 212 | 20% | 11% | 40% | 82 / 16 / 2 |
| 8 | 125 | 43% | 39 | 213 | 18% | 9% | 60% | 94 / 2 / 2 |
| 9 | 131 | 44% | 44 | 240 | 15% | 12% | 52% | 95 / 3 / 1 |
| 10 | 99 | 54% | 24 | 185 | 32% | 4% | 45% | 34 / 54 / 12 |
| 11 | 139 | 38% | 45 | 224 | 12% | 14% | 46% | 81 / 17 / 2 |
| 12 | 129 | 49% | 43 | 223 | 20% | 25% | 41% | 87 / 4 / 9 |
| 13 | 165 | 28% | 94 | 226 | 1% | 38% | 33% | 78 / 9 / 12 |
| **All** | 113 | 45% | 39 | 196 | 26% | 10% | 49% | 63 / 32 / 5 |

- Darkest shot: 5, inside the train (58). Brightest: 13, the explosion (165).
- Almost nothing is pure black or pure white: 0.3% of the picture each.
- The edges of the picture are 13% darker than the centre on average.
- Shots 1–11 are daytime. Shots 12–13 are sunset.

#### Sun against shadow, same material

| Material | In the sun | In shadow | Sun is brighter by |
|---|---|---|---|
| Orange rock (2.3 s) | `#FC882B` | `#761B16` | 8.2× (3.0 stops) |
| Red rock (2.3 s) | `#F84216` | `#6D0C17` | 6.7× (2.7 stops) |
| Desert sand (3.8 s) | `#E0753E` | `#2E2235` | 14.6× (3.9 stops) |
| Track stones (3.8 s) | `#A47671` | `#202448` | 10.8× (3.4 stops) |
| Station boards (32.5 s) | `#9F7553` | `#292736` | 9.5× (3.2 stops) |
| Station square (34.5 s) | `#C5A387` | `#404054` | 7.4× (2.9 stops) |
| Bridge deck, noon (53.7 s) | `#77393A` | `#27264B` | 3.1× (1.6 stops) |
| Bridge deck, sunset (62.3 s) | `#723E48` | `#422E42` | 2.1× (1.1 stops) |

- **Shadow colour:** ground shadows turn violet or navy (hue 234–300°). Shadows on the rock stay dark red.
- **Shadow edge:** hard. It goes from light to dark in 3–10 px on flat ground, 29 px on rounded rock, and about 54 px under the smoke at sunset.
- **Characters ignore the light.** Face white is `#FCF7F4` even in the dark train. It is only slightly pinker over the canyon in shot 2 (`#FDEFED`) and at sunset in shot 13 (`#FDEDE4`), at most 10 steps out of 255 darker.
- **Character shadows:** clear on the ground at 2.9–3.4 s. In seven other stills I checked, there was none at the feet.
- **Lamps** have a tight glow: the ceiling lamp drops from 250 to 79 within 18 px of its edge.

### Lines

#### Characters

| Line | Width, share of the white face's width | On a typical face (279 px wide) |
|---|---|---|
| Outline, left side | 4.2% | 12 px |
| Outline, right side | 5.4% | 15 px |
| Outline, lower left | 5.8% | 16 px |
| Outline, lower right | 6.7% | 19 px |
| Outline, under the chin | 8–9% | 23–26 px |
| Arms and legs | 5–7% | 14–19 px |
| Eyebrows and mouth | 2.8% | 8 px |

- The outline is uneven like a brush line: thin on the left, about twice as thick at the bottom.
- It scales with the character. A bigger head gets a thicker line, so the share stays the same.
- **The picture is lightly sharpened.** Next to an outline, the white face gets about 10 steps lighter and the line about 9 steps darker (out of 255).

#### Scenery

- Scenery has no outline. It only has thin dark cracks: 1.5 px on rock, 2 px on sand, 4 px on the canyon wall, and 1.5–5 px between boards.
- Rails, sleepers and boards act as the guide lines that pull the eye into the picture.

"Edges" is the share of pixels that sit on a visible edge. The last three columns split the straight lines by direction.

| Shot | Edges | Straight lines per frame | Level | Upright | Diagonal |
|---|---|---|---|---|---|
| 1 | 6.1% | 166 | 57% | 27% | 17% |
| 2 | 11.8% | 380 | 68% | 7% | 24% |
| 3 | 9.6% | 200 | 51% | 16% | 33% |
| 4 | 7.4% | 273 | 61% | 18% | 21% |
| 5 | 4.4% | 205 | 47% | 42% | 12% |
| 6 | 4.2% | 202 | 38% | 57% | 5% |
| 7 | 11.0% | 366 | 59% | 19% | 21% |
| 8 | 7.8% | 249 | 73% | 9% | 17% |
| 9 | 10.3% | 290 | 58% | 22% | 20% |
| 10 | 6.6% | 253 | 61% | 15% | 24% |
| 11 | 11.1% | 203 | 48% | 19% | 33% |
| 12 | 7.4% | 224 | 60% | 19% | 21% |
| 13 | 4.3% | 145 | 67% | 28% | 5% |
| **All** | 7.9% | 232 | 58% | 21% | 21% |

### Captions

| Part | Number |
|---|---|
| Position | centred at x = 540, letters from y = 1323 to 1377 (70% of the way down) |
| Letter height | 54 px for capitals, 41 px for small letters |
| Colour | white fill, black outline 5 px, with a shadow that makes it 9 px below |
| Font | very heavy sans, close to Franklin Gothic Heavy (judged by eye) |
| Words at a time | 1 word 72%, 2 words 25%, 3 words 3% |
| Time on screen | 0.37 s median, usually 0.17–0.57 s, 1.0 s longest |
| Widest line | 597 px (55% of the width), always one line |
| On screen | 100% of the frames checked |

## Video 2: The Spike Effect

The tables work the same way as for video 1.

### Cuts

There are 20 changes of shot, so 21 shots.

| # | Type | Starts (frame · time) | Middle (frame · time) | Done (frame · time) | Fade length | Sentence that starts nearest |
|---|---|---|---|---|---|---|
| 1 | crossfade | 279 · 9.300 s | 280.1 · **9.336 s** | 282 · 9.400 s | 3.7 frames | “He made everyone…” −0.50 s |
| 2 | crossfade | 319 · 10.633 s | 320.2 · **10.673 s** | 322 · 10.733 s | 3.7 frames | “and somehow the crashes…” −0.37 s |
| 3 | crossfade | 375 · 12.500 s | 381.2 · **12.705 s** | 388 · 12.933 s | 14.4 frames | “So he gave every…” −0.37 s |
| 4 | crossfade | 541 · 18.033 s | 547.8 · **18.260 s** | 555 · 18.500 s | 16.1 frames | “So one night…” −0.39 s |
| 5 | crossfade | 603 · 20.100 s | 606.0 · **20.200 s** | 610 · 20.333 s | 7.3 frames | “and bolts a long…” +0.20 s |
| 6 | crossfade | 722 · 24.067 s | 724.4 · **24.147 s** | 728 · 24.267 s | 7.1 frames | “pointing right at…” −0.15 s |
| 7 | crossfade | 770 · 25.667 s | 773.3 · **25.776 s** | 778 · 25.933 s | 8.7 frames | “By morning, there's…” −0.04 s |
| 8 | **hard cut** | – | 810 · **27.000 s** | – | 0 | “…outside his office.” +0.03 s |
| 9 | **hard cut** | – | 839 · **27.967 s** | – | 0 | “Are you insane?” 0.00 s |
| 10 | **hard cut** | – | 874 · **29.133 s** | – | 0 | “And he just says…” −0.17 s |
| 11 | **hard cut** | – | 969 · **32.300 s** | – | 0 | “there's a sign…” −0.50 s |
| 12 | crossfade | 1208 · 40.267 s | 1212.3 · **40.409 s** | 1218 · 40.600 s | 10.7 frames | “every safety feature…” −0.14 s |
| 13 | crossfade | 1305 · 43.500 s | 1307.9 · **43.598 s** | 1312 · 43.733 s | 7.5 frames | “so you drive…” −0.60 s |
| 14 | crossfade | 1338 · 44.600 s | 1338.8 · **44.627 s** | 1341 · 44.700 s | 3.6 frames | “Those seatbelts…” −0.16 s |
| 15 | crossfade | 1362 · 45.400 s | 1363.4 · **45.447 s** | 1366 · 45.533 s | 4.8 frames | “…people speed” −0.05 s |
| 16 | crossfade | 1393 · 46.433 s | 1394.3 · **46.478 s** | 1397 · 46.567 s | 4.7 frames | “and the taxis…” −0.28 s |
| 17 | crossfade | 1470 · 49.000 s | 1474.8 · **49.162 s** | 1481 · 49.367 s | 12.1 frames | “But with a spike…” −0.33 s |
| 18 | crossfade | 1520 · 50.667 s | 1523.0 · **50.766 s** | 1527 · 50.900 s | 7.4 frames | “nobody tailgates.” −0.13 s |
| 19 | crossfade | 1562 · 52.067 s | 1565.0 · **52.168 s** | 1569 · 52.300 s | 7.3 frames | “People stop at…” −0.37 s |
| 20 | crossfade | 1611 · 53.700 s | 1617.2 · **53.908 s** | 1625 · 54.167 s | 14.8 frames | “And the guy who's…” −0.21 s |

**Fade lengths:** 4–5 frames (changes 1, 2, 14, 15, 16), 7–11 frames (5, 6, 7, 12, 13, 18, 19) and 12–16 frames (3, 4, 17, 20). They follow the same S-curve as video 1.

**Timing with the words:** 10 of the 20 changes come 0–0.5 s after a new sentence starts, and 8 sit on a new half-sentence. Changes 8 and 15 land in the middle of a sentence.

#### Shots

| Shot | Time (s) | Clean frames | Length | What you see |
|---|---|---|---|---|
| 1 | 0.000 – 9.336 | 0 – 278 | 9.336 s | Highway, into the maroon car with the sweating driver and out again; crash and junkyard; flight over the roofs; traffic chief among STOP signs; red car |
| 2 | 9.336 – 10.673 | 282 – 318 | 1.337 s | Driver in a blue cap buckles up, chief at the window |
| 3 | 10.673 – 12.705 | 322 – 374 | 2.033 s | Chief beside the smoking red car |
| 4 | 12.705 – 18.260 | 388 – 540 | 5.555 s | Chief fits new brakes to a taxi; the taxis crash anyway |
| 5 | 18.260 – 20.200 | 555 – 602 | 1.940 s | Night: chief walks from car to car under a street lamp |
| 6 | 20.200 – 24.147 | 610 – 721 | 3.947 s | Steering wheel: a drill bolts on the steel spike |
| 7 | 24.147 – 25.776 | 728 – 769 | 1.629 s | Chief tests the seat, spike at his chest |
| 8 | 25.776 – 27.000 | 778 – 809 | 1.224 s | Morning in the office, box of spikes |
| 9 | 27.000 – 27.967 | 810 – 838 | 0.967 s | Crowd seen through the window blinds |
| 10 | 27.967 – 29.133 | 839 – 873 | 1.167 s | Angry man and TV reporter: "Are you insane?" |
| 11 | 29.133 – 32.300 | 874 – 968 | 3.167 s | Chief with coffee on the balcony, then the crowd below |
| 12 | 32.300 – 40.409 | 969 – 1207 | 8.109 s | "DAYS SINCE LAST CRASH" sign counts from 0 to 30; thankful crowd |
| 13 | 40.409 – 43.598 | 1218 – 1304 | 3.189 s | Driver, airbag, sunglasses |
| 14 | 43.598 – 44.627 | 1312 – 1337 | 1.029 s | Red car flattens a cone |
| 15 | 44.627 – 45.447 | 1341 – 1361 | 0.820 s | Taxi driver wearing a seatbelt |
| 16 | 45.447 – 46.478 | 1366 – 1392 | 1.031 s | Orange car at the speed limit sign |
| 17 | 46.478 – 49.162 | 1397 – 1469 | 2.683 s | Taxi brakes behind a truck; grinning driver |
| 18 | 49.162 – 50.766 | 1481 – 1519 | 1.604 s | Driver with spike and coffee |
| 19 | 50.766 – 52.168 | 1527 – 1561 | 1.402 s | Taxis keep their distance; the camera rises |
| 20 | 52.168 – 53.908 | 1569 – 1610 | 1.740 s | Traffic light goes green, yellow, red; the taxi stops |
| 21 | 53.908 – 60.167 | 1625 – 1804 | 6.259 s | Driver, the phone (5:47), both hands on the wheel; out of the green car |

Changes of shot in each 10 seconds: 1, 3, 6, 1, 6, 3.

#### Time jumps inside shot 12

Here the camera keeps moving smoothly while the scene jumps ahead in time, hidden by a very short fade.

| Middle of the fade | Fade length | What jumps |
|---|---|---|
| 34.646 s | 3.6 frames | the counter shows 3, then drops back to 0 |
| 35.276 s | 3.7 frames | autumn leaves blow past, the counter shows 5, then 0 |
| 35.774 s | 3.6 frames | snow lies on the balcony, the counter shows 1, then 0 |
| 36.914 s | 4.8 frames | the snow is gone, the counter shows 0 |

After that the counter climbs without a jump: 1 at 38.2 s, up to 30 at 39.6 s.

These moments look like cuts but are one unbroken shot: 0.5–1.0 s (in through the car window), 2.1–2.9 s (back out), 14.5 s (spark flash), 39.6 s (the sign flips to 30), 41.5 s (airbag), 54.6 s and 55.9 s (past the driver to the phone and back), 58.3–59.0 s (out of the car).

### Camera

**Speed.** Measured as how far the picture slides per frame, on the 1080-pixel width:

| | Slide per frame | Share of the video |
|---|---|---|
| Still | under 1 px | 16.2% |
| Slow drift | 1–15 px | 53.2% |
| Fast | over 15 px | 30.6% |

- There are 25 fast moves. They last 0.73 s (median), from 0.2 to 2.0 s.
- Moves speed up and slow down smoothly. Average speed is about 0.61 of the peak speed.
- There is no hand-held shake. When the camera stops, the picture slides less than 0.5 px per frame.
- Fast turns are sharp, with no motion blur (checked on 18 stills).
- The camera never leans sideways, so the horizon stays level.
- Every frame is a new picture. Nothing is held for 2 frames.

#### Lens

| Shot | Angle | Lens (mm) |
|---|---|---|
| 1 | 83° → 111° inside the car (1.0 s) → 61° above the road (2.9–3.8 s) → 79° (7.3 s) → 60° (8.5 s) → 71° | 20 → 12 → 31 → 22 → 31 → 25 |
| 2 | 89° → 86° | 18 → 19 |
| 3 | 71° → 75° (11.2 s) → 69° | 25 → 23 → 26 |
| 4 | 79° → 90° (15.0 s) → 85° (15.6 s) → 93° (16.3 s) → 77° | 22 → 18 → 20 → 17 → 23 |
| 5 | ~46° → ~66° | ~42 → ~28 |
| 6 | ~40° → ~51° (23.3 s) → ~61° | ~49 → ~38 → ~31 |
| 7 | ~115° → ~118° | ~11 → ~11 |
| 8 | 52° | 37 |
| 9 | could not be read (flat view of a window) | – |
| 10 | 58° | 32 |
| 11 | 78° → 72° (30.1 s) → 99° (31.2 s) → 92° | 22 → 25 → 15 → 17 |
| 12 | 81° → 76° (33.7 s) → 78° (37.7 s) → 77° | 21 → 23 → 22 → 23 |
| 13 | 104° → 117° (41.4 s) → 113° | 14 → 11 → 12 |
| 14 | 74° | 24 |
| 15 | 103° → 101° | 14 → 15 |
| 16 | 97° | 16 |
| 17 | ~37° → ~59° (47.7 s) → ~56° → ~68° (48.8 s) | ~54 → ~32 → ~34 → ~27 |
| 18 | 92° → 83° | 17 → 20 |
| 19 | 43° → 58° | 46 → 32 |
| 20 | 57° | 33 |
| 21 | 115° → 53° on the phone (55.1–55.6 s) → 115° (56.6 s) → 109° (58.2 s) → 112° (59.1 s) → 110° | 11 → 36 → 11 → 13 → 12 → 13 |

For 80% of the time the lens is between 52° and 114° (37–12 mm). Inside a car it is always wide: 83–118° (20–11 mm).

#### Every move

Peak speed is in degrees per second. Head size is the width of the round white face as a share of the picture's width.

| Shot | Time (s) | Move | Turn | Peak | Head size |
|---|---|---|---|---|---|
| 1 | 0.00 – 0.47 | look down on two cars, nearly still | under 3° | – | 4% → 7% |
| 1 | 0.47 – 1.03 | push in through the car window | 27° left, 26° up | 129 | 7% → 41% |
| 1 | 1.03 – 2.13 | drift inside the car | 15° left, 3° up | 58 | 41% |
| 1 | 2.13 – 2.90 | back out and up over the road | 57° left, 26° down | 167 | – |
| 1 | 2.90 – 3.83 | hold while the teal car hits the barrels | 0° | – | – |
| 1 | 3.83 – 6.53 | fly over the junkyard and the roofs to the street | 51° right, 3° up | 30 | – |
| 1 | 6.53 – 7.33 | dive to the traffic chief | 14° right, 32° up | 56 | 2% → 9% |
| 1 | 7.33 – 8.53 | push-in, lens closes to 60° | 5° right, 2° down | 15 | 9% → 23% |
| 1 | 8.53 – 9.27 | turn with the chief to the red car | 22° right, 10° down | 42 | 23% → 20% |
| 2 | 9.40 – 10.60 | locked | 0° | – | 39% → 41% |
| 3 | 10.73 – 11.20 | swing around the chief | 13° left, 2° up | 34 | 19% → 18% |
| 3 | 11.20 – 12.47 | hold, lens closes a little | under 3° | – | 18% → 22% |
| 4 | 12.93 – 14.47 | push along the taxi to the chief | 12° right, 8° up | 21 | 12% → 27% |
| 4 | 14.47 – 15.00 | swing around him while sparks fly | 18° right, 2° up | 49 | 27% → 29% |
| 4 | 15.00 – 15.60 | pull back and look down | 2° right, 10° down | 51 | 29% → – |
| 4 | 15.60 – 16.33 | keep pulling back as the taxis crash | 3° up | 19 | – |
| 4 | 16.33 – 16.93 | hold | under 2° | – | 9% |
| 4 | 16.93 – 17.53 | push to the chief | 6° left, 7° down | 21 | 9% → 26% |
| 4 | 17.53 – 18.00 | hold | 0° | – | 26% → 27% |
| 5 | 18.50 – 20.07 | pull back along the parked car | ~16° left, ~4° down | ~20 | 22% → 16% |
| 6 | 20.33 – 22.43 | slow drift over the steering wheel | ~5° right | ~16 | – |
| 6 | 22.43 – 23.33 | pull back until the whole wheel shows | ~22° right, ~10° up | ~38 | – |
| 6 | 23.33 – 24.03 | push back in to the spike | ~3° left, ~6° down | ~20 | – |
| 7 | 24.27 – 25.63 | slow drift beside the chief | ~5° right | ~5 | 47% → 42% |
| 8 | 25.93 – 26.97 | slow push | 0° | – | 25% → 28% |
| 9 | 27.00 – 27.53 | push to the window blinds | – | – | – |
| 9 | 27.53 – 27.93 | hold | – | – | – |
| 10 | 27.97 – 29.10 | locked | 0° | – | 32% → 34% and 26% → 29% |
| 11 | 29.13 – 30.13 | slow push | 6° up | 29 | 26% → 33% |
| 11 | 30.13 – 31.23 | pull back and down behind the crowd, look up | 12° right, 21° up | 47 | 33% → 3% |
| 11 | 31.23 – 31.60 | hold | under 2° | – | 3% |
| 11 | 31.60 – 32.27 | turn up to the sign | 22° right, 12° up | 56 | – |
| 12 | 32.30 – 32.70 | slow start | 1° left, 3° down | 14 | 12% |
| 12 | 32.70 – 33.73 | fly up until the camera is level with the sign | 27° right, 21° down | 44 | 12% → 16% |
| 12 | 33.73 – 35.13 | slow drift | 5° left, 5° down | 13 | 16% |
| 12 | 35.13 – 37.67 | slow arc around the chief | 20° left | 13 | 17% → 26% |
| 12 | 37.67 – 38.77 | hold | 0° | – | 26% → 25% |
| 12 | 38.77 – 39.83 | pull back and down to the crowd | 10° left, 10° up | 34 | 25% → 6% |
| 12 | 39.83 – 40.23 | hold on the crowd | under 2° | – | 23% |
| 13 | 40.60 – 41.37 | swing around to face the driver | ~57° left, ~6° down | ~100 | 42% → 46% |
| 13 | 41.37 – 43.47 | hold | under 3° | – | 46% → 51% |
| 14 | 43.73 – 44.27 | turn with the red car | 11° left, 2° down | 29 | – |
| 14 | 44.27 – 44.57 | hold | under 1° | – | – |
| 15 | 44.70 – 45.37 | locked | under 2° | – | 42% → 44% |
| 16 | 45.53 – 45.93 | hold | under 1° | – | 7% |
| 16 | 45.93 – 46.40 | push past the orange car | 12° left, 5° down | 46 | 7% → 9% |
| 17 | 46.57 – 47.70 | turn with the taxi | ~53° left, ~5° up | ~69 | 4% → 8% |
| 17 | 47.70 – 48.03 | hold while it brakes | under 2° | – | 9% |
| 17 | 48.03 – 48.97 | push to the driver | ~22° right, ~14° down | ~64 | → 33% |
| 18 | 49.37 – 50.63 | locked, lens closes a little | under 1° | – | 38% → 43% |
| 19 | 50.90 – 51.17 | hold | under 1° | – | 13% |
| 19 | 51.17 – 52.03 | rise high above the street | 11° right, 3° down | 19 | 13% → 3% |
| 20 | 52.30 – 53.67 | locked | under 1° | – | 4% → 6% and 8% → 9% |
| 21 | 54.17 – 55.13 | push past the driver to the phone | 34° left | 79 | 53% → – |
| 21 | 55.13 – 55.60 | hold on the phone | under 2° | – | – |
| 21 | 55.60 – 56.60 | pull back to the driver | 35° right, 2° up | 69 | → 48% |
| 21 | 56.60 – 58.17 | slow drift | 4° right | 15 | 48% → 51% |
| 21 | 58.17 – 59.07 | pull out of the car | 7° left, 10° up | 39 | 51% → 11% |
| 21 | 59.07 – 60.13 | slow to a stop outside | 2° left, 6° up | 17 | 11% → 10% |

#### Framing

From 196 heads in 188 sampled frames:

| | Small (10%) | Typical | Large (90%) |
|---|---|---|---|
| Head width, share of picture width | 10% | 25% | 46% |
| Head position, left to right | 35% | 56% | 70% |
| Head position, top to bottom | 37% | 43% | 53% |

- 84% of heads sit above the middle of the picture. The biggest is 53% of the width (shot 21, 54.2 s).
- The horizon sits 20–60% of the way down, most often 39–53%.

### Colours

#### Whole video, 12 colours

| Share | Colour | Hue | Saturation | Brightness |
|---|---|---|---|---|
| 17.3% | `#201C23` | 274° | 20% | 14% |
| 13.4% | `#9A8A80` | 23° | 17% | 60% |
| 12.8% | `#DFD7CF` | 30° | 7% | 87% |
| 12.5% | `#5D4443` | 2° | 28% | 36% |
| 12.1% | `#686678` | 247° | 15% | 47% |
| 10.0% | `#2E3550` | 228° | 42% | 31% |
| 7.2% | `#9AAACF` | 222° | 26% | 81% |
| 4.5% | `#6C82CB` | 226° | 47% | 80% |
| 3.9% | `#1CA098` | 176° | 82% | 63% |
| 2.2% | `#37B56F` | 147° | 70% | 71% |
| 2.2% | `#D4593C` | 11° | 72% | 83% |
| 1.9% | `#EFD425` | 52° | 85% | 94% |

- Average saturation is 33%, much lower than video 1. The city itself is grey, cream and blue.
- The strong colours sit on things: lime vest, yellow taxis, red cars, teal headquarters, green sign.
- Share of all colour by hue: blue 48%, warm 41%, green 7%, violet 3%.
- The peaks are blue (hue 210–240°, 31%), orange (15–30°, 13%) and teal (165°, 7%).

#### Every shot, 6 colours

| Shot | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | `#908379` 32% | `#D1C8C1` 23% | `#37323F` 23% | `#8398CA` 16% | `#C65043` 5% | `#E0AA65` 2% |
| 2 | `#13131D` 42% | `#5D77BA` 20% | `#534B59` 14% | `#C9C2CC` 12% | `#C98A64` 7% | `#D83028` 4% |
| 3 | `#8BA4D6` 34% | `#C6BEB8` 33% | `#514A5C` 23% | `#3CA49E` 4% | `#E92939` 4% | `#B9CE29` 2% |
| 4 | `#695755` 35% | `#583740` 31% | `#7786C2` 13% | `#D1C5BC` 10% | `#FBD711` 6% | `#C98356` 4% |
| 5 | `#1B1E41` 43% | `#866C73` 24% | `#46385B` 14% | `#CBBEC1` 9% | `#27317D` 8% | `#82682C` 3% |
| 6 | `#1E1B1F` 61% | `#473736` 14% | `#252941` 12% | `#283265` 8% | `#CFBDB1` 3% | `#FA8807` 2% |
| 7 | `#262029` 30% | `#665144` 20% | `#B8986C` 18% | `#4A5173` 18% | `#B7B6CF` 10% | `#AACC18` 3% |
| 8 | `#D9D1C8` 26% | `#5A3546` 22% | `#2A3325` 22% | `#5B6034` 22% | `#793B1F` 7% | `#C2D914` 1% |
| 9 | `#26252F` 34% | `#534B64` 25% | `#7E6560` 17% | `#422E32` 13% | `#BEB5B3` 7% | `#3A5393` 4% |
| 10 | `#BAA79E` 26% | `#F0E3D3` 19% | `#18B09F` 18% | `#453D37` 17% | `#C98B3A` 10% | `#9CA9D3` 9% |
| 11 | `#272C37` 30% | `#12B09C` 23% | `#715954` 17% | `#D9D0CD` 13% | `#6A7AA6` 12% | `#B2AE51` 4% |
| 12 | `#282B2F` 31% | `#81727D` 21% | `#EEEADE` 21% | `#2CB56C` 12% | `#48B298` 8% | `#735A42` 8% |
| 13 | `#615D6D` 26% | `#292932` 26% | `#878C9F` 23% | `#EAE6DF` 14% | `#9AB1E3` 9% | `#C9485B` 2% |
| 14 | `#A5988F` 34% | `#94AEE2` 30% | `#6F88CD` 15% | `#464C5F` 13% | `#DE1431` 6% | `#E2CE48` 1% |
| 15 | `#20212E` 25% | `#616479` 24% | `#493843` 21% | `#D1D5E1` 12% | `#8495C3` 11% | `#79583A` 8% |
| 16 | `#D9D3CF` 29% | `#6C8AD6` 27% | `#8C858A` 18% | `#2F343A` 12% | `#EB510A` 7% | `#DA8E68` 7% |
| 17 | `#958881` 29% | `#504D59` 23% | `#6782CE` 15% | `#1F9999` 13% | `#D9D4CB` 10% | `#F4D445` 10% |
| 18 | `#0F1224` 33% | `#35323D` 24% | `#696875` 16% | `#CBCACC` 12% | `#459095` 11% | `#6A7233` 5% |
| 19 | `#B1A498` 34% | `#5A617C` 27% | `#363C4E` 14% | `#B8C0CD` 13% | `#FCEF2D` 7% | `#B09B42` 5% |
| 20 | `#A2928A` 30% | `#6A728E` 28% | `#555062` 16% | `#98A9D2` 14% | `#D2D7E5` 9% | `#E8C75B` 3% |
| 21 | `#191929` 32% | `#C4BFD0` 21% | `#5D5A7C` 19% | `#614749` 16% | `#7B88D7` 8% | `#206863` 4% |

#### Characters

| Who | Colours |
|---|---|
| Traffic chief: vest / stripes / trousers | `#CAED14` / `#CECEDE` / `#3D2F35` |
| Traffic chief: vest at night, lit side / dark side | `#737B22` / `#203C1A` |
| Traffic chief: cap / cap band / badge | `#FDF7EC` / `#3E2F33` / `#F6BB39` |
| Driver 1 (shot 1): shirt / tie / hair | `#92AED6` / `#B7202C` / `#5A4838` |
| Driver 2 (shot 2): shirt / cap | `#DF322A` / `#3057B4` |
| Driver 3 (shot 13): shirt / hair / sunglasses | `#B0CEF1` / `#795F49` / `#20252B` |
| Driver 4 (shot 15): jacket / cap | `#755030` / `#775538` |
| Driver 5 (shot 18): jacket / cap | `#687332` / `#757571` |
| Driver 6 (shot 21): hoodie / hair | `#ABACB3` / `#8B5C38` |
| Angry man: jacket / cap | `#828B37` / `#8D857C` |
| Reporter: jacket / hair | `#DF2E31` / `#965C31` |
| Old lady: cardigan, sun / shade | `#B59DD5` / `#7D69A5` |

Face colours are under Lighting, because they change with the light.

#### Things

| Thing | In the sun | In shade |
|---|---|---|
| Taxi / barrels / yellow road lines | `#FBEC0E` / `#FEE902` / `#FCE80F` | – |
| Red car | `#DB1727` to `#E90315` | `#4C0C13` |
| Maroon car / teal car | `#721443` / `#0884A4` | – |
| Orange car, front / bonnet | `#EE5101` / `#FD9F85` | – |
| Green car, at dusk | `#155F55` | – |
| Headquarters wall | `#18B4A3` | `#1B415D` |
| Crash sign: green / white panel / rust | `#10B669` / `#FDFDF8` / `#B8431A` | – |
| Stop sign / "PLEASE" board / traffic cone / awning | `#EC021E` / `#FDDB8A` / `#FE6A11` / `#FF2E23` | – |
| Brick, orange / red | `#F5AC72` / `#D34D2F` | `#663940` |
| Street | `#A6998F` | `#705D5D` |
| Pavement | `#CFC5BF` | `#2D4077` |
| Tree leaves | `#A4C547` | `#26302B` |
| Drill / steel spike | `#FD8D00` / `#EAE3E0` | – |
| Steering wheel / dash screen / tan seat | `#2C2220` / `#131B23` / `#937453` | – |
| Phone screen, top / bottom | `#4A66F1` / `#FEC4ED` | – |
| Office: wall / red chair | `#757B39` / `#911600` | `#41482A` / `#4A1012` |
| Office: carpet / window blind | `#5C384A` / `#DAD0CA` | – |
| Night street: wall / road / car | – | `#242141` / `#866773` / `#000F37` |
| Night street: lamp / lit window | `#FDFDFD` / `#DFCDB1` | – |
| Spark light on the road / red traffic light | `#E1A25F` / `#FE9894` | – |
| Snow / autumn leaf | `#E8E8F5` / `#F4AC33` | – |

#### Sky, top to horizon

| Sky | Colours |
|---|---|
| Noon (45.7 s) | `#4F6DC4` → `#5374CD` → `#5F80D8` → `#6C8EE1` |
| Cloudy noon (44.0 s) | `#5F77C4` → `#889DDB` → `#97AFE4` → `#9BB4E3` |
| Morning (28.7 s) | `#8D97C5` → `#939FCF` → `#9EABD8` → `#B3BCE3` |
| Dusk (60.0 s) | `#5C75CD` → `#6F85DB` → `#8898E6` → `#A0A7E7` → `#B0B2E3` → `#CBC3DC` |
| Night (23.3 s) | `#1C2555` → `#1A275D` → `#1B2B65` → `#1F2D6D` |

**Distance:** a blue-grey haze. The same sunny street goes from `#A89B91` near the camera to `#B7ADA7` and then `#BABEC7` at the horizon (51.5 s). The furthest building is `#9195A9` (53.5 s).

### Lighting

| Shot | Average brightness | Contrast | Darkest 5% | Brightest 5% | Dark area (under 64) | Bright area (over 192) | Saturation | Warm / blue / green % |
|---|---|---|---|---|---|---|---|---|
| 1 | 131 | 40% | 49 | 220 | 18% | 18% | 28% | 54 / 42 / 1 |
| 2 | 82 | 80% | 5 | 224 | 47% | 7% | 44% | 42 / 54 / 0 |
| 3 | 145 | 38% | 43 | 218 | 13% | 19% | 30% | 33 / 63 / 1 |
| 4 | 109 | 50% | 49 | 222 | 19% | 13% | 33% | 75 / 22 / 1 |
| 5 | 73 | 74% | 16 | 192 | 58% | 5% | 47% | 22 / 69 / 1 |
| 6 | 43 | 81% | 20 | 108 | 89% | 2% | 31% | 44 / 49 / 0 |
| 7 | 96 | 63% | 23 | 214 | 38% | 9% | 34% | 67 / 31 / 0 |
| 8 | 102 | 67% | 18 | 224 | 40% | 21% | 38% | 86 / 2 / 6 |
| 9 | 73 | 66% | 20 | 186 | 51% | 5% | 30% | 40 / 53 / 0 |
| 10 | 153 | 37% | 47 | 243 | 12% | 23% | 37% | 46 / 52 / 1 |
| 11 | 110 | 55% | 31 | 229 | 32% | 10% | 49% | 24 / 72 / 3 |
| 12 | 123 | 59% | 28 | 249 | 29% | 21% | 34% | 28 / 24 / 45 |
| 13 | 116 | 56% | 24 | 236 | 28% | 15% | 25% | 22 / 75 / 0 |
| 14 | 142 | 30% | 53 | 189 | 8% | 4% | 32% | 34 / 64 / 1 |
| 15 | 94 | 65% | 20 | 220 | 41% | 10% | 28% | 28 / 68 / 0 |
| 16 | 146 | 39% | 42 | 230 | 11% | 27% | 33% | 44 / 55 / 1 |
| 17 | 135 | 37% | 52 | 229 | 9% | 16% | 37% | 42 / 54 / 3 |
| 18 | 79 | 79% | 7 | 212 | 51% | 9% | 37% | 22 / 73 / 3 |
| 19 | 139 | 39% | 51 | 224 | 10% | 16% | 27% | 60 / 37 / 3 |
| 20 | 140 | 31% | 72 | 225 | 3% | 13% | 22% | 36 / 61 / 0 |
| 21 | 94 | 67% | 17 | 225 | 38% | 11% | 36% | 19 / 73 / 1 |
| **All** | 111 | 52% | 34 | 218 | 31% | 14% | 33% | 41 / 48 / 7 |

- Darkest shot: 6, the steering wheel at night (43). Brightest: 10, the interview (153).
- 3.0% of the picture is almost pure black and 1.4% almost pure white, more than in video 1.
- The edges of the picture are 18% darker than the centre on average.
- Shots 1–4 are midday, 5–7 night, 8–11 morning, 12–20 daytime and 21 dusk.

#### Sun against shadow, same material

| Material | In the sun | In shadow | Sun is brighter by |
|---|---|---|---|
| Highway (0.2 s) | `#88796D` | `#1F2433` | 11.2× (3.5 stops) |
| Street from above (6.3 s) | `#917F76` | `#2B3966` | 5.1× (2.4 stops) |
| Pavement (8.9 s) | `#CFC5BF` | `#2D4077` | 10.3× (3.4 stops) |
| Office wall, morning (26.3 s) | `#757B39` | `#41482A` | 3.1× (1.6 stops) |
| Headquarters wall (28.7 s) | `#18B4A3` | `#1B415D` | 7.4× (2.9 stops) |
| Pavement, a character's own shadow (28.7 s) | `#CDB9AF` | `#755F57` | 4.0× (2.0 stops) |
| Square (40.1 s) | `#B6A4A1` | `#324177` | 6.7× (2.8 stops) |
| Avenue (51.5 s) | `#B4A79D` | `#3F465E` | 6.4× (2.7 stops) |
| Street, dusk (60.0 s) | `#5F4447` | `#29213D` | 3.7× (1.9 stops) |
| Headquarters wall, dusk (60.0 s) | `#1A887B` | `#2A3E5E` | 4.1× (2.0 stops) |

- **Shadow colour:** outdoors it turns navy (hue 205–257°), even on a brown road. Two shadows keep the colour of the surface, just darker: the one on the office wall and the small one at a character's feet.
- **Shadow edge:** hard far away (2–4 px). Close to the camera it gets soft: 16 px on the wall behind the interview, 24 px beside a standing character and about 50 px beside a parked car.
- **Characters cast shadows** on the ground at 28.7, 40.1 and 53.5 s.
- **Street lamp** (19.7 s): pure white out to about 45 px from its centre. The glow falls to half at about 75 px and is gone by about 125 px.
- **Sun glare** on the crash sign (33.3 s): a pure white patch about 220 px wide.

#### Faces take on the light

This is the big difference from video 1.

| Light | Face colour |
|---|---|
| Sun | `#FDF2E0` |
| In a car, day | `#CBC9C7` to `#EFE8E1` |
| Behind car glass | `#D3D2D2` |
| In a car, dusk | `#F9EFE2` |
| Under the street lamp | `#FDCF9B` on the lamp side, `#BDA0A2` below |
| In a car, night | `#FDF4E8` at the top, `#A7ADD0` below |

### Lines

#### Characters

| Line | Width, share of the white face's width | On a typical face (272 px wide) |
|---|---|---|
| Outline, right side | 4.3% | 12 px |
| Outline, under the chin | 4.9% | 13 px |
| Outline, left side | 5.6% | 15 px |
| Outline, lower right | 6.0% | 16 px |
| Outline, lower left | 6.6% | 18 px |
| Arms and legs | 4–7% | 11–19 px |
| Eyebrows and mouth | 2.7% | 7 px |

- The outline is dark plum-brown `#362930`, and navy `#141129` at night.
- **The picture is sharpened**, two to three times more than video 1. Next to an outline, the white face gets about 21 steps lighter and the line about 30 steps darker (out of 255).

#### Scenery

- Scenery has no outline. It only has thin dark seams: 1.5–3 px on pavement, 1.5–3.5 px on walls and about 3.5 px around car doors.

| Shot | Edges | Straight lines per frame | Level | Upright | Diagonal |
|---|---|---|---|---|---|
| 1 | 9.1% | 281 | 44% | 24% | 32% |
| 2 | 5.6% | 276 | 52% | 22% | 26% |
| 3 | 7.9% | 281 | 55% | 26% | 19% |
| 4 | 7.7% | 258 | 38% | 28% | 34% |
| 5 | 4.4% | 219 | 58% | 33% | 9% |
| 6 | 3.5% | 148 | 43% | 23% | 34% |
| 7 | 6.5% | 242 | 34% | 19% | 47% |
| 8 | 6.3% | 288 | 60% | 16% | 24% |
| 9 | 14.0% | 333 | 93% | 7% | 1% |
| 10 | 7.4% | 251 | 39% | 39% | 22% |
| 11 | 10.0% | 397 | 39% | 32% | 30% |
| 12 | 9.3% | 359 | 52% | 35% | 14% |
| 13 | 7.7% | 313 | 46% | 18% | 35% |
| 14 | 4.2% | 135 | 66% | 27% | 7% |
| 15 | 6.2% | 283 | 44% | 24% | 33% |
| 16 | 7.6% | 233 | 58% | 23% | 19% |
| 17 | 7.6% | 269 | 52% | 36% | 12% |
| 18 | 8.1% | 355 | 51% | 25% | 24% |
| 19 | 8.7% | 318 | 31% | 57% | 13% |
| 20 | 7.4% | 244 | 37% | 53% | 9% |
| 21 | 7.6% | 246 | 40% | 28% | 32% |
| **All** | 7.9% | 282 | 46% | 29% | 25% |

### Captions

| Part | Number |
|---|---|
| Position | centred at x = 540, letters from y = 1323 to 1377 (70% of the way down) |
| Letter height | 54 px for capitals, 41 px for small letters |
| Colour | white fill, black outline 6 px, with a shadow that makes it 10 px below |
| Font | the same very heavy sans as video 1 |
| Words at a time | 1 word 66%, 2 words 30%, 3 words 3%, 4 words 1% |
| Time on screen | 0.33 s median, usually 0.17–0.56 s, 1.0 s longest |
| Widest line | 636 px (59% of the width), always one line |
| On screen | 100% of the 301 frames checked |

## How exact this is

- **Frames:** pulled out by frame number with FFmpeg, for example `ffmpeg -i video.mp4 -vf "select='eq(n,1321)'" -fps_mode passthrough frame.png`.
- **Cuts:** every frame of both videos was measured. The middle of a crossfade is good to about 0.1 frame. Change 4 of video 1 is good to 0.4 frame, because a pole passes in front.
- **Colours and light:** read from YouTube's compressed copy, so the creator's original can differ slightly. Captions were left out. The colours of characters and things were checked by marking where they appear in the frame.
- **Camera turns:** read from things that are level or upright in real life (rails, boards, windows, posts) and tracked from frame to frame. Good to about 5°, or about 10° where marked `~`.
- **Second check on video 2:** another method gave the same turns within 3° for shots 1, 4, 11 and 12. It was 8° off for shot 17 and 22° off for shot 13, so the turn in shot 13 is the least certain number in this file.
- **Lens:** worked out from lines that are at right angles in real life. Good to about 5°, except shot 2 of video 1 and shots 5, 6, 7 and 17 of video 2.
- **Head sizes:** good to about 1% of the picture width.
