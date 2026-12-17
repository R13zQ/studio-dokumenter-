import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile } from "remotion";
import { BurnFlash, clamp, useSec } from "../../styles/dossier/kit";
import { T } from "../../styles/dossier/tokens";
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
const THUMB_END = 2.5;
const DISC_END = 9.5;

export const MuallimKhSyafiiHadzamiVideo: React.FC = () => {
  const { s, fps } = useSec();
  const thumbOp = interpolate(s, [0, 0.25, THUMB_END - 0.35, THUMB_END], [1, 1, 1, 0], clamp);
  const thumbScale = interpolate(s, [0, THUMB_END], [1.0, 1.03], clamp);
  const discOp = interpolate(s, [THUMB_END - 0.15, THUMB_END + 0.35, DISC_END - 0.45, DISC_END], [0, 1, 1, 0], clamp);
  const endFade = interpolate(s, [DATA.duration - 0.8, DATA.duration], [0, 1], clamp);
  const thumbFrames = Math.round(THUMB_END * fps);
  const discFrom = Math.round((THUMB_END - 0.15) * fps);
  const discFrames = Math.round((DISC_END - THUMB_END + 0.25) * fps);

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

      {/* Opening Thumbnail Cover Frame (0.0s - 2.5s) */}
      <Sequence from={0} durationInFrames={thumbFrames}>
        <AbsoluteFill style={{ opacity: thumbOp, background: "#000", zIndex: 80 }}>
          <Img
            src={staticFile("muallim-kh-syafii-hadzami/thumbnail.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", transform: `scale(${thumbScale})` }}
          />
        </AbsoluteFill>
      </Sequence>
      <BurnFlash t={THUMB_END - 0.1} dur={0.35} />

      {/* On-screen Disclaimer Card (2.5s - 9.5s) */}
      <Sequence from={discFrom} durationInFrames={discFrames}>
        <AbsoluteFill style={{ opacity: discOp, justifyContent: "center", alignItems: "center", pointerEvents: "none", zIndex: 82 }}>
          <div
            style={{
              maxWidth: 1380,
              background: "rgba(237, 225, 199, 0.94)",
              border: "2px solid #d49b38",
              padding: "46px 64px",
              borderRadius: 6,
              boxShadow: "0 24px 60px rgba(0,0,0,0.75)",
              color: "#1d1914",
              textAlign: "center",
            }}
          >
            <div style={{ fontFamily: T.font.mono, fontWeight: 700, fontSize: 22, letterSpacing: "0.18em", color: "#8b1e24", marginBottom: 20 }}>
              CATATAN LITERATUR &amp; EDUKASI SEJARAH
            </div>
            <div style={{ fontFamily: T.font.serif, fontSize: 31, lineHeight: 1.55, color: "#1d1914" }}>
              &ldquo;Seluruh informasi di dalam video ini bersumber dari data-data yang penyusun dapatkan dengan basis literatur referensi tercantum di dalam deskripsi video, mohon maaf apabila ada ketidakcocokan atau perbedaan informasi dengan realita. Video ini murni hanya untuk edukasi dan pengenalan tokoh kepada generasi muda, sehingga dapat diambil keberkahan, pelajaran, dan hikmah perjuangan yang dapat diadopsi dan diaplikasikan dalam kehidupan untuk para pemuda pemudi saat ini.&rdquo;
            </div>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Elegant Signature: Dzulqornain Project */}
      <div
        style={{
          position: "absolute",
          top: 26,
          right: 34,
          zIndex: 96,
          pointerEvents: "none",
          padding: "7px 18px",
          background: "rgba(18, 13, 9, 0.65)",
          border: "1px solid rgba(212, 155, 56, 0.48)",
          borderRadius: 4,
          boxShadow: "0 4px 14px rgba(0,0,0,0.5)",
          fontFamily: T.font.serif,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "#f2d694",
          textShadow: "0 2px 6px rgba(0,0,0,0.9)",
        }}
      >
        Dzulqornain Project
      </div>

      <RunningText captions={CAP_LIST} />
      <AbsoluteFill style={{ background: "#000", opacity: endFade, pointerEvents: "none", zIndex: 99 }} />
      <Audio src={staticFile("muallim-kh-syafii-hadzami/mix.wav")} />
    </AbsoluteFill>
  );
};
