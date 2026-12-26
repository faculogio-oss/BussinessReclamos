# BussinessReclamos

Negocio de recuperación de reclamos de dinero contra empresas en Argentina, sin abogado y a comisión: el cliente reclama a su nombre, nosotros preparamos todo y cobramos el 25 % solo si recupera.

## Documentos

| Archivo | Qué contiene |
| --- | --- |
| [donde-quedamos.md](donde-quedamos.md) | **Por acá se retoma:** estado del proyecto y próximos pasos. |
| [manual-reclamos-sin-abogado.md](manual-reclamos-sin-abogado.md) | **El documento principal.** La escalera de reclamo, el ranking de nichos y el paso a paso de cada uno (ARCA, bancos, luz, compras, prepagas, vuelos, telefonía), con pruebas, plazos y fuentes. |
| [mapa-reclamos.html](mapa-reclamos.html) | **La versión visual del manual**, como mapa conceptual: cada tema se toca y abre su ficha con pasos, plazos, pruebas y errores, y se puede marcar como aprendido. Se abre con doble clic en el navegador. También está en Claude: https://claude.ai/artifact/F5c6vvUFG3GLBHwYuubqUU |
| [simulacion-caso.md](simulacion-caso.md) | Un caso ficticio completo, de la consulta por WhatsApp al cobro de la comisión: seguro bancario no contratado, reclamo al banco y al BCRA. |
| [simulacion-caso-2-compra-online.md](simulacion-caso-2-compra-online.md) | Segundo caso ficticio: una notebook que falla en garantía. Reparación fallida, empresa que no contesta, audiencia de conciliación, negociación y pago atrasado. |
| [simulacion-caso-3-arca.md](simulacion-caso-3-arca.md) | Tercer caso ficticio: la devolución del 30 % de ARCA. Quién puede pedirla, planilla de control, pedido mes por mes, pedido de explicaciones de ARCA y tareas para antes del 1 de enero. |
| [simulacion-caso-4-luz.md](simulacion-caso-4-luz.md) | Cuarto caso: heladera y televisor quemados por un corte. Cuidar la prueba, informe técnico y reclamo ante el ENReGE. |
| [simulacion-caso-5-prepaga.md](simulacion-caso-5-prepaga.md) | Quinto caso: un reintegro pagado de menos. Leer el contrato, Superintendencia de Servicios de Salud y urgencias que no se toman. |
| [simulacion-caso-6-vuelos.md](simulacion-caso-6-vuelos.md) | Sexto caso: un vuelo cancelado en Argentina (ANAC) y uno demorado desde Madrid (AESA). |
| [simulacion-caso-7-telefonia.md](simulacion-caso-7-telefonia.md) | Séptimo caso: once días sin internet y un cobro indebido. ENACOM y cómo repetir el caso con vecinos. |
| [redes/identidad-y-cuentas.md](redes/identidad-y-cuentas.md) | Nombre, descripciones, foto de perfil, colores y pasos para crear Instagram y TikTok. |
| [simulacion-caso-8-seguros.md](simulacion-caso-8-seguros.md) | Octavo caso: un robo que el seguro no quería pagar. Plazos de la ley, póliza y Superintendencia de Seguros. |
| [simulacion-caso-9-boletas.md](simulacion-caso-9-boletas.md) | Noveno caso: una boleta de luz al triple. Regla del 75 %, foto del medidor y diferencias con gas y agua. |
| [redes/videos-metodo-y-guiones.md](redes/videos-metodo-y-guiones.md) | Formato de los videos, diez guiones, orden de publicación y cómo producirlos. |
| [redes/referencias.md](redes/referencias.md) | Videos de otros que sirven de referencia, con cifras y qué tomamos de cada uno. |
| [nichos-nuevos.md](nichos-nuevos.md) | Propuesta de nichos para sumar (seguros y boletas ya están en el manual): suscripciones, viajes, encomiendas y micros. |
| [guia-de-negocio.md](guia-de-negocio.md) | La primera versión del plan: modelo de ingresos, captación (boca a boca e Instagram), skills, métricas y plan de 90 días. Todavía plantea un abogado asociado, idea que después se descartó. |
| [CLAUDE.md](CLAUDE.md) | Contexto y decisiones del proyecto para que Claude retome el trabajo en cualquier PC. |

## Cómo usarlo desde otra PC

**La primera vez** hay que clonar el repo (descargarlo entero). En PowerShell, dentro de la carpeta donde lo quieras:

```powershell
git clone https://github.com/faculogio-oss/BussinessReclamos.git
```

Después abrí la carpeta `BussinessReclamos` en Claude Code y trabajá normalmente.

**Las veces siguientes**, para bajar los últimos cambios, alcanza con pedirle a Claude "hacé git pull" o correr:

```powershell
git pull
```

**Para subir lo que cambiaste** pedile a Claude "subí los cambios al repo" (hace commit y push).

Regla práctica: antes de empezar a trabajar en una PC, `git pull`; al terminar, subir los cambios. Así las dos PCs quedan iguales.
