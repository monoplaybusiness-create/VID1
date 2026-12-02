import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Kalam";
import { WORDS } from "./words";
import { SWISS_PATH as SWISS_PATH_LOCAL } from "../StyleTests/shared";

export const { fontFamily: FONT } = loadFont("normal", { weights: ["700"], subsets: ["latin"] });

// ---------- palette (CLAUDE_D.md) ----------
export const C = {
  line: "#141414",
  skyTop: "#79C3E6",
  skyBand: "#A6DAF0",
  sea: "#2AA2D8",
  seaLine: "#BEE6F6",
  sun: "#FFD24A",
  white: "#FFFFFF",
  shade: "#C8C8C8",
  grass: "#7DB443",
  grassDark: "#5F9230",
  rock: "#8E959C",
  rockDark: "#6E757C",
  snow: "#FFFFFF",
  wood: "#8A5532",
  woodDark: "#5E3820",
  gold: "#F2C230",
  goldDark: "#C9971A",
  red: "#D7261E",
  redDark: "#A51B15",
  land: "#6E9C3A",
  landLight: "#8DB85A",
  ocean1: "#1F8DA6",
  ocean2: "#1A7A92",
  ocean3: "#15677C",
  suit: "#5B6470",
  suitDark: "#444B55",
  paper: "#F7F1E3",
  night: "#2C3E57",
  brick: "#B5653F",
  purple: "#8E5BB5",
  pink: "#E86A9A",
  orange: "#F08A2C",
  teal: "#2BB3A3",
  money: "#7FBF6A",
  moneyDark: "#4F8F3E",
};
export const LW = 7;
export const RAINBOW = [C.red, C.orange, C.gold, "#66B84A", C.sea, C.purple, C.pink];

// ---------- timing ----------
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$%]/g, "");
/** Start time (s) of the first word matching `q` at or after `after`. Throws if missing so typos surface. */
export const W = (q: string, after: number) => {
  const n = norm(q);
  const hit = WORDS.find(([w, s]) => s >= after - 0.05 && norm(w).startsWith(n));
  if (!hit) throw new Error(`Word "${q}" not found after ${after}s`);
  return hit[1];
};

export const ease = Easing.bezier(0.22, 1, 0.36, 1);
export const springy = Easing.bezier(0.34, 1.56, 0.64, 1);
export const linear = (n: number) => n;

export const ramp = (t: number, a: number, b: number, easing: (n: number) => number = ease) =>
  interpolate(t, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });

/** Pop-in progress for something that appears at `at`. */
export const pop = (t: number, at: number, dur = 0.3) => ramp(t, at, at + dur, springy);
/** Fade-out progress (1 → 0) starting at `at`. */
export const out = (t: number, at: number, dur = 0.3) => 1 - ramp(t, at, at + dur);

export const useT = (start: number) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps + start;
};

export type Sfx = { at: number; src: string; volume?: number; name: string };
export const S = (name: string, at: number, src: string, volume = 0.5): Sfx => ({ name, at, src, volume });
export const WHOOSH = "https://remotion.media/whoosh.wav";
export const DING = "https://remotion.media/ding.wav";
export const PAGE = "https://remotion.media/page-turn.wav";
export const SWITCH = "https://remotion.media/switch.wav";
export const CLICK = "https://remotion.media/mouse-click.wav";
export const SHUTTER = "https://remotion.media/shutter-modern.wav";

export type SceneProps = { start: number };
export type SceneDef = { name: string; from: number; to: number; Comp: React.FC<SceneProps>; sfx?: Sfx[] };

// ---------- stage ----------
export const Stage: React.FC<{
  t: number;
  from: number;
  to: number;
  zoom?: [number, number];
  origin?: string;
  zoomDur?: number;
  children: React.ReactNode;
}> = ({ t, from, to, zoom = [1, 1.05], origin = "960px 540px", zoomDur, children }) => {
  const p = ramp(t, from, zoomDur ? from + zoomDur : to, zoomDur ? ease : linear);
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%">
        <g style={{ transformOrigin: origin, scale: `${zoom[0] + (zoom[1] - zoom[0]) * p}` }}>{children}</g>
      </svg>
    </AbsoluteFill>
  );
};

export const Sky: React.FC<{ sun?: boolean; night?: boolean; color?: string }> = ({ sun = true, night = false, color }) => (
  <>
    <rect width={1920} height={1080} fill={color ?? (night ? C.night : C.skyTop)} />
    {!color ? <path d="M0,260 Q700,120 1920,230 L1920,420 Q900,330 0,470 Z" fill={night ? "#3A5070" : C.skyBand} opacity={0.7} /> : null}
    {sun && !night && !color ? <circle cx={1810} cy={105} r={68} fill={C.sun} stroke={C.line} strokeWidth={LW} /> : null}
  </>
);

export const Ground: React.FC<{ y?: number; color?: string; flat?: boolean }> = ({ y = 820, color = C.grass, flat = false }) => (
  <>
    <path d={flat ? `M0,${y} L1920,${y} L1920,1080 L0,1080 Z` : `M0,${y} Q960,${y - 50} 1920,${y} L1920,1080 L0,1080 Z`} fill={color} stroke={C.line} strokeWidth={LW} />
    <path d={`M0,${y + 140} Q700,${y + 100} 1920,${y + 160} L1920,1080 L0,1080 Z`} fill={C.line} opacity={0.08} />
  </>
);

export const Floor: React.FC<{ y?: number; wall?: string; floor?: string }> = ({ y = 800, wall = "#E9DCC2", floor = "#B08A5E" }) => (
  <>
    <rect width={1920} height={1080} fill={wall} />
    <rect y={y} width={1920} height={1080 - y} fill={floor} stroke={C.line} strokeWidth={LW} />
    <rect y={y - 30} width={1920} height={30} fill={C.line} opacity={0.08} />
  </>
);

