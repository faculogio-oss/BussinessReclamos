# Simulación de un caso: de la consulta al cobro

21 de diciembre de 2026

> Documento original: https://claude.ai/artifact/MavEjQdCMa9wipxTMVxYW4

Este caso es ficticio: la clienta, el banco, los montos y los mensajes son inventados para mostrar cómo funciona el negocio de punta a punta. Las normas y los organismos que aparecen son reales.

## El caso en una tabla

Laura, docente de 41 años de Rosario, recuperó **$84.600** que su banco le cobró durante 9 meses por un seguro que nunca contrató. Tardó 41 días, ella no pagó nada por adelantado y el negocio cobró **$21.150** de comisión con unas 2 horas de trabajo.

| Día | Qué pasó | Quién actúa | Nuestro tiempo |
| --- | --- | --- | --- |
| 0 | Laura escribe por WhatsApp; hacemos el diagnóstico | Laura y nosotros | 25 min |
| 1 | Firma el acuerdo de servicio y manda los resúmenes | Laura | 10 min |
| 2 | Presenta el reclamo al banco con el texto que le preparamos | Laura, guiada por nosotros | 20 min |
| 14 | El banco confirma la baja pero devuelve un solo mes | Banco | 15 min (análisis) |
| 15 | Laura presenta el reclamo ante el BCRA | Laura, guiada por nosotros | 25 min |
| 41 | El banco devuelve los 8 meses restantes | Banco | — |
| 43 | Laura paga la comisión; pedimos el testimonio | Laura y nosotros | 15 min |
| — | Seguimiento de plazos durante todo el caso | Nosotros | 20 min |

Los días son corridos. Los tiempos de respuesta del banco y del BCRA siguen las reglas reales: el banco tiene 10 días hábiles para responder, y si responde mal se puede ir al BCRA.

## Día 0: el primer mensaje

Laura llega por recomendación de una amiga. La conversación por WhatsApp tiene un objetivo: en pocos minutos saber si hay caso y qué papeles hacen falta, sin abrumarla.

> **Laura:** Hola, me pasó tu número Carolina. Me di cuenta de que el banco me cobra todos los meses un seguro que yo nunca pedí. Fui a la sucursal y me dijeron que lo dé de baja por la app, pero lo que ya me cobraron "no se devuelve". ¿Se puede hacer algo?
>
> **Nosotros:** ¡Hola, Laura! Sí, en muchos casos se puede recuperar todo lo cobrado. Te hago unas preguntas rápidas: ¿cómo se llama el seguro en el resumen y cuánto te cobran por mes? ¿Desde cuándo? ¿Recordás haber firmado o aceptado algo en la app?
>
> **Laura:** Dice "Seguro Protección Cartera", $9.400 por mes. Creo que desde marzo. No firmé nada, solo uso la cuenta para cobrar el sueldo.
>
> **Nosotros:** Perfecto. ¿Ya diste de baja el seguro? ¿Y podés descargar desde el home banking los resúmenes de la cuenta desde febrero hasta hoy?
>
> **Laura:** No lo di de baja todavía. Los resúmenes los puedo bajar, sí.
>
> **Nosotros:** Genial. Dalo de baja hoy mismo por la app, así no te cobran otro mes, y guardá la captura con la fecha. La devolución de lo que ya te cobraron la pedimos aparte, por escrito. Te explico cómo trabajamos: vos reclamás a tu nombre y nosotros preparamos todo y te guiamos en cada paso. Si no recuperás nada, no pagás nada; si recuperás, nos pagás el 25 % de lo que te devuelvan. ¿Te sirve?
>
> **Laura:** Dale, me sirve.

**Lo que buscamos en esta charla:** el nombre exacto del cargo, el monto, desde cuándo, si hubo consentimiento y si ya hizo algún reclamo. Con eso ya se puede hacer el diagnóstico.

## Día 0: el diagnóstico

Con los datos del chat, Claude arma la ficha del caso en minutos. El veredicto: **caso viable, de riesgo bajo**, porque la carga de probar que Laura aceptó el seguro es del banco.

