import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Kalam";
import { ALPS_PATH, B, MAP_H, MAP_W, SCENES, SWISS_PATH, SoundLayer, ramp, springy, useT, type Sfx } from "./shared";

const { fontFamily } = loadFont("normal", { weights: ["700"], subsets: ["latin"] });

// Flat outlined cartoon: bright flat fills, one shade per object, thick black outline
const C = {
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
  red: "#D7261E",
  land: "#6E9C3A",
  landLight: "#8DB85A",
  ocean1: "#1F8DA6",
  ocean2: "#1A7A92",
  ocean3: "#15677C",
  pan: "#4A4A4A",
};
const LW = 7; // outline width

// ---------- character ----------
type Hat = "none" | "alpine" | "miner";
const Bean: React.FC<{
  id: string;
  x: number;
  y: number;
  s?: number;
  t: number;
  hat?: Hat;
  mustache?: boolean;
  rightArm?: string;
  leftArm?: string;
  shock?: boolean;
  children?: React.ReactNode; // props held in front (drawn last)
}> = ({ id, x, y, s = 1, t, hat = "none", mustache = false, rightArm, leftArm, shock = false, children }) => {
  const blink = (t % 2.6) > 2.48;
  const bob = Math.sin(t * 3.2) * 3;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <defs>
        <clipPath id={`${id}-body`}>
          <rect x={-75} y={-250} width={150} height={220} rx={75} />
        </clipPath>
        <clipPath id={`${id}-head`}>
          <circle cx={0} cy={-318} r={72} />
        </clipPath>
      </defs>
      {/* legs */}
      <path d="M-28,-45 L-32,0 M28,-45 L32,0" stroke={C.line} strokeWidth={LW + 1} strokeLinecap="round" />
      {/* body */}
      <rect x={-75} y={-250} width={150} height={220} rx={75} fill={C.white} />
      <g clipPath={`url(#${id}-body)`}>
        <ellipse cx={-78} cy={-130} rx={42} ry={140} fill={C.shade} />
      </g>
      <rect x={-75} y={-250} width={150} height={220} rx={75} fill="none" stroke={C.line} strokeWidth={LW} />
      <path d="M-22,-215 Q-40,-140 -30,-70" stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" />
      {/* arms */}
      <path d={leftArm ?? "M-62,-190 L-88,-105"} stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* head */}
      <circle cx={0} cy={-318} r={72} fill={C.white} />
      <g clipPath={`url(#${id}-head)`}>
        <circle cx={-62} cy={-318} r={58} fill={C.shade} />
      </g>
      <circle cx={0} cy={-318} r={72} fill="none" stroke={C.line} strokeWidth={LW} />
      {/* face (looking right) */}
      <ellipse cx={38} cy={-334} rx={6} ry={blink ? 1.5 : shock ? 11 : 9} fill={C.line} />
      {mustache ? <path d="M28,-300 Q46,-318 66,-304 Q60,-290 28,-300 Z" fill={C.line} /> : null}
      {shock ? <ellipse cx={46} cy={-288} rx={8} ry={11} fill={C.line} /> : <path d="M36,-284 L58,-286" stroke={C.line} strokeWidth={5} strokeLinecap="round" />}
      {/* hats */}
      {hat === "alpine" ? (
        <g>
          <path d="M-70,-372 Q0,-392 74,-372 Q0,-356 -70,-372 Z" fill="#3E6B35" stroke={C.line} strokeWidth={LW - 1} />
          <path d="M-44,-374 L-30,-430 Q0,-446 32,-430 L46,-374 Z" fill="#4E8443" stroke={C.line} strokeWidth={LW - 1} strokeLinejoin="round" />
          <path d="M-42,-385 L44,-385" stroke={C.red} strokeWidth={9} />
          <path d="M30,-392 Q70,-470 52,-500 Q40,-440 22,-400 Z" fill={C.white} stroke={C.line} strokeWidth={4} />
        </g>
      ) : null}
      {hat === "miner" ? (
        <g>
          <path d="M-76,-352 Q0,-372 78,-352 L70,-338 Q0,-350 -70,-338 Z" fill="#E0A82A" stroke={C.line} strokeWidth={LW - 1} />
          <path d="M-62,-352 Q-60,-420 0,-424 Q60,-420 62,-352 Z" fill={C.gold} stroke={C.line} strokeWidth={LW - 1} />
          <circle cx={30} cy={-390} r={14} fill="#FFF6C8" stroke={C.line} strokeWidth={4} />
        </g>
      ) : null}
      {/* right arm + held props on top */}
      {children}
      <path d={rightArm ?? "M62,-190 L90,-105"} stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

