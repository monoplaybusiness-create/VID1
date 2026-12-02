import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadPlayfair } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadElite } from "@remotion/google-fonts/SpecialElite";
import { loadFont as loadOldStd } from "@remotion/google-fonts/OldStandardTT";
import { ALPS_PATH, B, MAP_H, MAP_W, SWISS_PATH, SoundLayer, ramp, springy, useT, type Sfx } from "./shared";

const { fontFamily: serif } = loadPlayfair("normal", { weights: ["700", "900"], subsets: ["latin"] });
const { fontFamily: serifItalic } = loadPlayfair("italic", { weights: ["700"], subsets: ["latin"] });
const { fontFamily: typewriter } = loadElite("normal", { weights: ["400"], subsets: ["latin"] });
const { fontFamily: mapFont } = loadOldStd("normal", { weights: ["400", "700"], subsets: ["latin"] });

const C = {
  paper: "#E7D7B1",
  card: "#F3EAD3",
  ink: "#3A2A1B",
  inkSoft: "#6B5640",
  stamp: "#A8282A",
  photo: "#C9B08A",
  dark: "#2B2119",
};

const rnd = (n: number) => {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

// ---------- film look ----------
const FilmDefs: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={0} height={0} style={{ position: "absolute" }}>
      <defs>
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 24} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.2  0 0 0 0 0.15  0 0 0 0 0.1  0 0 0 0.22 0" />
        </filter>
        <filter id="paperTex">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves={4} seed={5} />
          <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.18  0 0 0 0.28 0" />
        </filter>
        <filter id="inky">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves={1} seed={3} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale={2.5} />
        </filter>
        <filter id="stampTex" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves={2} seed={11} result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -2.2 0 0 0 1.75" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" />
        </filter>
        <pattern id="engrave" width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
          <line x1={0} y1={0} x2={0} y2={7} stroke={C.ink} strokeWidth={1.6} />
        </pattern>
        <pattern id="engraveDense" width={5} height={5} patternUnits="userSpaceOnUse" patternTransform="rotate(40)">
          <line x1={0} y1={0} x2={0} y2={5} stroke={C.ink} strokeWidth={1.8} />
        </pattern>
        <radialGradient id="vignette" cx="50%" cy="50%" r="75%">
          <stop offset="55%" stopColor="#000" stopOpacity={0} />
          <stop offset="100%" stopColor="#1A120A" stopOpacity={0.7} />
        </radialGradient>
      </defs>
    </svg>
  );
};

const Paper: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.paper }}>
    <svg width="100%" height="100%">
      <rect width="100%" height="100%" filter="url(#paperTex)" />
      <circle cx={300} cy={850} r={220} fill="#B8935A" opacity={0.12} />
      <circle cx={1650} cy={200} r={160} fill="#B8935A" opacity={0.1} />
    </svg>
  </AbsoluteFill>
);

const FilmOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const flicker = 0.04 + rnd(frame) * 0.07;
  const scratchX = rnd(Math.floor(frame / 5) + 3) * 1920;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <rect width="100%" height="100%" filter="url(#grain)" />
        <rect width="100%" height="100%" fill="url(#vignette)" />
        {rnd(frame + 9) > 0.6 ? <line x1={scratchX} y1={0} x2={scratchX + 6} y2={1080} stroke="#FFF7E0" strokeWidth={1.5} opacity={0.35} /> : null}
      </svg>
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: flicker }} />
    </AbsoluteFill>
  );
};

/** Gentle gate weave: the whole picture drifts by a pixel or two. */
const Weave: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ translate: `${(rnd(frame * 0.7) - 0.5) * 3}px ${(rnd(frame * 1.3) - 0.5) * 4}px` }}>
      {children}
    </AbsoluteFill>
  );
};

/** Typewriter text revealed character by character from time `at`. */
const Typed: React.FC<{
  t: number;
  at: number;
  text: string;
  cps?: number;
  size?: number;
  color?: string;
  style?: React.CSSProperties;
}> = ({ t, at, text, cps = 22, size = 40, color = C.ink, style }) => {
  const n = Math.max(0, Math.min(text.length, Math.floor((t - at) * cps)));
  if (t < at) return null;
  return (
    <div style={{ fontFamily: typewriter, fontSize: size, color, whiteSpace: "pre", ...style }}>
      {text.slice(0, n)}
      {n < text.length ? <span style={{ opacity: 0.6 }}>|</span> : null}
    </div>
  );
};

