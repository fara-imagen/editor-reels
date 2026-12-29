import * as THREE from 'three';
import {RoomEnvironment} from 'three/examples/jsm/environments/RoomEnvironment.js';
window.dibujar = (D, o) => {
  const r = new THREE.WebGLRenderer({antialias: true, alpha: true, preserveDrawingBuffer: true}); r.setSize(o.w, o.h); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.NoToneMapping; const s = new THREE.Scene(); s.environment = new THREE.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = o.env ?? 0.55;
  const geo = (d) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(d.p, 3)); g.setIndex(d.i); g.computeVertexNormals(); return g; };
  // Proyección lateral: u = z (frente a la izquierda), v = y.
  const Y1 = D.top + 0.25, L = o.L ?? 4.6, zc = o.zc ?? 0.2, g = geo(D.cuerpo), p = g.attributes.position, uv = [];
  for (let i = 0; i < p.count; i++) uv.push(0.5 - (p.getZ(i) - zc) / L, 1 - (Y1 - p.getY(i)) / L);
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  let mat = new THREE.MeshPhysicalMaterial({color: 0xe3ad8c, roughness: 0.6});
  if (o.pinta) { const c = document.createElement('canvas'); c.width = c.height = 2048; const x = c.getContext('2d'); x.scale(2.048, 2.048); new Function('x', o.pinta)(x); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; mat = new THREE.MeshPhysicalMaterial({map: t, roughness: 0.62, sheen: 0.3, sheenRoughness: 0.5, sheenColor: 0xff9a80}); }
  const G = new THREE.Group(); s.add(G); const m = new THREE.Mesh(g, mat); m.castShadow = m.receiveShadow = true; G.add(m);
  for (const k of ['ojoI', 'ojoD']) { const e = new THREE.Mesh(geo(D[k]), new THREE.MeshPhysicalMaterial({color: 0xf4efe9, roughness: 0.2})); G.add(e); }
  if (o.extra) new Function('THREE', 'G', 'D', 'o', o.extra)(THREE, G, D, o);
  const k = new THREE.DirectionalLight(0xfff6ee, o.luz ?? 1.75); k.position.set(7, D.top + 5, 9); k.target.position.set(0, D.top - 1.5, 0); k.castShadow = true; k.shadow.mapSize.set(2048, 2048); k.shadow.camera.left = k.shadow.camera.bottom = -4; k.shadow.camera.right = k.shadow.camera.top = 4; k.shadow.bias = -0.0008; k.shadow.normalBias = 0.02; k.shadow.radius = 6; s.add(k, k.target);
  const c2 = new THREE.DirectionalLight(0xbfd8ff, 0.9); c2.position.set(4, D.top + 2, -8); s.add(c2);
  const cam = new THREE.OrthographicCamera(-L / 2, L / 2, L / 2, -L / 2, 0.1, 50); const cy = Y1 - L / 2, a = (o.giro ?? 0) * Math.PI / 180;
  cam.position.set(20 * Math.cos(a), cy, zc + 20 * Math.sin(a)); cam.lookAt(0, cy, zc); r.render(s, cam); return r.domElement.toDataURL('image/png');
};