export const Peak: React.FC<{ x: number; base: number; w: number; h: number; fill?: string }> = ({ x, base, w, h, fill = C.rock }) => {
  const top = base - h;
  const cap = h * 0.26;
  const cw = (w / 2) * 0.26;
  return (
    <g>
      <path d={`M${x - w / 2},${base} L${x},${top} L${x + w / 2},${base} Z`} fill={fill} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path
        d={`M${x - cw},${top + cap} L${x},${top} L${x + cw},${top + cap} L${x + cw * 0.45},${top + cap - 18} L${x + cw * 0.1},${top + cap + 12} L${x - cw * 0.4},${top + cap - 14} Z`}
        fill={C.snow}
        stroke={C.line}
        strokeWidth={LW - 2}
        strokeLinejoin="round"
      />
    </g>
  );
};

export const Mountains: React.FC<{ base?: number; scale?: number }> = ({ base = 700, scale = 1 }) => (
  <g transform={`translate(0 ${base}) scale(1 ${scale}) translate(0 ${-base})`}>
    <Peak x={260} base={base} w={620} h={420} fill={C.rockDark} />
    <Peak x={780} base={base} w={720} h={520} fill={C.rock} />
    <Peak x={1320} base={base} w={700} h={470} fill={C.rockDark} />
    <Peak x={1800} base={base} w={600} h={400} fill={C.rock} />
  </g>
);

// ---------- text ----------
export const Label: React.FC<{
  x: number;
  y: number;
  size: number;
  p: number;
  color?: string;
  rotate?: number;
  anchor?: "start" | "middle" | "end";
  stroke?: string;
  children: React.ReactNode;
}> = ({ x, y, size, p, color = C.line, rotate = -4, anchor = "middle", stroke, children }) =>
  p <= 0 ? null : (
    <text
      x={x}
      y={y}
      fontFamily={FONT}
      fontWeight={700}
      fontSize={size}
      fill={color}
      textAnchor={anchor}
      stroke={stroke}
      strokeWidth={stroke ? size * 0.08 : 0}
      paintOrder="stroke"
      opacity={Math.min(1, p * 1.6)}
      style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${0.5 + 0.5 * p}`, rotate: `${rotate}deg` }}
    >
      {children}
    </text>
  );

/** Number that counts up from `from` to `to` between `a` and `b`. */
export const countUp = (t: number, a: number, b: number, from: number, to: number) =>
  Math.round(interpolate(t, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease }));
export const fmt = (n: number) => n.toLocaleString("en-US");

export const Bubble: React.FC<{ x: number; y: number; w?: number; h?: number; p: number; tailX?: number; tailY?: number; children?: React.ReactNode; speech?: boolean }> = ({
  x,
  y,
  w = 260,
  h = 200,
  p,
  tailX,
  tailY,
  children,
  speech = false,
}) =>
  p <= 0 ? null : (
    <g style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${p}` }}>
      {!speech && tailX !== undefined && tailY !== undefined ? (
        <>
          <circle cx={tailX} cy={tailY} r={12} fill={C.white} stroke={C.line} strokeWidth={5} />
          <circle cx={(tailX + x) / 2} cy={(tailY + y + h / 2) / 2} r={20} fill={C.white} stroke={C.line} strokeWidth={5} />
        </>
      ) : null}
      {speech && tailX !== undefined && tailY !== undefined ? (
        <path d={`M${x - 30},${y + h / 2 - 20} L${tailX},${tailY} L${x + 20},${y + h / 2 - 10} Z`} fill={C.white} stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
      ) : null}
      {speech ? (
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={40} fill={C.white} stroke={C.line} strokeWidth={LW} />
      ) : (
        <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2} fill={C.white} stroke={C.line} strokeWidth={LW} />
      )}
      {speech && tailX !== undefined && tailY !== undefined ? (
        <path d={`M${x - 26},${y + h / 2 - 5} L${x + 16},${y + h / 2 - 5}`} stroke={C.white} strokeWidth={10} />
      ) : null}
      <g transform={`translate(${x} ${y})`}>{children}</g>
    </g>
  );

/** Wooden or paper sign with a word on it. */
export const Sign: React.FC<{ x: number; y: number; w: number; h?: number; text: string; p?: number; size?: number; color?: string; textColor?: string; rotate?: number; post?: boolean }> = ({
  x,
  y,
  w,
  h = 110,
  text,
  p = 1,
  size = 60,
  color = C.paper,
  textColor = C.line,
  rotate = 0,
  post = false,
}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${p}` }}>
      {post ? <rect x={-10} y={h / 2} width={20} height={200} fill={C.wood} stroke={C.line} strokeWidth={5} /> : null}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={color} stroke={C.line} strokeWidth={LW} />
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={size} fill={textColor}>
        {text}
      </text>
    </g>
  );

export const BigX: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${p}` }}>
      <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke={C.line} strokeWidth={34} strokeLinecap="round" />
      <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke={C.red} strokeWidth={22} strokeLinecap="round" />
    </g>
  );

export const Check: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${p}` }}>
      <path d="M-70,0 L-20,50 L80,-60" stroke={C.line} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M-70,0 L-20,50 L80,-60" stroke="#5DBB46" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </g>
  );

export const Arrow: React.FC<{ d: string; p: number; color?: string; w?: number; dashed?: boolean; head?: [number, number, number] }> = ({
  d,
  p,
  color = C.red,
  w = 10,
  dashed = false,
  head,
}) => {
  const id = `m${Math.abs(d.split("").reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7))}`;
  return p <= 0 ? null : (
    <g>
      <defs>
        <mask id={id}>
          <path d={d} stroke="white" strokeWidth={w * 4} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />
        </mask>
      </defs>
      <path d={d} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeDasharray={dashed ? `${w * 2.6} ${w * 1.8}` : undefined} mask={`url(#${id})`} />
      {head && p > 0.97 ? (
        <path transform={`translate(${head[0]} ${head[1]}) rotate(${head[2]})`} d="M-26,-18 L6,0 L-26,18" stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : null}
    </g>
  );
};

