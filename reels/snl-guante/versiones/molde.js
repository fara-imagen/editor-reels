import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
const S = THREE.Shape, P = THREE.Path;
const poli = (T, pts) => { const s = new T(); pts.forEach(([x, y], i) => s[i ? 'lineTo' : 'moveTo'](x, y)); s.closePath(); return s; };
const rr = (T, x, y, w, h, a, b = a) => { // a: radio arriba, b: radio abajo
  const s = new T(); s.moveTo(x + b, y); s.lineTo(x + w - b, y); s.absarc(x + w - b, y + b, b, -Math.PI / 2, 0); s.lineTo(x + w, y + h - a); s.absarc(x + w - a, y + h - a, a, 0, Math.PI / 2);
  s.lineTo(x + a, y + h); s.absarc(x + a, y + h - a, a, Math.PI / 2, Math.PI); s.lineTo(x, y + b); s.absarc(x + b, y + b, b, Math.PI, Math.PI * 1.5); return s; };
const circ = (T, x, y, r) => { const s = new T(); s.absarc(x, y, r, 0, Math.PI * 2); return s; };
const PAD = (T, m = 0) => rr(T, -1.95 + m, -1.95 + m, 3.9 - 2 * m, 3.9 - 2 * m, 0.7, 1.45);
const TIRAS = (T, m = 0) => [rr(T, -1.9 + m, 2.75 + m, 3.8 - 2 * m, 0.72 - 2 * m, 0.36 - m), rr(T, -1.9 + m, -3.45 + m, 3.8 - 2 * m, 0.72 - 2 * m, 0.36 - m), rr(T, -3.5 + m, -1.8 + m, 0.72 - 2 * m, 3.6 - 2 * m, 0.36 - m), rr(T, 2.8 + m, -1.8 + m, 0.72 - 2 * m, 3.6 - 2 * m, 0.36 - m)];
// relieves de las cuatro texturas + dedos, en z=0 hacia +z
const relieves = (mat, k = 1) => {
  const g = new THREE.Group(), add = (geo, x, y, z = 0, r = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.z = r; m.castShadow = m.receiveShadow = true; g.add(m); };
  const cil = (r, n = 20) => { const c = new THREE.CylinderGeometry(r * 0.86, r, 0.2 * k, n); c.rotateX(Math.PI / 2); return c; };
  for (let f = 0; f < 8; f++) for (let c = 0; c < 3; c++) { const x = -1.72 + c * 0.27 + (f % 2) * 0.135, y = 0.95 - f * 0.235; if (x < -1.1 && !(y < -0.35 && x < -1.62) && !(y < -0.6 && x < -1.4)) add(cil(0.128, 6), x, y); }
  for (let f = 0; f < 5; f++) for (let c = 0; c < 4; c++) add(cil(0.078), -0.82 + c * 0.2 + (f % 2) * 0.1, 1.5 - f * 0.18);
  [[-0.7, 0.45], [-0.4, 0.5], [-0.55, 0.2], [-0.25, 0.22], [-0.7, -0.1], [-0.42, -0.2], [-0.2, -0.05], [-0.62, -0.6], [-0.3, -0.75], [-0.5, -1.15], [-0.2, -1.35]].forEach(([x, y]) => add(cil(0.065), x, y));
  for (let i = 0; i < 6; i++) add(new RoundedBoxGeometry(0.8, 0.13, 0.22 * k, 3, 0.03), 0.5, 1.35 - i * 0.55);
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) add(new RoundedBoxGeometry(0.42, 0.1, 0.2 * k, 3, 0.03), 1.4 + s * 0.15, 1.1 - i * 0.36, 0, -s * 0.7);
  for (let i = -4; i <= 4; i++) if (i) for (const s of [-1, 1]) add(new RoundedBoxGeometry(0.3, 0.1, 0.18 * k, 3, 0.03), i * 0.38, 3.11 + s * 0.09, 0, s * Math.sign(i) * -0.75);
  for (let i = 0; i < 26; i++) { const u = (i * 0.618) % 1, s = i % 2 ? 1 : -1; add(cil(0.055), s * (1.6 - u * u * 1.2), -3.09 + (((i * 7) % 5) - 2) * 0.1); }
  for (let i = -3; i <= 3; i++) add(new RoundedBoxGeometry(0.6, 0.09, 0.18 * k, 3, 0.03), -3.14, i * 0.45);
  for (let i = -2; i <= 2; i++) add(new RoundedBoxGeometry(0.42, 0.12, 0.18 * k, 3, 0.03), 3.16, i * 0.25);
  for (const s of [-1, 1]) { const t = new THREE.TorusGeometry(0.17, 0.045, 10, 30); t.scale(1, 1.9, 1); add(t, 3.16, s * 1.15); }
  return g;
};
export const escena = (o) => {
  const sc = new THREE.Scene(), R = new THREE.Group();
  const metal = new THREE.MeshPhysicalMaterial({color: 0xc9cbcc, metalness: 0.55, roughness: 0.46});
  const fondo = new THREE.MeshPhysicalMaterial({color: 0xc4c6c7, metalness: 0.55, roughness: 0.48});
  const goma = new THREE.MeshPhysicalMaterial({color: 0xf2560f, roughness: 0.5, clearcoat: 0.25, clearcoatRoughness: 0.5});
  if (o.molde !== false && o.tile == null) {
    const B = [[-5, -5.2], [-0.9, -5.2], [-0.9, -4.2], [2.6, -4.2], [2.6, -5.2], [5, -5.2], [5, 5.2], [2.2, 5.2], [2.2, 4.3], [-3.2, 4.3], [-3.2, 5.2], [-5, 5.2]];
    const tapa = poli(S, B); tapa.holes.push(PAD(P), ...TIRAS(P), circ(P, -4.1, -3.9, 0.42), circ(P, 4.1, 3.9, 0.36));
    const canal = 0.06; [[-canal, 1.95, canal * 2, 0.8], [-canal, -2.73, canal * 2, 0.78], [-2.78, -canal, 0.83, canal * 2], [1.95, -canal, 0.85, canal * 2]].forEach(() => 0);
    const g1 = new THREE.ExtrudeGeometry(tapa, {depth: 0.55, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 40}); const m1 = new THREE.Mesh(g1, metal); m1.position.z = 0; 
    const base = poli(S, B); const g2 = new THREE.ExtrudeGeometry(base, {depth: 1.05, bevelEnabled: false}); const m2 = new THREE.Mesh(g2, fondo); m2.position.z = -1.05;
    for (const m of [m1, m2]) { m.castShadow = m.receiveShadow = true; R.add(m); }
    // canales y separadores
    const osc = new THREE.MeshStandardMaterial({color: 0x4a4f52, roughness: 0.8}), caja = (x, y, w, h, z, d, mt) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mt); m.position.set(x, y, z); R.add(m); };
    caja(0, 2.35, 0.14, 0.8, 0.597, 0.01, osc); caja(0, -2.34, 0.14, 0.78, 0.597, 0.01, osc); caja(-2.37, 0, 0.84, 0.14, 0.597, 0.01, osc); caja(2.37, 0, 0.86, 0.14, 0.597, 0.01, osc);
    const sep = new THREE.MeshStandardMaterial({color: 0x9a9da0, metalness: 0.5, roughness: 0.5}); for (const x of [-0.97, 0, 0.97]) caja(x, 0.0, 0.07, 3.6, 0.16, 0.32, sep);
    const r = relieves(metal); r.position.z = 0.09; R.add(r);
  }
  if (o.pieza) {
    const G = new THREE.Group(), ex = (s) => { const m = new THREE.Mesh(new THREE.ExtrudeGeometry(s, {depth: 0.2, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.07, bevelSegments: 5, curveSegments: 40}), goma); m.castShadow = m.receiveShadow = true; G.add(m); };
    ex(PAD(S, 0.1)); TIRAS(S, 0.09).forEach(ex); const hueco = new THREE.MeshStandardMaterial({color: 0x9c3206, roughness: 0.9}); const r = relieves(hueco, 0.06); r.position.z = 0.272; r.traverse((m) => { m.castShadow = false; }); G.add(r);
    const sg = new THREE.MeshStandardMaterial({color: 0xb8430e, roughness: 0.8}); for (const x of [-0.97, 0, 0.97]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 3.4, 0.02), sg); m.position.set(x, 0, 0.275); G.add(m); }
    G.position.z = 0.1 + (o.sube ?? 0); G.scale.z = o.llena ?? 1; G.rotation.z = THREE.MathUtils.degToRad(o.gira ?? 0); if (o.vuelta) { G.rotation.set(THREE.MathUtils.degToRad(o.vuelta), 0, 0); }
    R.add(G);
    if (o.bola != null) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.62, 64, 48), new THREE.MeshPhysicalMaterial({color: 0xdfe5e8, metalness: 1, roughness: 0.12})); b.position.set(-0.48, 0.9, 0.95 + o.bola); b.castShadow = true; R.add(b); }
    (o.ondas ?? []).forEach(([r, a]) => { const m = new THREE.Mesh(new THREE.RingGeometry(Math.max(0.01, r - 0.07 - 0.05 * a), r + 0.02, 96), new THREE.MeshBasicMaterial({color: 0xffffff, transparent: true, opacity: a, toneMapped: false})); m.position.set(-0.48, 0.9, 0.42); R.add(m); });
  }
  if (o.tile != null) {
    const m = new THREE.Mesh(new RoundedBoxGeometry(4, 4, 0.7, 8, 0.3), goma); m.castShadow = m.receiveShadow = true; R.add(m);
    const h = new THREE.MeshStandardMaterial({color: 0x9c3206, roughness: 0.9}), add = (g, x, y, r = 0) => { const k = new THREE.Mesh(g, h); k.position.set(x, y, 0.35); k.rotation.z = r; R.add(k); };
    const cil = (r, n) => { const c = new THREE.CylinderGeometry(r, r, 0.02, n); c.rotateX(Math.PI / 2); return c; };
    if (o.tile === 0) for (let f = -2; f <= 2; f++) for (let c = -2; c <= 2; c++) { const x = c * 0.7 + (f % 2 ? 0.35 : 0); if (Math.abs(x) < 1.6) add(cil(0.35, 6), x, f * 0.62); }
    if (o.tile === 1) for (let f = 0; f < 7; f++) for (let c = -3; c <= 3; c++) { const x = c * 0.5 + (f % 2 ? 0.25 : 0); if (Math.abs(x) < 1.65) add(cil(0.2 - f * 0.018, 32), x, 1.45 - f * 0.48); }
    if (o.tile === 2) for (let f = 0; f < 5; f++) add(new RoundedBoxGeometry(3, 0.36, 0.02, 2, 0.009), 0, 1.36 - f * 0.68);
    if (o.tile === 3) for (let f = 0; f < 4; f++) { const v = poli(S, [[-1.4, -0.35], [0, 0.55], [1.4, -0.35], [1.4, -0.72], [0, 0.18], [-1.4, -0.72]]); const k = new THREE.ExtrudeGeometry(v, {depth: 0.02, bevelEnabled: false}); add(k, 0, 1.12 - f * 0.72); }
  }
  if (o.solobola) R.add(new THREE.Mesh(new THREE.SphereGeometry(0.62, 64, 48), new THREE.MeshPhysicalMaterial({color: 0xdfe5e8, metalness: 1, roughness: 0.12})));
  R.rotation.set(THREE.MathUtils.degToRad(o.rx ?? -48), 0, 0); const Z = new THREE.Group(); Z.add(R); R.rotation.order = 'XYZ';
  const giro = new THREE.Group(); giro.rotation.z = THREE.MathUtils.degToRad(o.rz ?? 24); while (R.children.length) giro.add(R.children[0]); R.add(giro); sc.add(Z);
  return sc;
};
let ren, env;
window.dibujar = ({w, h, ancho = 15, ss = 2, cuadros, cols = 1, tipo = 'image/webp'}) => {
  if (!ren) { ren = new THREE.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true}); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.toneMapping = THREE.NeutralToneMapping; ren.toneMappingExposure = 0.92; env = new THREE.PMREMGenerator(ren).fromScene(new RoomEnvironment(), 0.03).texture; }
  ren.setPixelRatio(1); ren.setSize(w * ss, h * ss, false);
  const c = document.createElement('canvas'); c.width = w * cols; c.height = h * Math.ceil(cuadros.length / cols); const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
  cuadros.forEach((o, i) => {
    const sc = escena(o); sc.environment = env; sc.environmentIntensity = 0.55;
    const l = new THREE.DirectionalLight(0xffffff, 2.6); l.position.set(-7, 9, 11); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); Object.assign(l.shadow.camera, {left: -9, right: 9, top: 9, bottom: -9, near: 1, far: 40}); l.shadow.bias = -0.0006; l.shadow.radius = 4; sc.add(l);
    const a = (o.ancho ?? ancho) / 2, cam = new THREE.PerspectiveCamera(24, w / h, 0.1, 200); cam.position.set(o.cx ?? 0, o.cy ?? 0, a / Math.tan(THREE.MathUtils.degToRad(12)) / (w / h)); cam.lookAt(o.cx ?? 0, o.cy ?? 0, 0);
    ren.toneMappingExposure = o.exp ?? 0.92; ren.render(sc, cam); x.drawImage(ren.domElement, (i % cols) * w, Math.floor(i / cols) * h, w, h);
  });
  return c.toDataURL(tipo, 0.92);
};
