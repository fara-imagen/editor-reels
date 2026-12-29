import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const V = (x, y) => new THREE.Vector2(x, y);
const C = {vaso: 0x94a6c2, aro: 0x3a4a6e, dentro: 0x33425f};
// curva suave entre puntos de perfil
const perfil = (pts, n = 120, tens = 0.5) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal', tens); return c.getSpacedPoints(n).map((p) => V(Math.max(0, p.x), p.y)); };
let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;

const lienzoRelieve = (marca) => {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 1024; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 4096, 1024);
  if (marca) {
    const cx = 2048, cy = 560; g.translate(cx, cy); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
    // recuadro apenas hundido y marca en relieve, como en el mate real
    g.fillStyle = '#5a5a5a'; g.beginPath(); g.roundRect(-330, -300, 660, 600, 26); g.fill();
    g.strokeStyle = '#b0b0b0'; g.lineWidth = 16; g.stroke(); g.fillStyle = g.strokeStyle = '#fff';
    if (marca === 'snail') {
      g.lineWidth = 30; g.beginPath();
      for (let i = 0; i <= 200; i++) { const a = i / 200 * Math.PI * 4.7 - 0.4, r = 10 + i / 200 * 112; g[i ? 'lineTo' : 'moveTo'](20 + r * Math.cos(a), -118 + r * Math.sin(a)); } g.stroke();
      g.beginPath(); g.moveTo(-210, 62); g.quadraticCurveTo(-60, 52, 20, 18); g.quadraticCurveTo(130, -26, 160, 0); g.quadraticCurveTo(200, 4, 226, -72); g.stroke();
      g.font = '700 190px Archivo'; g.textAlign = 'center'; g.fillText('Snail', 0, 232);
    } else { g.font = '800 178px Archivo'; g.textAlign = 'center'; g.fillText('TU', 0, -20); g.fillText('LOGO', 0, 170); }
  }
  const b = document.createElement('canvas'); b.width = 4096; b.height = 1024; const h = b.getContext('2d'); h.filter = 'blur(4px)'; h.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(b); t.anisotropy = 16; return t;
};
const lienzoRanuras = () => {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 2048, 256); g.fillStyle = '#000';
  for (const x of [1024, 1024 - 370, 1024 + 370]) { g.beginPath(); g.roundRect(x - 135, 78, 270, 84, 42); g.fill(); }
  return new THREE.CanvasTexture(c);
};
export const mate = ({marca = 'snail', yerba = true, bombilla = true} = {}) => {
  const plast = (color, extra = {}) => new THREE.MeshPhysicalMaterial({color, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, side: THREE.DoubleSide, ...extra});
  const grupo = new THREE.Group(), vaso = new THREE.Group(), cuenco = new THREE.Group();
  const cuerpo = new THREE.LatheGeometry(perfil([[0, 0], [1.6, 0], [2.7, 0.12], [3.3, 0.6], [3.55, 1.4], [3.62, 3], [3.68, 5], [3.74, 6.3], [3.95, 7.1], [4.4, 7.65], [4.62, 7.95], [4.64, 8.25]], 200), 256, -Math.PI, Math.PI * 2);
  // u: alrededor; v: por altura, para que la marca no se deforme
  const pos = cuerpo.attributes.position, uv = cuerpo.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / 5.7 - 0.02);
  const bump = lienzoRelieve(marca); 
  vaso.add(new THREE.Mesh(cuerpo, plast(C.vaso, marca ? {bumpMap: bump, bumpScale: 9} : {})));
  vaso.add(new THREE.Mesh(new THREE.LatheGeometry(perfil([[0, 0.25], [2.6, 0.35], [3.3, 1.2], [3.5, 5], [3.6, 6.4], [4.3, 7.7], [4.5, 8.25], [4.64, 8.25]], 100), 160), plast(0x93a3bf)));
  // aro grueso, como el de las fotos
  cuenco.add(new THREE.Mesh(new THREE.LatheGeometry(perfil([[4.62, 8.12], [4.86, 8.2], [4.98, 8.6], [4.95, 9.2], [4.72, 9.62], [4.35, 9.74], [4.0, 9.58], [3.82, 9.3]], 90), 200), plast(C.aro)));
  cuenco.add(new THREE.Mesh(new THREE.LatheGeometry([V(4.62, 8.12), V(3.5, 8.0)], 160), plast(C.dentro)));
  cuenco.add(new THREE.Mesh(new THREE.LatheGeometry(perfil([[3.82, 9.3], [3.6, 8.75], [3.4, 8.1], [3.28, 7.5]], 30), 200, 0, Math.PI * 2), plast(C.dentro, {alphaMap: lienzoRanuras(), alphaTest: 0.5})));
  cuenco.add(new THREE.Mesh(new THREE.LatheGeometry(perfil([[3.28, 7.5], [3.18, 6.5], [3.1, 3], [2.9, 1.8], [2.2, 1.25], [0, 1.2]], 80), 160), plast(C.aro)));
  if (yerba) {
    const mat = new THREE.MeshStandardMaterial({roughness: 0.95, vertexColors: false, color: 0x6f7d34});
    const d = new THREE.Mesh(new THREE.CircleGeometry(3.32, 64), mat); d.rotation.x = -Math.PI / 2; d.position.y = 7.75; cuenco.add(d);
    const N = 5200, h = new THREE.InstancedMesh(new THREE.BoxGeometry(0.3, 0.035, 0.09), new THREE.MeshStandardMaterial({roughness: 0.9}), N);
    const o = new THREE.Object3D(), col = new THREE.Color(), tonos = [0x8a9a3f, 0x6d7e2e, 0xa3ad55, 0x59692a, 0xc2b877, 0x7b8b38];
    for (let i = 0; i < N; i++) { const a = rnd() * 6.283, r = 3.3 * Math.sqrt(rnd()), k = 0.35 + rnd() * 0.9;
      o.position.set(r * Math.cos(a), 7.76 + 0.34 * (1 - r / 3.4) + rnd() * 0.16, r * Math.sin(a)); o.rotation.set((rnd() - .5) * 1.1, rnd() * 6.28, (rnd() - .5) * 1.1); o.scale.set(k, 1, 0.5 + rnd()); o.updateMatrix(); h.setMatrixAt(i, o.matrix); h.setColorAt(i, col.set(tonos[Math.floor(rnd() * 6)])); }
    cuenco.add(h);
  }
  if (bombilla) {
    const metal = new THREE.MeshPhysicalMaterial({color: 0xdfe3e6, metalness: 1, roughness: 0.2});
    const b = new THREE.Group(), cur = new THREE.CatmullRomCurve3([[0.3, 6.5, 0.6], [-1.0, 10, 0.5], [-2.1, 13.0, 0.4], [-3.1, 15.4, 0.35], [-4.0, 16.7, 0.3]].map((p) => new THREE.Vector3(...p)));
    b.add(new THREE.Mesh(new THREE.TubeGeometry(cur, 80, 0.24, 20), metal));
    for (const u of [0.42, 0.47, 0.52]) { const p = cur.getPoint(u), r = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.09, 12, 32), metal); r.position.copy(p); r.lookAt(p.clone().add(cur.getTangent(u))); b.add(r); }
    const p = cur.getPoint(1), boq = new THREE.Mesh(new THREE.SphereGeometry(0.33, 24, 16), metal); boq.scale.set(1.5, 0.75, 0.9); boq.position.copy(p); boq.rotation.z = -0.95; b.add(boq);
    cuenco.add(b);
  }
  grupo.add(vaso, cuenco); return {grupo, vaso, cuenco};
};
let ren;
window.dibujar = async (o) => {
  await document.fonts.load('800 50px Archivo'); await document.fonts.load('700 50px Archivo');
  const {w, h, cols = 1, cuadros, cam, ancho} = o;
  ren ??= new THREE.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true});
  ren.setSize(w, h, false); ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.12; ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap;
  const esc = new THREE.Scene(); esc.environment = new THREE.PMREMGenerator(ren).fromScene(new RoomEnvironment(), 0.03).texture; esc.environmentIntensity = 0.55;
  const sol = new THREE.DirectionalLight(0xffffff, 2.6); sol.position.set(-9, 17, 9); sol.castShadow = true; sol.shadow.mapSize.set(2048, 2048); sol.shadow.bias = -0.0006; sol.shadow.normalBias = 0.05; sol.shadow.radius = 6;
  Object.assign(sol.shadow.camera, {left: -12, right: 12, top: 20, bottom: -12, near: 1, far: 50}); esc.add(sol);
  const contra = new THREE.DirectionalLight(0xbfe0ff, 1.1); contra.position.set(10, 6, -8); esc.add(contra);
  const m = mate(o.mate); esc.add(m.grupo); m.grupo.traverse((x) => { if (x.isMesh) x.castShadow = x.receiveShadow = true; });
  const al = ancho * h / w, c = new THREE.OrthographicCamera(-ancho / 2, ancho / 2, al / 2, -al / 2, 0.1, 200);
  const el = cam.elev * Math.PI / 180; c.position.set(0, cam.y + 60 * Math.sin(el), 60 * Math.cos(el)); if (cam.elev > 89) c.up.set(0, 0, -1); c.lookAt(0, cam.y, 0);
  const out = document.createElement('canvas'); out.width = w * cols; out.height = h * Math.ceil(cuadros.length / cols); const g = out.getContext('2d');
  cuadros.forEach((q, i) => { m.grupo.rotation.y = (q.giro ?? 0) * Math.PI / 180; m.cuenco.position.y = q.sube ?? 0; m.vaso.position.y = -(q.baja ?? 0); ren.render(esc, c); g.drawImage(ren.domElement, (i % cols) * w, Math.floor(i / cols) * h); });
  return out.toDataURL('image/webp', 0.92);
};
