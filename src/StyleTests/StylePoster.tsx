import React from "react";
import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { loadFont as loadArchivo } from "@remotion/google-fonts/ArchivoBlack";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { B, SCENES, SoundLayer, ramp, springy, useT, type Sfx } from "./shared";

const { fontFamily: display } = loadArchivo("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: sans } = loadInter("normal", { weights: ["500", "700"], subsets: ["latin"] });

// Swiss International Style: grid, flush-left type, red / black / off-white, one accent
const C = {
  paper: "#F2EFE8",
  red: "#E3001B",
  black: "#111111",
  grey: "#CFCBC2",
  gold: "#D4A22A",
  blue: "#1F5FBF",
  white: "#FFFFFF",
};
const M = 120; // outer margin

// ---------- building blocks ----------
const Bg: React.FC<{ color: string; children: React.ReactNode }> = ({ color, children }) => (
  <AbsoluteFill style={{ backgroundColor: color }}>{children}</AbsoluteFill>
);

const Label: React.FC<{ x: number; y: number; p: number; color?: string; size?: number; children: React.ReactNode }> = ({
  x,
  y,
  p,
  color = C.black,
  size = 30,
  children,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      fontFamily: sans,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "0.18em",
      textTransform: "uppercase",
      color,
      opacity: p,
      translate: `${(1 - p) * -30}px 0px`,
    }}
  >
    {children}
  </div>
);

/** Headline that slides up out of a mask. */
const Head: React.FC<{
  x: number;
  y: number;
  p: number;
  size: number;
  color?: string;
  children: React.ReactNode;
}> = ({ x, y, p, size, color = C.black, children }) => (
  <div style={{ position: "absolute", left: x, top: y, overflow: "hidden", lineHeight: 0.92, paddingBottom: size * 0.06 }}>
    <div
      style={{
        fontFamily: display,
        fontSize: size,
        color,
        letterSpacing: "-0.03em",
        translate: `0px ${(1 - p) * 110}%`,
      }}
    >
      {children}
    </div>
  </div>
);

const Chrome: React.FC<{ index: number; dark?: boolean }> = ({ index, dark }) => {
  const col = dark ? C.white : C.black;
  return (
    <>
      <div style={{ position: "absolute", left: M, right: M, top: 70, height: 3, backgroundColor: col, opacity: 0.85 }} />
      <Label x={M} y={86} p={1} color={col} size={22}>
        Switzerland / Natural resources
      </Label>
      <div
        style={{
          position: "absolute",
          right: M,
          top: 86,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 22,
          letterSpacing: "0.18em",
          color: col,
        }}
      >
        {String(index).padStart(2, "0")} / 07
      </div>
    </>
  );
};

const Person: React.FC<{ x: number; y: number; color: string; s?: number }> = ({ x, y, color, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-62} r={15} fill={color} />
    <rect x={-18} y={-42} width={36} height={42} rx={14} fill={color} />
  </g>
);

// ---------- scenes ----------
const SceneOil: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const cross = ramp(t, 0.0, 0.4, springy);
  const drop = ramp(t, 0.7, 1.15, (n) => n * n);
  const slash = ramp(t, B.oil, B.oil + 0.15);
  return (
    <Bg color={C.red}>
      <Chrome index={1} dark />
      <div
        style={{
          position: "absolute",
          right: M + 40,
          top: 260,
          width: 480,
          height: 480,
          backgroundColor: C.white,
          scale: `${cross}`,
          rotate: `${(1 - cross) * -45}deg`,
        }}
      >
        <div style={{ position: "absolute", left: 190, top: 70, width: 100, height: 340, backgroundColor: C.red }} />
        <div style={{ position: "absolute", left: 70, top: 190, width: 340, height: 100, backgroundColor: C.red }} />
      </div>
      <Label x={M} y={300} p={ramp(t, 0.05, 0.4)} color={C.white} size={34}>
        Switzerland
      </Label>
      <Head x={M} y={360} p={ramp(t, 0.6, 0.95)} size={170} color={C.white}>
        HAS NO
      </Head>
      <div style={{ position: "absolute", left: M, top: 540, scale: `${1 + 0.25 * (1 - ramp(t, B.oil, B.oil + 0.25))}`, transformOrigin: "left center" }}>
        <Head x={0} y={0} p={ramp(t, B.oil, B.oil + 0.12)} size={330} color={C.black}>
          OIL.
        </Head>
      </div>
      {/* falling oil drop, slashed */}
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <g transform={`translate(${1920 - M - 280} ${220 + drop * 640})`} opacity={ramp(t, 0.7, 0.8)}>
          <path d="M0,-90 C40,-30 70,10 70,45 A70,70 0 1 1 -70,45 C-70,10 -40,-30 0,-90 Z" fill={C.black} />
        </g>
        <line
          x1={1920 - M - 430}
          y1={1010}
          x2={1920 - M - 430 + 300 * slash}
          y2={1010 - 260 * slash}
          stroke={C.white}
          strokeWidth={28}
        />
      </svg>
    </Bg>
  );
};

