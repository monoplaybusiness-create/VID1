import React from "react";
import {
  Arrow, Bean, BigX, Bubble, Building, C, CH, Calendar, Check, Coin, Crystal, Doc, Envelope, EuropeMap, FONT, Floor, Gear, Ground, LW, Label, MoneyBag, Padlock, PocketWatch, S, Sign, Sky, Sparkle, Spring, Stage, Wristwatch, RAINBOW,
  SceneDef, SceneProps, W, armTo, leftArmTo, countUp, fmt, pop, ramp, springy, useT, DING, PAGE, WHOOSH, Cash, Briefcase, SwissFlag, House,
} from "./kit";

// ---- 172-176: the watches nearly died; late 1960s quartz (401.89) ----
const b172 = { s: 401.89, died: W("died", 404.43), y1960: W("1960s", 407.13), quartz: W("quartz", 409.25) };
const NearlyDied: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const ekg = Array.from({ length: 60 }, (_, i) => {
    const x = 1150 + i * 11;
    const beat = i % 15 === 7 && t < b172.died ? -60 : 0;
    return `${i === 0 ? "M" : "L"}${x},${300 + beat}`;
  }).join(" ");
  return (
    <Stage t={t} from={b172.s} to={412.67}>
      <Floor y={860} wall="#E4ECEF" floor="#B9C4CA" />
      <rect x={300} y={640} width={760} height={80} rx={20} fill={C.white} stroke={C.line} strokeWidth={LW} />
      <rect x={300} y={720} width={30} height={140} fill="#8E959C" stroke={C.line} strokeWidth={5} />
      <rect x={1030} y={720} width={30} height={140} fill="#8E959C" stroke={C.line} strokeWidth={5} />
      <PocketWatch x={620} y={560} s={1.1} r={-80} time={0} />
      <rect x={1120} y={200} width={700} height={220} rx={20} fill="#1E2B23" stroke={C.line} strokeWidth={LW} />
      <path d={ekg} stroke="#5DFF8A" strokeWidth={6} fill="none" />
      <Label x={680} y={300} size={60} p={pop(t, b172.died)} color={C.red}>nearly died</Label>
      <Calendar x={1300} y={680} s={0.8} big="1960s" p={pop(t, b172.y1960)} />
      <g transform={`translate(${1920 - ramp(t, b172.quartz - 0.2, b172.quartz + 0.4) * 260} 700)`}>
        <Wristwatch x={0} y={0} s={1} color="#3B3B3B" face="#B8E6C8" />
      </g>
      <Label x={1600} y={560} size={46} p={pop(t, b172.quartz)}>quartz watches from Japan</Label>
    </Stage>
  );
};