const Stamp: React.FC<{
  t: number;
  at: number;
  text: string;
  x: number;
  y: number;
  rotate?: number;
  size?: number;
}> = ({ t, at, text, x, y, rotate = -9, size = 64 }) => {
  if (t < at) return null;
  const p = ramp(t, at, at + 0.12, (n) => n);
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        rotate: `${rotate}deg`,
        scale: `${2.2 - 1.2 * p}`,
        opacity: 0.35 + 0.55 * p,
        filter: "url(#stampTex)",
      }}
    >
      <div
        style={{
          border: `7px double ${C.stamp}`,
          padding: "6px 26px",
          fontFamily: serif,
          fontWeight: 900,
          fontSize: size,
          letterSpacing: "0.08em",
          color: C.stamp,
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </div>
  );
};

const Shadowed: React.FC<{ style: React.CSSProperties; children: React.ReactNode }> = ({ style, children }) => (
  <div style={{ position: "absolute", boxShadow: "10px 14px 26px rgba(40,25,10,0.45)", ...style }}>{children}</div>
);

const OldMap: React.FC<{ alps?: number; labelAlps?: number; scale: number }> = ({ alps = 0, labelAlps = 0, scale }) => (
  <svg width={MAP_W * scale} height={MAP_H * scale} viewBox={`-20 -20 ${MAP_W + 40} ${MAP_H + 40}`} style={{ overflow: "visible" }}>
    <defs>
      <clipPath id="swissClipC">
        <path d={SWISS_PATH} />
      </clipPath>
      <clipPath id="alpsWipe">
        <rect x={-20} y={MAP_H * (1 - alps) - 20} width={MAP_W + 40} height={MAP_H + 40} />
      </clipPath>
    </defs>
    <path d={SWISS_PATH} fill="none" stroke={C.ink} strokeWidth={14} opacity={0.12} transform="translate(6 8)" />
    <path d={SWISS_PATH} fill="#EFE2C2" stroke={C.ink} strokeWidth={4} filter="url(#inky)" />
    <g clipPath="url(#swissClipC)">
      <path d={SWISS_PATH} fill="url(#engrave)" opacity={0.18} />
      <path d={SWISS_PATH} fill="none" stroke={C.ink} strokeWidth={26} opacity={0.12} />
    </g>
    <g clipPath="url(#swissClipC)">
      <g clipPath="url(#alpsWipe)">
        <path d={ALPS_PATH} fill="url(#engraveDense)" opacity={0.85} />
      </g>
    </g>
    <text x={MAP_W * 0.5} y={MAP_H * 0.42} textAnchor="middle" fontFamily={mapFont} fontWeight={700} fontSize={40} letterSpacing="0.28em" fill={C.ink}>
      HELVETIA
    </text>
    {labelAlps > 0 ? (
      <text
        x={MAP_W * 0.55}
        y={MAP_H * 0.75}
        textAnchor="middle"
        fontFamily={serifItalic}
        fontStyle="italic"
        fontWeight={700}
        fontSize={64}
        fill={C.stamp}
        opacity={labelAlps}
        stroke={C.card}
        strokeWidth={8}
        paintOrder="stroke"
      >
        The Alps
      </text>
    ) : null}
    {/* compass rose */}
    <g transform={`translate(${MAP_W - 40} ${MAP_H - 30})`} stroke={C.ink} fill={C.ink}>
      <circle r={34} fill="none" strokeWidth={2} />
      <path d="M0,-48 L8,0 L0,48 L-8,0 Z" />
      <path d="M-48,0 L0,-6 L48,0 L0,6 Z" opacity={0.6} />
      <text y={-56} textAnchor="middle" fontFamily={mapFont} fontSize={22} stroke="none">
        N
      </text>
    </g>
  </svg>
);

