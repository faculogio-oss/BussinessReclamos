# La serie: el detective que busca tu plata

> **Descartada por el usuario el 31/12/2026** (muchos colores, bichos incoherentes, poca explicación). El formato vigente está en la skill `video-realista`. Esto queda como fuente de temas y datos.

27 de diciembre de 2026. **Formato elegido por el usuario** para todos los reels: un detective te ayuda a recuperar la plata que los bichos te sacan. Cada episodio es un caso. El mismo nicho puede tener varios casos con pocas diferencias, y los demás nichos siguen la misma modalidad.

## Lo que nunca cambia

| Momento | Qué pasa | Qué deja |
| --- | --- | --- |
| 1. La llamada | Suena el teléfono rojo. Alguien cuenta su problema **con números**: gasté tanto, me cobraron tanto | El que mira dice "a mí también" |
| 2. La carpeta | Cae en el escritorio: CASO y una palabra | Marca de serie |
| 3. La prueba | La persona llega con el **papel donde se ve el problema** (resumen, boleta, póliza). Tres renglones y un total que no cierra | El que mira sabe qué papel mirar en su casa |
| 4. Visión lupa | La lupa recorre los renglones y en cada uno muestra al bicho disfrazado y cuánto se llevó. Después los renglones quedan escritos en el papel | El poder del héroe |
| 5. Qué es | El nombre del cobro y **qué significa, en una frase**. Quién tiene la plata. Montos con "Ejemplo ilustrativo" | Que se entienda |
| 6. La puerta | Tres trabas, que son tres preguntas. Al contestar, el cartel pasa a decir la respuesta ("SIN GANANCIAS") con un tilde | El que mira sabe si le corresponde |
| 7. La ayuda | Tres tarjetas en el corcho, cada una con **su dibujo**: qué juntar, dónde entrar, qué pedir. Lo personal lo hace siempre el cliente | Qué hacemos y qué no |
| 8. El cartel | SE BUSCA, con el bicho adentro y **la palabra para buscar en el papel**. Un solo pedido: guardar, mandar o comentar. Vuelve a sonar el teléfono | "¿Te falta plata? ¡Llamá al detective!" |

**Personajes.** El detective es el héroe de la lupa con sombrero (voz: Santo). Quien llama es un monedero con cierre dorado (voz: Cande); con otro color es otra persona. El del Caso Viaje es un abuelo con bigote, anteojos y boina (voz: Abuelo Ramon). Los bichos son una familia: cambian el color, el disfraz y lo que dice la panza.

## Lo que cambia en cada caso

Quién llama y su primera frase, la palabra de la carpeta, los tres sospechosos con sus disfraces, el monto, las tres trabas, lo que dice la puerta al abrirse y el cierre. El escenario, los personajes, la música y los sonidos se reusan: la oficina, la carpeta, el cartel y el corcho de pasos están en `maquina/3d/serie.js`; la clienta, en `monedero.js`.

**Para que no parezca siempre el mismo video,** cada caso cambia la metáfora: en Dólar es un resumen gigante y una bóveda; en Viaje, una valija que salta sola, un pasaporte y un aeropuerto. La estructura de la historia es la misma.

## Reglas

1. El detective **ayuda a reclamar, no promete ganar**: "podés pedir", nunca "te van a devolver".
2. El cartel dice **SE BUSCA**, no "atrapado".
3. Los bichos son los **cobros**, no las personas ni las empresas. Sin logos ni marcas, sin decir "robo" ni "estafa".
4. Una traba puede dar mal. Mostrar un caso que **no** corresponde también genera confianza.
5. Nunca se pide una clave.
6. Los clientes son personajes, no testimonios.
7. **Prueba de claridad:** quien no sabe nada del tema tiene que poder contestar al final qué le cobraron, dónde se ve, quién tiene la plata, si le corresponde y qué hacer. Si no, se corrige.
8. **Duración: hasta 47 segundos** (el de 57 le pareció largo al usuario). La voz no cuenta lo que ya se ve: los renglones del resumen aparecen solos y se nombran una sola vez, con la lupa. La pregunta que se está haciendo se pinta de amarillo.
9. Los datos salen de [manual-reclamos-sin-abogado.md](../manual-reclamos-sin-abogado.md).

## Varios casos del mismo nicho: ARCA