// ---------- character ----------
export type Hat =
  | "none"
  | "alpine"
  | "miner"
  | "helmet"
  | "crown"
  | "mitre"
  | "bicorne"
  | "tophat"
  | "gradcap"
  | "hardhat"
  | "goggles"
  | "skullcap"
  | "scarf"
  | "cap"
  | "beret";
export type Outfit = "none" | "suit" | "apron" | "labcoat" | "guard" | "dress";
export type Mood = "flat" | "shock" | "smile" | "sad";

export const Bean: React.FC<{
  id: string;
  x: number;
  y: number;
  s?: number;
  t: number;
  hat?: Hat;
  outfit?: Outfit;
  mustache?: boolean;
  mood?: Mood;
  sweat?: boolean;
  flip?: boolean;
  rightArm?: string;
  leftArm?: string;
  legs?: number; // walk cycle phase; undefined = standing
  children?: React.ReactNode;
  behind?: React.ReactNode;
}> = ({ id, x, y, s = 1, t, hat = "none", outfit = "none", mustache = false, mood = "flat", sweat = false, flip = false, rightArm, leftArm, legs, children, behind }) => {
  const blink = (t + x * 0.001) % 2.6 > 2.48;
  const bob = legs !== undefined ? Math.abs(Math.sin(legs * Math.PI)) * -8 : Math.sin(t * 3.2 + x) * 3;
  const step = legs !== undefined ? Math.sin(legs * Math.PI * 2) * 22 : 0;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <clipPath id={`${id}-body`}>
          <rect x={-75} y={-250} width={150} height={220} rx={75} />
        </clipPath>
        <clipPath id={`${id}-head`}>
          <circle cx={0} cy={-318} r={72} />
        </clipPath>
      </defs>
      {behind}
      <path d={`M-28,-45 L${-32 + step},0 M28,-45 L${32 - step},0`} stroke={C.line} strokeWidth={LW + 1} strokeLinecap="round" />
      <path d={leftArm ?? "M-62,-190 L-88,-105"} stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <rect x={-75} y={-250} width={150} height={220} rx={75} fill={C.white} />
      <g clipPath={`url(#${id}-body)`}>
        {outfit === "suit" ? (
          <>
            <rect x={-80} y={-260} width={160} height={240} fill={C.suit} />
            <path d="M-20,-250 L0,-190 L20,-250 Z" fill={C.white} />
            <path d="M0,-238 L-10,-200 L0,-150 L10,-200 Z" fill={C.red} />
            <rect x={-80} y={-260} width={50} height={240} fill={C.suitDark} />
          </>
        ) : null}
        {outfit === "guard" ? (
          <>
            <rect x={-80} y={-260} width={160} height={240} fill={C.gold} />
            <rect x={-40} y={-260} width={26} height={240} fill="#2E5CB8" />
            <rect x={14} y={-260} width={26} height={240} fill="#2E5CB8" />
            <rect x={-80} y={-110} width={160} height={14} fill={C.red} />
            <rect x={-80} y={-260} width={50} height={240} fill={C.line} opacity={0.15} />
          </>
        ) : null}
        {outfit === "apron" ? <path d="M-45,-200 L45,-200 L60,-20 L-60,-20 Z" fill="#9C6B42" /> : null}
        {outfit === "dress" ? <rect x={-80} y={-170} width={160} height={150} fill={C.red} /> : null}
        {outfit === "labcoat" ? <path d="M-10,-250 L0,-170 L10,-250" stroke={C.line} strokeWidth={4} fill="none" /> : null}
        {outfit === "none" || outfit === "labcoat" ? <ellipse cx={-78} cy={-130} rx={42} ry={140} fill={C.shade} opacity={outfit === "labcoat" ? 0.8 : 1} /> : null}
      </g>
      <rect x={-75} y={-250} width={150} height={220} rx={75} fill="none" stroke={C.line} strokeWidth={LW} />
      <path d="M-22,-215 Q-40,-140 -30,-70" stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" />
      {/* head */}
      <circle cx={0} cy={-318} r={72} fill={C.white} />
      <g clipPath={`url(#${id}-head)`}>
        <circle cx={-62} cy={-318} r={58} fill={C.shade} />
      </g>
      <circle cx={0} cy={-318} r={72} fill="none" stroke={C.line} strokeWidth={LW} />
      {hat === "scarf" ? <path d="M-78,-300 Q-80,-400 0,-396 Q74,-396 70,-340 Q20,-370 -40,-330 Q-60,-300 -78,-260 Z" fill={C.red} stroke={C.line} strokeWidth={LW - 1} /> : null}
      <ellipse cx={38} cy={-334} rx={6} ry={blink ? 1.5 : mood === "shock" ? 11 : 9} fill={C.line} />
      {mood === "sad" ? <path d="M22,-354 L50,-346" stroke={C.line} strokeWidth={5} strokeLinecap="round" /> : null}
      {mustache ? <path d="M28,-300 Q46,-318 66,-304 Q60,-290 28,-300 Z" fill={C.line} /> : null}
      {mood === "shock" ? <ellipse cx={46} cy={-286} rx={8} ry={11} fill={C.line} /> : null}
      {mood === "smile" ? <path d="M30,-292 Q46,-276 62,-294" stroke={C.line} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
      {mood === "flat" ? <path d="M36,-284 L58,-286" stroke={C.line} strokeWidth={5} strokeLinecap="round" /> : null}
      {mood === "sad" ? <path d="M32,-280 Q46,-292 60,-280" stroke={C.line} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
      {sweat ? <path d="M-30,-380 Q-42,-356 -30,-348 Q-18,-356 -30,-380 Z" fill="#8FD0F0" stroke={C.line} strokeWidth={3} /> : null}
      <HatShape hat={hat} />
      {children}
      <path d={rightArm ?? "M62,-190 L90,-105"} stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const HatShape: React.FC<{ hat: Hat }> = ({ hat }) => {
  const o = { stroke: C.line, strokeWidth: LW - 1, strokeLinejoin: "round" as const };
  switch (hat) {
    case "alpine":
      return (
        <g>
          <path d="M-70,-372 Q0,-392 74,-372 Q0,-356 -70,-372 Z" fill="#3E6B35" {...o} />
          <path d="M-44,-374 L-30,-430 Q0,-446 32,-430 L46,-374 Z" fill="#4E8443" {...o} />
          <path d="M-42,-385 L44,-385" stroke={C.red} strokeWidth={9} />
          <path d="M30,-392 Q70,-470 52,-500 Q40,-440 22,-400 Z" fill={C.white} stroke={C.line} strokeWidth={4} />
        </g>
      );
    case "miner":
      return (
        <g>
          <path d="M-76,-352 Q0,-372 78,-352 L70,-338 Q0,-350 -70,-338 Z" fill="#E0A82A" {...o} />
          <path d="M-62,-352 Q-60,-420 0,-424 Q60,-420 62,-352 Z" fill={C.gold} {...o} />
          <circle cx={30} cy={-390} r={14} fill="#FFF6C8" stroke={C.line} strokeWidth={4} />
        </g>
      );
    case "hardhat":
      return (
        <g>
          <path d="M-80,-352 L84,-352 L80,-338 L-76,-338 Z" fill={C.orange} {...o} />
          <path d="M-62,-352 Q-60,-420 0,-424 Q60,-420 62,-352 Z" fill={C.orange} {...o} />
          <path d="M0,-424 L0,-352" stroke={C.line} strokeWidth={4} />
        </g>
      );
    case "helmet":
      return (
        <g>
          <path d="M-96,-356 Q-60,-372 0,-372 Q60,-372 100,-356 Q60,-346 0,-346 Q-60,-346 -96,-356 Z" fill="#B9C1C8" {...o} />
          <path d="M-60,-360 Q-56,-430 0,-434 Q56,-430 60,-360 Z" fill="#CBD2D8" {...o} />
          <path d="M0,-434 Q0,-470 -40,-480" stroke={C.red} strokeWidth={16} fill="none" strokeLinecap="round" />
        </g>
      );
    case "crown":
      return (
        <g>
          <path d="M-56,-366 L-60,-430 L-30,-400 L0,-440 L30,-400 L60,-430 L56,-366 Z" fill={C.gold} {...o} />
          <circle cx={0} cy={-388} r={8} fill={C.red} stroke={C.line} strokeWidth={3} />
        </g>
      );
    case "mitre":
      return (
        <g>
          <path d="M-52,-370 Q-54,-450 0,-490 Q54,-450 52,-370 Z" fill={C.white} {...o} />
          <path d="M0,-488 L0,-372 M-30,-420 L30,-420" stroke={C.gold} strokeWidth={10} />
        </g>
      );
    case "bicorne":
      return (
        <g>
          <path d="M-110,-372 Q0,-470 110,-372 Q0,-392 -110,-372 Z" fill="#1E1E1E" {...o} />
          <circle cx={20} cy={-404} r={12} fill="#2E5CB8" stroke={C.white} strokeWidth={4} />
        </g>
      );
    case "tophat":
      return (
        <g>
          <path d="M-80,-372 Q0,-388 82,-372 Q0,-358 -80,-372 Z" fill="#1E1E1E" {...o} />
          <rect x={-48} y={-480} width={96} height={108} fill="#262626" {...o} />
          <rect x={-48} y={-400} width={96} height={16} fill={C.red} />
        </g>
      );
    case "gradcap":
      return (
        <g>
          <path d="M-56,-370 L-56,-400 L56,-400 L56,-370 Z" fill="#262626" {...o} />
          <path d="M-100,-410 L0,-444 L100,-410 L0,-378 Z" fill="#262626" {...o} />
          <path d="M60,-410 L80,-360" stroke={C.gold} strokeWidth={6} />
        </g>
      );
    case "goggles":
      return (
        <g>
          <path d="M-72,-360 L72,-360" stroke={C.line} strokeWidth={10} />
          <circle cx={-10} cy={-362} r={20} fill="#9FE0F5" stroke={C.line} strokeWidth={5} />
          <circle cx={36} cy={-362} r={20} fill="#9FE0F5" stroke={C.line} strokeWidth={5} />
        </g>
      );
    case "skullcap":
      return <path d="M-58,-368 Q-50,-412 0,-414 Q50,-412 58,-368 Q0,-380 -58,-368 Z" fill="#1E1E1E" {...o} />;
    case "cap":
      return (
        <g>
          <path d="M-62,-360 Q-58,-418 0,-420 Q58,-418 62,-360 Z" fill={C.red} {...o} />
          <path d="M40,-366 Q100,-372 120,-356 Q80,-350 40,-352 Z" fill={C.redDark} {...o} />
        </g>
      );
    case "beret":
      return <path d="M-70,-372 Q-80,-420 0,-424 Q80,-418 70,-370 Q0,-388 -70,-372 Z" fill="#3B3B6B" {...o} />;
    default:
      return null;
  }
};

/** Generic right arm reaching to a point (in bean-local coordinates). */
export const armTo = (x: number, y: number) => `M62,-190 Q${(62 + x) / 2 + 20},${(-190 + y) / 2 - 10} ${x},${y}`;
export const leftArmTo = (x: number, y: number) => `M-62,-190 Q${(-62 + x) / 2 - 20},${(-190 + y) / 2 - 10} ${x},${y}`;

// ---------- props ----------
type P = { x: number; y: number; s?: number; r?: number; p?: number };
const wrap = (x: number, y: number, s = 1, r = 0, p = 1) => ({
  transform: `translate(${x} ${y}) rotate(${r}) scale(${s})`,
  style: p < 1 ? { opacity: Math.min(1, p * 2) } : undefined,
});
const ok = (p?: number) => p === undefined || p > 0;

export const Coin: React.FC<P & { label?: string }> = ({ x, y, s, r, p, label = "$" }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <circle r={40} fill={C.gold} stroke={C.line} strokeWidth={6} />
      <circle r={28} fill="none" stroke={C.goldDark} strokeWidth={5} />
      <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={label.length > 2 ? 22 : 40} fill={C.goldDark}>
        {label}
      </text>
    </g>
  );

export const MoneyBag: React.FC<P & { label?: string }> = ({ x, y, s, r, p, label = "$" }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-30,-110 Q0,-90 30,-110 L20,-80 Q90,-40 80,30 Q70,80 0,80 Q-70,80 -80,30 Q-90,-40 -20,-80 Z" fill="#C9A66B" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M-24,-82 L24,-82" stroke={C.line} strokeWidth={8} />
      <text y={36} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill={C.woodDark}>
        {label}
      </text>
    </g>
  );

export const Cash: React.FC<P & { n?: number }> = ({ x, y, s, r, p, n = 4 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      {Array.from({ length: n }, (_, i) => (
        <g key={i} transform={`translate(0 ${-i * 18})`}>
          <rect x={-90} y={-24} width={180} height={48} rx={6} fill={C.money} stroke={C.line} strokeWidth={5} />
          <ellipse cx={0} cy={0} rx={18} ry={14} fill="none" stroke={C.moneyDark} strokeWidth={4} />
          <rect x={-20} y={-30} width={40} height={60} fill="#E9E2C6" stroke={C.line} strokeWidth={4} opacity={i === n - 1 ? 1 : 0} />
        </g>
      ))}
    </g>
  );

export const GoldBar: React.FC<P & { shiny?: boolean }> = ({ x, y, s, r, p, shiny = true }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-70,30 L-50,-25 L50,-25 L70,30 Z" fill={C.gold} stroke={C.line} strokeWidth={6} strokeLinejoin="round" />
      <path d="M-50,-25 L50,-25 L42,-10 L-42,-10 Z" fill="#FBE08A" />
      {shiny ? <path d="M-30,10 L-14,-8 M-12,18 L4,0" stroke={C.white} strokeWidth={6} strokeLinecap="round" /> : null}
    </g>
  );

export const Nugget: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-40,10 Q-46,-20 -16,-30 Q10,-44 30,-20 Q50,0 30,24 Q0,40 -40,10 Z" fill="#C9A13A" stroke={C.line} strokeWidth={6} />
      <circle cx={-6} cy={-6} r={6} fill="#8C6F22" />
      <circle cx={16} cy={8} r={4} fill="#8C6F22" />
    </g>
  );

export const Barrel: React.FC<P & { label?: string }> = ({ x, y, s, r, p, label = "OIL" }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-80,-230 Q-92,-115 -80,0 L80,0 Q92,-115 80,-230 Z" fill="#3B3B3B" stroke={C.line} strokeWidth={LW} />
      <path d="M-88,-160 Q0,-148 88,-160 M-88,-70 Q0,-58 88,-70" stroke="#8A8A8A" strokeWidth={7} fill="none" />
      <rect x={-52} y={-142} width={104} height={56} rx={8} fill={C.gold} stroke={C.line} strokeWidth={5} />
      <text y={-102} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.line}>
        {label}
      </text>
    </g>
  );

export const PocketWatch: React.FC<P & { time?: number; color?: string }> = ({ x, y, s, r, p, time = 0, color = C.gold }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <circle cx={0} cy={-118} r={18} fill="none" stroke={C.line} strokeWidth={8} />
      <rect x={-14} y={-112} width={28} height={22} fill={color} stroke={C.line} strokeWidth={5} />
      <circle r={95} fill={color} stroke={C.line} strokeWidth={LW} />
      <circle r={76} fill={C.white} stroke={C.line} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d="M0,-66 L0,-56" stroke={C.line} strokeWidth={5} />
      ))}
      <path transform={`rotate(${time * 30})`} d="M0,6 L0,-40" stroke={C.line} strokeWidth={7} strokeLinecap="round" />
      <path transform={`rotate(${time * 360})`} d="M0,8 L0,-60" stroke={C.red} strokeWidth={4} strokeLinecap="round" />
      <circle r={7} fill={C.line} />
    </g>
  );