// ---------- scenes ----------
const SceneInventory: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const push = 1 + 0.05 * ramp(t, 0, 3.5, (n) => n);
  return (
    <AbsoluteFill style={{ scale: `${push}` }}>
      <div style={{ position: "absolute", left: 70, top: 250, opacity: ramp(t, 0, 0.3) }}>
        <OldMap scale={1.08} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 120,
          top: 900,
          fontFamily: serifItalic,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 44,
          color: C.inkSoft,
          opacity: ramp(t, B.sea + 0.3, B.sea + 0.6),
        }}
      >
        — no coastline —
      </div>
      <Shadowed
        style={{
          left: 1110,
          top: 170,
          width: 690,
          height: 700,
          backgroundColor: C.card,
          rotate: "2.5deg",
          translate: `${(1 - ramp(t, 0.0, 0.35)) * 900}px 0px`,
          backgroundImage: "repeating-linear-gradient(#F3EAD3 0 58px, #B9C9D6 58px 60px)",
          padding: "40px 50px",
        }}
      >
        <div style={{ height: 6, backgroundColor: C.stamp, opacity: 0.7, marginBottom: 18 }} />
        <Typed t={t} at={0.15} text="INVENTORY No. 1" size={34} color={C.inkSoft} cps={30} />
        <Typed t={t} at={0.2} text="NATURAL RESOURCES" size={46} cps={30} style={{ marginTop: 12 }} />
        <Typed t={t} at={0.75} text="1.  Oil ........" size={50} cps={26} style={{ marginTop: 56 }} />
        <Typed t={t} at={2.05} text="2.  Sea ........" size={50} cps={26} style={{ marginTop: 50 }} />
        <Typed t={t} at={3.0} text="3.  Gold ......." size={50} cps={26} style={{ marginTop: 50 }} />
      </Shadowed>
      <Stamp t={t} at={B.oil} text="NONE" x={1490} y={345} rotate={-10} />
      <Stamp t={t} at={B.sea} text="NONE" x={1500} y={462} rotate={-6} />
    </AbsoluteFill>
  );
};

const SceneNewspaper: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const drop = ramp(t, 3.5, 3.75, springy);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ backgroundColor: C.dark, opacity: 0.25 }} />
      <Shadowed
        style={{
          left: 360,
          top: 120,
          width: 1200,
          height: 840,
          backgroundColor: "#EDE3CB",
          rotate: `${-3 + (1 - drop) * -10}deg`,
          scale: `${1.4 - 0.4 * drop}`,
          opacity: drop,
          padding: "36px 60px",
        }}
      >
        <div style={{ fontFamily: mapFont, fontWeight: 700, fontSize: 56, textAlign: "center", letterSpacing: "0.12em", color: C.ink }}>
          THE ALPINE GAZETTE
        </div>
        <div style={{ borderTop: `3px solid ${C.ink}`, borderBottom: `1px solid ${C.ink}`, height: 8, margin: "10px 0 24px" }} />
        <div style={{ display: "flex", gap: 30, justifyContent: "center", height: 220, overflow: "hidden" }}>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 900,
              fontSize: 150,
              color: C.ink,
              lineHeight: 1,
              translate: `0px ${(1 - ramp(t, B.gold, B.gold + 0.2)) * 230}px`,
            }}
          >
            GOLD
          </div>
          <div
            style={{
              fontFamily: serif,
              fontWeight: 900,
              fontSize: 150,
              color: C.stamp,
              lineHeight: 1,
              translate: `0px ${(1 - ramp(t, B.mines, B.mines + 0.2)) * 230}px`,
            }}
          >
            MINES?
          </div>
        </div>
        <div style={{ display: "flex", gap: 34, marginTop: 30 }}>
          {[0, 1, 2, 3].map((col) => (
            <div key={col} style={{ flex: 1 }}>
              {col === 1 ? (
                <svg width="100%" height={260} viewBox="0 0 240 260">
                  <rect x={4} y={4} width={232} height={252} fill="url(#engrave)" stroke={C.ink} strokeWidth={3} />
                  <path d="M60,200 L180,70 M180,200 L60,70" stroke={C.ink} strokeWidth={12} strokeLinecap="round" />
                  <path d="M150,60 Q190,50 205,90 M90,60 Q50,50 35,90" stroke={C.ink} strokeWidth={14} fill="none" strokeLinecap="round" />
                </svg>
              ) : null}
              {Array.from({ length: col === 1 ? 4 : 11 }, (_, i) => (
                <div key={i} style={{ height: 9, backgroundColor: C.inkSoft, opacity: 0.45, margin: "13px 0", width: `${80 + rnd(col * 20 + i) * 20}%` }} />
              ))}
            </div>
          ))}
        </div>
      </Shadowed>
    </AbsoluteFill>
  );
};

