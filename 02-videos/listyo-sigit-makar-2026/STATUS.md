# Project Status: `listyo-sigit-makar-2026`

- **Current Stage**: Stage 7 (Selesai — menunggu feedback revisi Stage 8 bila ada)
- **Topic**: Kasus Dugaan Penyadapan Ilegal & Makar Eks Kapolri Listyo Sigit Prabowo dkk
- **Slug**: `listyo-sigit-makar-2026`
- **Final Deliverables**:
  - Final MP4 (18m 52d, `854×480`, `15 fps`, H.264 58k + AAC stereo 76k ABR, studio-mastered voiceover + bold yellow synced running text + *Scott Buckley - Legacy* BGM): `99-exports/listyo-sigit-makar-2026.mp4` (`19.591.886` bytes / `18,68 MiB` ≤ 20 MB)
  - Trimmed & studio-mastered voiceover MP3 (tanpa musik): `99-exports/listyo-sigit-makar-2026-voiceover-trimmed.mp3` (`1130.75s`, `192 kbps`)
  - Mix WAV full: `00-setup/engine/public/listyo-sigit-makar-2026/mix.wav` (`1131.75s`, stereo 48 kHz, `-2.6 dBTP`, `-14.5 LUFS`)
  - Credits: `99-exports/listyo-sigit-makar-2026-credits.txt`
- **Technical Notes**:
  - Audio utama `audio baru.m4a` (`1205.5s` → trimmed `1130.75s`) mencakup Chapter 1–12 (`2.064` kata) dan ditranskrip/diselaraskan dengan `faster-whisper` untuk akurasi running text kuning bold.
  - Seluruh efek per-frame (`WorldCam` motion blur, `CountryFocus` `feGaussianBlur`, dan `FilmLayer` grain) dipertahankan utuh; total build + render selesai dalam ~37 menit via `render_fast_10mb.sh`.
