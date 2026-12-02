import React from "react";
import {
  Bean, BigX, Building, Bulb, C, Calendar, Cash, Check, Coin, Crate, Derrick, Doc, FONT, Flask, Floor, Gear, GoldBar, Ground, LW, Label, MedBox, Mountains, Nugget, Padlock, Pie, Pike, Pill, PocketWatch, S, Sign, Sky, Sparkle, Stage, SwissFlag, Wristwatch, Barrel, House,
  SceneDef, SceneProps, W, armTo, leftArmTo, pop, ramp, springy, useT, DING, PAGE, WHOOSH, RAINBOW, Boom,
} from "./kit";

// ---- 235-239: March 2023, Credit Suisse (since 1856) collapses (553.65) ----
const b235 = { s: 553.65, blow: W("blow", 553.65), y2023: W("2023", 555.89), cs: W("credit", 558.03), y1856: W("1856", 559.07), coll: W("collapsed", 562.31) };
const CreditSuisse: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const fall = ramp(t, b235.coll, b235.coll + 1.2, (n) => n * n);
  const shake = t > b235.coll ? Math.sin(t * 60) * 6 * (1 - fall) : 0;
  return (
    <Stage t={t} from={b235.s} to={564.55}>
      <Sky color="#A9B6BF" />
      <Ground y={880} flat color="#8F8F88" />
      <Calendar x={260} y={260} top="MARCH" big="2023" p={pop(t, b235.y2023)} />
      <g transform={`translate(${1060 + shake} ${880 + fall * 260}) rotate(${fall * 8})`}>
        <Building x={0} y={0} w={620} h={380} columns label="CREDIT SUISSE" color="#E2DCCB" p={pop(t, b235.cs - 0.2, 0.4)} />
      </g>
      {fall > 0.2 ? <path d="M760,880 Q1060,760 1360,880 Z" fill="#B9B3A3" stroke={C.line} strokeWidth={LW} opacity={fall} /> : null}
      <Label x={1060} y={340} size={46} p={pop(t, b235.y1856)} color={C.line}>(founded 1856)</Label>
      <Label x={960} y={160} size={60} p={pop(t, b235.blow)}>another blow</Label>
      <Label x={1560} y={300} size={60} p={pop(t, b235.coll)} color={C.red}>collapse!</Label>
    </Stage>
  );
};

// ---- 240-242: one weekend; UBS buys it for 3 billion francs; name disappears (564.55) ----
const b240 = { s: 564.55, weekend: W("weekend", 564.55), gov: W("government", 566.05), ubs: W("ubs", 566.05), three: W("3", 566.05), francs: W("francs", 566.05), disappeared: W("disappeared", 571.11) };
const Takeover: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const absorb = ramp(t, b240.disappeared - 0.2, b240.disappeared + 0.6);
  return (
    <Stage t={t} from={b240.s} to={575.07}>
      <Sky />
      <Ground y={880} flat color="#C9C3B5" />
      <Calendar x={200} y={240} s={0.7} top="SAT" big="1" p={pop(t, b240.weekend)} />
      <Calendar x={420} y={240} s={0.7} top="SUN" big="2" p={pop(t, b240.weekend + 0.2)} />
      <Building x={700} y={880} w={460} h={340} columns label="UBS" color="#E8E2D2" p={pop(t, b240.ubs - 0.1, 0.4)} />
      <g transform={`translate(${1350 - absorb * 650} 880) scale(${1 - absorb * 0.8})`} opacity={1 - absorb}>
        <Building x={0} y={0} w={420} h={280} columns label="CREDIT SUISSE" color="#C9C3B5" />
      </g>
      <Bean id="gov" x={1700} y={940} s={0.8} t={t} hat="none" outfit="suit" mood="flat" rightArm={armTo(-60, -260)} flip />
      <g transform="translate(1200 300) rotate(-6)" opacity={pop(t, b240.three)}>
        <path d="M-40,-60 L330,-60 L330,60 L-40,60 L-90,0 Z" fill={C.gold} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
        <circle cx={-44} cy={0} r={12} fill={C.line} />
        <text x={145} y={18} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={46} fill={C.line}>3 BILLION CHF</text>
      </g>
      <Label x={1700} y={480} size={44} p={pop(t, b240.gov)}>the government</Label>
      <Label x={960} y={140} size={56} p={pop(t, b240.disappeared)} color={C.red}>...and the name was gone</Label>
    </Stage>
  );
};

// ---- 243-248: everyone waited for Switzerland to get poorer. It didn't. (575.07) ----
const b243 = { s: 575.07, secrecy: W("secrecy", 578.19), bank: W("bank", 579.97), poorer: W("poorer", 585.81), didnt: W("didn't", 589.15) };
const DidNot: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const exp = ramp(t, b243.poorer - 1.2, b243.poorer + 0.3);
  const real = ramp(t, b243.didnt - 0.1, b243.didnt + 0.6);
  return (
    <Stage t={t} from={b243.s} to={590.81}>
      <rect width={1920} height={1080} fill={C.paper} />
      <g transform="translate(150 200)">
        <rect x={0} y={0} width={620} height={320} rx={20} fill={C.white} stroke={C.line} strokeWidth={LW} />
        <text x={40} y={110} fontFamily={FONT} fontWeight={700} fontSize={46} fill={C.line}>secrecy: gone</text>
        <text x={40} y={220} fontFamily={FONT} fontWeight={700} fontSize={46} fill={C.line}>giant bank: fallen</text>
        <Check x={540} y={90} s={0.5} p={pop(t, b243.secrecy)} />
        <Check x={540} y={200} s={0.5} p={pop(t, b243.bank)} />
      </g>
      <g transform="translate(900 200)">
        <path d="M0,0 L0,600 L900,600" stroke={C.line} strokeWidth={LW} fill="none" />
        <path d={`M0,150 L300,170 L${300 + 500 * exp},${170 + 380 * exp}`} stroke={C.red} strokeWidth={10} fill="none" strokeDasharray="24 16" opacity={exp > 0 ? 1 : 0} />
        <path d={`M0,150 L300,170 L${300 + 520 * real},${170 - 60 * real}`} stroke="#3E9C35" strokeWidth={14} fill="none" opacity={real > 0 ? 1 : 0} />
        <text x={0} y={-30} fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.line}>Swiss wealth</text>
      </g>
      <Label x={1450} y={760} size={46} p={pop(t, b243.poorer)} color={C.red}>expected: poorer</Label>
      <Label x={1550} y={330} size={90} p={pop(t, b243.didnt)}>It didn't.</Label>
    </Stage>
  );
};