| Caso | Quién llama | Sospechosos | Qué cambia |
| --- | --- | --- | --- |
| **DÓLAR** (hecho, `caso-dolar`) | "Gasté doscientos mil, ¡y me cobraron doscientos sesenta!" | Vuelo, serie, zapatillas | La puerta abre: puede pedirla desde el 1 de enero |
| **VIAJE** (hecho, `caso-viaje`) | Un abuelo que volvió de viaje: "¡Volví de viaje con un polizón! ¡En la tarjeta!" | Hotel, comida, cajero automático, en una valija gigante | Las extracciones en el exterior también cuentan. Las tres trabas son sellos en el pasaporte y la fecha sale en el tablero del aeropuerto. La clave la guarda él: "¡Esa no se la doy ni a mi nieto!" |
| **ABONOS** | Una monotributista | Música, juegos, programas | Montos chicos que se juntan durante todo el año |
| **SUELDO** | Un empleado al que le retienen Ganancias | Los mismos | La traba de Ganancias no salta: hay otra puerta, SIRADIG, por medio del empleador |
| **DÓLARES PROPIOS** | Alguien que pagó la tarjeta con sus dólares | La lupa no encuentra ningún bicho | No hubo percepción: no hay nada que pedir |

## Un caso por cada nicho

| Nicho | Carpeta | Primera frase | El bicho | Las tres trabas | La puerta |
| --- | --- | --- | --- | --- | --- |
| Bancos | SEGURO | "¡Pago un seguro que no pedí!" | Disfrazado de paraguas en el resumen | ¿Lo pediste? · ¿Reclamaste al banco? · ¿Pasaron 10 días hábiles? | Banco Central, gratis |
| Luz | HELADERA | "¡Volvió la luz y murió la heladera!" | Chispa, escondido en el enchufe | ¿La guardaste? · ¿Hay informe técnico? · ¿Hay número de reclamo? | La distribuidora, y después el ente |
| Boletas | BOLETA | "¡Me vino el triple!" | Gordo, adentro del medidor | ¿Subió el consumo o la tarifa? · ¿Pasó el 75 %? · ¿Sacaste la foto? | La empresa tiene que probarlo |
| Compras | CAJA | "¡No me aceptan la devolución!" | Con gorra de vendedor | ¿Fue por internet? · ¿Hace menos de 10 días? · ¿Está en las excepciones? | Botón de arrepentimiento |
| Prepagas | REINTEGRO | "¡Me devolvieron de menos!" | Con guardapolvo, mordiendo el reintegro | ¿Qué dice tu plan? · ¿Tenés la factura? · ¿Lo pediste por escrito? | Superintendencia de Servicios de Salud |
| Vuelos | VOUCHER | "¡Me cancelaron y me dan un voucher!" | Con gorra de piloto, envuelto para regalo | ¿Canceló la aerolínea? · ¿Volaste igual? · ¿Tenés los tickets? | El reembolso, por el mismo medio de pago |
| Internet | INTERNET | "¡Once días sin internet y pagué todo!" | Mordiendo el cable | ¿Anotaste los días? · ¿Reclamaste? · ¿Tenés el número? | ENACOM, gratis |
| Seguros | SILENCIO | "¡El seguro no me contesta!" | Dormido arriba del mail | ¿Es tu propio seguro? · ¿Mandaste todo? · ¿Pasaron 30 días corridos? | La ley lo toma como aceptado. Avisar el plazo de un año para ir a juicio |

Los guiones completos se escriben cuando el usuario apruebe el episodio modelo. Las locuciones viejas de [videos-metodo-y-guiones.md](videos-metodo-y-guiones.md) sirven como fuente de datos.

## Cierres

Uno de cada dos o tres episodios pide comentar la palabra de la carpeta; los demás, guardar o mandárselo a alguien. El lema va siempre al final.

## La meta: diez videos antes de abrir Instagram

Pedido del usuario del 28 de diciembre de 2026. Son los dos de ARCA y uno por cada nicho restante.

| N.º | Caso | Nicho | Estado |
| --- | --- | --- | --- |
| 1 | DÓLAR | ARCA | Terminado |
| 2 | VIAJE | ARCA | Terminado |
| 3 | SEGURO | Bancos | Terminado |
| 4 | HELADERA | Luz | Terminado |
| 5 | CAJA | Compras | Terminado |
| 6 | BOLETA | Boletas | Guion y escenas listos. Faltan voz y dibujo final |
| 7 | REINTEGRO | Prepagas | Guion escrito. Faltan voz y dibujo |
| 8 | VOUCHER | Vuelos | Guion escrito. Faltan voz y dibujo |
| 9 | INTERNET | Telefonía | Guion escrito. Faltan voz y dibujo |
| 10 | SILENCIO | Seguros | Guion escrito. Faltan voz y dibujo |

