# Contexto del proyecto: BussinessReclamos

Negocio en Argentina para ayudar a personas a recuperar plata de reclamos tediosos contra empresas, cobrando una comisión solo si recuperan. El usuario escribe en español rioplatense: responder igual.

## Decisiones del usuario (vigentes)

- **Sin abogado.** No quiere depender de un abogado. El modelo es *autogestión asistida*: el cliente reclama en su propio nombre (su DNI, sus usuarios, su clave fiscal) y nosotros preparamos textos, pruebas, plazos y el paso siguiente. No representamos a nadie, no firmamos escritos judiciales, no vamos a audiencias en su nombre. La vía judicial queda fuera del negocio.
- **Comisión:** 25 % de lo recuperado, solo si se recupera algo. Es la base, pero puede variar según el caso: **la forma de cobro la define el usuario**. No plantearla como pendiente ni proponer esquemas de cobro salvo que lo pida.
- **Prioridades (22/12/2026):** abarcar varios nichos de reclamos y saber resolverlos, y subir contenido a redes para conseguir clientes.
- **Orden de trabajo:** dos cosas en paralelo desde el 22/12/2026: aprender a resolver reclamos (casos simulados, casos reales cercanos, corregir el manual) y empezar ya a subir contenido a redes, para tener clientes cuando se domine la resolución.
- **Videos:** el usuario no aparece en cámara. Va a mostrar videos de ejemplo para que Claude entienda el formato; después Claude escribe los guiones y arma los videos.
- **Etapa actual (22/12/2026): producir contenido con todos los nichos.** El usuario eligió arrancar con todos y aprender a medida que lleguen casos; no volver a proponer recortarlos. Los clientes los atiende y cierra el usuario por WhatsApp, sin IA en el trato.
- **Formato de video aprobado (24/12/2026):** "habla el papel", con poco texto: la voz cuenta todo y la pantalla muestra dibujos animados; el texto es un número o hasta tres palabras (ver `redes/videos-metodo-y-guiones.md`). Datos solo del manual, montos de ejemplo avisados, sin testimonios inventados.
- **Cuentas de redes:** el usuario las crea cuando los primeros videos estén bien; recién ahí se empieza a subir. Voz: **no graba los guiones.** **Solo ElevenLabs** (27/12/2026), con voces argentinas y la cuenta gratis que conectó; **no gastar plata real**. Todas las voces anteriores (las de la PC, la de Windows y Chatterbox) están descartadas: no volver a ofrecerlas. El plan gratis no incluye uso comercial: sirve para probar; pasar al pago para publicar lo decide el usuario.
- **Modalidad elegida (27/12/2026): el detective.** Todos los reels son casos de la misma serie: alguien llama, el héroe con sombrero investiga y la lupa encuentra al bicho que le saca la plata. Varios casos por nicho con pocas diferencias, y todos los nichos con la misma modalidad. La guía es `redes/serie-detective.md`.
- **Meta (28/12/2026): diez videos terminados antes de abrir Instagram.** El usuario aprobó la calidad del Caso Dólar y del Caso Viaje como la definitiva. La lista y el estado están en `redes/serie-detective.md`.
- **Cierre con palabra clave:** solo uno de cada dos o tres videos termina con "Comentá banco, y te envío más información"; el resto pide guardar o compartir.
- **Videos de referencia:** Claude puede entrar a YouTube y TikTok **solo para mirar**: no subir, no seguir, no comentar, no poner me gusta. Lo encontrado va en `redes/referencias.md`. Personaje: un héroe dispuesto a recuperar la plata que te corresponde (el usuario descartó el billete que hablaba, por fuerte). **Elegido (24/12/2026): el que tiene una lupa de cabeza**, con capa y traje violeta. No volver a ofrecer los otros. **La lupa es su poder (27/12/2026):** en cada video la usa para hacer zoom y encontrar lo escondido; sin eso el personaje no tiene sentido. Estilo 3D aprobado, dinámico y con dibujos poco genéricos. El formato explicativo está aprobado. El héroe nunca promete ganar.
- **Nombre de las cuentas:** tiene que ser genérico, que se entienda la función pero sin ser muy específico. Candidatos: *Plata de Vuelta* y *No La Regales*. El usuario decide más adelante; no insistir.
- **Los vuelos no son el nicho de arranque.** Ranking actual: 1 ARCA (percepciones del 30 %), 2 bancos y tarjetas, 3 luz, 4 compras online y garantías, 5 prepagas, 6 vuelos, 7 telefonía. El usuario sumó 8 seguros y 9 boletas excesivas (el número no indica prioridad todavía).
- **Fecha clave:** desde el 1 de enero de 2027 se pueden pedir a ARCA las percepciones de compras en dólares de 2026. Verificar ese día que el servicio funcione con los pasos del manual.
- **ARCA, cuidado:** no prometer fechas de pago y preguntar siempre por ingresos sin declarar; si los hay, no se presenta nada y se deriva a un contador.
- **Seguros, cuidado:** la SSN no obliga a pagar y reclamar ahí no frena el plazo de un año para ir a juicio. Decirlo al cliente antes de empezar. No tomar accidentes con heridos ni reclamos contra el seguro de otro.
- **Seguridad:** nunca pedir ni guardar contraseñas, claves fiscales ni códigos de los clientes. Las gestiones con clave fiscal se hacen con el cliente (videollamada o guiado paso a paso).
- Cada nicho que funcione tres veces se convierte en una skill (`diagnostico-reclamo`, `percepciones-arca`, `reclamo-bancario`, `reclamo-consumo`, `seguimiento-casos`).

