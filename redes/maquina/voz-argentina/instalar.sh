#!/bin/bash
# Prepara la prueba de voz argentina en ~/voz-argentina (baja unos 4 GB; no toca el resto de la PC). Correr con Git Bash.
# Motor: Chatterbox Multilingual, español latino (Resemble AI, licencia MIT).
# Referencias: hablantes argentinos de OpenSLR 61 (Google, CC BY-SA 4.0: hay que citar la fuente).
set -e
A=$(cd "$(dirname "$0")" && pwd); D=$(cygpath -m "$HOME")/voz-argentina; mkdir -p "$D"/{uv,ref,refs,m,out}; cd "$D"
curl -sSfL -o uv.zip https://github.com/astral-sh/uv/releases/latest/download/uv-x86_64-pc-windows-msvc.zip; /c/Windows/System32/tar.exe -xf uv.zip -C uv
export UV_PYTHON_INSTALL_DIR=$D/py UV_CACHE_DIR=$D/cache UV_NO_CONFIG=1
[ -d env ] || uv/uv.exe venv --python 3.11 env; uv/uv.exe pip install --python env/Scripts/python.exe chatterbox-tts==0.1.7 'setuptools<81'
L=https://huggingface.co/ResembleAI/Chatterbox-Multilingual-es-mx-latam/resolve/main; B=https://huggingface.co/ResembleAI/chatterbox/resolve/main
curl -SfL -C - --retry 5 -o m/t3_mtl23ls_v2.safetensors $L/t3_es_mx_latam.safetensors
curl -SfL -C - --retry 5 -o m/s3gen.pt $L/s3gen_v3.pt
curl -sSfL -o m/grapheme_mtl_merged_expanded_v1.json $L/grapheme_mtl_merged_expanded_v1.json
for f in ve.pt conds.pt Cangjie5_TC.json; do curl -sSfL -o m/$f $B/$f; done
for c in male female; do for o in 0 300 600 900 1200 1500; do curl -s -m 60 "https://datasets-server.huggingface.co/rows?dataset=ylacombe/google-argentinian-spanish&config=$c&split=train&offset=$o&length=100" -o ref/$c-$o.json; done; done
# Las tres frases más largas de cada hablante elegido
perl -MJSON::PP -e 'my %w=map{$_=>1}("male 2484","male 6136","male 8784","male 4310","male 9334","female 6136","female 610","female 7973","female 3853","female 1523");for my $f(glob"ref/*-*.json"){open F,"<:raw",$f;local $/;my $j=eval{decode_json(<F>)}or next;($c)=$f=~/ref\/(\w+)-/;for my $r(@{$j->{rows}}){$k="$c ".$r->{row}{speaker_id};push @{$h{$k}},[length $r->{row}{text},$r->{row}{audio}[0]{src}] if $w{$k}}}for my $k(keys%h){@x=sort{$b->[0]<=>$a->[0]}@{$h{$k}};$n=$k;$n=~s/ /-/;print "refs/$n-$_ $x[$_][1]\n" for 0..2}' | while read -r n u; do curl -sf -m 60 -o "$n.wav" "$u"; done
cp "$A/generar.py" "$A/parche.py" .; echo "Listo. Probar: cd ~/voz-argentina && env/Scripts/python.exe generar.py male-2484 female-6136"