// ---- 177-180: crystal; no springs, no gears; more accurate (412.67) ----
const b177 = { s: 412.67, crystal: W("crystal", 412.67), springs: W("springs", 415.65), gears: W("gears", 416.83), accurate: W("accurate", 418.81) };
const Quartz: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const race = t > b177.accurate - 0.2;
  return (
    <Stage t={t} from={b177.s} to={423.67}>
      <rect width={1920} height={1080} fill="#EAF3F6" />
      {!race ? (
        <>
          <Crystal x={600} y={540} s={1.8} buzz={t > b177.crystal ? t : 0} p={pop(t, b177.crystal - 0.3)} />
          <Label x={600} y={180} size={60} p={pop(t, b177.crystal)}>a tiny vibrating crystal</Label>
          <Spring x={1200} y={460} s={1.3} p={pop(t, b177.springs)} />
          <BigX x={1200} y={460} p={pop(t, b177.springs + 0.2, 0.2)} />
          <Gear x={1550} y={460} s={1.2} spin={t * 30} p={pop(t, b177.gears)} />
          <BigX x={1550} y={460} p={pop(t, b177.gears + 0.2, 0.2)} />
        </>
      ) : (
        <>
          <Wristwatch x={620} y={520} s={2} color="#3B3B3B" face="#B8E6C8" time={t * 0.2} />
          <PocketWatch x={1320} y={540} s={1.9} time={t * 0.2 + Math.sin(t * 2) * 0.05} />
          <Check x={620} y={880} p={pop(t, b177.accurate + 0.5)} />
          <Label x={1320} y={880} size={56} p={pop(t, b177.accurate + 0.8)} color={C.red}>finest Swiss... less accurate</Label>
          <Label x={960} y={140} size={70} p={pop(t, b177.accurate)}>more accurate</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 181-183: perfecting the gear; suddenly it didn't matter (423.67) ----
const b181 = { s: 423.67, perfect: W("perfecting", 423.67), sudden: W("suddenly", 427.31), matter: W("matter", 428.29) };
const GearBin: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const toss = ramp(t, b181.sudden, b181.matter + 0.2, (n) => n * n);
  return (
    <Stage t={t} from={b181.s} to={430.31}>
      <Floor y={880} />
      <Bean id="maker" x={460} y={940} s={1} t={t} hat="beret" outfit="apron" mustache mood={toss > 0.3 ? "sad" : "smile"} rightArm={armTo(200, -220)} />
      <g transform={`translate(${760 + toss * 760} ${640 - Math.sin(toss * Math.PI) * 380 + toss * 40}) rotate(${toss * 300}) scale(${1 - toss * 0.35})`}>
        <Gear x={0} y={0} s={1.6} color={C.gold} />
      </g>
      {Array.from({ length: 4 }, (_, i) => <Sparkle key={i} x={700 + i * 50} y={480 + (i % 2) * 60} s={(1 - toss) * pop(t, b181.perfect + i * 0.1) * 1.4} />)}
      <g transform="translate(1520 880)">
        <path d="M-120,-260 L120,-260 L100,0 L-100,0 Z" fill="#7D858C" stroke={C.line} strokeWidth={LW} />
        <path d="M-140,-260 L140,-260" stroke={C.line} strokeWidth={14} strokeLinecap="round" />
      </g>
      <Label x={760} y={240} size={56} p={pop(t, b181.perfect)}>centuries perfecting the gear</Label>
      <Label x={1520} y={420} size={56} p={pop(t, b181.matter)} color={C.red}>...didn't matter.</Label>
    </Stage>
  );
};

// ---- 184-187: 1970 ~90,000 jobs -> 1984 ~30,000 (430.31) ----
const b184 = { s: 430.31, y1970: W("1970", 430.31), n90: W("90", 430.31), y1984: W("1984", 435.83), n30: W("30", 435.83) };
const Jobs: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const later = t > b184.y1984 - 0.1;
  const count = later ? countUp(t, b184.y1984, b184.n30 + 0.4, 90000, 30000) : countUp(t, b184.n90 - 0.4, b184.n90 + 0.3, 0, 90000);
  return (
    <Stage t={t} from={b184.s} to={440.53}>
      <Sky />
      <Ground y={900} flat color="#C9C3B5" />
      <Calendar x={260} y={260} big={later ? "1984" : "1970"} p={pop(t, later ? b184.y1984 : b184.y1970)} />
      {Array.from({ length: 9 }, (_, i) => {
        const gone = later && i >= 3 ? ramp(t, b184.n30 - 0.2 + (8 - i) * 0.08, b184.n30 + (8 - i) * 0.08) : 0;
        return (
          <g key={i} opacity={pop(t, b184.n90 - 0.4 + i * 0.05) * (1 - gone)}>
            <Bean id={`job${i}`} x={620 + i * 140} y={920 + gone * 60} s={0.45} t={t + i} hat="beret" outfit="apron" mood={later ? "sad" : "flat"} />
          </g>
        );
      })}
      <Label x={1180} y={300} size={110} p={pop(t, b184.n90 - 0.4)} rotate={-3}>{`~${fmt(count)}`}</Label>
      <Label x={1180} y={380} size={46} p={pop(t, b184.n90)}>{later ? "(a little over 30,000 left)" : "Swiss watch jobs"}</Label>
    </Stage>
  );
};

// ---- 188-190: workshops closed; valleys lost jobs; the end? (440.53) ----
const b188 = { s: 440.53, closed: W("closed", 440.53), valleys: W("valleys", 442.13), end: W("end", 445.47) };
const Closed: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b188.s} to={447.73}>
      <Sky color="#A9B6BF" />
      <Ground y={860} color="#9DAF86" />
      {[360, 960, 1560].map((x, i) => (
        <Building key={x} x={x} y={860} w={420} h={260} color="#D9CDB4" closed={ramp(t, b188.closed + i * 0.15, b188.closed + 0.4 + i * 0.15)} label="WATCHES" />
      ))}
      {[0, 1, 2].map((i) => (
        <Bean key={i} id={`lost${i}`} x={560 + i * 400} y={960} s={0.5} t={t + i} hat="beret" mood="sad" />
      ))}
      <rect x={0} y={0} width={1920} height={1080} fill={C.line} opacity={ramp(t, b188.end - 0.1, b188.end + 0.4) * 0.85} />
      <Label x={960} y={560} size={150} p={pop(t, b188.end)} color={C.white} rotate={0}>THE END?</Label>
    </Stage>
  );
};

