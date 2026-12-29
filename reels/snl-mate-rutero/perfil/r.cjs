const p = require('/home/user/tres/node_modules/puppeteer-core'), fs = require('fs');
(async () => { const b = await p.launch({executablePath: '/usr/bin/google-chrome', headless: true, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']});
  const g = await b.newPage(); g.on('console', (m) => /GL/.test(m.text()) || console.log(m.text())); g.on('pageerror', (e) => console.log('ERR', e.message)); await g.setContent('<body>'); await g.addScriptTag({path: 'b.js'});
  const D = JSON.parse(fs.readFileSync('cabeza.json')); for (const [n, o] of Object.entries(require(process.argv[2]))) fs.writeFileSync(n + '.png', Buffer.from((await g.evaluate((D, o) => dibujar(D, o), D, o)).split(',')[1], 'base64')); await b.close(); })();