const ScenePhoto: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const drop = ramp(t, 5.06, 5.35, springy);
  const kb = 1 + 0.08 * ramp(t, 5.06, 8.4, (n) => n);
  const flow = (t * 90) % 40;
  const glint = ramp(t, B.flakes, B.flakes + 0.2, springy) * (1 - ramp(t, 7.6, 8.2));
  return (
    <AbsoluteFill>
      <Shadowed
        style={{
          left: 260,
          top: 90,
          width: 1400,
          height: 860,
          backgroundColor: "#F4EEDF",
          padding: 34,
          paddingBottom: 110,
          rotate: `${2 + (1 - drop) * 8}deg`,
          scale: `${1.25 - 0.25 * drop}`,
          opacity: drop,
        }}
      >
        <div style={{ width: "100%", height: "100%", overflow: "hidden", backgroundColor: C.photo, filter: "sepia(0.6) contrast(1.05)" }}>
          <svg viewBox="0 0 1332 716" width="100%" height="100%" style={{ scale: `${kb}` }}>
            <rect width={1332} height={716} fill="#D9C39A" />
            {/* far ridges */}
            <path d="M0,360 L160,180 L300,300 L470,110 L640,290 L820,140 L1000,300 L1160,170 L1332,320 L1332,716 L0,716 Z" fill="#A88E66" />
            <path d="M0,360 L160,180 L300,300 L470,110 L640,290 L820,140 L1000,300 L1160,170 L1332,320 L1332,716 L0,716 Z" fill="url(#engrave)" opacity={0.35} />
            <path d="M0,470 L220,330 L420,440 L640,300 L900,450 L1120,340 L1332,440 L1332,716 L0,716 Z" fill="#7E6646" />
            {/* stream */}
            <path d="M0,560 Q400,520 700,580 T1332,560 L1332,660 Q900,690 600,650 T0,660 Z" fill="#E8DCC0" />
            {Array.from({ length: 10 }, (_, i) => (
              <line key={i} x1={((i * 150 + flow * 3) % 1500) - 100} y1={598 + (i % 3) * 18} x2={((i * 150 + flow * 3) % 1500) - 40} y2={598 + (i % 3) * 18} stroke="#FFF9EC" strokeWidth={4} opacity={0.8} />
            ))}
            {/* distant prospectors */}
            {[220, 1080].map((x, i) => (
              <g key={i} transform={`translate(${x} 560) scale(0.45)`} fill={C.dark} opacity={ramp(t, 5.3 + i * 0.12, 5.5 + i * 0.12)}>
                <circle cx={0} cy={-120} r={20} />
                <path d="M-18,-100 L18,-100 L24,-20 L-24,-20 Z" />
                <path d="M-30,-128 L30,-128 L18,-142 L-18,-142 Z" />
              </g>
            ))}
            {/* main prospector, crouched, panning */}
            <g transform="translate(640 640)" fill={C.dark}>
              <circle cx={0} cy={-200} r={34} />
              <path d="M-60,-212 L60,-212 L36,-238 L-36,-238 Z" />
              <path d="M-36,-168 Q0,-180 40,-160 L60,-60 L-50,-60 Z" />
              <path d="M-50,-60 L-90,0 L-60,8 L-20,-50 Z M50,-60 L90,0 L60,8 L20,-50 Z" />
              <g transform={`translate(110 -70) rotate(${t > B.pan ? Math.sin(t * 22) * 6 : 0})`}>
                <ellipse cx={0} cy={0} rx={90} ry={22} />
                {[-30, 5, 35].map((fx, i) => (
                  <g key={i} transform={`translate(${fx} -6) scale(${glint})`}>
                    <path d="M0,-16 L3,-3 L16,0 L3,3 L0,16 L-3,3 L-16,0 L-3,-3 Z" fill="#FFF3C4" />
                  </g>
                ))}
              </g>
              <path d="M40,-150 L100,-80" stroke={C.dark} strokeWidth={22} strokeLinecap="round" />
            </g>
          </svg>
        </div>
        <div style={{ position: "absolute", left: 40, bottom: 30, height: 60 }}>
          <Typed t={t} at={B.mountainWord} text="Prospectors panning a mountain stream." size={40} cps={30} color={C.inkSoft} />
        </div>
      </Shadowed>
    </AbsoluteFill>
  );
};

