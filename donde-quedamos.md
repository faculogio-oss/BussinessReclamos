# Dónde quedamos

26 de diciembre de 2026. Leer esto al retomar en cualquier PC y actualizarlo al terminar cada sesión.

## Lo próximo

1. **Que el usuario elija dos voces de ElevenLabs, una de hombre y una de mujer** (ver más abajo), y hacer un video de prueba con cada una. ElevenLabs queda como alternativa. Las ocho voces gratis que probamos en la PC no le gustaron: no volver a ofrecerlas.
2. **Poner esa voz** en los videos de ARCA y del banco. ARCA tiene que estar **antes del 1 de enero de 2027**.
3. **Hacer con el héroe** "Qué hacemos" (va fijado) y la boleta carísima. Después, los otros seis guiones.
4. **El usuario elige el nombre y crea Instagram.** Todo para cargar está en [paquete-instagram.md](redes/instagram/paquete-instagram.md).
5. **El 1 de enero,** comprobar que el servicio de ARCA funcione como dice el manual, antes de mandar los pasos a quien comente DÓLAR.

## La voz argentina gratis: en prueba

- El usuario mencionó Voicebox y "VoiceStudioX" (seguramente VoiceStudio). Los dos copian una voz a partir de unos segundos de audio; no traen una argentina lista.
- **Lo que se está probando:** Chatterbox en español latino (licencia MIT), uno de los motores de Voicebox, con grabaciones de argentinos de [OpenSLR 61](https://www.openslr.org/61/) como referencia (CC BY-SA 4.0: permite uso comercial y pide citar la fuente).
- **Estado (26/12/2026):** funciona. En una sesión en la nube se generaron diez voces y se le mandaron cuatro al usuario: `hombre-1` (male-2484), `hombre-2` (male-6136), `mujer-1` (female-1523) y `mujer-2` (female-610). **Falta que elija.** Sin placa de video, cada minuto de audio tarda unos 5.
- **Los audios no están en el repo.** Se rehacen con `generar.py` y el código de la voz; puede haber diferencias entre una PC y otra.
- **Para hacerlo en Windows:** `bash redes/maquina/voz-argentina/instalar.sh` y después `generar.py`. Se corrigieron dos fallas, pero el instalador de Windows sigue sin probarse entero.
- **En la nube:** el entorno "Default" ya tiene habilitados Hugging Face y OpenSLR.
- **Descartadas por licencia no comercial:** el LoRA argentino de Qwen3-TTS (`0xlean`) y OmniVoice.

## La voz con ElevenLabs

- **27/12/2026:** el usuario conectó su cuenta gratis (10.000 créditos por mes; **no gastar plata real**). Se le mandaron cuatro muestras, modelo `eleven_v4`: Santo (`CNBiCLtxaJJKQwl4Hq2q`), Juanchi (`CzkPDbeaChfMe9viILX7`), Cande (`yFykvY9iSJewrANOC0cU`) y Carolina (`0LdgqX7HWxqwl7GGMBS4`). **Falta que elija una de hombre y una de mujer.**
- El plan gratis sirve para **probar voces**, pero no incluye licencia comercial. Para los videos del negocio hace falta el plan pago más barato (figuraba a 1 dólar el primer mes y después 6). Revisarlo en su página antes de publicar.
- Alcanza con **un solo audio por video**, con dos segundos de silencio entre frase y frase. Se guarda como `redes/maquina/voces/arca-30.mp3` o `seguro-banco.mp3` y el generador corta las frases solo.
- La carpeta `voces` no se sube al repo. Si el audio se baja en una PC, hay que copiarlo a la otra.

## Estado de los videos

| Video | Dibujos | Voz |
| --- | --- | --- |
| ARCA (`arca-30`) | Listos, con el héroe de la lupa | Falta |
| Seguro no pedido (`seguro-banco`) | Listos, con el héroe de la lupa | Falta |
| Boleta carísima (`boleta-luz`) | Versión vieja, con texto y sin héroe | Falta |
| Los otros siete | Solo el guion | Falta |

## Qué no está en el repo

- **Los MP4** (unos 30 MB cada uno, todavía sin voz). Se rehacen en cualquier PC con `bash redes/maquina/producir.sh arca-30`. Si no hay audio, antes hay que correr `voz-provisoria.ps1 arca-30`, que solo mide los tiempos.
- **Las conversaciones de Claude.** Cada PC tiene las suyas: lo importante queda en este archivo y en `CLAUDE.md`.
