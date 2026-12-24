#!/bin/bash
# Uso: bash redes/maquina/producir.sh seguro-banco [otro-guion ...]   (HOJA=1 hace solo la hoja de control; FOTO=3.5 guarda ese segundo en tamaño real)
cd "$(dirname "$0")" || exit 1
E="/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe"; P=$(mktemp -d); OUT=../videos; mkdir -p "$OUT"
for v in "$@"; do
  # A veces Edge se traba al cerrar el archivo: si pasan 4 minutos se corta y se reintenta
  for intento in 1 2 3; do
    PORT=$((20000+RANDOM%20000)); timeout -k 5 240 perl servidor.pl $PORT "$OUT" & S=$!; sleep 1
    "$E" --headless=new --no-first-run --disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --autoplay-policy=no-user-gesture-required --user-data-dir="$(cygpath -w "$P")\\$v$intento" "http://127.0.0.1:$PORT/index.html?v=$v${HOJA:+&hoja}${FOTO:+&foto=$FOTO}${T:+&t=$T}" >/dev/null 2>&1 & B=$!
    wait $S; R=$?; kill $B 2>/dev/null
    powershell.exe -NoProfile -ExecutionPolicy Bypass -File cerrar-edge.ps1 "$(basename "$P")" </dev/null
    [ $R -eq 0 ] && break
    [ $R -eq 1 ] && break
    echo "sin respuesta, intento $intento de 3"
  done
done
true
