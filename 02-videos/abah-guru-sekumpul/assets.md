# Shot & Asset List — `abah-guru-sekumpul` (20 Menit Biografi Abah Guru Sekumpul)

---

## Ringkasan Materi & Standar Produksi (`syekh-nawawi-al-bantani` / `GEMINI.md` Aturan #8)
- **Total File Gambar**: **42 gambar** (`28` foto nyata/arsip dari web bertanda **B** + `14` gambar suasana/benda buatan AI bertanda **C / `_c_`** tanpa wajah tokoh nyata, rasio `3:2`).
- **Catatan Pengadaan**: Anda dapat menyiapkan gambar & rekaman suara sendiri ke dalam **1 file `.zip`** (atau folder khusus), **atau** perintahkan saya untuk mencari/mengunduh foto web (**B**) dan membuatkan seluruh gambar AI (**C**) secara mandiri saat masuk tahap pengerjaan.
- **Target Teknis Ekspor**: Resolusi standar (`854×480` via `--scale=0.5`, `fps={15}`), waktu render `< 1 jam`, ukuran file MP4 final **`≤ 25 MB`**, efek wajib per-frame utuh (`WorldCam` motion blur, `CountryFocus` blur peta, `FilmLayer` grain), **Running Text kuning tebal tersinkronisasi per kata**, serta **BGM bebas Content ID**.

---

## Bagian A — Elemen Peta, Angka Bergerak & SFX Animasi (Diproduksi Sistem)

1. **3 Peta Historis Aktif (`MapPanel` dengan `WorldCam` meluncur mendarat ke peta, `CountryFocus` blur/glow, `PulseMarker`, dan `RouteLine`)**:
   - `map_martapura_banjar.json` — Kalimantan Selatan / Martapura: **Tunggul Irang** (`114.84° BT, -3.41° LS`), **Ponpes Darussalam Martapura**, **Kampung Melayu**, **Keraton Martapura**, **Sekumpul / Mushola Ar-Raudhah** (`114.85° BT, -3.42° LS`), dan **Kandangan**.
   - `map_kalimantan_java_hijaz.json` — Rute Pengembaraan Ilmu (*RouteLine* + *PulseMarker*): **Martapura** → **Bangil, Pasuruan, Jawa Timur** (`112.78° BT, -7.60° LS`) → **Tanah Suci Makkah** (`39.82° BT, 21.42° LU`).
   - `map_singapore_sekumpul.json` — Rute Akhir Hayat & Jaringan Jamaah Haul: **RS Mount Elizabeth, Singapura** (`103.83° BT, 1.30° LS`) → **Bandara Syamsudin Noor, Banjarbaru** → **Sekumpul, Martapura**, serta panah rute jemaah Nusantara hingga **Papua**.