// ---- 191-195: 1983, a cheap plastic watch: the Swatch (447.73) ----
const b191 = { s: 447.73, y1983: W("1983", 447.73), insulting: W("insulting", 450.13), plastic: W("plastic", 454.39), swatch: W("swatch", 456.87) };
const Swatch: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b191.s} to={459.25}>
      <Floor y={880} wall="#F2E8F0" floor="#C9B6C9" />
      <Calendar x={260} y={260} big="1983" p={pop(t, b191.y1983)} />
      <Bean id="posh1" x={360} y={940} s={0.85} t={t} hat="tophat" outfit="suit" mustache mood={t > b191.plastic ? "shock" : "flat"} />
      <Bean id="posh2" x={600} y={950} s={0.8} t={t + 1} hat="tophat" outfit="suit" mood={t > b191.plastic + 0.2 ? "shock" : "flat"} />
      <g style={{ transformBox: "fill-box", transformOrigin: "center", scale: `${pop(t, b191.plastic, 0.45)}` }}>
        <Wristwatch x={1250} y={540} s={2.4} color={C.pink} face="#FFF36B" time={t * 0.3} r={-10} />
      </g>
      <Label x={960} y={160} size={58} p={pop(t, b191.insulting)}>something almost insulting...</Label>
      <Label x={1250} y={900} size={60} p={pop(t, b191.plastic)}>a cheap plastic watch</Label>
      <Label x={1600} y={300} size={110} p={pop(t, b191.swatch)} color={C.red}>SWATCH</Label>
    </Stage>
  );
};

// ---- 196-199: fun, wild colours, bought several like socks (459.25) ----
const b196 = { s: 459.25, fun: W("fun", 459.25), colors: W("colors", 460.31), several: W("several", 462.19), socks: W("socks", 463.55) };
const Socks: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b196.s} to={465.09}>
      <Sky />
      <Ground y={880} />
      <Bean id="fan" x={760} y={960} s={1.05} t={t} hat="cap" mood="smile" leftArm={leftArmTo(-150, -300)} rightArm={armTo(150, -300)}>
        {[0, 1, 2].map((i) => <Wristwatch key={`l${i}`} x={-120 + i * 8} y={-250 + i * 28} s={0.35} r={80} color={RAINBOW[i]} p={pop(t, b196.several + i * 0.1)} />)}
        {[0, 1, 2].map((i) => <Wristwatch key={`r${i}`} x={110 - i * 8} y={-250 + i * 28} s={0.35} r={-80} color={RAINBOW[i + 3]} p={pop(t, b196.several + 0.3 + i * 0.1)} />)}
      </Bean>
      {RAINBOW.map((c, i) => (
        <Wristwatch key={i} x={200 + i * 70} y={300 + (i % 2) * 120} s={0.6} r={i * 20 - 40} color={c} p={pop(t, b196.colors + i * 0.06)} />
      ))}
      <g opacity={pop(t, b196.socks)}>
        <rect x={1240} y={560} width={520} height={280} rx={16} fill={C.wood} stroke={C.line} strokeWidth={LW} />
        {[C.red, C.sea, C.gold, C.teal].map((c, i) => (
          <path key={i} d={`M${1300 + i * 115},600 l0,120 q0,40 40,40 l40,0`} stroke={c} strokeWidth={34} fill="none" strokeLinecap="round" />
        ))}
        <Label x={1500} y={520} size={56} p={1}>like socks</Label>
      </g>
      <Label x={560} y={160} size={60} p={pop(t, b196.fun)}>fun!</Label>
    </Stage>
  );
};

