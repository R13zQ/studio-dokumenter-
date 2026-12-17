# Shot & Asset List — `kh-hasyim-asyari` (20 Menit Biografi KH. Hasyim Asy'ari)

---

## Ringkasan Materi & Standar Produksi (`syekh-nawawi-al-bantani` / `GEMINI.md` Aturan #8)
- **Total File Gambar**: **42 gambar** (`28` foto nyata/arsip sejarah dari web bertanda **B** + `14` gambar suasana sinematik AI bertanda **C / `_c_`** tanpa wajah tokoh nyata, rasio `3:2` mengikuti `[ARAHAN VISUAL]` tiap babak).
- **Target Teknis Ekspor**: Kualitas standar (`854×480` via `--scale=0.5`, `fps={15}`), waktu pengerjaan `< 1 jam`, ukuran MP4 final **`≤ 25 MB`** (atau target aman `≤ 20 MB` / `≤ 25 MB` sesuai instruksi akhir), efek per-frame utuh (`WorldCam` motion blur, `CountryFocus` blur peta, `FilmLayer` grain), **Running Text kuning tebal tersinkronisasi per kata**, **BGM bebas Content ID** mengikuti perubahan suasana per babak (termasuk **hening total 3 detik** di Babak 4!).

---

## Bagian A — Elemen Peta, Angka Bergerak & SFX Animasi (Diproduksi Sistem)

1. **3 Peta Historis Aktif (`MapPanel` dengan `WorldCam` meluncur ke koordinat peta, `CountryFocus` blur/glow, `PulseMarker`, dan `RouteLine`)**:
   - `map_jombang_java.json` (`1938` era) — Jawa & Madura: **Desa Gedang / Tambakrejo, Jombang** (`112.23° BT, -7.53° LS`), **Tebuireng / Pabrik Gula Cukir** (`112.24° BT, -7.60° LS`), **Wonokoyo Probolinggo** (`113.22° BT, -7.78° LS`), **Langitan Tuban** (`112.14° BT, -7.10° LS`), **Siwalan Panji Sidoarjo** (`112.72° BT, -7.43° LS`), **Kademangan Bangkalan** (`112.74° BT, -7.03° LS`), **Mojokerto** (`112.43° BT, -7.47° LS`), dan **Surabaya / Bubutan** (`112.74° BT, -7.25° LS`).
   - `map_java_hijaz.json` (`1938` era) — Pelayaran Laut & Pengembaraan Ilmu: **Surabaya / Jawa** → **Makkah al-Mukarramah / Masjidil Haram** (`39.82° BT, 21.42° LU`).
   - `map_east_java_1947.json` (`1938` era) — Peta Resolusi Jihad & Agresi Militer I: **Surabaya (22 Okt & 10 Nov 1945)**, **Singosari, Malang** (`112.66° BT, -7.89° LS`), dan **Tebuireng, Jombang** (*RouteLine* pergerakan & ancaman agresi 1947).

2. **Kartu Tahun & Angka Bergerak (`DateCard`, `NumberCard`, `Roll` + `tick` & `beep`)**:
   - **Kartu Tahun (`DateCard`)**: `1942` (Penjara Kempeitai), `14 FEB 1871` / `24 DZULQA'DAH 1287 H`, `1892` (Nikah Nyai Nafisah & Pelayaran Makkah), `1899` (Pendirian Ponpes Tebuireng), `1901` (Wafat Nyai Khadijah), `1924` (Isyarat Tongkat & Tasbih Syaikhona Kholil), `31 JAN 1926` (Pendirian NU), `18 AGS 1942` (Pembebasan dari Jepang), `22 OKT 1945` (Resolusi Jihad), `10 NOV 1945` (Pertempuran Surabaya), `21 JULI 1947` (Kabar Singosari), `25 JULI 1947` / `7 RAMADHAN 1366 H` (Wafat Hadratussyaikh).
   - **Kartu Angka Bergerak (`NumberCard` + `Roll`)**: `71 TAHUN` (Usia Disiksa Kempeitai), `90 DERAJAT` (Paksaan Seikerei Pukul 07.00), `13 TAHUN` (Membantu Mengajar Santri), `15 TAHUN` (Merantau Pesantren Jawa–Madura), `40 HARI` (Wafat Bayi Abdullah Menyusul Ibunya), `7 TAHUN` (Belajar di Makkah), `200 METER` (Jarak Tebuireng dari Pabrik Gula Cukir), `4 BULAN` (Tahanan Penjara Jepang), `76 TAHUN` (Usia Saat Berpulang di Sahur 7 Ramadhan).

