import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/PatrickHand";
import { ALPS_PATH, B, MAP_H, MAP_W, SWISS_PATH, SoundLayer, ramp, springy, useT, type Sfx } from "./shared";

const { fontFamily } = loadFont("normal", { weights: ["400"], subsets: ["latin"] });

// Muted, earthy flat cartoon with front-facing characters (Style E test).
const C = {
  line: "#2A2420",
  sky: "#BFD8D6",
  cloud: "#E3EEEC",
  hillFar: "#9DB3AA",
  hill: "#8FA88A",
  grass: "#9DB07A",
  grassDark: "#7F9561",
  dirt: "#C9AE84",
  water: "#6FA9C4",
  waterLine: "#D7EBF2",
  wood: "#8A5A3B",
  woodDark: "#6A4229",
  wall: "#8D8A6E",
  wallDark: "#76735A",
  board: "#2B2B28",
  cell: "#3A3A36",
  flapText: "#F3D27A",
  plaque: "#E3B24A",
  gold: "#F2C64B",
  rock: "#9AA3A6",
  rockDark: "#7D878B",
  snow: "#F4F6F4",
  red: "#C8473A",
  skin1: "#E8C39A",
  skin2: "#C99A6E",
  hair: "#2E2622",
  mapBg: "#B7C79B",
  mapLand: "#8FAE73",
  alps: "#A7B0B4",
};
const LW = 6;

// ---------- look: subtle hand-drawn wobble on every outline (static, not boiling) ----------
const Defs: React.FC = () => (
  <svg width={0} height={0} style={{ position: "absolute" }}>
    <defs>
      <filter id="toonRough" x="-5%" y="-5%" width="110%" height="110%">
        <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={4} result="n" />
        <feDisplacementMap in="SourceGraphic" in2="n" scale={3} xChannelSelector="R" yChannelSelector="G" />
      </filter>
      <filter id="soft">
        <feGaussianBlur stdDeviation="14" />
      </filter>
    </defs>
  </svg>
);

const Stage: React.FC<{ t: number; from: number; to: number; zoom?: [number, number]; origin?: string; children: React.ReactNode }> = ({
  t, from, to, zoom = [1, 1.04], origin = "960px 540px", children,
}) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ filter: "url(#toonRough)" }}>
      <g style={{ transformOrigin: origin, scale: `${zoom[0] + (zoom[1] - zoom[0]) * ramp(t, from, to, (n) => n)}` }}>{children}</g>
    </svg>
  </AbsoluteFill>
);

