# Video rules for this channel

Every video uses ONE style: **Flat Outlined Cartoon** (Style D). Reference build: `src/StyleTests/StyleCartoon.tsx`. Reuse its `Bean`, `Peak`, `Pan`, `Sparkle`, `Label`, `Stage` and map pieces instead of redrawing them.

## Production

- Remotion, 1920×1080, 30 fps. Draw everything in code (SVG); no stock images, no copying another channel's characters or mascot.
- Timing comes from `transcription_Word_by_word.srt` / `transcription_Sentence.srt`. Every visual change lands on the word it shows (±0.1 s). Cut scenes in the gaps between sentences.
- Drive all motion with `useCurrentFrame()` + `interpolate()`; keep frame logic in small components.
- Facts on screen come only from the checked script.
- Before handing over: render, check a contact sheet of frames, fix clipped or overlapping text, confirm the mix peaks below −1 dB (`ffmpeg -af volumedetect`).

## Animation style

- Flat 2D cartoon: solid fills, every shape has a **black outline** (`#141414`, 7 px at 1080p), one flat darker shade per object, no gradients, no textures.
- Scenes are simple stages: sky + ground/sea + 1–3 props + characters. Leave plenty of empty sky.
- **Maps:** land green, surrounding land light green, ocean in 3 depth bands (darkest far from the coast), black coastlines, red dashed routes that draw themselves, small outlined ship/icon markers.

## Characters

- **Bean people:** white rounded-capsule body (150×220) and round head (r 72), thick black outline, flat grey shade (`#C8C8C8`) on the left side of body and head, one curved line on the body for the arm crease.
- Seen in 3/4 profile facing right: one black oval eye near the right edge, a short flat mouth line (open oval mouth = shock), optional black moustache.
- Thin black stick arms and legs (7–8 px, round caps). Hands are just line ends holding the prop.
- Roles come from hats and props only (alpine hat with feather = our Swiss everyman, miner helmet, etc.). Keep the same character design all video.
- Alive at all times: gentle idle bob (±3 px) and a blink every ~2.6 s.

## Colours

| Use | Hex |
|---|---|
| Outline / dark text | `#141414` |
| Sky / sky band / sun | `#79C3E6` / `#A6DAF0` / `#FFD24A` |
| Water / wave lines | `#2AA2D8` / `#BEE6F6` |
| Grass / grass shade | `#7DB443` / `#5F9230` |
| Rock / rock shade / snow | `#8E959C` / `#6E757C` / `#FFFFFF` |
| Wood / wood shade | `#8A5532` / `#5E3820` |
| Gold / accent red | `#F2C230` / `#D7261E` |
| Map land / light land | `#6E9C3A` / `#8DB85A` |
| Map ocean bands | `#1F8DA6` / `#1A7A92` / `#15677C` |
| Character fill / shade | `#FFFFFF` / `#C8C8C8` |

## Text

- Font: **Kalam 700**, handwritten caps for labels ("THE SEA", "SWITZERLAND"), sentence case for asides ("…that's it?").
- White on maps and dark backgrounds, black on sky. Slight tilt (−3° to −6°). 1–4 words; small grey sub-label in brackets for jokes ("(way over here)").
- Labels pop in from 50 % scale with a springy overshoot on their word. Big numbers ("60%") count up.
- Thought bubbles (white, outlined) for questions; no subtitles burned in.

## Motion

- Smooth easing (`Easing.bezier(0.22,1,0.36,1)`) for moves, springy overshoot for pops and things rising.
- Every scene has a slow camera drift (zoom 1 → 1.05). Map scenes may start zoomed in on the subject (≈ 2×) and pull out in under 0.7 s.
- Action is literal and physical: things tip over, swing, rise from the ground, shake. Repeated actions hit on the stressed words (e.g. a pickaxe swing on "gold" and on "mines").
- Water lines scroll, ships bob, flags flutter.

## Pacing

- A new visual idea every 1.5–3 s; one scene per sentence (two for short ones).
- Each scene gets one visual joke or reveal that lands on its key word.
- After a punchline, hold ~0.5–1 s on a deadpan close-up before cutting.
- Open on a character doing something, not on text.

## Sound effects

- Every appear, hit, move or cut gets a sound. Voiceover at 0.9; SFX scaled by 0.7, individual volumes 0.2–0.8.
- Cuts: whoosh. Pops/labels/icons: `pop.wav`. Map routes: `marker.wav` + `tick.wav` on the dashes.
- Literal foley for what's on screen: `bonk.wav` (empty/hollow), `clink.wav` (metal tools), `water.wav` (rivers/sea), `sparkle.wav` (gold/shine), `rumble.wav` + `thud.wav` (mountains/big things landing), `fly.wav`, `coin.wav`.
- Comedy beats: `crickets.wav` for awkward silence; `ding` on the scene's key fact.
- Files live in `public/sfx/`; extra hosted ones are listed in the remotion-markup sfx guide (`https://remotion.media/...`).
