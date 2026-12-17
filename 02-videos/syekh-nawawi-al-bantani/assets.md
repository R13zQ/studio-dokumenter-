# Shot & Asset List — `syekh-nawawi-al-bantani` (20 Menit / 14 Chapter)

---

## Ringkasan Materi yang Perlu Anda Siapkan
- **Total File Gambar**: **48 gambar** (`34` foto arsip/sejarah dari web bertanda **B** + `14` gambar suasana AI bertanda **C / `_c_`**)
- **Aturan Penamaan ZIP**: Masukkan seluruh gambar yang sudah diunduh/dibuat (nama file **sama persis** dengan daftar di bawah, boleh `.jpg`/`.png`) bersama **1 file rekaman suara (*voiceover*)** ke dalam **1 file `.zip`** lalu kirimkan ke chat ini.
- **Standar Foto Web (B)**: Resolusi minimal **1000 px** (peringatan jika < 800 px), bebas watermark.

---

## Bagian A — Saya Buat Sendiri (Anda Tidak Perlu Melakukan Apa-Apa)
1. **4 Peta Historis (`1880` / `fetch_basemap.sh` + `make_map.py`)**:
   - `map_java.json` — Tanara, Serang, Purwakarta, Karawang, Jawa Tengah/Timur, Krakatau, Cilegon (`CountryFocus` glow + rute perjalanan)
   - `map_hijaz.json` — Samudra Hindia, Jeddah, Mekkah, Syi'ib Ali, Madinah, Jannatul Ma'la
   - `map_cairo_sea.json` — Makkah, Laut Merah, Terusan Suez (`1869`), Kairo, Bulaq, Universitas Al-Azhar
   - `map_nusantara_malay.json` — Jaringan penyebaran kitab: Jawa, Sumatra, Kalimantan, Malaysia, Patani (Thailand Selatan), Brunei
2. **Kartu Tanggal & Angka Besar**:
   - Kartu tanggal: `1885`, `1230 H / 1813–1815`, `1828`, `1831–1833`, `1855`, `1850`, `1870`, `5 Rabiul Akhir 1305 H / 1887`, `1888`, `27 Agustus 1883`, `9 Juli 1888`, `25 Syawal 1314 H / 1897`
   - Kartu angka bergerak: `500 m`, `> 200 murid`, `5 tahun`, `15 tahun`, `11 hari`, `30 juz`, `99–115+ kitab`, `84 tahun`
3. **Elemen Meja Arsip & Efek Per-Frame Utuh**:
   - Tekstur meja arsip baru (`make_textures.py` seed baru), label mesin ketik (*redaction tape*), coretan pena merah, benang merah antar-pin, stempel vonis (`DILARANG BERKHUTBAH`, `SAYYID ULAMA AL-HIJAZ`, `CETAK MASSAL KAIRO`, `GEGER CILEGON 1888`, `BATAL DIBONGKAR`), ikon kapal/kolonial bergaya tinta.
   - **Efek wajib utuh**: `WorldCam` motion blur, `CountryFocus` `feGaussianBlur`, dan `FilmLayer` grain acak tiap frame.
4. **Audio, BGM & Running Text**:
   - *Studio mastering* vokal + SFX (`master_audio.py`) + **stereo Scott Buckley – *Legacy*** (*ducking* halus + kredit CC-BY 4.0) + **running text bold kuning** (`RunningText.tsx`) tersinkronisasi per kata dengan Whisper.

---

## Peta Beat & Daftar Aset (B = Unduh Web, C = Generate AI)

### Chapter 01 — Misteri di Gang Sempit Mekkah (`00:00–00:56`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `00:00` | *Tahun 1885, Syi'ib Ali* | G1 DateCard `1885` + `02_mekka_snouck_1885_street.jpg` | `02_mekka_snouck_1885_street.jpg` | **B** |
| `00:10` | *Tikar, jubah usang* | G4 Shrink aside -> `35_c_worn_robe_straw_mat.jpg` | `35_c_worn_robe_straw_mat.jpg` | **C** |
| `00:18` | *Christiaan Snouck Hurgronje* | G2 Hero print + red tape `HAJI ABDUL GHOFAR` | `01_snouck_hurgronje_portrait.jpg` | **B** |
| `00:34` | *Masjidil Haram, Kairo* | G5 Map Hijaz–Kairo + `03_masjidil_haram_1885_snouck.jpg` | `03_masjidil_haram_1885_snouck.jpg` | **B** |

