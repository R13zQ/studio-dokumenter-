#!/usr/bin/env python3
"""Cloud render orchestrator for RANAsVFX Documentary Studio (GitHub Actions / Linux).

Syncs project assets from Google Drive ('Anti Gravity Cloud') via rclone,
prepares VO/audio mix if missing, isolates Root.tsx to the target composition,
runs render_standard.sh (<= 20 MB, 15 fps, stereo AAC), and uploads final
deliverables back to Google Drive.
"""
from __future__ import annotations

import argparse
import base64
import contextlib
import json
import os
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path
from typing import Iterator

BANNED_BGM_TOKENS = ("legacy", "travelling", "symphony", "infraction", "inaudio", "invisible_light")
ROOT_TSX_REL = Path("00-setup/engine/src/Root.tsx")


def slug_to_pascal(slug: str) -> str:
    return "".join(part.capitalize() for part in re.split(r"[^a-zA-Z0-9]+", slug) if part)


def run_cmd(cmd: list[str], cwd: Path | None = None, dry_run: bool = False) -> None:
    print(f"+ {' '.join(cmd)}" + (f"  [cwd={cwd}]" if cwd else ""))
    if not dry_run:
        subprocess.run(cmd, cwd=str(cwd) if cwd else None, check=True)


def detect_rclone_conf(tmp_dir: Path) -> Path | None:
    b64 = os.environ.get("RCLONE_CONF_B64", "").strip()
    if b64:
        conf = tmp_dir / "rclone.conf"
        conf.write_bytes(base64.b64decode(b64))
        return conf
    for candidate in [
        Path.home() / ".config" / "rclone" / "rclone.conf",
        Path(os.environ.get("APPDATA", "")) / "rclone" / "rclone.conf",
    ]:
        if candidate.is_file():
            return candidate
    return None


def detect_rclone_remote(conf_path: Path) -> str:
    explicit = os.environ.get("RCLONE_REMOTE", "").strip().rstrip(":")
    if explicit:
        return explicit
    out = subprocess.check_output(
        ["rclone", "--config", str(conf_path), "listremotes"],
        text=True,
    )
    remotes = [line.strip().rstrip(":") for line in out.splitlines() if line.strip()]
    if not remotes:
        raise RuntimeError("rclone.conf tidak memiliki remote yang aktif.")
    return "gdrive" if "gdrive" in remotes else remotes[0]


def copy_tree_merge(src: Path, dst: Path) -> None:
    if not src.exists():
        return
    dst.mkdir(parents=True, exist_ok=True)
    for item in src.iterdir():
        target = dst / item.name
        if item.is_dir():
            copy_tree_merge(item, target)
        else:
            shutil.copy2(item, target)


def pull_from_gdrive(
    remote: str, gdrive_root: str, gdrive_folder: str, pack_root: Path, slug: str, conf_path: Path, dry_run: bool
) -> None:
    src_uri = f"{remote}:{gdrive_root}/{gdrive_folder}"
    with tempfile.TemporaryDirectory() as stage_str:
        stage = Path(stage_str)
        cmd = [
            "rclone", "--config", str(conf_path), "copy", src_uri, str(stage),
            "--exclude", "exports/**", "--exclude", "*.mp4", "--transfers", "4",
        ]
        run_cmd(cmd, dry_run=dry_run)
        if dry_run:
            return

        src_dir = pack_root / "00-setup" / "engine" / "src" / "videos" / slug
        pub_dir = pack_root / "00-setup" / "engine" / "public" / slug
        vid_dir = pack_root / "02-videos" / slug

        copy_tree_merge(stage / "src", src_dir)
        copy_tree_merge(stage / "public", pub_dir)
        copy_tree_merge(stage / "02-videos", vid_dir)

        for sub in ("vo", "bgm", "assets_raw", "prints"):
            if (stage / sub).is_dir():
                copy_tree_merge(stage / sub, vid_dir / sub)
        for fname in ("story.json", "timeline.json", "captions.json", "map.json", "Video.tsx", "ChapterWorld.tsx", "RunningText.tsx"):
            if (stage / fname).is_file():
                src_dir.mkdir(parents=True, exist_ok=True)
                shutil.copy2(stage / fname, src_dir / fname)
        for fname in ("script.md", "script_spoken.txt", "credits.txt", "assets.md"):
            if (stage / fname).is_file():
                vid_dir.mkdir(parents=True, exist_ok=True)
                shutil.copy2(stage / fname, vid_dir / fname)
        if (stage / "mix.wav").is_file():
            pub_dir.mkdir(parents=True, exist_ok=True)
            shutil.copy2(stage / "mix.wav", pub_dir / "mix.wav")


