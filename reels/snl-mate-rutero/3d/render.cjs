const p = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await p.launch({executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const g = await b.newPage(); g.on('console', (m) => console.log(m.text())); g.on('pageerror', (e) => console.log('ERR', e.message));
  const font = fs.readFileSync('/home/user/editor-reels/public/archivo.woff2').toString('base64');
  await g.setContent(`<style>@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900}</style><body>`);
  await g.addScriptTag({path: 'bundle.js'});
  const sm = (x) => x * x * (3 - 2 * x), J = {
    frente: {w: 640, h: 1000, ancho: 11.4, cam: {elev: 24, y: 8.0}, mate: {marca: 'snail'}, cuadros: [{giro: 0}]},
    tulogo: {w: 640, h: 1000, ancho: 11.4, cam: {elev: 24, y: 8.0}, mate: {marca: 'tuya'}, cuadros: [{giro: 0}]},
  };
  if (process.argv[2] === 'todo') Object.assign(J, {
    solo: {w: 640, h: 640, ancho: 11.4, cam: {elev: 20, y: 5.0}, mate: {marca: 'snail', bombilla: false}, cuadros: [{giro: 0}]},
    arriba: {w: 420, h: 420, ancho: 11.4, cam: {elev: 89.9, y: 5}, mate: {marca: '', bombilla: true}, cuadros: [{giro: 200}]},
    espalda: {w: 640, h: 1000, ancho: 11.4, cam: {elev: 24, y: 8.0}, mate: {marca: ''}, cuadros: [{giro: 180}]},
    piezas: {w: 340, h: 663, cols: 12, ancho: 13.6, cam: {elev: 22, y: 6.6}, mate: {marca: 'snail', yerba: true, bombilla: true},
      cuadros: [...Array.from({length: 30}, (_, i) => ({giro: -75 * Math.pow(1 - i / 29, 3)})), ...Array.from({length: 30}, (_, i) => { const e = sm(i / 29); return {giro: 0, sube: 3.0 * e, baja: 5.0 * e}; })]},
  });
  for (const [n, o] of Object.entries(J)) { const t = Date.now(), u = await g.evaluate((o) => window.dibujar(o), o); const buf = Buffer.from(u.split(',')[1], 'base64'); fs.writeFileSync(`out/${n}.webp`, buf); console.log(n, buf.length >> 10, 'KB', Date.now() - t, 'ms'); }
  await b.close();
})();
