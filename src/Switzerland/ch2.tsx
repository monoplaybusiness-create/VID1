import React from "react";
import {
  FONT, Arrow, Bean, BigX, Bubble, Building, Bulb, C, CH, Calendar, Coin, Crate, Doc, EuropeMap, Ground, Halberd, House, LW, Label, MoneyBag, Mountains, Pike, PocketWatch, S, Sky, Stage,
  SceneDef, SceneProps, W, armTo, leftArmTo, pop, ramp, springy, useT, DING, PAGE, WHOOSH, Floor, GoldBar,
} from "./kit";

const Cheese: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <path d="M-110,40 L110,40 L110,-20 L-110,-60 Z" fill={C.gold} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M-110,-60 L110,-20 L60,-70 Z" fill="#FBE08A" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <circle cx={-40} cy={0} r={14} fill={C.goldDark} />
      <circle cx={40} cy={14} r={10} fill={C.goldDark} />
    </g>
  );
const Chocolate: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p}) rotate(-8)`}>
      <rect x={-90} y={-60} width={180} height={120} rx={8} fill="#6B3A1F" stroke={C.line} strokeWidth={LW} />
      <path d="M-30,-60 L-30,60 M30,-60 L30,60 M-90,0 L90,0" stroke="#4A2612" strokeWidth={6} />
      <path d="M-90,10 L90,10 L90,60 L-90,60 Z" fill={C.red} stroke={C.line} strokeWidth={LW} />
    </g>
  );

// ---- 35-38: what did Switzerland export? (78.2) ----
const b35 = { s: 78.2, exp: W("export", 78.2), cheese: W("cheese", 80.78), choc: W("chocolate", 82.04), watches: W("watches", 83.34) };
const Export: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const items = [
    { at: b35.cheese, x: 560, el: (p: number) => <Cheese x={560} y={560} p={p} /> },
    { at: b35.choc, x: 960, el: (p: number) => <Chocolate x={960} y={560} p={p} /> },
    { at: b35.watches, x: 1360, el: (p: number) => <PocketWatch x={1360} y={570} s={0.9} p={p} /> },
  ];
  return (
    <Stage t={t} from={b35.s} to={84.88}>
      <Sky />
      <Ground y={820} flat color="#C9C3B5" />
      <Crate x={960} y={840} s={1.2} label="EXPORT" p={pop(t, b35.exp - 0.3)} />
      {items.map((it, i) => (
        <g key={i}>
          {it.el(pop(t, it.at))}
          <BigX x={it.x} y={560} p={pop(t, it.at + 0.35, 0.2)} />
        </g>
      ))}
      <Label x={960} y={230} size={70} p={pop(t, b35.exp)}>What did they export?</Label>
    </Stage>
  );
};

// ---- 39-43: soldiers, tough, disciplined, very long spears (84.88) ----
const b39 = { s: 84.88, soldiers: W("soldiers", 84.88), famous: W("famous", 87.68), tough: W("tough", 90.36), disc: W("disciplined", 91.76), long: W("long", 92.9), spears: W("spears", 92.56) };
const Soldiers: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const march = ramp(t, b39.s, b39.disc, (n) => n);
  const stop = t > b39.disc;
  const len = 360 + ramp(t, b39.long, b39.spears + 0.4, springy) * 620;
  return (
    <Stage t={t} from={b39.s} to={96.1}>
      <Sky />
      <Mountains base={760} />
      <Ground y={760} />
      {Array.from({ length: 5 }, (_, i) => {
        const x = -300 + march * 900 + i * 260;
        return (
          <Bean key={i} id={`sold${i}`} x={x} y={960} s={0.62} t={t + i * 0.3} hat="helmet" mustache legs={stop ? undefined : t * 2 + i * 0.5} rightArm={armTo(100, -210)} mood={stop ? "flat" : "flat"}>
            <Pike x={100} y={-40} len={len} />
          </Bean>
        );
      })}
      <Label x={560} y={200} size={66} p={pop(t, b39.famous)}>famous across Europe</Label>
      <Label x={1500} y={230} size={60} p={pop(t, b39.tough)} color={C.red}>tough.</Label>
      <Label x={1500} y={310} size={60} p={pop(t, b39.disc)} color={C.red}>disciplined.</Label>
      <Label x={1500} y={390} size={60} p={pop(t, b39.spears)} color={C.red}>VERY long spears.</Label>
    </Stage>
  );
};

// ---- 44-45: kings, dukes, the pope hired them (96.1) ----
const b44 = { s: 96.1, kings: W("kings", 96.1), dukes: W("dukes", 96.1), hired: W("hired", 96.1), pope: W("pope", 98.08) };
const Hire: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b44.s} to={100.62}>
      <Sky />
      <Ground y={860} flat color="#C9C3B5" />
      <g transform="translate(1700 860) scale(-1 1)">
        <Bean id="sw" x={0} y={0} s={0.8} t={t} hat="helmet" mustache rightArm={armTo(100, -210)}>
          <Pike x={100} y={-40} len={480} />
        </Bean>
      </g>
      <g opacity={pop(t, b44.kings)}>
        <Bean id="king" x={260} y={880} s={0.75} t={t} hat="crown" mustache rightArm={armTo(150, -200)}>
          <MoneyBag x={170} y={-170} s={0.6} />
        </Bean>
      </g>
      <g opacity={pop(t, b44.dukes)}>
        <Bean id="duke" x={600} y={880} s={0.7} t={t} hat="beret" mustache rightArm={armTo(150, -200)}>
          <MoneyBag x={170} y={-170} s={0.6} />
        </Bean>
      </g>
      <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b44.pope, 0.4)}` }}>
        <Bean id="pope" x={1060} y={880} s={0.85} t={t} hat="mitre" mood="smile" rightArm={armTo(150, -200)}>
          <MoneyBag x={175} y={-170} s={0.7} />
        </Bean>
      </g>
      <Label x={430} y={330} size={60} p={pop(t, b44.kings)}>kings & dukes</Label>
      <Label x={1060} y={250} size={70} p={pop(t, b44.pope)} color={C.red}>...even the pope</Label>
    </Stage>
  );
};