// ---- 200-203: Hayek merges two groups; Swatch brings money back (465.09) ----
const b200 = { s: 465.09, hayek: W("hayek", 465.99), two: W("two", 466), merge: W("merge", 466), ran: W("ran", 471.21), cheap: W("cheap", 474.21), back: W("back", 474.21) };
const Hayek: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const push = ramp(t, b200.two, b200.merge + 0.3);
  const money = t > b200.cheap - 0.1;
  return (
    <Stage t={t} from={b200.s} to={476.89}>
      <Sky />
      <Ground y={860} flat color="#C9C3B5" />
      {push < 1 ? (
        <>
          <Building x={500 + push * 230} y={860} w={360} h={260} label="GROUP 1" color="#E1D6C0" />
          <Building x={1420 - push * 230} y={860} w={360} h={260} label="GROUP 2" color="#D9CBAE" />
        </>
      ) : (
        <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b200.merge + 0.3, 0.3)}` }}>
          <Building x={960} y={860} w={640} h={320} label="ONE COMPANY" color="#E8DFCC" />
        </g>
      )}
      <Bean id="hayek" x={960} y={920 - (push >= 1 ? 0 : 0)} s={0.8} t={t} hat="none" outfit="suit" mood="smile" leftArm={leftArmTo(-140, -200)} rightArm={armTo(140, -200)} />
      <Label x={960} y={200} size={56} p={pop(t, b200.hayek)}>Nicolas Hayek</Label>
      <Label x={960} y={270} size={46} p={pop(t, b200.ran)}>(and later ran it)</Label>
      {money
        ? Array.from({ length: 10 }, (_, i) => {
            const k = ((t - b200.cheap) * 0.9 + i / 10) % 1;
            return <Coin key={i} x={400 + ((i * 137) % 1100)} y={-60 + k * 820} s={0.6} />;
          })
        : null}
      <Label x={1600} y={420} size={50} p={pop(t, b200.back)} color={C.red}>the money came back</Label>
    </Stage>
  );
};

// ---- 204-211: luxury: not accuracy -> craftsmanship, history, status (476.89) ----
const b204 = { s: 476.89, luxury: W("luxury", 476.89), accuracy: W("accuracy", 479.23), craft: W("craftsmanship", 481.89), history: W("history", 484.01), status: W("status", 484.65), saved: W("saved", 486.23), changing: W("changing", 489.57) };
const Tag: React.FC<{ x: number; y: number; text: string; p: number; color?: string }> = ({ x, y, text, p, color = C.white }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) rotate(-6) scale(${p})`}>
      <path d="M-30,-50 L220,-50 L220,50 L-30,50 L-70,0 Z" fill={color} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <circle cx={-34} cy={0} r={10} fill={C.line} />
      <text x={95} y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={text.length > 10 ? 30 : 42} fill={C.line}>{text}</text>
    </g>
  );
const Luxury: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b204.s} to={492.89}>
      <rect width={1920} height={1080} fill="#2B2440" />
      <path d="M560,1080 L760,0 L1160,0 L1360,1080 Z" fill="#FFF3C4" opacity={0.08} />
      <PocketWatch x={760} y={560} s={2.2} time={t * 0.2} color={C.gold} />
      {Array.from({ length: 6 }, (_, i) => <Sparkle key={i} x={560 + (i * 83) % 420} y={300 + (i * 61) % 500} s={(1 + Math.sin(t * 5 + i)) * 0.9 * pop(t, b204.luxury)} />)}
      <Tag x={1250} y={260} text="ACCURACY" p={pop(t, b204.accuracy)} />
      <BigX x={1350} y={260} s={0.8} p={pop(t, b204.accuracy + 0.4, 0.2)} />
      <Tag x={1250} y={460} text="CRAFTSMANSHIP" color={C.gold} p={pop(t, b204.craft)} />
      <Tag x={1250} y={620} text="HISTORY" color={C.gold} p={pop(t, b204.history)} />
      <Tag x={1250} y={780} text="STATUS" color={C.gold} p={pop(t, b204.status)} />
      <Label x={960} y={980} size={50} p={pop(t, b204.changing)} color={C.white} rotate={0}>saved by changing what it was selling</Label>
    </Stage>
  );
};