def is_banned_bgm(name: str) -> bool:
    low = name.lower()
    return any(tok in low for tok in BANNED_BGM_TOKENS)


def prepare_audio_if_needed(pack_root: Path, slug: str, dry_run: bool) -> None:
    mix_wav = pack_root / "00-setup" / "engine" / "public" / slug / "mix.wav"
    if mix_wav.is_file() and mix_wav.stat().st_size > 1024:
        print(f"[audio] Menggunakan mix.wav yang sudah tersedia: {mix_wav}")
        return

    vid_dir = pack_root / "02-videos" / slug
    vo_dir = vid_dir / "vo"
    trimmed_wav = vo_dir / "voiceover-trimmed.wav"
    if not trimmed_wav.is_file():
        raw_candidates = sorted(
            [p for p in vo_dir.glob("*") if p.suffix.lower() in (".mp3", ".wav", ".m4a") and "voiceover-trimmed" not in p.name]
        ) if vo_dir.is_dir() else []
        if not raw_candidates:
            raise FileNotFoundError(f"mix.wav dan file VO mentah tidak ditemukan untuk slug '{slug}'.")
        trim_script = pack_root / "00-setup" / "tools" / "voice" / "trim.py"
        run_cmd([sys.executable, str(trim_script), str(raw_candidates[0]), str(vo_dir)], dry_run=dry_run)

    bgm_dir = vid_dir / "bgm"
    safe_bgms = []
    if bgm_dir.is_dir():
        for p in sorted(bgm_dir.glob("*")):
            if p.suffix.lower() in (".mp3", ".wav") and not is_banned_bgm(p.name):
                safe_bgms.append(p)
            elif p.suffix.lower() in (".mp3", ".wav"):
                print(f"[audio] Melewati BGM terlarang (Content ID): {p.name}")

    master_script = pack_root / "00-setup" / "tools" / "master_audio.py"
    cmd = [sys.executable, str(master_script), "--slug", slug, "--vo", str(trimmed_wav)]
    if safe_bgms:
        cmd.extend(["--bgm", str(safe_bgms[0])])
    else:
        cmd.append("--skip-bgm")
    run_cmd(cmd, dry_run=dry_run)


def resolve_comp_meta(pack_root: Path, slug: str, explicit_comp: str | None) -> tuple[str, str, int, int]:
    src_dir = pack_root / "00-setup" / "engine" / "src" / "videos" / slug
    video_tsx = src_dir / "Video.tsx"
    if not video_tsx.is_file():
        raise FileNotFoundError(f"Video.tsx tidak ditemukan: {video_tsx}")

    tsx_text = video_tsx.read_text(encoding="utf-8")
    m = re.search(r"export\s+(?:const|function)\s+([A-Za-z0-9_]+)", tsx_text)
    export_symbol = m.group(1) if m else f"{slug_to_pascal(slug)}Video"
    comp_id = explicit_comp or (export_symbol[:-5] if export_symbol.endswith("Video") else slug_to_pascal(slug))

    fps, duration = 15, 0.0
    for meta_name in ("timeline.json", "story.json"):
        meta_path = src_dir / meta_name
        if meta_path.is_file():
            data = json.loads(meta_path.read_text(encoding="utf-8"))
            fps = int(data.get("fps", fps))
            duration = float(data.get("duration", duration))
            if duration > 0:
                break
    if duration <= 0:
        raise ValueError(f"Durasi video tidak ditemukan di timeline.json/story.json milik '{slug}'.")

    frames = max(1, round(duration * fps))
    return comp_id, export_symbol, fps, frames


@contextlib.contextmanager
def scoped_root_tsx(pack_root: Path, slug: str, comp_id: str, export_symbol: str, fps: int, frames: int) -> Iterator[None]:
    root_tsx = pack_root / ROOT_TSX_REL
    backup = root_tsx.read_text(encoding="utf-8")
    scoped = (
        'import React from "react";\n'
        'import { Composition } from "remotion";\n'
        'import { SelfTest } from "./selftest/SelfTest";\n'
        f'import {{ {export_symbol} }} from "./videos/{slug}/Video";\n\n'
        "export const Root: React.FC = () => (\n"
        "  <>\n"
        '    <Composition id="SelfTest" component={SelfTest} width={1920} height={1080} fps={30} durationInFrames={120} />\n'
        f'    <Composition id="{comp_id}" component={{{export_symbol}}} width={{1920}} height={{1080}} fps={{{fps}}} durationInFrames={{{frames}}} />\n'
        "  </>\n"
        ");\n"
    )
    try:
        root_tsx.write_text(scoped, encoding="utf-8")
        yield
    finally:
        root_tsx.write_text(backup, encoding="utf-8")