// ---- 46-50: 1506, Rome, the Swiss Guard still today (100.62) ----
const ROME = { x: 1270, y: 990 };
const b46 = { s: 100.62, y1506: W("1506", 100.62), rome: W("rome", 102.12), succ: W("successors", 105.88), guard: W("guard", 107.1), today: W("today", 108.4) };
const Guard: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const route = ramp(t, b46.y1506 + 0.3, b46.rome + 0.2, (n) => n);
  const routeD = `M${CH.x},${CH.y + 40} C${CH.x + 80},${CH.y + 220} ${ROME.x - 120},${ROME.y - 260} ${ROME.x},${ROME.y}`;
  if (t < b46.succ - 0.1) {
    return (
      <Stage t={t} from={b46.s} to={b46.succ} zoom={[1, 1.06]}>
        <EuropeMap>
          <Arrow d={routeD} p={route} dashed w={9} />
          <circle cx={ROME.x} cy={ROME.y} r={16} fill={C.red} stroke={C.line} strokeWidth={5} opacity={pop(t, b46.rome)} />
          <Label x={ROME.x + 90} y={ROME.y - 30} size={50} p={pop(t, b46.rome)} color={C.white} rotate={0}>ROME</Label>
          <g transform={`translate(${CH.x + (ROME.x - CH.x) * route} ${CH.y + (ROME.y - CH.y) * route}) scale(0.28)`}>
            <Bean id="mini" x={0} y={0} t={t} hat="helmet" legs={t * 2} />
          </g>
        </EuropeMap>
        <Calendar x={360} y={300} big="1506" p={pop(t, b46.y1506)} />
      </Stage>
    );
  }
  return (
    <Stage t={t} from={b46.succ} to={110.68}>
      <Sky />
      <Floor y={860} wall="#EADBC0" floor="#BCA27E" />
      <path d="M760,860 L760,300 Q960,140 1160,300 L1160,860" fill="#D7C3A0" stroke={C.line} strokeWidth={LW} />
      <Bean id="pope2" x={960} y={900} s={0.85} t={t} hat="mitre" mood="smile" />
      <g opacity={pop(t, b46.guard)}>
        <Bean id="g1" x={560} y={920} s={0.85} t={t} hat="helmet" outfit="guard" rightArm={armTo(100, -200)}>
          <Halberd x={100} y={-30} />
        </Bean>
        <Bean id="g2" x={1360} y={920} s={0.85} t={t + 0.4} hat="helmet" outfit="guard" rightArm={armTo(100, -200)}>
          <Halberd x={100} y={-30} />
        </Bean>
      </g>
      <Label x={960} y={170} size={74} p={pop(t, b46.guard)}>the Swiss Guard</Label>
      <Label x={960} y={250} size={56} p={pop(t, b46.today)} color={C.red}>still on duty today</Label>
    </Stage>
  );
};

