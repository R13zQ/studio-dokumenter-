import React from "react";
import { Img, interpolate, staticFile } from "remotion";
import { T } from "../../styles/dossier/tokens";
import {
  clamp,
  CountryFocus,
  K,
  kf,
  MapBase,
  MapData,
  MapText,
  mapXY,
  PenPath,
  Pin,
  PulseMarker,
  Roll,
  RouteLine,
  Stamp,
  TypeLabel,
  useProg,
  useSec,
} from "../../styles/dossier/kit";

export const monoW = (n: number, size: number) => n * 0.68 * size;

export type DateCardSpec = {
  x: number;
  y: number;
  t: number;
  day: string;
  yearFrom: number;
  yearTo: number;
  yearT: number;
  yearT2: number;
};

export const DateCard: React.FC<DateCardSpec> = ({
  x,
  y,
  t,
  day,
  yearFrom,
  yearTo,
  yearT,
  yearT2,
}) => {
  const { s } = useSec();
  const rule = useProg(yearT, 0.45);
  const dot = interpolate(s, [yearT2, yearT2 + 0.12], [0, 1], clamp);
  const yOp = interpolate(s, [yearT - 0.05, yearT + 0.12], [0, 1], clamp);
  if (s < t) return null;
  return (
    <div style={{ position: "absolute", left: x - 960, top: y - 540, width: 1920, height: 1080, pointerEvents: "none" }}>
      <TypeLabel
        text={day}
        t={t + 0.1}
        cps={16}
        size={34}
        bar={false}
        style={{ color: T.color.title, left: 960 - monoW(day.length, 34) / 2, top: 395 }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          width: 1920,
          top: 450,
          textAlign: "center",
          fontFamily: T.font.serif,
          fontWeight: 700,
          fontSize: 190,
          color: T.color.title,
          opacity: yOp,
          textShadow: "0 6px 30px rgba(0,0,0,0.6)",
        }}
      >
        <Roll from={yearFrom} to={yearTo} t={yearT} t2={yearT2} />
        <span style={{ color: T.color.red, opacity: dot }}>.</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 960 - 270 - 260 * rule,
          width: 260 * rule,
          height: 2,
          background: "rgba(239,230,210,0.55)",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 560,
          left: 960 + 270,
          width: 260 * rule,
          height: 2,
          background: "rgba(239,230,210,0.55)",
        }}
      />
    </div>
  );
};

export type NumberCardSpec = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  rot?: number;
  t: number;
  kicker: string;
  from: number;
  to: number;
  tRoll: number;
  tRoll2: number;
  unit: string;
  sub?: string;
  stamp?: { text: string; t: number };
};

export const NumberCard: React.FC<NumberCardSpec> = ({
  x,
  y,
  w = 720,
  h = 440,
  rot = -1.5,
  t,
  kicker,
  from,
  to,
  tRoll,
  tRoll2,
  unit,
  sub,
  stamp,
}) => {
  const { s } = useSec();
  const op = interpolate(s, [t, t + 0.25], [0, 1], clamp);
  const sc = interpolate(s, [t, t + 0.3], [1.08, 1], clamp);
  if (s < t) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        background: T.color.paperEdge,
        boxShadow: T.shape.shadow,
        transform: `rotate(${rot}deg) scale(${sc})`,
        opacity: op,
        padding: 44,
        boxSizing: "border-box",
      }}
    >
      <Img
        src={staticFile("paper.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.65, mixBlendMode: "multiply" }}
      />
      <Pin x={w / 2} y={20} />
      <TypeLabel text={kicker} t={t + 0.15} cps={22} size={24} style={{ left: 40, top: 48 }} />
      <div
        style={{
          position: "relative",
          marginTop: 72,
          fontFamily: T.font.serif,
          fontWeight: 700,
          fontSize: 132,
          color: T.color.ink,
          lineHeight: 1.05,
        }}
      >
        <Roll from={from} to={to} t={tRoll} t2={tRoll2} />
        <span style={{ fontSize: 42, marginLeft: 18, color: T.color.red, fontFamily: T.font.mono }}>{unit}</span>
      </div>
      {sub ? <TypeLabel text={sub} t={tRoll2 + 0.1} cps={26} size={22} bar={false} style={{ left: 44, bottom: 44, color: T.color.inkSoft }} /> : null}
      {stamp ? <Stamp text={stamp.text} t={stamp.t} x={w - 170} y={h - 90} size={38} rot={-10} /> : null}
    </div>
  );
};

export type DocCardSpec = {
  x: number;
  y: number;
  w?: number;
  h?: number;
  rot?: number;
  t: number;
  header: string;
  lines: { text: string; t: number; red?: boolean; strikeAt?: number }[];
  stamp?: { text: string; t: number };
};