// ---------- scenery ----------
const Sky: React.FC<{ sun?: boolean }> = ({ sun = true }) => (
  <>
    <rect width={1920} height={1080} fill={C.skyTop} />
    <path d="M0,260 Q700,120 1920,230 L1920,420 Q900,330 0,470 Z" fill={C.skyBand} opacity={0.7} />
    {sun ? <circle cx={1640} cy={150} r={95} fill={C.sun} /> : null}
  </>
);

const Peak: React.FC<{ x: number; base: number; w: number; h: number; fill: string }> = ({ x, base, w, h, fill }) => {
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
      <path d={`M${x},${top} L${x + w * 0.12},${base}`} stroke={C.line} strokeWidth={3} opacity={0.25} />
    </g>
  );
};

const Label: React.FC<{ x: number; y: number; size: number; p: number; color?: string; children: React.ReactNode; rotate?: number }> = ({
  x,
  y,
  size,
  p,
  color = C.white,
  children,
  rotate = -4,
}) =>
  p <= 0 ? null : (
    <text
      x={x}
      y={y}
      fontFamily={fontFamily}
      fontWeight={700}
      fontSize={size}
      fill={color}
      textAnchor="middle"
      opacity={Math.min(1, p * 1.6)}
      style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${0.5 + 0.5 * p}`, rotate: `${rotate}deg` }}
    >
      {children}
    </text>
  );

const Stage: React.FC<{ t: number; from: number; to: number; zoom?: [number, number]; origin?: string; children: React.ReactNode }> = ({
  t,
  from,
  to,
  zoom = [1, 1.05],
  origin = "960px 540px",
  children,
}) => (
  <AbsoluteFill>
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <g style={{ transformOrigin: origin, scale: `${zoom[0] + (zoom[1] - zoom[0]) * ramp(t, from, to, (n) => n)}` }}>{children}</g>
    </svg>
  </AbsoluteFill>
);

const Sparkle: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) =>
  s <= 0 ? null : (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4 Z"
      fill={C.gold}
      stroke={C.line}
      strokeWidth={2.5}
    />
  );

const Pan: React.FC<{ x: number; y: number; rot: number; flakes: number; flakeSize?: number }> = ({ x, y, rot, flakes, flakeSize = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={0} rx={95} ry={28} fill={C.pan} stroke={C.line} strokeWidth={LW} />
    <ellipse cx={0} cy={-4} rx={72} ry={16} fill="#5E5E5E" />
    {[-30, 6, 34].map((fx, i) => (
      <Sparkle key={i} x={fx} y={-6} s={flakes * flakeSize * 0.6} />
    ))}
  </g>
);

// ---------- scenes ----------
const SceneOil: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const tip = ramp(t, B.oil - 0.25, B.oil, springy);
  const fly = ramp(t, B.oil + 0.1, 1.98, (n) => n);
  return (
    <Stage t={t} from={0} to={1.98}>
      <Sky />
      <path d="M0,700 Q960,640 1920,700 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      <path d="M0,840 Q700,800 1920,860 L1920,1080 L0,1080 Z" fill={C.grassDark} opacity={0.5} />
      {/* flag pole */}
      <path d="M380,720 L380,330" stroke={C.line} strokeWidth={10} />
      <g transform={`translate(380 335) skewY(${Math.sin(t * 5) * 3})`}>
        <rect x={0} y={0} width={170} height={130} fill={C.red} stroke={C.line} strokeWidth={LW} />
        <path d="M85,30 L85,100 M50,65 L120,65" stroke={C.white} strokeWidth={22} />
      </g>
      <Bean id="oil-guy" x={760} y={900} t={t} hat="alpine" mustache rightArm={`M62,-190 Q120,-170 ${150 + tip * 40},${-150 + tip * 20}`} />
      {/* barrel that gets tipped over: it's empty */}
      <g transform={`translate(1130 900) rotate(${tip * 82})`}>
        <path d="M-105,-300 Q-120,-150 -105,0 L105,0 Q120,-150 105,-300 Z" fill="#3B3B3B" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
        <path d="M-105,-300 Q-120,-150 -105,0 L-60,0 Q-75,-150 -60,-300 Z" fill="#2A2A2A" />
        <path d="M-114,-210 Q0,-195 114,-210 M-114,-90 Q0,-75 114,-90" stroke="#8A8A8A" strokeWidth={8} fill="none" />
        <rect x={-68} y={-180} width={136} height={70} rx={10} fill={C.gold} stroke={C.line} strokeWidth={5} />
        <text x={0} y={-128} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={52} fill={C.line}>
          OIL
        </text>
        <ellipse cx={0} cy={-300} rx={105} ry={22} fill="#1E1E1E" stroke={C.line} strokeWidth={LW} />
      </g>
      {/* a lone fly escapes the empty barrel */}
      {fly > 0 ? (
        <g transform={`translate(${1420 + fly * 260 + Math.sin(t * 40) * 6} ${880 - fly * 420 + Math.cos(t * 33) * 8})`}>
          <ellipse cx={-6} cy={-8} rx={9} ry={6} fill={C.white} opacity={0.8} stroke={C.line} strokeWidth={2} />
          <ellipse cx={6} cy={-8} rx={9} ry={6} fill={C.white} opacity={0.8} stroke={C.line} strokeWidth={2} />
          <circle cx={0} cy={0} r={7} fill={C.line} />
        </g>
      ) : null}
    </Stage>
  );
};

const LAND_PATH =
  "M620,0 L1920,0 L1920,1080 L1180,1080 C1100,1000 980,935 760,900 C500,860 300,700 0,760 L0,360 C90,300 200,320 300,240 C420,140 560,90 620,0 Z";

const SceneSea: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const route = ramp(t, 2.25, B.sea, (n) => n);
  const swissScale = 0.42;
  const sx = 960 - (MAP_W * swissScale) / 2;
  const sy = 470 - (MAP_H * swissScale) / 2;
  const routeD = "M860,560 C840,660 760,720 720,800 C700,840 690,880 640,930";
  return (
    <Stage t={t} from={1.98} to={2.65} zoom={[2.1, 1]} origin="960px 470px">
      <rect width={1920} height={1080} fill={C.ocean3} />
      <path d={LAND_PATH} fill="none" stroke={C.ocean2} strokeWidth={330} />
      <path d={LAND_PATH} fill="none" stroke={C.ocean1} strokeWidth={150} />
      <path d={LAND_PATH} fill={C.landLight} stroke={C.line} strokeWidth={5} />
      <g transform={`translate(${sx} ${sy}) scale(${swissScale})`}>
        <path d={SWISS_PATH} fill={C.land} stroke={C.line} strokeWidth={10} />
      </g>
      <defs>
        <mask id="routeMask">
          <path d={routeD} stroke="white" strokeWidth={30} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - route} />
        </mask>
      </defs>
      <path d={routeD} stroke={C.red} strokeWidth={9} fill="none" strokeDasharray="26 18" strokeLinecap="round" mask="url(#routeMask)" />
      {/* little ship waiting at the coast */}
      <g transform={`translate(560 ${975 + Math.sin(t * 4) * 5}) scale(0.9)`} opacity={ramp(t, 2.3, 2.5)}>
        <path d="M-50,0 L50,0 L36,22 L-36,22 Z" fill={C.wood} stroke={C.line} strokeWidth={4} />
        <path d="M-8,0 L-8,-62 M12,0 L12,-52" stroke={C.line} strokeWidth={4} />
        <path d="M-28,-56 L-8,-60 L-8,-12 L-30,-14 Z M-6,-50 L14,-50 L14,-12 L-4,-12 Z" fill="#F2E6D0" stroke={C.line} strokeWidth={3} />
      </g>
      <Label x={960} y={420} size={46} p={ramp(t, 2.0, 2.3, springy)} rotate={0}>
        SWITZERLAND
      </Label>
      <Label x={330} y={960} size={60} p={ramp(t, B.sea, B.sea + 0.25, springy)}>
        THE SEA
      </Label>
      <Label x={330} y={1020} size={40} p={ramp(t, B.sea + 0.15, B.sea + 0.4, springy)}>
        (way over here)
      </Label>
    </Stage>
  );
};

const SceneGold: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const swing = (at: number) => ramp(t, at - 0.18, at, (n) => n) * (1 - ramp(t, at, at + 0.2));
  const sw = Math.max(swing(B.gold), swing(B.mines));
  const angle = -30 + sw * 85;
  const bubble = ramp(t, B.mines, B.mines + 0.3, springy);
  return (
    <Stage t={t} from={3.5} to={5.06}>
      <Sky sun={false} />
      <path d="M700,1080 L1050,260 Q1250,140 1500,300 L1920,520 L1920,1080 Z" fill={C.rock} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M1200,1080 L1400,460 L1920,600 L1920,1080 Z" fill={C.rockDark} opacity={0.5} />
      {/* mine entrance */}
      <path d="M1180,880 L1180,620 Q1300,520 1420,620 L1420,880 Z" fill="#231A14" stroke={C.line} strokeWidth={LW} />
      <path d="M1150,620 L1450,620 M1170,620 L1170,880 M1430,620 L1430,880" stroke={C.wood} strokeWidth={26} strokeLinecap="round" />
      <path d="M1150,620 L1450,620 M1170,620 L1170,880 M1430,620 L1430,880" stroke={C.line} strokeWidth={4} fill="none" opacity={0.6} />
      <path d="M0,880 L1920,880 L1920,1080 L0,1080 Z" fill="#B49A76" stroke={C.line} strokeWidth={LW} />
      <Bean id="miner" x={720} y={950} t={t} hat="miner" rightArm="M62,-190 Q110,-200 140,-230">
        <g transform={`translate(140 -230) rotate(${angle})`}>
          <path d="M0,0 L0,-150" stroke={C.wood} strokeWidth={14} strokeLinecap="round" />
          <path d="M0,0 L0,-150" stroke={C.line} strokeWidth={3} opacity={0.5} />
          <path d="M-95,-130 Q0,-200 95,-130 L80,-125 Q0,-172 -80,-125 Z" fill="#9AA3AA" stroke={C.line} strokeWidth={5} strokeLinejoin="round" />
        </g>
      </Bean>
      {/* thought bubble */}
      <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${bubble}` }}>
        <circle cx={600} cy={500} r={14} fill={C.white} stroke={C.line} strokeWidth={5} />
        <circle cx={560} cy={440} r={22} fill={C.white} stroke={C.line} strokeWidth={5} />
        <ellipse cx={480} cy={330} rx={110} ry={90} fill={C.white} stroke={C.line} strokeWidth={LW} />
        <text x={480} y={375} textAnchor="middle" fontFamily={fontFamily} fontWeight={700} fontSize={130} fill={C.gold} stroke={C.line} strokeWidth={4}>
          ?
        </text>
      </g>
    </Stage>
  );
};

