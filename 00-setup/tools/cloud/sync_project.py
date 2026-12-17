#!/usr/bin/env python3
"""Helper untuk mengunggah folder proyek 1 video ke Google Drive ('Anti Gravity Cloud')."""
from __future__ import annotations

import argparse
import os
import subprocess
import sys
from pathlib import Path


def run_copy(src: Path, dst: str, dry_run: bool) -> None:
    if not src.exists():
        return
    cmd = ["rclone", "copy", str(src), dst, "--transfers", "4", "--progress"]
    print("+", " ".join(cmd))
    if not dry_run:
        subprocess.run(cmd, check=True)


def main() -> None:
    ap = argparse.ArgumentParser(description="Upload proyek dokumenter ke Anti Gravity Cloud (Google Drive)")
    ap.add_argument("--slug", required=True, help="Slug proyek, misal: kh-abdurrahman-wahid-gusdur")
    ap.add_argument("--remote", default=os.environ.get("RCLONE_REMOTE", "gdrive"))
    ap.add_argument("--gdrive-root", default=os.environ.get("GDRIVE_ROOT", "Anti Gravity Cloud"))
    ap.add_argument("--gdrive-folder", default="")
    ap.add_argument("--include-raw", action="store_true", help="Ikut unggah 02-videos/<slug> (VO/BGM/assets_raw)")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    pack_root = Path(__file__).resolve().parents[3]
    folder = args.gdrive_folder or args.slug
    base_dst = f"{args.remote}:{args.gdrive_root}/{folder}"

    src_dir = pack_root / "00-setup" / "engine" / "src" / "videos" / args.slug
    pub_dir = pack_root / "00-setup" / "engine" / "public" / args.slug
    if not src_dir.is_dir():
        print(f"Folder sumber tidak ditemukan: {src_dir}", file=sys.stderr)
        sys.exit(1)

    run_copy(src_dir, f"{base_dst}/src", args.dry_run)
    run_copy(pub_dir, f"{base_dst}/public", args.dry_run)

    if args.include_raw:
        vid_dir = pack_root / "02-videos" / args.slug
        run_copy(vid_dir, f"{base_dst}/02-videos", args.dry_run)


if __name__ == "__main__":
    main()
