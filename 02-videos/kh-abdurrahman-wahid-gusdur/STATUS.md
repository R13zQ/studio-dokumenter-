# Status Proyek: `kh-abdurrahman-wahid-gusdur`

- **Tahap**: Stage 6 & Stage 7 Selesai — Video dokumenter **20 Menit, Biografi KH. Abdurrahman Wahid (Gus Dur)** selesai dirender dan lolos verifikasi QA.
- **Spesifikasi Ekspor Final (`99-exports/kh-abdurrahman-wahid-gusdur.mp4`)**:
  - **Ukuran File**: `22.974.413 byte` (**`21.91 MiB` / `22.97 MB`**, memenuhi batas `< 25 MB`)
  - **Durasi**: `1132.64 detik` (~18 menit 53 detik, `16.990` frame @ `15 fps`)
  - **Video & Audio**: `854×480` H.264 2-pass (`82.1 kbps`) + **AAC Stereo (`75.9 kbps`)**, efek visual inti (`WorldCam` motion blur, `CountryFocus` blur, `FilmLayer` grain) utuh
  - **Pembersihan VO & Jeda**: Dipangkas jeda panjangnya (`1182.17s -> 1127.75s`), dibersihkan 2 bagian ucapan terbata (`724.24–726.34s` & `729.26–730.52s`) dengan *crossfade* 25 ms, ditambah jeda hening dramatis 3 detik setelah kalimat wafat (`987.7–990.2s`), serta *studio mastering* `-16 LUFS`
  - **BGM Aman YouTube**: Memadukan 3 trek bebas *Content ID* pilihan pengguna (*MaxKoMusic – Dark Ages*, *Alex Productions – Movie*, *Keys Of Moon – Flowing Energy*) dengan *crossfade* 4 detik dan *ducking* vokal (`-11 / -17.5 dB`, serta nyaris hening saat jeda 3 detik); *Savfk – The Travelling Symphony* dikecualikan karena memicu klaim *Content ID* YouTube (`GEMINI.md` Aturan #5 & #8)
  - **Visual, Animasi & Subtitle**: Kartu pembuka disclaimer (`0.0s–5.35s`), `40/40` print unik, 3 peta (`world_2010.geojson`: `Indonesia`, `Egypt`, `Iraq`), `87 ev` (`72 type`, `15 roll`), `194 sfx`, serta `367` *chunk* *running text* kuning tebal tersinkronisasi per kata
  - **QA**: Lolos verifikasi `ffprobe` dan inspeksi visual 16-frame contact sheet (`qa_gusdur.jpg`)
- **Output Lainnya**:
  - `99-exports/kh-abdurrahman-wahid-gusdur-voiceover-trimmed.mp3` (`27.040.941 byte` / `25.79 MiB`)
  - `99-exports/kh-abdurrahman-wahid-gusdur-credits.txt` (`3.444 byte`, blok atribusi 3 BGM siap *copy-paste* + 5 referensi literatur)
- **Menunggu**: Peninjauan pengguna (**Stage 8** — revisi audio cepat `<= 15 menit` tersedia dari *cached render* `joined_muted.mp4` bila diperlukan).
