# Status Proyek: `kh-hasyim-asyari`

- **Tahap**: Stage 6 & Stage 7 Selesai — Video dokumenter **20 Menit Biografi KH. Hasyim Asy'ari** selesai dirender dan lolos verifikasi QA.
- **Spesifikasi Ekspor Final (`99-exports/kh-hasyim-asyari.mp4`)**:
  - **Ukuran File**: `19.637.663 byte` (`18.73 MiB` / `19.64 MB`, memenuhi batas `<= 20 MB`)
  - **Durasi**: `1340.53 detik` (~22 menit 21 detik, `20.109` frame @ `15 fps`)
  - **Video & Audio**: `854×480` H.264 2-pass + AAC Stereo (`64 kbps`), efek visual inti (`WorldCam` motion blur, `CountryFocus` blur, `FilmLayer` grain) utuh
  - **Aset & Animasi**: `42/42` print terpakai (`28` arsip + `12` AI + `2` suasana Wikimedia), kartu pembuka disclaimer literatur (`0.0s–5.35s`), `395` chunk running text kuning tersinkronisasi, 3 peta historis `1938` + rute perjalanan, `94 ev` (`75 type`, `19 roll`), `219 sfx`, jeda hening 3 detik (`1214.8s–1218.0s`), serta 3 BGM aman YouTube (*Evan King – Overwatch*, *Context Sensitive – End This*, *Aylex – Iconic*) — **Stage 8 Revisi Audio selesai** menggantikan total *Scott Buckley – Legacy* & *Savfk – The Travelling Symphony* agar bebas klaim Content ID
  - **QA**: Lolos pengecekan `ffprobe` (video `h264` + audio `aac` stereo `63.9 kbps`) dan inspeksi visual 16-frame contact sheet (`qa_hasyim.jpg`)
- **Output Lainnya**:
  - `99-exports/kh-hasyim-asyari-tiktok.mp4` (`19.635.121 byte` / `18.73 MiB` / `19.64 MB`, `960×540` 15 fps H.264 + AAC Stereo `63.9 kbps`, `1340.59s`) — **Versi Aman TikTok** (tanpa rekam ulang suara: 46 kata pemicu ASR diredam halus `-28 dB` di kanal vokal dengan 3 BGM tetap utuh, `53` segmen *running text* kuning + `11` label/dokumen/stempel sensitif diganti redaksi edukatif aman, serta lencana `EDUKASI SEJARAH INDONESIA`; lolos QA visual 12-frame `qa_hasyim_tiktok.jpg`)
  - `99-exports/kh-hasyim-asyari-voiceover-trimmed.mp3` (`32.031.405 byte` / `30.55 MiB`)
  - `99-exports/kh-hasyim-asyari-credits.txt` (diperbarui dengan blok atribusi siap *copy-paste* ke deskripsi YouTube)
- **Menunggu**: Verifikasi unggah YouTube & TikTok oleh pengguna (**Stage 8**).
