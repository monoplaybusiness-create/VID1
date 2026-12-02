import React from "react";
import {
  Arrow, BabyBottle, Bean, BigX, Boom, Bubble, Building, C, CH, Calendar, Coin, Doc, EuropeMap, FONT, Floor, GoldBar, Ground, LW, Label, MoneyBag, Mountains, Nugget, Padlock, Pie, S, Sign, Sky, Sparkle, Stage, SwissFlag, Vault,
  SceneDef, SceneProps, W, armTo, leftArmTo, pop, ramp, springy, useT, DING, PAGE, WHOOSH, Briefcase, Cash,
} from "./kit";

// ---- 133-137: Nestlé (301.32) ----
const b133 = { s: 301.32, food: W("food", 301.32), y1867: W("1867", 303.32), vevey: W("vevey", 304.9), nestle: W("nestl", 306.44), milk: W("milk", 306.44), babies: W("babies", 306.44), grew: W("grew", 313.06), nestle2: W("nestl", 314) };
const Nestle: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const grow = t > b133.grew - 0.1;
  return (
    <Stage t={t} from={b133.s} to={316.48}>
      <Sky />
      <path d="M0,760 L1920,760 L1920,1080 L0,1080 Z" fill={C.sea} />
      <Mountains base={760} scale={0.7} />
      <path d="M0,820 Q960,790 1920,820 L1920,1080 L0,1080 Z" fill={C.grass} stroke={C.line} strokeWidth={LW} />
      <Calendar x={260} y={250} big="1867" p={pop(t, b133.y1867)} />
      <Label x={960} y={150} size={60} p={pop(t, b133.food)}>food followed the same rule</Label>
      <Label x={1650} y={720} size={44} p={pop(t, b133.vevey)} color={C.white} rotate={0}>Vevey</Label>
      {!grow ? (
        <>
          <Bean id="henri" x={700} y={960} s={0.9} t={t} hat="none" outfit="labcoat" mustache mood="smile" rightArm={armTo(150, -220)}>
            <BabyBottle x={170} y={-250} s={0.7} p={pop(t, b133.milk)} />
          </Bean>
          <g opacity={pop(t, b133.babies)}>
            <rect x={1020} y={820} width={260} height={110} rx={16} fill={C.wood} stroke={C.line} strokeWidth={LW} />
            <Bean id="baby" x={1150} y={850} s={0.32} t={t} mood="smile" />
          </g>
          <Label x={700} y={420} size={46} p={pop(t, b133.nestle)}>Henri Nestlé, pharmacist</Label>
          <Label x={1150} y={640} size={42} p={pop(t, b133.babies)}>milk food for babies</Label>
        </>
      ) : (
        <g style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b133.grew, 0.5)}` }}>
          <Building x={960} y={860} w={700} h={360} label="NESTLÉ" color="#E9E3D2" />
          <BabyBottle x={1420} y={760} s={0.9} />
        </g>
      )}
    </Stage>
  );
};

// ---- 138-144: gold refining (316.48) ----
const b138 = { s: 316.48, gold: W("gold", 316.48), mine: W("mine", 318.66), estimates: W("estimates", 320.86), two: W("two", 322.44), rough: W("rough", 326.4), shiny: W("shiny", 328.02), trusted: W("trusted", 329.42) };
const Refinery: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const belt = t > b138.rough - 0.2;
  const flow = (t * 160) % 200;
  return (
    <Stage t={t} from={b138.s} to={331.72}>
      <Sky />
      {!belt ? (
        <>
          <Ground y={860} flat color="#B49A76" />
          <path d="M150,860 L150,620 Q300,500 450,620 L450,860 Z" fill="#231A14" stroke={C.line} strokeWidth={LW} />
          <BigX x={300} y={700} s={1.1} p={pop(t, b138.mine)} />
          <Label x={300} y={420} size={50} p={pop(t, b138.mine)}>no gold mines</Label>
          <Pie x={1150} y={540} r={250} frac={(2 / 3) * ramp(t, b138.two, b138.two + 0.8)} color={C.gold} rest="#D9D2BF" />
          <Label x={1150} y={190} size={50} p={pop(t, b138.estimates)}>by common estimates...</Label>
          <Label x={1550} y={900} size={70} p={pop(t, b138.two)} color={C.line}>~2/3 of the world's gold</Label>
          <Label x={1550} y={980} size={40} p={pop(t, b138.two + 0.3)}>goes through Swiss refineries</Label>
        </>
      ) : (
        <>
          <Floor y={900} />
          <rect x={0} y={720} width={1920} height={40} fill="#555B61" stroke={C.line} strokeWidth={LW} />
          <Building x={960} y={720} w={460} h={360} label="REFINERY" color="#D7DEE3" chimney smoke={t * 0.6} />
          {[0, 1, 2, 3].map((i) => {
            const x = ((i * 200 + flow) % 800) - 40;
            return <Nugget key={`n${i}`} x={x} y={690} s={0.9} />;
          })}
          {[0, 1, 2, 3].map((i) => {
            const x = 1200 + ((i * 200 + flow) % 760);
            return <GoldBar key={`g${i}`} x={x} y={690} s={0.9} p={ramp(t, b138.shiny - 0.2, b138.shiny)} />;
          })}
          {Array.from({ length: 5 }, (_, i) => (
            <Sparkle key={i} x={1300 + i * 120} y={600 + Math.sin(t * 5 + i) * 20} s={pop(t, b138.shiny + i * 0.08) * 1.3} />
          ))}
          <Label x={380} y={480} size={60} p={pop(t, b138.rough)}>comes in rough</Label>
          <Label x={1560} y={420} size={60} p={pop(t, b138.shiny)} color={C.red}>leaves shiny...</Label>
          <Label x={1560} y={500} size={60} p={pop(t, b138.trusted)} color={C.red}>& trusted</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 145-150: invisible product: safety; 1815 neutrality (331.72) ----
const b145 = { s: 331.72, invisible: W("invisible", 334.9), safety: W("safety", 337.42), y1815: W("1815", 339.72), napoleon: W("napoleon", 341.24), defeated: W("defeated", 341.24), powers: W("powers", 343.84), neutral: W("neutrality", 343.84) };
const Shield: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) =>
  p <= 0 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * p})`}>
      <path d="M0,-170 L150,-120 Q150,60 0,170 Q-150,60 -150,-120 Z" fill={C.red} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
      <path d="M0,-80 L0,80 M-80,0 L80,0" stroke={C.white} strokeWidth={40} />
    </g>
  );