3. **Stempel, Dokumen Ber-coretan & SFX Lengkap Standar `syekh-nawawi-al-bantani`**:
   - **Stempel Vonis**: `TOLAK SEIKEREI`, `TEBUIRENG 1899`, `NAHDLATUL ULAMA`, `FARDHU 'AIN`, `RESOLUSI JIHAD`, `PAHLAWAN NASIONAL`.
   - **`DocCard` & Coretan Merah**: Dokumen interogasi Jepang (tulisan `SAIKEREI` dicoret `strikeAt` merah), dokumen amanah tongkat & tasbih (`QS. THAHA 17–21` & `YA JABBAR YA QOHHAR`), piagam **Resolusi Jihad 22 Oktober 1945**, serta kartu warisan `IKHLAS — BERANI — CINTA TANAH AIR`.
   - **SFX (`timeline.json` `ev` + `sfx`)**: `projector` (`-29 dB` loop, dipotong hening total tepat saat `[JEDA HENING 3 DETIK]` Babak 4!), `whip`, `paper`, `pin`, `string`, `pen`, `stamp`, `boom`, `flash`, ketikan `type` (`key0`–`key3` + `carriage`), dan guliran angka `roll` (`tick` + `beep`).

---

## Peta Beat & Daftar Aset (B = Foto Web, C = Gambar Suasana AI)

### 1. Cold Open: The Hook (`00:00–01:30`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:00` | *Tahun seribu sembilan ratus empat puluh dua...* | G1 DateCard `1942` + POV sepatu bot lorong penjara `29_c_japanese_prison_boots_corridor.jpg` | `29_c_japanese_prison_boots_corridor.jpg` | **C** |
| `00:22` | *Matahari terbit, Kempeitai, Seikerei* | G10 NumberCard `90 DERAJAT` (`71 TAHUN`) + `01_japanese_kempeitai_occupation_java_1942.jpg` | `01_japanese_kempeitai_occupation_java_1942.jpg` | **B** |
| `00:46` | *"Saya tidak akan membungkuk kepada selain Allah!"* | G9 DocCard Interogasi `SAIKEREI` (`strikeAt` merah) + Stamp `TOLAK SEIKEREI` + `30_c_prison_cell_sunbeam_bars_1942.jpg` | `30_c_prison_cell_sunbeam_bars_1942.jpg` | **C** |
| `01:15` | *Inilah biografi sosok mulia KH. Hasyim Asy'ari.* | G2 Hero Reveal Print + red tape `HADRATUSSYAIKH` + `02_kh_hasyim_asyari_official_portrait.jpg` | `02_kh_hasyim_asyari_official_portrait.jpg` | **B** |

### Transisi & CTA Organik (`01:30–02:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `01:32` | *Sebelum kita menelusuri... ketuk tombol suka...* | G4 Desk glide -> `03_ponpes_tebuireng_archive_old.jpg` + subtle CTA note + `31_c_archival_kitab_oil_lamp_cta.jpg` | `03_ponpes_tebuireng_archive_old.jpg`, `31_c_archival_kitab_oil_lamp_cta.jpg` | **B / C** |