// ---------- front-facing character ----------
type Mood = "neutral" | "worried" | "shock" | "angry" | "smile";
type Hair = "short" | "bun" | "swoop" | "bald";
const Person: React.FC<{
  id: string;
  x: number;
  y: number;
  s?: number;
  t: number;
  mood?: Mood;
  hair?: Hair;
  hairColor?: string;
  skin?: [string, string];
  shirt?: [string, string];
  mustache?: boolean;
  glasses?: boolean;
  look?: [number, number];
  leftArm?: string;
  rightArm?: string;
  shadow?: boolean;
  children?: React.ReactNode;
}> = ({
  id, x, y, s = 1, t, mood = "neutral", hair = "short", hairColor = C.hair, skin = [C.skin1, C.skin2], shirt = ["#6E8FA6", "#557489"],
  mustache = false, glasses = false, look = [0, 0], leftArm, rightArm, shadow = true, children,
}) => {
  const blink = (t + x * 0.0013) % 2.9 > 2.78;
  const bob = Math.sin(t * 2.6 + x * 0.01) * 3;
  const eyeRy = blink ? 2 : mood === "shock" ? 18 : 14;
  const brow = {
    neutral: ["M-58,-482 Q-38,-490 -18,-484", "M18,-484 Q38,-490 58,-482"],
    smile: ["M-58,-486 Q-38,-498 -18,-488", "M18,-488 Q38,-498 58,-486"],
    worried: ["M-60,-474 Q-40,-480 -20,-494", "M20,-494 Q40,-480 60,-474"],
    shock: ["M-58,-500 Q-38,-514 -18,-504", "M18,-504 Q38,-514 58,-500"],
    angry: ["M-60,-496 Q-40,-488 -18,-474", "M18,-474 Q40,-488 60,-496"],
  }[mood];
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-h`}>
          <circle cx={0} cy={-440} r={105} />
        </clipPath>
        <clipPath id={`${id}-b`}>
          <path d="M-80,-120 Q-96,-260 -62,-330 Q0,-352 62,-330 Q96,-260 80,-120 Z" />
        </clipPath>
      </defs>
      {shadow ? <ellipse cx={0} cy={4} rx={110} ry={20} fill={C.line} opacity={0.18} /> : null}
      {/* legs */}
      <path d="M-32,-125 L-36,-8 L-62,-4 M32,-125 L36,-8 L62,-4" stroke={C.line} strokeWidth={LW + 2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* arms behind body */}
      <path d={leftArm ?? "M-74,-300 Q-100,-240 -92,-170"} stroke={C.line} strokeWidth={LW + 1} fill="none" strokeLinecap="round" />
      {/* body */}
      <path d="M-80,-120 Q-96,-260 -62,-330 Q0,-352 62,-330 Q96,-260 80,-120 Z" fill={shirt[1]} />
      <g clipPath={`url(#${id}-b)`}>
        <ellipse cx={-34} cy={-250} rx={92} ry={150} fill={shirt[0]} />
      </g>
      <path d="M-80,-120 Q-96,-260 -62,-330 Q0,-352 62,-330 Q96,-260 80,-120 Z" fill="none" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M0,-336 L0,-128" stroke={C.line} strokeWidth={3} opacity={0.7} />
      {[-290, -240, -190].map((cy) => <circle key={cy} cx={0} cy={cy} r={6} fill={C.line} />)}
      <path d="M-34,-342 L-4,-336 L-18,-306 Z M34,-342 L4,-336 L18,-306 Z" fill="#F1ECE0" stroke={C.line} strokeWidth={4} strokeLinejoin="round" />
      {/* head */}
      <circle cx={0} cy={-440} r={105} fill={skin[1]} />
      <g clipPath={`url(#${id}-h)`}>
        <circle cx={-26} cy={-458} r={104} fill={skin[0]} />
      </g>
      <circle cx={0} cy={-440} r={105} fill="none" stroke={C.line} strokeWidth={LW} />
      {/* hair */}
      {hair === "short" ? <path d="M-104,-452 Q-108,-560 0,-552 Q104,-560 104,-452 Q90,-500 52,-506 Q30,-486 0,-500 Q-36,-484 -60,-504 Q-92,-500 -104,-452 Z" fill={hairColor} stroke={C.line} strokeWidth={LW - 1} strokeLinejoin="round" /> : null}
      {hair === "swoop" ? <path d="M-104,-446 Q-110,-566 10,-552 Q100,-548 106,-460 Q60,-520 -20,-500 Q-70,-488 -104,-446 Z" fill={hairColor} stroke={C.line} strokeWidth={LW - 1} strokeLinejoin="round" /> : null}
      {hair === "bun" ? (
        <g>
          <circle cx={-74} cy={-540} r={40} fill={hairColor} stroke={C.line} strokeWidth={LW - 1} />
          <path d="M-104,-450 Q-110,-552 0,-548 Q104,-548 104,-452 Q70,-508 -6,-512 Q-80,-506 -104,-450 Z" fill={hairColor} stroke={C.line} strokeWidth={LW - 1} strokeLinejoin="round" />
        </g>
      ) : null}
      {/* face */}
      <ellipse cx={-62} cy={-408} rx={20} ry={11} fill={C.red} opacity={0.22} />
      <ellipse cx={62} cy={-408} rx={20} ry={11} fill={C.red} opacity={0.22} />
      <ellipse cx={-36 + look[0]} cy={-446 + look[1]} rx={10} ry={eyeRy} fill={C.line} />
      <ellipse cx={36 + look[0]} cy={-446 + look[1]} rx={10} ry={eyeRy} fill={C.line} />
      {glasses ? (
        <g fill="none" stroke={C.line} strokeWidth={5}>
          <rect x={-70} y={-474} width={64} height={52} rx={18} fill="#FFFFFF" fillOpacity={0.25} />
          <rect x={6} y={-474} width={64} height={52} rx={18} fill="#FFFFFF" fillOpacity={0.25} />
          <path d="M-6,-452 L6,-452" />
        </g>
      ) : null}
      {brow.map((d, i) => <path key={i} d={d} stroke={C.line} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      {mustache ? <path d="M-52,-388 Q-30,-420 0,-400 Q30,-420 52,-388 Q40,-372 0,-384 Q-40,-372 -52,-388 Z" fill={hairColor} stroke={C.line} strokeWidth={4} /> : null}
      {mood === "shock" ? <ellipse cx={0} cy={-370} rx={16} ry={22} fill="#6B2420" stroke={C.line} strokeWidth={5} /> : null}
      {mood === "smile" ? <path d="M-26,-376 Q0,-352 26,-376" stroke={C.line} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
      {mood === "neutral" ? <path d="M-18,-372 L18,-372" stroke={C.line} strokeWidth={6} strokeLinecap="round" /> : null}
      {mood === "worried" ? <path d="M-24,-368 Q-12,-380 0,-370 Q12,-360 24,-372" stroke={C.line} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
      {mood === "angry" ? <path d="M-26,-364 Q0,-384 26,-364" stroke={C.line} strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
      {children}
      <path d={rightArm ?? "M74,-300 Q100,-240 92,-170"} stroke={C.line} strokeWidth={LW + 1} fill="none" strokeLinecap="round" />
    </g>
  );
};

// ---------- split-flap board ----------
const GLYPHS = "ABCDEFGHIJKLMNOPRSTUVWXYZ0123456789?%$";
const pseudo = (n: number) => {
  const v = Math.sin(n * 91.7 + 13.1) * 43758.5;
  return v - Math.floor(v);
};
const FlapCell: React.FC<{ x: number; y: number; w: number; h: number; ch: string; t: number; at: number; idx: number }> = ({ x, y, w, h, ch, t, at, idx }) => {
  const flipping = ch !== " " && t >= at && t < at + 0.32;
  const shown = t < at ? "" : flipping ? GLYPHS[Math.floor(pseudo(Math.floor(t * 22) + idx * 7) * GLYPHS.length)] : ch;
  const flapPhase = flipping ? (t * 22) % 1 : 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={0} y={0} width={w} height={h} rx={10} fill={C.cell} stroke="#1E1E1B" strokeWidth={4} />
      <text x={w / 2} y={h * 0.72} textAnchor="middle" fontFamily={fontFamily} fontSize={h * 0.7} fill={C.flapText}>
        {shown}
      </text>
      {flipping ? <rect x={2} y={2} width={w - 4} height={(h / 2 - 2) * (1 - flapPhase)} fill={C.cell} opacity={0.95} /> : null}
      <path d={`M0,${h / 2} L${w},${h / 2}`} stroke="#1E1E1B" strokeWidth={4} />
      <circle cx={6} cy={h / 2} r={4} fill="#8A8A80" />
      <circle cx={w - 6} cy={h / 2} r={4} fill="#8A8A80" />
    </g>
  );
};
const FlapRow: React.FC<{ x: number; y: number; label: string; target: string; cells: number; t: number; at: number }> = ({ x, y, label, target, cells, t, at }) => (
  <g>
    <text x={x} y={y + 78} fontFamily={fontFamily} fontSize={64} fill="#EDE6D4">
      {label}
    </text>
    {Array.from({ length: cells }, (_, i) => (
      <FlapCell key={i} x={x + 330 + i * 118} y={y} w={106} h={112} ch={target[i] ?? " "} t={t} at={at + i * 0.05} idx={i + label.length * 13} />
    ))}
  </g>
);

const Plaque: React.FC<{ x: number; y: number; text: string; p: number; w?: number; size?: number; r?: number }> = ({ x, y, text, p, w = 320, size = 64, r = -2 }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${r})`} style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${p}` }}>
      <rect x={-w / 2} y={-50} width={w} height={100} rx={6} fill={C.plaque} stroke={C.line} strokeWidth={LW} />
      <text y={size * 0.34} textAnchor="middle" fontFamily={fontFamily} fontSize={size} fill={C.line}>
        {text}
      </text>
    </g>
  );

const Cloud: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M-180,30 Q-190,-20 -130,-26 Q-120,-80 -50,-70 Q-10,-120 50,-80 Q120,-96 130,-30 Q190,-24 180,30 Z"
    fill={C.cloud}
    stroke={C.line}
    strokeWidth={LW - 1}
  />
);

