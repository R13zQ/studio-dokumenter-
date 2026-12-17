# Standarisasi Wajib Pembuatan Video Dokumenter (RANAsVFX Studio)

Aturan berikut **wajib diterapkan secara otomatis** untuk setiap pembuatan 1 video dokumenter di workspace `D:\Documentary Video`:

1. **Bahasa & Komunikasi**:
   - Seluruh komunikasi dengan pengguna menggunakan **Bahasa Indonesia** yang ringkas dan jelas; tetap patuhi **Stage Gate (Stage 1–8)** di `Documentary-Videos-studio-by-RANAsVFX/MASTER-PROMPT.md`.
2. **Batas Ukuran File Final (`≤ 20 MB`)**:
   - Video MP4 hasil ekspor final **tidak boleh lebih dari 20 MB** (target aman `18.6 MiB` / `< 20 MB` desimal maupun MiB), termasuk untuk durasi hingga ~20 menit.
   - Diizinkan mengatur resolusi (`854×480` via `--scale=0.5`) dan bitrate H.264 2-pass agar batas ukuran selalu terpenuhi.
3. **Batas Waktu Pembuatan (`≤ 1 Jam` / Revisi Audio `≤ 15 Menit`)**:
   - Seluruh proses dari awal **Stage 1 sampai Stage 7** untuk video ~20 menit **tidak boleh lebih dari 1 jam**.
   - Optimasi kecepatan wajib memakai: `fps={15}`, print `--long 1000`, *single Remotion bundle*, chunk `300` detik (`--scale=0.5`), dan skrip `00-setup/tools/render_standard.sh` (tanpa rebundling per chunk).
   - Untuk revisi audio saja setelah render visual sudah ada (`joined_muted.mp4`), gunakan *cached render* dan selesaikan dalam **≤ 15 menit**.
4. **Efek Visual Per-Frame Wajib Utuh**:
   - **Dilarang** menghapus atau mengganti tiga efek visual inti per frame:
     - Motion blur kamera (`WorldCam`)
     - Efek blur peta (`CountryFocus` / `feGaussianBlur`)
     - Grain film acak tiap frame (`FilmLayer`)
5. **Kualitas Audio & Musik Latar (BGM) Wajib**:
   - Gunakan file audio utama yang diberikan pengguna dan pangkas jeda panjangnya dengan `00-setup/tools/voice/trim.py`.
   - Wajib melalui *studio audio mastering* (`00-setup/tools/master_audio.py --slug <slug>` atau skrip *mix* proyek): pangkas dengung sub-bass (`< 80 Hz`), perjelas artikulasi vokal, jaga SFX bersih, dan campur **stereo BGM yang aman untuk monetisasi YouTube** (terbukti bebas klaim *Content ID*, *ducking* halus saat narasi bicara, *crossfade* mulus). **DILARANG** memakai *Scott Buckley – Legacy* maupun *Savfk – The Travelling Symphony* karena melodi/komposisinya memicu klaim *Content ID* YouTube.
   - Encode audio video MP4 wajib **AAC Stereo ABR layak** (`-c:a aac -aac_coder nmr -aac_rc abr -b:a 76k -ac 2` atau min `64k`, **dilarang** memakai bitrate rendah `24k` mono).
   - Wajib sertakan blok teks atribusi lengkap yang sesuai syarat lisensi masing-masing BGM di `99-exports/<slug>-credits.txt` agar siap disalin ke deskripsi YouTube.
6. **Running Text Kuning Tebal Tersinkronisasi**:
   - Wajib menampilkan **running text bold berwarna kuning** di dalam video (`RunningText.tsx`, teks `#ffd426` / kata aktif `#ffea00`) yang tersinkronisasi per kata sesuai suara yang keluar (menggunakan transkripsi Whisper + penyelarasan naskah `words.json`).
7. **Tooling Lokal Windows**:
   - Gunakan binary FFmpeg/FFprobe lokal di `Documentary-Videos-studio-by-RANAsVFX/00-setup/bin/`.
   - Setiap proyek final menghasilkan: `99-exports/<slug>.mp4` (`≤ 20 MB`, atau `≤ 25 MB` bila diinstruksikan khusus), `99-exports/<slug>-voiceover-trimmed.mp3` (suara bersih tanpa musik), dan `99-exports/<slug>-credits.txt`.
8. **Animasi Peta, Angka Bergerak & SFX Animasi Lengkap (Standar `syekh-nawawi-al-bantani`)**:
   - **Animasi Peta Aktif (`MapPanel`)**: Kamera wajib memiliki segmen khusus **meluncur mendarat ke atas peta** (`WorldCam` pull back → glide → push in ke koordinat peta) untuk memperlihatkan animasi highlight negara/wilayah (`CountryFocus`), titik lokasi berdenyut (`PulseMarker`), dan garis rute perjalanan (`RouteLine`) saat naskah menyebut tempat/perjalanan.
   - **Angka & Tahun Bergerak (`DateCard`, `NumberCard`, `Roll`)**: Wajib menyisipkan kartu tahun dan angka penting yang **bergulir dinamis** (*rolling numbers* untuk tahun lahir/kejadian, umur, jarak, jumlah karya/majelis) beserta stempel vonis (`Stamp`) dan kartu dokumen ber-coretan (`DocCard` + `strikeAt`).
   - **Efek Suara Tambahan Animasi (`timeline.json` `ev` + `sfx`)**: Wajib mengisi lengkap SFX sinkron ke tiap kejadian visual seperti pada `syekh-nawawi-al-bantani`:
     - `ev` tipe `type` (`key0`–`key3` & `carriage`) untuk setiap `TypeLabel` / label mesin ketik.
     - `ev` tipe `roll` (`tick` + `beep`) untuk setiap `DateCard` & `NumberCard` yang bergulir.
     - `sfx` lengkap sesuai momen: `projector` (loop lembut opsional di -29 dB), `whip` saat kamera meluncur cepat antar print/peta, `paper` saat print/dokumen mendarat, `pin` + `string` saat benang merah terhubung, `pen` saat lingkaran pena merah (`ellipse`) tergambar, `stamp` + `boom` saat stempel & guncangan kamera (`shakes`), dan `flash` pada *burn flash* transisi bab.
   - **Musik Latar Bebas Content ID & Aman Monetisasi**: Pastikan BGM tidak terkena klaim/pembatasan *Content ID* di YouTube (gunakan trek aman seperti *Evan King – Overwatch*, *Context Sensitive – End This*, dan *Aylex – Iconic*; **dilarang** memakai *Scott Buckley – Legacy*, *Savfk – The Travelling Symphony*, maupun katalog *Infraction / inaudio*).