// ---- 51-54: poor cantons, young men leave, the pay came home (110.68) ----
const b51 = { s: 110.68, cantons: W("cantons", 110.68), money: W("money", 113.04), young: W("young", 115.18), wars: W("wars", 115.18), pay: W("pay", 118.22), home: W("home", 118.22) };
const PayHome: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const leave = ramp(t, b51.young, b51.wars + 0.6, (n) => n);
  const back = ramp(t, b51.pay - 0.1, b51.home + 0.5, (n) => n);
  return (
    <Stage t={t} from={b51.s} to={120.34}>
      <Sky />
      <Mountains base={700} />
      <Ground y={700} />
      <House x={300} y={760} s={0.9} />
      <House x={560} y={740} s={0.7} color="#DCC59A" />
      <path d="M600,860 Q1100,780 1920,800" stroke="#C9B48A" strokeWidth={60} fill="none" />
      <Label x={430} y={300} size={58} p={pop(t, b51.cantons)}>poor mountain cantons</Label>
      {Array.from({ length: 3 }, (_, i) =>
        t > b51.young ? (
          <Bean key={i} id={`ym${i}`} x={700 + leave * 1400 + i * 130} y={860 - i * 6} s={0.45} t={t} hat="helmet" legs={t * 2.4 + i * 0.4} rightArm={armTo(90, -220)}>
            <Pike x={90} y={-60} len={420} />
          </Bean>
        ) : null,
      )}
      {Array.from({ length: 3 }, (_, i) => (t > b51.pay - 0.1 && back < 1 ? <MoneyBag key={i} x={1900 - back * 1250 + i * 120} y={840 + Math.abs(Math.sin(t * 8 + i)) * -20} s={0.5} /> : null))}
      {back >= 1 ? <MoneyBag x={720} y={840} s={0.7} /> : null}
      <Label x={1400} y={300} size={58} p={pop(t, b51.wars)}>other people's wars</Label>
      <Label x={1100} y={560} size={70} p={pop(t, b51.pay)} color={C.red}>the pay came home</Label>
      <Coin x={430} y={400} s={0.9} p={pop(t, b51.money)} />
    </Stage>
  );
};

