# Video rules for this channel

Every video uses ONE style: **Muted Cartoon** (Style E). Reference build: `src/StyleTests/StyleToon.tsx`. Reuse its `Person`, `FlapRow`/`FlapCell`, `Plaque`, `Cloud`, `Peak`, `PanProp`, `Stage` and `Defs` pieces instead of redrawing them. For a full-length video, start from `src/SwitzerlandE/kit.tsx`: its `Bean` (front-facing character), `Label` (yellow plaque; bracketed or "…" lines float as asides), `Calendar` (split-flap board), `W()` word-timing lookup and prop library are already in Style E.

Videos are rendered on GitHub Actions (`.github/workflows/render.yml`), not locally, unless the user asks. Check work with stills: `COMP=<id> node tools/stills.mjs <outDir> <seconds...>`.

## Production

- Remotion, 1920×1080, 30 fps. Draw everything in code (SVG); no stock images, no copying another channel's characters or mascot.
- Timing comes from `transcription_Word_by_word.srt` / `transcription_Sentence.srt`. Every visual change lands on the word it shows (±0.1 s). Cut scenes in the gaps between sentences.
- Drive all motion with `useCurrentFrame()` + `interpolate()`; keep frame logic in small components.
- Facts on screen come only from the checked script.
- Before handing over: render, check a contact sheet of frames, fix clipped or overlapping text, confirm the mix peaks below −1 dB (`ffmpeg -af volumedetect`).

## Animation style

- Flat 2D cartoon in **muted, earthy colours**. Dark brown-black outlines (`#2A2420`, 6 px) on everything, one flat darker shade per object, no gradients.
- Every scene passes through the `toonRough` filter: a slight, static hand-drawn wobble on all lines (never boiling).
- Scenes are lived-in sets: a wall with soft light beams, a meadow with outlined clouds and a hut, a stream, mountains. Characters stand in front, often cropped at the waist by the frame.
- Soft oval ground shadows under people and props.
- Maps: flat green land with a soft offset shadow, a black outline, regions filling in as a wipe, small outlined icons popping on.

## Characters

- **Front-facing**, built with `Person`: a round head (r 105) on a bean-shaped body in a shirt with a white collar and three buttons, and stick legs and arms (8 px, round caps).
- Head and shirt each get a darker crescent of shade on the lower right. Rosy cheek blush on every face.
- Face: two vertical oval eyes that blink about every 3 s and look toward the action; curved eyebrows; small mouth.
- Five expressions, switched on the word that causes them: `neutral`, `worried` (raised inner brows, wavy mouth), `shock` (raised brows, open dark-red mouth), `angry` (V brows), `smile`.
- Variety comes from hair (`bun`, `swoop`, `short`, `bald`), moustache, glasses, skin tone and shirt colour. Keep each recurring character identical all video.
- Gentle idle bob (±3 px) at all times. Background people are the same design at about 0.3× scale.

## Colours

| Use | Hex |
|---|---|
| Outline / dark text | `#2A2420` |
| Sky / clouds | `#BFD8D6` / `#E3EEEC` |
| Far hills / hills / grass | `#9DB3AA` / `#8FA88A` / `#9DB07A` |
| Rock / rock shade / snow | `#9AA3A6` / `#7D878B` / `#F4F6F4` |
| Water / wave lines | `#6FA9C4` / `#D7EBF2` |
| Wall / lower wall | `#8D8A6E` / `#76735A` |
| Wood / wood shade | `#8A5A3B` / `#6A4229` |
| Board / board cell / flap letters | `#2B2B28` / `#3A3A36` / `#F3D27A` |
| Plaque yellow / gold / accent red | `#E3B24A` / `#F2C64B` / `#C8473A` |
| Skin light / shade | `#E8C39A` / `#C99A6E` |
| Map background / land / Alps | `#B7C79B` / `#8FAE73` / `#A7B0B4` |

## Text

- Font: **Patrick Hand**. Text lives **inside the world** wherever possible:
  - **Split-flap boards** for lists, verdicts and numbers: each cell clatters through random letters for ~0.3 s and lands on its word (blank cells never flip).
  - **Yellow plaques** for titles and labels ("SWITZERLAND HAS:", "THE ALPS"), popping in with a springy overshoot.
- Floating text only for short character asides ("…that's it?"), slightly tilted. 1–4 words. No subtitles.

## Motion

- Smooth easing for moves; springy overshoot for pops, plaques and things rising.
- Slow camera push on every scene (zoom 1 → 1.04–1.06).
- Reactions are the main event: expressions and eye direction change on the exact word.
- Literal, physical actions: pans shake, mountains rise from the ground, smoke drifts, water lines scroll.

## Pacing

- A new visual idea every 1.5–3 s; one scene per sentence (two for short ones). A board scene can build over several sentences, one row per sentence.
- Every scene has one reveal or reaction on its key word.
- After a punchline, hold 0.5–1 s on a deadpan close-up before cutting.
- Open on characters reacting to something, not on a title card.

## Sound effects

- Every appear, hit, flip and cut gets a sound. Voiceover at 0.9; SFX scaled by 0.7, individual volumes 0.2–0.6.
- Split-flap: one `key.wav` per letter that lands (volume ~0.35, ~0.045 s apart).
- Plaques: `thud.wav`. Pops and icons: `pop.wav`. Cuts: whoosh (`https://remotion.media/whoosh.wav`).
- Reactions: `pop.wav` on a gasp, `bonk.wav` on a worried beat, `crickets.wav` on an awkward pause.
- Literal foley for what's on screen: `water.wav`, `sparkle.wav` (gold/shine), `rumble.wav` + `thud.wav` (mountains/big things), `coin.wav`.
- `ding` (`https://remotion.media/ding.wav`) on the scene's key fact.
- Files live in `public/sfx/`; extra hosted ones are listed in the remotion-markup sfx guide.
