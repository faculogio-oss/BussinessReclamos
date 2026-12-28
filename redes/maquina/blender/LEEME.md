# Luz de cine con Blender

La película se mueve en Three.js (`3d/*.js`) y cada cuadro se ilumina en Blender. Son tres pasos, desde `redes/maquina`:

1. **Pasar los cuadros:** `TRES=carpeta/package PASAR=carpeta-pase PROCESOS=4 node producir-3d.js caso-dolar`. Con `LISTA=25,300` pasa solo esos cuadros, para probar.
2. **Iluminar:** `blender -b --python-exit-code 1 -P blender/luz.py -- carpeta-pase carpeta-luz todos 0/2 720 8` y, a la vez, lo mismo con `1/2`. Saltea lo ya hecho: si se corta, se lanza de nuevo.
3. **Armar el video:** `TRES=carpeta/package LUZ=carpeta-luz CUADROS=carpeta-cuadros PROCESOS=4 node producir-3d.js caso-dolar`.

**Blender 4.5 LTS** es gratis y se baja de `download.blender.org`, sin instalar. En la nube, que no tiene placa de video, un video de 46 segundos lleva unas cuatro horas; por eso, antes se prueban diez cuadros sueltos.

Cada escena nueva tiene que devolver `heroe:h`, para que la visión lupa se dibuje bien.
