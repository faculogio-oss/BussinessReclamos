# Dónde quedamos

2 de enero de 2027. Leer esto al retomar en cualquier PC y actualizarlo al terminar cada sesión.

## Lo próximo

1. **Cambio de rumbo (31/12): videos realistas.** El usuario descartó toda la serie de dibujos. Se rehízo uno desde cero, **La línea** (ARCA, percepción del 30 %, 40 segundos), en `redes/realista/arca-linea/`. Terminado y enviado el 31/12 (1080 x 1920, unas 5 horas de generación). **Opinión del 2/1:** pidió voz más misteriosa, música más baja y sacar "desde el 1 de enero". Segunda versión: 38 segundos, sin el almanaque, música un 40 % más baja y la voz de Santo agravada como solución provisoria.
   - **Voz nueva:** se le mandaron muestras de Octavio (`YmwwQQdY9i3i0hBWn1SD`, la recomendada), Kadrath (`85ilFs2t5qHaaSGUtLFW`) y Juanma (`N6aRe3hk1YqaHDtQpTAH`). **Falta que elija.** Se graba cuando se renueven los créditos gratis, el 26/1; los planos hay que volver a ajustarlos a esa toma.
   - Guion para grabar de un tirón: "¿Compraste en dólares con la tarjeta en 2026? Te cobraron un treinta por ciento extra. Abrí tu resumen. Buscá esta línea: DB, RG, cincuenta y seis diecisiete. Ahí está: percepción. Si gastaste quinientos mil pesos, son ciento cincuenta mil. ¿Y quién tiene esa plata? ARCA. Ya devolvió más de doscientos mil millones de pesos. La podés pedir de vuelta si pagaste en pesos, y no estás inscripto en Ganancias ni en Bienes Personales. Y ya se puede: entrás con tu clave fiscal a Devolución de Percepciones, y pedís mes por mes. La clave la ponés vos. Los pasos te los paso yo. Comentá dólar, y te los mando."
