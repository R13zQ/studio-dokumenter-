# Shot & Asset List — `kh-ahmad-jauhari-umar` (20 Menit / 14 Chapter)

---

## Ringkasan Materi yang Perlu Anda Siapkan
- **Total File Gambar**: **48 gambar** (`34` foto nyata/arsip dari web atau koleksi pribadi bertanda **B** + `14` gambar suasana AI bertanda **C / `_c_`**)
- **Aturan Penamaan ZIP**: Beri nama file persis sesuai nomor di bawah (`01_...` s/d `48_...`, `.jpg` atau `.png`), satukan ke dalam **1 file `.zip`** bersama **1 file rekaman suara (*voiceover*)** lalu kirimkan ke chat ini. Foto keluarga/ziarah pribadi (mis. nomor `30` Ponpes Barokatussalikin Depok / Gus Sultan & Gus Ali / KH. Miftahudin Hamdani) dapat langsung dimasukkan atau di-`skip` jika belum ada.
- **Standar Foto Web (B)**: Minimal `1000 px`, tanpa watermark.

---

## Bagian A — Saya Buat Sendiri (Anda Tidak Perlu Melakukan Apa-Apa)
1. **4 Peta Historis & Nusantara (`world_1945` / `world_2000` / `fetch_basemap.sh` + `make_map.py`)**:
   - `map_java.json` — Pare (Kediri), Jombang, Pasuruan/Kejayan, Banyuwangi, Lasem, Rembang/Sarang, Kaliwungu (Kendal), Magelang, Pandeglang (Banten), Bangkalan (Madura), Depok
   - `map_east_java.json` — Pare, Lirboyo, Tebuireng, Sidogiri, Kejayan (Tegalrejo), Bangkalan, Blok Agung
   - `map_hijaz_baghdad.json` — Jalur Makkah al-Mukarramah & Baghdad (kisah Syekh Abdul Qadir al-Jailani & sanad Syekh Yasin al-Fadani)
   - `map_nusantara_malay.json` — Penyebaran *Jawahirul Ma'ani*: Pasuruan, Jawa, Sumatra, Kalimantan, Sulawesi, Malaysia, Singapura, Brunei Darussalam
2. **Kartu Tanggal & Angka Besar**:
   - Kartu tanggal: `17 AGUSTUS 1945`, `1956 (11 TAHUN)`, `1918`, `1994`, `1998`, `23 RAJAB 1424 H / 20 SEPTEMBER 2003`
   - Kartu angka bergerak: `11 TAHUN`, `111 HARI`, `58 TAHUN`
3. **Elemen Meja Arsip & Efek Per-Frame Utuh**:
   - Tekstur meja arsip baru (`make_textures.py` seed baru), label mesin ketik (*redaction tape*), coretan pena merah, benang penghubung, stempel vonis (`KHATAM 11 TAHUN`, `AHLUS SUNNAH`, `IJAZAH SANAD`, `111 HARI RAMPUNG`, `SANAD MUTTASHIL`, `HAUL AKBAR RAJAB`).
   - **Efek wajib utuh**: `WorldCam` motion blur, `CountryFocus` `feGaussianBlur`, dan `FilmLayer` grain acak tiap frame.
4. **Audio, BGM & Running Text**:
   - *Studio mastering* vokal hangat/empuk + SFX (`master_audio.py`) + **BGM stereo** + **running text bold kuning** (`RunningText.tsx`) tersinkronisasi per kata dengan Whisper.

---

## Peta Beat & Daftar Aset (B = Foto Nyata / Arsip Web, C = Generate AI)

### Chapter 01 — Tanda Tanya di Balik Kitab Bersampul Kuning-Hijau (`00:00–01:07`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:00` | *Kitab Manaqib Jawahirul Ma'ani* | G2 Hero print + red tape `JAWAHIRUL MA'ANI (1994)` | `01_kitab_jawahirul_maani_cover.jpg` | **B** |
| `00:18` | *Syekh Ahmad Jauhari Umar* | G4 Shrink aside -> portrait print | `02_kh_ahmad_jauhari_umar_portrait.jpg` | **B** |
| `00:38` | *Majlis Tarjih, 111 hari* | G15 Strikethrough card + `03_masjid_darussalam_tegalrejo.jpg` | `03_masjid_darussalam_tegalrejo.jpg` | **B** |

