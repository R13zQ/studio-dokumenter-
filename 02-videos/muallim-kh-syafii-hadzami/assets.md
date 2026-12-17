# Shot & Asset List — `muallim-kh-syafii-hadzami` (20 Menit / 7 Segmen)

---

## Ringkasan Materi yang Perlu Anda Siapkan
- **Total File Gambar**: **48 gambar** (`34` foto nyata/arsip web bertanda **B** + `14` gambar suasana AI bertanda **C / `_c_`**)
- **Standar Foto Web (B)**: Minimal `1000 px`, tanpa watermark.
- **Aturan Pengiriman (Stage 6)**: Beri nama file persis sesuai nomor `01_...` s/d `46_...` (`.jpg` atau `.png`), satukan ke dalam **1 file `.zip`** bersama rekaman *voiceover*, atau simpan ke folder `D:\Documentary Video\Biografi KH Muammad Syafii Hadzami`. *(Atau jika ingin saya yang langsung mengunduh & membuatkan 46 gambarnya ke folder tersebut sambil Anda merekam suara, cukup beri tahu saja!)*

---

## Bagian A — Saya Buat Sendiri (Anda Tidak Perlu Menyiapkan)
1. **4 Peta Historis & Nusantara (`world_1938` & `world_2010` + `make_map.py`)**:
   - `map_batavia_jakarta.json` — Rawa Belong, Batutulis/Pecenongan, Kemayoran, Kebon Sirih, Gondangdia, Pekojan, Menteng, Bungur/Senen, Pondok Pinang, Kebayoran Lama
   - `map_nusantara_sumsel.json` — Jalur perantauan Sumatera Selatan – Citeureup Bogor – Batavia
   - `map_hijaz_makkah.json` — Jalur sanad Makkah al-Mukarramah (Syekh Muhammad Yasin al-Fadani) – Jakarta
   - `map_nusantara_malay.json` — Penyebaran *Taudhihul Adillah* di Indonesia hingga Malaysia
2. **Kartu Tanggal & Angka Besar**:
   - Kartu tanggal: `31 JANUARI 1931`, `1933`, `1956`, `1958–1976`, `1969`, `1975`, `1984`, `7 MEI 2006`
   - Kartu angka: `9 TAHUN`, `5 TAHUN`, `36 MAJELIS`, `75 TAHUN`
3. **Elemen Meja Arsip, Tema Baru & Efek Per-Frame Wajib Utuh**:
   - Tekstur meja arsip baru (`make_textures.py` seed baru dengan nuansa dokumenter klasik Betawi yang segar), *redaction tape*, coretan pena, benang penghubung, stempel (`MUSNID AD-DUNYA`, `KHATAM 9 TAHUN`, `HADZAMI`, `TAUDHIHUL ADILLAH`, `SUMUR TAK PERNAH KERING`, `AL-FATIHAH`).
   - **Efek wajib utuh**: `WorldCam` motion blur, `CountryFocus` `feGaussianBlur`, dan `FilmLayer` grain acak tiap frame.
4. **Audio Mastering, BGM & Running Text**:
   - *Studio mastering* vokal jernih berwibawa (`master_audio.py`) + SFX bersih + **BGM stereo** + **running text kuning tebal** (`RunningText.tsx`) tersinkronisasi per kata dengan Whisper.

---

## Peta Beat & Daftar Aset

### Pembukaan / Disclaimer (`00:00–00:32`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:00` | *Seluruh informasi di dalam video ini...* | G2 Hero print + kartu *redaction* `LITERATUR VALID & EDUKASI` | `01_muallim_syafii_hadzami_portrait.jpg` | **B** |

### Bab 1 — Prolog: The Hook (`00:32–02:32`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:35` | *Majelis ilmiah ratusan ulama...* | G4 Drop print + `33_c_majelis_ulama_jakarta_silence.jpg` | `33_c_majelis_ulama_jakarta_silence.jpg` | **C** |
| `00:58` | *Syekh Yasin al-Fadani, Musnid ad-Dunya* | G5 Map Hijaz–Jakarta + Hero portrait | `02_syekh_yasin_alfadani_portrait.jpg` | **B** |
| `01:35` | *Engkau tidak pantas menjadi muridku!* | G7 Evidence board + red string + Stamp `MUSNID AD-DUNYA` | `04_masjid_jakarta_majelis_ilmu.jpg`, `03_kitab_taudhihul_adillah_cover.jpg` | **B** |

