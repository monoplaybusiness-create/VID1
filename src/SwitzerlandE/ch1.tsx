import React from "react";
import {
  FONT, Bean, BigX, Bubble, C, Calendar, Cash, Coin, CH, Doc, EuropeMap, Ground, House, LW, Label, MoneyBag, Mountains, Padlock, Peak, S, Sign, Sky, Stage,
  SceneDef, SceneProps, W, armTo, countUp, fmt, out, pop, ramp, springy, useT, Building, PAGE, DING, WHOOSH, Boom, leftArmTo,
} from "./kit";

// ---- 8: You can't farm a cliff (14.84) ----
const b8 = { s: 14.84, cliff: W("cliff", 14.84) };
const Cliff: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const fall = ramp(t, b8.cliff, b8.cliff + 0.6, (n) => n * n);
  const swing = Math.sin(Math.max(0, t - 15.3) * 14) * 30 * (1 - ramp(t, b8.cliff + 0.2, b8.cliff + 0.4));
  return (
    <Stage t={t} from={b8.s} to={16.88}>
      <Sky />
      <path d="M700,1080 L1000,120 L1500,80 L1920,60 L1920,1080 Z" fill={C.rock} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M1000,120 L1100,600 L1050,1080" stroke={C.rockDark} strokeWidth={12} fill="none" opacity={0.6} />
      <path d="M800,560 L1010,560 L1000,600 L800,600 Z" fill={C.woodDark} stroke={C.line} strokeWidth={6} />
      <path d="M820,560 q10,-30 20,0 M880,560 q10,-30 20,0 M940,560 q10,-30 20,0" stroke={C.grassDark} strokeWidth={8} fill="none" />
      <Bean id="farmer" x={900} y={560} s={0.75} t={t} hat="alpine" mustache rightArm={armTo(150, -260)}>
        <g transform={`translate(150 -260) rotate(${-40 + swing})`}>
          <path d="M0,0 L0,-170" stroke={C.wood} strokeWidth={14} strokeLinecap="round" />
          <path d="M-10,-170 L60,-170 L60,-140" stroke="#A7AEB4" strokeWidth={14} fill="none" strokeLinejoin="round" />
        </g>
      </Bean>
      <g transform={`translate(${980 - fall * 80} ${600 + fall * 600}) rotate(${fall * 240})`}>
        <path d="M-40,0 Q-30,-40 0,-36 Q40,-40 40,0 Q20,30 -40,0 Z" fill={C.orange} stroke={C.line} strokeWidth={5} />
        <path d="M0,-36 L-10,-70 M0,-36 L12,-66" stroke={C.grassDark} strokeWidth={8} />
      </g>
      <Label x={420} y={300} size={90} p={pop(t, b8.cliff)}>NOPE.</Label>
    </Stage>
  );
};

// ---- 9: no coast (16.88) ----
const b9 = { s: 16.88, ship: W("ship", 16.88), coast: W("coast", 16.88) };
const Ship: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const tilt = ramp(t, b9.coast, b9.coast + 0.4, springy);
  return (
    <Stage t={t} from={b9.s} to={20.16}>
      <Sky />
      <Mountains base={720} />
      <Ground y={720} />
      <g transform={`translate(1050 ${760}) rotate(${tilt * 12})`} opacity={pop(t, b9.ship - 0.3)}>
        <path d="M-330,0 L330,0 L250,140 L-250,140 Z" fill={C.wood} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
        <path d="M-300,40 L300,40" stroke={C.woodDark} strokeWidth={6} />
        <path d="M-60,0 L-60,-440 M140,0 L140,-360" stroke={C.line} strokeWidth={14} />
        <path d="M-200,-400 L-60,-420 L-60,-60 L-220,-80 Q-180,-240 -200,-400 Z M0,-340 L140,-340 L140,-60 L10,-60 Q40,-200 0,-340 Z" fill="#F2E6D0" stroke={C.line} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <Bean id="captain" x={560} y={900} s={0.8} t={t} hat="cap" mustache mood={t > b9.coast ? "flat" : "smile"} />
      <Label x={560} y={400} size={70} p={pop(t, b9.coast)}>...now what?</Label>
    </Stage>
  );
};

