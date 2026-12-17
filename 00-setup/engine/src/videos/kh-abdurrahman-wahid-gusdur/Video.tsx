import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import { BurnFlash, clamp, Pin, useSec } from "../../styles/dossier/kit";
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

const DisclaimerOverlay: React.FC = () => {
  const { s } = useSec();
  if (s > 5.4) return null;
  const op = Math.min(interpolate(s, [0, 0.35], [0, 1], clamp), interpolate(s, [4.75, 5.35], [1, 0], clamp));
  return (
    <AbsoluteFill
      style={{
        pointerEvents: "none",
        justifyContent: "center",
        alignItems: "center",
        background: `rgba(12, 10, 8, ${0.72 * op})`,
        opacity: op,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 1320,
          background: T.color.paperEdge,
          padding: "46px 56px",
          boxShadow: T.shape.shadow,
          borderRadius: 4,
          transform: "rotate(-0.6deg)",
        }}
      >
        <Pin x={660} y={18} />
        <div
          style={{
            display: "inline-block",
            background: T.color.red,
            color: "#f6eee0",
            fontFamily: T.font.mono,
            fontWeight: 700,
            fontSize: 24,
            letterSpacing: "0.08em",
            padding: "8px 18px",
            marginBottom: 22,
          }}
        >
          INFORMASI &amp; REFERENSI LITERATUR
        </div>
        <div
          style={{
            fontFamily: T.font.serif,
            fontSize: 31,
            lineHeight: 1.48,
            color: T.color.ink,
            fontWeight: 600,
          }}
        >
          &ldquo;Seluruh informasi di dalam video ini bersumber dari data-data yang penyusun dapatkan dengan basis
          literatur referensi tercantum di dalam deskripsi video, mohon maaf apabila ada ketidakcocokan atau perbedaan
          informasi dengan realita. Video ini murni hanya untuk edukasi dan pengenalan tokoh kepada generasi muda,
          sehingga dapat diambil keberkahan, pelajaran, dan hikmah perjuangan yang dapat diadopsi dan diaplikasikan dalam
          kehidupan untuk para pemuda pemudi saat ini.&rdquo;
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const KhAbdurrahmanWahidGusdurVideo: React.FC = () => {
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
      <DisclaimerOverlay />
      <RunningText captions={CAP_LIST} />
      <AbsoluteFill style={{ background: "#000", opacity: endFade, pointerEvents: "none" }} />
      <Audio src={staticFile("kh-abdurrahman-wahid-gusdur/mix.wav")} />
    </AbsoluteFill>
  );
};
