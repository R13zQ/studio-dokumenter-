# Shot & Asset List — `kh-abdurrahman-wahid-gusdur` (20 Menit, Biografi KH. Abdurrahman Wahid / Gus Dur)

---

## Ringkasan Materi & Standar Produksi (`GEMINI.md`)
- **Total File Gambar**: **40 gambar** (`26` foto nyata/arsip sejarah dari web bertanda **B** + `14` gambar suasana sinematik AI bertanda **C / `_c_`** tanpa wajah tokoh nyata, rasio `3:2` mengikuti `[ARAHAN VISUAL]` tiap babak).
- **Target Teknis Ekspor**: Kualitas standar (`--scale=0.5`, `fps={15}`), waktu pengerjaan `< 1 jam`, ukuran MP4 final **`≤ 20 MB`** (`target 18.6 MiB`), efek per-frame utuh (`WorldCam` motion blur, `CountryFocus` blur peta, `FilmLayer` grain), **Running Text kuning tebal tersinkronisasi per kata**, **BGM aman monetisasi YouTube & TikTok** (*Evan King – Overwatch*, *Context Sensitive – End This*, *Aylex – Iconic* — dilarang memakai *Legacy* & *The Travelling Symphony*), termasuk **hening total 3 detik** di Babak 4!

---

## Bagian A — Elemen Peta, Angka Bergerak & SFX Animasi (`timeline.json`)

1. **3 Peta Historis Aktif (`MapPanel` dengan `WorldCam`, `CountryFocus`, `PulseMarker`, dan `RouteLine`)**:
   - `map_jawa_gusdur.json` — Jawa & Nusantara: **Desa Denanyar, Jombang** (`112.21° BT, -7.54° LS`), **Tebuireng** (`112.24° BT, -7.60° LS`), **Cimahi–Bandung** (`107.58° BT, -6.88° LS`), **Krapyak Yogyakarta** (`110.36° BT, -7.82° LS`), **Tegalrejo Magelang** (`110.27° BT, -7.47° LS`), **Tambakberas Jombang** (`112.23° BT, -7.52° LS`), **Majenang Cilacap** (`108.76° BT, -7.30° LS`), dan **Jakarta / Istana Merdeka** (`106.82° BT, -6.17° LS`).
   - `map_nusantara_timurtengah.json` — Pengembaraan Ilmu: **Jakarta / Indonesia** → **Kairo, Mesir (Al-Azhar)** (`31.26° BT, 30.05° LU`) → **Baghdad, Irak** (`44.36° BT, 33.31° LU`) → **Eropa / Jawa**.
   - `map_indonesia_papua.json` — Kebijakan Nusantara: **Jakarta** → **Jayapura, Papua** (`140.71° BT, -2.53° LS`), **Rembang** (`111.34° BT, -6.71° LS`), dan **Tebuireng Jombang**.

2. **Kartu Tahun & Angka Bergerak (`DateCard`, `NumberCard`, `Roll` + `tick` & `beep`)**:
   - **Kartu Tahun (`DateCard`)**: `23 JULI 2001` (Istana Merdeka), `7 SEP 1940` (Denanyar, Jombang), `19 APR 1953` (Kecelakaan Cimahi–Bandung), `1963` (Al-Azhar Kairo), `1968` (Nikah Nyai Sinta Nuriyah), `1970–1971` (Baghdad & Pulang ke Jawa), `1984` (Muktamar Situbondo Khittah 1926), `JAN 1998` (Stroke Berat RSCM), `20 OKT 1999` (Presiden RI ke-4), `1 JAN 2000` (Papua), `17 JAN 2000` (Keppres No. 6/2000 Imlek & Khonghucu), `30 DES 2009` (Wafat RSCM pukul 18.45 WIB).
   - **Kartu Angka Bergerak (`NumberCard` + `Roll`)**: `12 TAHUN` (Usia Saat Kehilangan Ayah 1953), `18 BULAN` (Kebangkitan Pasca-Stroke Menjadi Presiden ke-4), `4` (`PRESIDEN RI KE-4`), `6` (`KEPPRES NOMOR 6 TAHUN 2000`), `30+ TAHUN` (Pembatasan yang Dicabut), `69 TAHUN` (Usia Saat Wafat 30 Desember 2009).