// ---- 249-252: shiny hood ornament vs the real engine (590.81) ----
const b249 = { s: 590.81, engine: W("engine", 590.81), ornament: W("ornament", 593.89), elsewhere: W("somewhere", 596.07), where: W("where", 599.17) };
const Car: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const hood = ramp(t, b249.elsewhere, b249.elsewhere + 0.5, springy);
  return (
    <Stage t={t} from={b249.s} to={600.97}>
      <Sky />
      <Ground y={880} flat color="#8F8F88" />
      <g transform="translate(860 880)">
        <path d="M-520,-80 L-520,-200 Q-500,-240 -380,-250 L-180,-260 L-60,-380 L300,-380 L420,-260 L560,-240 Q620,-220 620,-160 L620,-80 Z" fill={C.red} stroke={C.line} strokeWidth={LW} strokeLinejoin="round" />
        <path d="M-40,-360 L280,-360 L380,-262 L-160,-262 Z" fill="#9FD6EE" stroke={C.line} strokeWidth={5} />
        <circle cx={-330} cy={-70} r={80} fill="#2A2A2A" stroke={C.line} strokeWidth={LW} />
        <circle cx={420} cy={-70} r={80} fill="#2A2A2A" stroke={C.line} strokeWidth={LW} />
        <circle cx={-330} cy={-70} r={30} fill="#A7AEB4" />
        <circle cx={420} cy={-70} r={30} fill="#A7AEB4" />
        <g transform={`translate(-520 -250) rotate(${-hood * 55})`}>
          <path d="M0,0 L340,-10 L340,10 L0,30 Z" fill={C.redDark} stroke={C.line} strokeWidth={6} />
          <g transform="translate(40 -10)">
            <path d="M0,0 L-20,-60 L20,-60 Z" fill={C.gold} stroke={C.line} strokeWidth={5} />
            <Sparkle x={0} y={-80} s={1 + Math.sin(t * 6) * 0.3} />
          </g>
        </g>
        <g opacity={hood}>
          <rect x={-480} y={-240} width={260} height={130} rx={10} fill="#4A4A4A" stroke={C.line} strokeWidth={5} />
          <text x={-350} y={-150} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={90} fill={C.gold}>?</text>
        </g>
      </g>
      <Label x={560} y={220} size={50} p={pop(t, b249.ornament)}>secret accounts =</Label>
      <Label x={560} y={290} size={56} p={pop(t, b249.ornament + 0.3)} color={C.red}>the shiny hood ornament</Label>
      <Label x={1450} y={300} size={60} p={pop(t, b249.where)}>so where's the engine?</Label>
    </Stage>
  );
};

// ---- 253-256: today's exports: pharma > half; watches ~26 billion francs (600.97) ----
const b253 = { s: 600.97, today: W("today", 600.97), y2024: W("2024", 603.57), half: W("half", 605.27), watch: W("watch", 610.07), n26: W("26", 610.07) };
const Exports: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b253.s} to={614.67}>
      <rect width={1920} height={1080} fill={C.paper} />
      <Calendar x={240} y={250} big="2024" p={pop(t, b253.y2024)} />
      <Pie x={760} y={580} r={300} frac={0.52 * ramp(t, b253.half - 0.5, b253.half + 0.3)} color={C.teal} rest="#E3DCC9" />
      <MedBox x={860} y={480} s={0.7} p={pop(t, b253.half)} />
      <Label x={760} y={210} size={56} p={pop(t, b253.today)}>what Switzerland sells today</Label>
      <Label x={760} y={960} size={50} p={pop(t, b253.half)} color={C.line} rotate={0}>chemicals & pharma: more than half</Label>
      <PocketWatch x={1500} y={500} s={1.4} time={t * 0.2} p={pop(t, b253.watch)} />
      <Label x={1500} y={800} size={70} p={pop(t, b253.n26)} color={C.red}>~26 billion CHF</Label>
      <Label x={1500} y={870} size={40} p={pop(t, b253.n26 + 0.3)}>in watch exports</Label>
    </Stage>
  );
};

// ---- 257-258: banks still manage ~1/5 of cross-border private wealth (614.67) ----
const b257 = { s: 614.67, without: W("without", 614.67), fifth: W("fifth", 616.75), outside: W("outside", 618) };
const Fifth: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b257.s} to={623.87}>
      <Sky />
      <Ground y={900} flat color="#C9C3B5" />
      <Pie x={760} y={520} r={300} frac={0.2 * ramp(t, b257.fifth - 0.3, b257.fifth + 0.4)} color={C.red} rest={C.sea} />
      <path d="M520,400 Q620,360 700,420 Q740,500 640,560 Q560,600 520,520 Z M860,700 Q960,640 1000,720 Q960,800 880,780 Z" fill={C.grass} stroke={C.line} strokeWidth={5} opacity={0.8} />
      <Label x={1450} y={360} size={56} p={pop(t, b257.without)}>even without secrecy...</Label>
      <Label x={1450} y={470} size={80} p={pop(t, b257.fifth)} color={C.red}>~1/5</Label>
      <Label x={1450} y={550} size={40} p={pop(t, b257.outside)}>of the private wealth the world</Label>
      <Label x={1450} y={600} size={40} p={pop(t, b257.outside)}>keeps outside its home country</Label>
    </Stage>
  );
};