const SceneSpecimen: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const slide = ramp(t, 8.4, 8.65, springy);
  return (
    <AbsoluteFill>
      <Shadowed
        style={{
          left: 330,
          top: 230,
          width: 1260,
          height: 560,
          backgroundColor: C.card,
          rotate: "-1.5deg",
          translate: `0px ${(1 - slide) * 700}px`,
          border: `3px solid ${C.ink}`,
          padding: "40px 60px",
          display: "flex",
          gap: 60,
        }}
      >
        <svg width={260} height={460} viewBox="0 0 260 460">
          <rect x={90} y={20} width={80} height={40} fill="#8C6B4A" stroke={C.ink} strokeWidth={4} />
          <path d="M70,60 L190,60 L190,410 Q190,440 160,440 L100,440 Q70,440 70,410 Z" fill="#F7F3EA" fillOpacity={0.5} stroke={C.ink} strokeWidth={4} />
          <path d="M84,90 L84,400" stroke="#FFFFFF" strokeWidth={8} opacity={0.6} />
          {[[120, 425], [140, 428], [132, 420]].map(([x, y], i) => (
            <path key={i} transform={`translate(${x} ${y})`} d="M0,-5 L2,-2 L5,0 L2,2 L0,5 L-2,2 L-5,0 L-2,-2 Z" fill="#C9962A" />
          ))}
        </svg>
        <div style={{ flex: 1 }}>
          <Typed t={t} at={8.5} text="SPECIMEN" size={36} color={C.inkSoft} cps={40} />
          <Typed t={t} at={8.6} text="Swiss gold, river-panned" size={50} cps={40} style={{ marginTop: 16 }} />
          <Typed t={t} at={8.85} text="Quantity:  a pinch" size={50} cps={40} style={{ marginTop: 30 }} />
        </div>
      </Shadowed>
      <Stamp t={t} at={9.05} text="THAT'S ABOUT IT" x={760} y={640} rotate={-7} size={70} />
    </AbsoluteFill>
  );
};

const SceneMountains: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  const layers = [
    { d: "M0,520 L180,300 L330,420 L520,220 L700,380 L900,200 L1100,360 L1300,180 L1500,340 L1700,240 L1920,400 L1920,1080 L0,1080 Z", at: 10.0, fill: "#BFA77E", par: 0.4 },
    { d: "M0,640 L240,420 L460,560 L700,360 L960,540 L1200,380 L1460,560 L1700,420 L1920,560 L1920,1080 L0,1080 Z", at: 10.35, fill: "#9A7F57", par: 0.7 },
    { d: "M0,800 L300,560 L560,720 L880,520 L1180,740 L1480,560 L1920,780 L1920,1080 L0,1080 Z", at: 10.7, fill: "#6E5639", par: 1 },
  ];
  return (
    <AbsoluteFill>
      <svg width={1920} height={1080} style={{ position: "absolute" }}>
        {layers.map((L, i) => {
          const rise = ramp(t, L.at, L.at + 0.6, springy);
          return (
            <g key={i} transform={`translate(${-(t - 10) * 18 * L.par} ${(1 - rise) * 700})`}>
              <path d={L.d} fill={L.fill} />
              <path d={L.d} fill="url(#engrave)" opacity={0.45} />
              <path d={L.d} fill="none" stroke={C.ink} strokeWidth={3} />
            </g>
          );
        })}
      </svg>
      <div style={{ position: "absolute", left: 140, top: 110 }}>
        <Typed t={t} at={10.0} text="MOST OF THE COUNTRY IS" size={40} cps={34} color={C.ink} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 130,
          top: 160,
          fontFamily: serifItalic,
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: 150,
          color: C.ink,
          opacity: ramp(t, B.mountains, B.mountains + 0.25),
          translate: `0px ${(1 - ramp(t, B.mountains, B.mountains + 0.3)) * 30}px`,
        }}
      >
        Mountains.
      </div>
    </AbsoluteFill>
  );
};

const SceneAlps: React.FC<{ start: number }> = ({ start }) => {
  const t = useT(start);
  return (
    <AbsoluteFill style={{ scale: `${1 + 0.04 * ramp(t, 12.1, 14.8, (n) => n)}` }}>
      <div style={{ position: "absolute", left: 90, top: 150, opacity: ramp(t, 12.1, 12.3) }}>
        <OldMap scale={1.35} alps={ramp(t, 12.25, 13.4, (n) => n)} labelAlps={ramp(t, B.alps, B.alps + 0.3)} />
      </div>
      <Shadowed
        style={{
          left: 1340,
          top: 700,
          width: 470,
          padding: "22px 30px",
          backgroundColor: C.card,
          border: `2px solid ${C.ink}`,
          rotate: "1.5deg",
          opacity: ramp(t, 12.15, 12.35),
        }}
      >
        <div style={{ fontFamily: mapFont, fontWeight: 700, fontSize: 28, letterSpacing: "0.2em", color: C.ink }}>LEGEND</div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 12 }}>
          <svg width={60} height={40}>
            <rect width={60} height={40} fill="url(#engraveDense)" stroke={C.ink} strokeWidth={2} />
          </svg>
          <Typed t={t} at={B.alps} text="Alpine territory" size={34} cps={30} />
        </div>
      </Shadowed>
      <Stamp t={t} at={B.sixty} text="≈ 60 %" x={1420} y={330} rotate={-8} size={120} />
    </AbsoluteFill>
  );
};