| Punto | Análisis |
| --- | --- |
| Nicho | Bancos y tarjetas: cargo por un producto no contratado |
| Qué se reclama | Devolución de 9 cobros de $9.400 (marzo a noviembre de 2026) = **$84.600**, y la baja del seguro |
| Por qué corresponde | Un banco no puede cobrar productos o servicios que el usuario no aceptó de forma expresa (normas del BCRA de protección de usuarios de servicios financieros y Ley 24.240 de Defensa del Consumidor) |
| Quién tiene que probar | El banco: si dice que Laura aceptó, tiene que mostrar el consentimiento (firma, aceptación digital con fecha, hora y registro) |
| Escalera prevista | Reclamo escrito al banco → 10 días hábiles → reclamo ante el BCRA si no devuelve todo |
| Plazos de Laura | Ninguno urgente; conviene reclamar ya para cortar los cobros |
| Pruebas necesarias | Resúmenes de cuenta de febrero a noviembre; captura de la baja; DNI |
| Riesgo | Que el banco tenga una aceptación digital real (por ejemplo, una casilla tildada al abrir la cuenta sueldo). En ese caso, igual se puede discutir si la información fue clara |
| Comisión esperada | 25 % de $84.600 = $21.150 |

**Por qué el diagnóstico va primero:** decide si se toma el caso. Si Laura hubiera firmado el seguro en papel, se le habría explicado que solo correspondía darlo de baja, y el caso se cerraba ahí, sin cobrarle nada.

## Día 1: el acuerdo y los documentos

Antes de redactar nada, Laura firma un acuerdo de servicio corto y manda sus papeles. El acuerdo deja claro que ella es la titular del reclamo y que solo paga si recupera.

### El acuerdo de servicio (resumen)

1. **Qué hacemos:** analizar el caso, preparar los textos de los reclamos, indicar dónde y cuándo presentarlos y hacer el seguimiento de los plazos.
2. **Qué hace Laura:** presentar los reclamos a su nombre, con sus propios usuarios, y avisarnos de cualquier respuesta o pago.
3. **Qué no hacemos:** no la representamos ante el banco ni ante ningún organismo, no usamos sus claves y no damos patrocinio legal.
4. **Honorarios:** el 25 % de lo que efectivamente le devuelvan, a pagar dentro de los 5 días hábiles de recibido el dinero. Si no recupera nada, no paga nada.
5. **Datos personales:** usamos sus datos solo para este reclamo, los guardamos con acceso restringido y los borramos al cerrar el caso si ella lo pide (Ley 25.326).
6. **Desistimiento:** puede dejar el servicio cuando quiera. Si después cobra gracias a un reclamo que ya presentamos, corresponde la comisión.

Se firma con una firma digital simple: un PDF que Laura firma desde el celular o un "acepto" por escrito.

### Los documentos que manda Laura

- [x] Resúmenes de la caja de ahorro de febrero a noviembre de 2026 (PDF descargados del home banking).
- [x] Captura de la baja del seguro en la app, con fecha y hora.
- [x] Foto del DNI.

### Lo que hace Claude con esos papeles

Lee los 10 resúmenes y arma este cuadro, que después se adjunta al reclamo:

| Mes | Fecha del débito | Concepto | Monto |
| --- | --- | --- | --- |
| Marzo | 03/03/2026 | Seguro Protección Cartera | $9.400 |
| Abril | 03/04/2026 | Seguro Protección Cartera | $9.400 |
| Mayo a noviembre | día 3 de cada mes | Seguro Protección Cartera | $65.800 (7 × $9.400) |
| **Total** | | | **$84.600** |

También confirma que en el resumen de febrero no hay ningún cargo: el seguro empezó sin aviso en marzo. Es un dato que fortalece el reclamo.

## Día 2: el reclamo al banco

Laura carga el reclamo en la sección "Reclamos" del home banking, con el texto que le preparamos y los PDF adjuntos. El sistema le da el número **R-55821**, que es lo más importante de este paso: sin él no se puede ir al BCRA.

### El texto que presenta Laura

> **Asunto:** Reclamo por débitos de un seguro no contratado. Solicitud de devolución.
>
> Me dirijo a Banco Ejemplo S.A. en mi carácter de titular de la caja de ahorro en pesos n.º 123-456789/0 (cuenta sueldo), Laura Gómez, DNI 28.000.000.
>
> Entre el 3 de marzo y el 3 de noviembre de 2026 se debitaron de mi cuenta nueve cargos mensuales de $9.400 en concepto de "Seguro Protección Cartera", por un total de $84.600, según el detalle adjunto. Nunca solicité ni acepté ese seguro, ni en papel ni por medios electrónicos. El 1 de diciembre de 2026 lo di de baja desde la aplicación (se adjunta la constancia).
>
> Las normas del Banco Central sobre protección de los usuarios de servicios financieros y la Ley 24.240 de Defensa del Consumidor exigen el consentimiento expreso del usuario para cobrar productos o servicios. Si el banco considera que existió ese consentimiento, solicito que me envíe la constancia correspondiente, con la fecha, la hora y el medio por el que lo habría prestado.
>
> Por lo expuesto, solicito:
>
> 1. La devolución de los $84.600 debitados, acreditados en la misma cuenta.
> 2. La confirmación por escrito de la baja definitiva del seguro.
> 3. Una respuesta dentro del plazo de 10 días hábiles que fijan las normas del Banco Central.
>
> Adjunto: detalle de los débitos, resúmenes de marzo a noviembre de 2026 y constancia de la baja.
>
> Laura Gómez