const SceneSea: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const flat = ramp(t, B.sea, B.sea + 0.4);
  const amp = 70 * (1 - flat);
  const phase = t * 6;
  const pts = Array.from({ length: 81 }, (_, i) => {
    const x = M + (i / 80) * (1920 - 2 * M);
    const y = 820 + Math.sin(i / 5 + phase) * amp;
    return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(" ");
  const draw = ramp(t, 1.98, 2.4);
  return (
    <Bg color={C.paper}>
      <Chrome index={2} />
      <Label x={M} y={300} p={ramp(t, 2.0, 2.3)} size={34}>
        It has
      </Label>
      <Head x={M} y={350} p={ramp(t, 2.38, 2.7)} size={330}>
        NO SEA.
      </Head>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        <path
          d={pts}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={1 - draw}
          stroke={flat > 0.5 ? C.red : C.blue}
          strokeWidth={14}
          fill="none"
        />
      </svg>
      <div
        style={{
          position: "absolute",
          left: 1920 - M - 420,
          top: 880,
          padding: "14px 26px",
          backgroundColor: C.red,
          color: C.white,
          fontFamily: sans,
          fontWeight: 700,
          fontSize: 34,
          letterSpacing: "0.18em",
          opacity: ramp(t, B.sea + 0.25, B.sea + 0.4),
          scale: `${ramp(t, B.sea + 0.25, B.sea + 0.5, springy)}`,
        }}
      >
        LANDLOCKED
      </div>
    </Bg>
  );
};

const SceneGold: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const coinIn = ramp(t, 3.52, 3.9, springy);
  const flip = Math.cos((t - 3.52) * 7);
  return (
    <Bg color={C.black}>
      <Chrome index={3} dark />
      <div
        style={{
          position: "absolute",
          right: M + 60,
          top: 300,
          width: 440,
          height: 440,
          borderRadius: "50%",
          backgroundColor: C.gold,
          border: `18px solid #F0C24B`,
          scale: `${flip * coinIn} ${coinIn}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: display,
          fontSize: 260,
          color: C.black,
        }}
      >
        ?
      </div>
      <Label x={M} y={300} p={ramp(t, 3.52, 3.8)} color={C.white} size={34}>
        And its
      </Label>
      <Head x={M} y={350} p={ramp(t, B.gold, B.gold + 0.25)} size={280} color={C.gold}>
        GOLD
      </Head>
      <Head x={M} y={610} p={ramp(t, B.mines, B.mines + 0.25)} size={280} color={C.white}>
        MINES?
      </Head>
    </Bg>
  );
};

const ScenePan: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const cols = 14;
  const rows = 3;
  const active = [16, 22, 33];
  const activeAt = [B.panStart, B.panStart + 0.18, B.people];
  const flow = (t * 220) % 80;
  return (
    <Bg color={C.paper}>
      <Chrome index={4} />
      <Label x={M} y={170} p={ramp(t, 5.08, 5.3)} size={34}>
        A few people
      </Label>
      <Label x={M} y={220} p={ramp(t, B.pan, B.pan + 0.25)} size={34} color={C.red}>
        pan for flakes
      </Label>
      <Label x={M} y={270} p={ramp(t, B.mountainWord, B.mountainWord + 0.25)} size={34} color={C.blue}>
        in mountain streams
      </Label>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: cols * rows }, (_, i) => {
          const cx = M + 60 + (i % cols) * 120;
          const cy = 470 + Math.floor(i / cols) * 150;
          const idx = active.indexOf(i);
          const on = idx >= 0 ? ramp(t, activeAt[idx], activeAt[idx] + 0.15, springy) : 0;
          const appear = ramp(t, 5.06 + (i % cols) * 0.012, 5.3 + (i % cols) * 0.012);
          return (
            <g key={i} opacity={appear}>
              <Person x={cx} y={cy} color={C.grey} />
              {on > 0 ? (
                <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${on}` }}>
                  <Person x={cx} y={cy} color={C.black} />
                  <rect x={cx - 34} y={cy + 8} width={68} height={12} fill={C.black} />
                  {[-20, 0, 20].map((dx, k) => (
                    <rect
                      key={k}
                      x={cx + dx - 6}
                      y={cy - 10 - 40 * (1 - ramp(t, B.flakes + k * 0.07, B.flakes + 0.25 + k * 0.07, springy))}
                      width={12}
                      height={12}
                      fill={C.gold}
                      opacity={ramp(t, B.flakes + k * 0.07, B.flakes + 0.1 + k * 0.07)}
                    />
                  ))}
                </g>
              ) : null}
            </g>
          );
        })}
        {/* stream band */}
        <g opacity={ramp(t, B.mountainWord, B.mountainWord + 0.3)}>
          <rect x={0} y={930} width={1920} height={70} fill={C.blue} />
          {Array.from({ length: 28 }, (_, i) => (
            <rect key={i} x={((i * 80 + flow) % 2000) - 40} y={958} width={44} height={10} fill={C.white} opacity={0.75} />
          ))}
        </g>
      </svg>
    </Bg>
  );
};