export const Wristwatch: React.FC<P & { color?: string; face?: string; time?: number }> = ({ x, y, s, r, p, color = C.pink, face = C.white, time = 0 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-34} y={-110} width={68} height={220} rx={20} fill={color} stroke={C.line} strokeWidth={6} />
      <circle r={58} fill={color} stroke={C.line} strokeWidth={6} />
      <circle r={44} fill={face} stroke={C.line} strokeWidth={4} />
      <path transform={`rotate(${time * 360})`} d="M0,4 L0,-32" stroke={C.line} strokeWidth={5} strokeLinecap="round" />
      <path transform={`rotate(${time * 30 + 90})`} d="M0,4 L0,-22" stroke={C.line} strokeWidth={6} strokeLinecap="round" />
    </g>
  );

export const Gear: React.FC<P & { teeth?: number; color?: string; spin?: number }> = ({ x, y, s, r, p, teeth = 10, color = "#B7BEC5", spin = 0 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), (r ?? 0) + spin)}>
      {Array.from({ length: teeth }, (_, i) => (
        <rect key={i} transform={`rotate(${(i * 360) / teeth})`} x={-12} y={-74} width={24} height={26} fill={color} stroke={C.line} strokeWidth={5} />
      ))}
      <circle r={56} fill={color} stroke={C.line} strokeWidth={6} />
      <circle r={18} fill={C.white} stroke={C.line} strokeWidth={5} />
    </g>
  );

