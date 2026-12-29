const p = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await p.launch({executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const g = await b.newPage(); g.on('console', (m) => console.log(m.text())); g.on('pageerror', (e) => console.log('ERR', e.message));
  const font = fs.readFileSync('/home/user/editor-reels/public/archivo.woff2').toString('base64');
  await g.setContent(`<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900}</style><body>`);
  await g.addScriptTag({path: 'bundle.js'});
  const sm = (x) => x * x * (3 - 2 * x), J = {
  A: {w: 700, h: 900, ancho: 12.8, cam: {elev: 20, y: 7.0}, mate: {bombilla: 'recta'}, cuadros: [{giro: 0}]},
  B: {w: 700, h: 900, ancho: 12.8, cam: {elev: 24, y: 7.0}, mate: {bombilla: 'curva'}, cuadros: [{giro: 14}]},
  C: {w: 700, h: 900, ancho: 12.8, cam: {elev: 20, y: 7.0}, mate: {bombilla: 'corta', color: {vaso: 0xe6e2da, aro: 0xb30f1c, dentro: 0x9c0d18, interior: 0xd8d3c9}}, cuadros: [{giro: 0}]},
  };
  for (const [n, o] of Object.entries(J)) { const t = Date.now(), u = await g.evaluate((o) => window.dibujar(o), o); const buf = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(`out/${n}.webp`, buf); console.log(n, buf.length >> 10, 'KB', Date.now() - t, 'ms'); }
  await b.close();
})();
