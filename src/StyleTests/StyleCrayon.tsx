import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/GochiHand";
import {
  ALPS_PATH,
  B,
  MAP_H,
  MAP_W,
  SCENES,
  SWISS_PATH,
  SoundLayer,
  ramp,
  springy,
  useT,
  type Sfx,
} from "./shared";

const { fontFamily } = loadFont("normal", { weights: ["400"], subsets: ["latin"] });

// Crayon palette on sketchbook paper
const C = {
  paper: "#F6EFDD",
  graphite: "#2E2A26",
  red: "#D7402B",
  blue: "#3B7CC4",
  sky: "#9CC8EA",
  yellow: "#F3B531",
  green: "#6AA84F",
  brown: "#8A5A35",
  grey: "#8C8C8C",
  snow: "#FFFFFF",
};

const STEP = 10; // animate "on threes" for a hand-made feel

// ---------- building blocks ----------
const Filters: React.FC = () => {
  const frame = useCurrentFrame();
  const seed = Math.floor(frame / 3) % 5; // line boil
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves={2} seed={seed} result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={7} xChannelSelector="R" yChannelSelector="G" result="wobbly" />
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves={1} seed={7} result="grain" />
          <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.6 0 0 0 1.9" result="grainA" />
          <feComposite in="wobbly" in2="grainA" operator="in" />
        </filter>
        <filter id="paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={3} seed={2} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.38  0 0 0 0 0.25  0 0 0 0.09 0" />
        </filter>
        <pattern id="hatchRed" width={16} height={16} patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <line x1={4} y1={0} x2={4} y2={16} stroke={C.red} strokeWidth={7} />
        </pattern>
        <pattern id="hatchSky" width={22} height={22} patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">
          <line x1={4} y1={0} x2={4} y2={22} stroke={C.sky} strokeWidth={9} />
        </pattern>
      </defs>
    </svg>
  );
};

const Paper: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.paper }}>
    <svg width="100%" height="100%">
      <rect width="100%" height="100%" filter="url(#paper)" />
    </svg>
  </AbsoluteFill>
);

/** A crayon stroke that draws itself on (p = 0..1). */
const Draw: React.FC<{
  d: string;
  p: number;
  color: string;
  w?: number;
  fill?: string;
  fillOpacity?: number;
}> = ({ d, p, color, w = 9, fill = "none", fillOpacity = 1 }) =>
  p <= 0 ? null : (
    <>
      {fill !== "none" ? <path d={d} fill={fill} fillOpacity={fillOpacity * p} /> : null}
      <path
        d={d}
        pathLength={1}
        strokeDasharray={1}
        strokeDashoffset={1 - p}
        stroke={color}
        strokeWidth={w}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  );

const Canvas: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ filter: "url(#crayon)" }}>
      {children}
    </svg>
  </AbsoluteFill>
);

const Hand: React.FC<{
  x: number;
  y: number;
  size: number;
  color?: string;
  p: number;
  rotate?: number;
  children: React.ReactNode;
  anchor?: "start" | "middle" | "end";
}> = ({ x, y, size, color = C.graphite, p, rotate = -3, children, anchor = "middle" }) =>
  p <= 0 ? null : (
    <text
      x={x}
      y={y}
      fontFamily={fontFamily}
      fontSize={size}
      fill={color}
      textAnchor={anchor}
      opacity={Math.min(1, p * 1.5)}
      style={{
        transformBox: "fill-box",
        transformOrigin: "center",
        rotate: `${rotate}deg`,
        scale: `${0.6 + 0.4 * p}`,
      }}
    >
      {children}
    </text>
  );

const Stick: React.FC<{ x: number; y: number; s?: number; p: number; crouch?: boolean; arms?: number }> = ({
  x,
  y,
  s = 1,
  p,
  crouch = false,
  arms = 0,
}) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, p * 2)}>
      <circle cx={0} cy={-150} r={30} fill={C.paper} stroke={C.graphite} strokeWidth={8} />
      <circle cx={-10} cy={-154} r={4} fill={C.graphite} />
      <circle cx={10} cy={-154} r={4} fill={C.graphite} />
      <path d={crouch ? "M0,-120 L10,-50" : "M0,-120 L0,-40"} stroke={C.graphite} strokeWidth={8} strokeLinecap="round" />
      <path
        d={crouch ? "M10,-50 L50,-30 L40,0 M10,-50 L-30,-25 L-20,0" : "M0,-40 L-25,0 M0,-40 L25,0"}
        stroke={C.graphite}
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d={`M3,-100 L${55 + arms},${-80 + arms * 0.3} M3,-100 L${-40 - arms},${-70 - arms}`}
        stroke={C.graphite}
        strokeWidth={8}
        strokeLinecap="round"
      />
    </g>
  );