### Chapter 02 — Tangis Fajar Kemerdekaan di Dukuh Nepen (`01:07–02:17`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `01:08` | *17 Agustus 1945, Pare Kediri* | G1 DateCard `17 AGUSTUS 1945` + Map East Java glow | `04_proklamasi_1945_archive.jpg` | **B** |
| `01:36` | *Tegalsari, Sunan Kalijaga, Gunung Jati* | G7 Evidence board + strings | `05_masjid_tegalsari_ponorogo.jpg`, `06_makam_sunan_gunung_jati_cirebon.jpg` | **B** |
| `02:02` | *Rumah kayu di Kediri* | G2 Print + `35_c_pare_wooden_house_1945.jpg` | `35_c_pare_wooden_house_1945.jpg` | **C** |

### Chapter 03 — Didikan Keras Sang Ayah dan Khatam Usia Sebelas Tahun (`02:17–03:33`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `02:25` | *Sebelum fajar, Al-Qur'an* | G9 Document quote + `36_c_child_quran_oil_lamp.jpg` | `36_c_child_quran_oil_lamp.jpg` | **C** |
| `02:48` | *Kitab Taqrib, nasakh-mansukh* | G4 Drop print + red ellipse | `07_kitab_taqrib_fathul_qarib.jpg` | **B** |
| `03:12` | *Tahun 1956, usia 11 tahun* | G10 BigNumber `11 TAHUN` + Stamp `KHATAM AL-QUR'AN` + `37_c_pare_ricefield_dawn.jpg` | `37_c_pare_ricefield_dawn.jpg` | **C** |

### Chapter 04 — Pengembaraan Penuh Peluh Lintas Pesantren Jawa (`03:33–05:12`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `03:40` | *Bilik kayu pesantren* | G2 Print + `38_c_pesantren_bamboo_dorm_night.jpg` | `38_c_pesantren_bamboo_dorm_night.jpg` | **C** |
| `03:56` | *Lirboyo, Tebuireng, Sidogiri, Blok Agung* | G13 Route Map Jawa Timur + board | `08_pesantren_lirboyo_kediri.jpg`, `09_pesantren_tebuireng_jombang.jpg`, `10_pesantren_sidogiri_pasuruan.jpg`, `11_kh_mukhtar_syafaat_blokagung.jpg` | **B** |
| `04:28` | *Lasem, Sarang, Watucongol, Banten* | G11 Timeline strip along string | `12_kh_masum_lasem_portrait.jpg`, `13_kh_maimoen_zubair_sarang.jpg`, `14_kh_dalhar_watucongol.jpg`, `15_kh_dimyathi_pandeglang_banten.jpg` | **B** |
| `04:55` | *Makkah, Syekh Yasin al-Fadani* | G5 Map Hijaz + `16_syekh_yasin_alfadani_portrait.jpg` | `16_syekh_yasin_alfadani_portrait.jpg` | **B** |

### Chapter 05 — Fase Pergolakan Batin di Kaliwungu (`05:12–06:25`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `05:22` | *Kaliwungu, Kendal* | G5 Map Jawa glow Kaliwungu + `17_kaliwungu_kendal_mosque.jpg` | `17_kaliwungu_kendal_mosque.jpg` | **B** |
| `05:45` | *Perdebatan panas & gelisah sunyi* | G9 DocCard + `39_c_night_contemplation_books.jpg` | `39_c_night_contemplation_books.jpg` | **C** |

### Chapter 06 — Mimpi Leluhur dan Titik Balik Bersama Para Wali (`06:25–07:48`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `06:28` | *Mimpi kakek 1918, KH. Abdullah Sakin* | G1 DateCard `1918` + `40_c_dream_prayer_mat_night.jpg` | `40_c_dream_prayer_mat_night.jpg` | **C** |
| `06:54` | *KH. Yasin Kedunglo* | G4 Drop print + `18_kh_yasin_kedunglo_kediri.jpg` | `18_kh_yasin_kedunglo_kediri.jpg` | **B** |
| `07:16` | *KH. Abdul Hamid Pasuruan* | G2 Hero print + Stamp `AHLUS SUNNAH` + `19_kh_abdul_hamid_pasuruan.jpg` | `19_kh_abdul_hamid_pasuruan.jpg` | **B** |

