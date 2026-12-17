# Cloud Render Studio 100% Gratis (GitHub Actions + Google Drive `Anti Gravity Cloud`)

Panduan ini memindahkan proses **build, render Remotion, audio mastering, dan ekspor MP4 (`<= 20 MB`)** ke cloud **tanpa biaya (`$0`, tanpa kartu kredit)** sehingga **laptop Windows Anda boleh mati/offline**, dan hasil video otomatis masuk ke folder Google Drive **`Anti Gravity Cloud`** agar bisa langsung diunduh dari HP.

---

## Arsitektur Gratis (`$0`)

1. **Google Drive (`Anti Gravity Cloud`)** — Penyimpanan bahan (`VO`, aset, komposisi proyek) & hasil ekspor final (`.mp4`, `-voiceover-trimmed.mp3`, `-credits.txt`).
2. **GitHub Actions (`ubuntu-latest`)** — Mesin render cloud gratis:
   - **Repo Private (Gratis)**: jatah **2.000 menit/bulan** (2 vCPU, 8 GB RAM, batas 6 jam/job).
   - **Repo Public (Gratis)**: menit **unlimited** (4 vCPU, 16 GB RAM, batas 6 jam/job). *(Jangan pernah taruh kunci/token di dalam isi repo — semua token wajib di GitHub Secrets.)*
3. **(Opsional) GitHub Codespaces (Gratis)** — Jika sewaktu-waktu ingin mengedit naskah / menjalankan Python & AI di cloud langsung dari browser HP tanpa menyalakan laptop: jatah gratis **120 core-hours/bulan** (~60 jam mesin 2-core).

---

## File Cloud yang Sudah Disiapkan di Studio

- [`.gitignore`](.gitignore) — Menjaga repo tetap ringan (mengabaikan `00-setup/bin/`, `node_modules/`, `99-exports/`, audio/print berat, dan BGM yang dilarang).
- [`.gitattributes`](.gitattributes) — Memastikan file `.sh`, `.py`, dan `.yml` memakai line-ending Linux (`LF`) agar mulus di runner Ubuntu.
- [`.github/workflows/render-cloud.yml`](.github/workflows/render-cloud.yml) — Tombol **Run workflow** di HP/browser untuk merender video di cloud.
- [`00-setup/tools/cloud/run_cloud_job.py`](00-setup/tools/cloud/run_cloud_job.py) — Skrip orkestrasi cloud (`rclone pull` -> `master_audio.py` -> isolasi `Root.tsx` -> `render_standard.sh` -> `rclone push` ke `Anti Gravity Cloud`).
- [`00-setup/tools/cloud/sync_project.py`](00-setup/tools/cloud/sync_project.py) — Skrip bantu upload folder proyek (`src/`, `public/`, opsional `02-videos/`) ke Google Drive `Anti Gravity Cloud`.

---

## Setup Sekali Saja (Dari Laptop Sebelum Dimatikan)

### Langkah 1 — Buat Token Google Drive Gratis (`rclone`)
1. Unduh **`rclone`** gratis dari `https://rclone.org/downloads/` (atau via terminal Windows: `winget install Rclone.Rclone`).
2. Jalankan konfigurasi OAuth Google Drive:
   ```powershell
   rclone config
   ```
   - Pilih `n` (New remote) -> beri nama **`gdrive`**.
   - Pilih **`drive`** (Google Drive).
   - `client_id` & `client_secret`: tekan **Enter** (kosongkan agar memakai default gratis).
   - `scope`: pilih **`1`** (Full access).
   - Login ke akun Google yang memiliki folder **`Anti Gravity Cloud`** di browser.
3. Uji apakah folder `Anti Gravity Cloud` terbaca:
   ```powershell
   rclone lsd "gdrive:Anti Gravity Cloud"
   ```
4. Ubah file `rclone.conf` menjadi teks Base64 satu baris (untuk disimpan aman di GitHub Secrets):
   ```powershell
   [Convert]::ToBase64String([IO.File]::ReadAllBytes("$env:APPDATA\rclone\rclone.conf")) | Set-Clipboard
   ```
   *(Sekarang teks Base64 sudah tersalin di clipboard, jangan dibagikan ke siapa pun.)*

### Langkah 2 — Upload Studio ke GitHub Gratis
1. Buat repository baru di GitHub (`https://github.com/new`, gratis — **Private** direkomendasikan).
2. Inisialisasi dan push folder `Documentary-Videos-studio-by-RANAsVFX` dari PowerShell:
   ```powershell
   cd "D:\Documentary Video\Documentary-Videos-studio-by-RANAsVFX"
   git init
   git add .
   git status
   git commit -m "Setup cloud documentary render pipeline"
   git branch -M main
   git remote add origin https://github.com/<USERNAME_ANDA>/<NAMA_REPO>.git
   git push -u origin main
   ```
3. Tambahkan token Google Drive ke GitHub Secrets:
   - Buka repo GitHub Anda -> **Settings** -> **Secrets and variables** -> **Actions** -> **New repository secret**.
   - **Name**: `RCLONE_CONF_B64`
   - **Secret**: *Paste* teks Base64 dari Langkah 1.

---

## Cara Pakai dari HP Saat Laptop Mati Total

1. **Upload bahan proyek** (atau jalankan sekali `python 00-setup/tools/cloud/sync_project.py --slug <slug>` dari laptop/Codespaces) ke folder Google Drive:
   ```text
   Anti Gravity Cloud/<slug>/
   ├── src/        (Video.tsx, ChapterWorld.tsx, RunningText.tsx, story.json, timeline.json, captions.json, map.json)
   ├── public/     (p01.jpg, ..., mix.wav)
   └── 02-videos/  (opsional: vo/, bgm/ non-Content-ID, credits.txt)
   ```
2. **Matikan laptop Anda** — tidak perlu standby lagi.
3. Buka aplikasi **GitHub Mobile** (Android/iOS) atau browser HP -> masuk ke repo -> tab **Actions** -> pilih **`Render Documentary Cloud (Gratis)`** -> tap **Run workflow**.
4. Isi **`slug`** (misalnya `kh-abdurrahman-wahid-gusdur`) -> tap **Run workflow**.
5. Setelah selesai:
   - Buka Google Drive di HP -> **`Anti Gravity Cloud/99-exports/`** (dan **`Anti Gravity Cloud/<slug>/exports/`**) untuk mengunduh `<slug>.mp4`, `<slug>-voiceover-trimmed.mp3`, dan `<slug>-credits.txt`.
   - Cadangan file juga tersimpan 30 hari di **Artifacts** pada halaman workflow GitHub tersebut.