// ---------- scenes ----------
const SceneOil: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  return (
    <Canvas>
      <g transform="translate(150 260)">
        <Draw d={SWISS_PATH} p={ramp(t, 0.0, 0.8)} color={C.red} w={10} fill="#F4C7B8" fillOpacity={0.55} />
        <g transform={`translate(${MAP_W * 0.43} ${MAP_H * 0.47})`} opacity={ramp(t, 0.55, 0.7)}>
          <rect x={-45} y={-45} width={90} height={90} rx={8} fill={C.red} />
          <path d="M0,-28 L0,28 M-28,0 L28,0" stroke={C.snow} strokeWidth={17} />
        </g>
      </g>
      <Hand x={560} y={210} size={92} p={ramp(t, 0.05, 0.4, springy)}>Switzerland</Hand>
      {/* oil barrel */}
      <g transform="translate(1340 330)">
        <Draw d="M0,40 Q0,0 150,0 Q300,0 300,40 L300,360 Q300,400 150,400 Q0,400 0,360 Z" p={ramp(t, 0.5, 0.95)} color={C.graphite} w={10} fill="#3A3633" />
        <Draw d="M0,130 Q150,165 300,130 M0,270 Q150,305 300,270" p={ramp(t, 0.8, 1.05)} color={C.grey} w={8} />
        <rect x={20} y={150} width={260} height={110} fill={C.yellow} opacity={ramp(t, 0.85, 1.0)} />
        <Hand x={150} y={235} size={100} color={C.graphite} rotate={0} p={ramp(t, 0.85, 1.05)}>OIL</Hand>
        {/* big crayon X */}
        <Draw d="M-60,-40 L360,440" p={ramp(t, B.oil, B.oil + 0.18)} color={C.red} w={26} />
        <Draw d="M360,-40 L-60,440" p={ramp(t, B.oil + 0.15, B.oil + 0.33)} color={C.red} w={26} />
      </g>
    </Canvas>
  );
};

const SceneSea: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  const drain = ramp(t, B.sea, B.sea + 0.35);
  const land = ramp(t, B.sea + 0.2, B.sea + 0.45);
  const bob = Math.sin(t * 9) * 10 * (1 - drain);
  const waves = [0, 1, 2].map(
    (i) => `M60,${760 + i * 80} q60,-40 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0`,
  );
  return (
    <Canvas>
      <Draw d="M40,900 L1880,900" p={ramp(t, B.sea, B.sea + 0.3)} color={C.brown} w={12} />
      <g style={{ transformOrigin: "960px 900px", scale: `1 ${1 - drain}` }} opacity={1 - drain * 0.8}>
        {waves.map((d, i) => (
          <Draw key={i} d={d} p={ramp(t, 1.98 + i * 0.08, 2.4 + i * 0.08)} color={C.blue} w={12} />
        ))}
      </g>
      {/* boat */}
      <g
        transform={`translate(860 ${700 + bob + land * 120}) rotate(${land * 14})`}
        opacity={ramp(t, 2.05, 2.25)}
      >
        <Draw d="M-160,0 L160,0 L110,80 L-110,80 Z" p={1} color={C.graphite} w={9} fill={C.brown} />
        <Draw d="M0,0 L0,-230" p={1} color={C.graphite} w={9} />
        <Draw d="M8,-220 L150,-30 L8,-30 Z" p={1} color={C.graphite} w={8} fill={C.snow} />
        <rect x={-60} y={-215} width={50} height={36} fill={C.red} />
        <path d="M-35,-207 L-35,-187 M-45,-197 L-25,-197" stroke={C.snow} strokeWidth={7} />
      </g>
      <Hand x={1400} y={420} size={140} color={C.blue} p={ramp(t, B.sea, B.sea + 0.25, springy)}>no sea!</Hand>
      <Hand x={1400} y={520} size={60} p={ramp(t, B.sea + 0.35, B.sea + 0.6)}>(landlocked)</Hand>
    </Canvas>
  );
};

