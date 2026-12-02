import React from "react";
import { Audio } from "@remotion/media";
import { AbsoluteFill, Sequence, staticFile, useVideoConfig } from "remotion";
import { TOON_SCENES, TOON_SFX } from "../StyleTests/StyleToon";
import { C, S, SceneDef, Sfx, ToonDefs, WHOOSH } from "./kit";
import { CH1 } from "./ch1";
import { CH2 } from "./ch2";
import { CH3 } from "./ch3";
import { CH4 } from "./ch4";
import { CH5 } from "./ch5";
import { CH6 } from "./ch6";

// Style E (Muted Cartoon) version of the Switzerland video. Rules: CLAUDE.md.
export const VIDEO_SECONDS = 796;

const INTRO: SceneDef[] = TOON_SCENES.map((s, i) => ({
  name: `Intro: ${s.name}`,
  from: s.from,
  to: i === TOON_SCENES.length - 1 ? 14.84 : s.to,
  Comp: s.Comp,
}));

export const ALL_SCENES: SceneDef[] = [...INTRO, ...CH1, ...CH2, ...CH3, ...CH4, ...CH5, ...CH6];

const sfxFile = (src: string) => (src.startsWith("http") ? src : staticFile(`sfx/${src}`));

const ALL_SFX: Sfx[] = [...TOON_SFX.map((s) => ({ ...s, name: `Intro: ${s.name}` })), ...ALL_SCENES.flatMap((sc) => sc.sfx ?? [])];
// A whoosh on every cut that doesn't already have its own sound at the cut.
const CUT_SFX: Sfx[] = ALL_SCENES.slice(INTRO.length)
  .filter((sc) => !ALL_SFX.some((s) => Math.abs(s.at - sc.from) < 0.15))
  .map((sc) => S(`Cut: ${sc.name}`, sc.from - 0.05, WHOOSH, 0.28));

const SFX_GAIN = 0.7;

export const SwitzerlandE: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: C.skyTop }}>
      <ToonDefs />
      {ALL_SCENES.map((sc) => (
        <Sequence key={sc.name} name={sc.name} from={Math.round(sc.from * fps)} durationInFrames={Math.max(1, Math.round((sc.to - sc.from) * fps))}>
          <sc.Comp start={sc.from} />
        </Sequence>
      ))}
      <Audio name="Voiceover" src={staticFile("voiceover.mp3")} volume={0.9} />
      {[...ALL_SFX, ...CUT_SFX].map((s, i) => (
        <Audio key={`${i}-${s.name}`} name={s.name} src={sfxFile(s.src)} from={Math.max(0, Math.round(s.at * fps))} volume={(s.volume ?? 0.5) * SFX_GAIN} />
      ))}
    </AbsoluteFill>
  );
};