2. **Kartu Tahun & Angka Bergerak (`DateCard`, `NumberCard`, `Roll` + `tick` & `beep`)**:
   - **Kartu Tahun / Tanggal Bergulir (`DateCard`)**:
     - `1997` (Malam Percobaan Racun di Ar-Raudhah)
     - `1999` (Fakta Racun Diungkap ke Jamaah)
     - `11 FEB 1942` / `27 MUHARRAM 1361 H` (Kelahiran Muhammad Qusyairi)
     - `1949` (Hafal 30 Juz Al-Qur'an)
     - `1951` (Hafal Kitab *Tafsir Jalalain*)
     - `1989` (Pusat Majelis Pindah ke Ar-Raudhah Sekumpul)
     - `1982` (Kemarau Panjang Martapura & Karamah Hujan)
     - `9 AGS 2005` / `4 RAJAB 1426 H` (Kepulangan di Bandara Syamsudin Noor)
     - `10 AGS 2005` / `5 RAJAB 1426 H` (Wafatnya Abah Guru Sekumpul)
   - **Kartu Angka Bergerak (`NumberCard` + `Roll`)**:
     - `4 BAGIAN` (Nasi & Sebutir Telur Dibagi Empat)
     - `30 JUZ` (Hafiz Al-Qur'an Usia 7 Tahun)
     - `9 TAHUN` (Usia Khatam Hafal *Tafsir Jalalain*)
     - `12 TAHUN` (Menuntut Ilmu di Ponpes Darussalam Martapura)
     - `23 TAHUN` (Merantau ke Bangil, Pasuruan, Jawa Timur)
     - `10 HARI` (Dirawat di RS Mount Elizabeth Singapura)
     - `63 TAHUN` (Wafat Pukul 05.10 WITA)
     - `10 WASIAT` (Sepuluh Mutiara Akhlak Warisan)
     - `JUTAAN JAMAAH` (Haul Akbar Setiap 5 Rajab)

3. **Elemen Meja Arsip, Dokumen, Stempel & SFX Lengkap Standar `syekh-nawawi-al-bantani`**:
   - Tekstur meja arsip baru (`make_textures.py` seed baru), kartu kutipan `DocCard` (termasuk teks Disclaimer wajib & kutipan tegas penolakan fitnah), coretan pena merah (`ellipse`, `strikeAt`, underline), benang merah antar-pin, stempel vonis (`RACUN GAGAL`, `AHLUS SUNNAH`, `HOAKS WAFAT`, `ISTIQAMAH`, `PULANG KE SEKUMPUL`, `HAUL 5 RAJAB`).
   - **SFX Sinkron di `timeline.json` (`ev` + `sfx`)**: `projector` (`-29 dB` loop), `whip` saat kamera meluncur cepat, `paper` saat print/dokumen mendarat, `pin` + `string` saat benang merah terhubung, `pen` saat lingkaran/coretan merah, `stamp` + `boom` saat stempel & guncangan kamera (`shakes`), `flash` pada *burn flash* transisi bab, `type` (`key0`–`key3` + `carriage`) untuk setiap `TypeLabel`, serta `roll` (`tick` + `beep`) untuk tiap `DateCard` & `NumberCard`.
   - **BGM Bebas Content ID**: Stereo **Scott Buckley – *Legacy*** (CC-BY 4.0, *ducking* halus di bawah vokal + kredit di `99-exports/abah-guru-sekumpul-credits.txt`) atau musik bebas *Content ID* tambahan yang disetujui pengguna.

---

## Peta Beat & Daftar Aset (B = Foto Web, C = Gambar AI)

### Pembukaan / Disclaimer (`00:00–00:25`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:00` | *Seluruh informasi di dalam video ini...* | G9 DocCard Teks Disclaimer Wajib + `01_ar_raudhah_sekumpul_night.jpg` | `01_ar_raudhah_sekumpul_night.jpg` | **B** |

### 1. Prolog: The Hook (`00:25–02:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:26` | *Malam itu tahun seribu sembilan ratus sembilan puluh tujuh* | G1 DateCard `1997` + G5 Map Sekumpul (`PulseMarker`) | (Map A) | **A** |
| `00:42` | *Firasat tajam dalam mimpi* | G4 Shrink aside -> `30_c_dream_premonition_shadow_hall.jpg` | `30_c_dream_premonition_shadow_hall.jpg` | **C** |
| `00:58` | *Kyai Haji Muhammad Semman Mulia* | G7 Board + benang merah ke `02_kh_semman_mulia_martapura.jpg` | `02_kh_semman_mulia_martapura.jpg` | **B** |
| `01:18` | *Mengepulkan asap kimia pekat!* | G14 Close-up + `ellipse` merah + Stamp `RACUN GAGAL` | `29_c_night_veranda_poison_cup_smoke.jpg` | **C** |
| `01:40` | *Terungkap pada seribu sembilan ratus sembilan puluh sembilan* | G1 DateCard `1999` + `03_abah_guru_sekumpul_portrait_youth.jpg` | `03_abah_guru_sekumpul_portrait_youth.jpg` | **B** |

### 2. Akar Nasab & Masa Kecil (`02:00–05:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `02:02` | *Sebelas Februari 1942 / Tunggul Irang* | G5 Map Martapura (`CountryFocus`) + DateCard `11 FEB 1942` + `04_tunggul_irang_martapura_river.jpg` | `04_tunggul_irang_martapura_river.jpg` | **B** |
| `02:26` | *Kedatangan militer Jepang yang kejam* | G3 Compare + `05_japanese_occupation_kalimantan_1942.jpg` | `05_japanese_occupation_kalimantan_1942.jpg` | **B** |
| `02:50` | *Keturunan Datu Kalampayan* | G7 Board nasab + benang merah ke `06_syekh_muhammad_arsyad_albanjari_kalampayan.jpg` | `06_syekh_muhammad_arsyad_albanjari_kalampayan.jpg` | **B** |
| `03:18` | *Satu bungkus nasi dengan sebutir telur* | G10 NumberCard `4 BAGIAN` + `31_c_poor_banjar_house_egg_four_parts.jpg` | `31_c_poor_banjar_house_egg_four_parts.jpg` | **C** |
| `03:54` | *Diganti menjadi Muhammad Zaini* | G15 Strikethrough `QUSYAIRI` -> `MUHAMMAD ZAINI` + `07_martapura_kampung_melayu_old.jpg` | `07_martapura_kampung_melayu_old.jpg` | **B** |
| `04:16` | *Membawakan minyak tanah guru ngaji* | G4 Drop print + `32_c_child_hands_kerosene_bottle_night.jpg` | `32_c_child_hands_kerosene_bottle_night.jpg` | **C** |
| `04:36` | *Usia tujuh tahun 30 juz, sembilan tahun Tafsir Jalalain* | G1 DateCard `1949` & `1951` + NumberCard `30 JUZ` + `08_tafsir_jalalain_classic_kitab.jpg` + `33_c_quran_tafsir_oil_lamp_study.jpg` | `08_tafsir_jalalain_classic_kitab.jpg`, `33_c_quran_tafsir_oil_lamp_study.jpg` | **B / C** |

### 3. Perjuangan Menuntut Ilmu & Tirakat (`05:00–09:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `05:05` | *Berjalan kaki jalanan becek berawa* | G4 Drop print + `34_c_muddy_swamp_road_martapura_footsteps.jpg` | `34_c_muddy_swamp_road_martapura_footsteps.jpg` | **C** |
| `05:35` | *Dua belas tahun di Darussalam Martapura* | G10 NumberCard `12 TAHUN` + `09_ponpes_darussalam_martapura_old.jpg` | `09_ponpes_darussalam_martapura_old.jpg` | **B** |
| `06:06` | *Kyai Haji Anang Sya'rani Arif* | G8 Map board Kampung Melayu–Kandangan + `10_kh_anang_syarani_arif_portrait.jpg` | `10_kh_anang_syarani_arif_portrait.jpg` | **B** |
| `06:54` | *Usia 23 tahun menyeberangi lautan ke Bangil* | G13 RouteLine Martapura→Bangil + NumberCard `23 TAHUN` + `35_c_wooden_ship_java_sea_departure.jpg` | `35_c_wooden_ship_java_sea_departure.jpg` | **C** |
| `07:22` | *Guru Bangil (KH. Syarwani Abdan)* | G2 Hero print + `11_kh_syarwani_abdan_guru_bangil.jpg`, `12_bangil_pasuruan_old_mosque.jpg` | `11_kh_syarwani_abdan_guru_bangil.jpg`, `12_bangil_pasuruan_old_mosque.jpg` | **B** |
| `07:52` | *Melanjutkan langkah ke Tanah Suci Makkah* | G13 RouteLine Bangil→Makkah + `13_masjidil_haram_1960s_archive.jpg` | `13_masjidil_haram_1960s_archive.jpg` | **B** |
| `08:12` | *Tirakat, shalat malam, Tarekat Sammaniyah* | G9 DocCard + `36_c_midnight_prayer_mat_tasbih_bangil.jpg` | `36_c_midnight_prayer_mat_tasbih_bangil.jpg` | **C** |

### 4. Medan Dakwah & Perlawanan (`09:00–14:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `09:05` | *Bermula dari Keraton Martapura* | G5 Map Keraton→Sekumpul + `14_keraton_martapura_mosque.jpg` | `14_keraton_martapura_mosque.jpg` | **B** |
| `09:38` | *Penambang intan berlumpur, fakir miskin* | G3 Compare + `15_penambang_intan_martapura_classic.jpg` | `15_penambang_intan_martapura_classic.jpg` | **B** |
| `10:35` | *1989 pindah ke Sekumpul, Mushola Ar-Raudhah* | G1 DateCard `1989` + `16_sekumpul_majelis_taklim_crowd.jpg` | `16_sekumpul_majelis_taklim_crowd.jpg` | **B** |
| `11:02` | *Maulid Al-Habsyi Simtudduror & Sammaniyah* | G11 Timeline strip + `17_maulid_simtudduror_kitab.jpg`, `18_dzikir_sammaniyah_assembly.jpg` | `17_maulid_simtudduror_kitab.jpg`, `18_dzikir_sammaniyah_assembly.jpg` | **B** |
| `11:45` | *Dituduh sesat, dukun sihir, dikeluarkan dari pengajar* | G15 Strikethrough `ALIRAN SESAT` + Stamp `FITNAH KEJI` + `37_c_slander_torn_notice_shadowed_desk.jpg` | `37_c_slander_torn_notice_shadowed_desk.jpg` | **C** |
| `12:48` | *Berita bohong kematian & racun 1997* | G12 Stamp `HOAKS WAFAT` (dicoret merah) | (Layer Stamp A) | **A** |
| `13:05` | *"Jangan pernah membalas orang yang memfitnah!"* | G9 DocCard Kutipan Tegas + Underline Merah | (DocCard A) | **A** |
| `13:35` | *Risalah Mubarakah & karya tulis abadi* | G2 Hero print + `19_risalah_mubarakah_manaqib_samman.jpg` | `19_risalah_mubarakah_manaqib_samman.jpg` | **B** |

### 5. Kisah-Kisah di Luar Nalar / Karamah (`14:00–17:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `14:05` | *Kemarau panjang 1982, sumur mengering* | G1 DateCard `1982` + `20_martapura_1982_dry_river_archive.jpg`, `38_c_cracked_drought_ricefield_banana_tree.jpg` | `20_martapura_1982_dry_river_archive.jpg`, `38_c_cracked_drought_ricefield_banana_tree.jpg` | **B / C** |
| `14:52` | *Menggoyang pohon pisang, hujan lebat turun!* | G4 Shrink aside -> `39_c_sudden_dark_rainclouds_banana_leaves.jpg` | `39_c_sudden_dark_rainclouds_banana_leaves.jpg` | **C** |
| `15:25` | *Saksi Hajjah Siti Rahmah & Semman Mulia* | G7 Board racun 1997 + strings (re-focus `29_c_...` & `02_...`) | (Re-focus Print) | **A** |
| `15:52` | *Kisah lisan masyhur jamaah pedalaman Papua* | G8 Map Nusantara→Papua→Sekumpul (`RouteLine`) + `22_papua_muslim_community_archive.jpg` | `22_papua_muslim_community_archive.jpg` | **B** |
| `16:22` | *Kyai Haji Abdurrahman Wahid (Gus Dur)* | G2 Print + `21_gus_dur_sekumpul_martapura.jpg` | `21_gus_dur_sekumpul_martapura.jpg` | **B** |
| `16:38` | *"Karamah paling agung adalah istiqamah!"* | G12 Stamp `ISTIQAMAH` + Underline merah | (Layer Stamp A) | **A** |

### 6. Epilog: Detik-Detik Wafat & Warisan Abadi (`17:00–20:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `17:04` | *Perawatan sepuluh hari RS Mount Elizabeth* | G10 NumberCard `10 HARI` + `23_mount_elizabeth_hospital_singapore.jpg`, `40_c_hospital_window_rain_singapore_night.jpg` | `23_mount_elizabeth_hospital_singapore.jpg`, `40_c_hospital_window_rain_singapore_night.jpg` | **B / C** |
| `17:38` | *Sepuluh mutiara akhlak abadi* | G10 NumberCard `10 WASIAT` + `42_c_ten_scrolls_moral_bequests_closing.jpg` | `42_c_ten_scrolls_moral_bequests_closing.jpg` | **C** |
| `18:05` | *9 Agustus 2005, Bandara Syamsudin Noor* | G13 RouteLine Singapura→Syamsudin Noor→Sekumpul + DateCard `9 AGS 2005` + `24_syamsudin_noor_airport_archive.jpg`, `41_c_tarmac_night_waiting_lantern_crowd.jpg` | `24_syamsudin_noor_airport_archive.jpg`, `41_c_tarmac_night_waiting_lantern_crowd.jpg` | **B / C** |
| `18:38` | *Rabu subuh 10 Agustus 2005 / 5 Rajab 1426 H* | G1 DateCard `10 AGS 2005` + NumberCard `63 TAHUN` + `25_abah_guru_sekumpul_seniors_smile.jpg` | `25_abah_guru_sekumpul_seniors_smile.jpg` | **B** |
| `19:05` | *Amin Badali, Ahmad Hafi Badali, Mushola Ar-Raudhah* | G3 Compare + `27_putra_guru_sekumpul_amin_hafi_badali.jpg`, `26_kubah_abah_guru_sekumpul_martapura.jpg` | `27_putra_guru_sekumpul_amin_hafi_badali.jpg`, `26_kubah_abah_guru_sekumpul_martapura.jpg` | **B** |
| `19:26` | *Haul 5 Rajab jutaan umat dari mancanegara* | G12 Stamp `HAUL 5 RAJAB` + NumberCard `JUTAAN JAMAAH` + `28_haul_sekumpul_millions_crowd.jpg` | `28_haul_sekumpul_millions_crowd.jpg` | **B** |

---

## Bagian B — Daftar Download dari Web (28 Foto Nyata / Arsip)
*(Bebas watermark, resolusi diutamakan ≥ 1000 px)*

1. `01_ar_raudhah_sekumpul_night.jpg` — Mushola Ar-Raudhah Sekumpul Martapura malam hari (`Mushola Ar-Raudhah Sekumpul Martapura malam hari`)
2. `02_kh_semman_mulia_martapura.jpg` — Potret/Kubah Syekh Muhammad Semman Mulia (`KH Muhammad Semman Mulia Martapura`)
3. `03_abah_guru_sekumpul_portrait_youth.jpg` — Potret Abah Guru Sekumpul (`Abah Guru Sekumpul KH Muhammad Zaini Abdul Ghani`)
4. `04_tunggul_irang_martapura_river.jpg` — Sungai Martapura / Desa Tunggul Irang tempo dulu (`Sungai Martapura tempo dulu KITLV Wikimedia Commons`)
5. `05_japanese_occupation_kalimantan_1942.jpg` — Arsip pendudukan Jepang di Kalimantan 1942 (`Japanese occupation Borneo Kalimantan 1942 historical photo`)
6. `06_syekh_muhammad_arsyad_albanjari_kalampayan.jpg` — Kubah/Masjid Datu Kalampayan (`Makam Kubah Datu Kalampayan Syekh Muhammad Arsyad Al Banjari Martapura`)
7. `07_martapura_kampung_melayu_old.jpg` — Rumah tradisional Banjar tepi sungai (`Banjar traditional wooden house Martapura river KITLV`)
8. `08_tafsir_jalalain_classic_kitab.jpg` — Kitab klasik Tafsir Jalalain (`Kitab Tafsir Jalalain kitab kuning halaman klasik`)
9. `09_ponpes_darussalam_martapura_old.jpg` — Pondok Pesantren Darussalam Martapura (`Pondok Pesantren Darussalam Martapura gedung lama`)
10. `10_kh_anang_syarani_arif_portrait.jpg` — KH. Anang Sya'rani Arif Kampung Melayu (`KH Anang Syarani Arif Kampung Melayu Martapura`)
11. `11_kh_syarwani_abdan_guru_bangil.jpg` — KH. Muhammad Syarwani Abdan / Guru Bangil (`KH Muhammad Syarwani Abdan Guru Bangil Pasuruan`)
12. `12_bangil_pasuruan_old_mosque.jpg` — Masjid Jami Bangil / Pasuruan (`Masjid Agung Bangil Pasuruan sejarah`)
13. `13_masjidil_haram_1960s_archive.jpg` — Masjidil Haram Makkah dekade 1960-an (`Masjid al-Haram Mecca 1960s archival photograph Wikimedia Commons`)
14. `14_keraton_martapura_mosque.jpg` — Masjid Agung Al-Karomah / Keraton Martapura (`Masjid Agung Al Karomah Martapura`)
15. `15_penambang_intan_martapura_classic.jpg` — Pendulang intan tradisional Cempaka Martapura (`pendulang intan cempaka martapura tradisional`)
16. `16_sekumpul_majelis_taklim_crowd.jpg` — Pengajian majelis Ar-Raudhah Sekumpul (`pengajian Abah Guru Sekumpul Mushola Ar Raudhah jamaah`)
17. `17_maulid_simtudduror_kitab.jpg` — Kitab Maulid Al-Habsyi Simtudduror (`kitab Maulid Simtudduror Habib Ali Al Habsyi`)
18. `18_dzikir_sammaniyah_assembly.jpg` — Jamaah membaca maulid/dzikir di Sekumpul (`pembacaan maulid habsyi sekumpul martapura`)
19. `19_risalah_mubarakah_manaqib_samman.jpg` — Kitab Risalah Mubarakah / Manaqib Syekh Samman karya Guru Sekumpul (`kitab Risalah Mubarakah Manaqib Syekh Samman Abah Guru Sekumpul`)
20. `20_martapura_1982_dry_river_archive.jpg` — Dokumentasi kekeringan lahan/sungai Kalimantan Selatan (`kekeringan sawah retak Kalimantan Selatan`)
21. `21_gus_dur_sekumpul_martapura.jpg` — KH. Abdurrahman Wahid (Gus Dur) silaturahmi / arsip (`Gus Dur KH Abdurrahman Wahid arsip foto`)
22. `22_papua_muslim_community_archive.jpg` — Komunitas muslim / jamaah Papua (`masyarakat muslim pedalaman Papua masjid`)
23. `23_mount_elizabeth_hospital_singapore.jpg` — RS Mount Elizabeth Singapura (`Mount Elizabeth Hospital Singapore exterior Wikimedia Commons`)
24. `24_syamsudin_noor_airport_archive.jpg` — Bandara Syamsudin Noor Banjarbaru (`Bandara Syamsudin Noor Banjarmasin terminal lama`)
25. `25_abah_guru_sekumpul_seniors_smile.jpg` — Foto Abah Guru Sekumpul tersenyum (`Abah Guru Sekumpul tersenyum teduh`)
26. `26_kubah_abah_guru_sekumpul_martapura.jpg` — Kubah makam Abah Guru Sekumpul (`Kubah makam Abah Guru Sekumpul Martapura`)
27. `27_putra_guru_sekumpul_amin_hafi_badali.jpg` — H. Muhammad Amin Badali & H. Ahmad Hafi Badali (`Muhammad Amin Badali Ahmad Hafi Badali Sekumpul`)
28. `28_haul_sekumpul_millions_crowd.jpg` — Lautan manusia Haul Abah Guru Sekumpul (`Haul Abah Guru Sekumpul Martapura jutaan jamaah`)

---

## Bagian C — Daftar Generate dengan AI (14 Gambar Suasana / Benda, Tanpa Wajah Tokoh Nyata, Rasio 3:2)

29. `29_c_night_veranda_poison_cup_smoke.jpg`
```
Authentic late 1990s moody documentary photograph on a traditional South Kalimantan wooden veranda at dark quiet night, a plain glass of water being poured onto dark damp soil rising with eerie pale chemical vapor smoke, warm dim porch bulb shadow, grainy 35mm film aesthetic, no people, no faces, no text, no watermark, 3:2 aspect ratio
```
30. `30_c_dream_premonition_shadow_hall.jpg`
```
Atmospheric documentary photograph inside a large quiet wooden prayer hall in Martapura late at night after a gathering, long shadows across woven prayer mats under dim hanging ceiling lamps, empty wooden teacher cushion in center background, solemn suspenseful mood, film grain, no people, no text, no watermark, 3:2 aspect ratio
```
31. `31_c_poor_banjar_house_egg_four_parts.jpg`
```
Authentic 1940s sepia archival documentary still-life photograph inside a humble thatched wooden Banjar house, worn woven purun mat on dark plank floor, a single banana-leaf wrap holding a tiny portion of white rice and one boiled egg cleanly cut into four equal quarters on a scratched enamel tin plate, poignant poverty mood, no people, grainy film, no text, no watermark, 3:2 aspect ratio
```
32. `32_c_child_hands_kerosene_bottle_night.jpg`
```
Authentic 1940s archival night documentary photograph along a dark unpaved riverbank village path in Kalimantan, a small humble glass kerosene bottle beside a flickering tin wick oil lamp resting on a rustic bamboo mosque porch bench, soft mist, no faces, film grain, warm shadow vignette, no text, no watermark, 3:2 aspect ratio
```
33. `33_c_quran_tafsir_oil_lamp_study.jpg`
```
Authentic 1950s archival close-up photograph of an aged open Quran and thick classic Arabic tafsir volume resting on a carved wooden rehal bookstand beside a glowing warm brass oil lamp before dawn, deep quiet concentration atmosphere, grainy vintage film, no people, no text overlays, no watermark, 3:2 aspect ratio
```
34. `34_c_muddy_swamp_road_martapura_footsteps.jpg`
```
Authentic 1950s archival documentary photograph of a quiet muddy flooded rural swamp trail through tall grass in South Kalimantan at misty dawn, a pair of worn simple leather sandals and a small cloth-wrapped stack of books resting on a wooden walkway post, poignant endurance mood, grainy film, no people, no text, no watermark, 3:2 aspect ratio
```
35. `35_c_wooden_ship_java_sea_departure.jpg`
```
Authentic 1960s archival maritime documentary photograph of a weathered wooden inter-island passenger cargo ship cutting through choppy grey-blue Java Sea waves under heavy dramatic dusk clouds, wistful departure atmosphere, 35mm film grain, no faces visible, no text, no watermark, 3:2 aspect ratio
```
36. `36_c_midnight_prayer_mat_tasbih_bangil.jpg`
```
Authentic 1960s archival night documentary photograph inside an austere stone-and-wood pesantren corner in East Java, a worn dark prayer mat unrolled on cold tile floor before dawn, wooden tasbih prayer beads and a neat stack of classic yellow-paper Islamic books beside a low glowing lamp, deep spiritual devotion, no people, film grain, no text, no watermark, 3:2 aspect ratio
```
37. `37_c_slander_torn_notice_shadowed_desk.jpg`
```
Moody archival documentary photograph of a scarred dark teak teacher desk in dim afternoon light, an old calligraphy teaching schedule pushed aside beneath dramatic sharp window-bar shadows, tipped wooden inkwell and fallen reed pen, poignant atmosphere of unjust betrayal, grainy film, no people, no readable text, no watermark, 3:2 aspect ratio
```
38. `38_c_cracked_drought_ricefield_banana_tree.jpg`
```
Authentic 1982 archival documentary photograph of severely parched cracked dry rice paddy soil and a single small hardy green banana sapling standing in a dusty Martapura courtyard under a harsh scorching white-hot tropical sky, desperate drought atmosphere, 35mm documentary film grain, no people, no text, no watermark, 3:2 aspect ratio
```
39. `39_c_sudden_dark_rainclouds_banana_leaves.jpg`
```
Dramatic 1982 documentary photograph looking across a rural Kalimantan courtyard as sudden heavy black storm clouds roll across the sky and torrential rain pours down violently splashing off broad green banana tree leaves onto soaked dry earth, awe-inspiring relief, 35mm film grain, no people, no text, no watermark, 3:2 aspect ratio
```
40. `40_c_hospital_window_rain_singapore_night.jpg`
```
Quiet emotional documentary photograph inside a dim hospital room at night looking through a rain-streaked glass window toward blurred distant city lights, simple dark wooden tasbih prayer beads resting peacefully on a crisp white bedside table, solemn longing mood, 35mm film grain, no people, no text, no watermark, 3:2 aspect ratio
```
41. `41_c_tarmac_night_waiting_lantern_crowd.jpg`
```
Atmospheric 2005 documentary night photograph along the misty edge of an airport tarmac in South Kalimantan, warm amber runway lights reflecting off damp asphalt under dark heavy night sky, blurred distant silhouettes of waiting mourners behind a low fence, no identifiable faces, grainy documentary realism, no text, no watermark, 3:2 aspect ratio
```
42. `42_c_ten_scrolls_moral_bequests_closing.jpg`
```
Warm solemn dawn archival still-life photograph on a quiet teak scholar table overlooking golden morning light, ten small neatly rolled parchment scrolls tied with thin twine beside a classic fountain pen and wooden tasbih, peaceful timeless legacy mood, grainy 35mm film, no people, no readable text, no watermark, 3:2 aspect ratio
```

---

## Bagian D — Voiceover (Rekaman Suara Utama)
- Rekam narasi membacakan tepat teks di [script_spoken.txt](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/abah-guru-sekumpul/script_spoken.txt) (`2.439` kata isi / `2.471` kata total ≈ 20 menit).
- Rekaman suara harus **jernih tanpa musik latar** (nanti akan melalui *studio audio mastering* hangat + BGM stereo bebas *Content ID* + seluruh SFX animasi peta/angka bergerak/mesin ketik).
