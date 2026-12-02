import React from "react";
import {
  Arrow, Bean, BigX, Building, Bulb, C, CH, Calendar, Check, Crate, Doc, EuropeMap, FONT, Flask, Floor, Gear, Ground, LW, Label, MedBox, Mountains, Padlock, Pie, Pill, PocketWatch, S, Sign, Sky, Sparkle, Stage,
  SceneDef, SceneProps, W, armTo, leftArmTo, pop, ramp, springy, useT, DING, PAGE, WHOOSH, RAINBOW, Coin,
} from "./kit";

const GENEVA = { x: CH.x - 150, y: CH.y + 55 };
const BASEL = { x: CH.x - 40, y: CH.y - 90 };

const Beard: React.FC = () => <path d="M-52,-290 Q-40,-200 0,-196 Q40,-200 52,-290 Q30,-262 0,-262 Q-30,-262 -52,-290 Z" fill="#3A3A3A" stroke={C.line} strokeWidth={4} />;

// ---- 76-78: watches; Geneva 1500s; Calvin (164.78) ----
const b76 = { s: 164.78, watches: W("watches", 164.78), y1500: W("1500s", 167.46), geneva: W("geneva", 169.3), strict: W("strict", 169.3), calvin: W("calvin", 169.3) };
const Geneva: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const city = t > b76.y1500 - 0.15;
  return (
    <Stage t={t} from={b76.s} to={174.94}>
      {!city ? (
        <>
          <rect width={1920} height={1080} fill="#F4E9D2" />
          <PocketWatch x={960} y={560} s={2.6} time={t * 0.3} p={pop(t, b76.watches - 0.4, 0.5)} />
          <Label x={960} y={160} size={80} p={pop(t, b76.watches)}>watches</Label>
        </>
      ) : (
        <>
          <Sky />
          <path d="M0,700 L1920,700 L1920,1080 L0,1080 Z" fill={C.sea} />
          <path d="M0,700 Q960,670 1920,700" stroke={C.line} strokeWidth={LW} fill="none" />
          {[200, 380, 560, 1300, 1500].map((x, i) => (
            <Building key={i} x={x} y={700} w={150} h={200 + (i % 3) * 60} color={["#E8D7B0", "#D9C39A", "#EADFC6"][i % 3]} />
          ))}
          <g transform="translate(900 700)">
            <rect x={-140} y={-420} width={280} height={420} fill="#CDBB98" stroke={C.line} strokeWidth={LW} />
            <path d="M-140,-420 L0,-560 L140,-420 Z" fill="#7D8A5E" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
            <path d="M-40,0 L-40,-120 Q0,-170 40,-120 L40,0" fill={C.woodDark} stroke={C.line} strokeWidth={5} />
          </g>
          <Calendar x={260} y={250} big="1500s" p={pop(t, b76.y1500)} />
          <Label x={900} y={110} size={80} p={pop(t, b76.geneva)}>GENEVA</Label>
          <Label x={1500} y={200} size={56} p={pop(t, b76.strict)} color={C.red}>very strict.</Label>
          <g opacity={pop(t, b76.calvin)}>
            <Bean id="calvin" x={1200} y={980} s={0.9} t={t} hat="skullcap" outfit="suit" mood="sad" rightArm={armTo(150, -300)}>
              <Beard />
            </Bean>
          </g>
          <Label x={1200} y={580} size={46} p={pop(t, b76.calvin)}>John Calvin</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 79-80: showing off frowned upon; jewelry banned (174.94) ----
const b79 = { s: 174.94, frown: W("frowned", 174.94), jewel: W("jewelry", 177.08), banned: W("banned", 177.08) };
const Banned: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b79.s} to={179.78}>
      <Sky />
      <Ground y={860} flat color="#C9C3B5" />
      <Bean id="show" x={560} y={900} s={0.9} t={t} hat="crown" mood={t > b79.frown ? "shock" : "smile"} leftArm={leftArmTo(-120, -250)} rightArm={armTo(120, -250)}>
        <path d="M-40,-250 Q0,-210 40,-250" stroke={C.gold} strokeWidth={10} fill="none" />
        <circle cx={0} cy={-218} r={14} fill={C.red} stroke={C.line} strokeWidth={4} />
      </Bean>
      <g transform="translate(1100 900) scale(-1 1)">
        <Bean id="calvin2" x={0} y={0} s={0.9} t={t} hat="skullcap" outfit="suit" mood="sad" rightArm={armTo(140, -320)}>
          <Beard />
        </Bean>
      </g>
      <Label x={560} y={300} size={60} p={pop(t, b79.frown)}>showing off? frowned upon.</Label>
      <Sign x={1500} y={560} w={380} h={300} text="" p={pop(t, b79.banned, 0.35)} post />
      {pop(t, b79.banned) > 0 ? (
        <g transform={`translate(1500 560) scale(${pop(t, b79.banned, 0.35)})`}>
          <circle r={70} fill="none" stroke={C.gold} strokeWidth={20} />
          <circle cx={0} cy={-80} r={22} fill={C.sea} stroke={C.line} strokeWidth={5} />
          <circle r={110} fill="none" stroke={C.red} strokeWidth={22} />
          <path d="M-78,-78 L78,78" stroke={C.red} strokeWidth={22} />
        </g>
      ) : null}
      <Label x={1500} y={300} size={64} p={pop(t, b79.jewel)} color={C.red}>jewelry: BANNED</Label>
    </Stage>
  );
};

