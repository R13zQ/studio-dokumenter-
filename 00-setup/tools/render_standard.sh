#!/usr/bin/env bash
# usage: render_standard.sh <CompId> <out.mp4> <mix.wav> [target_mib=18.6] [chunk_seconds=300] [scale=0.5]
# Standardized <1h build/render + <=20 MB output + high-quality stereo AAC audio:
# - Preserves ALL per-frame Remotion effects (WorldCam motion blur, CountryFocus feGaussianBlur, FilmLayer grain)
# - Bundles once, renders 300s chunks at 15fps and scale=0.5 (960x540)
# - Joins & 2-pass H.264 encodes (854x480, -preset fast) + stereo AAC ABR (-aac_coder nmr -aac_rc abr -b:a 76k -ac 2)
#   to keep total file size strictly <= 20 MB (default target 18.6 MiB ~ 19.5 MB). Run from 00-setup/engine.
set -e
C="$1"; OUT="$2"; MIX="$3"; T_MIB="${4:-18.6}"; CH="${5:-300}"; SC="${6:-0.5}"
S="$(cd "$(dirname "$0")/.." && pwd)"; [ -d "$S/bin" ] && export PATH="$S/bin:$PATH"
D="$(dirname "$OUT")/.chunks_${C}_std"; mkdir -p "$D"; BND="$D/bundle"
npx remotion bundle src/index.ts --out-dir "$BND" --log=error
COMP_LINE=$(npx remotion compositions "$BND" 2>/dev/null | awk -v c="$C" '$1==c{print $2" "$4}')
FPS=$(echo "$COMP_LINE" | awk '{print $1}'); TOTAL=$(echo "$COMP_LINE" | awk '{print $2}')
[ -z "$TOTAL" ] && { echo "composition $C not found"; exit 1; }
: > "$D/list.txt"; n=$((CH*FPS)); i=0; s=0
while [ $s -lt $TOTAL ]; do
  e=$((s+n-1)); [ $e -ge $TOTAL ] && e=$((TOTAL-1))
  f="$D/part_$(printf %03d $i).mp4"
  if [ ! -s "$f" ]; then
    echo "chunk $i: frames $s-$e (${FPS}fps, scale=$SC)"
    C_PROCS=$(nproc 2>/dev/null || echo 4); [ "$C_PROCS" -gt 4 ] && C_PROCS=4
    npx remotion render "$BND" "$C" "$f" --frames=$s-$e --scale=$SC --concurrency=$C_PROCS --crf=22 --muted --log=error
  fi
  echo "file '$(basename "$f")'" >> "$D/list.txt"
  s=$((e+1)); i=$((i+1))
done
RAW="$D/joined_muted.mp4"
ffmpeg -y -v error -f concat -safe 0 -i "$D/list.txt" -c copy "$RAW"
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$RAW")
read -r V_KBPS A_KBPS V_SCALE <<EOF
$(python3 -c "
dur=float('$DUR'); t_bits=float('$T_MIB')*1048576*8*0.975
tot_kbps=int(t_bits/(dur*1000))
a_kbps=76 if tot_kbps>=124 else (64 if tot_kbps>=105 else 48)
v_kbps=max(36, tot_kbps-a_kbps)
sc='640:360' if v_kbps<48 else '854:480'
print(v_kbps, a_kbps, sc)
")
EOF
echo "2-pass encode: dur=${DUR}s -> ${V_SCALE}, video=${V_KBPS}k, stereo audio=${A_KBPS}k (target <= ${T_MIB} MiB)"
PASSLOG="$D/ffpass"
NULDEV="/dev/null"; [ "${OS:-}" = "Windows_NT" ] && NULDEV="NUL"
ffmpeg -y -v error -i "$RAW" -vf "scale=${V_SCALE}:flags=lanczos" -c:v libx264 -b:v "${V_KBPS}k" -preset fast -pix_fmt yuv420p -g $((FPS*10)) -pass 1 -passlogfile "$PASSLOG" -an -f mp4 "$NULDEV"
ffmpeg -y -v error -i "$RAW" -i "$MIX" -map 0:v:0 -map 1:a:0 -vf "scale=${V_SCALE}:flags=lanczos" -c:v libx264 -b:v "${V_KBPS}k" -preset fast -pix_fmt yuv420p -g $((FPS*10)) -pass 2 -passlogfile "$PASSLOG" -c:a aac -aac_coder nmr -aac_rc abr -b:a "${A_KBPS}k" -ac 2 -shortest -movflags +faststart "$OUT"
SZ=$(python3 -c "import os; print(round(os.path.getsize('$OUT')/1048576, 2))")
echo "DONE -> $OUT (${DUR}s, ${SZ} MiB)"