### Por qué el texto está escrito así

- **Pide montos exactos** y adjunta el detalle: no deja nada para que el banco interprete.
- **Da vuelta la carga de la prueba:** si el banco dice que Laura aceptó, tiene que mostrarlo.
- **Nombra el plazo de 10 días hábiles,** lo que le avisa al banco que Laura conoce el paso siguiente.
- **Es corto y sin enojo.** Un tono correcto ayuda a que lo resuelva el primer empleado que lo lee.

Desde ese día, Claude anota en la planilla el vencimiento: 10 días hábiles desde el día 2, es decir, alrededor del día 14 corrido.

## Día 14: la respuesta del banco y la decisión

El banco responde en el plazo, pero solo en parte: confirma la baja y devuelve **un mes ($9.400)** "como gesto comercial", alegando que Laura aceptó el seguro en la app. Es la respuesta más común: los bancos ofrecen poco para cerrar el reclamo.

### La respuesta del banco

> Estimada cliente: en relación con su reclamo R-55821, le informamos que el producto "Seguro Protección Cartera" fue dado de baja. Según nuestros registros, el producto fue aceptado a través de canales digitales el 28/02/2026. No obstante, y como gesto comercial, procedimos a reintegrar el importe correspondiente a un período mensual ($9.400). Damos por finalizado su reclamo.

### El análisis de Claude

| Punto | Lectura |
| --- | --- |
| ¿Mostró el consentimiento? | No. Dice que existe, pero no adjunta la constancia que Laura pidió |
| ¿Qué dice Laura? | El 28 de febrero entró a la app para ver el sueldo; no recuerda haber aceptado nada. Puede haber sido una ventana emergente con un botón de "Aceptar" |
| ¿Cuánto falta? | $84.600 − $9.400 = **$75.200** |
| ¿Vale la pena seguir? | Sí. Es gratis, el BCRA le va a pedir al banco la prueba y, si el banco no la tiene o es una aceptación poco clara, suele devolver |

### La decisión la toma Laura

Le explicamos las dos opciones con sus riesgos:

1. **Aceptar los $9.400 y cerrar.** Comisión: $2.350.
2. **Reclamar ante el BCRA por los $75.200 que faltan,** sin costo y sin riesgo de perder lo ya devuelto. Puede tardar algunas semanas.

Laura elige la opción 2. Es importante que la elección sea de ella: el reclamo es suyo y nosotros solo le damos la información para decidir.

## Día 15: el reclamo ante el BCRA