def collect_exports(pack_root: Path, slug: str) -> list[Path]:
    exp_dir = pack_root / "99-exports"
    exp_dir.mkdir(parents=True, exist_ok=True)
    credits_src = pack_root / "02-videos" / slug / "credits.txt"
    credits_dst = exp_dir / f"{slug}-credits.txt"
    if credits_src.is_file() and not credits_dst.is_file():
        shutil.copy2(credits_src, credits_dst)

    candidates = [
        exp_dir / f"{slug}.mp4",
        exp_dir / f"{slug}-voiceover-trimmed.mp3",
        exp_dir / f"{slug}-credits.txt",
    ]
    return [p for p in candidates if p.is_file()]


def push_to_gdrive(
    files: list[Path], remote: str, gdrive_root: str, gdrive_folder: str, conf_path: Path, dry_run: bool
) -> None:
    targets = [
        f"{remote}:{gdrive_root}/{gdrive_folder}/exports",
        f"{remote}:{gdrive_root}/99-exports",
    ]
    for f in files:
        for dst in targets:
            run_cmd(["rclone", "--config", str(conf_path), "copy", str(f), dst], dry_run=dry_run)


def main() -> None:
    ap = argparse.ArgumentParser(description="Cloud render worker for RANAsVFX studio")
    ap.add_argument("--slug", required=True, help="Video slug, misal: kh-abdurrahman-wahid-gusdur")
    ap.add_argument("--comp-id", default="", help="Opsional Composition ID Remotion (default: PascalCase slug)")
    ap.add_argument("--gdrive-root", default=os.environ.get("GDRIVE_ROOT", "Anti Gravity Cloud"))
    ap.add_argument("--gdrive-folder", default="", help="Subfolder di dalam Google Drive root (default: <slug>)")
    ap.add_argument("--target-mib", type=float, default=18.6, help="Target ukuran MP4 dalam MiB (default: 18.6)")
    ap.add_argument("--skip-rclone", action="store_true", help="Lewati sync Google Drive")
    ap.add_argument("--skip-upload", action="store_true", help="Lewati upload hasil ke Google Drive")
    ap.add_argument("--dry-run", action="store_true", help="Validasi jalur & perintah tanpa menjalankan render")
    args = ap.parse_args()

    pack_root = Path(__file__).resolve().parents[3]
    gdrive_folder = args.gdrive_folder or args.slug

    with tempfile.TemporaryDirectory() as tmp_str:
        tmp_dir = Path(tmp_str)
        conf_path = None if args.skip_rclone else detect_rclone_conf(tmp_dir)
        remote = detect_rclone_remote(conf_path) if conf_path else ""

        if conf_path and remote:
            pull_from_gdrive(remote, args.gdrive_root, gdrive_folder, pack_root, args.slug, conf_path, args.dry_run)
        elif not args.skip_rclone:
            print("[info] rclone.conf / RCLONE_CONF_B64 tidak ditemukan; menggunakan file lokal/repo saja.")

        prepare_audio_if_needed(pack_root, args.slug, args.dry_run)
        comp_id, export_symbol, fps, frames = resolve_comp_meta(pack_root, args.slug, args.comp_id or None)

        mix_rel = f"public/{args.slug}/mix.wav"
        mix_abs = pack_root / "00-setup" / "engine" / mix_rel
        if not mix_abs.is_file() and not args.dry_run:
            raise FileNotFoundError(f"mix.wav belum tersedia: {mix_abs}")

        engine_dir = pack_root / "00-setup" / "engine"
        out_rel = f"../../99-exports/{args.slug}.mp4"
        render_sh = pack_root / "00-setup" / "tools" / "render_standard.sh"
        (pack_root / "99-exports").mkdir(parents=True, exist_ok=True)

        with scoped_root_tsx(pack_root, args.slug, comp_id, export_symbol, fps, frames):
            run_cmd(
                ["bash", str(render_sh), comp_id, out_rel, mix_rel, str(args.target_mib), "300", "0.5"],
                cwd=engine_dir,
                dry_run=args.dry_run,
            )

        exports = collect_exports(pack_root, args.slug)
        mp4_path = pack_root / "99-exports" / f"{args.slug}.mp4"
        if mp4_path.is_file():
            mb = mp4_path.stat().st_size / 1_000_000
            mib = mp4_path.stat().st_size / (1024 * 1024)
            print(f"[done] MP4 final: {mp4_path} ({mib:.2f} MiB / {mb:.2f} MB)")

        if conf_path and remote and not args.skip_upload and exports:
            push_to_gdrive(exports, remote, args.gdrive_root, gdrive_folder, conf_path, args.dry_run)


if __name__ == "__main__":
    main()
