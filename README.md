# Remotion video

<p align="center">
  <a href="https://github.com/remotion-dev/logo">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-dark.apng">
      <img alt="Animated Remotion Logo" src="https://github.com/remotion-dev/logo/raw/main/animated-logo-banner-light.gif">
    </picture>
  </a>
</p>

Animated YouTube explainers built with Remotion.

- `src/SwitzerlandE/` — full video in the channel style (Style E): "Switzerland Has No Oil, No Sea and No Gold Mines. So Why Is It So Rich?" (composition `SwitzerlandE`)
- `src/Switzerland/` — the same video in Style D (composition `Switzerland`)
- `.github/workflows/render.yml` — renders a video on GitHub Actions (Actions → Render video → Run workflow). Needs a `VOICEOVER_URL` repository secret with a direct download link to the voiceover.
- `src/StyleTests/` — 15-second style tests (A crayon, B Swiss poster, C archive, D flat cartoon, E muted cartoon)
- `CLAUDE.md` — the channel's visual, pacing and sound rules

**Voiceover not included.** The voice recordings are not in this repo. To render, add your own files:
`public/voiceover.mp3` (full video) and `public/voiceover-15s.wav` (style tests).

**Render the full video**

```console
npx remotion render src/index.ts SwitzerlandE out/SwitzerlandE.mp4
```

## Commands

**Install Dependencies**

```console
npm i --loglevel=error
```

**Start Preview**

```console
npm run dev
```

**Render video**

```console
npx remotion render
```

**Upgrade Remotion**

```console
npx remotion upgrade
```

## Docs

Get started with Remotion by reading the [fundamentals page](https://www.remotion.dev/docs/the-fundamentals).

## Help

We provide help on our [Discord server](https://discord.gg/6VzzNDwUwV).

## Issues

Found an issue with Remotion? [File an issue here](https://github.com/remotion-dev/remotion/issues/new).

## License

Note that for some entities a company license is needed. [Read the terms here](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md).
