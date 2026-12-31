# Técnica

## Qué hace falta

Blender 4.5 (`BLENDER`), Python con numpy, scipy y Pillow, ffmpeg y Playwright. La silueta usa los cuerpos libres de Blender Studio: `https://download.blender.org/demo/asset-bundles/human-base-meshes/` (`HUMANO` apunta al `.blend`).

## Comandos

```bash
K=.claude/skills/video-realista/scripts; V=redes/realista/mi-video; O=/ruta/de/trabajo
python $K/voz.py $V/guion.json $O/voz.wav            # voz.json trae el segundo de cada palabra
node $K/papeles.js $V/papeles.html $O/papeles        # con NODE_PATH=$(npm root -g)
export BLENDER=... PAPELES=$O/papeles HUMANO=...
$BLENDER -b -P $V/escena.py -- plano $O/fijas --cuadros 50 --ancho 360 --muestras 12
$K/render.sh $V $O/borrador 216 5                    # borrador en movimiento
$K/render.sh $V $O/final 810 10                      # final, en segundo plano
python $K/sonido.py $V/sonidos.json $O/voz.wav $O/banda.wav
python $K/montaje.py $O/final $V/subtitulos.json $O/banda.wav salida.mp4   # --rapido para el borrador
```

## Archivos de un video

`guion.json` (tomas y cortes de voz), `papeles.html`, `planos.json` (cuadro inicial y final de cada plano), `escena.py`, `sonidos.json`, `subtitulos.json`. Las grabaciones y los videos terminados no se suben al repo público.

## Tiempos y tamaño

Sin placa de video, con 4 núcleos: a 810 px y 10 muestras, alrededor de un minuto por cuadro y núcleo. Un video de 40 segundos lleva entre 4 y 5 horas. El fijo por cuadro es de unos 4 segundos, así que el borrador a 216 px tarda unos 20 minutos. Un proceso por núcleo rinde más que uno solo con todos.

## Voz

ElevenLabs, voz Santo (o Cande), modelo `eleven_v4`, siempre estimando antes el costo y sin pagar. Las tomas viejas sirven de archivo: se pueden unir frases si son de la misma voz y tono parecido. Pedir la frase suelta con puntuación clara y sin indicaciones teatrales.

## Fallas conocidas

- **La lupa achica:** normales hacia adentro. `torno` ya las corrige.
- **Agujeros en una hoja:** otra hoja la atraviesa; bajar la de atrás.
- **Tinta como plastilina:** ancho excesivo o sin pasar `papel=` a `escribir`.
- **Una tipografía sale distinta en la imagen:** el navegador no la tiene; mirar los PNG antes de usarlos.
- **Cuadros faltantes:** volver a correr `render.sh`, saltea los hechos.
- **Se cambió un plano ya hecho:** borrar solo sus cuadros y correr `render.sh` con el nombre del plano.
