#!/usr/bin/env python3
"""master_audio.py --slug <slug> [--vo <wav>] [--bgm <mp3>] [--skip-bgm]

Standard studio audio pipeline for RANAsVFX documentaries:
1. Cleans voiceover sub-bass boom (<80Hz), adds speech presence (2.4-5kHz),
   applies smooth dynamic leveling & 2-pass EBU R128 loudnorm (-16 LUFS).
2. Synthesizes timeline SFX (taming continuous projector sub-bass <75Hz).
3. Mixes stereo Scott Buckley 'Legacy' BGM (vocal pocket EQ + smooth ducking).
4. Outputs broadcast stereo 48kHz mix.wav + mastered 192k voiceover MP3.
"""
import argparse
import json
import os
import shutil
import subprocess
import tempfile
import wave
import numpy as np

SR = 48000


def find_ffmpeg(pack_root: str) -> str:
    local_win = os.path.join(pack_root, "00-setup", "bin", "ffmpeg.exe")
    if os.path.isfile(local_win):
        return local_win
    local_nix = os.path.join(pack_root, "00-setup", "bin", "ffmpeg")
    if os.path.isfile(local_nix):
        return local_nix
    return shutil.which("ffmpeg") or "ffmpeg"


def run_loudnorm_2pass(ffmpeg: str, src: str, dst: str, pre_af: str, target_i: float, target_tp: float, target_lra: float, ch: int) -> None:
    """Apply pre_af followed by 2-pass linear EBU R128 loudness normalization."""
    nul = "NUL" if os.name == "nt" else "/dev/null"
    measure_af = f"{pre_af},loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:print_format=json"
    res = subprocess.run(
        [ffmpeg, "-hide_banner", "-i", src, "-af", measure_af, "-f", "null", nul],
        capture_output=True, text=True, check=True,
    )
    js_start = res.stderr.rfind("{")
    js_end = res.stderr.rfind("}") + 1
    stats = json.loads(res.stderr[js_start:js_end])
    ln2 = (
        f"{pre_af},"
        f"loudnorm=I={target_i}:TP={target_tp}:LRA={target_lra}:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}:linear=true"
    )
    subprocess.run(
        [ffmpeg, "-y", "-v", "error", "-i", src, "-af", ln2, "-ar", str(SR), "-ac", str(ch), "-c:a", "pcm_s16le", dst],
        check=True,
    )


def load_pcm(ffmpeg: str, path: str, ch: int) -> np.ndarray:
    raw = subprocess.run(
        [ffmpeg, "-v", "error", "-i", path, "-ar", str(SR), "-ac", str(ch), "-f", "s16le", "-"],
        capture_output=True, check=True,
    ).stdout
    arr = np.frombuffer(raw, np.int16).astype(np.float32) / 32768.0
    return arr.reshape(-1, 2) if ch == 2 else arr


def save_wav(path: str, arr: np.ndarray, ch: int) -> None:
    with wave.open(path, "wb") as w:
        w.setnchannels(ch)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((arr * 32767.0).clip(-32768, 32767).astype(np.int16).tobytes())


def render_sfx(tl_path: str, sfx_dir: str, end: int) -> np.ndarray:
    T = json.load(open(tl_path, encoding="utf-8"))
    N = max(end, int(T["duration"] * SR)) + SR
    sfx = np.zeros(N, np.float32)
    cache: dict[str, np.ndarray] = {}

    def load_sfx(name: str) -> np.ndarray:
        if name not in cache:
            with wave.open(f"{sfx_dir}/{name}.wav", "rb") as w:
                cache[name] = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768.0
        return cache[name]

    def put(name: str, t: float, db: float, loop: bool = False, offset: float = 0.0) -> None:
        x = load_sfx(name)[int(offset * SR):]
        a = int(t * SR)
        if loop:
            x = np.tile(x, int(np.ceil((N - a) / len(x))) + 1)
        x = x[:max(0, N - a)]
        sfx[a:a + len(x)] += x * (10.0 ** (db / 20.0))

    rng = np.random.default_rng(5)
    for e in T["ev"].values():
        if e["kind"] == "type":
            for i, ch in enumerate(e["text"]):
                if ch != " ":
                    put(f"key{rng.integers(4)}", e["t"] + i / e["cps"] + rng.uniform(-0.006, 0.006), -18 + rng.uniform(-2, 2))
            if e.get("ding"):
                put("carriage", e["t"] + len(e["text"]) / e["cps"] + 0.05, -22)
        elif e["kind"] == "roll":
            steps = e["to"] - e["from"]
            for i in range(steps + 1):
                u = i / max(1, steps)
                tt = e["t"] + (e["t2"] - e["t"]) * (1 - np.sqrt(1 - u))
                put("tick", tt, -21)
            put("beep", e["t2"], -24)

    for s in T["sfx"]:
        gain = s["gain"] - 5.0 if s["name"] == "projector" else s["gain"] - 1.0
        put(s["name"], s["t"], gain, s.get("loop", False), s.get("offset", 0.0))

    return sfx[:end]