const SceneGold: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  const q = ramp(t, B.mines, B.mines + 0.3, springy);
  const cartX = 300 + 520 * ramp(t, B.gold, B.gold + 0.45);
  return (
    <Canvas>
      <Draw d="M0,820 Q400,520 800,560 Q1200,600 1500,480 Q1750,400 1920,460" p={ramp(t, 3.52, 3.9)} color={C.green} w={12} />
      {/* mine entrance */}
      <g transform="translate(1180 560)">
        <Draw d="M-170,260 L-170,40 Q0,-130 170,40 L170,260 Z" p={ramp(t, 3.55, 3.95)} color={C.graphite} w={10} fill="#2A2420" />
        <Draw d="M-200,40 L200,40 M-160,40 L-160,260 M160,40 L160,260" p={ramp(t, 3.75, 4.05)} color={C.brown} w={22} />
      </g>
      <Draw d="M200,830 L1100,830" p={ramp(t, 3.6, 3.95)} color={C.brown} w={8} />
      {/* cart */}
      <g transform={`translate(${cartX} 700)`} opacity={ramp(t, B.gold - 0.05, B.gold + 0.05)}>
        <Draw d="M-110,0 L110,0 L90,110 L-90,110 Z" p={1} color={C.graphite} w={9} fill={C.grey} />
        <circle cx={-55} cy={125} r={22} fill={C.graphite} />
        <circle cx={55} cy={125} r={22} fill={C.graphite} />
        <path d="M-70,0 Q-40,-50 0,-20 Q40,-60 75,0 Z" fill={C.yellow} stroke={C.graphite} strokeWidth={6} />
      </g>
      <Hand x={540} y={300} size={110} p={ramp(t, B.gold, B.gold + 0.3, springy)}>gold mines</Hand>
      <g style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${q}`, rotate: `${Math.sin(t * 12) * 6 * q}deg` }}>
        <text x={1180} y={420} fontFamily={fontFamily} fontSize={330} fill={C.yellow} stroke={C.graphite} strokeWidth={8} textAnchor="middle">
          ?
        </text>
      </g>
    </Canvas>
  );
};

const ScenePan: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  const flow = (t * 160) % 120;
  const shake = t > B.pan ? Math.sin(t * 28) * 7 : 0;
  const sparkle = ramp(t, B.flakes, B.flakes + 0.25, springy);
  const flakes: [number, number][] = [[-30, -8], [8, 6], [36, -4]];
  return (
    <Canvas>
      {/* mountains behind (drawn on "mountain") */}
      <Draw d="M0,520 L260,250 L420,420 L640,180 L880,460 L1100,230 L1340,470 L1560,260 L1920,520" p={ramp(t, B.mountainWord, B.mountainWord + 0.5)} color={C.grey} w={11} fill="#D9D3C7" fillOpacity={0.8} />
      <Draw d="M560,262 L640,180 L720,272 M1020,315 L1100,230 L1180,330" p={ramp(t, B.mountainWord + 0.3, B.mountainWord + 0.6)} color={C.snow} w={16} />
      {/* stream */}
      <path d="M0,700 Q480,640 960,720 T1920,700 L1920,860 Q1440,880 960,820 T0,860 Z" fill="url(#hatchSky)" opacity={ramp(t, 5.06, 5.4)} />
      <path
        d="M0,780 Q480,720 960,790 T1920,780"
        stroke={C.blue}
        strokeWidth={8}
        fill="none"
        strokeDasharray="60 60"
        strokeDashoffset={-flow}
        opacity={ramp(t, 5.06, 5.4)}
      />
      {/* a few people */}
      <Stick x={360} y={700} s={0.55} p={ramp(t, B.panStart, B.panStart + 0.15)} />
      <Stick x={1560} y={690} s={0.5} p={ramp(t, B.people - 0.1, B.people + 0.05)} />
      <g transform={`translate(900 ${950})`}>
        <Stick x={0} y={0} s={1.15} p={ramp(t, B.people, B.people + 0.15)} crouch arms={10} />
        <g transform={`translate(120 -95) rotate(${shake})`} opacity={ramp(t, B.people, B.people + 0.2)}>
          <ellipse cx={0} cy={0} rx={95} ry={32} fill="#5A4636" stroke={C.graphite} strokeWidth={8} />
          {flakes.map(([fx, fy], i) => (
            <g key={i} transform={`translate(${fx} ${fy}) scale(${sparkle})`}>
              <path d="M0,-12 L4,-4 L12,0 L4,4 L0,12 L-4,4 L-12,0 L-4,-4 Z" fill={C.yellow} />
            </g>
          ))}
        </g>
      </g>
      <Hand x={360} y={260} size={78} p={ramp(t, B.people, B.people + 0.25, springy)} rotate={-5}>a few people…</Hand>
      <Hand x={1400} y={400} size={90} color={C.brown} p={ramp(t, B.flakes, B.flakes + 0.3, springy)}>flakes!</Hand>
    </Canvas>
  );
};

const SceneAbout: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  const zoom = 0.7 + 0.3 * ramp(t, 8.4, 8.9);
  const flakes: [number, number][] = [[-50, -10], [20, 14], [70, -6]];
  return (
    <Canvas>
      <g transform={`translate(760 560) scale(${zoom})`}>
        <ellipse cx={0} cy={0} rx={420} ry={150} fill="#5A4636" stroke={C.graphite} strokeWidth={12} />
        <ellipse cx={0} cy={-8} rx={340} ry={110} fill="#6B5544" />
        {flakes.map(([fx, fy], i) => (
          <path key={i} transform={`translate(${fx} ${fy})`} d="M0,-9 L3,-3 L9,0 L3,3 L0,9 L-3,3 L-9,0 L-3,-3 Z" fill={C.yellow} />
        ))}
      </g>
      <Draw d="M1330,330 Q1080,330 900,520" p={ramp(t, 8.75, 9.05)} color={C.red} w={9} />
      <Draw d="M900,520 L915,470 M900,520 L950,505" p={ramp(t, 8.95, 9.1)} color={C.red} w={9} />
      <Hand x={1520} y={300} size={70} color={C.red} p={ramp(t, 8.8, 9.0)}>total haul</Hand>
      <Hand x={960} y={930} size={130} p={ramp(t, B.aboutStart, B.aboutStart + 0.3, springy)} rotate={-2}>
        That's about it.
      </Hand>
    </Canvas>
  );
};

const SceneMountains: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  const peaks = [
    { x: 260, h: 520, w: 520, at: 10.0, c: "#9A948A" },
    { x: 1640, h: 560, w: 560, at: 10.25, c: "#9A948A" },
    { x: 700, h: 700, w: 640, at: 10.5, c: "#7E786F" },
    { x: 1260, h: 760, w: 660, at: 10.75, c: "#7E786F" },
    { x: 960, h: 860, w: 700, at: B.mountains - 0.15, c: "#6C665E" },
  ];
  return (
    <Canvas>
      <circle cx={1650} cy={190} r={90} fill={C.yellow} opacity={ramp(t, 10.0, 10.3)} />
      {peaks.map((pk, i) => {
        const rise = ramp(t, pk.at, pk.at + 0.45, springy);
        const y = 1080 + (1 - rise) * pk.h;
        const top = y - pk.h;
        const capH = pk.h * 0.22;
        return (
          <g key={i}>
            <path d={`M${pk.x - pk.w / 2},${y} L${pk.x},${top} L${pk.x + pk.w / 2},${y} Z`} fill={pk.c} stroke={C.graphite} strokeWidth={10} strokeLinejoin="round" />
            <path
              d={`M${pk.x - (pk.w / 2) * 0.22},${top + capH} L${pk.x},${top} L${pk.x + (pk.w / 2) * 0.22},${top + capH} L${pk.x + 30},${top + capH - 25} L${pk.x - 15},${top + capH + 10} Z`}
              fill={C.snow}
              stroke={C.graphite}
              strokeWidth={6}
              strokeLinejoin="round"
            />
          </g>
        );
      })}
      <Hand x={420} y={200} size={120} p={ramp(t, B.mountains, B.mountains + 0.3, springy)} rotate={-6}>mountains!</Hand>
    </Canvas>
  );
};

const SceneAlps: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start, STEP);
  const fill = ramp(t, 12.25, 13.3);
  const pct = Math.round(60 * ramp(t, B.sixty, 13.3, (n) => n));
  const scale = 1.35;
  const ox = 960 - (MAP_W * scale) / 2 - 120;
  const oy = 540 - (MAP_H * scale) / 2 + 40;
  return (
    <Canvas>
      <defs>
        <clipPath id="swissClip">
          <path d={SWISS_PATH} />
        </clipPath>
        <clipPath id="wipeUp">
          <rect x={0} y={MAP_H * (1 - fill)} width={MAP_W} height={MAP_H} />
        </clipPath>
      </defs>
      <g transform={`translate(${ox} ${oy}) scale(${scale})`}>
        <path d={SWISS_PATH} fill="#F4C7B8" opacity={0.5} />
        <g clipPath="url(#swissClip)">
          <g clipPath="url(#wipeUp)">
            <path d={ALPS_PATH} fill="url(#hatchRed)" />
          </g>
        </g>
        <Draw d={SWISS_PATH} p={ramp(t, 12.1, 12.4)} color={C.graphite} w={8} />
        {/* little peaks doodled inside the Alps */}
        {[[300, 400], [430, 430], [560, 380], [690, 330]].map(([x, y], i) => (
          <path
            key={i}
            d={`M${x - 40},${y} L${x},${y - 55} L${x + 40},${y}`}
            stroke={C.graphite}
            strokeWidth={6}
            fill={C.snow}
            opacity={ramp(t, B.alps + i * 0.08, B.alps + 0.15 + i * 0.08)}
          />
        ))}
      </g>
      <Hand x={1630} y={500} size={230} color={C.red} p={ramp(t, B.sixty, B.sixty + 0.2, springy)} rotate={-4}>
        {`${pct}%`}
      </Hand>
      <Hand x={1630} y={640} size={84} p={ramp(t, B.alps, B.alps + 0.3, springy)}>= the Alps</Hand>
      <Draw d="M1500,690 Q1320,800 1120,760" p={ramp(t, B.alps + 0.1, B.alps + 0.4)} color={C.graphite} w={8} />
    </Canvas>
  );
};

const SCENE_COMPONENTS = [SceneOil, SceneSea, SceneGold, ScenePan, SceneAbout, SceneMountains, SceneAlps];

const SFX: Sfx[] = [
  { name: "Crayon outline", at: 0.05, src: "scribble.wav", volume: 0.3 },
  { name: "Flag pop", at: 0.58, src: "pop.wav", volume: 0.5 },
  { name: "Barrel sketch", at: 0.52, src: "scribble.wav", volume: 0.3 },
  { name: "Cross out oil", at: B.oil, src: "scribble.wav", volume: 0.75 },
  { name: "Cross out oil 2", at: B.oil + 0.16, src: "scribble.wav", volume: 0.6 },
  { name: "Page turn", at: 1.96, src: "https://remotion.media/page-turn.wav", volume: 0.35 },
  { name: "Waves", at: 2.0, src: "water.wav", volume: 0.3 },
  { name: "Sea drains", at: B.sea, src: "swoosh.wav", volume: 0.6 },
  { name: "Boat lands", at: B.sea + 0.42, src: "thud.wav", volume: 0.6 },
  { name: "Page turn 2", at: 3.48, src: "https://remotion.media/page-turn.wav", volume: 0.35 },
  { name: "Cart rolls", at: B.gold, src: "rumble.wav", volume: 0.35 },
  { name: "Question pop", at: B.mines, src: "pop.wav", volume: 0.7 },
  { name: "Page turn 3", at: 5.04, src: "https://remotion.media/page-turn.wav", volume: 0.35 },
  { name: "Stream", at: 5.1, src: "water.wav", volume: 0.35 },
  { name: "Person pop 1", at: B.panStart, src: "pop.wav", volume: 0.35 },
  { name: "Person pop 2", at: B.people - 0.1, src: "pop.wav", volume: 0.35 },
  { name: "Person pop 3", at: B.people, src: "pop.wav", volume: 0.35 },
  { name: "Flakes sparkle", at: B.flakes, src: "sparkle.wav", volume: 0.55 },
  { name: "Mountain sketch", at: B.mountainWord, src: "scribble.wav", volume: 0.3 },
  { name: "Zoom whoosh", at: 8.38, src: "https://remotion.media/whoosh.wav", volume: 0.35 },
  { name: "Tiny clink", at: 8.6, src: "coin.wav", volume: 0.3 },
  { name: "Arrow scribble", at: 8.75, src: "scribble.wav", volume: 0.3 },
  { name: "Page turn 4", at: 9.93, src: "https://remotion.media/page-turn.wav", volume: 0.35 },
  { name: "Mountains rise", at: 10.0, src: "rumble.wav", volume: 0.6 },
  { name: "Mountains rise 2", at: 10.6, src: "rumble.wav", volume: 0.5 },
  { name: "Mountains pop", at: B.mountains, src: "pop.wav", volume: 0.5 },
  { name: "Page turn 5", at: 12.08, src: "https://remotion.media/page-turn.wav", volume: 0.35 },
  { name: "Hatching", at: 12.25, src: "scribble.wav", volume: 0.45 },
  { name: "Hatching 2", at: 12.75, src: "scribble.wav", volume: 0.4 },
  { name: "Sixty pop", at: B.sixty, src: "pop.wav", volume: 0.5 },
  { name: "Alps ding", at: B.alps, src: "https://remotion.media/ding.wav", volume: 0.4 },
];

export const StyleCrayon: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <Filters />
      <Paper />
      {SCENES.map((s, i) => {
        const Comp = SCENE_COMPONENTS[i];
        return (
          <Sequence key={s.name} name={s.name} from={Math.round(s.from * fps)} durationInFrames={Math.round((s.to - s.from) * fps)}>
            <Comp start={s.from} />
          </Sequence>
        );
      })}
      <SoundLayer items={SFX} />
    </AbsoluteFill>
  );
};