### Chapter 02 — Darah Ulama di Tanah Terjajah (`00:56–02:09`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `01:00` | *Kampung Tanara, 1230 H* | G5 Map Jawa glow Banten + `1813–1815` DateCard + `04_masjid_tanara_banten.jpg` | `04_masjid_tanara_banten.jpg` | **B** |
| `01:28` | *Kesultanan Banten hancur* | G15 Strikethrough `KESULTANAN BANTEN` + `05_keraton_surosowan_banten_ruins.jpg` | `05_keraton_surosowan_banten_ruins.jpg` | **B** |
| `01:46` | *Pelita minyak redup* | G9 Document quote + `36_c_dim_oil_lamp_tanara.jpg` | `36_c_dim_oil_lamp_tanara.jpg` | **C** |
| `01:58` | *Rumah kayu sederhana* | G2 Print + red underline + `06_surau_banten_old_mosque.jpg` | `06_surau_banten_old_mosque.jpg` | **B** |

### Chapter 03 — Langkah Kaki Penuh Peluh di Tanah Jawa (`02:09–03:31`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `02:14` | *Kaki telanjang jalan berdebu* | G4 Drop print + `37_c_dusty_road_sarung_satchel.jpg` | `37_c_dusty_road_sarung_satchel.jpg` | **C** |
| `02:35` | *Purwakarta dan Karawang* | G13 Route line Tanara→Purwakarta→Jawa Timur + `07_west_java_rural_road_1890.jpg` | `07_west_java_rural_road_1890.jpg` | **B** |
| `02:58` | *Pesantren tua, catatan rapat* | G7 Evidence board on desk + `08_pesantren_santri_java_archival.jpg` | `08_pesantren_santri_java_archival.jpg` | **B** |

### Chapter 04 — Ombak Samudra dan Lapar di Negeri Asing (`03:31–05:05`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `03:33` | *Tahun 1828, kapal layar* | G1 DateCard `1828` (`15 TAHUN`) + `38_c_stormy_wooden_sailing_ship.jpg` | `38_c_stormy_wooden_sailing_ship.jpg` | **C** |
| `03:48` | *Batavia menuju Jeddah* | G6 Map Indian Ocean + ship icon + `09_batavia_harbor_19th_century.jpg` | `09_batavia_harbor_19th_century.jpg` | **B** |
| `04:04` | *Jeddah berpasir panas* | G3 Compare ports + `10_jeddah_port_1880s_snouck.jpg` | `10_jeddah_port_1880s_snouck.jpg` | **B** |
| `04:20` | *Kurma kering, air zamzam* | G14 Close-up print + red circle + `39_c_dates_zamzam_handcopy.jpg` | `39_c_dates_zamzam_handcopy.jpg` | **C** |
| `04:38` | *Masjid Nabawi, guru Hijaz* | G8 Map board Makkah–Madinah + strings + `11_masjid_nabawi_1900_archive.jpg` | `11_masjid_nabawi_1900_archive.jpg` | **B** |

### Chapter 05 — Pulang untuk Melawan, Lalu Dikepung Mata-Mata (`05:05–06:39`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `05:10` | *1831–1833, Perang Diponegoro* | G1 DateCard `1831–1833` + `12_diponegoro_java_war_lithograph.jpg` | `12_diponegoro_java_war_lithograph.jpg` | **B** |
| `05:45` | *Diintai mata-mata bayaran* | G4 Shrink aside -> `13_dutch_colonial_soldiers_java_19c.jpg` | `13_dutch_colonial_soldiers_java_19c.jpg` | **B** |
| `06:00` | *Dilarang berkhutbah bebas* | G12 Stamp `DILARANG BERKHUTBAH` + `40_c_shadowed_mosque_ban_order.jpg` | `40_c_shadowed_mosque_ban_order.jpg` | **C** |
| `06:16` | *Kekuasaan kolonial Banten* | G2 Print + red strike + `14_banten_colonial_resident_office.jpg` | `14_banten_colonial_resident_office.jpg` | **B** |