// ---- 212-216: 2009: the US caught UBS (492.89) ----
const b212 = { s: 492.89, banks: W("banks", 492.89), y2009: W("2009", 494.47), caught: W("caught", 495.89), biggest: W("biggest", 498.01), hide: W("hide", 499.89) };
const Caught: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const spot = ramp(t, b212.caught, b212.caught + 0.3);
  return (
    <Stage t={t} from={b212.s} to={503.05}>
      <Sky night={spot > 0.5} />
      <Ground y={880} flat color={spot > 0.5 ? "#4A4A52" : "#C9C3B5"} />
      <Building x={960} y={880} w={560} h={340} columns label="UBS" color="#E8E2D2" />
      {spot > 0 ? <path d="M1900,-50 L700,880 L1220,880 Z" fill="#FFF3C4" opacity={0.25 * spot} /> : null}
      <Calendar x={260} y={260} big="2009" p={pop(t, b212.y2009)} />
      <Label x={960} y={200} size={60} p={pop(t, b212.banks)} color={spot > 0.5 ? C.white : C.line}>now, the banks.</Label>
      <Label x={1600} y={300} size={60} p={pop(t, b212.caught)} color={C.gold}>CAUGHT</Label>
      <Label x={960} y={400} size={46} p={pop(t, b212.biggest)} color={C.white}>Switzerland's biggest bank</Label>
      <g opacity={pop(t, b212.hide)}>
        <Briefcase x={1400} y={840} s={0.9} />
        <Label x={1560} y={640} size={42} p={1} color={C.white}>helping Americans dodge taxes</Label>
      </g>
    </Stage>
  );
};

// ---- 217-220: paid $780 million; handed over names (503.05) ----
const b217 = { s: 503.05, d780: W("$780", 503.05), names: W("names", 507.29), hundreds: W("hundreds", 510.51), thousands: W("thousands", 512.03) };
const PaidNames: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const n = countUp(t, b217.d780 - 0.2, b217.d780 + 0.8, 0, 780);
  const files = t > b217.hundreds ? Math.min(16, Math.floor((t - b217.hundreds) * 6) + 2) : t > b217.names ? 2 : 0;
  return (
    <Stage t={t} from={b217.s} to={513.69}>
      <Floor y={880} />
      <Cash x={480} y={820} s={1.4} n={Math.max(1, Math.floor(n / 80))} />
      <Label x={480} y={300} size={100} p={pop(t, b217.d780 - 0.2)} color={C.red}>{`$${n} million`}</Label>
      <Label x={480} y={380} size={44} p={pop(t, b217.d780)}>paid</Label>
      {Array.from({ length: files }, (_, i) => (
        <Doc key={i} x={1150 + (i % 4) * 160} y={700 - Math.floor(i / 4) * 120} s={0.6} r={(i % 3) * 8 - 8} title="NAME" lines={2} />
      ))}
      <Label x={1400} y={200} size={56} p={pop(t, b217.names)}>client names handed over</Label>
      <Label x={1400} y={280} size={50} p={pop(t, b217.hundreds)} color={C.red}>{t > b217.thousands ? "thousands" : "hundreds"}</Label>
    </Stage>
  );
};

// ---- 221-222: like a magician revealing the trick on live TV (513.69) ----
const b221 = { s: 513.69, magician: W("magician", 515.03), trick: W("trick", 515.03), tv: W("tv", 515.03) };
const Magician: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const reveal = ramp(t, b221.trick - 0.2, b221.trick + 0.4, springy);
  return (
    <Stage t={t} from={b221.s} to={519.77} zoom={[1, 1.03]}>
      <rect width={1920} height={1080} fill="#1F1F28" />
      <rect x={260} y={90} width={1400} height={860} rx={40} fill="#3B3B3B" stroke={C.line} strokeWidth={LW} />
      <rect x={320} y={150} width={1280} height={740} rx={20} fill="#6A2B3A" stroke={C.line} strokeWidth={6} />
      <path d="M320,150 Q520,400 420,890 L320,890 Z M1600,150 Q1400,400 1500,890 L1600,890 Z" fill={C.red} stroke={C.line} strokeWidth={6} />
      <Bean id="magic" x={860} y={860} s={1} t={t} hat="tophat" outfit="suit" mustache mood={reveal > 0.5 ? "shock" : "smile"} rightArm={armTo(200, -100 - reveal * 160)}>
        <g transform={`translate(200 ${-100 - reveal * 160})`}>
          <path d="M-60,0 L60,0 L50,120 L-50,120 Z" fill="#1E1E1E" stroke={C.line} strokeWidth={6} />
          <g opacity={reveal}>
            <ellipse cx={0} cy={-40} rx={40} ry={34} fill={C.white} stroke={C.line} strokeWidth={5} />
            <ellipse cx={-14} cy={-100} rx={12} ry={40} fill={C.white} stroke={C.line} strokeWidth={5} />
            <ellipse cx={14} cy={-100} rx={12} ry={40} fill={C.white} stroke={C.line} strokeWidth={5} />
          </g>
          <rect x={60} y={20} width={60} height={30} fill="#1E1E1E" opacity={reveal} />
        </g>
      </Bean>
      <g opacity={pop(t, b221.tv)}>
        <rect x={1380} y={180} width={180} height={64} rx={10} fill={C.red} stroke={C.line} strokeWidth={5} />
        <text x={1470} y={226} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.white}>LIVE</text>
      </g>
      <Label x={1200} y={500} size={60} p={pop(t, b221.trick)} color={C.white}>"the trick is..."</Label>
    </Stage>
  );
};