Laura completa el formulario web de reclamos de usuarios de servicios financieros del BCRA ([cómo reclamar ante el BCRA](https://www2.bcra.gob.ar/bcrayvos/Como-hacer-un-reclamo-ante-el-Banco-Central.asp)). Nosotros le preparamos el texto y la lista de adjuntos, y la acompañamos por videollamada mientras lo carga. El BCRA no resuelve el caso por ella: le traslada el reclamo al banco y le exige una respuesta fundada, y eso es lo que suele destrabarlo.

### Datos que pide el formulario

- Datos de Laura y de la entidad (Banco Ejemplo S.A.).
- El número de reclamo previo: **R-55821**, con la fecha de presentación.
- La respuesta del banco.
- Una descripción del problema y lo que se pide.

### El texto de la descripción

> El 3 de diciembre de 2026 reclamé a Banco Ejemplo S.A. (reclamo R-55821) la devolución de $84.600 debitados de mi cuenta sueldo entre marzo y noviembre de 2026 por un "Seguro Protección Cartera" que nunca contraté. Pedí expresamente que, si el banco consideraba que yo lo había aceptado, me enviara la constancia de ese consentimiento.
>
> El banco respondió que el seguro habría sido aceptado por canales digitales el 28/02/2026, pero no envió ninguna constancia. Solo reintegró $9.400 "como gesto comercial".
>
> Solicito la intervención del Banco Central para que el banco:
>
> 1. Acredite el consentimiento expreso que alega, con la fecha, la hora, el medio y el texto que me habría sido mostrado; o, en su defecto,
> 2. Me devuelva los $75.200 restantes.
>
> Adjunto: reclamo original, respuesta del banco, detalle de los débitos y resúmenes de cuenta.

### Qué cambió respecto del primer reclamo

- **Es más corto,** porque el BCRA ya tiene los adjuntos.
- **Señala la contradicción del banco:** dice que hubo consentimiento, pero no lo muestra.
- **Pide el monto que falta,** no el total, para reconocer lo que ya se devolvió.

Se anota en la planilla un control semanal del estado del reclamo en el BCRA.

## Día 41: el banco devuelve y se cobra la comisión

Después del traslado del BCRA, el banco no puede mostrar una aceptación válida y acredita los **$75.200** que faltaban. Laura recupera el total de lo cobrado.

> **Laura:** ¡Me acaban de depositar $75.200! No lo puedo creer.
>
> **Nosotros:** ¡Excelente, Laura! Con los $9.400 del primer reintegro, recuperaste los $84.600 completos. Como acordamos, la comisión es el 25 %: $21.150. Te paso el alias para la transferencia y te mando la factura.

### Las cuentas del caso

| Concepto | Monto |
| --- | --- |
| Primer reintegro del banco (día 14) | $9.400 |
| Devolución después del BCRA (día 41) | $75.200 |
| **Total recuperado por Laura** | **$84.600** |
| Comisión del 25 % | $21.150 |
| **Lo que le queda a Laura** | **$63.450** |

### El cierre

1. **Día 43:** Laura transfiere la comisión y se emite la factura C del monotributo.
2. **Testimonio:** se le pide un mensaje corto y permiso para contar el caso sin su nombre ni datos (para el futuro contenido en redes).
3. **Referido:** se le cuenta que, si recomienda a alguien, recibe un beneficio.
4. **Archivo:** la carpeta del caso se cierra y se borran los datos que ya no hacen falta, como se acordó.

## Qué nos dejó el caso

Un caso de este tipo deja unos **$21.150 por 2 horas y 10 minutos de trabajo**, un testimonio, un posible referido y, en este caso, un segundo reclamo para la misma clienta.

### El segundo reclamo

En la charla del día 0, Laura comentó que en 2026 compró varias veces en plataformas extranjeras pagando con tarjeta en pesos. No está inscripta en Ganancias ni en Bienes Personales, así que probablemente pueda pedir la **devolución de las percepciones de ARCA** desde el 1 de enero de 2027. Es un caso nuevo para una clienta que ya confía en nosotros.

### Qué se anota en el manual

- Los bancos suelen ofrecer primero un reintegro parcial "como gesto comercial". No hay que aceptarlo sin evaluar el resto.
- Pedir desde el primer reclamo la constancia del consentimiento es lo que gana el caso en el BCRA.
- El tiempo real: 12 días hasta la respuesta del banco y 26 días más hasta la devolución tras el BCRA.
- Aconsejar al cliente que dé de baja el servicio el mismo día de la consulta, para que no le cobren otro mes.

### Lo que podía salir mal y cómo se manejaba

| Si pasaba esto | Qué hacíamos |
| --- | --- |
| El banco mostraba una aceptación clara y firmada | Se le explicaba a Laura que solo correspondía la baja y se cerraba el caso sin cobrarle |
| El banco no respondía en 10 días hábiles | Se iba directo al BCRA, sin esperar más |
| El BCRA no lograba la devolución | Se ofrecía un reclamo en defensa del consumidor o se cerraba, explicando que el paso siguiente es judicial |
| Laura cobraba y no pagaba la comisión | Se le recordaba el acuerdo firmado; por eso conviene empezar con gente de confianza y casos documentados |

### Cómo se vuelve una skill

Después de tres casos como este, los pasos se fijan en la skill `reclamo-bancario`:

1. Recibe los resúmenes y detecta los cargos sospechosos.
2. Arma el cuadro de débitos y el total.
3. Redacta el reclamo al banco con el pedido de constancia de consentimiento.
4. Analiza la respuesta y redacta el reclamo ante el BCRA si hace falta.
5. Agenda los plazos en la planilla.

Con la skill, el trabajo de un caso así baja de 2 horas a menos de 1, y la calidad no depende de quién lo atienda.