// ---- 81-83: goldsmith, job illegal, awkward (179.78) ----
const b81 = { s: 179.78, gold: W("goldsmith", 179.78), illegal: W("illegal", 182.4), awk: W("awkward", 185.16) };
const Bench: React.FC = () => (
  <g>
    <rect x={700} y={720} width={760} height={50} fill={C.wood} stroke={C.line} strokeWidth={LW} />
    <rect x={740} y={770} width={40} height={210} fill={C.woodDark} stroke={C.line} strokeWidth={5} />
    <rect x={1380} y={770} width={40} height={210} fill={C.woodDark} stroke={C.line} strokeWidth={5} />
  </g>
);
const Goldsmith: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b81.s} to={186.68}>
      <Floor y={940} />
      <Bench />
      <Bean id="smith" x={520} y={980} s={0.95} t={t} hat="beret" outfit="apron" mustache sweat={t > b81.awk} mood={t > b81.illegal ? "shock" : "smile"} rightArm={armTo(220, -230)} />
      <circle cx={900} cy={700} r={30} fill="none" stroke={C.gold} strokeWidth={12} />
      <path d="M1000,710 Q1080,650 1160,710" stroke={C.gold} strokeWidth={10} fill="none" />
      <circle cx={1080} cy={690} r={14} fill={C.red} stroke={C.line} strokeWidth={4} />
      <g transform={`translate(1100 560) rotate(-12) scale(${pop(t, b81.illegal, 0.2) * (1 + (1 - ramp(t, b81.illegal, b81.illegal + 0.15)) * 0.8)})`} opacity={ramp(t, b81.illegal, b81.illegal + 0.05)}>
        <rect x={-220} y={-60} width={440} height={120} rx={10} fill="none" stroke={C.red} strokeWidth={12} />
        <text y={34} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={90} fill={C.red}>ILLEGAL</text>
      </g>
      <Label x={520} y={220} size={60} p={pop(t, b81.gold)}>a goldsmith in Geneva</Label>
      <Label x={1500} y={300} size={80} p={pop(t, b81.awk)}>awkward.</Label>
    </Stage>
  );
};