// ---- 259-264: hard to copy; can't drill or dig; inside people's heads (623.87) ----
const b259 = { s: 623.87, copy: W("copy", 626.09), drill: W("drill", 627.97), dig: W("dig", 629.43), heads: W("heads", 631.15), serious: W("serious", 634.07) };
const Heads: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const head = t > b259.heads - 0.15;
  return (
    <Stage t={t} from={b259.s} to={638.49}>
      <Sky />
      <Ground y={880} />
      {!head ? (
        <>
          <Derrick x={560} y={880} s={1.1} p={pop(t, b259.drill - 0.2)} />
          <BigX x={560} y={660} p={pop(t, b259.drill + 0.3, 0.2)} />
          <g opacity={pop(t, b259.dig - 0.2)}>
            <path d="M1300,880 L1340,560" stroke={C.wood} strokeWidth={18} strokeLinecap="round" />
            <path d="M1290,860 Q1250,960 1330,980 Q1400,960 1360,870 Z" fill="#A7AEB4" stroke={C.line} strokeWidth={6} />
          </g>
          <BigX x={1320} y={740} p={pop(t, b259.dig + 0.3, 0.2)} />
          <Label x={960} y={200} size={70} p={pop(t, b259.copy)}>hard to copy</Label>
        </>
      ) : (
        <>
          <Bean id="bighead" x={960} y={1500} s={2.6} t={t} hat="alpine" mustache mood="smile" />
          <Gear x={900} y={600} s={0.6} spin={t * 60} />
          <Gear x={1010} y={560} s={0.4} spin={-t * 90} color={C.gold} />
          <Bulb x={960} y={330} s={0.8} p={pop(t, b259.heads)} />
          <Label x={1500} y={420} size={60} p={pop(t, b259.heads)}>it lives in people's heads</Label>
          <Label x={1500} y={520} size={46} p={pop(t, b259.serious)} color={C.red}>and the Swiss take that seriously</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 265-270: vocational training at 15-16; classroom + company; respected career (638.49) ----
const b265 = { s: 638.49, age: W("15", 638.49), two: W("two", 640.45), voc: W("vocational", 640.45), classroom: W("classroom", 644.65), company: W("company", 644.65), trade: W("trade", 649.39), backup: W("backup", 651.59), respected: W("respected", 655.03) };
const Apprentice: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const week = t > b265.classroom - 0.3 && t < b265.backup - 0.2;
  const career = t >= b265.backup - 0.2;
  const walk = ramp(t, b265.voc, b265.voc + 1.2, (n) => n);
  const days = ["MON", "TUE", "WED", "THU", "FRI"];
  return (
    <Stage t={t} from={b265.s} to={657.11}>
      <Sky />
      <Ground y={880} flat color="#C9C3B5" />
      {!week && !career ? (
        <>
          <Building x={1500} y={880} w={420} h={260} label="WORKSHOP" color="#E1D3B6" chimney smoke={t * 0.5} />
          <Building x={420} y={880} w={360} h={240} label="SCHOOL" color="#E8E0CC" />
          {[0, 1, 2].map((i) => {
            const toWork = i < 2;
            const x = 960 + (toWork ? walk * (380 + i * 90) : -walk * 300);
            return <Bean key={i} id={`teen${i}`} x={x - 90 + i * 90} y={920} s={0.5} t={t + i} hat="cap" legs={walk > 0 && walk < 1 ? t * 2.5 + i : undefined} flip={!toWork && walk > 0} />;
          })}
          <Label x={960} y={220} size={56} p={pop(t, b265.age)}>age 15 or 16</Label>
          <Label x={960} y={300} size={60} p={pop(t, b265.two)} color={C.red}>~2/3 choose vocational training</Label>
        </>
      ) : null}
      {week ? (
        <>
          {days.map((d, i) => {
            const school = i < 2;
            return (
              <g key={d} transform={`translate(${380 + i * 290} 520)`} opacity={pop(t, (school ? b265.classroom : b265.company) + i * 0.08)}>
                <rect x={-120} y={-160} width={240} height={320} rx={20} fill={school ? "#B9D7EF" : "#F6C88F"} stroke={C.line} strokeWidth={LW} />
                <text y={-100} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={44} fill={C.line}>{d}</text>
                {school ? <Doc x={0} y={30} s={0.5} lines={3} /> : <Gear x={0} y={30} s={0.8} spin={t * 40} />}
              </g>
            );
          })}
          <Label x={530} y={830} size={50} p={pop(t, b265.classroom)}>classroom</Label>
          <Label x={1250} y={830} size={50} p={pop(t, b265.company)}>a real company</Label>
          <Label x={960} y={160} size={60} p={pop(t, b265.trade)} color={C.red}>learning a real trade</Label>
        </>
      ) : null}
      {career ? (
        <>
          <Bean id="tech" x={760} y={940} s={1} t={t} hat="hardhat" mood="smile" rightArm={armTo(140, -300)}>
            <circle cx={-10} cy={-180} r={30} fill={C.gold} stroke={C.line} strokeWidth={5} opacity={pop(t, b265.respected)} />
            <path d="M-30,-215 L-10,-250 L10,-215" stroke={C.red} strokeWidth={12} fill="none" opacity={pop(t, b265.respected)} />
          </Bean>
          <Sign x={1350} y={480} w={360} h={140} text="PLAN B?" size={70} p={pop(t, b265.backup)} />
          <BigX x={1350} y={480} s={1.1} p={pop(t, b265.backup + 0.5, 0.2)} />
          <Label x={1350} y={760} size={64} p={pop(t, b265.respected)} color={C.red}>a respected career</Label>
        </>
      ) : null}
    </Stage>
  );
};

// ---- 271-274: difficult things; medicine factory; doctorates; fractions of a gram (657.11) ----
const b271 = { s: 657.11, difficult: W("difficult", 657.11), factory: W("factory", 662.71), doctorates: W("doctorates", 665.77), measure: W("measure", 668.29), gram: W("gram", 668.29) };
const Factory1: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const inside = t > b271.doctorates - 0.6;
  return (
    <Stage t={t} from={b271.s} to={674.09}>
      {!inside ? (
        <>
          <Sky />
          <Ground y={880} flat color="#C9C3B5" />
          <Building x={960} y={880} w={760} h={380} label="MEDICINE FACTORY" color="#E6ECEF" chimney smoke={t * 0.5} p={pop(t, b271.factory - 0.2, 0.4)} />
          <Label x={960} y={200} size={56} p={pop(t, b271.difficult)}>very good at making difficult things</Label>
        </>
      ) : (
        <>
          <Floor y={880} wall="#E8F0F3" floor="#B9C4CA" />
          <Bean id="phd" x={360} y={940} s={0.85} t={t} hat="gradcap" outfit="labcoat" mood="smile" />
          <Label x={360} y={420} size={46} p={pop(t, b271.doctorates)}>not just PhDs...</Label>
          <Bean id="techm" x={1000} y={940} s={0.9} t={t} hat="goggles" outfit="labcoat" mood="flat" rightArm={armTo(220, -230)} />
          <g transform="translate(1350 760)" opacity={pop(t, b271.measure - 0.2)}>
            <rect x={-200} y={-80} width={400} height={180} rx={16} fill="#D4D9DD" stroke={C.line} strokeWidth={LW} />
            <rect x={-140} y={-130} width={280} height={50} rx={8} fill="#A7AEB4" stroke={C.line} strokeWidth={5} />
            <rect x={-150} y={-20} width={300} height={90} rx={10} fill="#1E2B23" stroke={C.line} strokeWidth={5} />
            <text y={48} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={60} fill="#5DFF8A">0.001 g</text>
            <circle cx={0} cy={-140} r={6} fill={C.white} stroke={C.line} strokeWidth={2} />
          </g>
          <Label x={1350} y={420} size={50} p={pop(t, b271.gram)} color={C.red}>tiny fractions of a gram</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 275-279: clean rooms; never skip a step, even on a boring Tuesday (674.09) ----
const b275 = { s: 674.09, cleaner: W("cleaner", 674.09), skip: W("skip", 677.21), tuesday: W("tuesday", 679.13), purpose: W("purpose", 681.81), teens: W("teens", 684.47) };
const Factory2: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const teens = t > b275.purpose - 0.15;
  return (
    <Stage t={t} from={b275.s} to={686.43}>
      <Floor y={880} wall="#F1F7F9" floor="#DCE6EA" />
      {!teens ? (
        <>
          {Array.from({ length: 8 }, (_, i) => <Sparkle key={i} x={200 + i * 210} y={300 + (i % 3) * 140} s={pop(t, b275.cleaner + i * 0.06) * 1.6 * (1 + Math.sin(t * 5 + i) * 0.2)} />)}
          <Label x={560} y={180} size={56} p={pop(t, b275.cleaner)}>cleaner than a hospital</Label>
          <g transform="translate(1250 560)" opacity={pop(t, b275.skip - 0.2)}>
            <rect x={-260} y={-260} width={520} height={520} rx={20} fill={C.white} stroke={C.line} strokeWidth={LW} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={-200} y={-200 + i * 110} width={60} height={60} rx={8} fill="none" stroke={C.line} strokeWidth={5} />
                <path d={`M-140,${-170 + i * 110} L180,${-170 + i * 110}`} stroke="#9A9A9A" strokeWidth={10} strokeLinecap="round" />
                <Check x={-170} y={-175 + i * 110} s={0.35} p={pop(t, b275.skip + i * 0.25)} />
              </g>
            ))}
          </g>
          <Calendar x={420} y={620} big="TUE" top="" p={pop(t, b275.tuesday)} />
          <Label x={420} y={860} size={46} p={pop(t, b275.tuesday)}>(even a boring one)</Label>
        </>
      ) : (
        <>
          <Bean id="teentech" x={760} y={940} s={0.7} t={t} hat="hardhat" mood="smile" rightArm={armTo(150, -200)}>
            <path d="M150,-200 L200,-260" stroke="#A7AEB4" strokeWidth={14} strokeLinecap="round" />
          </Bean>
          <Bean id="mentor" x={1150} y={940} s={0.9} t={t} hat="hardhat" mustache mood="smile" flip />
          <Label x={960} y={260} size={60} p={pop(t, b275.purpose)}>trained on purpose</Label>
          <Label x={960} y={340} size={50} p={pop(t, b275.teens)} color={C.red}>starting in their teens</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 280-281: research; Global Innovation Index every year since 2011 (686.43) ----
const b280 = { s: 686.43, research: W("research", 686.43), topped: W("topped", 689.45), y2011: W("2011", 689.45) };
const Research: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b280.s} to={694.87}>
      <Floor y={880} wall="#E8F0F3" floor="#B9C4CA" />
      {[0, 1, 2].map((i) => <Flask key={i} x={260 + i * 150} y={760} s={0.7} color={RAINBOW[i + 3]} bubble={t} p={pop(t, b280.research + i * 0.1)} />)}
      <Label x={410} y={420} size={50} p={pop(t, b280.research)}>heavy research</Label>
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i} transform={`translate(${900 + i * 120} 820)`} style={{ transformBox: "fill-box", transformOrigin: "center bottom", scale: `${pop(t, b280.topped + i * 0.12)}` }}>
          <path d="M-36,-120 L36,-120 Q40,-60 0,-40 Q-40,-60 -36,-120 Z" fill={C.gold} stroke={C.line} strokeWidth={5} />
          <rect x={-8} y={-40} width={16} height={24} fill={C.gold} stroke={C.line} strokeWidth={4} />
          <rect x={-30} y={-16} width={60} height={16} fill={C.woodDark} stroke={C.line} strokeWidth={4} />
          <text y={-80} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.line}>#1</text>
        </g>
      ))}
      <Label x={1320} y={420} size={50} p={pop(t, b280.topped)}>Global Innovation Index: #1</Label>
      <Label x={1320} y={500} size={56} p={pop(t, b280.y2011)} color={C.red}>every year since 2011</Label>
    </Stage>
  );
};