### Guion del Caso Dólar (`caso-dolar`)

- **Clienta (Cande):** ¡Detective! Gasté doscientos mil con la tarjeta... ¡y me cobraron doscientos sesenta!
- **Detective (Santo):** ¡Traeme el resumen!
- **Clienta:** ¡Acá está! Un vuelo, una serie, y unas zapatillas.
- **Detective:** ¡Visión lupa! En el vuelo. En la serie. ¡Y en las zapatillas! Se llama percepción. Un treinta por ciento de adelanto de impuestos.
- **Clienta:** ¿Y quién tiene mi plata?
- **Detective:** La tiene ARCA. Y capaz podés pedirla. ¿Pagaste en pesos?
- **Clienta:** Sí.
- **Detective:** ¿Estás inscripta en Ganancias o en Bienes Personales?
- **Clienta:** No, en ninguno.
- **Detective:** ¡Entonces podés pedirla! Desde el primero de enero.
- **Clienta:** ¿Y cómo hago?
- **Detective:** Juntás los resúmenes, entrás a ARCA, y hacés el pedido. Yo te guío. Pero tu clave, ¡ni a mí me la digas! Este bicho puede estar en tu resumen. ¡Guardá este video, y buscalo!
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Viaje (`caso-viaje`)

- **Cliente (Abuelo Ramon):** ¡Detective! ¡Volví de viaje con un polizón!
- **Detective (Santo):** ¿Un polizón?
- **Cliente:** ¡En la tarjeta! Gasté cuatrocientos mil... ¡y pagué quinientos veinte!
- **Detective:** ¡Abrí esa valija!
- **Cliente:** El hotel, la comida... y lo que saqué del cajero.
- **Detective:** ¡Visión lupa! En el hotel. En la comida. ¡Y hasta en el cajero! Se llama percepción. Un treinta por ciento de más, a cuenta de impuestos.
- **Cliente:** ¡Pero si yo soy jubilado!
- **Detective:** ¡Justamente! Si no estás inscripto en Ganancias ni en Bienes Personales, y pagaste en pesos, ¡se la podés pedir a ARCA!
- **Cliente:** ¿Y cuándo?
- **Detective:** Desde el primero de enero. Con los resúmenes del viaje, y tu clave fiscal. Yo te guío. Pero la clave, ¡la ponés vos!
- **Cliente:** ¡Esa no se la doy ni a mi nieto!
- **Detective:** ¡Así me gusta! ¿Conocés a alguien que viajó este año? ¡Mandale este video!
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Seguro (`caso-seguro`)

Metáfora: un paraguas que persigue a la clienta y le saca una moneda por mes. Datos del manual y del caso simulado de Laura ($9.400 por mes durante nueve meses, $84.600).

- **Clienta (Cande):** ¡Detective! ¡Me persigue un paraguas!
- **Detective (Santo):** ¿Un paraguas?
- **Clienta:** ¡En el resumen del banco! Nueve mil cuatrocientos por mes... ¡de un seguro que no pedí!
- **Detective:** ¡Mostrame esos resúmenes! ¡Visión lupa! En marzo. En abril. ¡Y hasta en noviembre! Nueve meses: ochenta y cuatro mil seiscientos.
- **Clienta:** ¿Y si lo acepté sin querer?
- **Detective:** ¡Que lo demuestre el banco! Si no puede, reclamás la devolución. Uno: pedís la baja y la plata, por escrito. Dos: guardás el número de reclamo. Tres: esperás diez días hábiles.
- **Clienta:** ¿Y si me dicen que no?
- **Detective:** ¡Vamos al Banco Central! ¡Y es gratis!
- **Clienta:** ¿Te paso la clave del banco?
- **Detective:** ¡Jamás! ¡Esa no se la des a nadie! Yo te preparo el reclamo, y vos lo mandás. ¿Tu resumen dice seguro? Comentá banco, y te envío más información.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Heladera (`caso-heladera`)

Metáfora: la heladera es una paciente desmayada y la lupa le ve el motor y la placa por dentro, como una radiografía. Datos del manual (luz y gas) y del caso simulado de Marta ($380.000 por motor y placa). El plazo de quince días hábiles es del AMBA: se dice y se muestra. Cierra pidiendo guardar.