const ARCHIVE_SCENES = [
  { name: "Inventory card", from: 0, to: 3.5, Comp: SceneInventory },
  { name: "Gazette", from: 3.5, to: 5.06, Comp: SceneNewspaper },
  { name: "Prospector photo", from: 5.06, to: 8.4, Comp: ScenePhoto },
  { name: "Specimen", from: 8.4, to: 9.95, Comp: SceneSpecimen },
  { name: "Engraved mountains", from: 9.95, to: 12.1, Comp: SceneMountains },
  { name: "Map of the Alps", from: 12.1, to: B.end, Comp: SceneAlps },
];

const typeKeys = (from: number, to: number, cps: number, label: string): Sfx[] =>
  Array.from({ length: Math.floor((to - from) * (cps / 3)) }, (_, i) => ({
    name: `${label} key ${i + 1}`,
    at: from + (i * 3) / cps + rnd(i + from) * 0.03,
    src: "key.wav",
    volume: 0.28,
  }));

const SFX: Sfx[] = [
  { name: "Projector", at: 0, src: "projector.wav", volume: 0.18 },
  { name: "Card slides in", at: 0.0, src: "https://remotion.media/page-turn.wav", volume: 0.45 },
  ...typeKeys(0.2, 0.9, 30, "Header"),
  ...typeKeys(0.75, 1.2, 26, "Oil line"),
  { name: "Stamp oil", at: B.oil, src: "thud.wav", volume: 0.9 },
  ...typeKeys(2.05, 2.55, 26, "Sea line"),
  { name: "Stamp sea", at: B.sea, src: "thud.wav", volume: 0.9 },
  ...typeKeys(3.0, 3.45, 26, "Gold line"),
  { name: "Newspaper drop", at: 3.5, src: "https://remotion.media/page-turn.wav", volume: 0.5 },
  { name: "Headline GOLD", at: B.gold, src: "https://remotion.media/shutter-old.wav", volume: 0.25 },
  { name: "Headline MINES", at: B.mines, src: "thud.wav", volume: 0.45 },
  { name: "Photo drop", at: 5.06, src: "https://remotion.media/shutter-old.wav", volume: 0.5 },
  { name: "Stream", at: 5.15, src: "water.wav", volume: 0.3 },
  { name: "Gold glint", at: B.flakes, src: "sparkle.wav", volume: 0.5 },
  ...typeKeys(B.mountainWord, B.mountainWord + 1.2, 30, "Caption"),
  { name: "Specimen card", at: 8.4, src: "https://remotion.media/page-turn.wav", volume: 0.45 },
  ...typeKeys(8.5, 9.0, 40, "Specimen"),
  { name: "Stamp that's it", at: 9.05, src: "thud.wav", volume: 0.9 },
  { name: "Mountains rumble", at: 10.0, src: "rumble.wav", volume: 0.55 },
  { name: "Mountains rumble 2", at: 10.6, src: "rumble.wav", volume: 0.45 },
  ...typeKeys(10.0, 10.65, 34, "Mountains"),
  { name: "Map paper", at: 12.1, src: "https://remotion.media/page-turn.wav", volume: 0.4 },
  { name: "Stamp 60", at: B.sixty, src: "thud.wav", volume: 0.9 },
  ...typeKeys(B.alps, B.alps + 0.5, 30, "Legend"),
];

export const StyleArchive: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill>
      <FilmDefs />
      <Weave>
        <Paper />
        {ARCHIVE_SCENES.map(({ name, from, to, Comp }) => (
          <Sequence key={name} name={name} from={Math.round(from * fps)} durationInFrames={Math.round((to - from) * fps)}>
            <Comp start={from} />
          </Sequence>
        ))}
      </Weave>
      <FilmOverlay />
      <SoundLayer items={SFX} />
    </AbsoluteFill>
  );
};
