# Imagen

## Luz

Tres fuentes, cada una con un motivo: lámpara cálida alta a la derecha (principal), relleno frío y tenue del otro lado, luz de calle a través de la persiana. El contraste cálido-frío da color sin agregar colores. La lámpara va hacia el blanco cálido `(1, .74, .50)`: con valores más bajos todo queda naranja.

## Materiales

Lo perfecto parece plástico. Cada material lleva desgaste, manchas en el brillo y relieve chico: madera con veta larga y poro, papel con fibra y algo de luz que lo traspasa, bronce con pátina. Ya están en `scripts/estudio.py`.

## Cámara

- Medidas reales en centímetros: así el desenfoque y las sombras salen creíbles solos.
- Lente de 36 a 56 mm (alto del sensor 36). Diafragma 2,4 a 3,2; con lupa 5,6. En la apertura con silueta, 1,6.
- La cámara mira desde quien está sentado a la mesa, entre 35 y 60 grados. Cenital puro parece escaneo.
- Dejar aire abajo para el subtítulo y una esquina de otro objeto arriba para dar profundidad.

## Papeles

- Tipografías del rubro: Liberation Mono para resúmenes, FreeMono negrita para máquina de escribir, Liberation Serif para informes, Inter para pantallas.
- Hoja principal a escala 5 si se la ve de cerca. Con menos, la letra se empasta.
- La hoja principal un poco más alta (`z=.16`) y las de atrás casi planas (`curva=.02`), si no se atraviesan.

## Lupa

Es un lente de verdad: aumenta por refracción. Va a unos 5 cm del papel. El centro del lente tiene que caer en la recta entre la cámara y el renglón (función `pl` del ejemplo); si se pone justo encima, muestra otra parte de la hoja.

## Personas

Solo silueta a contraluz, con sombrero, cuello levantado y desenfoque. Con luz en la cara se nota que es un modelo. Tampoco se muestran manos: mal hechas arruinan el video y no hacen falta.

## Color final

Lo pone `montaje.py`: un poco menos de saturación, sombras apenas azules, bordes más oscuros, brillo suave de lente y grano fino. No agregar filtros encima.