- **Clienta (Cande):** ¡Detective! ¡Volvió la luz, y se murió mi heladera! ¡Mi vecino dice que la tire!
- **Detective (Santo):** ¿Tirarla? ¡Jamás! ¡Es la prueba! ¡Visión lupa! El motor, quemado. La placa, ¡frita! Arreglarla: trescientos ochenta mil.
- **Clienta:** ¿Y la tengo que pagar yo?
- **Detective:** ¡Reclamale a la distribuidora! Uno: el reclamo por daños. Dos: el informe del técnico. Tres: en el AMBA, tiene quince días hábiles para contestar.
- **Clienta:** ¿Y si me dicen que no?
- **Detective:** ¡Vamos al ente regulador! ¡Y es gratis!
- **Clienta:** ¿Entonces no la tiro?
- **Detective:** ¡Ni la tires, ni la arregles todavía! Yo te preparo el reclamo, y vos lo mandás. Guardá este video, para el próximo corte.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Caja (`caso-caja`)

Metáfora: una caja con patas que la clienta devuelve y vuelve sola, como un búmeran. Bicho con gorra de vendedor. Monto inventado para el ejemplo. Cierra pidiendo mandarlo.

- **Clienta (Cande):** ¡Detective! ¡Esta caja no se quiere ir!
- **Detective (Santo):** ¿Qué tiene adentro?
- **Clienta:** ¡Zapatillas! Noventa mil, por internet. Me arrepentí, ¡y no me aceptan la devolución!
- **Detective:** ¡Visión lupa! ¿Compra por internet? ¡Sí! ¿Cuándo llegó?
- **Clienta:** Hace seis días.
- **Detective:** ¡Estás a tiempo! Tenés diez días corridos para arrepentirte. ¡Y sin dar explicaciones!
- **Clienta:** ¿Y cómo hago?
- **Detective:** Uno: buscás el botón de arrepentimiento. Dos: lo pedís por escrito. Tres: guardás la captura. Ojo, que hay excepciones.
- **Clienta:** ¿Y si no me contestan?
- **Detective:** ¡Vamos a Defensa del Consumidor! Yo te preparo el reclamo, y vos lo mandás. Pasale este video al que compra todo por internet.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

## Guiones de los cinco que faltan

Borradores del 28 de diciembre de 2026, todavía sin voz ni dibujo. Los montos son los de los casos simulados y en pantalla llevan "Ejemplo ilustrativo". El orden es el de producción.

### Guion del Caso Boleta (`caso-boleta`)

Metáfora: una boleta que se infla como un globo y un medidor por dentro, con el bicho empujando los números. Datos del caso simulado de Silvia (400 kWh habituales, 1.150 cobrados, $172.500). Cierra pidiendo comentar BOLETA.

- **Cliente (Abuelo Ramon):** ¡Detective! ¡La boleta de luz me vino inflada!
- **Detective:** ¿Cuánto pagabas?
- **Cliente:** Sesenta mil. ¡Y ahora, ciento setenta y dos mil quinientos!
- **Detective:** ¡No mires los pesos! ¡Mirá el consumo! ¡Visión lupa! Siempre, cuatrocientos. Ahora, ¡mil ciento cincuenta!
- **Cliente:** ¡Si vivo solo, con el gato!
- **Detective:** Si supera tu promedio en más del setenta y cinco por ciento, se presume un error. ¡Y la empresa tiene que probar que no! Uno: foto del medidor, hoy. Dos: la comparás con la boleta. Tres: reclamás, con número.
- **Cliente:** ¿Y dejo de pagar?
- **Detective:** ¡No! Seguís pagando lo que no se discute. ¿Subió la tarifa y no el consumo? Ahí no hay reclamo. ¿Te vino inflada? Comentá boleta, y te envío más información.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Reintegro (`caso-reintegro`)

Metáfora: un reintegro mordido como una galletita; el bicho, con guardapolvo, tiene migas en la boca. Datos del caso simulado de Julián (20 sesiones, el plan promete $18.000 y pagaron $8.000). Muestra una parte que **no** corresponde: lo que supera el tope. Cierra pidiendo guardar.