### Bab 2 — Akar Nasab & Masa Kecil (`02:32–05:35`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `02:35` | *31 Januari 1931, Rawa Belong* | G1 DateCard `31 JANUARI 1931` + Map Batavia | `05_batavia_colonial_1930s_archive.jpg` | **B** |
| `03:05` | *Rawa Belong malam sunyi, penarik dokar* | G3 Compare prints + Map Sumsel–Bogor–Batavia | `34_c_rawabelong_kampung_1931_night.jpg`, `06_dokar_bendi_batavia_archive.jpg` | **C / B** |
| `03:52` | *1933, Kiai Husin, Pecenongan* | G1 DateCard `1933` + G2 Print | `07_pecenongan_old_jakarta_archive.jpg`, `35_c_pecenongan_alley_before_dawn.jpg` | **B / C** |
| `04:45` | *Mushola Raudhatus Sholihin, khatam 9 tahun* | G10 BigNumber `9 TAHUN` + Stamp `KHATAM AL-QUR'AN` | `08_mushola_raudhatus_sholihin_pecenongan.jpg`, `36_c_old_mushola_quran_dawn.jpg` | **B / C** |

### Bab 3 — Perjuangan Menuntut Ilmu & Tirakat (`05:35–09:30`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `05:40` | *Berjalan kaki puluhan kilometer, lapar* | G4 Drop print + `37_c_dusty_batavia_road_sandals.jpg` | `37_c_dusty_batavia_road_sandals.jpg` | **C** |
| `06:20` | *Kemayoran, KH. Sa'idan, Mulhatul I'rab, silat* | G13 Route Map Batavia + board | `11_masjid_kemayoran_jakarta_old.jpg`, `09_kitab_mulhatul_irab_arab.jpg`, `10_silat_betawi_tradisional.jpg` | **B** |
| `07:05` | *Pekojan, Menteng, Bujairimi, Ihya* | G11 Timeline strip along string | `15_masjid_luar_batang_pekojan_jakarta.jpg`, `12_kitab_ihya_ulumiddin_bujairimi.jpg` | **B** |
| `07:38` | *1956, bagian transkripsi RRI Jakarta* | G1 DateCard `1956` + G3 Compare | `13_rri_jakarta_building_archive.jpg`, `38_c_radio_transcription_desk_1956.jpg` | **B / C** |
| `08:15` | *1958–1976, Habib Ali Bungur, ngaji diam* | G2 Hero print + `39_c_bungur_morning_kitab_study.jpg` | `14_habib_ali_bungur_portrait.jpg`, `39_c_bungur_morning_kitab_study.jpg` | **B / C** |
| `08:55` | *Lampu minyak tengah malam & gelar Hadzami* | G9 DocCard + Stamp `HADZAMI` | `40_c_midnight_oil_lamp_kitab_kuning.jpg` | **C** |

### Bab 4 — Medan Dakwah & Perlawanan (`09:30–14:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `09:35` | *Surau bambu, 36 majelis taklim* | G10 BigNumber `36 MAJELIS` + `41_c_village_surau_bambu_dakwah.jpg` | `41_c_village_surau_bambu_dakwah.jpg`, `16_pesantren_arraudhah_kebayoran_lama.jpg` | **C / B** |
| `10:35` | *Jakarta 1960-an–Orde Baru, MUI DKI* | G1 DateCard `1975` + `18_jakarta_1970s_street_archive.jpg` | `18_jakarta_1970s_street_archive.jpg`, `19_gedung_mui_jakarta_archive.jpg` | **B** |
| `11:45` | *Fatwa bukan barang dagangan!* | G15 Strikethrough `KOMPROMI SYARIAT` + Hero print | `17_muallim_syafii_hadzami_ceramah.jpg` | **B** |
| `12:40` | *Sullamul Arsy, Qiyas Hujjah Syariah (1969)* | G1 DateCard `1969` + `22_kitab_qiyas_hujjah_syariah.jpg` | `22_kitab_qiyas_hujjah_syariah.jpg`, `43_c_fountain_pen_manuscript_taudhihul.jpg` | **B / C** |
| `13:20` | *Radio Cendrawasih & Taudhihul Adillah* | G6 Map Nusantara–Malaysia + `20_radio_cendrawasih_vintage_broadcast.jpg` | `20_radio_cendrawasih_vintage_broadcast.jpg`, `42_c_vintage_radio_microphone_1970s.jpg`, `21_kitab_taudhihul_adillah_juz_pages.jpg` | **B / C** |

