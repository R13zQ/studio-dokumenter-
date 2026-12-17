# Project Status: `syekh-nawawi-al-bantani`

- **Current Stage**: Stage 7 (Selesai — menunggu feedback revisi Stage 8 bila ada)
- **Topic**: Sejarah, Perjuangan, Karomah, dan Keagungan Syekh Muhammad Nawawi al-Bantani (1813/1815–1897 M)
- **Slug**: `syekh-nawawi-al-bantani`
- **Final Deliverables**:
  - Final MP4 (`25m 25s`, `960×540`, `15 fps`, H.264 62k + `unsharp` + AAC stereo 64k ABR, narasi warm-bass empuk + bold yellow synced running text + paduan BGM stereo *Savfk - The Travelling Symphony* & *Evan King - Overwatch*): `99-exports/syekh-nawawi-al-bantani.mp4` (`24.837.681` bytes / `23,69 MiB` / `24,84 MB` ≤ 25 MB)
  - Trimmed & studio-mastered warm-bass voiceover MP3 (tanpa musik): `99-exports/syekh-nawawi-al-bantani-voiceover-trimmed.mp3` (`1524.02s`, `192 kbps`)
  - Mix WAV full: `00-setup/engine/public/syekh-nawawi-al-bantani/mix.wav` (`1525.02s`, stereo 48 kHz, `Input True Peak: -1.7 dBTP`, `Input LRA: 2.4 LU`)
  - Credits: `99-exports/syekh-nawawi-al-bantani-credits.txt`
- **Technical & Timing Notes**:
  - Audio utama `Audio Biografi Syeikh Nawawi.m4a` (`1618.304s` → trimmed `1524.022s`) mencakup seluruh 14 chapter (`2.776` kata tersinkron dengan `faster-whisper`) dan desk seed `19` + 4 peta historis `1880`.
  - Seluruh efek per-frame (`WorldCam` motion blur, `CountryFocus` `feGaussianBlur`, dan `FilmLayer` grain) dipertahankan utuh.
  - Catatan jujur durasi render: karena rekaman suara final berdurasi 25,4 menit (`22.876` *frame*, melebihi target 20 menit) serta sempat terjadi *thrashing* pada `chunk 0–1` saat `--concurrency=8` sebelum dikunci ke `--concurrency=4`, total render berjalan lebih dari 1 jam.