### Chapter 06 — Pengorbanan Keluarga dan Rumah Sederhana di Syi'ib Ali (`06:39–07:49`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `06:42` | *Hijrah permanen 1855* | G1 DateCard `1855` + Route Map Banten→Makkah | (Map A) | **A** |
| `07:02` | *Rumah bersahaja Syi'ib Ali* | G2 Hero print + `41_c_humble_table_bread_ink.jpg` | `41_c_humble_table_bread_ink.jpg` | **C** |
| `07:22` | *Pelajar Jawi, Nusantara* | G7 Board + `15_mecca_pilgrims_jawi_snouck_1885.jpg` | `15_mecca_pilgrims_jawi_snouck_1885.jpg` | **B** |

### Chapter 07 — Pengakuan Tertinggi: Imam Masjidil Haram (`07:49–09:13`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `08:02` | *Tidur amat sedikit* | G9 Document quote + `42_c_nightsleepless_quill_clock.jpg` | `42_c_nightsleepless_quill_clock.jpg` | **C** |
| `08:22` | *Menjadi Imam Masjidil Haram* | G12 Stamp `SAYYID ULAMA AL-HIJAZ` + `16_mecca_kaaba_prayer_1889.jpg` | `16_mecca_kaaba_prayer_1889.jpg` | **B** |
| `08:50` | *Kampung Tanara ke Mekkah* | G3 Compare + `17_syekh_nawawi_tanara_monument.jpg` | `17_syekh_nawawi_tanara_monument.jpg` | **B** |

### Chapter 08 — Karamah Cahaya di Kegelapan Gurun (`09:13–10:46`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `09:22` | *Syuqduf, tandu unta* | G4 Drop print + `43_c_camel_palanquin_dark_desert.jpg` | `43_c_camel_palanquin_dark_desert.jpg` | **C** |
| `09:40` | *Maraqi al-Ubudiyah* | G3 Compare manuscript + `18_maraqi_al_ubudiyah_kitab.jpg` | `18_maraqi_al_ubudiyah_kitab.jpg` | **B** |
| `09:56` | *Jari memancarkan cahaya* | G14 Close-up glow + `44_c_glowing_finger_miracle_lamp.jpg` | `44_c_glowing_finger_miracle_lamp.jpg` | **C** |

### Chapter 09 — Sebab dan Keajaiban Kitab-Kitab Syarahnya (`10:46–12:45`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `11:00` | *Nur al-Zhalam, sebelas hari* | G10 BigNumber `11 HARI` + `19_nur_al_zhalam_kitab_page.jpg` | `19_nur_al_zhalam_kitab_page.jpg` | **B** |
| `11:24` | *Nashaihul Ibad, mukadimah* | G9 Document underlines + `21_nashaihul_ibad_kitab.jpg` | `21_nashaihul_ibad_kitab.jpg` | **B** |
| `11:44` | *Kasyifatus Saja* | G11 Timeline strip of books (`99–115+ KITAB`) + `20_kasyifatus_saja_kitab_kuning.jpg` | `20_kasyifatus_saja_kitab_kuning.jpg` | **B** |
| `12:20` | *Tangan bergetar menulis tafsir* | G2 Print + `45_c_trembling_hand_quran_ink.jpg` | `45_c_trembling_hand_quran_ink.jpg` | **C** |

### Chapter 10 — Gemuruh di Al-Azhar Kairo dan Lahirnya Marah Labid (`12:45–14:11`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `12:50` | *Tafsir Marah Labid, 30 juz* | G10 BigNumber `30 JUZ` + DateCard `1305 H / 1887` + `22_tafsir_marah_labid_volumes.jpg` | `22_tafsir_marah_labid_volumes.jpg` | **B** |
| `13:18` | *Universitas Al-Azhar, 1870* | G5 Map Cairo glow + DateCard `1870` + `23_al_azhar_mosque_cairo_1880s.jpg` | `23_al_azhar_mosque_cairo_1880s.jpg` | **B** |
| `13:52` | *Mesin cetak Bulaq Kairo, 1888* | G12 Stamp `CETAK MASSAL 1888` + `24_bulaq_printing_press_cairo.jpg` | `24_bulaq_printing_press_cairo.jpg` | **B** |
| `14:06` | *Terusan Suez, peti kitab* | G4 Drop print + `46_c_steamship_books_crates.jpg` | `46_c_steamship_books_crates.jpg` | **C** |