const ScenePan: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const flow = (t * 140) % 240;
  const shake = t > B.pan ? Math.sin(t * 26) * 7 : 0;
  const flakes = ramp(t, B.flakes, B.flakes + 0.3, springy);
  return (
    <Stage t={t} from={5.06} to={8.4} zoom={[1.08, 1]}>
      <Sky />
      <Peak x={300} base={640} w={620} h={420} fill={C.rockDark} />
      <Peak x={820} base={640} w={700} h={500} fill={C.rock} />
      <Peak x={1350} base={640} w={680} h={460} fill={C.rockDark} />
      <Peak x={1800} base={640} w={560} h={380} fill={C.rock} />
      <path d="M0,620 Q960,580 1920,620 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      {/* stream */}
      <path d="M0,760 Q500,700 960,770 T1920,750 L1920,880 Q1400,900 960,860 T0,900 Z" fill={C.sea} stroke={C.line} strokeWidth={LW} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <path key={i} d={`M${((i * 240 + flow) % 2160) - 120},${800 + (i % 3) * 24} l70,0`} stroke={C.seaLine} strokeWidth={6} strokeLinecap="round" />
      ))}
      {/* a few people */}
      <g opacity={ramp(t, B.panStart, B.panStart + 0.15)}>
        <Bean id="p1" x={330} y={760} s={0.42} t={t + 0.7} rightArm="M62,-190 L110,-150">
          <Pan x={150} y={-150} rot={Math.sin(t * 20) * 5} flakes={0} />
        </Bean>
      </g>
      <g opacity={ramp(t, B.people - 0.12, B.people)}>
        <Bean id="p2" x={1600} y={760} s={0.42} t={t + 1.4} rightArm="M62,-190 L110,-150">
          <Pan x={150} y={-150} rot={Math.sin(t * 18 + 1) * 5} flakes={0} />
        </Bean>
      </g>
      <g opacity={ramp(t, B.people, B.people + 0.15)}>
        <Bean id="p3" x={880} y={1060} s={0.95} t={t} hat="alpine" mustache rightArm="M62,-190 Q120,-150 160,-140">
          <Pan x={190} y={-130} rot={shake} flakes={flakes} />
        </Bean>
      </g>
      {[0, 1, 2].map((i) => (
        <Sparkle key={i} x={1110 + i * 50} y={860 - i * 40 - flakes * 30} s={flakes * (1 - ramp(t, 7.2, 7.8)) * 1.2} />
      ))}
    </Stage>
  );
};