export const Flask: React.FC<P & { color?: string; bubble?: number }> = ({ x, y, s, r, p, color = C.purple, bubble = 0 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-22,-120 L-22,-60 L-80,40 Q-90,70 -60,70 L60,70 Q90,70 80,40 L22,-60 L22,-120 Z" fill={C.white} opacity={0.6} />
      <path d="M-56,0 L56,0 L80,40 Q90,70 60,70 L-60,70 Q-90,70 -80,40 Z" fill={color} />
      <path d="M-22,-120 L-22,-60 L-80,40 Q-90,70 -60,70 L60,70 Q90,70 80,40 L22,-60 L22,-120" fill="none" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M-32,-122 L32,-122" stroke={C.line} strokeWidth={LW} strokeLinecap="round" />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={-20 + i * 20} cy={20 - ((bubble * 60 + i * 25) % 80)} r={7} fill={C.white} opacity={0.7} />
      ))}
    </g>
  );

export const Pill: React.FC<P & { color?: string }> = ({ x, y, s, r, p, color = C.red }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-60} y={-26} width={120} height={52} rx={26} fill={C.white} stroke={C.line} strokeWidth={6} />
      <path d="M0,-26 L-34,-26 Q-60,-26 -60,0 Q-60,26 -34,26 L0,26 Z" fill={color} stroke={C.line} strokeWidth={6} />
    </g>
  );