export const DocCard: React.FC<DocCardSpec> = ({
  x,
  y,
  w = 880,
  h = 540,
  rot = 1.2,
  t,
  header,
  lines,
  stamp,
}) => {
  const { s } = useSec();
  const op = interpolate(s, [t, t + 0.25], [0, 1], clamp);
  const sc = interpolate(s, [t, t + 0.32], [1.1, 1], clamp);
  if (s < t) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x - w / 2,
        top: y - h / 2,
        width: w,
        height: h,
        background: T.color.paperEdge,
        boxShadow: T.shape.shadow,
        transform: `rotate(${rot}deg) scale(${sc})`,
        opacity: op,
        padding: 44,
        boxSizing: "border-box",
      }}
    >
      <Img
        src={staticFile("paper.jpg")}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.7, mixBlendMode: "multiply" }}
      />
      <Pin x={w / 2} y={20} />
      <TypeLabel text={header} t={t + 0.1} cps={24} size={24} style={{ left: 42, top: 44, background: T.color.red, color: "#f6eee0" }} />
      <div style={{ position: "relative", marginTop: 84, display: "flex", flexDirection: "column", gap: 20 }}>
        {lines.map((ln, idx) => {
          const vis = s >= ln.t;
          const n = vis ? Math.min(ln.text.length, Math.floor((s - ln.t) * 28) + 1) : 0;
          const stk = ln.strikeAt !== undefined ? interpolate(s, [ln.strikeAt, ln.strikeAt + 0.3], [0, 1], clamp) : 0;
          return (
            <div
              key={idx}
              style={{
                position: "relative",
                fontFamily: T.font.mono,
                fontWeight: 700,
                fontSize: 25,
                color: ln.red ? T.color.red : T.color.ink,
                letterSpacing: "0.04em",
                lineHeight: 1.35,
                minHeight: 34,
              }}
            >
              {vis ? ln.text.slice(0, n) : ""}
              {stk > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    left: 0,
                    top: "48%",
                    width: `${stk * 100}%`,
                    height: 5,
                    background: T.color.red,
                    borderRadius: 3,
                  }}
                />
              ) : null}
            </div>
          );
        })}
      </div>
      {stamp ? <Stamp text={stamp.text} t={stamp.t} x={w - 190} y={h - 95} size={42} rot={-9} /> : null}
    </div>
  );
};

export type MapPanelSpec = {
  mapData: MapData;
  x: number;
  y: number;
  s: number;
  rot?: number;
  focusT: number;
  focusCountry?: string;
  markers: { lon: number; lat: number; label: string; t: number; dx?: number; dy?: number }[];
  routes?: { pts: [number, number][]; t: number; dur: number }[];
  labels?: { lon: number; lat: number; text: string; size?: number }[];
};

export const MapPanel: React.FC<MapPanelSpec> = ({
  mapData,
  x,
  y,
  s,
  rot = -0.6,
  focusT,
  focusCountry = "Indonesia",
  markers,
  routes = [],
  labels = [],
}) => {
  const shape = mapData.shapes[focusCountry];
  return (
    <MapBase
      map={mapData}
      x={x}
      y={y}
      s={s}
      rot={rot}
      land={(n) => (n === focusCountry ? "rgba(226,210,168,0.75)" : "rgba(205,188,148,0.45)")}
      svg={
        <>
          {shape ? <CountryFocus d={shape} t={focusT} rgb="58,108,168" id={`cf_${focusCountry}_${x}`} /> : null}
          {routes.map((rt, i) => {
            const d =
              "M" +
              rt.pts
                .map((p) => {
                  const xy = mapXY(mapData, p[0], p[1]);
                  return `${xy[0].toFixed(1)},${xy[1].toFixed(1)}`;
                })
                .join(" L");
            return <RouteLine key={i} d={d} t={rt.t} dur={rt.dur} width={8} />;
          })}
          {labels.map((lb, i) => {
            const xy = mapXY(mapData, lb.lon, lb.lat);
            return <MapText key={i} x={xy[0]} y={xy[1]} text={lb.text} size={lb.size ?? 32} spacing={0.25} />;
          })}
          {markers.map((mk, i) => {
            const xy = mapXY(mapData, mk.lon, mk.lat);
            return (
              <g key={i}>
                <PulseMarker x={xy[0]} y={xy[1]} t={mk.t} r={16} />
                <MapText x={xy[0] + (mk.dx ?? 0)} y={xy[1] - 32 + (mk.dy ?? 0)} text={mk.label} size={30} spacing={0.12} />
              </g>
            );
          })}
        </>
      }
    />
  );
};