## Archivos

- `donde-quedamos.md`: estado y próximos pasos. **Leerlo al empezar y actualizarlo al terminar cada sesión.**
- `manual-reclamos-sin-abogado.md`: documento principal y fuente de verdad del método.
- `mapa-reclamos.html`: versión visual del manual (mapa conceptual con fichas por tema). También publicado como artifact: https://claude.ai/artifact/F5c6vvUFG3GLBHwYuubqUU. **Si cambia el manual, actualizar también el mapa** (y republicar el artifact) para que digan lo mismo.
- `simulacion-caso.md`: caso ficticio (Laura, seguro bancario, BCRA) para entender el flujo.
- `simulacion-caso-2-compra-online.md`: caso ficticio (Martín, notebook en garantía, audiencia de conciliación y negociación).
- `simulacion-caso-3-arca.md`: caso ficticio (Sofía, percepciones de ARCA, control de datos y fiscalización). Incluye la lista de tareas previas al 1 de enero.
- `simulacion-caso-4-luz.md` (Marta), `simulacion-caso-5-prepaga.md` (Julián), `simulacion-caso-6-vuelos.md` (Paula y Lucas), `simulacion-caso-7-telefonia.md` (Carla), `simulacion-caso-8-seguros.md` (Rubén), `simulacion-caso-9-boletas.md` (Silvia): casos ficticios de los demás nichos. Ya hay uno por nicho, y cada ficha del mapa resume el suyo.
- `redes/`: identidad de las redes (nombre, descripciones, pasos en `identidad-y-cuentas.md`) y fotos de perfil.
- `redes/instagram/`: foto de perfil, portadas, descripción, textos de las primeras publicaciones y respuestas a BANCO y DÓLAR (`paquete-instagram.md`). La cuenta la crea el usuario.
- `redes/serie-detective.md`: guía de la serie elegida, con lo que se repite, lo que cambia y los casos por nicho.
- `redes/videos-metodo-y-guiones.md` y `redes/maquina/`: guiones y generador de videos (Edge + Git Bash, sin instalar nada). `bash redes/maquina/producir.sh nombre` deja el MP4 en `redes/videos/`, que no se sube al repo. En Linux o en la nube: `node redes/maquina/producir-nube.js nombre voz`. Las grabaciones van en `redes/maquina/voces/` y tampoco se suben (repo público). La ficha "Videos y guiones" del mapa repite las locuciones: si cambian, actualizar las dos.
- `nichos-nuevos.md`: propuesta de nichos para sumar, con los descartados. Seguros y boletas excesivas ya se sumaron al manual y al mapa; el resto, solo si el usuario lo elige.
- `guia-de-negocio.md`: primera versión del plan. **Ojo:** todavía habla de abogado asociado; esa parte está descartada. Lo útil: captación, Instagram, métricas, plan de 90 días.

Estos .md son copias de documentos de Claude Docs (los links están al principio de cada archivo). Desde que existe este repo, conviene editar los .md y tratarlos como la versión principal.

## Pendientes de verificar

- Pasos y plazo de acreditación de la devolución de ARCA en 2027.
- Texto oficial de la RG 5617/2024: que la percepción es a cuenta de Ganancias o Bienes Personales (hoy sale de notas periodísticas).
- Cuánto tarda AESA en resolver un reclamo.
- Si hay un plazo máximo para denunciar ante la Superintendencia de Servicios de Salud.
- Texto oficial de los artículos 1115 y 1116 del Código Civil y Comercial (excepciones al arrepentimiento; hoy sale de sitios jurídicos).
- Texto oficial del reglamento nuevo de AySA (Resolución ERAS 46/2026).

## Trabajo con git

El usuario trabaja desde dos PCs. Al empezar, `git pull`; al terminar, commit y push a `origin` (https://github.com/faculogio-oss/BussinessReclamos.git), rama `main`.