### 2. Babak 1: Air Mata & Perjuangan Awal (`02:00–05:30`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `02:02` | *14 Februari 1871, Desa Gedang Jombang* | G5 Map Jawa (`CountryFocus`) + `PulseMarker` `GEDANG, JOMBANG` + DateCard `14 FEB 1871` + `04_jombang_colonial_java_archive.jpg` | `04_jombang_colonial_java_archive.jpg` | **B** |
| `02:35` | *Menggembala ternak, bekerja di ladang* | G4 Drop print + NumberCard `13 TAHUN` + `32_c_boy_herding_village_field_colonial.jpg` | `32_c_boy_herding_village_field_colonial.jpg` | **C** |
| `03:08` | *Usia 15 tahun jalan kaki antar-pesantren* | G13 Map RouteLine Jombang→Probolinggo→Tuban→Bangkalan→Sidoarjo + NumberCard `15 TAHUN` + `33_c_barefoot_dirt_road_santri_satchel.jpg` | `33_c_barefoot_dirt_road_santri_satchel.jpg` | **C** |
| `03:45` | *Tikar tipis, nasi sisa garam, Siwalan Panji* | G2 Print + `05_pesantren_santri_java_classic.jpg` | `05_pesantren_santri_java_classic.jpg` | **B** |
| `04:05` | *1892 menikah Nyai Nafisah, berlayar ke Makkah* | G1 DateCard `1892` + RouteLine Jawa→Makkah + `06_wooden_ship_pilgrims_ocean_archive.jpg` | `06_wooden_ship_pilgrims_ocean_archive.jpg` | **B** |
| `04:30` | *Nyai Nafisah wafat, 40 hari bayi Abdullah menyusul* | G10 NumberCard `40 HARI` + `34_c_mecca_grief_dim_room_two_graves.jpg` | `34_c_mecca_grief_dim_room_two_graves.jpg` | **C** |
| `05:05` | *Tujuh tahun belajar ke Syekh Nawawi, Mahfudz, Khatib* | G10 NumberCard `7 TAHUN` + Board `07_syekh_nawawi_bantani_archive.jpg`, `08_syekh_ahmad_khatib_minangkabawi.jpg`, `09_masjidil_haram_1900_archive.jpg` | `07_...`, `08_...`, `09_...` | **B** |

### 3. Babak 2: Keajaiban & Karomah di Luar Nalar (`05:30–10:30`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `05:45` | *Syaikhona Kholil Bangkalan, cincin jatuh ke lubang* | G7 Board + benang merah ke `10_syaikhona_kholil_bangkalan.jpg` + `35_c_madura_surau_courtyard_1890s.jpg` | `10_syaikhona_kholil_bangkalan.jpg`, `35_c_madura_surau_courtyard_1890s.jpg` | **B / C** |
| `06:48` | *Pulang 1899, Nyai Khadijah (1901), Pabrik Gula Cukir* | G1 DateCard `1899` + NumberCard `200 METER` + `ellipse` merah di peta `TEBUIRENG–CUKIR` + `11_pabrik_gula_cukir_colonial_archive.jpg` | `11_pabrik_gula_cukir_colonial_archive.jpg` | **B** |
| `07:42` | *Teror preman & centeng malam hari di Tebuireng* | G4 Drop print + `36_c_cukir_bandits_torch_night_surau.jpg` | `36_c_cukir_bandits_torch_night_surau.jpg` | **C** |
| `08:30` | *Nyali preman runtuh, mencium tangan dan bertobat* | G12 Stamp `TEBUIRENG 1899` + `37_c_bamboo_pesantren_glow_threshold.jpg` | `37_c_bamboo_pesantren_glow_threshold.jpg` | **C** |
| `09:05` | *Ketajaman firasat & kisah tongkat di pesantren* | G2 Hero print + `12_pesantren_tebuireng_students_archive.jpg` | `12_pesantren_tebuireng_students_archive.jpg` | **B** |
| `09:42` | *1924 KHR. As'ad Syamsul Arifin membawa tongkat & tasbih* | G1 DateCard `1924` + Board strings `13_khr_asad_syamsul_arifin_portrait.jpg` + `38_c_wooden_staff_tasbih_quran_thaha.jpg` | `13_...`, `38_c_wooden_staff_tasbih_quran_thaha.jpg` | **B / C** |