const SceneAbout: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={8.4} to={9.95} zoom={[1, 1.06]} origin="900px 500px">
      <Sky />
      <path d="M0,820 Q960,780 1920,820 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      <Bean id="close" x={760} y={1500} s={2.3} t={t + 1.2} hat="alpine" mustache rightArm="M62,-190 Q130,-230 150,-290">
        <Pan x={170} y={-300} rot={-8} flakes={1} flakeSize={0.45} />
      </Bean>
      <Label x={1480} y={300} size={70} p={ramp(t, 8.9, 9.2, springy)} color={C.line} rotate={-6}>
        ...that's it?
      </Label>
    </Stage>
  );
};

const SceneMountains: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const peaks = [
    { x: 260, w: 640, h: 460, at: 10.0, fill: C.rock },
    { x: 1680, w: 640, h: 500, at: 10.25, fill: C.rock },
    { x: 700, w: 760, h: 640, at: 10.5, fill: C.rockDark },
    { x: 1240, w: 780, h: 700, at: 10.75, fill: C.rockDark },
    { x: 960, w: 820, h: 800, at: B.mountains - 0.12, fill: C.rock },
  ];
  return (
    <Stage t={t} from={9.95} to={12.1} zoom={[1, 1.04]} origin="960px 900px">
      <Sky />
      {peaks.map((pk, i) => {
        const rise = ramp(t, pk.at, pk.at + 0.45, springy);
        return <Peak key={i} x={pk.x} base={980 + (1 - rise) * (pk.h + 40)} w={pk.w} h={pk.h} fill={pk.fill} />;
      })}
      <path d="M0,960 Q960,930 1920,960 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      <Bean id="tiny" x={180} y={1040} s={0.36} t={t} hat="alpine" mustache shock={t > B.mountains} />
    </Stage>
  );
};

