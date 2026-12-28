# La serie: el detective que busca tu plata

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
| 3 | SEGURO | Bancos | Escenas armadas. Falta grabar la voz y dibujar |
| 4 | HELADERA | Luz | Escenas armadas. Falta grabar la voz y dibujar |
| 5 | CAJA | Compras | Falta |
| 6 | BOLETA | Boletas | Falta |
| 7 | REINTEGRO | Prepagas | Falta |
| 8 | VOUCHER | Vuelos | Falta |
| 9 | INTERNET | Telefonía | Falta |
| 10 | SILENCIO | Seguros | Falta |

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
