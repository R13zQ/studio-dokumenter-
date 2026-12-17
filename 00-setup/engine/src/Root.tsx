import React from "react";
import { Composition } from "remotion";
import { SelfTest } from "./selftest/SelfTest";
import { ListyoSigitMakar2026Video } from "./videos/listyo-sigit-makar-2026/Video";
import { SyekhNawawiAlBantaniVideo } from "./videos/syekh-nawawi-al-bantani/Video";
import { KhAhmadJauhariUmarVideo } from "./videos/kh-ahmad-jauhari-umar/Video";
import { MuallimKhSyafiiHadzamiVideo } from "./videos/muallim-kh-syafii-hadzami/Video";
import { AbahGuruSekumpulVideo } from "./videos/abah-guru-sekumpul/Video";
import { KhHasyimAsyariVideo } from "./videos/kh-hasyim-asyari/Video";
import { KhAbdurrahmanWahidGusdurVideo } from "./videos/kh-abdurrahman-wahid-gusdur/Video";
// VIDEO-REGISTRY: Claude adds one <Composition> per video below (id = slug in PascalCase, duration from timeline.json).
export const Root: React.FC = () => <>
  <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />
  <Composition id="ListyoSigitMakar2026" component={ListyoSigitMakar2026Video} width={1920} height={1080} fps={15} durationInFrames={16977} />
  <Composition id="SyekhNawawiAlBantani" component={SyekhNawawiAlBantaniVideo} width={1920} height={1080} fps={15} durationInFrames={22876} />
  <Composition id="KhAhmadJauhariUmar" component={KhAhmadJauhariUmarVideo} width={1920} height={1080} fps={15} durationInFrames={22315} />
  <Composition id="MuallimKhSyafiiHadzami" component={MuallimKhSyafiiHadzamiVideo} width={1920} height={1080} fps={15} durationInFrames={18525} />
  <Composition id="AbahGuruSekumpul" component={AbahGuruSekumpulVideo} width={1920} height={1080} fps={15} durationInFrames={18881} />
  <Composition id="KhHasyimAsyari" component={KhHasyimAsyariVideo} width={1920} height={1080} fps={15} durationInFrames={20109} />
  <Composition id="KhAbdurrahmanWahidGusdur" component={KhAbdurrahmanWahidGusdurVideo} width={1920} height={1080} fps={15} durationInFrames={16990} />
</>;