// ---- 10-11: and yet, richest (20.16) ----
const b10 = { s: 20.16, richest: W("richest", 21.02), earth: W("earth", 21.02) };
const Richest: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const grow = ramp(t, b10.richest - 0.2, b10.earth + 0.3, springy);
  const pile = 120 + grow * 380;
  return (
    <Stage t={t} from={b10.s} to={24.54}>
      <Sky />
      <Ground y={900} />
      <path d={`M560,900 Q960,${900 - pile * 1.5} 1360,900 Z`} fill={C.gold} stroke={C.line} strokeWidth={LW} />
      {Array.from({ length: 14 }, (_, i) => (
        <Coin key={i} x={700 + (i % 7) * 85} y={880 - Math.floor(i / 7) * 70 - grow * (60 + (i % 3) * 40)} s={0.7} p={ramp(t, b10.richest + i * 0.05, b10.richest + 0.2 + i * 0.05)} />
      ))}
      <Bean id="rich" x={960} y={900 - pile * 0.75 + 10} s={0.8} t={t} hat="alpine" mustache mood={grow > 0.5 ? "smile" : "flat"} leftArm={leftArmTo(-120, -380)} rightArm={armTo(120, -380)} />
      <Label x={520} y={260} size={80} p={pop(t, b10.richest)} rotate={-3}>ONE OF THE RICHEST</Label>
      <Label x={520} y={340} size={56} p={pop(t, b10.earth)} rotate={-3}>countries on Earth</Label>
    </Stage>
  );
};

// ---- 12-14: $100,000 per person (24.54) ----
const b12 = { s: 24.54, avg: W("average", 24.54), d: W("$100", 24.54), year: W("year", 24.54), more: W("more", 29.64), anywhere: W("anywhere", 32.2) };
const PerPerson: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const n = countUp(t, b12.d - 0.1, b12.d + 0.9, 0, 100000);
  const bar = ramp(t, b12.d - 0.1, b12.d + 0.9);
  const others = [0.55, 0.4, 0.3, 0.7, 0.22, 0.48, 0.35, 0.18, 0.6];
  return (
    <Stage t={t} from={b12.s} to={32.9}>
      <Sky />
      <Ground y={900} flat />
      <Bean id="avg" x={320} y={900} t={t} hat="alpine" mustache s={0.9} rightArm={armTo(130, -170)} mood="smile" />
      <rect x={470} y={900 - 440 * bar} width={170} height={440 * bar} fill={C.money} stroke={C.line} strokeWidth={LW} />
      {bar > 0.1 ? <Cash x={555} y={880 - 440 * bar} s={0.8} n={3} /> : null}
      <Label x={555} y={250} size={86} p={pop(t, b12.d - 0.1)} color={C.line}>{`$${fmt(n)}+`}</Label>
      <Label x={555} y={310} size={44} p={pop(t, b12.year)}>per person, per year</Label>
      {others.map((h, i) => {
        const p = ramp(t, b12.more + i * 0.07, b12.more + 0.3 + i * 0.07, springy);
        return p > 0 ? <rect key={i} x={760 + i * 120} y={900 - 560 * h * p} width={80} height={560 * h * p} fill={C.shade} stroke={C.line} strokeWidth={6} /> : null;
      })}
      <Label x={1290} y={420} size={60} p={pop(t, b12.more)}>almost everyone else</Label>
      <Label x={1290} y={490} size={48} p={pop(t, b12.anywhere)} color={C.red}>anywhere.</Label>
    </Stage>
  );
};

