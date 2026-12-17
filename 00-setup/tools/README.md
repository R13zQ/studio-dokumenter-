Tools (all CPU, no downloads except npm/pip packages and optional basemaps):
- env_report.sh, bench_render.sh: environment capabilities / render speed
- voice/trim.py, voice/align.py: pause trimming, forced word alignment (pocketsphinx)
- prep_prints.py: archival print treatment (+ aspect ratio)
- fetch_basemap.sh, make_map.py: historical borders (1700-2010) → map json for MapBase
- make_textures.py: desk/paper/map plate/grain (new --seed per video)
- make_sfx_dossier.py: synthesized SFX library; mix.py: voice + SFX; master_audio.py: studio EQ/ducking + Scott Buckley Legacy BGM stereo master
- contact_sheets.py: QA frame sheets; render_standard.sh: standard <=1h / <=20 MB stereo HQ render; render_fast_10mb.sh: ultra-compact <=10 MB render; render_long.sh: chunked 1080p render