### 4. Babak 3: Puncak Konflik & Pengorbanan Besar (`10:30–15:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `10:32` | *31 Januari 1926 mendirikan Nahdlatul Ulama* | G1 DateCard `31 JAN 1926` + Stamp `NAHDLATUL ULAMA` (`shake`) + `14_nahdlatul_ulama_early_congress_archive.jpg` | `14_nahdlatul_ulama_early_congress_archive.jpg` | **B** |
| `11:25` | *Penjara Jombang, sel no. 2 Mojokerto, Bubutan Surabaya* | G13 Map RouteLine Jombang→Mojokerto→Surabaya + NumberCard `4 BULAN` + `15_bubutan_prison_surabaya_archive.jpg`, `39_c_dark_cell_number2_mojokerto_1942.jpg` | `15_...`, `39_c_...` | **B / C** |
| `12:25` | *Diplomasi KH. Wahid Hasyim & KH. Wahab Chasbullah (18 Ags 1942)* | G7 Board strings + DateCard `18 AGS 1942` + `16_kh_wahid_hasyim_portrait.jpg`, `17_kh_wahab_chasbullah_portrait.jpg` | `16_...`, `17_...` | **B** |
| `13:05` | *Sekutu & NICA mendarat, 22 Oktober 1945 Resolusi Jihad* | G1 DateCard `22 OKT 1945` + DocCard `RESOLUSI JIHAD` + Stamp `FARDHU 'AIN` + `18_pbnu_bubutan_surabaya_archive.jpg`, `19_resolusi_jihad_document_archive.jpg` | `18_...`, `19_...` | **B** |
| `14:05` | *Bung Tomo, bambu runcing, Pertempuran 10 November 1945* | G1 DateCard `10 NOV 1945` + `20_bung_tomo_1945_surabaya.jpg`, `21_battle_of_surabaya_1945_archive.jpg`, `40_c_bambu_runcing_smoke_surabaya_1945.jpg` | `20_...`, `21_...`, `40_c_...` | **B / C** |

### 5. Babak 4: Senja Sang Pelita (`15:00–18:30`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `15:05` | *Dihormati Soekarno & Sudirman, hidup sederhana bertani* | G3 Compare + `22_president_sukarno_jenderal_sudirman_archive.jpg`, `23_kh_hasyim_asyari_elder_portrait.jpg` | `22_...`, `23_...` | **B** |
| `15:52` | *Malam 21 Juli 1947 utusan Jenderal Sudirman & Bung Tomo* | G1 DateCard `21 JULI 1947` + `24_jenderal_sudirman_portrait_archive.jpg` + `41_c_ramadan_night_rain_tebuireng_porch.jpg` | `24_...`, `41_c_...` | **B / C** |
| `16:35` | *Agresi Militer I menembus Singosari, Malang* | G6 Map Jawa Timur Agresi 1947 + panah Singosari→Tebuireng + `25_dutch_military_aggression_1947_java.jpg` | `25_dutch_military_aggression_1947_java.jpg` | **B** |
| `17:05` | *"Masya Allah... Masya Allah..." pendarahan otak, 25 Juli 1947* | G1 DateCard `25 JULI 1947` (`76 TAHUN`) + **[JEDA HENING 3 DETIK]** + `26_kh_hasyim_asyari_funeral_crowd_tebuireng.jpg` | `26_kh_hasyim_asyari_funeral_crowd_tebuireng.jpg` | **B** |

### 6. Epilog & Refleksi Penutup (`18:30–20:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `18:32` | *Delapan dekade, santri mengaji, makam Tebuireng* | G3 Compare + `27_makam_kh_hasyim_asyari_tebuireng.jpg`, `28_indonesian_santri_pesantren_heritage.jpg` | `27_...`, `28_...` | **B** |
| `19:20` | *Pelita yang dinyalakan dengan darah...* | G9 Closing DocCard `IKHLAS • BERANI • CINTA TANAH AIR` + Stamp `PAHLAWAN NASIONAL` + `42_c_glowing_pesantren_lantern_dawn_legacy.jpg` | `42_c_glowing_pesantren_lantern_dawn_legacy.jpg` | **C** |

---

