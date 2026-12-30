const p = require('puppeteer-core'), fs = require('fs');
(async () => {
  const b = await p.launch({executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const g = await b.newPage(); g.on('pageerror', (e) => console.log('ERR', e.message)); g.on('console', (m) => console.log(m.text()));
  await g.setContent('<body>'); await g.addScriptTag({path: __dirname + '/bundle.js'});
  for (const [n, o] of Object.entries(JSON.parse(fs.readFileSync(process.argv[2])))) { const t = Date.now(), u = await g.evaluate((o) => window.dibujar(o), o); fs.writeFileSync(`${__dirname}/out/${n}.webp`, Buffer.from(u.split(',')[1], 'base64')); console.log(n, Date.now() - t, 'ms'); }
  await b.close();
})();