// ---- 84-88: but a watch was useful -> tiny tools to tiny gears (186.68) ----
const b84 = { s: 186.68, deco: W("decoration", 186.68), useful: W("useful", 189.04), story: W("story", 191.32), tiny: W("tiny", 192.8), gears: W("gears", 192.8) };
const Gears: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const bench = t > b84.story - 0.1;
  return (
    <Stage t={t} from={b84.s} to={197.46}>
      {!bench ? (
        <>
          <rect width={1920} height={1080} fill="#F4E9D2" />
          <PocketWatch x={760} y={560} s={2.2} time={t * 0.3} />
          <Label x={1400} y={420} size={60} p={pop(t, b84.deco)}>just decoration?</Label>
          <Check x={1400} y={580} s={1.2} p={pop(t, b84.useful)} />
          <Label x={1400} y={720} size={70} p={pop(t, b84.useful)} color={C.red}>useful!</Label>
        </>
      ) : (
        <>
          <Floor y={940} />
          <Bench />
          <Bean id="smith2" x={520} y={980} s={0.95} t={t} hat="beret" outfit="apron" mustache mood="smile" rightArm={armTo(260, -250)}>
            <circle cx={32} cy={-321} r={20} fill="#BFE3EE" fillOpacity={0.6} stroke={C.line} strokeWidth={5} opacity={pop(t, b84.tiny)} />
          </Bean>
          <Gear x={980} y={660} s={0.7} spin={t * 60} p={pop(t, b84.gears)} />
          <Gear x={1090} y={620} s={0.45} spin={-t * 95} color={C.gold} p={pop(t, b84.gears + 0.1)} />
          <Gear x={1180} y={680} s={0.35} spin={t * 120} p={pop(t, b84.gears + 0.2)} />
          <Label x={960} y={220} size={56} p={pop(t, b84.story)}>(so the story goes)</Label>
          <Label x={1300} y={420} size={66} p={pop(t, b84.gears)} color={C.red}>tiny gears</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 89-91: refugees from France; watchmaking spreads through the valleys (197.46) ----
const b89 = { s: 197.46, ref: W("refugees", 197.46), france: W("france", 197.46), know: W("know", 197.46), spread: W("spread", 204.5), valleys: W("valleys", 204.5) };
const Refugees: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const walk = ramp(t, b89.ref, b89.know + 0.5, (n) => n);
  const routeD = `M380,600 C520,600 620,${GENEVA.y + 40} ${GENEVA.x},${GENEVA.y}`;
  const spots: [number, number][] = [[-110, 20], [-70, -20], [-30, -50], [20, -60], [60, -40], [-150, 40]];
  return (
    <Stage t={t} from={b89.s} to={207.44} zoom={[1.25, 1.35]} origin={`${CH.x - 100}px ${CH.y}px`}>
      <EuropeMap>
        <Arrow d={routeD} p={walk} dashed w={8} />
        {[0, 1, 2].map((i) => {
          const k = Math.max(0, walk - i * 0.08);
          return (
            <g key={i} transform={`translate(${380 + (GENEVA.x - 380) * k} ${600 + (GENEVA.y - 600) * k}) scale(0.22)`} opacity={k > 0 && k < 0.98 ? 1 : 0}>
              <Bean id={`ref${i}`} x={0} y={0} t={t} hat="skullcap" legs={t * 2 + i} rightArm={armTo(90, -150)}>
                <rect x={60} y={-170} width={90} height={70} rx={10} fill={C.wood} stroke={C.line} strokeWidth={5} />
              </Bean>
            </g>
          );
        })}
        <circle cx={GENEVA.x} cy={GENEVA.y} r={10} fill={C.red} stroke={C.line} strokeWidth={4} />
        <Label x={GENEVA.x - 30} y={GENEVA.y + 50} size={30} p={pop(t, b89.ref)} color={C.white} rotate={0}>Geneva</Label>
        {spots.map(([dx, dy], i) => (
          <PocketWatch key={i} x={CH.x + dx} y={CH.y + dy} s={0.16} time={t * 0.5} p={pop(t, b89.valleys + i * 0.1)} />
        ))}
      </EuropeMap>
      <Label x={480} y={300} size={44} p={pop(t, b89.ref)} color={C.white}>refugees from France</Label>
      <Label x={1220} y={300} size={44} p={pop(t, b89.spread)} color={C.white}>spreading through the valleys</Label>
    </Stage>
  );
};

// ---- 92-97: why a watch is the perfect product (207.44) ----
const b92 = { s: 207.44, perfect: W("perfect", 209.64), metal: W("metal", 214.3), light: W("light", 216.86), ship: W("ship", 217.84), value: W("value", 220.08), skill: W("skill", 220.08) };
const WhyWatch: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const phase = t < b92.light - 0.15 ? 0 : t < b92.value - 0.15 ? 1 : 2;
  const cross = ramp(t, b92.ship, b92.ship + 2, (n) => n);
  return (
    <Stage t={t} from={b92.s} to={224.76}>
      <Sky />
      {phase === 0 ? (
        <>
          <Ground y={860} flat color="#C9C3B5" />
          <rect x={760} y={640} width={400} height={220} fill={C.white} stroke={C.line} strokeWidth={LW} />
          <PocketWatch x={960} y={500} s={1.2} time={t * 0.3} p={pop(t, b92.s + 0.3)} />
          <Label x={960} y={200} size={70} p={pop(t, b92.perfect)}>the perfect product</Label>
          <Label x={1500} y={500} size={54} p={pop(t, b92.metal)} color={C.red}>almost no metal</Label>
          {Array.from({ length: 6 }, (_, i) => (
            <Sparkle key={i} x={820 + (i * 61) % 300} y={360 + (i * 43) % 200} s={pop(t, b92.perfect + i * 0.08) * (1 + Math.sin(t * 6 + i) * 0.3)} />
          ))}
        </>
      ) : phase === 1 ? (
        <>
          <Mountains base={860} scale={1.1} />
          <Ground y={860} />
          <g transform={`translate(${-200 + cross * 2300} ${860 - Math.sin(cross * Math.PI * 3) * 120})`}>
            <Bean id="carry" x={0} y={0} s={0.55} t={t} hat="alpine" mustache legs={t * 2.5} rightArm={armTo(80, -260)}>
              <rect x={30} y={-330} width={110} height={90} rx={10} fill={C.wood} stroke={C.line} strokeWidth={5} />
              <PocketWatch x={85} y={-300} s={0.25} />
            </Bean>
          </g>
          <Label x={500} y={250} size={66} p={pop(t, b92.light)}>light</Label>
          <Label x={1300} y={250} size={60} p={pop(t, b92.ship)}>easy to carry over mountains</Label>
        </>
      ) : (
        <>
          <Ground y={900} flat color="#C9C3B5" />
          <Pie x={760} y={520} r={260} frac={0.92 * ramp(t, b92.value, b92.skill + 0.4)} color={C.gold} rest="#9AA3AA" />
          <Label x={1400} y={420} size={70} p={pop(t, b92.value)}>where's the value?</Label>
          <Label x={1400} y={540} size={80} p={pop(t, b92.skill)} color={C.red}>the SKILL inside</Label>
          <Label x={1400} y={620} size={40} p={pop(t, b92.skill + 0.3)}>(the metal is the grey sliver)</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 98-101: Basel on the Rhine; silk ribbons need dyes (224.76) ----
const b98 = { s: 224.76, basel: W("basel", 224.76), rhine: W("rhine", 226.28), silk: W("silk", 228.22), dyes: W("dyes", 230.12) };
const Basel: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const ribbons = t > b98.silk - 0.15;
  return (
    <Stage t={t} from={b98.s} to={232.6} zoom={ribbons ? [1, 1.04] : [1.4, 1.55]} origin={`${BASEL.x}px ${BASEL.y}px`}>
      {!ribbons ? (
        <EuropeMap>
          <path d={`M${BASEL.x + 300},${BASEL.y + 40} Q${BASEL.x + 100},${BASEL.y + 20} ${BASEL.x},${BASEL.y} Q${BASEL.x - 60},${BASEL.y - 80} ${BASEL.x - 40},${BASEL.y - 300}`} stroke={C.sea} strokeWidth={12} fill="none" opacity={ramp(t, b98.rhine, b98.rhine + 0.4)} />
          <circle cx={BASEL.x} cy={BASEL.y} r={12} fill={C.red} stroke={C.line} strokeWidth={4} opacity={pop(t, b98.basel)} />
          <Label x={BASEL.x + 70} y={BASEL.y - 30} size={40} p={pop(t, b98.basel)} color={C.white} rotate={0}>BASEL</Label>
          <Label x={BASEL.x + 220} y={BASEL.y + 90} size={30} p={pop(t, b98.rhine)} color={C.white} rotate={0}>the Rhine</Label>
        </EuropeMap>
      ) : (
        <>
          <Floor y={880} />
          {RAINBOW.slice(0, 5).map((col, i) => (
            <g key={i} transform={`translate(${380 + i * 290} 760)`} opacity={pop(t, b98.silk + i * 0.08)}>
              <rect x={-70} y={-60} width={140} height={120} rx={14} fill={i === 0 || t > b98.dyes + i * 0.12 ? col : C.white} stroke={C.line} strokeWidth={LW} />
              <path d={`M70,0 Q140,${60 + i * 10} 100,${120 + i * 6}`} stroke={i === 0 || t > b98.dyes + i * 0.12 ? col : C.white} strokeWidth={24} fill="none" />
              <path d={`M70,0 Q140,${60 + i * 10} 100,${120 + i * 6}`} stroke={C.line} strokeWidth={4} fill="none" opacity={0.4} />
            </g>
          ))}
          <Label x={960} y={240} size={70} p={pop(t, b98.silk)}>silk ribbons</Label>
          <Label x={960} y={330} size={56} p={pop(t, b98.dyes)} color={C.red}>...need colourful dyes</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 102-104: 1850s dyes from coal tar (232.6) ----
const b102 = { s: 232.6, y1850: W("1850s", 232.6), chem: W("chemists", 234.22), tar: W("tar", 234.22), sticky: W("sticky", 238.18) };
const CoalTar: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const color = ramp(t, b102.tar, b102.tar + 0.8);
  return (
    <Stage t={t} from={b102.s} to={241.34}>
      <Floor y={880} wall="#E2E8EC" floor="#9DA8B0" />
      <rect x={600} y={700} width={900} height={40} fill="#D4D9DD" stroke={C.line} strokeWidth={LW} />
      <Bean id="chem" x={420} y={920} s={0.95} t={t} hat="goggles" outfit="labcoat" mood={color > 0.5 ? "smile" : "flat"} rightArm={armTo(260, -260)} />
      <g transform="translate(820 700)">
        <path d="M-80,0 L-60,-110 L60,-110 L80,0 Z" fill="#2A2A2A" stroke={C.line} strokeWidth={LW} />
        <path d="M-60,-110 Q-20,-140 20,-110 Q50,-140 60,-110" fill="#1A1A1A" stroke={C.line} strokeWidth={5} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => (
        <Flask key={i} x={1040 + i * 110} y={630} s={0.55} color={color > i * 0.18 ? RAINBOW[i] : "#2A2A2A"} bubble={t} p={pop(t, b102.chem + 0.3 + i * 0.06)} />
      ))}
      <Calendar x={260} y={230} big="1850s" p={pop(t, b102.y1850)} />
      <Label x={820} y={540} size={46} p={pop(t, b102.sticky)} rotate={0}>coal tar</Label>
      <Label x={1260} y={300} size={58} p={pop(t, b102.sticky)}>(sticky leftover from burning coal)</Label>
      <Label x={1260} y={220} size={70} p={pop(t, b102.tar + 0.3)} color={C.red}>bright new dyes!</Label>
    </Stage>
  );
};

// ---- 105-112: patents in France, none in Switzerland until 1887 -> chemists move (241.34) ----
const b105 = { s: 241.34, france: W("france", 241.34), patents: W("patents", 242.36), noLaw: W("law", 247.74), y1887: W("1887", 250.08), moved: W("moved", 253.2), legally: W("legally", 255.2) };
const Patents: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const move = ramp(t, b105.moved - 0.1, b105.legally, (n) => n);
  return (
    <Stage t={t} from={b105.s} to={257.94}>
      <Sky />
      <Ground y={860} flat color="#C9C3B5" />
      <path d="M960,860 L960,200" stroke={C.line} strokeWidth={8} strokeDasharray="30 20" />
      <Label x={480} y={180} size={70} p={pop(t, b105.france)}>FRANCE</Label>
      <Label x={1440} y={180} size={70} p={pop(t, b105.noLaw - 0.8)}>SWITZERLAND</Label>
      <Flask x={480} y={620} s={1.3} color={C.purple} bubble={t} p={pop(t, b105.france)} />
      <Padlock x={480} y={740} s={0.9} p={pop(t, b105.patents)} />
      <Label x={480} y={300} size={50} p={pop(t, b105.patents)} color={C.red}>locked by patents</Label>
      <Sign x={1440} y={500} w={460} h={140} text="NO PATENT LAW" size={54} p={pop(t, b105.noLaw)} post />
      <Label x={1440} y={330} size={46} p={pop(t, b105.y1887)}>(not until 1887)</Label>
      {[0, 1, 2].map((i) => {
        const k = Math.max(0, Math.min(1, move * 1.2 - i * 0.1));
        return t > b105.moved - 0.1 ? (
          <Bean key={i} id={`fc${i}`} x={300 + k * 1000 + i * 120} y={900} s={0.5} t={t} hat="goggles" outfit="labcoat" legs={k < 1 ? t * 2.4 + i : undefined} rightArm={armTo(100, -180)}>
            <Flask x={110} y={-190} s={0.4} color={RAINBOW[i + 2]} />
          </Bean>
        ) : null;
      })}
      <Check x={1700} y={720} p={pop(t, b105.legally)} />
    </Stage>
  );
};

// ---- 113-116: dye companies pop up: Ciba, Geigy, Sandoz (257.94) ----
const b113 = { s: 257.94, popped: W("popped", 257.94), ciba: W("seba", 260.9), geigy: W("geige", 261.9), sandoz: W("sandoz", 262.8) };
const Companies: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b113.s} to={264.36}>
      <Sky />
      <Ground y={860} flat color="#B7B09E" />
      {[
        { x: 440, at: b113.ciba, l: "CIBA", c: "#E6CFA8" },
        { x: 960, at: b113.geigy, l: "GEIGY", c: "#D8C2A0" },
        { x: 1480, at: b113.sandoz, l: "SANDOZ", c: "#E8D9B8" },
      ].map((f) => (
        <g key={f.l} style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, f.at - 0.1, 0.35)}` }}>
          <Building x={f.x} y={860} w={380} h={260} label={f.l} color={f.c} chimney smoke={t * 0.5 + f.x} />
        </g>
      ))}
      <Label x={960} y={160} size={66} p={pop(t, b113.popped)}>dye companies popped up</Label>
    </Stage>
  );
};

// ---- 117-121: colour fabric -> heal people; dye makers become medicine makers (264.36) ----
const b117 = { s: 264.36, noticed: W("noticed", 264.36), fabric: W("fabric", 267.72), heal: W("heal", 270.92), medicine: W("medicine", 274.98) };
const Medicine: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const morph = ramp(t, b117.medicine - 0.2, b117.medicine + 0.4);
  return (
    <Stage t={t} from={b117.s} to={277.78}>
      <Floor y={880} wall="#E2E8EC" floor="#9DA8B0" />
      <Bean id="chem2" x={360} y={920} s={0.9} t={t} hat="goggles" outfit="labcoat" mood="smile" />
      <Bulb x={360} y={460} s={0.6} p={pop(t, b117.noticed)} />
      <Flask x={800} y={620} s={1} color={C.purple} bubble={t} p={pop(t, b117.fabric - 0.2)} />
      <path d="M900,700 Q980,640 1060,700 Q1140,760 1220,700" stroke={C.purple} strokeWidth={40} fill="none" opacity={pop(t, b117.fabric)} />
      <Label x={1060} y={560} size={46} p={pop(t, b117.fabric)}>colour fabric</Label>
      <Arrow d="M1250,640 L1400,640" p={ramp(t, b117.heal - 0.3, b117.heal)} color={C.line} w={10} head={[1400, 640, 0]} />
      <Pill x={1560} y={620} s={1.2} p={pop(t, b117.heal)} />
      <Label x={1560} y={500} size={50} p={pop(t, b117.heal)} color={C.red}>heal people?</Label>
      <g opacity={morph}>
        <MedBox x={960} y={300} s={1.1} />
        <Label x={960} y={160} size={56} p={morph}>dye makers → medicine makers</Label>
      </g>
    </Stage>
  );
};

// ---- 122-128: 1896 Roche; a century later, Novartis (277.78) ----
const b122 = { s: 277.78, y1896: W("1896", 277.78), roche: W("roche", 279.5), today: W("today", 285.54), century: W("century", 287.76), merged: W("merged", 290.2), novartis: W("novartis", 290.2) };
const Roche: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const later = t > b122.century - 0.15;
  const slide = ramp(t, b122.merged - 0.1, b122.novartis);
  return (
    <Stage t={t} from={b122.s} to={293.94}>
      <Sky />
      <Ground y={860} flat color="#B7B09E" />
      {!later ? (
        <>
          <Calendar x={260} y={260} big="1896" p={pop(t, b122.y1896)} />
          <Bean id="fritz" x={560} y={900} s={0.9} t={t} hat="tophat" outfit="suit" mustache mood="smile" />
          <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b122.roche + 0.3, 0.4)}` }}>
            <Building x={1250} y={860} w={460} h={320} label="ROCHE" color="#E6DCC8" />
          </g>
          <Label x={600} y={500} size={46} p={pop(t, b122.roche)}>Fritz Hoffmann-La Roche</Label>
          <Label x={1250} y={330} size={56} p={pop(t, b122.today)} color={C.red}>still around today</Label>
        </>
      ) : (
        <>
          <Calendar x={260} y={260} big="1996" p={pop(t, b122.century)} />
          {slide < 1 ? (
            <>
              <Building x={760 + slide * 200} y={860} w={360} h={280} label="CIBA-GEIGY" color="#E6CFA8" />
              <Building x={1360 - slide * 200} y={860} w={360} h={280} label="SANDOZ" color="#E8D9B8" />
            </>
          ) : (
            <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b122.novartis, 0.35)}` }}>
              <Building x={1060} y={860} w={620} h={340} label="NOVARTIS" color="#E3E0F0" />
            </g>
          )}
          <Label x={1060} y={220} size={60} p={pop(t, b122.century)}>exactly a century later...</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 129-132: same pattern: import cheap raw stuff, add brains, export expensive results (293.94) ----
const b129 = { s: 293.94, pattern: W("pattern", 293.94), raw: W("raw", 295.18), brains: W("brains", 297.3), export: W("export", 298.78), expensive: W("expensive", 298.78) };
const Pattern: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const belt = (t * 120) % 80;
  const k = ramp(t, b129.raw, b129.expensive + 0.6, (n) => n);
  return (
    <Stage t={t} from={b129.s} to={301.32}>
      <Floor y={900} />
      <rect x={100} y={720} width={1720} height={50} rx={25} fill="#555B61" stroke={C.line} strokeWidth={LW} />
      {Array.from({ length: 22 }, (_, i) => (
        <circle key={i} cx={130 + ((i * 80 + belt) % 1700)} cy={745} r={10} fill="#8E959C" />
      ))}
      <g transform="translate(960 720)">
        <rect x={-180} y={-330} width={360} height={330} rx={20} fill="#B9D7EF" stroke={C.line} strokeWidth={LW} />
        <Bulb x={0} y={-180} s={0.8} glow={pop(t, b129.brains)} />
      </g>
      {k < 0.45 ? <Crate x={200 + k * 1600} y={720} s={0.6} label="RAW" /> : <g transform={`translate(${200 + k * 1600} 720)`}><rect x={-70} y={-110} width={140} height={110} rx={10} fill={C.gold} stroke={C.line} strokeWidth={LW} /><Sparkle x={0} y={-130} s={1.5} /></g>}
      <Label x={320} y={420} size={50} p={pop(t, b129.raw)}>cheap raw stuff</Label>
      <Label x={960} y={260} size={60} p={pop(t, b129.brains)} color={C.red}>+ brains</Label>
      <Label x={1600} y={420} size={50} p={pop(t, b129.expensive)}>expensive results</Label>
      <Label x={960} y={140} size={70} p={pop(t, b129.pattern)}>same pattern</Label>
      {[0, 1, 2].map((i) => <Coin key={i} x={1560 + i * 90} y={560} s={0.6} p={pop(t, b129.expensive + 0.3 + i * 0.1)} />)}
    </Stage>
  );
};

export const CH3: SceneDef[] = [
  { name: "Watches & Geneva", from: 164.78, to: 174.94, Comp: Geneva, sfx: [S("Tick", b76.watches - 0.4, "tick.wav", 0.5), S("Tick 2", b76.watches + 0.3, "tick.wav", 0.4), S("To Geneva", b76.y1500 - 0.15, WHOOSH, 0.3), S("1500s", b76.y1500, PAGE, 0.4), S("Geneva", b76.geneva, "pop.wav", 0.4), S("Strict", b76.strict, "thud.wav", 0.4), S("Calvin", b76.calvin, "pop.wav", 0.4)] },
  { name: "Jewelry banned", from: 174.94, to: 179.78, Comp: Banned, sfx: [S("Frown", b79.frown, "https://remotion.media/record-scratch.wav", 0.3), S("Banned sign", b79.banned, "thud.wav", 0.6)] },
  { name: "Goldsmith awkward", from: 179.78, to: 186.68, Comp: Goldsmith, sfx: [S("Goldsmith", b81.gold, "clink.wav", 0.4), S("Illegal stamp", b81.illegal, "thud.wav", 0.8), S("Awkward", b81.awk + 0.2, "crickets.wav", 0.5)] },
  { name: "Tiny gears", from: 186.68, to: 197.46, Comp: Gears, sfx: [S("Tick", 186.8, "tick.wav", 0.4), S("Useful", b84.useful, DING, 0.4), S("Workshop", b84.story - 0.1, WHOOSH, 0.3), S("Loupe", b84.tiny, "pop.wav", 0.3), ...[0, 1, 2].map((i) => S(`Gear ${i}`, b84.gears + i * 0.1, "clink.wav", 0.35))] },
  { name: "Refugees & valleys", from: 197.46, to: 207.44, Comp: Refugees, sfx: [S("Route", b89.ref, "marker.wav", 0.4), ...Array.from({ length: 6 }, (_, i) => S(`Steps ${i}`, b89.ref + 0.3 + i * 0.5, "tick.wav", 0.2)), ...Array.from({ length: 6 }, (_, i) => S(`Watch ${i}`, b89.valleys + i * 0.1, "pop.wav", 0.25))] },
  { name: "Why a watch", from: 207.44, to: 224.76, Comp: WhyWatch, sfx: [S("Perfect", b92.perfect, "sparkle.wav", 0.4), S("Metal", b92.metal, "clink.wav", 0.3), S("Mountains", b92.light - 0.15, WHOOSH, 0.3), S("Light", b92.light, "pop.wav", 0.4), ...Array.from({ length: 5 }, (_, i) => S(`Trek ${i}`, b92.ship + i * 0.4, "tick.wav", 0.2)), S("Pie", b92.value - 0.15, WHOOSH, 0.3), S("Skill", b92.skill, DING, 0.4)] },
  { name: "Basel ribbons", from: 224.76, to: 232.6, Comp: Basel, sfx: [S("Basel", b98.basel, "pop.wav", 0.5), S("Rhine", b98.rhine, "water.wav", 0.35), S("Ribbons", b98.silk - 0.15, WHOOSH, 0.3), ...[0, 1, 2, 3].map((i) => S(`Dye ${i}`, b98.dyes + i * 0.12, "pop.wav", 0.25))] },
  { name: "Coal tar dyes", from: 232.6, to: 241.34, Comp: CoalTar, sfx: [S("1850s", b102.y1850, PAGE, 0.4), S("Bubbling", b102.chem + 0.3, "water.wav", 0.3), S("Colour", b102.tar, "sparkle.wav", 0.5), S("Sticky", b102.sticky, "bonk.wav", 0.3)] },
  { name: "Patents", from: 241.34, to: 257.94, Comp: Patents, sfx: [S("France flask", b105.france, "pop.wav", 0.4), S("Patent lock", b105.patents, "clink.wav", 0.5), S("No law sign", b105.noLaw, "thud.wav", 0.5), S("1887", b105.y1887, "pop.wav", 0.3), ...Array.from({ length: 6 }, (_, i) => S(`Walk ${i}`, b105.moved + i * 0.3, "tick.wav", 0.2)), S("Legally", b105.legally, DING, 0.4)] },
  { name: "Ciba, Geigy, Sandoz", from: 257.94, to: 264.36, Comp: Companies, sfx: [S("Ciba", b113.ciba - 0.1, "thud.wav", 0.5), S("Geigy", b113.geigy - 0.1, "thud.wav", 0.5), S("Sandoz", b113.sandoz - 0.1, "thud.wav", 0.5)] },
  { name: "Dyes to medicine", from: 264.36, to: 277.78, Comp: Medicine, sfx: [S("Idea", b117.noticed, DING, 0.35), S("Flask", b117.fabric - 0.2, "water.wav", 0.3), S("Arrow", b117.heal - 0.3, "swoosh.wav", 0.3), S("Pill", b117.heal, "pop.wav", 0.5), S("Medicine", b117.medicine, "sparkle.wav", 0.4)] },
  { name: "Roche & Novartis", from: 277.78, to: 293.94, Comp: Roche, sfx: [S("1896", b122.y1896, PAGE, 0.4), S("Roche", b122.roche + 0.3, "thud.wav", 0.5), S("Today", b122.today, "pop.wav", 0.3), S("1996", b122.century, PAGE, 0.4), S("Slide", b122.merged - 0.1, "rumble.wav", 0.4), S("Novartis", b122.novartis, "thud.wav", 0.6), S("Novartis ding", b122.novartis + 0.2, DING, 0.35)] },
  { name: "Same pattern", from: 293.94, to: 301.32, Comp: Pattern, sfx: [S("Belt", b129.raw, "rumble.wav", 0.3), S("Brains", b129.brains, DING, 0.4), S("Result", b129.expensive, "sparkle.wav", 0.4), S("Coins", b129.expensive + 0.3, "coin.wav", 0.4)] },
];
void [BigX, Crate, Doc, Ground, Mountains, springy, Coin];