export const MedBox: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-90} y={-70} width={180} height={140} rx={12} fill={C.white} stroke={C.line} strokeWidth={LW} />
      <path d="M0,-40 L0,40 M-40,0 L40,0" stroke={C.red} strokeWidth={24} />
    </g>
  );

export const BabyBottle: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-14,-120 Q0,-150 14,-120 L20,-96 L-20,-96 Z" fill="#E7B48A" stroke={C.line} strokeWidth={5} />
      <rect x={-34} y={-98} width={68} height={22} rx={6} fill={C.sea} stroke={C.line} strokeWidth={5} />
      <rect x={-40} y={-76} width={80} height={150} rx={22} fill={C.white} stroke={C.line} strokeWidth={6} />
      <rect x={-34} y={-20} width={68} height={88} rx={16} fill="#FFF7E6" />
      <path d="M-40,-40 L-20,-40 M-40,0 L-20,0 M-40,40 L-20,40" stroke={C.line} strokeWidth={4} />
    </g>
  );

export const Crystal: React.FC<P & { buzz?: number }> = ({ x, y, s, r, p, buzz = 0 }) =>
  !ok(p) ? null : (
    <g {...wrap(x + Math.sin(buzz * 90) * 4, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M0,-110 L44,-60 L44,70 L0,110 L-44,70 L-44,-60 Z" fill="#CDEFFB" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M0,-110 L0,110 M-44,-60 L44,-60 M-44,70 L44,70" stroke="#86C9E3" strokeWidth={5} />
      {buzz > 0
        ? [-1, 1].map((d) => <path key={d} d={`M${d * 70},-40 q${d * 16},20 0,40 q${-d * 16},20 0,40`} stroke={C.line} strokeWidth={5} fill="none" />)
        : null}
    </g>
  );

export const Spring: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-70,0 Q-60,-50 -40,0 Q-30,50 -10,0 Q0,-50 20,0 Q30,50 50,0 Q60,-50 70,0" stroke={C.rockDark} strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M-70,0 Q-60,-50 -40,0 Q-30,50 -10,0 Q0,-50 20,0 Q30,50 50,0 Q60,-50 70,0" stroke={C.line} strokeWidth={4} fill="none" />
    </g>
  );

export const Building: React.FC<P & { label?: string; w?: number; h?: number; color?: string; columns?: boolean; chimney?: boolean; smoke?: number; closed?: number }> = ({
  x,
  y,
  s,
  r,
  p,
  label,
  w = 420,
  h = 300,
  color = "#E6D6B8",
  columns = false,
  chimney = false,
  smoke = 0,
  closed = 0,
}) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      {chimney ? (
        <>
          <rect x={w / 2 - 110} y={-h - 170} width={60} height={200} fill={C.brick} stroke={C.line} strokeWidth={LW} />
          {[0, 1, 2].map((i) => {
            const k = (smoke + i / 3) % 1;
            return <circle key={i} cx={w / 2 - 80 + k * 60} cy={-h - 190 - k * 220} r={30 + k * 40} fill="#9AA0A6" opacity={0.85 * (1 - k)} stroke={C.line} strokeWidth={4} />;
          })}
        </>
      ) : null}
      {columns ? <path d={`M${-w / 2 - 30},${-h} L0,${-h - 120} L${w / 2 + 30},${-h} Z`} fill={color} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" /> : null}
      <rect x={-w / 2} y={-h} width={w} height={h} fill={color} stroke={C.line} strokeWidth={LW} />
      {columns
        ? Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x={-w / 2 + 30 + i * ((w - 90) / 4)} y={-h + 30} width={30} height={h - 30} fill={C.white} stroke={C.line} strokeWidth={5} />
          ))
        : Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={-w / 2 + 40 + (i % 3) * ((w - 80) / 3)} y={-h + 50 + Math.floor(i / 3) * 100} width={60} height={60} fill={closed > 0 ? "#555" : "#9FD6EE"} stroke={C.line} strokeWidth={5} />
          ))}
      {!columns ? <rect x={-40} y={-110} width={80} height={110} fill={C.woodDark} stroke={C.line} strokeWidth={5} /> : null}
      {closed > 0 ? <rect x={-45} y={-110} width={90} height={110 * closed} fill="#7D7D7D" stroke={C.line} strokeWidth={5} /> : null}
      {label ? (
        <g>
          <rect x={-w / 2 + 20} y={-h - (columns ? 60 : 60)} width={w - 40} height={70} rx={10} fill={C.white} stroke={C.line} strokeWidth={5} />
          <text y={-h - 10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={label.length > 12 ? 38 : 50} fill={C.line}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );

export const Vault: React.FC<P & { open?: number }> = ({ x, y, s, r, p, open = 0 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-170} y={-340} width={340} height={340} rx={24} fill="#8E959C" stroke={C.line} strokeWidth={LW} />
      <rect x={-140} y={-310} width={280} height={280} rx={16} fill="#2B2B2B" stroke={C.line} strokeWidth={5} />
      <g transform={`translate(-140 0) scale(${1 - open * 0.85} 1) translate(140 0)`}>
        <rect x={-140} y={-310} width={280} height={280} rx={16} fill="#A7AEB4" stroke={C.line} strokeWidth={6} />
        <circle cx={0} cy={-170} r={64} fill="#C9CED3" stroke={C.line} strokeWidth={6} />
        {[0, 60, 120].map((a) => (
          <path key={a} transform={`translate(0 -170) rotate(${a + open * 200})`} d="M-70,0 L70,0" stroke={C.line} strokeWidth={10} strokeLinecap="round" />
        ))}
      </g>
    </g>
  );

export const Padlock: React.FC<P & { open?: number; color?: string }> = ({ x, y, s, r, p, open = 0, color = C.gold }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path transform={`translate(${open * 30} ${-open * 30})`} d="M-40,-20 L-40,-70 Q-40,-110 0,-110 Q40,-110 40,-70 L40,-20" stroke={C.line} strokeWidth={22} fill="none" />
      <path transform={`translate(${open * 30} ${-open * 30})`} d="M-40,-20 L-40,-70 Q-40,-110 0,-110 Q40,-110 40,-70 L40,-20" stroke="#A7AEB4" strokeWidth={10} fill="none" />
      <rect x={-64} y={-30} width={128} height={110} rx={16} fill={color} stroke={C.line} strokeWidth={LW} />
      <circle cx={0} cy={18} r={12} fill={C.line} />
      <path d="M0,24 L0,50" stroke={C.line} strokeWidth={10} />
    </g>
  );

export const Doc: React.FC<P & { title?: string; lines?: number; stamp?: string; color?: string }> = ({ x, y, s, r, p, title, lines = 4, stamp, color = C.white }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-90,-120 L60,-120 L90,-90 L90,120 L-90,120 Z" fill={color} stroke={C.line} strokeWidth={6} strokeLinejoin="round" />
      {title ? (
        <text y={-70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={title.length > 6 ? 30 : 40} fill={C.line}>
          {title}
        </text>
      ) : null}
      {Array.from({ length: lines }, (_, i) => (
        <path key={i} d={`M-60,${-30 + i * 30} L${50 - (i % 2) * 30},${-30 + i * 30}`} stroke="#9A9A9A" strokeWidth={8} strokeLinecap="round" />
      ))}
      {stamp ? (
        <g transform="rotate(-14)">
          <rect x={-80} y={40} width={160} height={56} rx={6} fill="none" stroke={C.red} strokeWidth={6} />
          <text y={82} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={34} fill={C.red}>
            {stamp}
          </text>
        </g>
      ) : null}
    </g>
  );

export const Envelope: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-70} y={-46} width={140} height={92} rx={6} fill={C.white} stroke={C.line} strokeWidth={5} />
      <path d="M-70,-46 L0,10 L70,-46" fill="none" stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
    </g>
  );

export const Briefcase: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-30,-60 L-30,-80 L30,-80 L30,-60" stroke={C.line} strokeWidth={10} fill="none" />
      <rect x={-90} y={-60} width={180} height={120} rx={14} fill="#5B3A22" stroke={C.line} strokeWidth={LW} />
      <rect x={-14} y={-14} width={28} height={22} fill={C.gold} stroke={C.line} strokeWidth={4} />
    </g>
  );