## Bagian B — Daftar Download dari Web (28 Foto Nyata / Arsip)
1. `01_japanese_kempeitai_occupation_java_1942.jpg` — Foto arsip pendudukan militer Jepang di Jawa 1942 (`Japanese occupation Java 1942 Kempeitai Wikimedia Commons`)
2. `02_kh_hasyim_asyari_official_portrait.jpg` — Potret resmi pahlawan nasional KH. Hasyim Asy'ari (`KH Hasyim Asyari Pahlawan Nasional portrait Wikimedia Commons`)
3. `03_ponpes_tebuireng_archive_old.jpg` — Foto lama Pondok Pesantren Tebuireng Jombang (`Pondok Pesantren Tebuireng Jombang tempo dulu`)
4. `04_jombang_colonial_java_archive.jpg` — Foto pedesaan/sawah Jawa Timur era kolonial Belanda KITLV (`East Java rural colonial era KITLV Wikimedia Commons`)
5. `05_pesantren_santri_java_classic.jpg` — Foto arsip santri pesantren tradisional Jawa masa lalu (`santri pesantren jawa tempo dulu arsip KITLV`)
6. `06_wooden_ship_pilgrims_ocean_archive.jpg` — Foto kapal penumpang haji Hindia Belanda abad ke-19/awal 20 (`Dutch East Indies pilgrim steamship Jeddah Wikimedia Commons`)
7. `07_syekh_nawawi_bantani_archive.jpg` — Arsip Masjidil Haram / manuskrip ulama Hijaz (`Syekh Nawawi al Bantani kitab arsip`)
8. `08_syekh_ahmad_khatib_minangkabawi.jpg` — Foto arsip Syekh Ahmad Khatib Al-Minangkabawi (`Ahmad Khatib al-Minangkabawi Wikimedia Commons`)
9. `09_masjidil_haram_1900_archive.jpg` — Foto arsip Masjidil Haram Makkah awal abad ke-20 (`Masjid al-Haram Mecca 1900 historical photograph Wikimedia Commons`)
10. `10_syaikhona_kholil_bangkalan.jpg` — Foto/masjid bersejarah Syaikhona Kholil Bangkalan Madura (`Syaikhona Kholil Bangkalan foto arsip`)
11. `11_pabrik_gula_cukir_colonial_archive.jpg` — Foto arsip Pabrik Gula Cukir (Suikerfabriek Tjoekir) Jombang masa kolonial (`Suikerfabriek Tjoekir Djombang KITLV Wikimedia Commons`)
12. `12_pesantren_tebuireng_students_archive.jpg` — Foto lama santri/kegiatan mengaji di Tebuireng Jombang (`santri Tebuireng tempo dulu KH Hasyim Asyari`)
13. `13_khr_asad_syamsul_arifin_portrait.jpg` — Potret Pahlawan Nasional KHR. As'ad Syamsul Arifin (`KHR Asad Syamsul Arifin portrait Wikimedia Commons`)
14. `14_nahdlatul_ulama_early_congress_archive.jpg` — Foto arsip Muktamar awal Nahdlatul Ulama masa lampau (`Muktamar Nahdlatul Ulama tempo dulu arsip`)
15. `15_bubutan_prison_surabaya_archive.jpg` — Foto arsip bangunan penjara era kolonial/Jepang di Surabaya (`Kalisosok Bubutan prison Surabaya colonial archive`)
16. `16_kh_wahid_hasyim_portrait.jpg` — Potret Pahlawan Nasional KH. Abdul Wahid Hasyim (`Wahid Hasyim portrait Wikimedia Commons`)
17. `17_kh_wahab_chasbullah_portrait.jpg` — Potret Pahlawan Nasional KH. Abdul Wahab Chasbullah (`Wahab Chasbullah portrait Wikimedia Commons`)
18. `18_pbnu_bubutan_surabaya_archive.jpg` — Gedung bersejarah Pengurus Besar NU di Bubutan Surabaya (`Gedung PBNU Bubutan Surabaya Resolusi Jihad sejarah`)
19. `19_resolusi_jihad_document_archive.jpg` — Naskah/koran bersejarah Resolusi Jihad 22 Oktober 1945 (`naskah Resolusi Jihad 22 Oktober 1945 Kedaulatan Rakjat`)
20. `20_bung_tomo_1945_surabaya.jpg` — Foto ikonik Bung Tomo berpidato di Surabaya 1945 (`Sutomo Bung Tomo 1945 Wikimedia Commons`)
21. `21_battle_of_surabaya_1945_archive.jpg` — Foto arsip Pertempuran Surabaya 10 November 1945 (`Battle of Surabaya 1945 Indonesian fighters Wikimedia Commons`)
22. `22_president_sukarno_jenderal_sudirman_archive.jpg` — Foto arsip Presiden Soekarno era kemerdekaan 1945–1947 (`Sukarno Sudirman 1946 1947 historical Wikimedia Commons`)
23. `23_kh_hasyim_asyari_elder_portrait.jpg` — Foto bersejarah KH. Hasyim Asy'ari sepuh (`KH Hasyim Asyari foto sepuh bersahaja`)
24. `24_jenderal_sudirman_portrait_archive.jpg` — Potret Panglima Besar Jenderal Sudirman (`General Sudirman portrait Wikimedia Commons`)
25. `25_dutch_military_aggression_1947_java.jpg` — Foto arsip Agresi Militer Belanda I tahun 1947 di Jawa Timur (`Operatie Product 1947 East Java Nationaal Archief Wikimedia Commons`)
26. `26_kh_hasyim_asyari_funeral_crowd_tebuireng.jpg` — Dokumentasi suasana ziarah/haul Tebuireng Jombang (`ziarah makam KH Hasyim Asyari Tebuireng jamaah`)
27. `27_makam_kh_hasyim_asyari_tebuireng.jpg` — Kompleks Makam Pesantren Tebuireng Jombang (`Makam KH Hasyim Asyari Tebuireng Wikimedia Commons`)
28. `28_indonesian_santri_pesantren_heritage.jpg` — Suasana santri mengaji kitab di pesantren tradisional Nusantara (`santri mengaji kitab kuning pesantren tradisional`)

