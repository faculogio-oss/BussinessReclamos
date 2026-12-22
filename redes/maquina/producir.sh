#!/bin/bash
# Uso: bash redes/maquina/producir.sh seguro-banco [otro-guion ...]   (HOJA=1 hace solo la hoja de control)
cd "$(dirname "$0")" || exit 1
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; P=$(mktemp -d); OUT=../videos; mkdir -p "$OUT"
for v in "$@"; do
  PORT=$((20000+RANDOM%20000)); perl servidor.pl $PORT "$OUT" & S=$!; sleep 1
  "$E" --headless=new --no-first-run --autoplay-policy=no-user-gesture-required --user-data-dir="$(cygpath -w "$P")\\$v" "http://127.0.0.1:$PORT/index.html?v=$v${HOJA:+&hoja}${T:+&t=$T}" >/dev/null 2>&1 & B=$!
  wait $S; kill $B 2>/dev/null
done