// ---- 55-56: grim business model, main export = sons (120.34) ----
const b55 = { s: 120.34, grim: W("grim", 120.34), model: W("model", 120.34), main: W("main", 122.5), sons: W("son", 122.5) };
const Sons: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b55.s} to={125.44}>
      <Sky color="#B9C8D2" />
      <Ground y={860} color="#9DB57A" />
      <Bean id="mom2" x={500} y={900} s={0.9} t={t} hat="scarf" mood="sad" />
      <Crate x={1150} y={880} s={1.3} label="EXPORT" p={pop(t, b55.main - 0.2)} />
      <g opacity={pop(t, b55.sons)}>
        <path d="M1060,672 Q1100,620 1150,630 Q1210,620 1240,672 Z" fill="#CBD2D8" stroke={C.line} strokeWidth={LW} />
        <path d="M1150,630 Q1150,590 1110,580" stroke={C.red} strokeWidth={12} fill="none" />
      </g>
      <Label x={960} y={220} size={70} p={pop(t, b55.grim)}>a grim business model</Label>
      <Label x={1150} y={460} size={60} p={pop(t, b55.sons)} color={C.red}>main export: sons</Label>
    </Stage>
  );
};

// ---- 57-63: not raw materials; skill, discipline, reliability (125.44) ----
const b57 = { s: 125.44, raw: W("raw", 128.44), any: W("any", 131.1), skill: W("skill", 132.7), disc: W("discipline", 134.44), rel: W("reliability", 135.58) };
const Badge: React.FC<{ x: number; y: number; p: number; text: string; color: string }> = ({ x, y, p, text, color }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <path d="M-50,60 L-80,200 L-20,170 L0,220 L20,170 L80,200 L50,60" fill={C.red} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <circle r={120} fill={color} stroke={C.line} strokeWidth={LW} />
      <circle r={96} fill="none" stroke={C.white} strokeWidth={6} opacity={0.6} />
      <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={text.length > 9 ? 34 : 44} fill={C.line}>
        {text}
      </text>
    </g>
  );