### Chapter 07 — Merintis Pondok Pesantren Darussalam Tegalrejo (`07:48–09:12`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `07:55` | *Tegalrejo, Kejayan, Pasuruan* | G5 Map Pasuruan + `20_ponpes_darussalam_tegalrejo_gate.jpg` | `20_ponpes_darussalam_tegalrejo_gate.jpg` | **B** |
| `08:20` | *Dapur seadanya, pantang mengemis* | G15 Strikethrough `PROPOSAL DANA` + `41_c_humble_kitchen_pot_wood.jpg` | `41_c_humble_kitchen_pot_wood.jpg` | **C** |
| `08:50` | *Surau kecil di Kejayan* | G2 Print + `42_c_old_wooden_surau_kejayan.jpg` | `42_c_old_wooden_surau_kejayan.jpg` | **C** |

### Chapter 08 — Pertemuan Penuh Rahasia di Makam Syaikhona Kholil (`09:12–10:40`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `09:20` | *Ziarah wali songo* | G4 Drop print + `43_c_pilgrim_lantern_night_grave.jpg` | `43_c_pilgrim_lantern_night_grave.jpg` | **C** |
| `09:42` | *Makam Syaikhona Kholil Bangkalan* | G13 Map Madura + `21_makam_syaikhona_kholil_bangkalan.jpg` | `21_makam_syaikhona_kholil_bangkalan.jpg` | **B** |
| `10:08` | *Sayyid Syarifuddin, Baghdad* | G7 Board + `22_makam_syekh_abdul_qadir_jailani_baghdad.jpg` | `22_makam_syekh_abdul_qadir_jailani_baghdad.jpg` | **B** |

### Chapter 09 — Tahun 1994: Lahirnya Kitab Manaqib Jawahirul Ma'ani (`10:40–12:16`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `10:42` | *Tahun 1994 Masehi* | G1 DateCard `1994` + `23_kitab_jawahirul_maani_open_pages.jpg` | `23_kitab_jawahirul_maani_open_pages.jpg` | **B** |
| `11:25` | *Baghdad, Ya Badii', Shalawat Jibril* | G14 Close-up print + red circle + `44_c_handwritten_manuscript_ink.jpg` | `44_c_handwritten_manuscript_ink.jpg` | **C** |
| `11:52` | *Jawahirul Hikmah & karya lain* | G3 Compare books + `24_kitab_jawahirul_hikmah_pasuruan.jpg` | `24_kitab_jawahirul_hikmah_pasuruan.jpg` | **B** |

### Chapter 10 — Karomah Masjid Dua Lantai dalam Seratus Sebelas Hari (`12:16–13:55`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `12:25` | *Tahun 1998, Mbah Mangli Magelang* | G1 DateCard `1998` + `25_mbah_mangli_magelang_portrait.jpg` | `25_mbah_mangli_magelang_portrait.jpg` | **B** |
| `13:05` | *Gotong royong santri, 111 hari* | G10 BigNumber `111 HARI` + Stamp `RAMPUNG 111 HARI` + `45_c_santri_building_mosque_bricks.jpg` | `45_c_santri_building_mosque_bricks.jpg` | **C** |
| `13:40` | *Masjid dua lantai Tegalrejo* | G2 Hero print + `26_masjid_two_story_darussalam_tegalrejo.jpg` | `26_masjid_two_story_darussalam_tegalrejo.jpg` | **B** |

### Chapter 11 — Karomah Rezeki Istiqomah dan Jalan Tawakal Tanpa Proposal (`13:55–15:11`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `14:05` | *Tawakal, menolak proposal* | G9 DocCard + `46_c_rice_sacks_pesantren_kitchen.jpg` | `46_c_rice_sacks_pesantren_kitchen.jpg` | **C** |
| `14:42` | *Memuliakan tamu & yatim* | G3 Compare + `27_majelis_manaqib_tegalrejo_crowd.jpg` | `27_majelis_manaqib_tegalrejo_crowd.jpg` | **B** |