---

## Bagian C — Daftar Generate dengan AI (14 Gambar Suasana Sinematik, Tanpa Wajah Tokoh, Rasio 3:2)

29. `29_c_japanese_prison_boots_corridor.jpg`
```
Dramatic 1942 POV cinematic archival photograph inside a dark damp stone colonial military prison corridor in Java, harsh diagonal morning light rays through iron bars hitting dark muddy military leather boots walking past heavy cell doors, tense claustrophobic atmosphere, grainy 35mm black and white film, no identifiable faces, no text, no watermark, 3:2 aspect ratio
```
30. `30_c_prison_cell_sunbeam_bars_1942.jpg`
```
Dramatic 1942 archival documentary photograph inside solitary cell number 2, blinding harsh morning sunlight streaming through thick rusted prison iron bars onto a worn woven mat and closed classical Arabic book on cold concrete floor, poignant endurance mood, grainy film, no people, no text, no watermark, 3:2 aspect ratio
```
31. `31_c_archival_kitab_oil_lamp_cta.jpg`
```
Warm cinematic archival close-up photograph of an aged open wooden-bound Arabic hadith manuscript illuminated by a gentle flickering brass oil lamp on a dark teak desk, warm golden vignette glow, peaceful historical reflection, 35mm film grain, no people, no text overlays, no watermark, 3:2 aspect ratio
```
32. `32_c_boy_herding_village_field_colonial.jpg`
```
Authentic 1880s sepia archival documentary photograph of rural East Java rice paddy dikes at early morning mist, a simple woven bamboo hat resting beside a rustic rope tether and classical manuscript wrapped in cloth overlooking quiet farmland, no identifiable faces, film grain, no text, no watermark, 3:2 aspect ratio
```
33. `33_c_barefoot_dirt_road_santri_satchel.jpg`
```
Authentic late 19th-century archival black-and-white photograph of an empty dusty rocky village trail winding toward a distant traditional wooden Javanese pesantren roof silhouette at dawn, simple cloth bundle and wooden sandals resting by roadside stone, poignant humility mood, film grain, no people, no text, no watermark, 3:2 aspect ratio
```
34. `34_c_mecca_grief_dim_room_two_graves.jpg`
```
Deeply poignant 1890s sepia archival photograph inside a quiet austere stone chamber in old Mecca lit by one dim dying lantern beside empty wooden cradle and folded white burial cloth, desolate grief atmosphere, soft vignette, grainy wet-plate film, no people, no text, no watermark, 3:2 aspect ratio
```
35. `35_c_madura_surau_courtyard_1890s.jpg`
```
Authentic 1890s archival photograph of an austere weathered stone-and-timber pesantren courtyard in Bangkalan Madura with an old stone well and humble outhouse corner beneath towering tropical palms under moody overcast sky, solemn endurance, grainy film, no people, no text, no watermark, 3:2 aspect ratio
```
36. `36_c_cukir_bandits_torch_night_surau.jpg`
```
Dramatic dark 1899 cinematic documentary photograph outside a humble woven bamboo prayer hut at dark tropical midnight, distant flickering red fire torches glowing through tall sugarcane shadows and sugar factory chimney silhouette, tense danger atmosphere, grainy 35mm film, no identifiable faces, no text, no watermark, 3:2 aspect ratio
```
37. `37_c_bamboo_pesantren_glow_threshold.jpg`
```
Atmospheric 1899 night documentary photograph looking at an open simple bamboo pesantren doorway radiating calm warm amber lantern light onto damp earth courtyard while dropped iron machete and pebbles lie abandoned in darkness outside, awe-inspiring serenity, film grain, no people, no text, no watermark, 3:2 aspect ratio
```
38. `38_c_wooden_staff_tasbih_quran_thaha.jpg`
```
Authentic 1924 archival close-up still-life photograph on a carved dark teak table, a weathered hardwood walking staff beside dark wooden 99-bead tasbih prayer beads and an open classical Quran resting on a wooden rehal stand, dramatic warm side light, grainy documentary film, no people, no text overlays, no watermark, 3:2 aspect ratio
```
39. `39_c_dark_cell_number2_mojokerto_1942.jpg`
```
Moody 1942 archival monochrome photograph inside a cramped damp prison cell wall with scratched tally marks, faint beam of light falling on small hand-copied Arabic hadith notes and wooden prayer beads left on stone bench, solemn steadfastness, 35mm grain, no people, no text, no watermark, 3:2 aspect ratio
```
40. `40_c_bambu_runcing_smoke_surabaya_1945.jpg`
```
Epic 1945 wartime archival documentary photograph of sharpened bamboo spears propped in silhouettes against billowing battle smoke and dramatic storm sky over ruined colonial Surabaya street buildings, heroic tension, 35mm black-and-white grainy film, no identifiable faces, no text, no watermark, 3:2 aspect ratio
```
41. `41_c_ramadan_night_rain_tebuireng_porch.jpg`
```
Deeply sorrowful July 1947 midnight documentary photograph on a rain-soaked traditional Javanese wooden pesantren veranda during Ramadan rain, flickering hanging oil lantern swaying softly in dark drizzle beside empty wooden prayer chair, mournful stillness, 35mm film grain, no people, no text, no watermark, 3:2 aspect ratio
```
42. `42_c_glowing_pesantren_lantern_dawn_legacy.jpg`
```
Timeless hopeful golden dawn archival photograph of rows of glowing hanging glass lanterns illuminating an open traditional wooden pesantren study hall courtyard as soft morning sunlight breaks over tropical palm trees, inspiring spiritual legacy, 35mm documentary film, no identifiable faces, no text, no watermark, 3:2 aspect ratio
```

---

## Bagian D — Voiceover (Rekaman Suara Utama)
- Rekam narasi membacakan tepat teks di [script_spoken.txt](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/kh-hasyim-asyari/script_spoken.txt) (`2.536` kata siap baca ≈ 20 menit), mengikuti tanda intonasi & `[JEDA HENING 3 DETIK]` di [script.md](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/kh-hasyim-asyari/script.md).
- Pastikan rekaman **jernih tanpa musik latar** agar *studio audio mastering* + BGM dinamis per babak + SFX animasi dapat dicampur bersih dan menghasilkan video final **≤ 25 MB** dalam **< 1 jam**.
