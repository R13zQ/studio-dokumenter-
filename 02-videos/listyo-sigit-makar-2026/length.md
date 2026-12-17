# Stage 3 — Durasi Video (`listyo-sigit-makar-2026`)

- **Pilihan Durasi**: `8) 20 menit` (~3.000 kata narasi pada kecepatan ~150 kata/menit; toleransi ±5% = 2.850–3.150 kata).
- **Estimasi Jumlah Chapter**: ~12–16 chapter (masing-masing 60–120 detik / 1 *world* kamera per chapter).
- **Estimasi Kebutuhan Aset Gambar (Stage 5 nanti)**: ~48–65 gambar (1 gambar per 15–25 detik), sisanya (peta, label, kartu tanggal, ikon, benang, stempel, SFX) dibuat otomatis oleh studio.
- **Estimasi Waktu Render Final**:
  - Rumus `ENV-REPORT.md`: `render_s_per_frame` (`0.25` dtk/frame) × `30` fps × `1.200` detik = **9.000 detik = 150 menit (~2,5 jam)**.
  - Metode render: `render_long.sh` per chunk 60 detik (20 chunk, dapat dilanjutkan jika terhenti; waktu aktual per frame di chunk panjang umumnya sedikit lebih cepat karena bundling hanya sekali per chunk).
