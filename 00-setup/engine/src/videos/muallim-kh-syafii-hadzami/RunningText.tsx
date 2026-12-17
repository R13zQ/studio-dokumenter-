import React from "react";
import { AbsoluteFill } from "remotion";
import { useSec } from "../../styles/dossier/kit";

export type CaptionWord = { w: string; s: number; e: number };
export type CaptionChunk = { t0: number; t1: number; words: CaptionWord[] };

function findCaption(list: CaptionChunk[], s: number): CaptionChunk | null {
  let lo = 0;
  let hi = list.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const c = list[mid];
    if (s < c.t0) hi = mid - 1;
    else if (s >= c.t1) lo = mid + 1;
    else return c;
  }
  return null;
}

export const RunningText: React.FC<{ captions: CaptionChunk[] }> = ({ captions }) => {
  const { s } = useSec();
  const active = findCaption(captions, s);
  if (!active) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", justifyContent: "flex-end", alignItems: "center", paddingBottom: 42, zIndex: 95 }}>
      <div
        style={{
          maxWidth: 1560,
          background: "rgba(18, 13, 9, 0.85)",
          border: "1px solid rgba(212, 155, 56, 0.35)",
          padding: "10px 28px",
          borderRadius: 6,
          boxShadow: "0 6px 20px rgba(0,0,0,0.75)",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "0 12px",
          lineHeight: 1.25,
        }}
      >
        {active.words.map((wd, idx) => {
          const isCurrent = s >= wd.s && s <= wd.e + 0.08;
          const isSpoken = s >= wd.s;
          return (
            <span
              key={idx}
              style={{
                fontFamily: "Arial, Helvetica, sans-serif",
                fontWeight: 800,
                fontSize: 42,
                color: isCurrent ? "#ffea00" : isSpoken ? "#ffd426" : "#b89b2e",
                textShadow: "0 3px 6px rgba(0,0,0,0.95), 0 0 2px #000",
                transform: isCurrent ? "scale(1.06)" : "scale(1)",
                display: "inline-block",
              }}
            >
              {wd.w}
            </span>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
