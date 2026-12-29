import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
const V = (x, y) => new THREE.Vector2(x, y);
const BASE = {interior: 0x7f90ab, vaso: 0x94a6c2, aro: 0x3a4a6e, dentro: 0x33425f};
// curva suave entre puntos de perfil
const perfil = (pts, n = 120, tens = 0.5) => { const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal', tens); return c.getSpacedPoints(n).map((p) => V(Math.max(0, p.x), p.y)); };
let sem = 7; const rnd = () => (sem = (sem * 16807) % 2147483647) / 2147483647;

const lienzoRelieve = (marca) => {
  const c = document.createElement('canvas'); c.width = 4096; c.height = 1536; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 4096, 1536);
  if (marca) {
    const cx = 2048, cy = 1536 * (1 - 4.25 / 8.585); g.translate(cx, cy); g.strokeStyle = g.fillStyle = '#fff'; g.lineCap = g.lineJoin = 'round';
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
  const b = document.createElement('canvas'); b.width = 4096; b.height = 1536; const h = b.getContext('2d'); h.filter = 'blur(4px)'; h.drawImage(c, 0, 0);
  const t = new THREE.CanvasTexture(b); t.anisotropy = 16; return t;
};
const lienzoRanuras = () => {
  const c = document.createElement('canvas'); c.width = 2048; c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.fillRect(0, 0, 2048, 256); g.fillStyle = '#000';
  for (const x of [1024, 1024 - 370, 1024 + 370]) { g.beginPath(); g.roundRect(x - 135, 78, 270, 84, 42); g.fill(); }
  return new THREE.CanvasTexture(c);
};
export const mate = ({marca = 'snail', yerba = true, bombilla = 'recta', color} = {}) => {
  const C = color ?? BASE;
  const plast = (color, extra = {}) => new THREE.MeshPhysicalMaterial({color, roughness: 0.42, clearcoat: 0.25, clearcoatRoughness: 0.35, side: THREE.DoubleSide, ...extra});
  const grupo = new THREE.Group(), vaso = new THREE.Group(), cuenco = new THREE.Group();
  const cuerpo = new THREE.LatheGeometry(perfil([[0, 0], [1.6, 0], [2.7, 0.12], [3.3, 0.6], [3.55, 1.4], [3.62, 3], [3.68, 5], [3.74, 6.3], [3.95, 7.1], [4.4, 7.65], [4.62, 7.95], [4.64, 8.25]], 200), 256, -Math.PI, Math.PI * 2);
  // u: alrededor; v: por altura, para que la marca no se deforme
  const pos = cuerpo.attributes.position, uv = cuerpo.attributes.uv; for (let i = 0; i < pos.count; i++) uv.setY(i, pos.getY(i) / 8.585);
  const bump = lienzoRelieve(marca); 
  vaso.add(new THREE.Mesh(cuerpo, plast(C.vaso, marca ? {bumpMap: bump, bumpScale: 9} : {})));
  vaso.add(new THREE.Mesh(new THREE.LatheGeometry(perfil([[0, 0.25], [2.6, 0.35], [3.3, 1.2], [3.5, 5], [3.6, 6.4], [4.3, 7.7], [4.5, 8.25], [4.64, 8.25]], 100), 160), plast(C.interior)));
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
    const metal = new THREE.MeshPhysicalMaterial({color: 0xe2e4e6, metalness: 1, roughness: 0.17, side: THREE.DoubleSide});
    const v3 = (p) => new THREE.Vector3(...p), b = new THREE.Group();
    // Entra en la yerba contra la pared y descansa sobre el borde interno del aro.
    const F = {
      recta: {pts: [[-1.75, 6.6, 0.5], [-2.55, 8.6, 0.45], [-3.36, 10.6, 0.4], [-4.1, 12.4, 0.35], [-4.75, 13.7, 0.32], [-5.45, 14.7, 0.3]], r: 0.4, aros: [0.5, 0.545, 0.59]},
      curva: {pts: [[-1.6, 6.6, 0.6], [-2.3, 8.5, 0.55], [-3.05, 10.5, 0.5], [-3.75, 12.2, 0.45], [-4.75, 13.6, 0.4], [-6.1, 14.6, 0.35]], r: 0.43, trenza: [0.36, 0.62]},
      corta: {pts: [[-1.9, 6.6, 0.4], [-2.6, 8.6, 0.36], [-3.3, 10.6, 0.32], [-3.95, 12.4, 0.3], [-4.4, 13.65, 0.28]], r: 0.47, bola: 0.55},
    }[bombilla];
    const cur = new THREE.CatmullRomCurve3(F.pts.map(v3), false, 'centripetal'), N = 160, M = 40, vert = [], idx = [];
    for (let i = 0; i <= N; i++) {
      const u = i / N, p = cur.getPointAt(u), t = cur.getTangentAt(u), z = new THREE.Vector3(0, 0, 1), n = new THREE.Vector3().crossVectors(z, t).normalize(), w = new THREE.Vector3().crossVectors(t, n).normalize();
      const k = THREE.MathUtils.smoothstep(u, 0.76, 0.95), fin = u > 0.985 ? Math.sqrt(Math.max(0, 1 - ((u - 0.985) / 0.015) ** 2)) * 0.45 + 0.55 : 1;
      const ra = F.r * (1 - 0.52 * k) * fin, rb = F.r * (1 + 0.32 * k) * fin;
      for (let j = 0; j < M; j++) { const a = j / M * 6.28319, q = p.clone().addScaledVector(n, ra * Math.cos(a)).addScaledVector(w, rb * Math.sin(a)); vert.push(q.x, q.y, q.z); if (i < N) { const A = i * M + j, B = i * M + (j + 1) % M; idx.push(A, B, A + M, B, B + M, A + M); } }
    }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(vert, 3)); g.setIndex(idx); g.computeVertexNormals(); b.add(new THREE.Mesh(g, metal));
    const tapa = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshStandardMaterial({color: 0x15181a, side: THREE.DoubleSide})); const pf = cur.getPointAt(1), tf = cur.getTangentAt(1); tapa.position.copy(pf); tapa.scale.set(F.r * 1.32 * 0.5, F.r * 0.48 * 0.5, 1); tapa.lookAt(pf.clone().add(tf)); b.add(tapa);
    for (const u of F.aros ?? []) { const p = cur.getPointAt(u), r = new THREE.Mesh(new THREE.TorusGeometry(F.r * 1.04, 0.1, 14, 48), metal); r.position.copy(p); r.lookAt(p.clone().add(cur.getTangentAt(u))); b.add(r); }
    if (F.trenza) { const pts = []; for (let i = 0; i <= 400; i++) { const e = i / 400, u = F.trenza[0] + (F.trenza[1] - F.trenza[0]) * e, p = cur.getPointAt(u), t = cur.getTangentAt(u), n = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 0, 1), t).normalize(), w = new THREE.Vector3().crossVectors(t, n), a = e * 6.28319 * 6; pts.push(p.addScaledVector(n, F.r * 1.06 * Math.cos(a)).addScaledVector(w, F.r * 1.06 * Math.sin(a))); } b.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 800, 0.1, 10), metal)); }
    if (F.bola) { const p = cur.getPointAt(F.bola), e = new THREE.Mesh(new THREE.SphereGeometry(F.r * 1.42, 40, 28), metal); e.scale.y = 0.8; e.position.copy(p); e.lookAt(p.clone().add(cur.getTangentAt(F.bola))); e.rotateX(Math.PI / 2); b.add(e); }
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
