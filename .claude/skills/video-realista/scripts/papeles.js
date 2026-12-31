// Convierte los papeles de un video (HTML) en imágenes para Blender.
// Uso: node papeles.js papeles.html carpeta_salida
// Cada <section id="x" data-escala="4"> del HTML sale como x.png al tamaño de la sección por la escala.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
(async () => {
  const [, , html, out] = process.argv; fs.mkdirSync(out, { recursive: true });
  const b = await chromium.launch(); const src = path.resolve(html);
  const p0 = await b.newPage(); await p0.goto('file://' + src);
  const l = await p0.$$eval('section[id]', s => s.map(e => [e.id, +(e.dataset.escala || 4)])); await p0.close();
  await Promise.all(l.map(async ([id, k]) => {
    const p = await b.newPage({ viewport: { width: 1400, height: 1400 }, deviceScaleFactor: k }); await p.goto('file://' + src); await p.evaluate(() => document.fonts.ready);
    await p.locator('#' + id).screenshot({ path: path.join(out, id + '.png') }); console.log(id, k); await p.close();
  })); await b.close();
})();