const SceneAlps: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const fill = ramp(t, 12.3, 13.3, (n) => n);
  const pct = Math.round(60 * ramp(t, B.sixty, 13.3, (n) => n));
  const scale = 1.5;
  const ox = 960 - (MAP_W * scale) / 2 - 230;
  const oy = 560 - (MAP_H * scale) / 2;
  const icons: [number, number][] = [[230, 400], [330, 440], [420, 395], [520, 420], [600, 360], [690, 330], [760, 300], [470, 470]];
  return (
    <Stage t={t} from={12.1} to={14.8} zoom={[1, 1.05]}>
      <rect width={1920} height={1080} fill={C.landLight} />
      <path d="M0,0 L1920,0 L1920,1080 L0,1080 Z" fill="none" />
      <g transform={`translate(${ox} ${oy}) scale(${scale})`}>
        <defs>
          <clipPath id="cartoonSwiss">
            <path d={SWISS_PATH} />
          </clipPath>
          <clipPath id="cartoonWipe">
            <rect x={0} y={MAP_H * (1 - fill)} width={MAP_W} height={MAP_H} />
          </clipPath>
        </defs>
        <path d={SWISS_PATH} fill={C.land} />
        <g clipPath="url(#cartoonSwiss)">
          <g clipPath="url(#cartoonWipe)">
            <path d={ALPS_PATH} fill="#A9AFB5" />
          </g>
        </g>
        <path d={SWISS_PATH} fill="none" stroke={C.line} strokeWidth={5} />
        {icons.map(([x, y], i) => {
          const p = ramp(t, 12.4 + i * 0.12, 12.6 + i * 0.12, springy);
          return p > 0 ? (
            <g key={i} transform={`translate(${x} ${y}) scale(${p * 0.55})`}>
              <Peak x={0} base={0} w={90} h={80} fill={C.rockDark} />
            </g>
          ) : null;
        })}
      </g>
      <Label x={1660} y={470} size={190} p={ramp(t, B.sixty, B.sixty + 0.2, springy)} color={C.white} rotate={-5}>
        {`${pct}%`}
      </Label>
      <Label x={1660} y={590} size={74} p={ramp(t, B.alps, B.alps + 0.3, springy)} color={C.line} rotate={-3}>
        = THE ALPS
      </Label>
    </Stage>
  );
};