### Chapter 11 — Mata-Mata Belanda yang Dibuat Terpukau (`14:11–15:42`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `14:24` | *Terusan Suez kapal uap* | G13 Route Suez→Jeddah→Batavia + `25_suez_canal_steamship_1880s.jpg` | `25_suez_canal_steamship_1880s.jpg` | **B** |
| `14:46` | *Mekka in the Latter Part* | G9 Document quote + `26_mekka_snouck_book_cover.jpg` | `26_mekka_snouck_book_cover.jpg` | **B** |
| `15:16` | *Martin van Bruinessen* | G3 Compare + `27_martin_van_bruinessen_book.jpg` | `27_martin_van_bruinessen_book.jpg` | **B** |

### Chapter 12 — Bara Krakatau dan Darah Geger Cilegon 1888 (`15:42–16:56`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `15:48` | *27 Agustus 1883, Krakatau* | G1 DateCard `27 AGUSTUS 1883` + Map Sunda burst + `28_krakatau_eruption_1883_archive.jpg` | `28_krakatau_eruption_1883_archive.jpg` | **B** |
| `16:18` | *9 Juli 1888, Geger Cilegon* | G12 Stamp `GEGER CILEGON` + `29_banten_peasant_revolt_1888_ki_wasyid.jpg` | `29_banten_peasant_revolt_1888_ki_wasyid.jpg` | **B** |
| `16:36` | *Prof. Sartono Kartodirdjo* | G7 Board links + `30_sartono_kartodirdjo_photo.jpg` | `30_sartono_kartodirdjo_photo.jpg` | **B** |

### Chapter 13 — Pabrik Pendiri Bangsa dan Obor Alam Melayu (`16:56–18:04`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `17:08` | *KH. Hasyim Asy'ari, Kholil, Dahlan* | G8 Map Nusantara–Malay board + strings | `31_kh_hasyim_asyari_portrait.jpg`, `32_kh_kholil_bangkalani_archive.jpg`, `33_kh_ahmad_dahlan_portrait.jpg` | **B** |

### Chapter 14 — Jasad Utuh di Jannatul Ma'la: Keagungan Penutup (`18:04–20:00`)
| Est. `mm:ss` | Pemicu Kata | Visual & Grammar | Nama File | Sumber |
|---|---|---|---|---|
| `18:16` | *25 Syawal 1314 H / 1897* | G1 DateCard `25 SYAWAL 1314 H` + `34_jannatul_mala_cemetery_mecca_archive.jpg` | `34_jannatul_mala_cemetery_mecca_archive.jpg` | **B** |
| `19:00` | *Batal dibongkar, jasad utuh* | G12 Stamp `BATAL DIBONGKAR` + `47_c_mala_earth_tomb_lantern.jpg` | `47_c_mala_earth_tomb_lantern.jpg` | **C** |
| `19:42` | *Ribuan pesantren Nusantara* | G2 Closing hero print + `48_c_pesantren_night_oil_lanterns.jpg` | `48_c_pesantren_night_oil_lanterns.jpg` | **C** |

---

## Bagian B — Daftar Download dari Web (34 Foto Nyata / Arsip Sejarah)
*(Cari di Wikimedia Commons / Leiden Digital Collections / Nationaal Archief / Google Images → Tools → Usage Rights; minimal 1000 px, tanpa watermark)*

