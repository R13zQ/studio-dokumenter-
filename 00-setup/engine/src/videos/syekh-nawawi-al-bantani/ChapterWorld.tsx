import React from "react";
import { AbsoluteFill } from "remotion";
import { T } from "../../styles/dossier/tokens";
import {
  BurnFlash,
  FilmLayer,
  Gate,
  K,
  MapData,
  PenPath,
  pinAt,
  printBox,
  Stamp,
  StringLine,
  TypeLabel,
  wobblyEllipse,
  WorldCam,
  WorldDesk,
  WPrint,
} from "../../styles/dossier/kit";
import { DateCard, DateCardSpec, DocCard, DocCardSpec, MapPanel, NumberCard, NumberCardSpec } from "./helpers";
import MAP_JAVA from "../../../public/syekh-nawawi-al-bantani/map_java.json";
import MAP_HIJAZ from "../../../public/syekh-nawawi-al-bantani/map_hijaz.json";
import MAP_CAIRO from "../../../public/syekh-nawawi-al-bantani/map_cairo_sea.json";
import MAP_MALAY from "../../../public/syekh-nawawi-al-bantani/map_nusantara_malay.json";

export type PrintLabel = {
  text: string;
  t: number;
  cps?: number;
  size?: number;
  pos?: "topStack" | "bottom" | "topRightRed";
  stackIdx?: number;
};

export type PrintSpec = {
  id: string;
  src: string;
  aspect: number;
  w: number;
  keys: K[];
  t0: number;
  from?: [number, number, number];
  labels?: PrintLabel[];
  ellipse?: { cxFrac: number; cyFrac: number; rxFrac: number; ryFrac: number; t: number; dur?: number; seed?: number };
};

export type MapSpec = {
  which: "java" | "hijaz" | "cairo" | "malay";
  x: number;
  y: number;
  s: number;
  rot?: number;
  focusT: number;
  focusCountry?: string;
  focusRgb?: string;
  markers: { lon: number; lat: number; label: string; t: number; dx?: number; dy?: number }[];
  routes?: { pts: [number, number][]; t: number; dur: number }[];
  labels?: { lon: number; lat: number; text: string; size?: number }[];
};

export type StringSpec = {
  a: [number, number];
  b: [number, number];
  t: number;
  dur?: number;
  sag?: number;
  fromPrint?: string;
  toPrint?: string;
};

export type StampSpec = {
  text: string;
  t: number;
  x: number;
  y: number;
  rot?: number;
  size?: number;
};

export type ChapterData = {
  chapter: number;
  title: string;
  start: number;
  duration: number;
  cam: K[];
  shakes?: number[];
  flashes?: number[];
  dateCards?: DateCardSpec[];
  numCards?: NumberCardSpec[];
  docCards?: DocCardSpec[];
  maps?: MapSpec[];
  prints: PrintSpec[];
  strings?: StringSpec[];
  stamps?: StampSpec[];
};

const MAPS: Record<MapSpec["which"], MapData> = {
  java: MAP_JAVA as MapData,
  hijaz: MAP_HIJAZ as MapData,
  cairo: MAP_CAIRO as MapData,
  malay: MAP_MALAY as MapData,
};

