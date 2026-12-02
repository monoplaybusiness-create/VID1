import React from "react";
import { Audio } from "@remotion/media";
import { Easing, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";

// Word timings (seconds) from transcription_Word_by_word.srt, first 15 s.
export const B = {
  oilStart: 0.0,
  oil: 1.26,
  seaStart: 1.98,
  sea: 2.72,
  goldStart: 3.52,
  gold: 3.86,
  mines: 4.18,
  panStart: 5.08,
  people: 5.44,
  pan: 5.8,
  flakes: 6.48,
  mountainWord: 7.04,
  streams: 7.36,
  aboutStart: 8.42,
  aboutEnd: 9.38,
  mtnStart: 10.0,
  mountains: 11.12,
  alpsStart: 12.14,
  sixty: 12.52,
  alps: 13.88,
  end: 14.8,
} as const;

// Scene boundaries in seconds
export const SCENES = [
  { name: "No oil", from: 0, to: 1.98 },
  { name: "No sea", from: 1.98, to: 3.5 },
  { name: "Gold mines", from: 3.5, to: 5.06 },
  { name: "Panning", from: 5.06, to: 8.4 },
  { name: "That's about it", from: 8.4, to: 9.95 },
  { name: "Mountains", from: 9.95, to: 12.1 },
  { name: "Alps 60%", from: 12.1, to: B.end },
] as const;

export const DURATION_SECONDS = B.end;

/** 0→1 progress between two absolute times (seconds), clamped. */
export const ramp = (
  t: number,
  a: number,
  b: number,
  easing: (n: number) => number = Easing.bezier(0.22, 1, 0.36, 1),
) =>
  interpolate(t, [a, b], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

export const springy = Easing.bezier(0.34, 1.56, 0.64, 1);

/** Absolute time in seconds inside a scene that started at `start`. */
export const useT = (start: number, stepFps?: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + start;
  if (!stepFps) return t;
  return Math.floor(t * stepFps) / stepFps;
};

// ---- Switzerland outline (simplified, hand-traced from lon/lat) ----
const OUTLINE: [number, number][] = [
  [5.96, 46.14], [6.12, 46.25], [6.05, 46.42], [6.17, 46.6], [6.45, 46.77], [6.7, 47.03],
  [6.96, 47.24], [6.88, 47.36], [7.07, 47.49], [7.38, 47.43], [7.56, 47.58], [7.9, 47.56],
  [8.2, 47.61], [8.45, 47.57], [8.6, 47.8], [8.8, 47.7], [9.05, 47.67], [9.55, 47.53],
  [9.65, 47.38], [9.5, 47.2], [9.56, 47.05], [9.88, 46.99], [10.15, 46.86], [10.47, 46.87],
  [10.46, 46.62], [10.15, 46.62], [10.05, 46.45], [9.7, 46.3], [9.45, 46.49], [9.27, 46.43],
  [9.03, 45.92], [8.95, 45.83], [8.78, 46.08], [8.45, 46.25], [8.1, 46.12], [7.85, 45.92],
  [7.55, 45.98], [7.05, 45.92], [6.8, 46.13], [6.78, 46.43], [6.5, 46.46], [6.22, 46.33],
];
const ALPS: [number, number][] = [
  [5.7, 46.5], [6.6, 46.56], [7.2, 46.72], [7.7, 46.86], [8.3, 46.98], [8.9, 47.12],
  [9.4, 47.28], [10.8, 47.3], [10.8, 45.6], [5.7, 45.6],
];

export const MAP_W = 860;
export const MAP_H = 540;
const project = ([lon, lat]: [number, number]) => {
  const k = 182;
  return [(lon - 5.85) * k, (47.9 - lat) * k * 1.45] as const;
};
const toPath = (pts: [number, number][]) =>
  pts
    .map((p, i) => {
      const [x, y] = project(p);
      return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ") + " Z";

export const SWISS_PATH = toPath(OUTLINE);
export const ALPS_PATH = toPath(ALPS);
export const SWISS_CENTER = project([8.2, 46.8]);

// ---- Sound effects ----
export type Sfx = { at: number; src: string; volume?: number; name: string };

export const sfx = (file: string) =>
  file.startsWith("http") ? file : staticFile(`sfx/${file}`);

export const SoundLayer: React.FC<{ items: Sfx[]; voVolume?: number; sfxGain?: number }> = ({
  items,
  voVolume = 0.9,
  sfxGain = 0.7,
}) => {
  const { fps } = useVideoConfig();
  return (
    <>
      <Audio name="Voiceover" src={staticFile("voiceover-15s.wav")} volume={voVolume} />
      {items.map((s) => (
        <Audio
          key={`${s.name}-${s.at}`}
          name={s.name}
          src={sfx(s.src)}
          from={Math.round(s.at * fps)}
          volume={(s.volume ?? 0.5) * sfxGain}
        />
      ))}
    </>
  );
};