### Chapter 12 — Cahaya Ijazah dari Pasuruan ke Penjuru Asia Tenggara (`15:11–16:55`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `15:15` | *Ijazah sanad di Tegalrejo* | G2 Print + `28_ijazah_manaqib_jawahirul_maani.jpg` | `28_ijazah_manaqib_jawahirul_maani.jpg` | **B** |
| `15:38` | *Gus Sultan, Gus Ali, Ponpes Barokatussalikin Depok, KH. Miftahudin Hamdani* | G7 Board + strings + Stamp `SILATURAHMI SANAD` | `29_gus_ali_jauhari_tegalrejo.jpg`, `30_ponpes_barokatussalikin_depok_ziarah.jpg` | **B** |
| `16:15` | *Malaysia, Singapura, Brunei, Timur Tengah* | G6 Map Nusantara–Malay routes + `31_majelis_dzikir_nusantara.jpg` | `31_majelis_dzikir_nusantara.jpg` | **B** |

### Chapter 13 — Para Murid, Penerus Sanad, dan Warisan Pondok Tegalrejo (`16:55–18:25`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `17:10` | *Ribuan santri & musnid alumni* | G4 Drop print + `32_santri_pondok_darussalam_tegalrejo.jpg` | `32_santri_pondok_darussalam_tegalrejo.jpg` | **B** |
| `17:45` | *Estafet dzurriyah Tegalrejo* | G9 DocCard + `47_c_night_pesantren_study_hall.jpg` | `47_c_night_pesantren_study_hall.jpg` | **C** |

### Chapter 14 — Malam 23 Rajab: Kepulangan Sang Kekasih Ilmu (`18:25–20:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `18:30` | *23 Rajab 1424 H / 20 September 2003* | G1 DateCard `20 SEPTEMBER 2003` + `33_makam_kh_ahmad_jauhari_umar.jpg` | `33_makam_kh_ahmad_jauhari_umar.jpg` | **B** |
| `19:08` | *Haul akbar bulan Rajab* | G4 Shrink aside -> `34_haul_akbar_tegalrejo_pasuruan.jpg` | `34_haul_akbar_tegalrejo_pasuruan.jpg` | **B** |
| `19:40` | *Mutiara makna menyala* | G2 Closing hero print + `48_c_glowing_book_lantern_night.jpg` | `48_c_glowing_book_lantern_night.jpg` | **C** |

---

## Bagian B — Daftar Download Web / Foto Koleksi Nyata (34 Foto)
*(Cari di situs pesantren, Wikimedia Commons, Google Images → Usage Rights; minimal `1000 px`, tanpa watermark)*