1. `01_snouck_hurgronje_portrait.jpg` — Potret orientalis Christiaan Snouck Hurgronje
```
Christiaan Snouck Hurgronje portrait photograph Wikimedia Commons
```
2. `02_mekka_snouck_1885_street.jpg` — Jalanan Mekkah / perkampungan lama 1885 hasil foto Snouck Hurgronje (KITLV)
```
Mecca street 1885 Snouck Hurgronje Leiden KITLV photograph
```
3. `03_masjidil_haram_1885_snouck.jpg` — Foto arsip Masjidil Haram tahun 1885 oleh Snouck Hurgronje / Abd al-Ghaffar
```
Masjid al-Haram Mecca 1885 Abd al-Ghaffar Snouck Hurgronje Wikimedia Commons
```
4. `04_masjid_tanara_banten.jpg` — Masjid Jami bersejarah / kompleks Tanara Serang Banten
```
Masjid Agung Tanara Syekh Nawawi Serang Banten
```
5. `05_keraton_surosowan_banten_ruins.jpg` — Reruntuhan Keraton Surosowan Banten abad ke-19 (KITLV)
```
Keraton Surosowan Banten ruins KITLV Wikimedia Commons photograph
```
6. `06_surau_banten_old_mosque.jpg` — Foto arsip masjid kayu kuno di Banten/Jawa Barat abad ke-19
```
Masjid Agung Banten colonial archive photograph Wikimedia Commons
```
7. `07_west_java_rural_road_1890.jpg` — Foto jalan desa Jawa Barat era abad ke-19 (KITLV)
```
West Java village road 1890 KITLV Leiden Digital Collections
```
8. `08_pesantren_santri_java_archival.jpg` — Foto arsip santri pesantren tradisional Jawa masa lalu
```
santri pesantren Jawa tempo dulu foto arsip KITLV
```
9. `09_batavia_harbor_19th_century.jpg` — Foto pelabuhan Batavia kapal layar abad ke-19
```
Batavia harbor 19th century sailing ships KITLV Wikimedia Commons
```
10. `10_jeddah_port_1880s_snouck.jpg` — Foto pelabuhan Jeddah abad ke-19 (koleksi Snouck / Arsip)
```
Jeddah harbor 1880s historical photograph Wikimedia Commons
```
11. `11_masjid_nabawi_1900_archive.jpg` — Foto arsip Masjid Nabawi Madinah akhir abad ke-19
```
Al-Masjid an-Nabawi 1900 historical photograph Wikimedia Commons
```
12. `12_diponegoro_java_war_lithograph.jpg` — Arsip sejarah Perang Diponegoro / Jawa (Rijksmuseum / Wikimedia Commons)
```
Java War Diponegoro Rijksmuseum Wikimedia Commons
```
13. `13_dutch_colonial_soldiers_java_19c.jpg` — Foto pasukan kolonial Belanda KNIL di Jawa abad ke-19
```
KNIL Dutch colonial soldiers Java 19th century KITLV Wikimedia Commons
```
14. `14_banten_colonial_resident_office.jpg` — Gedung residen kolonial Belanda di Serang Banten (arsip)
```
Residentiehuis Serang Bantam KITLV Wikimedia Commons photograph
```
15. `15_mecca_pilgrims_jawi_snouck_1885.jpg` — Foto jamaah / pelajar Nusantara (Jawi) di Mekkah oleh Snouck Hurgronje 1885
```
Javanese pilgrims Mecca 1885 Snouck Hurgronje KITLV photograph
```
16. `16_mecca_kaaba_prayer_1889.jpg` — Foto shalat berjamaah di sekitar Ka'bah akhir abad ke-19
```
Kaaba prayer congregation 1889 Mecca historical photograph Wikimedia Commons
```
17. `17_syekh_nawawi_tanara_monument.jpg` — Kompleks / pesantren peninggalan Syekh Nawawi al-Bantani di Tanara
```
Pesantren An-Nawawi Tanara Serang Banten
```
18. `18_maraqi_al_ubudiyah_kitab.jpg` — Kitab Maraqi al-Ubudiyah karya Syekh Nawawi al-Bantani
```
kitab Maraqi al-Ubudiyah Syekh Nawawi al-Bantani
```
19. `19_nur_al_zhalam_kitab_page.jpg` — Halaman kitab Nur al-Zhalam karya Syekh Nawawi al-Bantani
```
kitab Nur al-Zhalam Syekh Nawawi al-Bantani
```
20. `20_kasyifatus_saja_kitab_kuning.jpg` — Kitab Kasyifatus Saja cetakan kitab kuning
```
kitab Kasyifatus Saja Syekh Nawawi al-Bantani kitab kuning
```
21. `21_nashaihul_ibad_kitab.jpg` — Kitab Nashaihul Ibad karya Syekh Nawawi al-Bantani
```
kitab Nashaihul Ibad Syekh Nawawi al-Bantani
```
22. `22_tafsir_marah_labid_volumes.jpg` — Kitab dua jilid Tafsir Marah Labid / Tafsir al-Munir
```
Tafsir Marah Labid Al-Munir Syekh Nawawi al-Bantani kitab
```
23. `23_al_azhar_mosque_cairo_1880s.jpg` — Foto arsip Masjid dan Universitas Al-Azhar Kairo abad ke-19
```
Al-Azhar Mosque Cairo 1880s historical photograph Wikimedia Commons
```
24. `24_bulaq_printing_press_cairo.jpg` — Mesin cetak klasik Bulaq Kairo / manuskrip cetakan Bulaq abad ke-19
```
Bulaq Press Cairo 19th century historical Arabic print Wikimedia Commons
```
25. `25_suez_canal_steamship_1880s.jpg` — Foto kapal uap melintasi Terusan Suez tahun 1880-an
```
Suez Canal steamship 1880s historical photograph Wikimedia Commons
```
26. `26_mekka_snouck_book_cover.jpg` — Halaman/jilid buku *Mekka in the Latter Part of the 19th Century* Snouck Hurgronje
```
Mekka in the Latter Part of the 19th Century Snouck Hurgronje book
```
27. `27_martin_van_bruinessen_book.jpg` — Buku *Kitab Kuning, Pesantren dan Tarekat* karya Martin van Bruinessen
```
Kitab Kuning Pesantren dan Tarekat Martin van Bruinessen buku
```
28. `28_krakatau_eruption_1883_archive.jpg` — Foto arsip bencana letusan Gunung Krakatau 1883
```
Krakatoa eruption 1883 historical photograph Wikimedia Commons
```
29. `29_banten_peasant_revolt_1888_ki_wasyid.jpg` — Monumen Geger Cilegon 1888 / dokumentasi sejarah Ki Wasyid Banten
```
Monumen Geger Cilegon 1888 Ki Wasyid Banten
```
30. `30_sartono_kartodirdjo_photo.jpg` — Potret sejarawan Prof. Sartono Kartodirdjo
```
Prof Sartono Kartodirdjo sejarawan foto potret
```
31. `31_kh_hasyim_asyari_portrait.jpg` — Foto sejarah KH. Hasyim Asy'ari pendiri Nahdlatul Ulama
```
Hasyim Asy'ari historical portrait Wikimedia Commons
```
32. `32_kh_kholil_bangkalani_archive.jpg` — Masjid / arsip sejarah Syaikhona Kholil Bangkalan Madura
```
Syaikhona Kholil Bangkalan Masjid Martajasah arsip foto
```
33. `33_kh_ahmad_dahlan_portrait.jpg` — Foto sejarah KH. Ahmad Dahlan pendiri Muhammadiyah
```
Ahmad Dahlan historical portrait Wikimedia Commons
```
34. `34_jannatul_mala_cemetery_mecca_archive.jpg` — Foto arsip pemakaman bersejarah Jannatul Ma'la Mekkah abad ke-19 / awal abad ke-20
```
Jannatul al-Mu'alla cemetery Mecca old photograph Wikimedia Commons
```

