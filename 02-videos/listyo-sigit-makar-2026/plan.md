# Production Plan — `listyo-sigit-makar-2026`

- **Duration**: `1721.97s` (`1720.97s` trimmed voice + `1.0s` tail), 30 fps (`51,660` frames), 1920×1080.
- **Sync note**: Pocketsphinx uses an English dictionary (913/1017 Indonesian words unknown), so `words.json` was aligned by distributing each chapter's words across real speech segments from `silence.txt` (snapping chapter boundaries to the longest pauses).
- **Textures**: `make_textures.py --seed 7` (new desk/paper/mapplate seed).
- **Maps**: `world_2010.geojson` → `map_indonesia.json` (Nusantara) + `map_java.json` (Jawa Barat–Jawa Tengah–Jabodetabek). No war icons used.
- **Prints**: 48 archival prints (`--color`) in `public/listyo-sigit-makar-2026/`.

## Chapter Worlds & Grammar Rotation
1. **Ch 01 — Tiga Halaman (0.00–98.26s)**: `G1` date card `30 NOV 2026` → `G9` surat `01` + ellipse + red quote → `G4` shrink aside → `02` Mako Brimob → `G2` `03` potret + CASE NO.
2. **Ch 02 — Anak Ambon (98.26–204.05s)**: `G1` `5 MEI 1969` → `G5` `map_indonesia` push Ambon + `04` → `G11` timeline string `05` Akpol → pendidikan → `06` kantor polisi.
3. **Ch 03 — Dari Solo ke Istana (204.05–285.95s)**: `G13` `map_java` route Pati→Solo→Jakarta → `G3` compare `07` Listyo Solo & `08` Jokowi Solo → `G4` `09` ajudan → `10` Istana.
4. **Ch 04 — Tangga Bintang (285.95–386.94s)**: `G11` staircase prints `11` Mabes Polri → `12` Djoko Tjandra → `G1` `27 JAN 2021` → `G3` `13` pelantikan & `14` Idham Azis.
5. **Ch 05 — Turun Panggung (386.94–472.67s)**: `G1` `1 OKT 2026` → `G3` `15` Suyudi & `16` serah terima → `G14` dark focus reveal `LIMS`.
6. **Ch 06 — Mesin Bernama LIMS (472.67–568.04s)**: `G2` `17` server room → `G14` `19` ponsel gelap + red circle → `G7` `18` Prabowo centre + strings ke target.
7. **Ch 07 — Perintah di Grup WhatsApp (568.04–673.00s)**: `G15` strikethrough `SURAT RESMI` → `GRUP WA` → `G7` board `20` Slamet, `21` Eko, `22` Ahrie → `G9` perintah hapus data.
8. **Ch 08 — Laporan 30 Oktober (673.00–757.51s)**: `G1` `30 OKT 2026` → `G4` `23` konpers → `25` rutan → `G9` `24` Prasetyo Hadi + stamp `DUGAAN`.
9. **Ch 09 — Empat Menjadi Enam (757.51–881.41s)**: `G10` roll `4→6` → `G7` 6-tersangka board (`26` Asep, `27` Tedjo, `28` Iman, `29` konpers) → `G9` Pasal KUHP + roll `20` tahun.
10. **Ch 10 — Posko di Bogor (881.41–1011.79s)**: `G5` `map_java` push Jabodetabek → `G8` `30` & `33` pinned on map → `G10` `5 MOBIL / 9 MOTOR` + `31` → `G4` `32` senpi & `34` Susatyo + stamp `UJI PUSLABFOR`.
11. **Ch 11 — Pidato di Sentul (1011.79–1100.87s)**: `G1` `29 NOV 2026` → `G2` `35` pidato Sentul → `G4` `36` podium kosong + gap `2024→2026`.
12. **Ch 12 — Hari Pemecatan (1100.87–1231.08s)**: `G12` `37` sidang KKEP + stamp `PTDH` → `G4` `40` lencana & `38` Trunoyudo → `G9` `39` tangan menulis + kutipan surat.
13. **Ch 13 — Dua Jalur: Etik dan Pidana (1231.08–1295.64s)**: `G3` split board Etik vs Pidana → `G2` `41` palu hakim + stamp `BELUM DIPUTUS`.
14. **Ch 14 — Pertanyaan yang Belum Terjawab (1295.64–1481.40s)**: `G7` 4-pertanyaan board → `G3` `42` Soesilo vs `43` Sugeng IPW + `46` barang bukti → `G8` `44` Syahganda, `45` Muradi, kartu `ARIF KURNIAWAN`.
15. **Ch 15 — Yang Paling Dicari Orang (1481.40–1556.34s)**: `G11` stacked FAQ dossier cards along string + stamps `ASLI`, `HILANG`, `BELUM`, `2 JAN 2027`.
16. **Ch 16 — Apa Selanjutnya (1556.34–1720.97s)**: `G1` `2 JAN 2027` + stamp `DIPERPANJANG` → `G3` `47` sel & `48` timbangan → `G7` 3 sudut pandang → `G2` kembali ke `01` surat + penutup.
