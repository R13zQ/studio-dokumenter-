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

const DATA = STORY as unknown as StoryFile;
const CAP_LIST = CAPTIONS as CaptionChunk[];

export const KhAhmadJauhariUmarVideo: React.FC = () => {
  const { s, fps } = useSec();
  const endFade = interpolate(s, [DATA.duration - 0.85, DATA.duration], [0, 1], clamp);
  const startFade = interpolate(s, [0, 0.5], [1, 0], clamp);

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
      {/* Cinematic widescreen matte bars */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 34, background: "#030508", borderBottom: "1px solid rgba(217,164,65,0.22)", pointerEvents: "none", zIndex: 90 }} />
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 34, background: "#030508", borderTop: "1px solid rgba(217,164,65,0.22)", pointerEvents: "none", zIndex: 90 }} />
      <RunningText captions={CAP_LIST} />
      <AbsoluteFill style={{ background: "#000", opacity: Math.max(startFade, endFade), pointerEvents: "none", zIndex: 99 }} />
      <Audio src={staticFile("kh-ahmad-jauhari-umar/mix.wav")} />
    </AbsoluteFill>
  );
};