// ---- 15-17: small, rocky, landlocked, 9 million (32.9) ----
const b15 = { s: 32.9, small: W("small", 32.9), rocky: W("rocky", 32.9), land: W("landlocked", 32.9), nine: W("9", 32.9), rich: W("rich", 38.5) };
const Question: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b15.s} to={40.52} zoom={[1.9, 1.15]} origin={`${CH.x}px ${CH.y}px`}>
      <EuropeMap labels={ramp(t, b15.land, b15.land + 0.3)}>
        {[[-70, -10], [10, 20], [80, -20], [40, 40]].map(([dx, dy], i) =>
          t >= b15.rocky + i * 0.08 ? <Peak key={i} x={CH.x + dx} base={CH.y + dy + 20} w={56} h={46} fill={C.rockDark} /> : null,
        )}
        <circle cx={CH.x} cy={CH.y} r={240} fill="none" stroke={C.red} strokeWidth={8} strokeDasharray="22 16" opacity={ramp(t, b15.land, b15.land + 0.4)} />
        <Label x={CH.x} y={CH.y - 140} size={46} p={pop(t, b15.small)} color={C.white} rotate={0}>small</Label>
        <Label x={CH.x - 150} y={CH.y + 280} size={46} p={pop(t, b15.land)} color={C.white} rotate={0}>landlocked</Label>
      </EuropeMap>
      <g opacity={ramp(t, b15.nine, b15.nine + 0.2)}>
        <rect x={1090} y={350} width={330} height={150} rx={20} fill={C.white} stroke={C.line} strokeWidth={LW} />
        <Label x={1255} y={420} size={56} p={1} rotate={0}>~9 MILLION</Label>
        <Label x={1255} y={475} size={36} p={1} rotate={0}>people</Label>
      </g>
      <Bubble x={720} y={300} w={150} h={130} p={pop(t, b15.rich)}>
        <text y={40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={110} fill={C.gold} stroke={C.line} strokeWidth={4}>?</text>
      </Bubble>
    </Stage>
  );
};

// ---- 18-22: Swiss banks, secret accounts, hidden fortunes, dictator's money (40.52) ----
const b18 = { s: 40.52, two: W("two", 40.52), banks: W("banks", 43.34), secret: W("secret", 45.26), hidden: W("hidden", 46.4), dict: W("dictator", 47.9) };
const Banks: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b18.s} to={49.76}>
      <Sky />
      <Ground y={880} flat color="#C9C3B5" />
      <Bean id="narr" x={260} y={900} t={t} hat="alpine" mustache rightArm={armTo(140, -260)} mood="smile" />
      <Sign x={300} y={420} w={300} text="2 words" p={pop(t, b18.two)} size={56} />
      <Building x={980} y={880} w={520} h={330} columns label="SWISS BANK" p={pop(t, b18.banks, 0.4)} color="#E8E2D2" />
      <Doc x={1450} y={430} r={-6} s={0.9} title="ACCOUNT" stamp="SECRET" p={pop(t, b18.secret)} />
      <g opacity={ramp(t, b18.hidden, b18.hidden + 0.2)}>
        <MoneyBag x={1640} y={800} s={0.9} p={pop(t, b18.hidden)} />
        <MoneyBag x={1500} y={830} s={0.7} p={pop(t, b18.hidden + 0.1)} />
      </g>
      <g opacity={ramp(t, b18.dict, b18.dict + 0.2)}>
      <Bean id="dictator" x={1800} y={880} s={0.55} t={t} hat="cap" mustache rightArm={armTo(110, -130)}>
        <g>
          <path d="M-50,-336 L-6,-336 L-10,-306 L-46,-306 Z M6,-336 L50,-336 L46,-306 L10,-306 Z M-6,-330 L6,-330" fill={C.line} stroke={C.line} strokeWidth={4} />
          <circle cx={-20} cy={-200} r={14} fill={C.gold} stroke={C.line} strokeWidth={4} />
          <circle cx={10} cy={-200} r={14} fill={C.gold} stroke={C.line} strokeWidth={4} />
        </g>
      </Bean>
      </g>
    </Stage>
  );
};