def tile_bgm_with_crossfade(bgm_one: np.ndarray, end: int) -> np.ndarray:
    bgm_seg = bgm_one[:max(1, len(bgm_one) - 4 * SR)]
    cf = 3 * SR
    bgm_full = np.zeros((end, 2), np.float32)
    pos = 0
    while pos < end:
        chunk = bgm_seg.copy()
        fi = min(cf, len(chunk))
        if pos > 0:
            chunk[:fi] *= np.linspace(0.0, 1.0, fi)[:, None]
        chunk[-fi:] *= np.linspace(1.0, 0.0, fi)[:, None]
        stop = min(end, pos + len(chunk))
        bgm_full[pos:stop] += chunk[:stop - pos]
        pos += len(chunk) - cf
    return bgm_full


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--slug", required=True)
    ap.add_argument("--vo", default=None)
    ap.add_argument("--bgm", default=None)
    ap.add_argument("--skip-bgm", action="store_true")
    args = ap.parse_args()

    pack_root = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
    ffmpeg = find_ffmpeg(pack_root)
    slug = args.slug
    vo_raw = args.vo or os.path.join(pack_root, "02-videos", slug, "vo", "voiceover-trimmed.wav")
    vo_hq = os.path.join(pack_root, "02-videos", slug, "vo", "voiceover-mastered.wav")
    vo_mp3 = os.path.join(pack_root, "99-exports", f"{slug}-voiceover-trimmed.mp3")
    tl_path = os.path.join(pack_root, "00-setup", "engine", "src", "videos", slug, "timeline.json")
    sfx_dir = os.path.join(pack_root, "00-setup", "engine", "public", "sfx")
    mix_out = os.path.join(pack_root, "00-setup", "engine", "public", slug, "mix.wav")

    bgm_path = args.bgm
    if not bgm_path:
        for cand in [
            os.path.join(pack_root, "02-videos", slug, "in", "bgm_scott_buckley_legacy.mp3"),
            os.path.join(pack_root, "01-assets", "bgm", "bgm_scott_buckley_legacy.mp3"),
        ]:
            if os.path.isfile(cand):
                bgm_path = cand
                break

    T = json.load(open(tl_path, encoding="utf-8"))
    end = int(T["duration"] * SR)

    with tempfile.TemporaryDirectory() as tmp:
        vo_af = (
            "highpass=f=80,highpass=f=80,"
            "lowshelf=f=150:g=-7.5,"
            "equalizer=f=320:t=q:w=1.2:g=-1.5,"
            "equalizer=f=2400:t=q:w=0.85:g=3.8,"
            "equalizer=f=4800:t=q:w=0.95:g=2.8,"
            "highshelf=f=8500:g=1.8,"
            "acompressor=threshold=-20dB:ratio=2.4:attack=12:release=160:makeup=1.5"
        )
        run_loudnorm_2pass(ffmpeg, vo_raw, vo_hq, vo_af, target_i=-16.0, target_tp=-2.0, target_lra=7.0, ch=1)
        subprocess.run([ffmpeg, "-y", "-v", "error", "-i", vo_hq, "-b:a", "192k", vo_mp3], check=True)

        sfx_raw = os.path.join(tmp, "sfx_raw.wav")
        sfx_hp = os.path.join(tmp, "sfx_hp.wav")
        save_wav(sfx_raw, render_sfx(tl_path, sfx_dir, end), 1)
        subprocess.run([ffmpeg, "-y", "-v", "error", "-i", sfx_raw, "-af", "highpass=f=75", "-ar", str(SR), "-ac", "1", "-c:a", "pcm_s16le", sfx_hp], check=True)
        sfx_clean = load_pcm(ffmpeg, sfx_hp, 1)[:end]

        vo = load_pcm(ffmpeg, vo_hq, 1)
        vo = np.pad(vo, (0, max(0, end - len(vo))))[:end]
        center = vo + sfx_clean
        fade = int(0.5 * SR)
        center[-fade:] *= np.linspace(1.0, 0.0, fade) ** 2

        if args.skip_bgm or not bgm_path:
            out_st = np.column_stack([center, center])
        else:
            bgm_pocket = os.path.join(tmp, "bgm_pocket.wav")
            subprocess.run(
                [ffmpeg, "-y", "-v", "error", "-i", bgm_path, "-af", "highpass=f=45,equalizer=f=2200:t=q:w=0.7:g=-2.5", "-ar", str(SR), "-ac", "2", "-c:a", "pcm_s16le", bgm_pocket],
                check=True,
            )
            bgm_full = tile_bgm_with_crossfade(load_pcm(ffmpeg, bgm_pocket, 2), end)

            hop = 2400
            nb = end // hop
            rms = np.sqrt(np.mean(vo[:nb * hop].reshape(nb, hop) ** 2, axis=1) + 1e-12)
            active = (rms > 0.012).astype(np.float32)
            env = np.zeros_like(active)
            cur = 0.0
            for i, a in enumerate(active):
                cur = min(1.0, cur + 0.35) if a > cur else max(0.0, cur - 0.075)
                env[i] = cur
            env_s = np.interp(np.arange(end), np.arange(nb) * hop + hop * 0.5, env)
            g_bgm = (10.0 ** (-14.5 / 20.0)) * (1.0 - env_s) + (10.0 ** (-21.5 / 20.0)) * env_s
            g_bgm[:int(1.5 * SR)] *= np.linspace(0.0, 1.0, int(1.5 * SR))
            g_bgm[-int(2.5 * SR):] *= np.linspace(1.0, 0.0, int(2.5 * SR)) ** 2
            out_st = np.column_stack([center, center]) + bgm_full * g_bgm[:, None]

        raw_mix = os.path.join(tmp, "mix_pre_master.wav")
        pk = float(np.max(np.abs(out_st)))
        if pk > 0.90:
            out_st = out_st / pk * 0.90
        save_wav(raw_mix, out_st, 2)
        run_loudnorm_2pass(ffmpeg, raw_mix, mix_out, "anull", target_i=-14.5, target_tp=-1.2, target_lra=7.0, ch=2)

    print(f"master_audio OK -> {mix_out} ({round(end / SR, 2)}s)")


if __name__ == "__main__":
    main()