### Bab 5 — Kisah-Kisah di Luar Nalar / Karamah (`14:00–17:08`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `14:15` | *Saksi Habib Ali Bungur menyimak radio* | G9 DocCard + red ellipse | `26_masjid_al_azhar_kebayoran_jakarta.jpg` | **B** |
| `15:05` | *KH. Saifuddin Amsir, KH. Mahfudz Asirun, KH. Ahmad Sofwan Nidzomi, KH. Bunyamin Muhammad* | G7 Board + strings | `23_kh_saifuddin_amsir_portrait.jpg`, `24_kh_mahfudz_asirun_al_itqon.jpg`, `47_kh_ahmad_sofwan_nidzomi_pondok_pinang.jpg`, `48_kh_bunyamin_muhammad_kebon_jeruk.jpg`, `27_kitab_fiqih_empat_mazhab.jpg` | **B** |
| `16:00` | *Sumur yang Tak Pernah Kering (1999)* | G2 Hero print + Stamp `SUMUR ILMU` | `25_buku_sumur_yang_tak_pernah_kering.jpg`, `44_c_endless_well_lantern_symbol.jpg` | **B / C** |

### Bab 6 — Epilog: Detik-Detik Wafat & Warisan Abadi (`17:08–20:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `17:12` | *Sejak 1984, Masjid Ni'matul Ittihad* | G1 DateCard `1984` + `28_masjid_nimatul_ittihad_pondok_pinang.jpg` | `28_masjid_nimatul_ittihad_pondok_pinang.jpg` | **B** |
| `17:55` | *7 Mei 2006, RSPP Pertamina* | G1 DateCard `2006` + G10 BigNumber `75 TAHUN` | `29_rspp_pertamina_jakarta.jpg` | **B** |
| `18:35` | *Shalat jenazah terus-menerus hingga malam* | G4 Drop print + `45_c_kebayoran_evening_funeral_crowd.jpg` | `30_muallim_syafii_hadzami_wafat_pelayat.jpg`, `45_c_kebayoran_evening_funeral_crowd.jpg` | **B / C** |
| `19:15` | *Makam Ar-Raudhah & cermin pemuda kini* | G2 Closing prints + Stamp `AL-FATIHAH` | `31_makam_kh_syafii_hadzami_arraudhah.jpg`, `32_haul_muallim_syafii_hadzami_jamaah.jpg`, `46_c_youth_reading_legacy_book_night.jpg` | **B / C** |

---

## Bagian B — Daftar Download Web / Foto Arsip (34 Foto — Min. `1000 px`, Tanpa Watermark)