export const Pike: React.FC<{ x: number; y: number; len?: number; r?: number }> = ({ x, y, len = 420, r = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <path d={`M0,0 L0,${-len}`} stroke={C.line} strokeWidth={14} strokeLinecap="round" />
    <path d={`M0,0 L0,${-len}`} stroke={C.wood} strokeWidth={7} strokeLinecap="round" />
    <path d={`M-16,${-len} L0,${-len - 60} L16,${-len} Z`} fill="#CBD2D8" stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

export const Halberd: React.FC<{ x: number; y: number; len?: number }> = ({ x, y, len = 460 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M0,0 L0,${-len}`} stroke={C.line} strokeWidth={14} strokeLinecap="round" />
    <path d={`M0,0 L0,${-len}`} stroke={C.wood} strokeWidth={7} />
    <path d={`M0,${-len + 20} Q60,${-len + 40} 60,${-len + 90} Q30,${-len + 80} 0,${-len + 80} Z`} fill="#CBD2D8" stroke={C.line} strokeWidth={5} />
    <path d={`M-12,${-len} L0,${-len - 50} L12,${-len} Z`} fill="#CBD2D8" stroke={C.line} strokeWidth={5} />
  </g>
);

export const SwissFlag: React.FC<P & { pole?: boolean; wave?: number }> = ({ x, y, s, r, p, pole = true, wave = 0 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      {pole ? <path d="M0,0 L0,-380" stroke={C.line} strokeWidth={10} /> : null}
      <g transform={`translate(0 ${pole ? -375 : 0}) skewY(${Math.sin(wave * 5) * 3})`}>
        <rect x={0} y={0} width={150} height={150} fill={C.red} stroke={C.line} strokeWidth={LW} />
        <path d="M75,35 L75,115 M35,75 L115,75" stroke={C.white} strokeWidth={26} />
      </g>
    </g>
  );

export const House: React.FC<P & { color?: string }> = ({ x, y, s, r, p, color = "#E9D2A6" }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-110} y={-150} width={220} height={150} fill={color} stroke={C.line} strokeWidth={LW} />
      <path d="M-140,-140 L0,-260 L140,-140 Z" fill={C.wood} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <rect x={-30} y={-90} width={60} height={90} fill={C.woodDark} stroke={C.line} strokeWidth={5} />
      <rect x={50} y={-120} width={44} height={44} fill="#9FD6EE" stroke={C.line} strokeWidth={5} />
    </g>
  );

export const Crate: React.FC<P & { label?: string; empty?: boolean }> = ({ x, y, s, r, p, label }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-110} y={-160} width={220} height={160} fill="#C9935B" stroke={C.line} strokeWidth={LW} />
      <path d="M-110,-160 L110,0 M110,-160 L-110,0" stroke={C.woodDark} strokeWidth={8} opacity={0.5} />
      {label ? (
        <>
          <rect x={-90} y={-110} width={180} height={60} rx={8} fill={C.paper} stroke={C.line} strokeWidth={5} />
          <text y={-66} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={label.length > 8 ? 30 : 40} fill={C.line}>
            {label}
          </text>
        </>
      ) : null}
    </g>
  );

export const Bulb: React.FC<P & { glow?: number }> = ({ x, y, s, r, p, glow = 1 }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      {glow > 0
        ? Array.from({ length: 8 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 45})`} d={`M0,-120 L0,${-150 - glow * 20}`} stroke={C.gold} strokeWidth={10} strokeLinecap="round" />
          ))
        : null}
      <path d="M-30,40 Q-70,0 -70,-40 Q-70,-100 0,-100 Q70,-100 70,-40 Q70,0 30,40 Z" fill={glow > 0 ? "#FFE680" : C.white} stroke={C.line} strokeWidth={LW} />
      <rect x={-30} y={40} width={60} height={40} rx={8} fill="#A7AEB4" stroke={C.line} strokeWidth={5} />
    </g>
  );

