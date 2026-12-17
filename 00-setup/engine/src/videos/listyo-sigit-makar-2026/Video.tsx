import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { BurnFlash, clamp, useSec } from "../../styles/dossier/kit";
import { ChapterData, ChapterWorld } from "./ChapterWorld";
import { CaptionChunk, RunningText } from "./RunningText";
import STORY from "./story.json";
import CAPTIONS from "./captions.json";

type StoryFile = {
  duration: number;
  fps: number;
  chapters: ChapterData[];
};

const DATA = STORY as StoryFile;
const CAP_LIST = CAPTIONS as CaptionChunk[];

export const ListyoSigitMakar2026Video: React.FC = () => {
  const { s, fps } = useSec();
  const endFade = interpolate(s, [DATA.duration - 0.55, DATA.duration], [0, 1], clamp);

  return (
    <AbsoluteFill style={{ background: "#000" }}>
      {DATA.chapters.map((ch, idx) => {
        const from = Math.round(ch.start * fps);
        const nextStart = idx + 1 < DATA.chapters.length ? DATA.chapters[idx + 1].start : DATA.duration;
        const durFrames = Math.max(1, Math.round(nextStart * fps) - from);
        return (
          <Sequence key={ch.chapter} from={from} durationInFrames={durFrames}>
            <ChapterWorld ch={ch} />
          </Sequence>
        );
      })}
      {DATA.chapters.slice(1).map((ch) => (
        <BurnFlash key={`tr_${ch.chapter}`} t={ch.start} dur={0.38} />
      ))}
      <RunningText captions={CAP_LIST} />
      <AbsoluteFill style={{ background: "#000", opacity: endFade, pointerEvents: "none" }} />
      <Audio src={staticFile("listyo-sigit-makar-2026/mix.wav")} />
    </AbsoluteFill>
  );
};