3. **Stempel, Dokumen & SFX Lengkap Standar `syekh-nawawi-al-bantani`**:
   - **Stempel Vonis**: `GURU BANGSA`, `KHITTAH 1926`, `PAPUA`, `KEPPRES 6/2000`, `HUMANIS SEJATI`, `PAHLAWAN NASIONAL`.
   - **`DocCard` & Coretan**: Kartu kutipan emas `"TIDAK ADA JABATAN DI DUNIA YANG LAYAK DIPERTAHANKAN MENGORBANKAN RAKYAT"`, kartu kebijakan `IRIAN JAYA` dicoret merah (`strikeAt`) menjadi **`PAPUA`**, kartu `INPRES 14/1967` dicoret merah diganti `KEPPRES NO. 6/2000`, serta batu nisan wasiat **`HERE LIES A HUMANIST`**.
   - **SFX (`ev` + `sfx`)**: `projector`, `whip`, `paper`, `pin`, `string`, `pen`, `stamp`, `boom`, `flash`, ketikan `type` (`key0`–`key3` + `carriage`), dan guliran angka `roll` (`tick` + `beep`), dengan peredaman total tepat di `[JEDA HENING 3 DETIK]` Babak 4.

---

## Bagian B — Daftar 26 Foto Nyata / Arsip Web (`01`–`26`)
1. `01_istana_merdeka_jakarta_archive.jpg` — Gedung Istana Merdeka Jakarta (Cold Open)
2. `02_gus_dur_official_president_portrait.jpg` — Potret resmi Presiden RI ke-4 KH. Abdurrahman Wahid (Hero Reveal)
3. `03_ponpes_mambaul_maarif_denanyar_jombang.jpg` — Pondok Pesantren Mamba'ul Ma'arif Denanyar Jombang
4. `04_kh_wahid_hasyim_portrait.jpg` — Potret KH. Wahid Hasyim (ayah Gus Dur, Menteri Agama RI I)
5. `05_kh_hasyim_asyari_portrait.jpg` — Potret Hadratussyaikh KH. Hasyim Asy'ari (kakek Gus Dur)
6. `06_kh_bisri_syamsuri_portrait.jpg` — Potret KH. Bisri Syamsuri (kakek dari ibu, pendiri Denanyar)
7. `07_pesantren_tebuireng_archive.jpg` — Foto arsip Pondok Pesantren Tebuireng Jombang
8. `08_pesantren_krapyak_yogyakarta.jpg` — Pondok Pesantren Al-Munawwir Krapyak Yogyakarta
9. `09_al_azhar_mosque_cairo_egypt.jpg` — Masjid & Universitas Al-Azhar Kairo, Mesir
10. `10_baghdad_iraq_historical_university.jpg` — Kota/arsip sejarah Baghdad, Irak
11. `11_sinta_nuriyah_wahid_portrait.jpg` — Potret Nyai Hj. Sinta Nuriyah Wahid
12. `12_nahdlatul_ulama_muktamar_archive.jpg` — Foto arsip Muktamar Nahdlatul Ulama
13. `13_kh_hasyim_muzadi_portrait.jpg` — Potret KH. Hasyim Muzadi (saksi mata)
14. `14_kh_said_aqil_siroj_portrait.jpg` — Potret KH. Said Aqil Siroj (saksi mata)
15. `15_gus_mus_mustofa_bisri_portrait.jpg` — Potret KH. Ahmad Mustofa Bisri / Gus Mus
16. `16_habib_luthfi_bin_yahya_portrait.jpg` — Potret Maulana Habib Luthfi bin Yahya
17. `17_greg_barton_gus_dur_biographer.jpg` — Foto arsip masa muda Gus Dur membaca buku (konteks riset & biografi resmi Prof. Greg Barton)
18. `18_mahfud_md_portrait.jpg` — Potret Prof. Mahfud MD (penulis *Setahun Bersama Gus Dur*)
19. `19_gus_dur_inauguration_oct_1999.jpg` — Gedung MPR/DPR RI Jakarta / pelantikan Oktober 1999
20. `20_alwi_shihab_portrait.jpg` — Potret Dr. Alwi Shihab (Menteri Luar Negeri era Gus Dur)
21. `21_jayapura_papua_historical_landscape.jpg` — Pemandangan Teluk Jayapura, Papua
22. `22_imlek_lanterns_chinese_indonesian_celebration.jpg` — Lampion & perayaan Imlek / kelenteng di Indonesia
23. `23_kh_maimoen_zubair_sarang_rembang.jpg` — Potret KH. Maimoen Zubair (Mbah Moen, Rembang)
24. `24_rscm_jakarta_hospital_building.jpg` — Gedung Rumah Sakit Cipto Mangunkusumo (RSCM) Jakarta
25. `25_gus_dur_funeral_crowd_tebuireng_2009.jpg` — Pusara makam Gus Dur bertuliskan pesan kemanusiaan di Tebuireng
26. `26_makam_gus_dur_tebuireng_jombang.jpg` — Lautan pelayat & peziarah di kompleks Makam Tebuireng Jombang