2. **Skill `video-realista`** creada en `.claude/skills/`: guion, planos, luz, sonido, control y programas. Cada corrección del usuario se suma ahí.
3. **Cuando apruebe:** hacer los demás nichos igual hasta llegar a diez, y actualizar la ficha de videos del mapa. **Créditos de voz agotados** hasta el 26/1/2027: antes solo se puede reusar tomas guardadas.
4. **El usuario elige el nombre y crea Instagram.** Todo para cargar está en [paquete-instagram.md](redes/instagram/paquete-instagram.md).
5. **El trámite por 2026 ya abrió**, según [iProfesional](https://www.iprofesional.com/impuestos/473935-compras-con-tarjeta-desde-hoy-se-puede-solicitar-la-devolucion-del-30-retenido-en-2026). Falta probarlo con una persona real y comprobar que el servicio de ARCA funcione como dice el manual, antes de mandar los pasos a quien comente DÓLAR.

## La voz con ElevenLabs

- **27/12/2026:** el usuario conectó su cuenta gratis (10.000 créditos por mes; **no gastar plata real**). Entre cuatro muestras eligió dos: **Santo** (`CNBiCLtxaJJKQwl4Hq2q`) y **Cande** (`yFykvY9iSJewrANOC0cU`), modelo `eleven_v4`. Una locución de 30 segundos cuesta unos 440 créditos. Para el Caso Viaje se sumó **Abuelo Ramon** (`sRJO39TFBL0JSuZYwaTn`), que el usuario todavía no eligió ni descartó. Al 28/12 van usados unos 7.440 créditos.
- **Cómo se hace en la nube:** se genera la locución entera de un tirón, sin pausas agregadas, y se guarda como `redes/maquina/voces/arca-30-santo.mp3`. Al lado va `arca-30-santo.json`: la lista de segundos en que empieza cada palabra, que ElevenLabs devuelve con el audio. Después, `node redes/maquina/producir-nube.js arca-30 santo`. Los dibujos siguen a la palabra exacta.
- El plan gratis sirve para **probar voces**, pero no incluye licencia comercial. Para los videos del negocio hace falta el plan pago más barato (figuraba a 1 dólar el primer mes y después 6). Revisarlo en su página antes de publicar.
- **En Windows, sin el .json:** alcanza con **un solo audio por video**, con dos segundos de silencio entre frase y frase. Se guarda como `redes/maquina/voces/arca-30.mp3` o `seguro-banco.mp3` y el generador corta las frases solo.
- La carpeta `voces` no se sube al repo. Si el audio se baja en una PC, hay que copiarlo a la otra.

## Los videos de dibujos (descartados el 31/12)

- **Regla:** la cabeza del héroe es su poder, la **visión lupa**. Amplía de verdad lo que tiene atrás y muestra cosas que a simple vista no se ven. Todo video tiene que usarla para encontrar algo.
- **Idea del de ARCA:** en una mesa de cocina con mate, el héroe revisa el resumen y encuentra a la percepción: un bicho con visera de contador y un 30 % en la panza. Se come tres de cada diez billetes, el héroe sigue sus huellas hasta el archivero de ARCA, lee la letra chica con la lupa y el cajón se abre el 1 de enero. Cuando el cliente pone la clave, se tapa los ojos.
- **Look:** como un muñeco hecho a mano (fieltro, capa tejida, bicho peludo), con fondo desenfocado y luz de cine. Sale de las referencias de [referencias.md](redes/referencias.md).
- **Movimiento:** `3d/fisica.js` simula peso e inercia de cada parte del cuerpo, de la cámara y del bicho; las escenas solo dicen a dónde va cada cosa. Las pausas de la voz tienen que caer en un silencio: si cortan una palabra, el programa frena.
- **Controles antes de mandar un video:** `python redes/maquina/control/tirones.py video.mp4` (saltos y frenadas) y `temblor.py` (cámara que tiembla). La cuarta versión temblaba casi entera y tenía seis congelamientos: lo mostró la grabación de pantalla del usuario.
- **Autocrítica antes de mandar** (el usuario la pidió grabando pantalla): que se vea lo que dice la voz (si dice "te mordieron", alguien muerde), nada quieto más de un segundo y medio, nadie de espaldas sin motivo, nada cortado en los bordes, manos que agarran de verdad y textos legibles de lejos.
- **Versión detective (`caso-dolar`):** una clienta llama por teléfono (Cande): gastó 200.000 y le cobraron 260.000. El héroe con sombrero (Santo) le pide el resumen de la tarjeta, lo recorre con la lupa y en cada compra encuentra al mismo bicho disfrazado. Explica que es un adelanto de impuestos, la bóveda de ARCA hace las preguntas y un corcho muestra los tres pasos. Lo común a todos los casos está en `3d/serie.js`; la clienta es `3d/monedero.js` (con otro color es otra persona). En `caso-dolar.json`, `tramos` arma la charla: voz, desde, hasta y silencio después. La voz de Santo es `caso-dolar-santo-corto.mp3`, un guion de 28 segundos grabado de un tirón; la de Cande, `caso-dolar-cande-agil.mp3` (hecha con `atempo=1.06`); el lema, `arca2-lema.mp3`.
- **Permiso de red:** el entorno de la nube `BussinessReclamos` permite bajar los audios de ElevenLabs (`storage.googleapis.com`).
- **Luz de cine (28/12):** los cuadros se mueven en Three.js y se iluminan con Blender, gratis. Pasos en [LEEME.md](redes/maquina/blender/LEEME.md). En la nube tarda unas cuatro horas por video. El entorno permite `download.blender.org`.
- **Versión viaje (`caso-viaje`):** un abuelo llega con una valija que salta sola: gastó 400.000 y pagó 520.000. Adentro hay tres pasajes (hotel, comida, cajero) con un bicho cada uno. Los objetos están en `3d/viaje.js`; las voces son `caso-viaje-ramon.mp3` y `caso-viaje-santo.mp3`.
- **Cómo se hace sin Blender** (Linux o nube): bajar three con `npm pack three@0.170.0`, descomprimirlo y correr `TRES=carpeta/package node redes/maquina/producir-3d.js arca`. Con `FOTOS=1,5.5` saca solo esos segundos; con `SONIDO=1`, solo el audio. El render completo tarda de 30 a 45 minutos; con `CUADROS=carpeta` se puede cortar y retomar.
- `redes/maquina/3d/motor3d.js` tiene el héroe y los objetos, para reusar en los demás videos. `arca.js` es la película y `arca.json`, los tiempos de cada palabra y las pausas.
- **Audio, no está en el repo:** `voces/arca-lupa.mp3` (locución) y `voces/musica-heist.mp3` (música, sirve para todos). Están en la cuenta de ElevenLabs del usuario. Los efectos se hacen por código, sin gastar créditos.
- **El guion cambió** respecto del método y del mapa. Cuando el usuario apruebe el video, actualizar los dos.

## Estado de los videos

| Video | Imagen | Voz |
| --- | --- | --- |
| **La línea, realista (`arca-linea`)** | Primera versión del formato nuevo | Santo, con tomas guardadas |
| ARCA en 3D (`arca-3d`) | Séptima versión, queda como video suelto | De prueba, Santo |
| Caso Dólar, detective (`caso-dolar-3d`) | **Modelo de la serie.** Quinta versión, con luz de Blender. Enviada el 28/12 | De prueba, Santo y Cande |
| Caso Viaje, detective (`caso-viaje-3d`) | Primera versión, con luz de Blender. Enviada el 28/12 | De prueba, Santo y Abuelo Ramon |
| Caso Seguro, detective (`caso-seguro`) | Terminado (29/12), 46 segundos | Santo y Cande |
| Caso Heladera, detective (`caso-heladera`) | Terminado (29/12), 39 segundos | Santo y Cande |
| Caso Caja, detective (`caso-caja`) | Terminado, 40 segundos | Santo y Cande |
| Caso Boleta, detective (`caso-boleta`) | Escenas listas (29/12), con tiempos estimados, unos 42 segundos | Falta (Santo y Abuelo Ramon) |
| Versión anterior del detective (`arca2-3d`) | Reemplazada por `caso-dolar` | De prueba, Santo y Cande |
| ARCA plano (`arca-30`) | Reemplazado por el 3D | Santo y Cande |
| Seguro no pedido (`seguro-banco`) | Listos, con el héroe de la lupa | Falta |
| Boleta carísima (`boleta-luz`) | Versión vieja, con texto y sin héroe | Falta |
| Los otros siete | Solo el guion | Falta |

## Qué no está en el repo

- **Los MP4** (unos 30 MB cada uno, los de prueba se le mandaron al usuario por el chat). Se rehacen en Windows con `bash redes/maquina/producir.sh arca-30`. Si no hay audio, antes hay que correr `voz-provisoria.ps1 arca-30`, que solo mide los tiempos.
- **Las conversaciones de Claude.** Cada PC tiene las suyas: lo importante queda en este archivo y en `CLAUDE.md`.