const SceneAbout: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  return (
    <Bg color={C.paper}>
      <Chrome index={5} />
      <Head x={M} y={260} p={ramp(t, B.aboutStart, B.aboutStart + 0.22)} size={230}>
        THAT'S
      </Head>
      <Head x={M} y={470} p={ramp(t, 8.8, 9.0)} size={230}>
        ABOUT
      </Head>
      <Head x={M} y={680} p={ramp(t, 9.08, 9.3)} size={230} color={C.red}>
        IT.
      </Head>
      <div
        style={{
          position: "absolute",
          right: M + 200,
          top: 690,
          width: 14,
          height: 14,
          backgroundColor: C.gold,
          opacity: ramp(t, 8.5, 8.7),
        }}
      />
      <Label x={1920 - M - 470} y={730} p={ramp(t, 8.6, 8.9)} size={22}>
        Total gold found
      </Label>
    </Bg>
  );
};

const SceneMountains: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const peaks = [
    { x: 300, w: 640, h: 380, at: 10.05 },
    { x: 1620, w: 680, h: 420, at: 10.3 },
    { x: 760, w: 760, h: 560, at: 10.55 },
    { x: 1250, w: 760, h: 620, at: 10.8 },
    { x: 1000, w: 820, h: 700, at: B.mountains - 0.12 },
  ];
  return (
    <Bg color={C.red}>
      <Chrome index={6} dark />
      <Label x={M} y={170} p={ramp(t, 10.0, 10.3)} color={C.white} size={34}>
        Most of the country is
      </Label>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {peaks.map((pk, i) => {
          const rise = ramp(t, pk.at, pk.at + 0.3, springy);
          const base = 1080;
          const top = base - pk.h * rise;
          return (
            <g key={i}>
              <path d={`M${pk.x - pk.w / 2},${base} L${pk.x},${top} L${pk.x + pk.w / 2},${base} Z`} fill={i % 2 ? C.black : C.white} />
            </g>
          );
        })}
      </svg>
      <Head x={M} y={220} p={ramp(t, B.mountains, B.mountains + 0.22)} size={230} color={C.white}>
        MOUNTAINS.
      </Head>
    </Bg>
  );
};