const PrintItem: React.FC<{ p: PrintSpec }> = ({ p }) => {
  const { H } = printBox(p.w, p.aspect);
  const hImg = p.w / p.aspect;
  return (
    <WPrint src={p.src} aspect={p.aspect} w={p.w} keys={p.keys} t0={p.t0} from={p.from ?? [0, -80, 7]}>
      {p.ellipse ? (
        <svg width={p.w + 140} height={hImg + 140} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          <PenPath
            d={wobblyEllipse(
              p.w * p.ellipse.cxFrac,
              hImg * p.ellipse.cyFrac,
              p.w * p.ellipse.rxFrac,
              hImg * p.ellipse.ryFrac,
              p.ellipse.seed ?? 2
            )}
            t={p.ellipse.t}
            dur={p.ellipse.dur ?? 0.5}
            width={5}
          />
        </svg>
      ) : null}
      {(p.labels ?? []).map((lb, idx) => {
        const sz = lb.size ?? 24;
        if (lb.pos === "bottom") {
          return <TypeLabel key={idx} text={lb.text} t={lb.t} cps={lb.cps ?? 24} size={sz} style={{ left: 8, top: H + 14 + (lb.stackIdx ?? 0) * 44 }} />;
        }
        if (lb.pos === "topRightRed") {
          return (
            <TypeLabel
              key={idx}
              text={lb.text}
              t={lb.t}
              cps={lb.cps ?? 24}
              size={sz}
              style={{ left: p.w - 260, top: -46, background: T.color.red, color: "#f6eee0" }}
            />
          );
        }
        return <TypeLabel key={idx} text={lb.text} t={lb.t} cps={lb.cps ?? 24} size={sz} style={{ left: -24, top: -42 + (lb.stackIdx ?? idx) * 44 }} />;
      })}
    </WPrint>
  );
};

export const ChapterWorld: React.FC<{ ch: ChapterData }> = ({ ch }) => {
  const printMap = new Map<string, PrintSpec>();
  for (const p of ch.prints) printMap.set(p.id, p);

  return (
    <AbsoluteFill style={{ background: T.color.desk }}>
      <Gate shakes={ch.shakes ?? []}>
        <WorldCam keys={ch.cam}>
          <WorldDesk w={6800} h={4200} />
          {(ch.maps ?? []).map((m, i) => (
            <MapPanel
              key={i}
              mapData={MAPS[m.which]}
              x={m.x}
              y={m.y}
              s={m.s}
              rot={m.rot ?? -0.6}
              focusT={m.focusT}
              focusCountry={m.focusCountry}
              focusRgb={m.focusRgb}
              markers={m.markers}
              routes={m.routes}
              labels={m.labels}
            />
          ))}
          {(ch.dateCards ?? []).map((dc, i) => (
            <DateCard key={i} {...dc} />
          ))}
          {(ch.numCards ?? []).map((nc, i) => (
            <NumberCard key={i} {...nc} />
          ))}
          {(ch.docCards ?? []).map((dc, i) => (
            <DocCard key={i} {...dc} />
          ))}
          {ch.prints.map((p) => (
            <PrintItem key={p.id} p={p} />
          ))}
          {(ch.strings ?? []).length > 0 ? (
            <svg width={7000} height={4400} style={{ position: "absolute", left: 0, top: 0, overflow: "visible", pointerEvents: "none" }}>
              {(ch.strings ?? []).map((st, i) => {
                const pa = st.fromPrint && printMap.has(st.fromPrint)
                  ? pinAt(printMap.get(st.fromPrint)!.w, printMap.get(st.fromPrint)!.aspect, printMap.get(st.fromPrint)!.keys, st.t)
                  : st.a;
                const pb = st.toPrint && printMap.has(st.toPrint)
                  ? pinAt(printMap.get(st.toPrint)!.w, printMap.get(st.toPrint)!.aspect, printMap.get(st.toPrint)!.keys, st.t)
                  : st.b;
                return <StringLine key={i} a={pa} b={pb} t={st.t} dur={st.dur ?? 0.4} sag={st.sag ?? 60} />;
              })}
            </svg>
          ) : null}
          {(ch.stamps ?? []).map((st, i) => (
            <Stamp key={i} text={st.text} t={st.t} x={st.x} y={st.y} rot={st.rot ?? -8} size={st.size ?? 54} />
          ))}
        </WorldCam>
      </Gate>
      {(ch.flashes ?? []).map((t, i) => (
        <BurnFlash key={i} t={t} dur={0.4} />
      ))}
      <FilmLayer vignette={0.86} />
    </AbsoluteFill>
  );
};
