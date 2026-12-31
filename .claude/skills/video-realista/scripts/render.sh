#!/bin/bash
# render.sh carpeta_del_video salida ancho muestras [planos...]
# Reparte los planos en tandas, un proceso por núcleo. Si se corta, volver a correrlo: saltea los cuadros hechos.
# Necesita BLENDER, PAPELES (y HUMANO si hay persona) en el ambiente.
set -e; V=$1; O=$2; W=$3; M=$4; shift 4; T=${TANDA:-20}; N=${NUCLEOS:-$(nproc)}
export V O W M; mkdir -p "$O"
python3 - "$V/planos.json" "$T" "$@" <<'P' | xargs -P"$N" -L1 bash -c 'nice -n 5 "$BLENDER" -b -P "$V/escena.py" -- $0 "$O" --desde $1 --hasta $2 --ancho $W --muestras $M --hilos 1 2>&1 | grep -E "CUADRO|Error|line [0-9]+" || true'
import json,sys
d=json.load(open(sys.argv[1]));t=int(sys.argv[2])
for n,(a,b) in d.items():
    if len(sys.argv)>3 and n not in sys.argv[3:]: continue
    for i in range(0,b-a,t): print(n,i,min(b-a,i+t))
P
