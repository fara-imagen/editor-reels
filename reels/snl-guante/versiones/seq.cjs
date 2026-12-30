// node seq.cjs A|B desde hasta [paso]  -> cuadros 3D animados de la version 1
const p = require('puppeteer-core'), fs = require('fs');
const sm = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * x * (x * (x * 6 - 15) + 10); };
const K = (t, ks) => { let v = ks[0][1]; for (let i = 1; i < ks.length; i++) { const [a, va] = ks[i - 1], [b, vb] = ks[i]; if (t >= a) v = va + (vb - va) * sm((t - a) / (b - a)); } return v; };
const lin = (t, a, b, x, y) => x + (y - x) * Math.min(1, Math.max(0, (t - a) / (b - a)));
const A = (t) => ({
  rx: K(t, [[0, -52], [11.5, -52], [12.7, -24]]), rz: K(t, [[11.5, 0], [12.7, 1]]) === 0 ? lin(t, 0, 11.5, 62, 22) : (1 - K(t, [[11.5, 0], [12.7, 1]])) * 22,
  ancho: K(t, [[0, 18], [2.7, 18], [3.7, 16], [4.4, 16], [6.0, 18], [8.2, 18], [9.4, 16], [11.5, 16], [12.7, 11.6]]),
  cy: K(t, [[0, -1.9], [2.7, -1.9], [3.7, -2.3], [4.4, -2.3], [6.0, -1.0], [8.2, -1.0], [9.4, -2.3], [11.5, -2.3], [12.7, 0]]),
  exp: K(t, [[11.5, 0.9], [12.7, 0.66]]), pieza: t > 3.9 && t < 9.5, llena: Math.max(0.02, K(t, [[3.9, 0], [4.6, 1]])),
  sube: K(t, [[4.7, 0], [6.2, 4.6], [8.1, 4.8], [9.5, 19]]), gira: K(t, [[4.7, 0], [6.2, 0], [9.5, 40]]),
});
const G = 24.99, B = (t) => {
  let bola = null; if (t > 21.9) bola = 7.2 - 2.2 * sm((t - 21.9) / 0.6); // espera arriba
  if (t > 24.35) { const u = (t - 24.35) / 0.64; bola = 5.0 * (1 - Math.min(1, u * u)); }
  if (t > G) { const h = [[0, 0.5, 0.9], [0.5, 0.36, 0.38], [0.86, 0.24, 0.14]].find(([a, d]) => t - G >= a && t - G < a + d); const r = h ? (t - G - h[0]) / h[1] : 0; bola = h ? h[2] * 4 * r * (1 - r) : 0; }
  const ondas = t > G ? [0, 1, 2, 3, 4, 5].map((i) => (t - G - i * 0.42) / 1.5).filter((q) => q > 0 && q < 1).map((q) => [0.4 + q * 1.1, (1 - q) * 0.95]) : [];
  return {rx: -64, rz: lin(t, 19.4, 28.4, 10, 27), ancho: 9, cy: 1.35, molde: false, pieza: true, bola, ondas, exp: 0.9};
};
(async () => {
  const [S, a, b, paso = 1] = process.argv.slice(2), f = {A, B}[S], sz = {A: [1080, 1280], B: [1080, 1000]}[S];
  const br = await p.launch({executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const g = await br.newPage(); g.on('pageerror', (e) => console.log('ERR', e.message)); await g.setContent('<body>'); await g.addScriptTag({path: __dirname + '/bundle.js'});
  fs.mkdirSync(`${__dirname}/sec${S}`, {recursive: true}); const t0 = Date.now(); let n = 0;
  for (let i = +a; i < +b; i += +paso) { const u = await g.evaluate((o) => window.dibujar(o), {w: sz[0], h: sz[1], ss: 1.5, cuadros: [f(i / 30)]}); fs.writeFileSync(`${__dirname}/sec${S}/${String(i).padStart(4, '0')}.webp`, Buffer.from(u.split(',')[1], 'base64')); n++; }
  console.log(S, n, 'cuadros', (Date.now() - t0) / n, 'ms c/u'); await br.close();
})();
