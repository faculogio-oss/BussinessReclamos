# Contexto del proyecto: BussinessReclamos

Negocio en Argentina para ayudar a personas a recuperar plata de reclamos tediosos contra empresas, cobrando una comisión solo si recuperan. El usuario escribe en español rioplatense: responder igual.

## Decisiones del usuario (vigentes)

- **Sin abogado.** No quiere depender de un abogado. El modelo es *autogestión asistida*: el cliente reclama en su propio nombre (su DNI, sus usuarios, su clave fiscal) y nosotros preparamos textos, pruebas, plazos y el paso siguiente. No representamos a nadie, no firmamos escritos judiciales, no vamos a audiencias en su nombre. La vía judicial queda fuera del negocio.
- **Comisión:** 25 % de lo recuperado, solo si se recupera algo. Es la base, pero puede variar según el caso: **la forma de cobro la define el usuario**. No plantearla como pendiente ni proponer esquemas de cobro salvo que lo pida.
- **Prioridades (22/12/2026):** abarcar varios nichos de reclamos y saber resolverlos, y subir contenido a redes para conseguir clientes.
- **Orden de trabajo:** dos cosas en paralelo desde el 22/12/2026: aprender a resolver reclamos (casos simulados, casos reales cercanos, corregir el manual) y empezar ya a subir contenido a redes, para tener clientes cuando se domine la resolución.
- **Videos:** el usuario no aparece en cámara. Va a mostrar videos de ejemplo para que Claude entienda el formato; después Claude escribe los guiones y arma los videos.
- **Etapa actual (22/12/2026): producir contenido con todos los nichos.** El usuario eligió arrancar con todos y aprender a medida que lleguen casos; no volver a proponer recortarlos. Los clientes los atiende y cierra el usuario por WhatsApp, sin IA en el trato.
- **Formato de video vigente (31/12/2026): realista y explicativo.** El usuario rechazó toda la serie de dibujos 3D (héroe con cabeza de lupa, bichos, monederos): demasiados colores, historia de bichos incoherente y poca explicación. Pidió la misma idea del detective pero realista, con ejemplos reales de cosas reales y mejores animaciones. **Para hacer cualquier video, usar la skill `video-realista`** (`.claude/skills/video-realista/`). Datos solo del manual, montos de ejemplo avisados, sin testimonios inventados. No volver a ofrecer bichos ni mascotas.
- **Cuentas de redes:** el usuario las crea cuando los primeros videos estén bien; recién ahí se empieza a subir. Voz: **no graba los guiones.** **Solo ElevenLabs** (27/12/2026), con voces argentinas y la cuenta gratis que conectó; **no gastar plata real**. Todas las voces anteriores (las de la PC, la de Windows y Chatterbox) están descartadas: no volver a ofrecerlas. El plan gratis no incluye uso comercial: sirve para probar; pasar al pago para publicar lo decide el usuario.
- **El detective** ahora es una forma de investigar: silueta con sombrero, lupa de vidrio, papeles, corcho con hilo rojo. Un video, una pregunta del que mira por plano. Primer ejemplo: `redes/realista/arca-linea/`. **Correcciones del 2/1/2027:** voz más misteriosa (falta que elija entre las muestras), música más baja y ninguna fecha que venza en el guion.
- **Meta (28/12/2026): diez videos terminados antes de abrir Instagram.** Los cinco de dibujos ya no cuentan. Primero se aprueba uno realista y después se hacen los demás igual. La skill también tiene que servir para otros negocios del usuario.
- **Cierre con palabra clave:** solo uno de cada dos o tres videos termina con "Comentá banco, y te envío más información"; el resto pide guardar o compartir.
- **Videos de referencia:** Claude puede entrar a YouTube y TikTok **solo para mirar**: no subir, no seguir, no comentar, no poner me gusta. Lo encontrado va en `redes/referencias.md`. Nunca se promete ganar.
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
- `redes/serie-detective.md`: guiones y casos por nicho de la serie de dibujos **descartada**; sirve solo como fuente de datos y temas.
- `.claude/skills/video-realista/`: el método vigente para hacer videos, con las herramientas. Cada corrección del usuario se agrega ahí.
- `redes/realista/`: un video por carpeta (guion, papeles, escena, sonidos, subtítulos).
- `redes/videos-metodo-y-guiones.md` y `redes/maquina/`: guiones y generador de los videos anteriores, descartados. Las grabaciones van en `redes/maquina/voces/` y los MP4 en `redes/videos/`; no se suben (repo público). La ficha "Videos y guiones" del mapa todavía muestra la serie vieja: actualizarla cuando el usuario apruebe el formato realista.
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