---

## Bagian C — Daftar Generate dengan AI (14 Gambar Suasana / Benda, Tanpa Wajah Tokoh Nyata)
*(Copy-paste prompt berikut ke generator gambar AI; aspek rasio `3:2`, gaya foto dokumenter arsip abad ke-19)*

35. `35_c_worn_robe_straw_mat.jpg`
```
Authentic 1880s archival photograph of an austere stone courtyard corner in old Mecca, a simple woven straw mat on dusty ground, a folded worn dark scholar cloak and small wooden ink box resting beside stone wall, no people, warm sunlit dust, grainy film stock, soft focus, slight scratches, documentary realism, no text, no watermark, 3:2 aspect ratio
```
36. `36_c_dim_oil_lamp_tanara.jpg`
```
Authentic 19th-century archival documentary photograph inside a humble wooden house in Banten Java at night, a dim flickering brass oil lamp on low wooden floor illuminating an open hand-copied Arabic manuscript and reed pen, dark teak wood background, no people, grainy film, natural warm shadows, no text, no watermark, 3:2 aspect ratio
```
37. `37_c_dusty_road_sarung_satchel.jpg`
```
Authentic 1880s colonial-era black-and-white photograph of a quiet dusty dirt road through rural West Java at dawn, distant wooden bamboo surau mosque in morning mist, simple woven cloth bundle resting by wooden post, no people, soft grain, archival realism, muted contrast, no text, no watermark, 3:2 aspect ratio
```
38. `38_c_stormy_wooden_sailing_ship.jpg`
```
Authentic 19th-century archival maritime photograph of a traditional wooden two-masted sailing ship battling dark towering Indian Ocean storm waves under heavy clouds, dramatic sea spray, grainy wet-plate collodion photo style, no modern ships, no text, no watermark, 3:2 aspect ratio
```
39. `39_c_dates_zamzam_handcopy.jpg`
```
Authentic 1880s archival still-life photograph on a rough stone bench in a shaded Mecca courtyard, dried dates in a small clay bowl beside a hammered tin cup of water, handwritten cream parchment folio and bamboo reed pen, no people, soft natural window light, film grain, slight scratches, no text, no watermark, 3:2 aspect ratio
```
40. `40_c_shadowed_mosque_ban_order.jpg`
```
Authentic 1880s archival black-and-white photograph of an empty wooden colonial-era Javanese mosque hall with heavy closed timber doors, a rolled official paper scroll sealed in dark wax lying on stone threshold, deep shadows, no people, grainy documentary film, no readable text, no watermark, 3:2 aspect ratio
```
41. `41_c_humble_table_bread_ink.jpg`
```
Authentic 1880s archival photograph inside a tiny austere scholar room in Mecca, bare whitewashed stone walls, low woven mat, simple wooden bookrest holding antique leather-bound Arabic folios and terracotta water pitcher, no luxury furniture, no people, grainy documentary realism, no text, no watermark, 3:2 aspect ratio
```
42. `42_c_nightsleepless_quill_clock.jpg`
```
Authentic late 19th-century archival photograph of a scholar's low wooden writing desk late before dawn, burned-down melted tallow candle beside brass inkpot, wooden reed pen and tall stack of handwritten cream Arabic folios, moody chiaroscuro shadows, no people, film grain, no text, no watermark, 3:2 aspect ratio
```
43. `43_c_camel_palanquin_dark_desert.jpg`
```
Authentic 1880s archival night-style documentary photograph of a traditional wooden camel litter palanquin silhouetted crossing vast Arabian desert sand dunes under faint starlight, lone quiet caravan trail, grainy film stock, dark muted contrast, no faces visible, no text, no watermark, 3:2 aspect ratio
```
44. `44_c_glowing_finger_miracle_lamp.jpg`
```
Atmospheric 19th-century archival documentary illustration-style photograph inside a dark wooden camel palanquin at night, an extinguished small oil lamp sitting dark to the side, unidentifiable scholar hand silhouette holding bamboo reed pen over cream manuscript page bathed in soft warm golden radiance glowing from fingertip, grainy vintage film, no faces, no text, no watermark, 3:2 aspect ratio
```
45. `45_c_trembling_hand_quran_ink.jpg`
```
Authentic 1880s archival top-down close-up photograph of aged weathered scholar hands resting reverently beside brass inkwell, reed pen, and heavy leather-bound classical tafsir volumes above blank cream parchment paper, soft side light, no face shown, grainy film stock, no text, no watermark, 3:2 aspect ratio
```
46. `46_c_steamship_books_crates.jpg`
```
Authentic 1880s archival port photograph of a stone pier stacked with twine-bound wooden crates of printed books beside an old iron-hulled steamship moored in harbor haze, rope bollards, sepia-toned documentary plate, grainy film, no modern vehicles, no text, no watermark, 3:2 aspect ratio
```
47. `47_c_mala_earth_tomb_lantern.jpg`
```
Authentic late 19th-century archival photograph of quiet stone-marked earthen graves in an old desert cemetery in Mecca at twilight, soft dusk light against weathered stone enclosure wall, solemn stillness, no people, grainy wet-plate film, no text, no watermark, 3:2 aspect ratio
```
48. `48_c_pesantren_night_oil_lanterns.jpg`
```
Authentic early 1900s archival twilight photograph of a traditional Javanese wooden pesantren study hall glowing warmly from hanging glass oil lanterns through carved timber lattices, silhouettes of low wooden bookstands visible inside, quiet evening mist, no faces, grainy film stock, no text, no watermark, 3:2 aspect ratio
```

---

## Bagian D — Voiceover (Rekaman Suara Utama)
- Rekam suara narator membacakan tepat teks di [script_spoken.txt](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/syekh-nawawi-al-bantani/script_spoken.txt) (`2,874` kata terucap ≈ 20 menit; judul `## Chapter ...` tidak perlu dibaca).
- Pastikan rekaman **jernih tanpa musik latar** (BGM *Scott Buckley – Legacy* dan SFX akan saya campur dengan standar stereo `master_audio.py`).
- Simpan dalam format `.mp3`, `.wav`, atau `.m4a`.
