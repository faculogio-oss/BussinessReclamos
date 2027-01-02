---
name: video-realista
description: Crea reels y videos verticales realistas de estilo documental (mesa de investigación, papeles, lupa de vidrio, luz de cine) para cualquier negocio, con guion, imagen 3D fotorrealista, voz, subtítulos y sonido. Usar siempre que se pida un video, reel, short, TikTok, anuncio animado, "otro video", "rehacé el video", un guion para redes o mejorar la calidad de un video, aunque no se nombre el estilo ni la skill; también para sumar un caso nuevo de la serie del detective o armar videos de otro negocio.
---

# Video realista

Un buen video explica **una sola cosa verdadera** con **objetos reales filmados como cine**. La gente cree lo que reconoce: un resumen de tarjeta con el renglón exacto convence más que cualquier personaje. Por eso acá no hay mascotas, metáforas de fantasía ni colores de fiesta.

## Qué se rechazó y por qué

El dueño descartó una serie entera de dibujos 3D. Sus motivos son la vara para todo lo que se haga:

| Dijo | Qué hacer |
|---|---|
| "Demasiados colores" | Madera oscura, papel, negro y **un solo acento** (rojo). El acento marca siempre el dato importante |
| "Que un detective encuentre un bicho no es coherente" | El detective es una actitud: mirar de cerca, encontrar el renglón, mostrar la prueba. Nada pasa en pantalla que no pueda pasar sobre un escritorio |
| "Más explicativas, sin tanta historia ficticia" | Cada plano contesta una pregunta del que mira: qué es, dónde está, cuánto, quién la tiene, quién puede, cuándo, cómo |
| "Ejemplos reales de cosas reales" | El documento, el nombre exacto del cargo, la norma, la cifra con fuente, la pantalla del trámite |
| "Mejores animaciones" | Movimientos de cámara lentos con peso y foco; se anima lo que pasa de verdad (tinta, papel, lupa, hoja que se arranca) |

## Recorrido

No saltear pasos: cada uno evita rehacer horas de cómputo del siguiente.

1. **Hechos.** Buscar en la fuente de verdad del negocio (en este repo, `manual-reclamos-sin-abogado.md`) y confirmar lo que va a leerse en pantalla. Anotar la fuente de cada cifra. Lo que no se pueda confirmar no entra.
2. **Guion.** Leer `references/guion.md`. Entre 30 y 45 segundos, una idea.
3. **Voz.** `scripts/voz.py` corta y une tomas y deja el segundo exacto de cada palabra. La imagen se ajusta a la voz, nunca al revés.
4. **Plan de planos.** Un renglón por plano: segundo de entrada, qué pregunta contesta, qué objeto real se ve, qué se mueve. Leer `references/planos.md`.
5. **Papeles.** Los documentos se diseñan en HTML y `scripts/papeles.js` los convierte en imagen. Las cuentas del papel tienen que cerrar: alguien va a pausar.
6. **Escena.** `escena.py` importa `scripts/estudio.py` y define una función por plano. Leer `references/imagen.md`.
7. **Pruebas fijas.** Un cuadro por plano a 360 px. Mirarlos uno por uno contra la lista de abajo y corregir **antes** de seguir.
8. **Borrador en movimiento** a 216 px, con voz y subtítulos. Revisar ritmo, saltos y lectura.
9. **Render final** con `scripts/render.sh`, en segundo plano. Se puede cortar y retomar.
10. **Montaje y sonido.** `scripts/sonido.py` y `scripts/montaje.py`.
11. **Control.** La lista completa de abajo. Recién entonces se entrega.

Los comandos y tiempos están en `references/tecnica.md`. El ejemplo completo y aprobable está en `redes/realista/arca-linea/`: copiar esa carpeta es la forma más rápida de empezar otro video.

## Reglas de verdad

- Importes inventados: siempre con "Ejemplo ilustrativo" en pantalla. Pantallas de organismos: "Pantalla recreada", sin logos ni escudos.
- Sin marcas reales, testimonios inventados, personas reales, promesas de ganar ni fechas de pago.
- Los requisitos que dejan gente afuera se dicen en el video. Callarlos trae consultas que no sirven y enojo.
- Datos personales, claves y números de tarjeta: siempre tapados o evidentemente falsos.

## Control antes de entregar

Mirar cuadros a tamaño completo, no solo la tira de miniaturas.

**Se entiende**
- Sin sonido, se sigue la idea con imagen y subtítulos. Sin imagen, se sigue con la voz.
- Los dos primeros segundos dicen de qué trata y a quién le toca.
- El dato clave queda quieto y legible por lo menos un segundo.
- Ningún plano existe solo por lindo: tapar el plano y preguntarse qué se dejó de entender.

**Se ve real**
- Nada flota, se atraviesa ni se hunde. La tinta apoya sobre el papel.
- Ninguna herramienta se mueve sola a la vista: la lupa sale de cuadro por el mango; la tinta aparece sin lapicera.
- La lupa agranda. Si achica, las normales del vidrio están al revés.
- Un solo color de acento. Blancos apenas cálidos, no anaranjados.
- Hay zonas oscuras, desenfoque y texturas distintas en cada plano.

**Se ve bien en el teléfono**
- Lo importante está entre el 10 % y el 68 % de la altura; subtítulos alrededor del 70 %. Debajo del 80 % tapa Instagram.
- Subtítulos de una línea, hasta 28 letras, escritos como se leen ("$ 150.000", no "ciento cincuenta mil").
- El subtítulo no puede tapar un dato ni su fuente. Si coincide con un renglón, correr solo esa línea: tercer valor en `subtitulos.json`, en píxeles (`[18.9, "ARCA ya devolvió más de", -42]`). No hace falta volver a generar la imagen.

**Técnica**
- 1080 × 1920, 24 cuadros por segundo, entre −15 y −14 LUFS, pico por debajo de −1 dB.
- `ffmpeg freezedetect` sin congelados y cantidad de cuadros igual a la duración de la voz.
- La música acompaña por debajo: `"musica": 0.6` en `sonidos.json`. En 1 el dueño la sintió alta.
- Ninguna frase ni objeto con una fecha que vaya a vencer.
- Escuchar los empalmes de voz: sin palabras comidas ni saltos de volumen.

## Cambiar de negocio

Se conserva el método y la luz; cambian los objetos. Preguntarse: ¿qué papel, pantalla o cosa física tiene en la mano el cliente cuando aparece el problema? Ese objeto abre el video. ¿Qué detalle del objeto no ve? Eso muestra la lupa o el acercamiento. Definir una mesa (madera, mármol, chapa de taller), un acento que no choque con la marca y cinco objetos reales del rubro. El sombrero y la silueta son de la serie de reclamos; otro negocio necesita su propia presencia humana discreta.

## Aprender de cada video

Cuando el dueño corrige algo, corregir el video **y** agregar la regla con su motivo en el archivo que corresponda. Si contradice una regla vieja, borrar la vieja. Así no se repite el ida y vuelta.