1. `01_muallim_syafii_hadzami_portrait.jpg` — Potret kharismatik Muallim KH. M. Syafi'i Hadzami
```text
KH Muhammad Syafi'i Hadzami Muallim Betawi foto potret
```
2. `02_syekh_yasin_alfadani_portrait.jpg` — Foto Syekh Muhammad Yasin bin Isa al-Fadani Makkah
```text
Syekh Yasin al Fadani Musnid ad Dunya foto potret
```
3. `03_kitab_taudhihul_adillah_cover.jpg` — Sampul kitab *Taudhihul Adillah* KH. Syafi'i Hadzami
```text
kitab Taudhihul Adillah KH Syafi'i Hadzami sampul
```
4. `04_masjid_jakarta_majelis_ilmu.jpg` — Suasana majelis ulama sepuh dan habaib di Jakarta
```text
majelis ulama habaib Betawi Jakarta foto arsip
```
5. `05_batavia_colonial_1930s_archive.jpg` — Foto arsip suasana Batavia era 1930-an
```text
Batavia street 1930s Wikimedia Commons Tropenmuseum
```
6. `06_dokar_bendi_batavia_archive.jpg` — Foto arsip dokar / bendi kuda era kolonial di Batavia
```text
Batavia sado dokar horse carriage Tropenmuseum Wikimedia Commons
```
7. `07_pecenongan_old_jakarta_archive.jpg` — Foto arsip kawasan Pecenongan / Jakarta Pusat tempo dulu
```text
Pecenongan Batavia Jakarta archive Wikimedia Commons Tropenmuseum
```
8. `08_mushola_raudhatus_sholihin_pecenongan.jpg` — Mushola Raudhatus Sholihin Batutulis XIII Pecenongan
```text
Mushola Raudhatus Sholihin Batutulis Pecenongan Jakarta
```
9. `09_kitab_mulhatul_irab_arab.jpg` — Kitab klasik nahwu *Mulhatul I'rab* / kitab kuning
```text
kitab Mulhatul Irab bahasa Arab halaman
```
10. `10_silat_betawi_tradisional.jpg` — Pencak silat tradisional Betawi
```text
pencak silat Betawi tradisional Wikimedia Commons
```
11. `11_masjid_kemayoran_jakarta_old.jpg` — Kawasan Kemayoran / masjid bersejarah di Jakarta Pusat
```text
Kemayoran Jakarta archive photo Wikimedia Commons
```
12. `12_kitab_ihya_ulumiddin_bujairimi.jpg` — Kitab klasik *Ihya Ulumiddin* / *Hasyiyah Bujairimi*
```text
kitab Ihya Ulumiddin klasik halaman Arab
```
13. `13_rri_jakarta_building_archive.jpg` — Gedung Radio Republik Indonesia (RRI) Jakarta tempo dulu
```text
Gedung RRI Jakarta Jalan Medan Merdeka Barat Wikimedia Commons
```
14. `14_habib_ali_bungur_portrait.jpg` — Foto Al-Habib Ali bin Husein al-Aththas (Habib Ali Bungur)
```text
Habib Ali bin Husein Al Attas Habib Ali Bungur foto
```
15. `15_masjid_luar_batang_pekojan_jakarta.jpg` — Masjid bersejarah kawasan Pekojan / Jakarta tempo dulu
```text
Masjid Al Anshor Pekojan Jakarta Wikimedia Commons
```
16. `16_pesantren_arraudhah_kebayoran_lama.jpg` — Pesantren / Majelis Taklim Ar-Raudhah Kebayoran Lama
```text
Majelis Taklim Ar Raudhah Kebayoran Lama KH Syafi'i Hadzami
```
17. `17_muallim_syafii_hadzami_ceramah.jpg` — Foto Muallim Syafi'i Hadzami sedang berceramah / mengajar
```text
Muallim KH Syafi'i Hadzami ceramah majelis taklim
```
18. `18_jakarta_1970s_street_archive.jpg` — Foto arsip suasana kota Jakarta era 1970-an
```text
Jakarta 1970s street archive Wikimedia Commons
```
19. `19_gedung_mui_jakarta_archive.jpg` — Musyawarah ulama / Gedung Majelis Ulama Indonesia Jakarta
```text
Majelis Ulama Indonesia MUI DKI Jakarta foto
```
20. `20_radio_cendrawasih_vintage_broadcast.jpg` — Studio siaran radio Indonesia era 1970-an
```text
vintage radio broadcast studio Jakarta 1970s archive
```
21. `21_kitab_taudhihul_adillah_juz_pages.jpg` — Koleksi jilid kitab *Taudhihul Adillah*
```text
buku Taudhihul Adillah 6 jilid KH Syafi'i Hadzami
```
22. `22_kitab_qiyas_hujjah_syariah.jpg` — Karya tulis risalah KH. Syafi'i Hadzami (*Qiyas adalah Hujjah Syariah* / risalah fatwa)
```text
buku Qiyas adalah Hujjah Syariah KH Syafi'i Hadzami
```
23. `23_kh_saifuddin_amsir_portrait.jpg` — Foto Abuya KH. Saifuddin Amsir Jakarta
```text
Abuya KH Saifuddin Amsir Betawi foto potret
```
24. `24_kh_mahfudz_asirun_al_itqon.jpg` — Foto KH. Mahfudz Asirun / Ponpes Al-Itqon Jakarta Barat
```text
KH Mahfudz Asirun Al Itqon Jakarta Barat foto
```
25. `25_buku_sumur_yang_tak_pernah_kering.jpg` — Sampul buku biografi *Sumur yang Tak Pernah Kering*
```text
buku Sumur yang Tak Pernah Kering Syafi'i Hadzami Ali Yahya
```
26. `26_masjid_al_azhar_kebayoran_jakarta.jpg` — Masjid bersejarah kawasan Kebayoran Jakarta Selatan
```text
Masjid Agung Al Azhar Kebayoran Baru Jakarta Wikimedia Commons
```
27. `27_kitab_fiqih_empat_mazhab.jpg` — Deretan kitab fiqih klasik empat mazhab (*kutub turats*)
```text
koleksi kitab kuning fiqih empat mazhab pesantren
```
28. `28_masjid_nimatul_ittihad_pondok_pinang.jpg` — Masjid Ni'matul Ittihad Pondok Pinang Jakarta Selatan
```text
Masjid Nimatul Ittihad Pondok Pinang Jakarta Selatan
```
29. `29_rspp_pertamina_jakarta.jpg` — Rumah Sakit Pusat Pertamina (RSPP) Jakarta Selatan
```text
Rumah Sakit Pusat Pertamina RSPP Jakarta Wikimedia Commons
```
30. `30_muallim_syafii_hadzami_wafat_pelayat.jpg` — Suasana duka pelayat wafatnya ulama besar Betawi di Kebayoran Lama
```text
wafat KH Syafi'i Hadzami Kebayoran Lama 2006 pelayat
```
31. `31_makam_kh_syafii_hadzami_arraudhah.jpg` — Makam / pusara KH. M. Syafi'i Hadzami di Kebayoran Lama
```text
Makam KH Syafi'i Hadzami Kebayoran Lama Ar Raudhah
```
32. `32_haul_muallim_syafii_hadzami_jamaah.jpg` — Suasana Haul Akbar Muallim KH. M. Syafi'i Hadzami
```text
Haul KH Muhammad Syafi'i Hadzami Kebayoran Lama jamaah
```
47. `47_kh_ahmad_sofwan_nidzomi_pondok_pinang.jpg` — Foto KH. Ahmad Sofwan Nidzomi (Pondok Pinang)
```text
KH Ahmad Sofwan Nizhomi Pondok Pinang foto
```
48. `48_kh_bunyamin_muhammad_kebon_jeruk.jpg` — Foto KH. Bunyamin bin H. Muhammad (Kebon Jeruk)
```text
KH Bunyamin Muhammad Kebon Jeruk foto
```