1. `01_kitab_jawahirul_maani_cover.jpg` — Sampul kitab *Manaqib Jawahirul Ma'ani*
```text
kitab Manaqib Jawahirul Ma'ani KH Ahmad Jauhari Umar sampul
```
2. `02_kh_ahmad_jauhari_umar_portrait.jpg` — Foto potret Syekh KH. Ahmad Jauhari Umar Pasuruan
```text
KH Ahmad Jauhari Umar Pasuruan Tegalrejo foto potret
```
3. `03_masjid_darussalam_tegalrejo.jpg` — Masjid Pondok Pesantren Darussalam Tegalrejo Kejayan Pasuruan
```text
Masjid Pondok Pesantren Darussalam Tegalrejo Kejayan Pasuruan
```
4. `04_proklamasi_1945_archive.jpg` — Foto arsip suasana Agustus 1945 / Proklamasi Indonesia
```text
Proklamasi Kemerdekaan Indonesia 17 Agustus 1945 Wikimedia Commons
```
5. `05_masjid_tegalsari_ponorogo.jpg` — Masjid bersejarah Tegalsari Ponorogo (Kiai Ageng Hasan Besari)
```text
Masjid Tegalsari Ponorogo Kiai Ageng Hasan Besari foto
```
6. `06_makam_sunan_gunung_jati_cirebon.jpg` — Kompleks bersejarah Sunan Gunung Jati Cirebon
```text
Kompleks Makam Sunan Gunung Jati Cirebon Wikimedia Commons
```
7. `07_kitab_taqrib_fathul_qarib.jpg` — Kitab kuning *Matan Taqrib* / *Fathul Qarib*
```text
kitab kuning Matan Taqrib Fathul Qarib halaman arab
```
8. `08_pesantren_lirboyo_kediri.jpg` — Pondok Pesantren Lirboyo Kediri
```text
Pondok Pesantren Lirboyo Kediri masjid bangunan bersejarah
```
9. `09_pesantren_tebuireng_jombang.jpg` — Pondok Pesantren Tebuireng Jombang
```text
Pondok Pesantren Tebuireng Jombang arsip foto
```
10. `10_pesantren_sidogiri_pasuruan.jpg` — Pondok Pesantren Sidogiri Pasuruan
```text
Pondok Pesantren Sidogiri Pasuruan foto
```
11. `11_kh_mukhtar_syafaat_blokagung.jpg` — Foto KH. Mukhtar Syafa'at Blokagung Banyuwangi
```text
KH Mukhtar Syafaat Blokagung Banyuwangi foto
```
12. `12_kh_masum_lasem_portrait.jpg` — Foto KH. Ma'shum Lasem Rembang
```text
KH Maksum Lasem Rembang foto ulama
```
13. `13_kh_maimoen_zubair_sarang.jpg` — Foto KH. Maimoen Zubair Sarang Rembang
```text
KH Maimoen Zubair Sarang Rembang foto
```
14. `14_kh_dalhar_watucongol.jpg` — Foto KH. Dalhar Watucongol Magelang
```text
KH Dalhar Watucongol Magelang foto
```
15. `15_kh_dimyathi_pandeglang_banten.jpg` — Foto Abuya KH. Muhammad Dimyathi Cidahu Pandeglang Banten
```text
Abuya Dimyathi Cidahu Pandeglang Banten foto
```
16. `16_syekh_yasin_alfadani_portrait.jpg` — Foto Syekh Yasin al-Fadani Makkah
```text
Syekh Yasin al-Fadani Makkah foto ulama
```
17. `17_kaliwungu_kendal_mosque.jpg` — Masjid Agung / suasana kota santri Kaliwungu Kendal
```text
Masjid Agung Al Muttaqin Kaliwungu Kendal foto
```
18. `18_kh_yasin_kedunglo_kediri.jpg` — Foto KH. Yasin bin Ma'ruf Kedunglo Kediri / Pesantren Kedunglo
```text
KH Yasin Kedunglo Kediri foto
```
19. `19_kh_abdul_hamid_pasuruan.jpg` — Foto KH. Abdul Hamid (Mbah Hamid) Pasuruan
```text
KH Abdul Hamid Pasuruan Mbah Hamid foto
```
20. `20_ponpes_darussalam_tegalrejo_gate.jpg` — Gerbang / kompleks Pondok Pesantren Darussalam Tegalrejo Pasuruan
```text
Pondok Pesantren Darussalam Tegalrejo Kejayan Pasuruan gerbang
```
21. `21_makam_syaikhona_kholil_bangkalan.jpg` — Masjid & Pesarean Syaikhona Kholil Bangkalan Madura
```text
Masjid Pesarean Syaikhona Kholil Martajasah Bangkalan foto
```
22. `22_makam_syekh_abdul_qadir_jailani_baghdad.jpg` — Kompleks Masjid & Makam Syekh Abdul Qadir al-Jailani di Baghdad
```text
Al-Qadiriyya complex Abdul Qadir Gilani Baghdad Wikimedia Commons
```
23. `23_kitab_jawahirul_maani_open_pages.jpg` — Halaman dalam / teks Arab *Jawahirul Ma'ani*
```text
kitab Jawahirul Ma'ani halaman dalam teks arab
```
24. `24_kitab_jawahirul_hikmah_pasuruan.jpg` — Kitab *Jawahirul Hikmah* / karya lain KH. Ahmad Jauhari Umar
```text
kitab Jawahirul Hikmah KH Ahmad Jauhari Umar
```
25. `25_mbah_mangli_magelang_portrait.jpg` — Foto KH. Hasan Asy'ari (Mbah Mangli) Magelang
```text
KH Hasan Asyari Mbah Mangli Magelang foto
```
26. `26_masjid_two_story_darussalam_tegalrejo.jpg` — Bangunan masjid dua lantai Ponpes Darussalam Tegalrejo Pasuruan
```text
Masjid Darussalam Tegalrejo Pasuruan dua lantai
```
27. `27_majelis_manaqib_tegalrejo_crowd.jpg` — Suasana jamaah majelis manaqib *Jawahirul Ma'ani*
```text
majelis manaqib Jawahirul Ma'ani Tegalrejo Pasuruan jamaah
```
28. `28_ijazah_manaqib_jawahirul_maani.jpg` — Halaman sanad / ijazah kitab *Jawahirul Ma'ani*
```text
ijazah sanad kitab Manaqib Jawahirul Ma'ani
```
29. `29_gus_ali_jauhari_tegalrejo.jpg` — Foto KH. Ali Jauhari (Gus Ali) / Gus Sultan pengasuh Darussalam Tegalrejo
```text
KH Ali Jauhari Gus Ali Darussalam Tegalrejo Pasuruan
```
30. `30_ponpes_barokatussalikin_depok_ziarah.jpg` — Foto KH. Miftahudin Hamdani / Rombongan Ponpes Barokatussalikin Depok ziarah ke Darussalam Tegalrejo *(gunakan foto asli milik Anda bila ada)*
```text
Pondok Pesantren Barokatussalikin Depok KH Miftahudin Hamdani
```
31. `31_majelis_dzikir_nusantara.jpg` — Suasana majelis zikir / manaqib di Nusantara atau Alam Melayu
```text
majelis zikir manaqib Syekh Abdul Qadir Jailani pesantren Jawa
```
32. `32_santri_pondok_darussalam_tegalrejo.jpg` — Santri Pondok Pesantren Darussalam Tegalrejo Pasuruan
```text
santri Pondok Pesantren Darussalam Tegalrejo Pasuruan
```
33. `33_makam_kh_ahmad_jauhari_umar.jpg` — Makam KH. Ahmad Jauhari Umar di Tegalrejo Pasuruan
```text
Makam KH Ahmad Jauhari Umar Tegalrejo Kejayan Pasuruan
```
34. `34_haul_akbar_tegalrejo_pasuruan.jpg` — Suasana Haul Akbar KH. Ahmad Jauhari Umar di Pasuruan
```text
Haul KH Ahmad Jauhari Umar Tegalrejo Pasuruan jamaah
```