const NotRaw: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const badges = t > b57.skill - 0.2;
  return (
    <Stage t={t} from={b57.s} to={137.06}>
      <Sky />
      <Ground y={860} flat color="#C9C3B5" />
      {!badges ? (
        <>
          {["IRON", "COAL", "GOLD"].map((l, i) => (
            <g key={l}>
              <Crate x={560 + i * 400} y={860} s={1.1} label={l} p={pop(t, b57.raw + i * 0.12)} />
              <BigX x={560 + i * 400} y={700} s={0.8} p={pop(t, b57.any + i * 0.1, 0.2)} />
            </g>
          ))}
          <Label x={960} y={250} size={70} p={pop(t, b57.raw)}>raw materials?</Label>
          <Label x={960} y={340} size={60} p={pop(t, b57.any)} color={C.red}>none.</Label>
        </>
      ) : (
        <>
          <Badge x={520} y={460} p={pop(t, b57.skill)} text="SKILL" color={C.gold} />
          <Badge x={960} y={460} p={pop(t, b57.disc)} text="DISCIPLINE" color="#B9D7EF" />
          <Badge x={1400} y={460} p={pop(t, b57.rel)} text="RELIABILITY" color="#C7E3A8" />
          <Label x={960} y={150} size={64} p={pop(t, b57.skill - 0.2)}>what they actually sold:</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 64-65: keep that idea in your pocket (137.06) ----
const b64 = { s: 137.06, pocket: W("pocket", 137.06), whole: W("whole", 139.22) };
const Pocket: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const tuck = ramp(t, b64.pocket - 0.3, b64.pocket + 0.3);
  return (
    <Stage t={t} from={b64.s} to={140.74} zoom={[1, 1.08]} origin="960px 600px">
      <Sky />
      <Ground y={900} />
      <Bean id="pock" x={960} y={1000} s={1.4} t={t} hat="alpine" mustache mood="smile" rightArm={armTo(70 - tuck * 40, -240 + tuck * 80)}>
        <g transform={`translate(${70 - tuck * 40} ${-260 + tuck * 90}) scale(${1 - tuck * 0.6})`} opacity={1 - ramp(t, b64.pocket + 0.2, b64.pocket + 0.4)}>
          <rect x={-60} y={-40} width={120} height={80} rx={8} fill={C.paper} stroke={C.line} strokeWidth={5} />
          <text y={12} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.line}>SKILL</text>
        </g>
        <path d="M0,-170 L56,-170 L52,-110 L4,-110 Z" fill="#E6E6E6" stroke={C.line} strokeWidth={5} />
      </Bean>
      <Label x={1450} y={320} size={64} p={pop(t, b64.whole)} color={C.red}>(it's the whole video)</Label>
    </Stage>
  );
};

// ---- 66-68: 1800s, industrial revolution, Britain on coal & iron (140.74) ----
const b66 = { s: 140.74, y1800: W("1800s", 140.74), roaring: W("roaring", 142.86), britain: W("britain", 145.52), coal: W("coal", 145.52), iron: W("iron", 145.52) };
const Industrial: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const shake = t > b66.roaring ? Math.sin(t * 50) * 3 : 0;
  return (
    <Stage t={t} from={b66.s} to={148.74}>
      <Sky color="#A7B4BE" />
      <Ground y={860} flat color="#8B8B83" />
      <g transform={`translate(${shake} 0)`}>
        <Building x={520} y={860} w={420} h={280} color={C.brick} chimney smoke={t * 0.6} p={pop(t, b66.roaring - 0.3)} />
        <Building x={1050} y={860} w={380} h={240} color="#A55A38" chimney smoke={t * 0.6 + 0.4} p={pop(t, b66.roaring - 0.1)} />
      </g>
      <path d="M1340,860 Q1460,700 1580,860 Z" fill="#2A2A2A" stroke={C.line} strokeWidth={LW} opacity={pop(t, b66.coal)} />
      <g opacity={pop(t, b66.iron)}>
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${1640 + i * 10},${860 - i * 40} l140,0 l-20,-36 l-100,0 Z`} fill="#9AA3AA" stroke={C.line} strokeWidth={5} />
        ))}
      </g>
      <Calendar x={260} y={260} big="1800s" p={pop(t, b66.y1800)} />
      <Label x={780} y={200} size={70} p={pop(t, b66.britain)}>BRITAIN</Label>
      <Label x={1460} y={600} size={50} p={pop(t, b66.coal)} color={C.white} rotate={0}>coal</Label>
      <Label x={1720} y={600} size={50} p={pop(t, b66.iron)} color={C.white} rotate={0}>iron</Label>
      {[0, 1, 2, 3].map((i) => (
        <Coin key={i} x={1300 + i * 120} y={300 + Math.sin(t * 3 + i) * 10} s={0.6} p={pop(t, b66.iron + 0.2 + i * 0.1)} />
      ))}
    </Stage>
  );
};

// ---- 69-72: almost no coal, almost no iron, left behind (148.74) ----
const b69 = { s: 148.74, coal: W("coal", 148.74), iron: W("iron", 151.04), paper: W("paper", 152.96), behind: W("behind", 153.9) };
const NoCoal: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b69.s} to={156.08}>
      <Sky />
      <Mountains base={720} />
      <Ground y={720} />
      <Bean id="nocoal" x={420} y={940} s={0.9} t={t} hat="alpine" mustache mood={t > b69.behind ? "sad" : "flat"} rightArm={armTo(150, -110)} />
      <g transform="translate(800 930)">
        <path d="M-150,-170 L150,-170 L120,0 L-120,0 Z" fill="#8E959C" stroke={C.line} strokeWidth={LW} />
        <circle cx={-80} cy={20} r={30} fill={C.line} />
        <circle cx={80} cy={20} r={30} fill={C.line} />
        <circle cx={-40} cy={-185} r={20} fill="#2A2A2A" stroke={C.line} strokeWidth={4} opacity={pop(t, b69.coal)} />
        <path d="M20,-176 l40,0 l-6,-12 l-28,0 Z" fill="#9AA3AA" stroke={C.line} strokeWidth={3} opacity={pop(t, b69.iron)} />
      </g>
      <Label x={760} y={600} size={50} p={pop(t, b69.coal)}>almost no coal</Label>
      <Label x={860} y={520} size={50} p={pop(t, b69.iron)}>almost no iron</Label>
      <Doc x={1450} y={480} s={1.3} r={6} title="FORECAST" stamp="LEFT BEHIND" p={pop(t, b69.paper)} />
    </Stage>
  );
};

// ---- 73-75: something clever: stop heavy, make small & valuable (156.08) ----
const b73 = { s: 156.08, clever: W("clever", 156.08), heavy: W("heavy", 158.54), small: W("small", 161.28), lot: W("lot", 161.28) };
const Clever: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b73.s} to={164.78}>
      <Sky />
      <Ground y={860} flat color="#C9C3B5" />
      <Bean id="clev" x={360} y={900} s={0.9} t={t} hat="alpine" mustache mood={t > b73.clever ? "smile" : "flat"} />
      <Bulb x={360} y={430} s={0.7} p={pop(t, b73.clever)} />
      <g opacity={pop(t, b73.heavy)}>
        <path d="M720,860 L760,760 L700,700 L1000,700 L1060,620 L1100,700 L1100,760 L1000,760 L1040,860 Z" fill="#555B61" stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
        <Label x={880} y={560} size={50} p={1}>heavy things</Label>
      </g>
      <BigX x={900} y={760} s={0.9} p={pop(t, b73.heavy + 0.5, 0.2)} />
      <g opacity={pop(t, b73.small)}>
        <rect x={1380} y={800} width={90} height={60} rx={6} fill={C.gold} stroke={C.line} strokeWidth={5} />
        <path d="M1470,820 L1560,700" stroke={C.line} strokeWidth={4} />
        <g transform={`translate(1580 680) rotate(${-8 + Math.sin(t * 3) * 3}) scale(${pop(t, b73.lot)})`}>
          <rect x={-10} y={-70} width={260} height={130} rx={16} fill={C.white} stroke={C.line} strokeWidth={LW} />
          <circle cx={20} cy={-5} r={12} fill={C.line} />
          <text x={140} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={70} fill={C.red}>$$$$</text>
        </g>
        <Label x={1420} y={950} size={46} p={1} rotate={0}>small things</Label>
      </g>
    </Stage>
  );
};

export const CH2: SceneDef[] = [
  { name: "What did they export?", from: 78.2, to: 84.88, Comp: Export, sfx: [S("Crate", b35.exp - 0.3, "thud.wav", 0.5), ...[b35.cheese, b35.choc, b35.watches].flatMap((a, i) => [S(`Item ${i}`, a, "pop.wav", 0.45), S(`Item X ${i}`, a + 0.35, "bonk.wav", 0.4)])] },
  {
    name: "Soldiers", from: 84.88, to: 96.1, Comp: Soldiers,
    sfx: [...Array.from({ length: 12 }, (_, i) => S(`March ${i}`, 84.9 + i * 0.5, "thud.wav", 0.22)), S("Famous", b39.famous, "pop.wav", 0.4), S("Tough", b39.tough, "pop.wav", 0.4), S("Disciplined halt", b39.disc, "thud.wav", 0.5), S("Spears extend", b39.long, "swoosh.wav", 0.6), S("Spears ding", b39.spears + 0.3, "clink.wav", 0.5)],
  },
  { name: "Kings, dukes, the pope", from: 96.1, to: 100.62, Comp: Hire, sfx: [S("King", b44.kings, "coin.wav", 0.5), S("Duke", b44.dukes, "coin.wav", 0.5), S("Pope", b44.pope, "pop.wav", 0.5), S("Pope coins", b44.pope + 0.2, "coin.wav", 0.4)] },
  {
    name: "1506 Rome, Swiss Guard", from: 100.62, to: 110.68, Comp: Guard,
    sfx: [S("Calendar", b46.y1506, PAGE, 0.4), S("Route", b46.y1506 + 0.3, "marker.wav", 0.4), ...[0, 1, 2].map((i) => S(`Dash ${i}`, b46.y1506 + 0.5 + i * 0.35, "tick.wav", 0.3)), S("Rome", b46.rome, "pop.wav", 0.5), S("To guards", b46.succ - 0.1, WHOOSH, 0.3), S("Guards", b46.guard, "clink.wav", 0.5), S("Today", b46.today, DING, 0.35)],
  },
  { name: "The pay came home", from: 110.68, to: 120.34, Comp: PayHome, sfx: [S("Cantons", b51.cantons, "pop.wav", 0.4), S("Coin", b51.money, "coin.wav", 0.5), S("Men leave", b51.young, "swoosh.wav", 0.3), ...Array.from({ length: 6 }, (_, i) => S(`Steps ${i}`, b51.young + 0.2 + i * 0.4, "tick.wav", 0.2)), S("Pay home", b51.pay, "coin.wav", 0.6), S("Pay home 2", b51.home + 0.4, "coin.wav", 0.5)] },
  { name: "Main export: sons", from: 120.34, to: 125.44, Comp: Sons, sfx: [S("Grim", b55.grim, "pop.wav", 0.3), S("Crate", b55.main - 0.2, "thud.wav", 0.5), S("Helmet", b55.sons, "bonk.wav", 0.3)] },
  {
    name: "Skill, discipline, reliability", from: 125.44, to: 137.06, Comp: NotRaw,
    sfx: [...[0, 1, 2].map((i) => S(`Crate ${i}`, b57.raw + i * 0.12, "thud.wav", 0.35)), S("None crickets", b57.any + 0.4, "crickets.wav", 0.35), ...[0, 1, 2].map((i) => S(`X ${i}`, b57.any + i * 0.1, "bonk.wav", 0.3)), S("Skill", b57.skill, "sparkle.wav", 0.4), S("Discipline", b57.disc, "pop.wav", 0.5), S("Reliability", b57.rel, DING, 0.4)],
  },
  { name: "In your pocket", from: 137.06, to: 140.74, Comp: Pocket, sfx: [S("Tuck", b64.pocket - 0.2, "swoosh.wav", 0.4), S("Whole video", b64.whole, "pop.wav", 0.4)] },
  { name: "Industrial Revolution", from: 140.74, to: 148.74, Comp: Industrial, sfx: [S("1800s", b66.y1800, PAGE, 0.4), S("Factories roar", b66.roaring - 0.3, "rumble.wav", 0.6), S("Factories 2", b66.roaring + 0.5, "rumble.wav", 0.4), S("Britain", b66.britain, "pop.wav", 0.4), S("Coal", b66.coal, "thud.wav", 0.4), S("Iron", b66.iron, "clink.wav", 0.5), S("Coins", b66.iron + 0.3, "coin.wav", 0.4)] },
  { name: "Almost no coal or iron", from: 148.74, to: 156.08, Comp: NoCoal, sfx: [S("Coal lump", b69.coal, "pop.wav", 0.3), S("Iron bit", b69.iron, "clink.wav", 0.35), S("Crickets", b69.iron + 0.6, "crickets.wav", 0.3), S("Forecast", b69.paper, PAGE, 0.4), S("Left behind stamp", b69.behind, "thud.wav", 0.5)] },
  { name: "Something clever", from: 156.08, to: 164.78, Comp: Clever, sfx: [S("Idea", b73.clever, DING, 0.4), S("Anvil", b73.heavy, "thud.wav", 0.6), S("Anvil X", b73.heavy + 0.5, "bonk.wav", 0.4), S("Small", b73.small, "pop.wav", 0.4), S("Price tag", b73.lot, "coin.wav", 0.5)] },
];
void [Bubble, Arrow, GoldBar, leftArmTo, WHOOSH];