- **Clienta (Cande):** ¡Detective! ¡Alguien se comió mi reintegro!
- **Detective:** ¿A ver? ¡Tiene un mordiscón!
- **Clienta:** Pagué veinticinco mil por sesión, ¡y la prepaga me devolvió ocho!
- **Detective:** ¡Visión lupa, a tu plan! Página catorce: hasta dieciocho mil. ¡Te faltan diez mil por sesión! Por veinte sesiones: ¡doscientos mil!
- **Clienta:** ¿Y el resto?
- **Detective:** El resto va por tu cuenta. ¡Se reclama lo que dice el plan! Uno: el plan. Dos: las facturas. Tres: el pedido, por escrito.
- **Clienta:** ¿Y si me dicen que no?
- **Detective:** ¡Vamos a la Superintendencia de Salud! ¡Y es gratis! Yo te preparo el reclamo, y vos lo mandás. Guardá este video, para tu próximo reintegro.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Voucher (`caso-voucher`)

Metáfora: un regalo con moño que, visto con la lupa, tiene al bicho adentro con gorra de piloto. Datos del caso simulado de Paula ($320.000 de pasajes). Solo vale para un vuelo que canceló la aerolínea y que la persona no usó. Cierra pidiendo mandarlo.

- **Clienta (Cande):** ¡Detective! ¡Me cancelaron el vuelo, y me hicieron un regalo!
- **Detective:** ¿Un regalo? ¡No lo abras! ¡Visión lupa! ¡Es un voucher!
- **Clienta:** ¿Y mis trescientos veinte mil?
- **Detective:** ¿Quién canceló?
- **Clienta:** ¡La aerolínea!
- **Detective:** ¿Y viajaste igual?
- **Clienta:** ¡No!
- **Detective:** ¡Entonces podés pedir la plata! Por el mismo medio con el que pagaste. Uno: guardás el aviso. Dos: juntás los tickets. Tres: pedís el reembolso, por escrito. Tienen treinta días.
- **Clienta:** ¿Y si no contestan?
- **Detective:** ¡Hay una conciliación gratis, y por internet! Yo te preparo el reclamo, y vos lo mandás. Mandáselo al que está por viajar.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Internet (`caso-internet`)

Metáfora: un módem dormido con telarañas y un almanaque que se va tachando; el bicho muerde el cable. Datos del caso simulado de Carla ($45.000 por mes, 11 días, $16.500). El monto final lo define la autoridad: se dice "pedís", no "te corresponden". Cierra pidiendo comentar INTERNET.

- **Clienta (Cande):** ¡Detective! ¡Once días sin internet, y me cobraron el mes entero!
- **Detective:** ¡Visión lupa, al cable! ¡Ahí está el que se lo come!
- **Clienta:** ¿Y se puede hacer algo?
- **Detective:** ¡La cuenta es fácil! Cuarenta y cinco mil por mes, son mil quinientos por día. Por once días: ¡dieciséis mil quinientos!
- **Clienta:** Llamé cinco veces, ¡y nada!
- **Detective:** ¿Anotaste el número de reclamo? ¡Sin número, no hay caso! Uno: anotás los días. Dos: pedís el número. Tres: esperás tres días hábiles.
- **Clienta:** ¿Y si no me contestan?
- **Detective:** ¡Vamos al ENACOM! ¡Y es gratis! Y revisá la factura: a veces hay otro bicho. ¿Te quedaste sin internet? Comentá internet, y te envío más información.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

### Guion del Caso Silencio (`caso-silencio`)

Metáfora: un buzón que ronca, con el bicho dormido arriba de la carta. Datos del caso simulado de Rubén. Dice los dos límites: la Superintendencia no obliga a pagar y el plazo de un año sigue corriendo. Cierra pidiendo guardar.

- **Cliente (Abuelo Ramon):** ¡Detective! Me entraron a robar, ¡y el seguro no me contesta!
- **Detective:** Shhh... ¿Escuchás? ¡Alguien ronca!
- **Cliente:** ¡Les mandé todos los papeles!
- **Detective:** ¡Visión lupa! ¿Hace cuánto?
- **Cliente:** ¡Treinta y cuatro días!
- **Detective:** ¡Pasaron los treinta! Si no contestan en ese plazo, la ley lo toma como aceptado. Uno: las fechas. Dos: la póliza, que dice hasta cuánto. Tres: el reclamo, por escrito.
- **Cliente:** ¿Y si siguen durmiendo?
- **Detective:** ¡Vamos a la Superintendencia de Seguros! Los controla, pero no los obliga a pagar. Y ojo: ¡tenés un año para ir a juicio, y el reloj no frena! Guardá este video, junto a tu póliza.
- **Lema:** ¿Te falta plata? ¡Llamá al detective!

**Excepciones del Caso Caja:** están en el manual (compras online). En pantalla, tres dibujos: algo a medida, comida y un archivo descargado.