// ---- 223-226: pressure; global data sharing; 2018 automatic (519.77) ----
const b223 = { s: 519.77, pressure: W("pressure", 519.77), signed: W("signed", 521.79), y2018: W("2018", 526.13), auto: W("automatically", 527.37), home: W("home", 527.37) };
const Sharing: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const map = t > b223.y2018 - 0.15;
  const dests: [number, number][] = [[200, 300], [1700, 200], [1750, 900], [300, 950], [960, 60], [1500, 560]];
  return (
    <Stage t={t} from={b223.s} to={533.79}>
      {!map ? (
        <>
          <Floor y={880} />
          <rect x={700} y={680} width={700} height={40} fill={C.wood} stroke={C.line} strokeWidth={LW} />
          <Bean id="signer" x={520} y={940} s={0.95} t={t} hat="alpine" mustache mood="flat" sweat rightArm={armTo(320, -260)} />
          <Doc x={1050} y={560} s={1.3} r={-4} title="SHARE DATA" p={pop(t, b223.signed - 0.3)} />
          <path d={`M980,640 q30,-20 60,0 t60,0`} stroke="#2E5CB8" strokeWidth={6} fill="none" opacity={ramp(t, b223.signed, b223.signed + 0.4)} />
          <Label x={960} y={200} size={56} p={pop(t, b223.pressure)}>the pressure didn't stop</Label>
          <Label x={1500} y={360} size={46} p={pop(t, b223.signed)}>a global system</Label>
        </>
      ) : (
        <EuropeMap>
          {dests.map(([x, y], i) => {
            const k = ((t - b223.auto + i * 0.2) % 1.4) / 1.4;
            return t > b223.auto - 0.3 ? <Envelope key={i} x={CH.x + (x - CH.x) * k} y={CH.y + (y - CH.y) * k} s={0.8} r={k * 20} /> : null;
          })}
          <Calendar x={260} y={260} big="2018" p={pop(t, b223.y2018)} />
          <Label x={960} y={980} size={50} p={pop(t, b223.home)} color={C.white} rotate={0}>account info sent home, automatically</Label>
        </EuropeMap>
      )}
    </Stage>
  );
};