// ---- 282-285: careful with money; 2001 debt brake; ~85% yes (694.87) ----
const b282 = { s: 694.87, careful: W("careful", 694.87), y2001: W("2001", 697.99), voters: W("voters", 699.71), brake: W("break", 699.71), n85: W("85", 702.63) };
const DebtBrake: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b282.s} to={705.45}>
      <Sky />
      <Ground y={880} flat color="#C9C3B5" />
      <Calendar x={240} y={250} big="2001" p={pop(t, b282.y2001)} />
      <g transform="translate(700 880)" opacity={pop(t, b282.voters - 0.2)}>
        <rect x={-150} y={-260} width={300} height={260} rx={12} fill="#B9D7EF" stroke={C.line} strokeWidth={LW} />
        <rect x={-80} y={-270} width={160} height={20} rx={6} fill={C.line} />
        {[0, 1, 2].map((i) => {
          const k = ((t - b282.voters + i * 0.3) % 0.9) / 0.9;
          return <rect key={i} x={-40 + i * 10} y={-420 + k * 160} width={80} height={60} rx={6} fill={C.white} stroke={C.line} strokeWidth={4} opacity={k < 0.95 ? 1 : 0} />;
        })}
        <text y={-110} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={56} fill={C.line}>VOTE</text>
      </g>
      <Pie x={1350} y={520} r={240} frac={0.85 * ramp(t, b282.n85 - 0.2, b282.n85 + 0.6)} color="#5DBB46" rest={t > b282.n85 ? C.red : "#E3DCC9"} />
      <Label x={1350} y={860} size={80} p={pop(t, b282.n85)}>~85% YES</Label>
      <Label x={960} y={150} size={60} p={pop(t, b282.brake)} color={C.red}>the "debt brake"</Label>
    </Stage>
  );
};