---

## Bagian C — Daftar 14 Gambar Suasana Sinematik AI (`27_c_`–`40_c_`, Rasio `3:2`, Tanpa Wajah Tokoh)
27. `27_c_istana_merdeka_night_press_crowd_2001.jpg` — Suasana malam penuh sorot lampu kamera & siluet kerumunan damai di depan gerbang putih Istana Merdeka Jakarta 2001.
28. `28_c_istana_veranda_silhouette_casual_2001.jpg` — Tampak belakang/siluet sosok berkacamata berkaos oblong & celana pendek melambaikan tangan di beranda pilar putih Istana Merdeka malam hari.
29. `29_c_old_teak_desk_kitab_glasses_lamp_cta.jpg` — Meja kayu jati antik dengan kitab kuning terbuka, buku filsafat dunia, kacamata bulat ikonik, dan lampu minyak hangat.
30. `30_c_boy_reading_books_jakarta_study_1950.jpg` — Ruang baca pribadi tahun 1950 penuh rak buku tebal klasik, koran lama, dan cangkir teh hangat (tanpa wajah tokoh).
31. `31_c_rainy_cimahi_bandung_road_car_1953.jpg` — Jalan berkelok berkabut dan basah hujan di perbukitan Cimahi–Bandung tahun 1953 dengan mobil sedan klasik di pinggir jalan.
32. `32_c_vintage_vespa_es_lilin_jombang_1970s.jpg` — Skuter Vespa klasik 1970-an dengan termos es lilin dan keranjang kacang terparkir di depan teras kayu pesantren Jawa.
33. `33_c_nu_meeting_table_closed_eyes_notes_1984.jpg` — Ruang rapat organisasi 1980-an bermaterial kayu dengan map berkas, buku catatan, & cangkir teh di bawah lampu hangat.
34. `34_c_misty_night_road_majenang_jakarta_car.jpg` — Jalan aspal malam berkabut menembus hutan Jawa dengan sorot lampu mobil klasik menyibak kabut.
35. `35_c_icu_room_rscm_silent_medical_zamzam_1998.jpg` — Ruang rawat rumah sakit tenang tahun 1998 di cahaya redup, monitor medis klasik, dan botol air zam-zam di meja samping.
36. `36_c_new_year_dawn_papua_bay_sunrise_2000.jpg` — Fajar keemasan 1 Januari 2000 menyinari perbukitan dan teluk tenang Jayapura Papua dengan cahaya harapan.
37. `37_c_jakarta_newspaper_headlines_2001_crisis.jpg` — Tumpukan koran arsip tahun 2001 dan mikrofon konferensi pers di meja kayu redup tanpa teks terbaca.
38. `38_c_ciganjur_humble_veranda_wheelchair_batik.jpg` — Teras rumah sederhana asri di Ciganjur dengan kursi roda klasik di dekat meja kayu berisi peci hitam dan secangkir kopi.
39. `39_c_empty_wheelchair_dusk_silence_rscm_2009.jpg` — Siluet kursi roda kosong menghadap jendela lorong rumah sakit berbalut cahaya senja keemasan yang memudar (`[JEDA HENING 3 DETIK]`).
40. `40_c_tebuireng_lanterns_diverse_harmony_legacy.jpg` — Lentera-lentera malam menyala hangat di halaman pesantren tradisional berdampingan kilau lampion damai di kejauhan.

---

## Bagian D — Panduan Rekam Voiceover (Menuju Stage 6–7)
- Bacakan teks persis di [script_spoken.txt](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/kh-abdurrahman-wahid-gusdur/script_spoken.txt) (`2.224` kata, nol angka digit ≈ **20 menit** dengan tempo narasi santai, jelas, dan penuh penghayatan mengikuti catatan intonasi & `[JEDA HENING 3 DETIK]` di [script.md](file:///D:/Documentary%20Video/Documentary-Videos-studio-by-RANAsVFX/02-videos/kh-abdurrahman-wahid-gusdur/script.md)).
- Rekam suara bersih **tanpa musik latar** dan unggah/tautkan filenya ketika sudah siap agar langsung diproses ke tahap mastering audio + penyelarasan Whisper + render MP4 `≤ 20 MB` dalam `< 1 jam`.