export const CARTOON_SCENES = [SceneOil, SceneSea, SceneGold, ScenePan, SceneAbout, SceneMountains, SceneAlps];

const routeDots: Sfx[] = [2.3, 2.45, 2.6].map((at, i) => ({ name: `Route dash ${i + 1}`, at, src: "tick.wav", volume: 0.3 }));

export const CARTOON_SFX: Sfx[] = [
  { name: "Flag flutter", at: 0.0, src: "swoosh.wav", volume: 0.25 },
  { name: "Barrel tip", at: B.oil - 0.25, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Empty barrel bonk", at: B.oil, src: "bonk.wav", volume: 0.8 },
  { name: "Fly", at: B.oil + 0.1, src: "fly.wav", volume: 0.5 },
  { name: "Zoom out", at: 1.98, src: "https://remotion.media/whoosh.wav", volume: 0.4 },
  { name: "Route marker", at: 2.25, src: "marker.wav", volume: 0.35 },
  ...routeDots,
  { name: "Sea label pop", at: B.sea, src: "pop.wav", volume: 0.55 },
  { name: "Cut to mine", at: 3.5, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Pickaxe 1", at: B.gold, src: "clink.wav", volume: 0.7 },
  { name: "Pickaxe 2", at: B.mines, src: "clink.wav", volume: 0.7 },
  { name: "Thought bubble", at: B.mines + 0.05, src: "pop.wav", volume: 0.5 },
  { name: "Cut to stream", at: 5.06, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Stream", at: 5.1, src: "water.wav", volume: 0.4 },
  { name: "Person pop 1", at: B.panStart, src: "pop.wav", volume: 0.3 },
  { name: "Person pop 2", at: B.people - 0.12, src: "pop.wav", volume: 0.3 },
  { name: "Person pop 3", at: B.people, src: "pop.wav", volume: 0.35 },
  { name: "Pan shake", at: B.pan, src: "water.wav", volume: 0.25 },
  { name: "Flakes", at: B.flakes, src: "sparkle.wav", volume: 0.55 },
  { name: "Cut to close-up", at: 8.4, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Crickets", at: 8.55, src: "crickets.wav", volume: 0.55 },
  { name: "Mountains rise", at: 10.0, src: "rumble.wav", volume: 0.55 },
  { name: "Mountains rise 2", at: 10.6, src: "rumble.wav", volume: 0.5 },
  { name: "Big peak", at: B.mountains - 0.12, src: "thud.wav", volume: 0.5 },
  { name: "Cut to map", at: 12.1, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({ name: `Peak icon ${i + 1}`, at: 12.4 + i * 0.12, src: "pop.wav", volume: 0.22 })),
  { name: "Sixty pop", at: B.sixty, src: "pop.wav", volume: 0.5 },
  { name: "Alps ding", at: B.alps, src: "https://remotion.media/ding.wav", volume: 0.4 },
];

export const StyleCartoon: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.skyTop }}>
      {SCENES.map((s, i) => {
        const Comp = CARTOON_SCENES[i];
        return (
          <Sequence key={s.name} name={s.name} from={Math.round(s.from * fps)} durationInFrames={Math.round((s.to - s.from) * fps)}>
            <Comp start={s.from} />
          </Sequence>
        );
      })}
      <SoundLayer items={CARTOON_SFX} />
    </AbsoluteFill>
  );
};
