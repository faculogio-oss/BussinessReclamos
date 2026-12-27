# Dónde quedamos

27 de diciembre de 2026. Leer esto al retomar en cualquier PC y actualizarlo al terminar cada sesión.

## Lo próximo

1. **Que el usuario vea los dos videos de prueba de ARCA (Santo y Cande)** y elija una voz o diga qué cambiar.
2. **Dejar listo ARCA** y poner la voz en el del banco. ARCA tiene que estar **antes del 1 de enero de 2027**.
3. **Hacer con el héroe** "Qué hacemos" (va fijado) y la boleta carísima. Después, los otros seis guiones.
4. **El usuario elige el nombre y crea Instagram.** Todo para cargar está en [paquete-instagram.md](redes/instagram/paquete-instagram.md).
5. **El 1 de enero,** comprobar que el servicio de ARCA funcione como dice el manual, antes de mandar los pasos a quien comente DÓLAR.

## La voz con ElevenLabs

- **27/12/2026:** el usuario conectó su cuenta gratis (10.000 créditos por mes; **no gastar plata real**). Entre cuatro muestras eligió dos: **Santo** (`CNBiCLtxaJJKQwl4Hq2q`) y **Cande** (`yFykvY9iSJewrANOC0cU`), modelo `eleven_v4`. Una locución de 30 segundos cuesta unos 440 créditos.
- **Cómo se hace en la nube:** se genera la locución entera de un tirón, sin pausas agregadas, y se guarda como `redes/maquina/voces/arca-30-santo.mp3`. Al lado va `arca-30-santo.json`: la lista de segundos en que empieza cada palabra, que ElevenLabs devuelve con el audio. Después, `node redes/maquina/producir-nube.js arca-30 santo`. Los dibujos siguen a la palabra exacta.
- El plan gratis sirve para **probar voces**, pero no incluye licencia comercial. Para los videos del negocio hace falta el plan pago más barato (figuraba a 1 dólar el primer mes y después 6). Revisarlo en su página antes de publicar.
- **En Windows, sin el .json:** alcanza con **un solo audio por video**, con dos segundos de silencio entre frase y frase. Se guarda como `redes/maquina/voces/arca-30.mp3` o `seguro-banco.mp3` y el generador corta las frases solo.
- La carpeta `voces` no se sube al repo. Si el audio se baja en una PC, hay que copiarlo a la otra.

## Estado de los videos

| Video | Dibujos | Voz |
| --- | --- | --- |
| ARCA (`arca-30`) | Listos, con el héroe de la lupa | De prueba, con Santo y con Cande |
| Seguro no pedido (`seguro-banco`) | Listos, con el héroe de la lupa | Falta |
| Boleta carísima (`boleta-luz`) | Versión vieja, con texto y sin héroe | Falta |
| Los otros siete | Solo el guion | Falta |

## Qué no está en el repo

- **Los MP4** (unos 30 MB cada uno, los de prueba se le mandaron al usuario por el chat). Se rehacen en Windows con `bash redes/maquina/producir.sh arca-30`. Si no hay audio, antes hay que correr `voz-provisoria.ps1 arca-30`, que solo mide los tiempos.
- **Las conversaciones de Claude.** Cada PC tiene las suyas: lo importante queda en este archivo y en `CLAUDE.md`.