export const Derrick: React.FC<P> = ({ x, y, s, r, p }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <path d="M-90,0 L0,-360 L90,0 M-66,-90 L66,-90 M-44,-180 L44,-180 M-22,-270 L22,-270 M-66,-90 L44,-180 M66,-90 L-44,-180" stroke={C.line} strokeWidth={10} fill="none" strokeLinejoin="round" />
      <rect x={-20} y={-380} width={40} height={30} fill={C.red} stroke={C.line} strokeWidth={5} />
    </g>
  );

export const Calendar: React.FC<P & { top?: string; big: string; color?: string }> = ({ x, y, s, r, p, top = "", big, color = C.red }) =>
  !ok(p) ? null : (
    <g {...wrap(x, y, (s ?? 1) * (p ?? 1), r)}>
      <rect x={-130} y={-140} width={260} height={280} rx={20} fill={C.white} stroke={C.line} strokeWidth={LW} />
      <path d="M-130,-60 L-130,-120 Q-130,-140 -110,-140 L110,-140 Q130,-140 130,-120 L130,-60 Z" fill={color} stroke={C.line} strokeWidth={LW} />
      <text y={-82} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.white}>
        {top}
      </text>
      <text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={big.length > 4 ? 64 : 92} fill={C.line}>
        {big}
      </text>
    </g>
  );

export const Pie: React.FC<{ x: number; y: number; r: number; frac: number; color?: string; rest?: string }> = ({ x, y, r, frac, color = C.red, rest = C.white }) => {
  const a = Math.min(0.9999, Math.max(0, frac)) * Math.PI * 2;
  const ex = x + r * Math.sin(a);
  const ey = y - r * Math.cos(a);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={rest} stroke={C.line} strokeWidth={LW} />
      {frac > 0 ? <path d={`M${x},${y} L${x},${y - r} A${r},${r} 0 ${a > Math.PI ? 1 : 0} 1 ${ex},${ey} Z`} fill={color} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" /> : null}
    </g>
  );
};

export const Sparkle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  s <= 0 ? null : (
    <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4 Z" fill={C.gold} stroke={C.line} strokeWidth={2.5} />
  );

export const Boom: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) =>
  p <= 0 || p >= 1 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * (0.4 + p)})`} opacity={1 - p * 0.8}>
      <path d="M0,-90 L22,-34 L80,-50 L40,0 L86,40 L26,34 L10,90 L-16,38 L-74,60 L-40,8 L-90,-30 L-30,-30 Z" fill={C.orange} stroke={C.line} strokeWidth={6} strokeLinejoin="round" />
      <circle r={30} fill={C.gold} />
    </g>
  );

// ---------- maps ----------
export { SWISS_PATH, ALPS_PATH, MAP_W, MAP_H } from "../StyleTests/shared";

/** Stylised Europe-ish map with Switzerland in the middle and seas at the corners. */
export const EUROPE_LAND =
  "M620,0 L1920,0 L1920,1080 L1180,1080 C1100,1000 980,935 760,900 C500,860 300,700 0,760 L0,360 C90,300 200,320 300,240 C420,140 560,90 620,0 Z";

export const EuropeMap: React.FC<{ swiss?: string; labels?: number; children?: React.ReactNode }> = ({ swiss = C.land, labels = 1, children }) => {
  const k = 0.42;
  const sx = 960 - (860 * k) / 2;
  const sy = 470 - (540 * k) / 2;
  return (
    <g>
      <rect width={1920} height={1080} fill={C.ocean3} />
      <path d={EUROPE_LAND} fill="none" stroke={C.ocean2} strokeWidth={330} />
      <path d={EUROPE_LAND} fill="none" stroke={C.ocean1} strokeWidth={150} />
      <path d={EUROPE_LAND} fill={C.landLight} stroke={C.line} strokeWidth={5} />
      {/* rough neighbour borders */}
      <path d="M760,900 C780,760 820,640 800,560 M1300,1080 C1180,800 1120,700 1110,600 M960,0 C980,200 1000,300 1010,380 M1500,0 C1480,250 1300,420 1180,470" stroke={C.line} strokeWidth={4} strokeDasharray="14 10" fill="none" opacity={0.5} />
      <g transform={`translate(${sx} ${sy}) scale(${k})`}>
        <path d={SWISS_PATH_LOCAL} fill={swiss} stroke={C.line} strokeWidth={12} />
      </g>
      {labels > 0 ? (
        <g opacity={labels} fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.white} textAnchor="middle">
          <text x={560} y={520}>FRANCE</text>
          <text x={1250} y={250}>GERMANY</text>
          <text x={1180} y={830}>ITALY</text>
          <text x={1600} y={520}>AUSTRIA</text>
        </g>
      ) : null}
      {children}
    </g>
  );
};
/** Centre of Switzerland on EuropeMap. */
export const CH = { x: 960, y: 470 };