// ---- 227-233: before: ask about one person, maybe "no"; now: arrives every year (533.79) ----
const b227 = { s: 533.79, before: W("before", 535.75), one: W("one", 536.83), no: W("no", 542.45), arrives: W("arrives", 544.29), year: W("year", 544.29), asks: W("asks", 547.33) };
const Mailbox: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const now = t > b227.arrives - 0.4;
  const yr = now ? 2018 + Math.min(7, Math.floor((t - b227.arrives) * 2.2)) : 2018;
  return (
    <Stage t={t} from={b227.s} to={549.77}>
      <Sky />
      <Ground y={880} />
      {!now ? (
        <>
          <House x={1350} y={900} s={1.1} />
          <SwissFlag x={1600} y={900} wave={t} />
          <Bean id="taxoff" x={700} y={940} s={0.9} t={t} hat="cap" mood="flat" rightArm={armTo(170, -200)}>
            <Doc x={180} y={-230} s={0.5} title="1 NAME" lines={2} p={pop(t, b227.one)} />
          </Bean>
          <Label x={700} y={330} size={50} p={pop(t, b227.before)}>before: ask about one person</Label>
          <Bubble x={1300} y={420} w={260} h={170} p={pop(t, b227.no)} speech tailX={1320} tailY={560}>
            <text y={26} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill={C.red}>NO.</text>
          </Bubble>
        </>
      ) : (
        <>
          <g transform="translate(960 900)">
            <rect x={-20} y={-260} width={40} height={260} fill={C.wood} stroke={C.line} strokeWidth={5} />
            <path d="M-170,-260 L-170,-420 Q-170,-500 0,-500 Q170,-500 170,-420 L170,-260 Z" fill={C.red} stroke={C.line} strokeWidth={LW} />
            {Array.from({ length: Math.min(7, Math.floor((t - b227.arrives) * 2.2) + 1) }, (_, i) => (
              <Envelope key={i} x={-60 + (i % 3) * 60} y={-520 - Math.floor(i / 3) * 50} s={0.8} r={(i % 2) * 14 - 7} />
            ))}
          </g>
          <Calendar x={340} y={300} big={String(yr)} p={1} />
          <Label x={1500} y={300} size={56} p={pop(t, b227.year)}>now: every year</Label>
          <Label x={1500} y={380} size={46} p={pop(t, b227.asks)} color={C.red}>whether anyone asks or not</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 234: the old era of secrecy was over (549.77) ----
const b234 = { s: 549.77, over: W("over", 549.77) };
const EraOver: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b234.s} to={553.65}>
      <Sky color="#AFC0CB" />
      <Ground y={860} color="#8FAF72" />
      <g transform="translate(960 880)" style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b234.s + 0.3, 0.4)}` }}>
        <path d="M-220,0 L-220,-380 Q-220,-520 0,-520 Q220,-520 220,-380 L220,0 Z" fill="#A7AEB4" stroke={C.line} strokeWidth={LW} />
        <text y={-370} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={80} fill={C.line}>R.I.P.</text>
        <text y={-270} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill={C.line}>Swiss bank</text>
        <text y={-210} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill={C.line}>secrecy</text>
        <Padlock x={0} y={-90} s={0.6} open={1} />
      </g>
      <Label x={960} y={200} size={66} p={pop(t, b234.over)}>the old era: over.</Label>
    </Stage>
  );
};

export const CH5: SceneDef[] = [
  { name: "Watches nearly died", from: 401.89, to: 412.67, Comp: NearlyDied, sfx: [...[0, 1].map((i) => S(`Beep ${i}`, 402.3 + i * 0.9, "tick.wav", 0.4)), S("Flatline", b172.died, "https://remotion.media/switch.wav", 0.4), S("1960s", b172.y1960, PAGE, 0.4), S("Quartz arrives", b172.quartz - 0.2, "swoosh.wav", 0.5)] },
  { name: "Quartz crystal", from: 412.67, to: 423.67, Comp: Quartz, sfx: [S("Crystal", b177.crystal - 0.3, "pop.wav", 0.4), S("Buzz", b177.crystal, "fly.wav", 0.35), S("Springs", b177.springs + 0.2, "bonk.wav", 0.4), S("Gears", b177.gears + 0.2, "bonk.wav", 0.4), S("Race", b177.accurate - 0.2, WHOOSH, 0.3), S("Accurate", b177.accurate + 0.5, DING, 0.4)] },
  { name: "Gear in the bin", from: 423.67, to: 430.31, Comp: GearBin, sfx: [S("Polish", b181.perfect, "sparkle.wav", 0.4), S("Toss", b181.sudden, "swoosh.wav", 0.5), S("Bin", b181.matter + 0.2, "clink.wav", 0.6)] },
  { name: "90,000 to 30,000 jobs", from: 430.31, to: 440.53, Comp: Jobs, sfx: [S("1970", b184.y1970, PAGE, 0.4), ...Array.from({ length: 9 }, (_, i) => S(`Worker ${i}`, b184.n90 - 0.4 + i * 0.05, "pop.wav", 0.15)), S("1984", b184.y1984, PAGE, 0.4), ...Array.from({ length: 6 }, (_, i) => S(`Gone ${i}`, b184.n30 - 0.2 + i * 0.08, "swoosh.wav", 0.2))] },
  { name: "Workshops closed", from: 440.53, to: 447.73, Comp: Closed, sfx: [...[0, 1, 2].map((i) => S(`Shutter ${i}`, b188.closed + i * 0.15, "thud.wav", 0.45)), S("The end", b188.end, "thud.wav", 0.7)] },
  { name: "The Swatch", from: 447.73, to: 459.25, Comp: Swatch, sfx: [S("1983", b191.y1983, PAGE, 0.4), S("Gasp", b191.plastic, "https://remotion.media/record-scratch.wav", 0.3), S("Plastic pop", b191.plastic + 0.1, "pop.wav", 0.6), S("Swatch", b191.swatch, DING, 0.4)] },
  { name: "Like socks", from: 459.25, to: 465.09, Comp: Socks, sfx: [S("Fun", b196.fun, "pop.wav", 0.4), ...Array.from({ length: 7 }, (_, i) => S(`Colour ${i}`, b196.colors + i * 0.06, "pop.wav", 0.18)), ...Array.from({ length: 6 }, (_, i) => S(`Strap ${i}`, b196.several + i * 0.1, "tick.wav", 0.3)), S("Socks drawer", b196.socks, "thud.wav", 0.4)] },
  { name: "Hayek merges", from: 465.09, to: 476.89, Comp: Hayek, sfx: [S("Hayek", b200.hayek, "pop.wav", 0.4), S("Push", b200.two, "rumble.wav", 0.5), S("Merge", b200.merge + 0.3, "thud.wav", 0.6), S("Ran it", b200.ran, "pop.wav", 0.3), S("Money back", b200.cheap, "coin.wav", 0.5), S("Money back 2", b200.cheap + 0.7, "coin.wav", 0.45), S("Money ding", b200.back, DING, 0.35)] },
  { name: "Luxury: craftsmanship, history, status", from: 476.89, to: 492.89, Comp: Luxury, sfx: [S("Luxury", b204.luxury, "sparkle.wav", 0.4), S("Accuracy tag", b204.accuracy, "pop.wav", 0.4), S("Accuracy X", b204.accuracy + 0.4, "bonk.wav", 0.4), S("Craft", b204.craft, "pop.wav", 0.4), S("History", b204.history, "pop.wav", 0.4), S("Status", b204.status, "pop.wav", 0.4), S("Saved", b204.changing, DING, 0.35)] },
  { name: "2009: UBS caught", from: 492.89, to: 503.05, Comp: Caught, sfx: [S("2009", b212.y2009, PAGE, 0.4), S("Spotlight", b212.caught, "https://remotion.media/switch.wav", 0.6), S("Caught", b212.caught + 0.1, "thud.wav", 0.5), S("Briefcase", b212.hide, "pop.wav", 0.35)] },
  { name: "$780 million, names", from: 503.05, to: 513.69, Comp: PaidNames, sfx: [...Array.from({ length: 6 }, (_, i) => S(`Count ${i}`, b217.d780 - 0.2 + i * 0.15, "tick.wav", 0.3)), S("Cash", b217.d780 + 0.8, "coin.wav", 0.5), S("Names", b217.names, PAGE, 0.4), ...Array.from({ length: 8 }, (_, i) => S(`File ${i}`, b217.hundreds + i * 0.18, "pop.wav", 0.2))] },
  { name: "Magician on live TV", from: 513.69, to: 519.77, Comp: Magician, sfx: [S("Live", b221.tv, "https://remotion.media/switch.wav", 0.4), S("Reveal", b221.trick - 0.2, "swoosh.wav", 0.4), S("Rabbit", b221.trick + 0.2, "pop.wav", 0.6), S("Gasp", b221.trick + 0.4, "https://remotion.media/record-scratch.wav", 0.3)] },
  { name: "Data sharing 2018", from: 519.77, to: 533.79, Comp: Sharing, sfx: [S("Pressure", b223.pressure, "rumble.wav", 0.3), S("Doc", b223.signed - 0.3, PAGE, 0.4), S("Signature", b223.signed, "swoosh.wav", 0.3), S("2018", b223.y2018, PAGE, 0.4), ...Array.from({ length: 6 }, (_, i) => S(`Envelope ${i}`, b223.auto + i * 0.35, "swoosh.wav", 0.22))] },
  { name: "Ask vs every year", from: 533.79, to: 549.77, Comp: Mailbox, sfx: [S("Before", b227.before, "pop.wav", 0.3), S("Knock", b227.one, "thud.wav", 0.35), S("Knock 2", b227.one + 0.25, "thud.wav", 0.35), S("No", b227.no, "bonk.wav", 0.5), S("Now", b227.arrives - 0.4, WHOOSH, 0.3), ...Array.from({ length: 7 }, (_, i) => S(`Mail ${i}`, b227.arrives + i * 0.45, "pop.wav", 0.25))] },
  { name: "Secrecy era over", from: 549.77, to: 553.65, Comp: EraOver, sfx: [S("Tombstone", b234.s + 0.3, "thud.wav", 0.6), S("Over", b234.over, "crickets.wav", 0.35)] },
];
void [Arrow, MoneyBag, Sign, CH];