const Peak: React.FC<{ x: number; base: number; w: number; h: number; fill: string }> = ({ x, base, w, h, fill }) => {
  const top = base - h;
  return (
    <g>
      <path d={`M${x - w / 2},${base} L${x},${top} L${x + w / 2},${base} Z`} fill={fill} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d={`M${x},${top} L${x + w * 0.14},${base}`} stroke={C.line} strokeWidth={3} opacity={0.2} />
      <path d={`M${x - w * 0.12},${top + h * 0.24} L${x},${top} L${x + w * 0.12},${top + h * 0.24} L${x + w * 0.04},${top + h * 0.2} L${x - w * 0.03},${top + h * 0.27} Z`} fill={C.snow} stroke={C.line} strokeWidth={LW - 2} strokeLinejoin="round" />
    </g>
  );
};

const Sparkle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  s <= 0 ? null : <path transform={`translate(${x} ${y}) scale(${s})`} d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4 Z" fill={C.gold} stroke={C.line} strokeWidth={2.5} />;

const PanProp: React.FC<{ x: number; y: number; r?: number; s?: number; flakes: number }> = ({ x, y, r = 0, s = 1, flakes }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={30} fill="#5E5A54" stroke={C.line} strokeWidth={LW} />
    <ellipse cx={0} cy={-4} rx={84} ry={18} fill="#6E6A63" />
    {[-30, 6, 34].map((fx, i) => <Sparkle key={i} x={fx} y={-6} s={flakes * 0.45} />)}
  </g>
);