const SceneAlps: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const n = 100;
  const filled = 60 * ramp(t, 12.3, 13.3, (v) => v);
  const pct = Math.round(60 * ramp(t, B.sixty, 13.3, (v) => v));
  const size = 62;
  const gap = 10;
  const gx = M;
  const gy = 230;
  return (
    <Bg color={C.paper}>
      <Chrome index={7} />
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {Array.from({ length: n }, (_, i) => {
          // fill from the bottom row upwards (the south of the country)
          const row = 9 - Math.floor(i / 10);
          const col = i % 10;
          const on = i < filled;
          const pop = on ? ramp(t, 12.3 + (i / 60) * 1.0, 12.4 + (i / 60) * 1.0, springy) : 0;
          return (
            <rect
              key={i}
              x={gx + col * (size + gap)}
              y={gy + row * (size + gap)}
              width={size}
              height={size}
              fill={on ? C.red : C.grey}
              style={{ transformBox: "fill-box", transformOrigin: "center", scale: on ? `${0.7 + 0.3 * pop}` : "1" }}
              opacity={ramp(t, 12.1 + col * 0.01, 12.25 + col * 0.01)}
            />
          );
        })}
      </svg>
      <Label x={1010} y={300} p={ramp(t, 12.14, 12.4)} size={34}>
        Around
      </Label>
      <div
        style={{
          position: "absolute",
          left: 1000,
          top: 330,
          fontFamily: display,
          fontSize: 340,
          letterSpacing: "-0.04em",
          color: C.red,
          opacity: ramp(t, B.sixty, B.sixty + 0.1),
        }}
      >
        {pct}%
      </div>
      <Head x={1010} y={720} p={ramp(t, B.alps, B.alps + 0.22)} size={150}>
        = THE ALPS
      </Head>
    </Bg>
  );
};

const SCENE_COMPONENTS = [SceneOil, SceneSea, SceneGold, ScenePan, SceneAbout, SceneMountains, SceneAlps];

const gridTicks: Sfx[] = Array.from({ length: 12 }, (_, i) => ({
  name: `Grid tick ${i + 1}`,
  at: 12.3 + i * (1.0 / 12),
  src: "tick.wav",
  volume: 0.35,
}));

const SFX: Sfx[] = [
  { name: "Open hit", at: 0.0, src: "bass.wav", volume: 0.7 },
  { name: "Cross whoosh", at: 0.02, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Word tick", at: 0.6, src: "tick.wav", volume: 0.5 },
  { name: "Drop falls", at: 0.7, src: "swoosh.wav", volume: 0.35 },
  { name: "OIL slam", at: B.oil, src: "bass.wav", volume: 0.8 },
  { name: "Slash", at: B.oil + 0.02, src: "https://remotion.media/switch.wav", volume: 0.5 },
  { name: "Cut 2", at: 1.98, src: "https://remotion.media/whoosh.wav", volume: 0.35 },
  { name: "Wave", at: 2.0, src: "water.wav", volume: 0.25 },
  { name: "Flatline", at: B.sea, src: "https://remotion.media/switch.wav", volume: 0.55 },
  { name: "Tag pop", at: B.sea + 0.25, src: "pop.wav", volume: 0.4 },
  { name: "Cut 3", at: 3.5, src: "bass.wav", volume: 0.6 },
  { name: "Coin spin", at: 3.55, src: "coin.wav", volume: 0.45 },
  { name: "GOLD tick", at: B.gold, src: "tick.wav", volume: 0.5 },
  { name: "MINES hit", at: B.mines, src: "bass.wav", volume: 0.5 },
  { name: "Cut 4", at: 5.06, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  { name: "Person 1", at: B.panStart, src: "tick.wav", volume: 0.55 },
  { name: "Person 2", at: B.panStart + 0.18, src: "tick.wav", volume: 0.55 },
  { name: "Person 3", at: B.people, src: "tick.wav", volume: 0.55 },
  { name: "Flakes", at: B.flakes, src: "sparkle.wav", volume: 0.5 },
  { name: "Stream", at: B.mountainWord, src: "water.wav", volume: 0.3 },
  { name: "Cut 5", at: 8.4, src: "bass.wav", volume: 0.5 },
  { name: "ABOUT tick", at: 8.8, src: "tick.wav", volume: 0.45 },
  { name: "IT click", at: 9.08, src: "https://remotion.media/mouse-click.wav", volume: 0.6 },
  { name: "Cut 6", at: 9.95, src: "bass.wav", volume: 0.6 },
  { name: "Peak 1", at: 10.05, src: "bass.wav", volume: 0.35 },
  { name: "Peak 2", at: 10.3, src: "bass.wav", volume: 0.35 },
  { name: "Peak 3", at: 10.55, src: "bass.wav", volume: 0.4 },
  { name: "Peak 4", at: 10.8, src: "bass.wav", volume: 0.45 },
  { name: "Peak 5", at: B.mountains - 0.12, src: "bass.wav", volume: 0.6 },
  { name: "Cut 7", at: 12.1, src: "https://remotion.media/whoosh.wav", volume: 0.3 },
  ...gridTicks,
  { name: "Alps ding", at: B.alps, src: "https://remotion.media/ding.wav", volume: 0.4 },
];

export const StylePoster: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.paper }}>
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