// ---- 286-288: can't spend more than it earns; a lock on your own credit card (705.45) ----
const b286 = { s: 705.45, spending: W("spending", 705.45), earns: W("earns", 705.45), lock: W("lock", 709.93), card: W("card", 709.93), did: W("did", 713.59) };
const CardLock: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const lockScene = t > b286.lock - 0.4;
  const tilt = Math.sin(t * 2) * 3;
  return (
    <Stage t={t} from={b286.s} to={715.37}>
      <Sky />
      <Ground y={880} flat color="#C9C3B5" />
      {!lockScene ? (
        <g transform="translate(960 820)">
          <path d="M0,0 L0,-420" stroke={C.line} strokeWidth={16} />
          <path d="M-120,40 L120,40 L0,-20 Z" fill={C.wood} stroke={C.line} strokeWidth={LW} />
          <g transform={`translate(0 -420) rotate(${tilt})`}>
            <path d="M-360,0 L360,0" stroke={C.line} strokeWidth={14} />
            <path d="M-360,0 L-440,160 L-280,160 Z M360,0 L280,160 L440,160 Z" fill="none" stroke={C.line} strokeWidth={5} />
            <Cash x={-360} y={150} s={0.7} n={3} />
            <Cash x={360} y={150} s={0.7} n={3} />
          </g>
          <Label x={-360} y={-560} size={50} p={pop(t, b286.spending)}>spending</Label>
          <Label x={360} y={-560} size={50} p={pop(t, b286.earns)}>earning</Label>
        </g>
      ) : (
        <>
          <g transform="translate(960 520) rotate(-8)">
            <rect x={-300} y={-190} width={600} height={380} rx={36} fill="#2E5CB8" stroke={C.line} strokeWidth={LW} />
            <rect x={-230} y={-90} width={110} height={80} rx={12} fill={C.gold} stroke={C.line} strokeWidth={5} />
            <path d="M-230,90 L120,90" stroke={C.white} strokeWidth={16} strokeLinecap="round" opacity={0.7} />
          </g>
          <Padlock x={1150} y={560} s={1.6} p={pop(t, b286.card)} />
          <Bean id="voter" x={400} y={940} s={0.9} t={t} hat="alpine" mustache mood="smile" />
          <Label x={960} y={160} size={56} p={pop(t, b286.lock)}>a lock on your own credit card</Label>
          <Label x={400} y={420} size={60} p={pop(t, b286.did)} color={C.red}>the Swiss did.</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 289-293: trust: the franc, the products, the rules (715.37) ----
const b289 = { s: 715.37, trust: W("trust", 719.89), franc: W("franc", 721.07), products: W("products", 723.09), rules: W("rules", 725.19), change: W("change", 725.19) };
const Trust: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  return (
    <Stage t={t} from={b289.s} to={728.65}>
      <rect width={1920} height={1080} fill={C.paper} />
      <Label x={960} y={260} size={200} p={pop(t, b289.trust, 0.4)} rotate={-3}>TRUST.</Label>
      <Coin x={480} y={700} s={2.4} label="CHF" p={pop(t, b289.franc)} />
      <g transform="translate(960 700)" opacity={pop(t, b289.products)}>
        <rect x={-130} y={-120} width={260} height={240} rx={14} fill={C.white} stroke={C.line} strokeWidth={LW} />
        <rect x={-50} y={-40} width={100} height={100} fill={C.red} stroke={C.line} strokeWidth={5} />
        <path d="M0,-20 L0,40 M-30,10 L30,10" stroke={C.white} strokeWidth={16} />
      </g>
      <g transform="translate(1440 700)" opacity={pop(t, b289.rules)}>
        <path d="M-130,140 L-130,-100 Q-130,-160 0,-160 Q130,-160 130,-100 L130,140 Z" fill="#A7AEB4" stroke={C.line} strokeWidth={LW} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M-80,${-80 + i * 50} L80,${-80 + i * 50}`} stroke={C.line} strokeWidth={8} strokeLinecap="round" opacity={0.6} />)}
      </g>
      <Label x={480} y={960} size={44} p={pop(t, b289.franc)} rotate={0}>the franc</Label>
      <Label x={960} y={960} size={44} p={pop(t, b289.products)} rotate={0}>the products</Label>
      <Label x={1440} y={1030} size={40} p={pop(t, b289.change)} rotate={0}>rules that don't suddenly change</Label>
    </Stage>
  );
};

// ---- 294-303: close the loop: started poor; sold its young men (728.65) ----
const b294 = { s: 728.65, loop: W("loop", 728.65), poor: W("poor", 730.97), coal: W("coal", 732.71), sea: W("sea", 733.93), oil: W("oil", 734.87), farm: W("farmland", 735.85), men: W("men", 740.75), wars: W("wars", 741.95) };
const Loop: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const soldiers = t > b294.men - 1.6;
  const icons = [
    { at: b294.coal, el: <path d="M-60,40 Q-70,-20 -20,-40 Q30,-60 60,-10 Q70,40 -60,40 Z" fill="#2A2A2A" stroke={C.line} strokeWidth={6} /> },
    { at: b294.sea, el: <path d="M-80,0 q20,-30 40,0 t40,0 t40,0 t40,0" stroke={C.sea} strokeWidth={18} fill="none" strokeLinecap="round" /> },
    { at: b294.oil, el: <Barrel x={0} y={60} s={0.5} /> },
    { at: b294.farm, el: <path d="M-80,40 L80,40 L60,-10 L-60,-10 Z M-40,-10 q0,-40 10,-50 M0,-10 q0,-40 10,-50 M40,-10 q0,-40 10,-50" fill={C.grass} stroke={C.line} strokeWidth={6} /> },
  ];
  return (
    <Stage t={t} from={b294.s} to={744.19}>
      <Sky />
      <Ground y={880} />
      {!soldiers ? (
        <>
          <Label x={960} y={160} size={60} p={pop(t, b294.loop)}>closing the loop</Label>
          <Label x={960} y={420} size={60} p={pop(t, b294.poor)} color={C.red}>it started poor:</Label>
          {icons.map((ic, i) => (
            <g key={i} transform={`translate(${420 + i * 360} 660) scale(${pop(t, ic.at) * 1.4})`}>
              {ic.el}
              <BigX x={0} y={0} s={0.7} p={pop(t, ic.at + 0.25, 0.15)} />
            </g>
          ))}
        </>
      ) : (
        <>
          <Mountains base={760} />
          <Ground y={760} />
          {Array.from({ length: 5 }, (_, i) => (
            <Bean key={i} id={`ls${i}`} x={-200 + ((t - b294.men + 1.6) * 260) % 2400 + i * 240} y={960} s={0.55} t={t} hat="helmet" legs={t * 2 + i * 0.5} rightArm={armTo(100, -210)}>
              <Pike x={100} y={-40} len={420} />
            </Bean>
          ))}
          <Label x={960} y={200} size={60} p={pop(t, b294.men)}>first, it sold its young men</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 304-310: the better version: X instead of Y (744.19) ----
const b304 = { s: 744.19, soldiers: W("soldiers", 744.19), skill: W("skill", 748.95), watches: W("watches", 750.79), medicines: W("medicines", 752.87), refined: W("refined", 754.87), stability: W("stability", 758.09) };
const Swaps: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const rows = [
    { at: b304.skill, from: <Pike x={0} y={50} len={100} />, to: <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.line}>SKILL</text>, label: "skill, not soldiers" },
    { at: b304.watches, from: <path d="M-50,10 l100,0 l-14,-26 l-72,0 Z" fill="#9AA3AA" stroke={C.line} strokeWidth={5} />, to: <PocketWatch x={0} y={0} s={0.4} />, label: "watches, not iron" },
    { at: b304.medicines, from: <path d="M-40,20 Q-46,-14 -10,-24 Q30,-34 40,0 Q44,24 -40,20 Z" fill="#2A2A2A" stroke={C.line} strokeWidth={5} />, to: <Pill x={0} y={0} s={0.6} />, label: "medicines, not coal" },
    { at: b304.refined, from: <Nugget x={0} y={0} s={0.9} />, to: <GoldBar x={0} y={0} s={0.8} />, label: "refined gold, not mined" },
    { at: b304.stability, from: <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={C.line}>SIZE</text>, to: <SwissFlag x={-40} y={-40} s={0.55} pole={false} />, label: "stability, not size" },
  ];
  return (
    <Stage t={t} from={b304.s} to={760.63}>
      <rect width={1920} height={1080} fill={C.paper} />
      <Label x={960} y={110} size={60} p={pop(t, b304.soldiers)}>a better version of the same idea</Label>
      {rows.map((r, i) => {
        const y = 230 + i * 170;
        const swap = ramp(t, r.at - 0.1, r.at + 0.3, springy);
        return (
          <g key={i} opacity={pop(t, r.at - 0.4)}>
            <circle cx={560} cy={y} r={70} fill={C.white} stroke={C.line} strokeWidth={6} />
            <g transform={`translate(560 ${y}) scale(${1 - swap * 0.3})`} opacity={1 - swap * 0.6}>{r.from}</g>
            <path d={`M660,${y} L780,${y}`} stroke={C.line} strokeWidth={8} opacity={swap} />
            <path d={`M760,${y - 20} L785,${y} L760,${y + 20}`} stroke={C.line} strokeWidth={8} fill="none" opacity={swap} />
            <circle cx={880} cy={y} r={70} fill="#FFF3C4" stroke={C.line} strokeWidth={6} opacity={swap} />
            <g transform={`translate(880 ${y}) scale(${swap})`}>{r.to}</g>
            <text x={1000} y={y + 18} fontFamily={FONT} fontWeight={700} fontSize={54} fill={C.line} opacity={swap}>{r.label}</text>
          </g>
        );
      })}
    </Stage>
  );
};

// ---- 311-315: secrecy headlines -> barely flinched; quartz -> reinvented (760.63) ----
const b311 = { s: 760.63, headlines: W("headlines", 760.63), flinched: W("flinched", 763.87), quartz: W("quartz", 765.89), reinvented: W("reinvented", 768.85) };
const Flinch: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const fly = ramp(t, b311.headlines, b311.flinched + 0.3, (n) => n);
  const watch = t > b311.quartz - 0.15;
  return (
    <Stage t={t} from={b311.s} to={772.09}>
      <Sky />
      <Ground y={880} />
      {!watch ? (
        <>
          <Bean id="calm2" x={760} y={940} s={1} t={t} hat="alpine" mustache mood="flat" />
          <g transform={`translate(${1900 - fly * 1000} ${300 + Math.sin(fly * 6) * 40}) rotate(${fly * 380})`} opacity={fly < 1 ? 1 : 0}>
            <rect x={-150} y={-100} width={300} height={200} fill={C.paper} stroke={C.line} strokeWidth={6} />
            <text y={-40} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={C.line}>SECRECY</text>
            <text y={10} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={36} fill={C.red}>IS OVER!</text>
          </g>
          <Label x={1350} y={600} size={60} p={pop(t, b311.flinched)}>...barely flinched.</Label>
        </>
      ) : (
        <>
          <Wristwatch x={560} y={520} s={1.5} color="#3B3B3B" face="#B8E6C8" />
          <path d="M760,520 L900,520" stroke={C.line} strokeWidth={10} />
          <path d="M880,496 L906,520 L880,544" stroke={C.line} strokeWidth={10} fill="none" />
          <Wristwatch x={1100} y={520} s={1.5} color={C.pink} face="#FFF36B" p={pop(t, b311.reinvented)} />
          <PocketWatch x={1500} y={520} s={1.3} p={pop(t, b311.reinvented + 0.3)} />
          <Sparkle x={1600} y={400} s={pop(t, b311.reinvented + 0.4) * 1.6} />
          <Label x={960} y={200} size={56} p={pop(t, b311.reinvented)}>reinvented what a watch is for</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 316-319: the lesson: not what's under the ground (772.09) ----
const b316 = { s: 772.09, lesson: W("lesson", 772.09), ground: W("ground", 773.45), know: W("know", 776.73), trusts: W("trusts", 779.07) };
const Lesson: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const up = t > b316.know - 0.15;
  return (
    <Stage t={t} from={b316.s} to={782.11}>
      <Sky />
      {!up ? (
        <>
          <rect x={0} y={460} width={1920} height={620} fill="#8A6A4E" stroke={C.line} strokeWidth={LW} />
          <rect x={0} y={420} width={1920} height={60} fill={C.grass} stroke={C.line} strokeWidth={LW} />
          <ellipse cx={600} cy={820} rx={240} ry={100} fill="#1E1E1E" stroke={C.line} strokeWidth={LW} opacity={pop(t, b316.ground)} />
          <Nugget x={1300} y={800} s={1.6} p={pop(t, b316.ground + 0.2)} />
          <BigX x={960} y={780} s={1.4} p={pop(t, b316.ground + 0.6, 0.2)} />
          <Label x={960} y={240} size={60} p={pop(t, b316.lesson)}>the lesson:</Label>
          <Label x={960} y={330} size={50} p={pop(t, b316.ground)} color={C.red}>wealth isn't what's under the ground</Label>
        </>
      ) : (
        <>
          <Ground y={880} />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <Bean id={`k${i}`} x={420 + i * 300} y={940} s={0.7} t={t + i} hat={(["hardhat", "goggles", "beret"] as const)[i]} mood="smile" />
              <Bulb x={420 + i * 300} y={500} s={0.45} p={pop(t, b316.know + i * 0.12)} />
            </g>
          ))}
          <g transform="translate(1500 640)" opacity={pop(t, b316.trusts)}>
            <circle r={180} fill={C.sea} stroke={C.line} strokeWidth={LW} />
            <path d="M-120,-60 Q-40,-120 20,-80 Q60,-20 -20,20 Q-100,40 -120,-60 Z M40,60 Q120,30 140,90 Q100,140 40,120 Z" fill={C.grass} stroke={C.line} strokeWidth={5} />
            <Check x={150} y={-160} s={0.7} p={pop(t, b316.trusts + 0.3)} />
          </g>
          <Label x={720} y={240} size={56} p={pop(t, b316.know)}>it's what its people know how to do</Label>
          <Label x={1500} y={360} size={50} p={pop(t, b316.trusts)} color={C.red}>...and whether the world trusts them</Label>
        </>
      )}
    </Stage>
  );
};

// ---- 320-325: oceans of oil vs rocks -> knowledge never runs out (782.11) ----
const b320 = { s: 782.11, oil: W("oil", 782.11), poor: W("poor", 782.11), rocks: W("rocks", 786.91), knowledge: W("knowledge", 788.97), never: W("never", 793.11), out: W("out", 794.63) };
const Ending: React.FC<SceneProps> = ({ start }) => {
  const t = useT(start);
  const swiss = t > b320.rocks - 0.2;
  const glow = ramp(t, b320.knowledge - 0.2, b320.knowledge + 0.6);
  const drain = ramp(t, b320.never - 0.4, b320.out + 0.4);
  return (
    <Stage t={t} from={b320.s} to={796}>
      <Sky />
      {!swiss ? (
        <>
          <path d="M0,700 L1920,700 L1920,1080 L0,1080 Z" fill="#1E1E1E" />
          <path d="M0,700 Q480,670 960,700 T1920,700" stroke="#4A4A4A" strokeWidth={10} fill="none" />
          <Derrick x={1400} y={720} s={1} />
          <Derrick x={1650} y={720} s={0.8} />
          <g transform="translate(600 720)">
            <path d="M-130,0 L130,0 L110,40 L-110,40 Z" fill={C.wood} stroke={C.line} strokeWidth={LW} />
            <Bean id="oilguy" x={0} y={0} s={0.6} t={t} mood="sad" leftArm={leftArmTo(-110, -100)} rightArm={armTo(110, -100)} />
          </g>
          <Label x={960} y={200} size={56} p={pop(t, b320.oil)} color={C.line}>sitting on oceans of oil...</Label>
          <Label x={960} y={280} size={56} p={pop(t, b320.poor)} color={C.red}>...still poor</Label>
        </>
      ) : (
        <>
          <Mountains base={760} />
          <Ground y={760} />
          <path d="M760,880 Q860,700 1000,690 Q1140,700 1180,880 Z" fill={C.rock} stroke={C.line} strokeWidth={LW} />
          <Bean id="rockguy" x={960} y={720} s={0.75} t={t} hat="alpine" mustache mood="smile" leftArm={leftArmTo(-110, -360)} rightArm={armTo(110, -360)} />
          <Bulb x={960} y={260} s={1.1} glow={glow} p={glow} />
          <Label x={480} y={300} size={60} p={pop(t, b320.rocks)}>Switzerland: rocks.</Label>
          <Label x={1480} y={300} size={60} p={pop(t, b320.knowledge)} color={C.red}>→ knowledge</Label>
          <g transform="translate(300 760)" opacity={pop(t, b320.never - 0.4)}>
            <rect x={-80} y={-200} width={160} height={200} rx={14} fill={C.white} stroke={C.line} strokeWidth={LW} />
            <rect x={-60} y={-180 + 160 * drain} width={120} height={160 * (1 - drain)} fill="#1E1E1E" />
            <text y={50} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={40} fill={C.line}>oil</text>
          </g>
          <g transform="translate(1600 640)" opacity={pop(t, b320.never)}><path d="M0,0 C-60,-90 -180,-90 -180,0 C-180,90 -60,90 0,0 C60,-90 180,-90 180,0 C180,90 60,90 0,0 Z" fill="none" stroke={C.line} strokeWidth={28} /><path d="M0,0 C-60,-90 -180,-90 -180,0 C-180,90 -60,90 0,0 C60,-90 180,-90 180,0 C180,90 60,90 0,0 Z" fill="none" stroke={C.gold} strokeWidth={14} /></g>
        </>
      )}
    </Stage>
  );
};

export const CH6: SceneDef[] = [
  { name: "Credit Suisse collapses", from: 553.65, to: 564.55, Comp: CreditSuisse, sfx: [S("Blow", b235.blow, "thud.wav", 0.5), S("2023", b235.y2023, PAGE, 0.4), S("CS appears", b235.cs - 0.2, "pop.wav", 0.4), S("1856", b235.y1856, "pop.wav", 0.3), S("Collapse", b235.coll, "rumble.wav", 0.7), S("Collapse thud", b235.coll + 1.1, "thud.wav", 0.7)] },
  { name: "UBS takes over", from: 564.55, to: 575.07, Comp: Takeover, sfx: [S("Weekend", b240.weekend, PAGE, 0.4), S("Weekend 2", b240.weekend + 0.2, PAGE, 0.3), S("UBS", b240.ubs - 0.1, "thud.wav", 0.5), S("Price", b240.three, "coin.wav", 0.5), S("Absorb", b240.disappeared - 0.2, "swoosh.wav", 0.5)] },
  { name: "It didn't", from: 575.07, to: 590.81, Comp: DidNot, sfx: [S("Check 1", b243.secrecy, "pop.wav", 0.4), S("Check 2", b243.bank, "pop.wav", 0.4), S("Expected", b243.poorer - 1.2, "marker.wav", 0.4), S("Didn't", b243.didnt, DING, 0.45)] },
  { name: "Hood ornament", from: 590.81, to: 600.97, Comp: Car, sfx: [S("Shine", b249.ornament, "sparkle.wav", 0.5), S("Hood", b249.elsewhere, "clink.wav", 0.5), S("Where", b249.where, "pop.wav", 0.4)] },
  { name: "Exports today", from: 600.97, to: 614.67, Comp: Exports, sfx: [S("2024", b253.y2024, PAGE, 0.4), S("Pie", b253.half - 0.5, "swoosh.wav", 0.4), S("Half", b253.half, DING, 0.35), S("Watch", b253.watch, "tick.wav", 0.4), S("26 billion", b253.n26, "coin.wav", 0.5)] },
  { name: "A fifth of the world's wealth", from: 614.67, to: 623.87, Comp: Fifth, sfx: [S("Without", b257.without, "pop.wav", 0.3), S("Fifth", b257.fifth - 0.3, "swoosh.wav", 0.4), S("Fifth ding", b257.fifth + 0.3, DING, 0.35)] },
  { name: "Inside people's heads", from: 623.87, to: 638.49, Comp: Heads, sfx: [S("Copy", b259.copy, "pop.wav", 0.3), S("Derrick", b259.drill - 0.2, "thud.wav", 0.4), S("Derrick X", b259.drill + 0.3, "bonk.wav", 0.4), S("Shovel", b259.dig - 0.2, "clink.wav", 0.4), S("Shovel X", b259.dig + 0.3, "bonk.wav", 0.4), S("Head", b259.heads - 0.15, WHOOSH, 0.3), S("Bulb", b259.heads, DING, 0.4)] },
  { name: "Apprenticeships", from: 638.49, to: 657.11, Comp: Apprentice, sfx: [S("Teens", b265.age, "pop.wav", 0.3), S("Two thirds", b265.two, "pop.wav", 0.4), ...Array.from({ length: 4 }, (_, i) => S(`Steps ${i}`, b265.voc + i * 0.3, "tick.wav", 0.2)), S("Week", b265.classroom - 0.3, WHOOSH, 0.3), ...Array.from({ length: 5 }, (_, i) => S(`Day ${i}`, (i < 2 ? b265.classroom : b265.company) + i * 0.08, "pop.wav", 0.2)), S("Plan B", b265.backup, "pop.wav", 0.4), S("Plan B X", b265.backup + 0.5, "bonk.wav", 0.4), S("Respected", b265.respected, DING, 0.4)] },
  { name: "Medicine factory", from: 657.11, to: 674.09, Comp: Factory1, sfx: [S("Factory", b271.factory - 0.2, "thud.wav", 0.5), S("Inside", b271.doctorates - 0.6, WHOOSH, 0.3), S("PhD", b271.doctorates, "pop.wav", 0.4), S("Scale", b271.measure - 0.2, "clink.wav", 0.35), S("Gram beep", b271.gram, "tick.wav", 0.5)] },
  { name: "Clean rooms, boring Tuesday", from: 674.09, to: 686.43, Comp: Factory2, sfx: [S("Clean", b275.cleaner, "sparkle.wav", 0.5), ...[0, 1, 2, 3].map((i) => S(`Check ${i}`, b275.skip + i * 0.25, "tick.wav", 0.35)), S("Tuesday", b275.tuesday, PAGE, 0.35), S("Teens", b275.purpose - 0.15, WHOOSH, 0.3)] },
  { name: "Innovation index", from: 686.43, to: 694.87, Comp: Research, sfx: [S("Research", b280.research, "water.wav", 0.3), ...Array.from({ length: 8 }, (_, i) => S(`Trophy ${i}`, b280.topped + i * 0.12, "pop.wav", 0.22)), S("2011", b280.y2011, DING, 0.4)] },
  { name: "Debt brake vote", from: 694.87, to: 705.45, Comp: DebtBrake, sfx: [S("2001", b282.y2001, PAGE, 0.4), ...[0, 1, 2].map((i) => S(`Ballot ${i}`, b282.voters + i * 0.3, "swoosh.wav", 0.2)), S("Brake", b282.brake, "thud.wav", 0.4), S("85", b282.n85, DING, 0.4)] },
  { name: "Lock on the credit card", from: 705.45, to: 715.37, Comp: CardLock, sfx: [S("Scale", b286.spending, "clink.wav", 0.3), S("Card", b286.lock - 0.4, WHOOSH, 0.3), S("Lock", b286.card, "clink.wav", 0.6), S("Swiss did", b286.did, "pop.wav", 0.4)] },
  { name: "Trust", from: 715.37, to: 728.65, Comp: Trust, sfx: [S("Trust", b289.trust, "thud.wav", 0.6), S("Franc", b289.franc, "coin.wav", 0.5), S("Products", b289.products, "pop.wav", 0.4), S("Rules", b289.rules, "thud.wav", 0.4)] },
  { name: "Close the loop", from: 728.65, to: 744.19, Comp: Loop, sfx: [S("Loop", b294.loop, "marker.wav", 0.4), S("Poor", b294.poor, "pop.wav", 0.3), ...[b294.coal, b294.sea, b294.oil, b294.farm].flatMap((a, i) => [S(`Icon ${i}`, a, "pop.wav", 0.35), S(`Icon X ${i}`, a + 0.25, "bonk.wav", 0.3)]), S("Soldiers", b294.men - 1.6, WHOOSH, 0.3), ...Array.from({ length: 5 }, (_, i) => S(`March ${i}`, b294.men - 1.4 + i * 0.5, "thud.wav", 0.2))] },
  { name: "Better version", from: 744.19, to: 760.63, Comp: Swaps, sfx: [S("Better", b304.soldiers, "pop.wav", 0.3), ...[b304.skill, b304.watches, b304.medicines, b304.refined, b304.stability].map((a, i) => S(`Swap ${i}`, a - 0.1, "swoosh.wav", 0.4)), ...[b304.skill, b304.watches, b304.medicines, b304.refined].map((a, i) => S(`Swap pop ${i}`, a + 0.2, "pop.wav", 0.3)), S("Stability ding", b304.stability + 0.3, DING, 0.35)] },
  { name: "Barely flinched", from: 760.63, to: 772.09, Comp: Flinch, sfx: [S("Newspaper", b311.headlines, PAGE, 0.5), S("Whizz", b311.headlines + 0.3, "swoosh.wav", 0.4), S("Flinch crickets", b311.flinched + 0.1, "crickets.wav", 0.35), S("Quartz", b311.quartz - 0.15, WHOOSH, 0.3), S("Reinvented", b311.reinvented, "pop.wav", 0.5), S("Luxury", b311.reinvented + 0.4, "sparkle.wav", 0.4)] },
  { name: "The lesson", from: 772.09, to: 782.11, Comp: Lesson, sfx: [S("Lesson", b316.lesson, "pop.wav", 0.3), S("Underground", b316.ground, "rumble.wav", 0.4), S("Ground X", b316.ground + 0.6, "bonk.wav", 0.4), S("People", b316.know - 0.15, WHOOSH, 0.3), ...[0, 1, 2].map((i) => S(`Bulb ${i}`, b316.know + i * 0.12, "pop.wav", 0.3)), S("Trust", b316.trusts, DING, 0.4)] },
  { name: "Rocks into knowledge", from: 782.11, to: 796, Comp: Ending, sfx: [S("Oil", b320.oil, "water.wav", 0.3), S("Poor", b320.poor, "crickets.wav", 0.35), S("Rocks", b320.rocks - 0.2, "thud.wav", 0.5), S("Knowledge", b320.knowledge, "sparkle.wav", 0.5), S("Knowledge ding", b320.knowledge + 0.4, DING, 0.4), S("Oil drains", b320.never - 0.4, "swoosh.wav", 0.4), S("Infinity", b320.never, "pop.wav", 0.5), S("Final ding", b320.out + 0.3, DING, 0.45)] },
];
void [Building, Cash, Crate, Doc, House, Sign, Boom, Coin];