// ---- 23-27: not exactly wrong / lost secrecy / stayed rich (49.76) ----
const b23 = { s: 49.76, wrong: W("wrong", 49.76), real: W("real", 52.1), lost: W("lost", 55.66), ago: W("ago", 55.66), rich: W("rich", 58.48), anyway: W("anyway", 58.48) };
const NotTheStory: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const scene2 = t > 54.5;
  const lockOpen = ramp(t, b23.lost, b23.lost + 0.4, springy);
  const lockFall = ramp(t, b23.ago, b23.ago + 0.8, (n) => n * n);
  return (
    <Stage t={t} from={b23.s} to={61.58}>
      <Sky />
      <Ground y={880} flat color="#C9C3B5" />
      {!scene2 ? (
        <>
          <Building x={960} y={880} w={520} h={330} columns label="SWISS BANK" color="#E8E2D2" />
          <Label x={960} y={260} size={70} p={pop(t, b23.wrong)}>not wrong...</Label>
          <Label x={960} y={340} size={60} p={pop(t, b23.real)} color={C.red}>but not the real story</Label>
        </>
      ) : (
        <>
          <Padlock x={600 + lockFall * 40} y={460 + lockFall * 500} s={1.3} open={lockOpen} r={lockFall * 60} />
          <Label x={600} y={250} size={60} p={pop(t, b23.lost)}>secrecy: gone</Label>
          <path d="M1100,880 Q1400,560 1700,880 Z" fill={C.gold} stroke={C.line} strokeWidth={LW} />
          {Array.from({ length: 8 }, (_, i) => {
            const k = ((t - b23.rich) * 0.8 + i / 8) % 1;
            return t > b23.rich ? <Coin key={i} x={1180 + (i * 67) % 480} y={-50 + k * 900} s={0.6} /> : null;
          })}
          <Bean id="still" x={1400} y={720} s={0.8} t={t} hat="alpine" mustache mood="smile" leftArm={leftArmTo(-110, -150)} rightArm={armTo(110, -150)} />
          <Label x={1400} y={250} size={70} p={pop(t, b23.anyway)} color={C.line}>still rich.</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 28-29: go back in time (61.58) ----
const b28 = { s: 61.58, back: W("back", 63.02), rich: W("rich", 64.5) };
const Rewind: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const spin = ramp(t, b28.back, 66.6, (n) => n) * -2200;
  const year = countUp(t, b28.back, 66.6, 2024, 1500);
  return (
    <Stage t={t} from={b28.s} to={67.02}>
      <Sky color="#F4E9D2" />
      <g transform="translate(960 470)">
        <circle r={300} fill={C.white} stroke={C.line} strokeWidth={LW + 3} />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 30})`} d="M0,-260 L0,-230" stroke={C.line} strokeWidth={8} />
        ))}
        <path transform={`rotate(${spin / 12})`} d="M0,10 L0,-150" stroke={C.line} strokeWidth={16} strokeLinecap="round" />
        <path transform={`rotate(${spin})`} d="M0,10 L0,-230" stroke={C.red} strokeWidth={9} strokeLinecap="round" />
        <circle r={16} fill={C.line} />
        <path d="M-330,-60 A340,340 0 0 1 -60,-330" stroke={C.red} strokeWidth={12} fill="none" opacity={ramp(t, b28.back, b28.back + 0.2)} />
        <path d="M-80,-350 L-55,-330 L-80,-305" stroke={C.red} strokeWidth={12} fill="none" opacity={ramp(t, b28.back, b28.back + 0.2)} />
      </g>
      <Label x={960} y={930} size={110} p={pop(t, b28.back)} rotate={0}>{year >= 1500 && t > 66 ? "1500s" : String(year)}</Label>
    </Stage>
  );
};

// ---- 30-34: the Alps 500 years ago (67.02) ----
const b30 = { s: 67.02, winters: W("winters", 70.18), soil: W("soil", 71.56), valleys: W("valleys", 72.92), fam: W("families", 74.74), children: W("children", 74.74), feed: W("feed", 74.74) };
const OldAlps: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const snow = ramp(t, b30.winters, b30.winters + 0.5);
  const famScene = t > b30.fam - 0.1;
  return (
    <Stage t={t} from={b30.s} to={78.2}>
      <Sky sun={!famScene && snow < 0.5} color={snow > 0.5 && !famScene ? "#9DB7C8" : undefined} />
      {!famScene ? (
        <>
          <Mountains base={760} scale={1 + ramp(t, b30.valleys, b30.valleys + 0.5, springy) * 0.35} />
          <Ground y={760} color={snow > 0.5 ? "#EEF3F6" : C.grass} />
          {snow > 0
            ? Array.from({ length: 40 }, (_, i) => {
                const k = ((t - b30.winters) * 0.35 + (i * 0.137) % 1) % 1;
                return <circle key={i} cx={(i * 197) % 1920 + Math.sin(t * 2 + i) * 20} cy={k * 1080} r={8} fill={C.white} stroke={C.line} strokeWidth={2} opacity={snow} />;
              })
            : null}
          <House x={1350} y={790} s={0.8} />
          {/* thin soil cross-section */}
          <g opacity={ramp(t, b30.soil, b30.soil + 0.3)}>
            <rect x={300} y={820} width={520} height={200} rx={16} fill={C.rockDark} stroke={C.line} strokeWidth={LW} />
            <rect x={300} y={820} width={520} height={26} fill={C.woodDark} stroke={C.line} strokeWidth={5} />
            <path d="M560,820 q-8,-40 0,-60 M560,790 q20,-10 26,-26" stroke={C.grassDark} strokeWidth={7} fill="none" />
            <Label x={560} y={960} size={50} p={1} color={C.white} rotate={0}>thin soil</Label>
          </g>
          <Label x={960} y={160} size={64} p={pop(t, b30.s + 0.6)} rotate={-3}>~500 years ago</Label>
          <Label x={480} y={330} size={60} p={pop(t, b30.winters)}>long winters</Label>
          <Label x={1450} y={330} size={60} p={pop(t, b30.valleys)}>steep valleys</Label>
        </>
      ) : (
        <>
          <Ground y={820} color="#D9D2BF" />
          <House x={1500} y={840} s={1} />
          <Bean id="dad" x={360} y={900} s={0.8} t={t} hat="alpine" mustache mood="sad" />
          <Bean id="mom" x={560} y={900} s={0.75} t={t} hat="scarf" mood="sad" />
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i} opacity={ramp(t, b30.children + i * 0.08, b30.children + 0.15 + i * 0.08)}>
              <Bean id={`kid${i}`} x={720 + i * 95} y={905} s={0.32 + (i % 3) * 0.04} t={t + i} mood={t > b30.feed ? "sad" : "flat"} />
            </g>
          ))}
          <g transform="translate(1250 900)" opacity={pop(t, b30.feed)}>
            <path d="M-80,-40 Q0,40 80,-40 Z" fill={C.wood} stroke={C.line} strokeWidth={6} />
            <ellipse cx={0} cy={-44} rx={20} ry={10} fill="#E9C27A" stroke={C.line} strokeWidth={4} />
          </g>
          <Label x={1250} y={760} size={50} p={pop(t, b30.feed)}>(dinner)</Label>
        </>
      )}
    </Stage>
  );
};

export const CH1: SceneDef[] = [
  {
    name: "Farm a cliff", from: 14.84, to: 16.88, Comp: Cliff,
    sfx: [S("Hoe clinks", 15.4, "clink.wav", 0.4), S("Hoe clinks 2", 15.75, "clink.wav", 0.4), S("Carrot falls", b8.cliff, "swoosh.wav", 0.5), S("Nope pop", b8.cliff, "pop.wav", 0.4)],
  },
  { name: "Ship on a hill", from: 16.88, to: 20.16, Comp: Ship, sfx: [S("Ship lands", b9.ship - 0.3, "thud.wav", 0.6), S("Ship tilts", b9.coast, "bonk.wav", 0.4), S("Crickets", b9.coast + 0.4, "crickets.wav", 0.4)] },
  {
    name: "One of the richest", from: 20.16, to: 24.54, Comp: Richest,
    sfx: [S("Gold rises", b10.richest - 0.2, "rumble.wav", 0.4), S("Coins", b10.richest, "coin.wav", 0.5), S("Coins 2", b10.richest + 0.4, "coin.wav", 0.4), S("Richest ding", b10.earth, DING, 0.4)],
  },
  {
    name: "$100,000 per person", from: 24.54, to: 32.9, Comp: PerPerson,
    sfx: [
      ...Array.from({ length: 8 }, (_, i) => S(`Counter tick ${i}`, b12.d - 0.1 + i * 0.12, "tick.wav", 0.35)),
      S("Cash", b12.d + 0.9, "coin.wav", 0.5),
      ...[0, 1, 2, 3, 4].map((i) => S(`Bar ${i}`, b12.more + i * 0.14, "pop.wav", 0.25)),
      S("Anywhere ding", b12.anywhere, DING, 0.35),
    ],
  },
  {
    name: "How did it get rich?", from: 32.9, to: 40.52, Comp: Question,
    sfx: [S("Map zoom", 32.9, WHOOSH, 0.3), S("Small", b15.small, "pop.wav", 0.4), S("Rocks", b15.rocky, "thud.wav", 0.4), S("Landlocked", b15.land, "marker.wav", 0.4), S("9 million", b15.nine, "pop.wav", 0.5), S("Question", b15.rich, "pop.wav", 0.6)],
  },
  {
    name: "Swiss banks", from: 40.52, to: 49.76, Comp: Banks,
    sfx: [S("Two words", b18.two, "pop.wav", 0.4), S("Bank lands", b18.banks, "thud.wav", 0.6), S("Secret stamp", b18.secret, "thud.wav", 0.4), S("Hidden bags", b18.hidden, "coin.wav", 0.5), S("Dictator", b18.dict, "pop.wav", 0.5)],
  },
  {
    name: "Not the real story", from: 49.76, to: 61.58, Comp: NotTheStory,
    sfx: [S("Not wrong", b23.wrong, "pop.wav", 0.4), S("Real story", b23.real, "https://remotion.media/record-scratch.wav", 0.3), S("Cut", 54.5, WHOOSH, 0.3), S("Lock opens", b23.lost, "clink.wav", 0.6), S("Lock falls", b23.ago + 0.7, "bonk.wav", 0.5), S("Coins rain", b23.rich, "coin.wav", 0.4), S("Coins rain 2", b23.rich + 0.6, "coin.wav", 0.35), S("Still rich", b23.anyway, DING, 0.35)],
  },
  { name: "Rewind", from: 61.58, to: 67.02, Comp: Rewind, sfx: [S("Rewind", b28.back, "https://remotion.media/record-scratch.wav", 0.35), ...Array.from({ length: 10 }, (_, i) => S(`Rewind tick ${i}`, b28.back + 0.3 + i * 0.3, "tick.wav", 0.3))] },
  {
    name: "Alps 500 years ago", from: 67.02, to: 78.2, Comp: OldAlps,
    sfx: [S("Wind", b30.winters, "swoosh.wav", 0.5), S("Wind 2", b30.winters + 0.6, "swoosh.wav", 0.35), S("Soil", b30.soil, "pop.wav", 0.4), S("Valleys", b30.valleys, "rumble.wav", 0.5), S("Family", b30.fam, PAGE, 0.35), ...Array.from({ length: 7 }, (_, i) => S(`Kid ${i}`, b30.children + i * 0.08, "pop.wav", 0.2)), S("Tiny dinner", b30.feed, "crickets.wav", 0.4)],
  },
];

// silence unused-import lint for shared helpers kept for later chapters
void [BigX, Calendar, out, Boom, PAGE];
