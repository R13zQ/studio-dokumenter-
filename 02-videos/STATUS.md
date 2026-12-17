# Project Status

- **Current Stage**: Stage 7 Selesai (`listyo-sigit-makar-2026` — `13,59 MiB` ≤ 15 MB, selesai ~37 menit; siap Stage 8 revisi atau proyek baru)
- **Pack Root**: `D:\Documentary Video\Documentary-Videos-studio-by-RANAsVFX`
- **Setup Status**: `SETUP OK` (`00-setup/SETUP-OK`)
- **Environment**: 8 CPU cores, CPU-only rendering (no NVIDIA GPU)
- **Fast Production Profile (Authorized by User)**:
  - **Target waktu Stage 1–7**: ≤ 1 jam untuk video 20 menit (komposisi `15 fps`, render `--scale=0.5` = `960×540`, `prep_prints.py --long 1000`, bundle 1× + chunk 300s via `00-setup/tools/render_fast_10mb.sh`).
  - **Efek per-frame tetap utuh 100%**: `WorldCam` motion blur, `CountryFocus` `feGaussianBlur`, dan `FilmLayer` grain acak tiap frame tetap aktif.
  - **Target ukuran file akhir**: `≤ 10 MB` (otomatis 2-pass H.264 target `9.2 MiB` via `render_fast_10mb.sh`).
  - **Strategi Stage 5–6 agar total ≤ 1 jam**: maksimal 15–20 foto kunci (sisanya peta/kartu/dokumen/teks ketik buatan studio) + voiceover 1 file pas ~20 menit (~2.800–3.000 kata).
- **Previous Project (Paused)**: `listyo-sigit-makar-2026` (hasil parsial 6 menit siap di `99-exports/listyo-sigit-makar-2026-partial-bgm-under10mb.mp4`)
- **Ledger Checked**: `02-videos/_ledger.md`