---

## Bagian C — Daftar Generate dengan AI (14 Gambar Suasana / Objek, Tanpa Wajah Tokoh Nyata)
*(Copy-paste prompt berikut ke AI image generator; rasio `3:2`)*

35. `35_c_pare_wooden_house_1945.jpg`
```text
Authentic 1940s black-and-white archival photograph of a humble traditional Javanese wooden plank house in rural Pare East Java before dawn, misty palm trees and bamboo fence, dim warm lantern inside window, no people, grainy film stock, soft focus, slight scratches, no text, no watermark, 3:2 aspect ratio
```
36. `36_c_child_quran_oil_lamp.jpg`
```text
Authentic 1950s black-and-white archival documentary photograph inside a modest wooden room in rural Java before dawn, an open Arabic Quran resting on a low wooden bookstand lit by a small brass oil lamp, quiet shadows, no faces shown, grainy film, documentary realism, no text, no watermark, 3:2 aspect ratio
```
37. `37_c_pare_ricefield_dawn.jpg`
```text
Authentic 1950s archival photograph of quiet misty rice fields in East Java at sunrise, narrow dirt footpath beside irrigation canal, distant village bamboo roofs, soft muted contrast, vintage film grain, no modern poles, no text, no watermark, 3:2 aspect ratio
```
38. `38_c_pesantren_bamboo_dorm_night.jpg`
```text
Authentic 1960s archival photograph inside a simple traditional Javanese pesantren bamboo-walled dormitory room at night, rolled woven mat on wooden floor, neatly stacked yellow-paged kitab kuning books beside small kerosene lamp, no people, grainy documentary film, no text, no watermark, 3:2 aspect ratio
```
39. `39_c_night_contemplation_books.jpg`
```text
Authentic 1970s faded documentary photograph of a scholar's low wooden table at midnight, open classical Islamic commentary books beside a quiet brass teapot and notebook, deep moody window shadows, no people, subtle 35mm film grain, no text, no watermark, 3:2 aspect ratio
```
40. `40_c_dream_prayer_mat_night.jpg`
```text
Atmospheric 1970s archival documentary photograph of a quiet prayer corner inside a traditional Javanese wooden house at late night, a folded woven prayer mat and wooden tasbih beads bathed in soft moonlight through carved wooden window, serene stillness, no people, grainy film, no text, no watermark, 3:2 aspect ratio
```
41. `41_c_humble_kitchen_pot_wood.jpg`
```text
Authentic 1970s archival documentary photograph of a simple rural East Javanese pesantren kitchen, traditional clay cooking stove over wood embers, large rice pot and woven bamboo rice basket on wooden table, warm smoke haze, no people, grainy film realism, no text, no watermark, 3:2 aspect ratio
```
42. `42_c_old_wooden_surau_kejayan.jpg`
```text
Authentic 1970s archival faded color photograph of a small humble timber surau prayer house in rural Pasuruan East Java, weathered wooden pillars, clay tile roof, quiet courtyard shaded by trees, no people, 35mm vintage film grain, no text, no watermark, 3:2 aspect ratio
```
43. `43_c_pilgrim_lantern_night_grave.jpg`
```text
Atmospheric late-evening documentary photograph of an ancient shaded Javanese cemetery gateway with weathered stone steps and warm hanging lantern light under old banyan tree roots, serene solemn mood, no faces, subtle vintage film grain, no text, no watermark, 3:2 aspect ratio
```
44. `44_c_handwritten_manuscript_ink.jpg`
```text
Authentic 1990s archival close-up photograph of aged hands holding a black pen beside classical green-and-yellow bound Arabic manaqib folios and brass ink bottle on a wooden desk, warm tungsten lamp glow, no face visible, documentary realism, no text, no watermark, 3:2 aspect ratio
```
45. `45_c_santri_building_mosque_bricks.jpg`
```text
Authentic 1990s faded 35mm documentary photograph of a mosque construction site in rural East Java, stacked red clay bricks, wooden scaffolding, concrete pillars rising toward blue morning sky, calm teamwork atmosphere seen from afar with no identifiable faces, film grain, no text, no watermark, 3:2 aspect ratio
```
46. `46_c_rice_sacks_pesantren_kitchen.jpg`
```text
Authentic 1990s documentary photograph inside a modest pesantren storage room, neat stacks of burlap rice sacks and large cooking cauldrons along brick wall illuminated by warm doorway daylight, no people, natural 35mm film grain, no text, no watermark, 3:2 aspect ratio
```
47. `47_c_night_pesantren_study_hall.jpg`
```text
Authentic 1990s twilight documentary photograph of a peaceful Javanese pesantren study hall courtyard, warm lamps glowing inside open wooden pendopo where low wooden bookstands sit in neat rows, evening mist, no identifiable faces, grainy 35mm film, no text, no watermark, 3:2 aspect ratio
```
48. `48_c_glowing_book_lantern_night.jpg`
```text
Atmospheric documentary still-life photograph of a yellow-and-green bound Arabic manaqib book resting open on a carved wooden rehal stand beside a warm glowing brass lantern in a quiet prayer hall at night, soft golden light, shallow depth of field, film grain, no text, no watermark, 3:2 aspect ratio
```

---

## Bagian D — Voiceover (Rekaman Suara Utama)
- Rekam suara narator membacakan tepat teks di [script_spoken.txt](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/kh-ahmad-jauhari-umar/script_spoken.txt) (`2,880` kata terucap; judul `## Chapter ...` tidak dibaca).
- Rekaman bersih **tanpa musik latar** (BGM & SFX akan dicampur dengan *studio warm-bass mastering*), format `.mp3`, `.wav`, atau `.m4a`.