---

## Bagian C — Daftar Generate dengan AI (14 Gambar Suasana / Objek, Rasio `3:2`, Tanpa Wajah Tokoh Nyata)
*(Copy-paste prompt berikut ke AI image generator; rasio `3:2`)*

33. `33_c_majelis_ulama_jakarta_silence.jpg`
```text
Authentic 1970s archival documentary photograph inside a crowded traditional Jakarta Islamic assembly hall seen from behind, seated elders wearing white kopiah caps and turbans listening attentively in solemn silence toward a wooden podium, warm tungsten light, 35mm film grain, no identifiable faces, no text, no watermark, 3:2 aspect ratio
```
34. `34_c_rawabelong_kampung_1931_night.jpg`
```text
Authentic 1930s black-and-white archival photograph of a modest traditional Betawi wooden house in rural Rawa Belong Batavia at night, bamboo veranda, coconut trees in background mist, dim warm oil lantern glowing inside window, no people, grainy vintage film, slight scratches, no text, no watermark, 3:2 aspect ratio
```
35. `35_c_pecenongan_alley_before_dawn.jpg`
```text
Authentic 1930s black-and-white documentary photograph of a quiet narrow cobblestone and dirt alleyway in Pecenongan Batavia before dawn, old Javanese tiled roofs and wooden shutters in morning mist, dim street lantern, no people, vintage film stock grain, no text, no watermark, 3:2 aspect ratio
```
36. `36_c_old_mushola_quran_dawn.jpg`
```text
Authentic 1940s black-and-white archival photograph inside a humble timber Betawi prayer room before sunrise, an open Arabic Quran resting on a low carved wooden rehal stand beside wooden tasbih beads and woven prayer mat, quiet shadows, no people, documentary realism, no text, no watermark, 3:2 aspect ratio
```
37. `37_c_dusty_batavia_road_sandals.jpg`
```text
Authentic 1940s black-and-white documentary photograph of a long dusty rural dirt road and weathered wooden footbridge on the outskirts of Batavia under bright midday haze, tropical trees beside canal, worn leather sandals resting beside roadside stone, no identifiable faces, grainy archival film, no text, no watermark, 3:2 aspect ratio
```
38. `38_c_radio_transcription_desk_1956.jpg`
```text
Authentic 1950s black-and-white documentary photograph of a radio transcription studio desk in Jakarta, vintage vinyl turntable beside stacked paper scripts and a heavy rotary desk lamp, moody analog atmosphere, no people, 35mm film grain, no text, no watermark, 3:2 aspect ratio
```
39. `39_c_bungur_morning_kitab_study.jpg`
```text
Authentic 1960s archival photograph of a quiet wooden veranda in Jakarta at early dawn light, neatly stacked classic yellow-paged Arabic kitab books resting on a low timber table beside a brass kettle, cool blue pre-dawn mist outside lattice window, no people, vintage film grain, no text, no watermark, 3:2 aspect ratio
```
40. `40_c_midnight_oil_lamp_kitab_kuning.jpg`
```text
Authentic 1960s documentary photograph of a scholar's small wooden study corner at midnight, a bright brass kerosene lamp illuminating an open classical Arabic commentary book and handwritten notebook amidst deep shadows, no people, 35mm archival film grain, no text, no watermark, 3:2 aspect ratio
```
41. `41_c_village_surau_bambu_dakwah.jpg`
```text
Authentic 1970s faded color archival photograph inside a humble woven-bamboo Betawi neighborhood surau prayer hall, unrolled woven pandan mats across timber floorboards and wooden lectern near entrance, warm afternoon sunbeams through slats, no people, 35mm film grain, no text, no watermark, 3:2 aspect ratio
```
42. `42_c_vintage_radio_microphone_1970s.jpg`
```text
Authentic 1970s documentary photograph inside a modest Indonesian radio broadcast booth, classic metal ribbon microphone on a worn wooden desk beside stacked handwritten listener letters and open Arabic reference books, warm studio light, no people, 35mm film grain, no text, no watermark, 3:2 aspect ratio
```
43. `43_c_fountain_pen_manuscript_taudhihul.jpg`
```text
Authentic 1970s archival close-up photograph of aged hands holding a black fountain pen writing over cream-colored manuscript paper beside stacked thick bound Islamic jurisprudence volumes on a wooden desk, warm desk lamp glow, no face visible, documentary realism, no text, no watermark, 3:2 aspect ratio
```
44. `44_c_endless_well_lantern_symbol.jpg`
```text
Atmospheric documentary photograph of a quiet ancient stone water well in a shaded Indonesian pesantren courtyard at dusk, soft warm lantern glow reflecting gently over clear dark water inside the well rim, serene timeless mood, no people, subtle 35mm film grain, no text, no watermark, 3:2 aspect ratio
```
45. `45_c_kebayoran_evening_funeral_crowd.jpg`
```text
Authentic 2000s documentary wide-angle photograph seen from afar at night along a quiet Jakarta mosque courtyard, hundreds of white-clad mourners standing shoulder to shoulder in solemn prayer rows under warm floodlights, no identifiable faces, subtle documentary film grain, no text, no watermark, 3:2 aspect ratio
```
46. `46_c_youth_reading_legacy_book_night.jpg`
```text
Atmospheric documentary still-life photograph of a quiet study desk at night, thick clothbound Islamic reference books stacked neatly beside an open notebook and warm glowing brass reading lamp casting golden light across wooden surface, peaceful reflective mood, no people, film grain, no text, no watermark, 3:2 aspect ratio
```

---

## Bagian D — Voiceover (Rekaman Suara Utama)
- Rekam suara narator membacakan tepat teks di [script_spoken.txt](file:///D:/Documentary%20Video/Biografi%20KH%20Muammad%20Syafii%20Hadzami/script_spoken.txt) (`2.455` kata terucap; judul `## ...` tidak dibaca).
- Beri **jeda 2–3 detik** pada titik emosional sesuai penanda `[JEDA 2-3 DETIK]` di [script.md](file:///D:/Documentary%20Video/Biografi%20KH%20Muammad%20Syafii%20Hadzami/script.md).
- Rekaman jernih **tanpa musik latar** (BGM stereo & SFX akan dicampur dengan *studio voice mastering*), format `.mp3`, `.wav`, atau `.m4a`.