const Label: React.FC<{ x: number; y: number; size: number; p: number; color?: string; children: React.ReactNode }> = ({ x, y, size, p, color = C.line, children }) =>
  p <= 0 ? null : (
    <text x={x} y={y} textAnchor="middle" fontFamily={fontFamily} fontSize={size} fill={color} opacity={Math.min(1, p * 1.6)} style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${0.5 + 0.5 * p}`, rotate: "-3deg" }}>
      {children}
    </text>
  );

// ---------- scenes ----------
const SceneBoard: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={0} to={5.06} zoom={[1, 1.06]} origin="960px 360px">
      <rect width={1920} height={1080} fill={C.wall} />
      <path d="M200,0 L560,0 L760,1080 L-40,1080 Z M1360,0 L1720,0 L1960,1080 L1160,1080 Z" fill="#FFF6D8" opacity={0.09} />
      <rect y={700} width={1920} height={380} fill={C.wallDark} />
      <path d="M0,700 L1920,700" stroke={C.line} strokeWidth={LW} />
      {/* swiss flag banner */}
      <g transform="translate(140 120)">
        <rect x={0} y={0} width={120} height={120} fill={C.red} stroke={C.line} strokeWidth={LW} />
        <path d="M60,28 L60,92 M28,60 L92,60" stroke="#F4F1EA" strokeWidth={20} />
      </g>
      {/* board */}
      <rect x={420} y={70} width={1080} height={500} rx={14} fill={C.board} stroke={C.line} strokeWidth={LW + 2} />
      {[[436, 86], [1484, 86], [436, 554], [1484, 554]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={7} fill="#8A8A80" />)}
      <FlapRow x={470} y={110} label="OIL" target="NONE" cells={6} t={t} at={B.oil - 0.15} />
      <FlapRow x={470} y={260} label="SEA" target="NONE" cells={6} t={t} at={B.sea - 0.15} />
      <FlapRow x={470} y={410} label="GOLD" target="???" cells={6} t={t} at={B.mines - 0.15} />
      <Plaque x={960} y={50} text="SWITZERLAND HAS:" w={520} size={58} p={ramp(t, 0, 0.35, springy)} />
      {/* characters, cropped at the bottom like they're standing in front of the board */}
      <Person id="w" x={330} y={1250} s={1.25} t={t} hair="bun" glasses shirt={["#7E6A9A", "#665482"]} mood={t > B.oil ? (t > B.mines ? "worried" : "shock") : "neutral"} look={[6, -6]} />
      <Person id="m" x={1600} y={1250} s={1.25} t={t + 0.7} hair="bald" mustache shirt={["#C9BFA6", "#ACA289"]} mood={t > B.sea ? (t > B.mines ? "worried" : "shock") : "neutral"} look={[-6, -6]} />
    </Stage>
  );
};

const ScenePan: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const flow = (t * 140) % 260;
  const shake = t > B.pan ? Math.sin(t * 24) * 6 : 0;
  const flakes = ramp(t, B.flakes, B.flakes + 0.3, springy);
  return (
    <Stage t={t} from={5.06} to={8.4} zoom={[1.06, 1]}>
      <rect width={1920} height={1080} fill={C.sky} />
      <Cloud x={340} y={150} s={0.9} />
      <Cloud x={1500} y={110} s={0.8} />
      <Cloud x={960} y={230} s={0.5} />
      <g opacity={ramp(t, B.mountainWord - 0.1, B.mountainWord + 0.3)}>
        <Peak x={300} base={620} w={700} h={360} fill={C.hillFar} />
        <Peak x={980} base={620} w={760} h={420} fill={C.hill} />
        <Peak x={1650} base={620} w={700} h={380} fill={C.hillFar} />
      </g>
      <path d="M0,600 Q960,560 1920,600 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      {/* hut */}
      <g transform="translate(1560 700)">
        <rect x={-170} y={-200} width={340} height={200} fill="#9A7350" stroke={C.line} strokeWidth={LW} />
        <path d="M-200,-190 L-120,-290 L200,-290 L240,-190 Z" fill="#8E969A" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
        <rect x={-30} y={-120} width={70} height={120} fill="#3A2A20" stroke={C.line} strokeWidth={5} />
        <rect x={-130} y={-150} width={70} height={60} fill="#3A2A20" stroke={C.line} strokeWidth={5} />
        <path d={`M150,-290 L150,-340`} stroke={C.line} strokeWidth={20} />
        {[0, 1, 2].map((i) => {
          const k = (t * 0.4 + i / 3) % 1;
          return <circle key={i} cx={150 + k * 40} cy={-350 - k * 160} r={14 + k * 20} fill="#E6EAE8" opacity={0.7 * (1 - k)} />;
        })}
      </g>
      {/* stream */}
      <path d="M0,760 Q480,720 960,770 T1920,750 L1920,880 Q1440,900 960,860 T0,900 Z" fill={C.water} stroke={C.line} strokeWidth={LW} />
      {Array.from({ length: 9 }, (_, i) => (
        <path key={i} d={`M${((i * 260 + flow) % 2200) - 140},${800 + (i % 3) * 26} l80,0`} stroke={C.waterLine} strokeWidth={6} strokeLinecap="round" />
      ))}
      {/* a few people panning */}
      <g opacity={ramp(t, B.panStart, B.panStart + 0.15)}>
        <Person id="bg1" x={300} y={790} s={0.32} t={t + 1} hair="short" shirt={["#A0785A", "#86634A"]} mood="neutral" rightArm="M74,-300 Q120,-240 150,-200" shadow={false}>
          <PanProp x={150} y={-196} s={0.8} flakes={0} />
        </Person>
      </g>
      <g opacity={ramp(t, B.people - 0.12, B.people)}>
        <Person id="bg2" x={1120} y={770} s={0.3} t={t + 2} hair="bun" shirt={["#7E9A72", "#66805C"]} mood="neutral" rightArm="M74,-300 Q120,-240 150,-200" shadow={false}>
          <PanProp x={150} y={-196} s={0.8} flakes={0} />
        </Person>
      </g>
      <g opacity={ramp(t, B.people, B.people + 0.15)}>
        <Person
          id="main"
          x={760}
          y={1120}
          s={0.95}
          t={t}
          hair="swoop"
          shirt={["#A0785A", "#86634A"]}
          mood={t > B.flakes ? "smile" : "worried"}
          look={[10, 8]}
          leftArm="M-74,-300 Q-40,-220 60,-200"
          rightArm="M74,-300 Q140,-250 170,-210"
        >
          <PanProp x={120} y={-200} r={shake} flakes={flakes} />
        </Person>
      </g>
    </Stage>
  );
};

const SceneAbout: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const raise = ramp(t, 8.4, 8.8);
  return (
    <Stage t={t} from={8.4} to={9.95} zoom={[1, 1.05]} origin="900px 480px">
      <rect width={1920} height={1080} fill={C.sky} />
      <Cloud x={1500} y={160} s={0.9} />
      <path d="M0,820 Q960,790 1920,820 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      <Person id="close" x={820} y={1720} s={2.3} t={t + 1.3} hair="swoop" shirt={["#A0785A", "#86634A"]} mood="worried" look={[14, -2]} rightArm={`M74,-300 Q170,${-330 - raise * 60} 200,${-400 - raise * 60}`}>
        <PanProp x={210} y={-420 - raise * 60} r={-6} s={0.9} flakes={0.6} />
      </Person>
      <Label x={1520} y={420} size={76} p={ramp(t, 8.9, 9.2, springy)}>...that's it?</Label>
    </Stage>
  );
};

const SceneMountains: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const peaks = [
    { x: 260, w: 640, h: 460, at: 10.0, fill: C.hillFar },
    { x: 1680, w: 640, h: 500, at: 10.25, fill: C.hillFar },
    { x: 700, w: 760, h: 640, at: 10.5, fill: C.rockDark },
    { x: 1240, w: 780, h: 700, at: 10.75, fill: C.rockDark },
    { x: 960, w: 820, h: 800, at: B.mountains - 0.12, fill: C.rock },
  ];
  return (
    <Stage t={t} from={9.95} to={12.1} zoom={[1, 1.04]} origin="960px 900px">
      <rect width={1920} height={1080} fill={C.sky} />
      <Cloud x={300} y={140} s={0.7} />
      {peaks.map((pk, i) => {
        const rise = ramp(t, pk.at, pk.at + 0.45, springy);
        return <Peak key={i} x={pk.x} base={980 + (1 - rise) * (pk.h + 40)} w={pk.w} h={pk.h} fill={pk.fill} />;
      })}
      <path d="M0,960 Q960,935 1920,960 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      <Person id="tiny" x={200} y={1040} s={0.36} t={t} hair="swoop" shirt={["#A0785A", "#86634A"]} mood={t > B.mountains ? "shock" : "neutral"} look={[8, -10]} />
    </Stage>
  );
};

const SceneAlps: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const fill = ramp(t, 12.3, 13.3, (n) => n);
  const scale = 1.35;
  const ox = 120;
  const oy = 560 - (MAP_H * scale) / 2;
  const icons: [number, number][] = [[230, 400], [330, 440], [420, 395], [520, 420], [600, 360], [690, 330], [760, 300], [470, 470]];
  return (
    <Stage t={t} from={12.1} to={14.8} zoom={[1, 1.05]}>
      <rect width={1920} height={1080} fill={C.mapBg} />
      <g transform={`translate(${ox} ${oy}) scale(${scale})`}>
        <defs>
          <clipPath id="toonSwiss">
            <path d={SWISS_PATH} />
          </clipPath>
          <clipPath id="toonWipe">
            <rect x={0} y={MAP_H * (1 - fill)} width={MAP_W} height={MAP_H} />
          </clipPath>
        </defs>
        <path d={SWISS_PATH} fill={C.line} opacity={0.15} transform="translate(8 10)" />
        <path d={SWISS_PATH} fill={C.mapLand} />
        <g clipPath="url(#toonSwiss)">
          <g clipPath="url(#toonWipe)">
            <path d={ALPS_PATH} fill={C.alps} />
          </g>
        </g>
        <path d={SWISS_PATH} fill="none" stroke={C.line} strokeWidth={5} />
        {icons.map(([x, y], i) => {
          const p = ramp(t, 12.4 + i * 0.12, 12.6 + i * 0.12, springy);
          return p > 0 ? (
            <g key={i} transform={`translate(${x} ${y}) scale(${p * 0.5})`}>
              <Peak x={0} base={0} w={90} h={80} fill={C.rockDark} />
            </g>
          ) : null;
        })}
      </g>
      {/* mini flap board for the number */}
      <rect x={1340} y={250} width={430} height={170} rx={12} fill={C.board} stroke={C.line} strokeWidth={LW} />
      {["6", "0", "%"].map((ch, i) => (
        <FlapCell key={i} x={1370 + i * 130} y={278} w={116} h={114} ch={ch} t={t} at={B.sixty - 0.15 + i * 0.06} idx={i + 40} />
      ))}
      <Plaque x={1555} y={500} text="THE ALPS" p={ramp(t, B.alps, B.alps + 0.3, springy)} w={340} />
      <Person id="point" x={1560} y={1200} s={0.75} t={t} hair="bun" glasses shirt={["#7E6A9A", "#665482"]} mood={t > B.alps ? "smile" : "neutral"} look={[-10, -6]} leftArm="M-74,-300 Q-160,-360 -230,-420" />
    </Stage>
  );
};

export const TOON_SCENES = [
  { name: "Split-flap: no oil, no sea, gold?", from: 0, to: 5.06, Comp: SceneBoard },
  { name: "Panning the stream", from: 5.06, to: 8.4, Comp: ScenePan },
  { name: "That's about it", from: 8.4, to: 9.95, Comp: SceneAbout },
  { name: "Mountains rise", from: 9.95, to: 12.1, Comp: SceneMountains },
  { name: "Alps 60%", from: 12.1, to: B.end, Comp: SceneAlps },
];

const flaps = (at: number, n: number, label: string): Sfx[] =>
  Array.from({ length: n }, (_, i) => ({ name: `${label} flap ${i + 1}`, at: at + i * 0.045, src: "key.wav", volume: 0.35 }));

export const TOON_SFX: Sfx[] = [
  { name: "Plaque", at: 0.02, src: "thud.wav", volume: 0.4 },
  ...flaps(B.oil - 0.15, 4, "Oil"),
  { name: "Gasp oil", at: B.oil + 0.15, src: "pop.wav", volume: 0.4 },
  ...flaps(B.sea - 0.15, 4, "Sea"),
  { name: "Gasp sea", at: B.sea + 0.15, src: "pop.wav", volume: 0.4 },
  ...flaps(B.mines - 0.15, 3, "Gold"),
  { name: "Worried", at: B.mines + 0.3, src: "bonk.wav", volume: 0.3 },
  { name: "Cut to stream", at: 5.04, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Stream", at: 5.1, src: "water.wav", volume: 0.4 },
  { name: "Person 1", at: B.panStart, src: "pop.wav", volume: 0.25 },
  { name: "Person 2", at: B.people - 0.12, src: "pop.wav", volume: 0.25 },
  { name: "Person 3", at: B.people, src: "pop.wav", volume: 0.3 },
  { name: "Pan shake", at: B.pan, src: "water.wav", volume: 0.25 },
  { name: "Flakes", at: B.flakes, src: "sparkle.wav", volume: 0.55 },
  { name: "Cut to close-up", at: 8.38, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Crickets", at: 8.6, src: "crickets.wav", volume: 0.5 },
  { name: "Mountains rise", at: 10.0, src: "rumble.wav", volume: 0.55 },
  { name: "Mountains rise 2", at: 10.6, src: "rumble.wav", volume: 0.5 },
  { name: "Big peak", at: B.mountains - 0.12, src: "thud.wav", volume: 0.5 },
  { name: "Cut to map", at: 12.08, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ name: `Peak icon ${i + 1}`, at: 12.4 + i * 0.12, src: "pop.wav", volume: 0.2 })),
  ...flaps(B.sixty - 0.15, 3, "Sixty"),
  { name: "Alps plaque", at: B.alps, src: "thud.wav", volume: 0.4 },
  { name: "Alps ding", at: B.alps + 0.1, src: "https://remotion.media/ding.wav", volume: 0.35 },
];

export const StyleToon: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.sky }}>
      <Defs />
      {TOON_SCENES.map((s) => (
        <Sequence key={s.name} name={s.name} from={Math.round(s.from * fps)} durationInFrames={Math.round((s.to - s.from) * fps)}>
          <s.Comp start={s.from} />
        </Sequence>
      ))}
      <SoundLayer items={TOON_SFX} />
    </AbsoluteFill>
  );
};