const Safety: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const history = t > b145.y1815 - 0.15;
  const fall = ramp(t, b145.defeated, b145.defeated + 0.5, (n) => n * n);
  return (
    <Stage t={t} from={b145.s} to={348.26}>
      <Sky />
      <Ground y={860} />
      {!history ? (
        <>
          <Bean id="sell" x={560} y={920} s={0.9} t={t} hat="alpine" mustache mood="smile" rightArm={armTo(170, -230)} leftArm={leftArmTo(-150, -230)} />
          <rect x={700} y={580} width={260} height={180} rx={12} fill="none" stroke={C.line} strokeWidth={LW} strokeDasharray="20 14" opacity={pop(t, b145.invisible)} />
          <Label x={830} y={520} size={46} p={pop(t, b145.invisible)}>(invisible)</Label>
          <Shield x={1350} y={560} p={pop(t, b145.safety, 0.4)} />
          <Label x={1350} y={300} size={80} p={pop(t, b145.safety)} color={C.red}>SAFETY</Label>
        </>
      ) : (
        <>
          <Calendar x={260} y={250} big="1815" p={pop(t, b145.y1815)} />
          <g transform={`translate(560 920) rotate(${fall * 85})`}>
            <Bean id="nap" x={0} y={0} s={0.85} t={t} hat="bicorne" mood={fall > 0 ? "shock" : "flat"} rightArm="M62,-190 L40,-150" />
          </g>
          <Label x={560} y={430} size={46} p={pop(t, b145.napoleon)}>Napoleon</Label>
          {[0, 1, 2].map((i) => (
            <g key={i} opacity={pop(t, b145.powers + i * 0.1)}>
              <Bean id={`pw${i}`} x={1000 + i * 230} y={920} s={0.65} t={t + i} hat="crown" mustache rightArm={armTo(120, -170)} />
            </g>
          ))}
          <Doc x={1690} y={620} s={1.1} r={8} title="NEUTRAL" stamp="FOREVER" p={pop(t, b145.neutral)} />
          <Label x={1300} y={300} size={60} p={pop(t, b145.neutral)} color={C.red}>permanent neutrality</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 151-152: neighbours at war; Switzerland stays out (348.26) ----
const b151 = { s: 348.26, war: W("war", 348.26), stayed: W("stayed", 351.42) };
const Wars: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const booms: [number, number, number][] = [[500, 500, 0], [1250, 260, 0.3], [1180, 820, 0.6], [1620, 520, 0.15], [640, 760, 0.45], [1450, 380, 0.8], [400, 300, 1.0]];
  return (
    <Stage t={t} from={b151.s} to={353.86}>
      <EuropeMap swiss={C.land}>
        {booms.map(([x, y, d], i) => {
          const p = ((t - b151.s - d) % 1.2) / 1.2;
          return t - b151.s > d ? <Boom key={i} x={x} y={y} s={0.8} p={p} /> : null;
        })}
        <g transform={`translate(${CH.x} ${CH.y - 20}) scale(0.35)`}>
          <Bean id="calm" x={0} y={0} t={t} hat="alpine" mustache mood="smile" />
        </g>
      </EuropeMap>
      <Label x={960} y={130} size={60} p={pop(t, b151.war)} color={C.white}>war after war...</Label>
      <Label x={960} y={680} size={50} p={pop(t, b151.stayed)} color={C.white} rotate={0}>Switzerland: mostly out</Label>
    </Stage>
  );
};

// ---- 153-156: rich & nervous -> somewhere boring and stable (353.86) ----
const b153 = { s: 353.86, nervous: W("nervous", 353.86), money: W("money", 355.68), invaded: W("invaded", 357.58), boring: W("boring", 360.04), stable: W("stable", 360.04) };
const Nervous: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const calm = t > b153.boring - 0.2;
  return (
    <Stage t={t} from={b153.s} to={363.16}>
      <Sky color={calm ? undefined : "#B9C8D2"} />
      <Ground y={860} flat color={calm ? "#C9C3B5" : "#9DB57A"} />
      <Bean id="nerv" x={420} y={920} s={0.95} t={t} hat="tophat" outfit="suit" mustache sweat={!calm} mood={calm ? "smile" : "shock"} rightArm={armTo(150, -170)}>
        <MoneyBag x={170} y={-150} s={0.7} />
      </Bean>
      {!calm ? (
        <Bubble x={1150} y={420} w={560} h={380} p={pop(t, b153.money)} tailX={620} tailY={560}>
          <g transform="translate(0 110)">
            <rect x={-160} y={-200} width={320} height={200} fill="#B8B0A0" stroke={C.line} strokeWidth={6} />
            {[-160, -96, -32, 32, 96].map((x) => <rect key={x} x={x} y={-240} width={44} height={44} fill="#B8B0A0" stroke={C.line} strokeWidth={6} />)}
            <Boom x={80} y={-160} s={0.8} p={((t - b153.invaded) % 0.8) / 0.8} />
          </g>
          <BigX x={0} y={0} s={1.3} p={pop(t, b153.invaded + 0.4, 0.2)} />
        </Bubble>
      ) : (
        <>
          <Vault x={1200} y={860} s={1.1} />
          <SwissFlag x={1500} y={860} wave={t} />
          <Sign x={1200} y={330} w={360} h={110} text="BORING" size={70} p={pop(t, b153.boring)} />
          <Label x={1200} y={200} size={60} p={pop(t, b153.stable)} color={C.red}>...and stable. perfect.</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 157-160: 1934 law; stability & silence (363.16) ----
const b157 = { s: 363.16, y1934: W("1934", 363.16), crime: W("crime", 365.28), reveal: W("reveal", 365.28), stability: W("stability", 370.16), silence: W("silence", 370.16) };
const Law1934: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const zip = ramp(t, b157.reveal, b157.reveal + 0.4);
  return (
    <Stage t={t} from={b157.s} to={373.6}>
      <Floor y={880} wall="#E5DDCB" floor="#8C6E52" />
      <Calendar x={260} y={260} big="1934" p={pop(t, b157.y1934)} />
      <Doc x={760} y={520} s={1.6} title="LAW" stamp="CRIME" p={pop(t, b157.crime)} />
      <Label x={760} y={200} size={46} p={pop(t, b157.crime)}>reveal client info = a crime</Label>
      <Bean id="banker" x={1400} y={940} s={1.05} t={t} hat="none" outfit="suit" mustache mood="flat">
        <g opacity={zip}>
          <rect x={-28} y={-280} width={56} height={22} rx={4} fill={C.white} stroke={C.line} strokeWidth={4} />
          <path d={`M-26,-269 L${-26 + zip * 52},-269`} stroke={C.line} strokeWidth={4} strokeDasharray="4 4" />
        </g>
      </Bean>
      <Label x={1400} y={260} size={56} p={pop(t, b157.stability)}>stability +</Label>
      <Label x={1400} y={340} size={56} p={pop(t, b157.silence)} color={C.red}>silence</Label>
    </Stage>
  );
};

// ---- 161-163: money poured in; honest savings; hiding from tax collectors (373.6) ----
const b161 = { s: 373.6, poured: W("poured", 373.6), honest: W("honest", 375.9), tax: W("tax", 378.6) };
const PouredIn: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const phase2 = t > b161.honest - 0.15;
  const starts: [number, number][] = [[100, 200], [300, 1000], [1800, 150], [1850, 900], [960, -50], [100, 700]];
  return (
    <Stage t={t} from={b161.s} to={381.32}>
      {!phase2 ? (
        <EuropeMap>
          {starts.map(([x, y], i) => {
            const k = ((t - b161.poured + i * 0.17) % 1.1) / 1.1;
            return t > b161.poured - 0.3 ? <Coin key={i} x={x + (CH.x - x) * k} y={y + (CH.y - y) * k} s={0.7 - k * 0.3} /> : null;
          })}
          <Label x={960} y={130} size={60} p={pop(t, b161.poured)} color={C.white}>money poured in</Label>
        </EuropeMap>
      ) : (
        <>
          <Sky />
          <Ground y={860} flat color="#C9C3B5" />
          <g transform="translate(560 560)">
            <Coin x={0} y={0} s={2.4} />
            <ellipse cx={0} cy={-130} rx={80} ry={20} fill="none" stroke={C.gold} strokeWidth={10} />
          </g>
          <Label x={560} y={300} size={56} p={pop(t, b161.honest)}>honest savings</Label>
          <g transform="translate(1200 560)" opacity={pop(t, b161.tax - 1.2)}>
            <Coin x={0} y={0} s={2.4} />
            <rect x={-70} y={-40} width={60} height={34} rx={8} fill={C.line} />
            <rect x={10} y={-40} width={60} height={34} rx={8} fill={C.line} />
            <path d="M-10,-26 L10,-26" stroke={C.line} strokeWidth={6} />
          </g>
          <Bean id="taxman" x={1650} y={920} s={0.8} t={t} hat="cap" mood="flat" rightArm={armTo(-20, -260)} flip>
            <g transform="translate(-20 -280)">
              <circle r={40} fill="#CDEFFB" stroke={C.line} strokeWidth={6} />
              <path d="M28,28 L70,70" stroke={C.line} strokeWidth={12} strokeLinecap="round" />
            </g>
          </Bean>
          <Label x={1300} y={300} size={56} p={pop(t, b161.tax)} color={C.red}>hiding from tax collectors</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 164-167: the famous story: rich foreigners, numbered accounts, grey suits (381.32) ----
const b164 = { s: 381.32, famous: W("famous", 381.32), rich: W("rich", 384.16), numbered: W("numbered", 385.3), quiet: W("quiet", 386.6), suits: W("suits", 386.6) };
const Famous: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b164.s} to={389.14}>
      <Floor y={880} wall="#2F3A4A" floor="#3B2F28" />
      <rect x={0} y={0} width={1920} height={880} fill="#2F3A4A" />
      <circle cx={960} cy={-200} r={10} fill="#FFF3C4" />
      <path d="M960,-100 L500,880 L1420,880 Z" fill="#FFF3C4" opacity={0.12} />
      <Label x={960} y={150} size={60} p={pop(t, b164.famous)} color={C.white}>the famous story:</Label>
      <g opacity={pop(t, b164.rich)}>
        <Bean id="foreign" x={420} y={920} s={0.85} t={t} hat="tophat" mustache rightArm={armTo(150, -130)}>
          <Briefcase x={170} y={-80} s={0.8} />
        </Bean>
        <Label x={420} y={330} size={46} p={pop(t, b164.rich)} color={C.white}>rich foreigners</Label>
      </g>
      <g opacity={pop(t, b164.numbered)}>
        <Doc x={960} y={560} s={1.2} title="Nº 7" lines={3} />
        <Label x={960} y={330} size={46} p={pop(t, b164.numbered)} color={C.white}>numbered accounts</Label>
      </g>
      <g opacity={pop(t, b164.quiet)}>
        <Bean id="grey" x={1500} y={920} s={0.85} t={t} outfit="suit" mustache rightArm="M62,-190 Q90,-250 56,-296" />
        <Label x={1500} y={330} size={46} p={pop(t, b164.suits)} color={C.white}>quiet bankers in grey suits</Label>
        <Label x={1660} y={560} size={56} p={pop(t, b164.quiet + 0.3)} color={C.white}>shh.</Label>
      </g>
    </Stage>
  );
};

// ---- 168-171: a weakness; someone powerful decides (389.14) ----
const b168 = { s: 389.14, look: W("look", 389.14), weak: W("weakness", 390.9), machine: W("machine", 393.44), hide: W("hide", 393.44), secrets: W("secrets", 397.28), powerful: W("powerful", 397.28), dont: W("don't", 399) };
const Weakness: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const crack = ramp(t, b168.weak, b168.weak + 0.5);
  const hand = ramp(t, b168.powerful - 0.2, b168.dont + 0.2);
  return (
    <Stage t={t} from={b168.s} to={401.89}>
      <Floor y={880} />
      <g transform="translate(960 880)">
        <rect x={-380} y={-460} width={760} height={460} rx={30} fill="#A7AEB4" stroke={C.line} strokeWidth={LW} />
        <circle cx={-200} cy={-300} r={70} fill="#8E959C" stroke={C.line} strokeWidth={6} />
        <circle cx={0} cy={-300} r={70} fill="#8E959C" stroke={C.line} strokeWidth={6} />
        <circle cx={200} cy={-300} r={70} fill="#8E959C" stroke={C.line} strokeWidth={6} />
        {[-200, 0, 200].map((x, i) => <path key={i} transform={`translate(${x} -300) rotate(${t * (i % 2 ? -90 : 90)})`} d="M-60,0 L60,0 M0,-60 L0,60" stroke={C.line} strokeWidth={10} />)}
        <rect x={-300} y={-150} width={600} height={90} rx={12} fill={C.white} stroke={C.line} strokeWidth={6} />
        <text y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={50} fill={C.line}>MONEY MACHINE</text>
        <path d={`M120,-460 L80,-380 L140,-320 L90,${-320 + crack * 140}`} stroke={C.line} strokeWidth={8} fill="none" opacity={crack} />
      </g>
      <Padlock x={960} y={360} s={0.9} p={pop(t, b168.hide)} />
      <Label x={960} y={180} size={56} p={pop(t, b168.machine)}>powered by helping people hide things</Label>
      <Label x={1600} y={420} size={60} p={pop(t, b168.weak)} color={C.red}>a weakness</Label>
      {hand > 0 ? (
        <g transform={`translate(${960 + 600 * (1 - hand)} ${-300 + hand * 520})`}>
          <path d="M-60,-500 L-60,-60 Q-90,-40 -80,0 L80,0 Q100,-40 60,-60 L60,-500 Z" fill="#F2D2B6" stroke={C.line} strokeWidth={LW} />
          <path d="M-80,0 Q-90,60 -60,80 M-40,0 L-40,90 M0,0 L0,95 M40,0 L40,90 M80,0 Q90,60 60,80" stroke={C.line} strokeWidth={LW} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      <Label x={420} y={420} size={50} p={pop(t, b168.secrets)}>secrets last until...</Label>
    </Stage>
  );
};

export const CH4: SceneDef[] = [
  { name: "Nestlé", from: 301.32, to: 316.48, Comp: Nestle, sfx: [S("Food", b133.food, "pop.wav", 0.3), S("1867", b133.y1867, PAGE, 0.4), S("Vevey", b133.vevey, "water.wav", 0.3), S("Bottle", b133.milk, "pop.wav", 0.4), S("Baby", b133.babies, "sparkle.wav", 0.3), S("Grows", b133.grew, "rumble.wav", 0.5), S("Nestlé ding", b133.nestle2, DING, 0.35)] },
  { name: "Gold refining", from: 316.48, to: 331.72, Comp: Refinery, sfx: [S("No mines", b138.mine, "bonk.wav", 0.4), S("Pie", b138.two, "swoosh.wav", 0.4), S("Two thirds", b138.two + 0.8, DING, 0.35), S("Factory", b138.rough - 0.2, WHOOSH, 0.3), S("Belt", b138.rough, "rumble.wav", 0.35), S("Shiny", b138.shiny, "sparkle.wav", 0.5), S("Trusted", b138.trusted, "coin.wav", 0.4)] },
  { name: "Selling safety, 1815", from: 331.72, to: 348.26, Comp: Safety, sfx: [S("Invisible", b145.invisible, "swoosh.wav", 0.3), S("Shield", b145.safety, "thud.wav", 0.5), S("Safety ding", b145.safety + 0.3, DING, 0.35), S("1815", b145.y1815, PAGE, 0.4), S("Napoleon falls", b145.defeated + 0.45, "thud.wav", 0.6), ...[0, 1, 2].map((i) => S(`Power ${i}`, b145.powers + i * 0.1, "pop.wav", 0.3)), S("Neutral stamp", b145.neutral, "thud.wav", 0.5)] },
  { name: "War after war", from: 348.26, to: 353.86, Comp: Wars, sfx: [...Array.from({ length: 9 }, (_, i) => S(`Boom ${i}`, 348.3 + i * 0.6, "thud.wav", 0.4)), S("Stayed out", b151.stayed, "pop.wav", 0.4)] },
  { name: "Rich and nervous", from: 353.86, to: 363.16, Comp: Nervous, sfx: [S("Nervous", b153.nervous, "pop.wav", 0.3), S("Bubble", b153.money, "pop.wav", 0.4), S("Invaded", b153.invaded, "thud.wav", 0.5), S("X", b153.invaded + 0.4, "bonk.wav", 0.4), S("Calm", b153.boring - 0.2, WHOOSH, 0.3), S("Boring", b153.boring, "crickets.wav", 0.35), S("Stable", b153.stable, DING, 0.35)] },
  { name: "1934 secrecy law", from: 363.16, to: 373.6, Comp: Law1934, sfx: [S("1934", b157.y1934, PAGE, 0.4), S("Law", b157.crime, "thud.wav", 0.6), S("Zip", b157.reveal, "swoosh.wav", 0.4), S("Stability", b157.stability, "pop.wav", 0.4), S("Silence", b157.silence, "crickets.wav", 0.3)] },
  { name: "Money poured in", from: 373.6, to: 381.32, Comp: PouredIn, sfx: [...Array.from({ length: 6 }, (_, i) => S(`Coin in ${i}`, b161.poured + i * 0.3, "coin.wav", 0.3)), S("Honest", b161.honest, "sparkle.wav", 0.35), S("Sunglasses", b161.tax - 1.2, "pop.wav", 0.4), S("Tax collector", b161.tax, "pop.wav", 0.4)] },
  { name: "The famous story", from: 381.32, to: 389.14, Comp: Famous, sfx: [S("Spotlight", b164.famous, SWITCH_SFX(), 0.4), S("Foreigners", b164.rich, "pop.wav", 0.4), S("Accounts", b164.numbered, PAGE, 0.4), S("Bankers", b164.quiet, "pop.wav", 0.4), S("Shh", b164.quiet + 0.3, "swoosh.wav", 0.3)] },
  { name: "A weakness", from: 389.14, to: 401.89, Comp: Weakness, sfx: [S("Machine hum", b168.look, "rumble.wav", 0.3), S("Crack", b168.weak, "https://remotion.media/bone-crack.wav", 0.4), S("Lock", b168.hide, "clink.wav", 0.4), S("Hand", b168.powerful - 0.2, "swoosh.wav", 0.5), S("Hand thud", b168.dont + 0.2, "thud.wav", 0.6)] },
];
function SWITCH_SFX() {
  return "https://remotion.media/switch.wav";
}
void [Arrow, Cash, Mountains, springy, GoldBar];
