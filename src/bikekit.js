// Bisiklet modelleme takımı: fotoğraf piksel koordinatlarından gerçek ölçekli 3D parça üretir.
// Yerel eksen: +x ileri, +y yukarı, +z aktarma (fotoğrafta görünen) tarafı. Orijin: arka aks.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const V2 = THREE.Vector2, V3 = THREE.Vector3;
const TAU = Math.PI * 2, rad = d => d * Math.PI / 180;
const spow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);

export function canvasTex(w, h, draw, opt = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = opt.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  t.anisotropy = 8;
  if (opt.repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
// Metni kutuya tam oturtur (logo oranlarını korumak için)
export function fitText(g, txt, x, y, w, h, font, color, o = {}) {
  g.save(); g.font = font.replace('$', '100'); g.textBaseline = 'alphabetic';
  const m = g.measureText(txt), tw = m.actualBoundingBoxRight + m.actualBoundingBoxLeft;
  const th = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
  g.translate(x, y); if (o.skew) g.transform(1, 0, -o.skew, 1, o.skew * h, 0);
  g.scale(w / tw, h / th);
  if (o.stroke) { g.strokeStyle = o.stroke; g.lineWidth = o.lw || 8; g.lineJoin = 'round'; g.strokeText(txt, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent); }
  g.fillStyle = color; g.fillText(txt, m.actualBoundingBoxLeft, m.actualBoundingBoxAscent);
  g.restore();
}
export const F = { sans: '900 $px Archivo, sans-serif', ital: 'italic 900 $px Archivo, sans-serif', mid: '700 $px Archivo, sans-serif', script: '400 $px "Great Vibes", cursive', serif: '700 $px Georgia, serif' };

export class Kit {
  constructor(o) {
    this.o = o; this.s = o.r / o.rpx;
    const [rx, ry] = o.rear, [fx, fy] = o.front;
    this.rx = rx; this.ry = ry;
    const a = Math.atan2(ry - fy, fx - rx); this.ca = Math.cos(-a); this.sa = Math.sin(-a);
    this.wb = Math.hypot(fx - rx, fy - ry) * this.s; this.r = o.r;
    this.groups = {}; this.bucket = new Map(); this.decals = [];
    for (const n of ['frame', 'steer', 'rw', 'fw', 'crank', 'pedR', 'pedL']) { this.groups[n] = new THREE.Group(); this.groups[n].name = n; }
    this.M = this.makeMats(o);
    // gidon ekseni: kafa borusundan
    const [h0, h1] = o.head; const A = this.p(...h0), B = this.p(...h1);
    this.pivot = new V3(B.x, B.y, 0); this.axis = new V3(A.x - B.x, A.y - B.y, 0).normalize();
    this.bb = this.p(...o.bb);
    this.origin = { frame: new V3(), steer: this.pivot, rw: new V3(), fw: new V3(this.wb, 0, 0), crank: new V3(this.bb.x, this.bb.y, 0) };
  }
  p(x, y) { const dx = (x - this.rx) * this.s, dy = (this.ry - y) * this.s; return new V2(dx * this.ca - dy * this.sa, dx * this.sa + dy * this.ca); }
  v(x, y, z = 0) { const q = this.p(x, y); return new V3(q.x, q.y, z * this.s); }
  makeMats(o) {
    const std = (c, r, m, x = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m, ...x });
    const paint = o.matte ? std(o.paint, .52, .35) : new THREE.MeshPhysicalMaterial({ color: o.paint, roughness: .32, metalness: o.metallic ?? .15, clearcoat: 1, clearcoatRoughness: .06 });
    const paint2 = new THREE.MeshPhysicalMaterial({ color: o.paint2 || o.paint, roughness: .3, metalness: .15, clearcoat: 1, clearcoatRoughness: .06 });
    return {
      paint, paint2,
      black: std(0x141416, .42, .25), plastic: std(0x18181a, .62, .05), rubber: std(0x101011, .85, 0),
      tyre: std(o.tyre ?? 0x161617, .88, 0), rim: std(o.rim ?? 0x101012, .3, o.rimMetal ?? .6),
      chrome: std(0xe8e8ec, .12, 1), alu: std(0xb9bcc2, .32, .95), steel: std(0x8d9096, .35, .9),
      saddle: std(o.saddle ?? 0x131314, .6, .02), grip: std(o.grip ?? o.saddle ?? 0x131314, .72, 0),
      gear: std(o.gear ?? 0x3a3027, .38, .85), gear2: std(0x2a2b2e, .4, .7), rotor: std(o.rotorCol ?? 0xb9bcc2, .32, .95), spoke: std(o.spoke ?? 0x17171a, .3, .8),
      fender: o.fender === undefined ? paint : std(o.fender, .38, .2),
      red: std(0xa8060c, .22, .1, { emissive: 0xff0808, emissiveIntensity: .3 }),
      orange: std(0xf06400, .22, .05, { emissive: 0xff5a00, emissiveIntensity: .1 }),
      clear: std(0xe8eef2, .15, .1, { emissive: 0xffffff, emissiveIntensity: .08 }),
      lamp: std(0xffffff, .1, .1, { emissive: 0xfff4d8, emissiveIntensity: 1.2 }),
      guard: o.guardMat ? new THREE.MeshPhysicalMaterial(o.guardMat) : std(o.guard ?? 0x151517, .4, .1),
      cream: std(0xffffff, .5, 0), wicker: std(0xffffff, .8, 0, { side: THREE.DoubleSide }),
    };
  }
  add(group, mat, geo) {
    const o = this.origin[group]; if (o && (o.x || o.y)) geo.translate(-o.x, -o.y, 0);
    let g = geo.index ? geo.toNonIndexed() : geo;
    for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(k)) g.deleteAttribute(k);
    const m = typeof mat === 'string' ? this.M[mat] : mat;
    const key = group + '|' + m.uuid; if (!this.bucket.has(key)) this.bucket.set(key, { group, m, list: [] });
    this.bucket.get(key).list.push(g); return g;
  }
  // Boru: pts [x,y,yarı yükseklik, yarı genişlik, z] piksel cinsinden
  tube(group, mat, pts, o = {}) {
    const s = this.s, n = o.n || (pts.length > 2 ? 28 : 6), e = 2 / (o.e || 2), M = o.m || (o.e > 2.6 ? 28 : 18);
    const P = pts.map(q => ({ v: this.v(q[0], q[1], q[4] || 0), h: q[2] * s, w: (q[3] ?? q[2]) * s }));
    const curve = pts.length > 2 ? new THREE.CatmullRomCurve3(P.map(q => q.v), false, 'centripetal') : new THREE.LineCurve3(P[0].v, P[1].v);
    const Z = new V3(0, 0, 1);
    const fr = t => {
      const c = curve.getPoint(t), T = curve.getTangent(t), B = Z.clone().addScaledVector(T, -T.z).normalize(), N = new V3().crossVectors(B, T);
      const f = t * (P.length - 1), i = Math.min(P.length - 2, Math.floor(f)), k = f - i, kk = o.lin ? k : k * k * (3 - 2 * k);
      return { c, T, B, N, h: P[i].h + (P[i + 1].h - P[i].h) * kk, w: P[i].w + (P[i + 1].w - P[i].w) * kk };
    };
    const at = (t, th, off = 0) => {
      const f = fr(t), c = Math.cos(th), q = Math.sin(th);
      const nx = spow(c, 2 - e) / f.h, nz = spow(q, 2 - e) / f.w, l = Math.hypot(nx, nz);
      const nor = f.N.clone().multiplyScalar(nx / l).addScaledVector(f.B, nz / l);
      return { pos: f.c.clone().addScaledVector(f.N, f.h * spow(c, e)).addScaledVector(f.B, f.w * spow(q, e)).addScaledVector(nor, off), nor };
    };
    if (mat) {
      const pos = [], nor = [], uv = [], idx = [];
      for (let i = 0; i <= n; i++) for (let j = 0; j <= M; j++) {
        const a = at(i / n, j / M * TAU); pos.push(a.pos.x, a.pos.y, a.pos.z); nor.push(a.nor.x, a.nor.y, a.nor.z); uv.push(i / n, j / M);
        if (i < n && j < M) { const q = i * (M + 1) + j, r = q + M + 1; idx.push(q, q + 1, r, r, q + 1, r + 1); }
      }
      for (const t of [0, 1]) {
        const f = fr(t), k = pos.length / 3, d = t ? 1 : -1; pos.push(f.c.x, f.c.y, f.c.z); nor.push(f.T.x * d, f.T.y * d, f.T.z * d); uv.push(0, 0);
        for (let j = 0; j <= M; j++) { const a = at(t, j / M * TAU).pos; pos.push(a.x, a.y, a.z); nor.push(f.T.x * d, f.T.y * d, f.T.z * d); uv.push(0, 0); if (j < M) t ? idx.push(k, k + 2 + j, k + 1 + j) : idx.push(k, k + 1 + j, k + 2 + j); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      // yönü garanti et
      const a = at(.5, 0), i0 = Math.floor(n / 2) * (M + 1); const A = new V3().fromArray(pos, idx[i0 * 0] * 3), Bv = new V3().fromArray(pos, idx[1] * 3), C = new V3().fromArray(pos, idx[2] * 3);
      if (Bv.sub(A).cross(C.sub(A)).dot(new V3().fromArray(nor, idx[0] * 3)) < 0) { const N = n * M * 6; for (let i = 0; i < N; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; } g.setIndex(idx); }
      this.add(group, mat, g);
    }
    return { at, group, curve };
  }
  pair(group, mat, pts, o = {}) { const f = z => pts.map(q => [q[0], q[1], q[2], q[3] ?? q[2], (q[4] || 0) * z]); this.tube(group, mat, f(-1), o); return this.tube(group, mat, f(1), o); }
  rod(group, mat, pts, r, o = {}) {
    const c = new THREE.CatmullRomCurve3(pts.map(q => this.v(...q)), false, o.t || 'centripetal');
    this.add(group, mat, new THREE.TubeGeometry(c, o.n || Math.max(8, pts.length * 6), r * this.s, o.m || 8, false)); return c;
  }
  bar(group, mat, a, b, r1, r2 = r1, seg = 14) {
    const A = this.v(...a), B = this.v(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r2 * this.s, r1 * this.s, d.length(), seg);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); this.add(group, mat, g);
  }
  disc(group, mat, x, y, r, z0, z1, seg = 24, r2) { this.bar(group, mat, [x, y, z0], [x, y, z1], r, r2 ?? r, seg); }
  ball(group, mat, x, y, z, r, sx = 1, sy = 1, sz = 1) { const g = new THREE.SphereGeometry(r * this.s, 16, 12); g.scale(sx, sy, sz); const v = this.v(x, y, z); g.translate(v.x, v.y, v.z); this.add(group, mat, g); }
  box(group, mat, x, y, z, w, h, d, rot = 0) { const g = new THREE.BoxGeometry(w * this.s, h * this.s, d * this.s); g.rotateZ(rad(rot)); const v = this.v(x, y, z); g.translate(v.x, v.y, v.z); this.add(group, mat, g); }
  shape(pts, smooth) {
    const q = pts.map(a => this.p(a[0], a[1])); const sh = new THREE.Shape();
    if (smooth) { const c = new THREE.SplineCurve([...q, q[0]]); sh.setFromPoints(c.getPoints(q.length * 6)); } else sh.setFromPoints(q); return sh;
  }
  circlePts(x, y, r, n = 28) { return Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * TAU) * r, y + Math.sin(i / n * TAU) * r]); }
  plate(group, mat, outline, z0, z1, o = {}) {
    const sh = this.shape(outline, o.smooth); (o.holes || []).forEach(h => sh.holes.push(this.shape(h, o.smoothHoles)));
    const b = (o.bevel ?? 2) * this.s, d = (z1 - z0) * this.s;
    const g = new THREE.ExtrudeGeometry(sh, { depth: Math.max(1e-4, d - 2 * b), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: o.bs || 3, curveSegments: 8 });
    g.translate(0, 0, z0 * this.s + b); this.add(group, mat, g);
  }
  // z ekseni etrafında döndürülmüş profil [r,z] metre
  lathe(group, mat, prof, seg = 72, z = 0) { const g = new THREE.LatheGeometry(prof.map(q => new V2(q[0], q[1])), seg); g.rotateX(Math.PI / 2); g.scale(1, 1, 1); const o = this.origin[group]; g.translate(o.x, o.y, z); this.add(group, mat, g); return g; }
  gearShape(r, teeth, inner, th = .004) {
    const sh = new THREE.Shape(), n = teeth * 4; for (let i = 0; i <= n; i++) { const a = i / n * TAU, q = [r - th, r, r, r - th][i % 4]; i ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q) : sh.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
    if (inner) { const h = new THREE.Path(); h.absarc(0, 0, inner, 0, TAU, true); sh.holes.push(h); } return sh;
  }
  flat(group, mat, sh, z0, z1, dx = 0, dy = 0) { const g = new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false, curveSegments: 20 }); const o = this.origin[group]; g.translate(o.x + dx, o.y + dy, z0); this.add(group, mat, g); }

  wheel(which, w) {
    const s = this.s, r = this.r, ti = w.tyreIn * s, ri = w.rimIn * s, tw = w.tw, M = this.M, G = which, k = 14;
    const rc = (r + ti) / 2, hh = (r - ti) / 2, prof = [];
    for (let i = 0; i <= 26; i++) { const a = i / 26 * TAU; prof.push([rc + hh * spow(Math.cos(a), .85), -tw * spow(Math.sin(a), .85)]); }
    this.lathe(G, 'tyre', prof, 96);
    // lastik dişleri
    const kn = [], box = (rr, a, z, l, h, d, tilt, yaw) => { const g = new THREE.BoxGeometry(h, l, d); g.rotateX(yaw || 0); if (tilt) g.rotateY(tilt); g.translate(rr, 0, z); g.rotateZ(a); kn.push(g.toNonIndexed()); };
    if (w.tread === 'mtb') {
      const N = Math.round(r * TAU / .021); for (let i = 0; i < N; i++) { const a = i / N * TAU, h = TAU / N / 2; const l = .0115;
        box(r - .0008, a, tw * .2, l, .006, tw * .32); box(r - .0008, a + h, -tw * .2, l, .006, tw * .32);
        box(r - hh * .11, a + h, tw * .66, l, .006, tw * .34, -.62); box(r - hh * .11, a, -tw * .66, l, .006, tw * .34, .62);
        box(r - hh * .38, a, tw * .92, l * .8, .005, tw * .2, -1.15); box(r - hh * .38, a + h, -tw * .92, l * .8, .005, tw * .2, 1.15); }
    } else {
      const N = Math.round(r * TAU / .03); for (let i = 0; i < N; i++) { const a = i / N * TAU, h = TAU / N / 2;
        box(r - .0012, a, tw * .3, .02, .0035, tw * .5, -.12, .5); box(r - .0012, a + h, -tw * .3, .02, .0035, tw * .5, .12, -.5);
        box(r - hh * .2, a + h, tw * .75, .019, .0035, tw * .3, -.72); box(r - hh * .2, a, -tw * .75, .019, .0035, tw * .3, .72); }
    }
    const kg = mergeGeometries(kn); const o = this.origin[G]; kg.translate(o.x, o.y, 0); this.add(G, 'tyre', kg);
    if (w.stripe) for (const q of [1, -1]) { const rs = w.stripe * s, zz = tw * (1 - Math.pow(Math.abs((rs - rc) / hh), 2.35)) ** .425 + .0012; this.lathe(G, this.M.stripe ||= new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: .4, side: THREE.DoubleSide }), [[rs - .0016, q * zz], [rs + .0016, q * zz]], 96); }
    // jant
    const rw = w.rw || .012, d = ti - ri; this.lathe(G, 'rim', [[ri, 0], [ri + d * .12, rw * .75], [ri + d * .55, rw], [ti + .002, rw], [ti + .002, -rw], [ri + d * .55, -rw], [ri + d * .12, -rw * .75], [ri, 0]], 96);
    if (w.machined) for (const q of [1, -1]) this.lathe(G, this.M.mach ||= new THREE.MeshStandardMaterial({ color: 0xd5d8de, roughness: .22, metalness: 1, side: THREE.DoubleSide }), [[ti - d * .34, q * (rw + .0006)], [ti - d * .02, q * (rw + .0006)]], 96);
    // göbek ve teller
    const hz = w.hz || .03, hr = w.hubR || .014; const hub = w.hubMat || 'black';
    this.lathe(G, hub, [[0, hz + .02], [.005, hz + .02], [.006, hz + .006], [hr * 1.55, hz + .004], [hr * 1.55, hz], [hr, hz - .008], [hr, -hz + .008], [hr * 1.55, -hz], [hr * 1.55, -hz - .004], [.006, -hz - .006], [.005, -hz - .02], [0, -hz - .02]], 24);
    if (w.motor) this.lathe(G, 'black', [[0, .03], [w.motor * s * .82, .03], [w.motor * s, .02], [w.motor * s, -.026], [w.motor * s * .82, -.034], [0, -.034]], 40);
    const N = w.spokes || 28, hr2 = w.motor ? w.motor * s * .97 : hr * 1.45, up = new V3(0, 1, 0), sr = w.spokeR || .0011;
    for (let i = 0; i < N; i++) {
      const a = (i + .3) / N * TAU, side = i % 2 ? 1 : -1, cr = (i % 4 < 2 ? 1 : -1) * (w.cross ?? .95), a0 = a + cr;
      const A = new V3(Math.cos(a0) * hr2, Math.sin(a0) * hr2, side * hz * .95), B = new V3(Math.cos(a) * (ri + .003), Math.sin(a) * (ri + .003), side * .002), D = B.clone().sub(A), L = D.length();
      const q = new THREE.Quaternion().setFromUnitVectors(up, D.normalize()); const put = (mat, rr, t0, t1, seg) => { const g = new THREE.CylinderGeometry(rr, rr, L * (t1 - t0), seg, 1, true); g.applyQuaternion(q); const c = A.clone().addScaledVector(D, L * (t0 + t1) / 2); g.translate(c.x + o.x, c.y + o.y, c.z); this.add(G, mat, g); };
      put('spoke', sr, 0, 1, 5); put('alu', sr * 1.9, 1 - .014 / L, 1, 6);
    }
    (w.reflectors || []).forEach(([a, rr, col, L]) => {
      const l = (L || .075) / 2, h = l * .3, sh = new THREE.Shape(); sh.moveTo(-l, -h * .55); sh.quadraticCurveTo(0, -h * 1.25, l, -h * .55); sh.lineTo(l, h * .55); sh.quadraticCurveTo(0, h * 1.25, -l, h * .55);
      const g = new THREE.ExtrudeGeometry(sh, { depth: .007, bevelEnabled: true, bevelSize: .0015, bevelThickness: .0015, bevelSegments: 2 }); g.translate(0, 0, .012); g.rotateZ(rad(a) + Math.PI / 2); g.translate(Math.cos(rad(a)) * rr * s + o.x, Math.sin(rad(a)) * rr * s + o.y, 0); this.add(G, col || 'orange', g); });
    if (w.valve !== undefined) { const a = rad(w.valve), g = new THREE.CylinderGeometry(.0032, .0032, .032, 8); g.rotateZ(Math.PI / 2); g.translate(ri - .014, 0, 0); g.rotateZ(a); g.translate(o.x, o.y, 0); this.add(G, 'rubber', g); }
    if (w.rotor) {
      const R = w.rotor * s, z = w.rotorZ ?? -.036, sh = new THREE.Shape(); const n = 60; for (let i = 0; i <= n; i++) { const a = i / n * TAU, q = R * (i % 2 ? 1 : .965); i ? sh.lineTo(Math.cos(a) * q, Math.sin(a) * q) : sh.moveTo(q, 0); }
      const h = new THREE.Path(); h.absarc(0, 0, R * .76, 0, TAU, true); sh.holes.push(h); for (let i = 0; i < 20; i++) for (const t of [.82, .92]) { const a = (i + (t > .9 ? .5 : 0)) / 20 * TAU, c = new THREE.Path(); c.absarc(Math.cos(a) * R * t, Math.sin(a) * R * t, R * .032, 0, TAU, true); sh.holes.push(c); }
      const g = new THREE.ExtrudeGeometry(sh, { depth: .0018, bevelEnabled: false, curveSegments: 4 }); g.translate(o.x, o.y, z); this.add(G, 'rotor', g);
      for (let i = 0; i < 6; i++) { const g2 = new THREE.BoxGeometry(R * .66, .007, .0018); g2.translate(R * .47, 0, z + .0009); g2.rotateZ(i / 6 * TAU + .3); const t = new V3(); g2.translate(o.x, o.y, 0); this.add(G, 'rotor', g2); }
    }
    if (w.cassette) { const R = w.cassette * s, n = w.cogs || 7; if (w.pie) this.lathe(G, new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: .45, roughness: .3 }), [[0, .0185], [w.pie * s, .0185]], 40);
      for (let i = 0; i < n; i++) { const q = R * (1 - .58 * i / (n - 1)); this.flat(G, 'gear', this.gearShape(q, Math.round(q * TAU / .0125), q * .55), .021 + i * .0036, .0228 + i * .0036); } this.lathe(G, 'steel', [[.016, .02], [.016, .049], [.006, .051], [.006, .062], [0, .062]], 16); }
    if (w.text) { const R = 512, tx = canvasTex(1024, 1024, g => { g.translate(R, R); g.fillStyle = w.textCol || '#cfd3d8'; w.text.forEach(([t, a, h]) => { g.font = `italic 900 ${h || 38}px Archivo, sans-serif`; let ang = rad(90 - a); const rr = (rc / r) * 505; for (const ch of t) { const cw = g.measureText(ch).width + 3; g.save(); g.rotate(ang + cw / 2 / rr); g.translate(0, -rr); g.fillText(ch, -cw / 2, (h || 38) * .35); g.restore(); ang += cw / rr; } }); });
      const mt = new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: .5, polygonOffset: true, polygonOffsetFactor: -2, depthWrite: false });
      const g = new THREE.RingGeometry(rc - hh * .5, rc + hh * .5, 96, 4), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), q = Math.hypot(x, y); U.setXY(i, .5 + x / r / 2 * (505 / 512), .5 + y / r / 2 * (505 / 512)); P.setZ(i, tw * (1 - Math.pow(Math.abs((q - rc) / hh), 2.35)) ** .425 + .0014); } const m = new THREE.Mesh(g, mt); this.groups[G].add(m); }
  }
  fender(group, mat, wheel, R, a0, a1, w, o = {}) {
    const s = this.s, c = wheel === 'rw' ? new V3() : new V3(this.wb, 0, 0), n = 40, m = 8, pos = [], idx = [], uv = [];
    for (let side = 0; side < 2; side++) for (let i = 0; i <= n; i++) { const t = i / n, a = rad(a0 + (a1 - a0) * t), ww = w * (o.taper ? Math.min(1, .45 + 4 * t, .45 + 4 * (1 - t)) : 1), fl = (o.flare || 0) * Math.max(0, (t - .85) / .15) ** 2;
      for (let j = 0; j <= m; j++) { const q = j / m * 2 - 1, rr = (R + fl) * s - (side ? .0022 : 0) + (1 - q * q) * w * .32; pos.push(c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr, q * ww); uv.push(t, j / m);
        if (i < n && j < m) { const k = side * (n + 1) * (m + 1) + i * (m + 1) + j, l = k + m + 1; side ? idx.push(k, k + 1, l, l, k + 1, l + 1) : idx.push(k, l, k + 1, l, l + 1, k + 1); } } }
    if (a1 < a0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i]; idx[i] = idx[i + 1]; idx[i + 1] = t; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    this.add(group, mat, g);
  }
  crankset(o) {
    const s = this.s, R = o.r * s, G = 'crank', z = o.z ?? .043; const mat = o.mat || 'plastic';
    if (o.guard) { // plastik koruma + kollar
      const sh = new THREE.Shape(); sh.absarc(0, 0, R, 0, TAU); const n = o.arms || 5, ro = R * (o.ro || .8), ri = R * (o.ri || .34), g = o.gap || .26;
      for (let i = 0; i < n; i++) { const h = new THREE.Path(), a0 = i / n * TAU + g / 2 * 1, a1 = (i + 1) / n * TAU - g / 2; h.absarc(0, 0, ro, a0, a1, false); h.absarc(0, 0, ri, a1 - g * .5, a0 + g * .5, true); sh.holes.push(h); }
      const g2 = new THREE.ExtrudeGeometry(sh, { depth: .003, bevelEnabled: true, bevelSize: .0012, bevelThickness: .0012, bevelSegments: 2, curveSegments: 24 }); g2.translate(this.bb.x, this.bb.y, z + .004); this.add(G, mat, g2);
    }
    const Rg = (o.teeth ? o.teeth * s : R * .93); this.Rg = Rg; this.flat(G, o.gearMat || 'gear2', this.gearShape(Rg, Math.round(Rg * TAU / .0127), Rg * .8), z - .001, z + .0015);
    if (o.triple) { this.flat(G, 'gear2', this.gearShape(Rg * .8, 30, Rg * .6), z - .009, z - .0068); this.flat(G, 'gear2', this.gearShape(Rg * .58, 22, Rg * .42), z - .017, z - .0148); }
    this.lathe(G, mat, [[0, z + .012], [.012, z + .012], [R * .3, z + .006], [R * .3, z - .004], [0, z - .004]], 24);
    this.lathe(G, 'black', [[.02, .034], [.02, -.034]], 18); this.lathe(G, 'alu', [[.0, z + .0215], [.006, z + .0215], [.0065, z + .018], [0, z + .018]], 6);
    // kollar
    const L = o.len * s, a = rad(o.ang), zc = z + .014, m = o.armMat || 'black'; this.crankLen = L; this.crankZ = z + .026;
    for (const q of [1, -1]) { const g = new THREE.ExtrudeGeometry((() => { const h = new THREE.Shape(); h.absarc(0, 0, .0145, Math.PI / 2, Math.PI * 1.5); h.absarc(L, 0, .0105, -Math.PI / 2, Math.PI / 2); return h; })(), { depth: .009, bevelEnabled: true, bevelSize: .002, bevelThickness: .002, bevelSegments: 3 }); g.rotateZ(a + (q < 0 ? Math.PI : 0)); g.translate(this.bb.x, this.bb.y, q > 0 ? zc - .005 : -zc - .004); this.add(G, m, g); }
    this.crank0 = a;
    const pw = (o.pedal || .085) / 2, pm = o.pedalMat || 'plastic';
    for (const n of ['pedR', 'pedL']) { const q = n === 'pedR' ? 1 : -1; const B = (mat, x, y, zz, w, h, d) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, zz); this.add(n, mat, g); };
      B('steel', 0, 0, q * .042, .01, .01, .084); for (const x of [-1, 1]) { B(pm, x * pw, 0, q * .046, .012, .02, .078); B('orange', x * (pw + .0065), 0, q * .046, .002, .011, .045); } for (const zz of [.012, .046, .08]) B(pm, 0, 0, q * zz, pw * 2, .015, .009);
      this.groups[n].position.set(Math.cos(a) * L * q, Math.sin(a) * L * q, q * this.crankZ); this.groups.crank.add(this.groups[n]); }
  }
  chain(o) { // o: {rc: kaset yarıçapı px, der:[x,y] alt makara}
    const s = this.s, bb = this.bb, z = (o.z ?? .043); const tex = canvasTex(64, 32, (g) => { g.clearRect(0, 0, 64, 32); const c = o.col || ['#8a8782', '#4d4a46']; for (const [x, f] of [[0, c[0]], [32, c[1]]]) { g.fillStyle = f; g.beginPath(); g.arc(x + 5, 16, 11, 0, 7); g.arc(x + 27, 16, 11, 0, 7); g.fill(); g.fillRect(x + 5, 9, 22, 14); g.fillStyle = '#1b1a19'; g.beginPath(); g.arc(x + 5, 16, 4, 0, 7); g.arc(x + 27, 16, 4, 0, 7); g.fill(); } }, { repeat: true });
    const m = this.chainMat = new THREE.MeshStandardMaterial({ map: tex, alphaTest: .5, side: THREE.DoubleSide, roughness: .35, metalness: .8 });
    const run = (A, B, sag = 0) => { const n = 20, w = .0048, pos = [], uv = [], idx = []; const d = B.clone().sub(A), L = d.length(), nx = -d.y / L, ny = d.x / L; for (const k of [0, 1]) for (let i = 0; i <= n; i++) { const t = i / n, x = A.x + d.x * t, y = A.y + d.y * t - Math.sin(t * Math.PI) * sag, zz = z + (o.zr ? (o.zr - z) * (1 - t) : 0); for (const q of [-1, 1]) { k ? pos.push(x, y, zz + q * .0036) : pos.push(x + nx * w * q, y + ny * w * q, zz); uv.push(t * L / .0254, q > 0 ? 1 : 0); } if (i < n) { const b = k * (n + 1) * 2 + i * 2; idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); this.add('frame', m, g); };
    const Rg = this.Rg, rc = o.rc * s; run(new V2(0, rc), new V2(bb.x, bb.y + Rg)); if (o.der) { const D = this.p(...o.der); run(new V2(D.x, D.y - .012), new V2(bb.x, bb.y - Rg), .006); } else run(new V2(0, -rc), new V2(bb.x, bb.y - Rg));
  }
  derailleur(a, b, mat = 'black', cage = 'black') { // a: üst gövde, b: alt makara
    const z0 = .045 / this.s, A = a, B = b; this.pair;
    this.tube('frame', mat, [[this.rx, this.ry + 8, 9, 5, z0 + 4], [A[0] - 16, A[1] - 14, 19, 10, z0 + 10], [A[0] + 6, A[1] + 2, 20, 9, z0 + 6]], { e: 3 }); this.box('frame', mat, A[0] - 14, A[1] - 6, z0 + 14, 34, 26, 16, -25);
    const mid = [(A[0] + 8), (A[1] + 6)]; for (const q of [-1, 1]) this.tube('frame', cage, [[mid[0], mid[1], 17, 1.6, z0 + q * 6], [(mid[0] + B[0]) / 2 + 8, (mid[1] + B[1]) / 2, 11, 1.6, z0 + q * 6], [B[0], B[1], 17, 1.6, z0 + q * 6]], { n: 10 });
    for (const [x, y] of [mid, B]) { const g = new THREE.ExtrudeGeometry(this.gearShape(.0165, 10, .004, .004), { depth: .004, bevelEnabled: false }); const v = this.p(x, y); g.translate(v.x, v.y, .043); this.add('frame', 'plastic', g); this.disc('frame', 'steel', x, y, 4, z0 - 8, z0 + 9, 8); }
    this.rod('frame', 'rubber', [[A[0] - 18, A[1] - 6, z0 + 8], [A[0] - 75, A[1] - 45, z0 + 10], [A[0] - 60, A[1] - 105, z0 + 4], [this.rx + 45, this.ry - 25, z0 - 6]], 2.6);
  }
  vbrake(group, x, y, ang, mat = 'black', L = 78) { // fren kolları
    const a = rad(ang), dx = Math.cos(a), dy = -Math.sin(a); for (const q of [-1, 1]) { this.tube(group, mat, [[x, y, 7, 5, q * 26], [x + dx * L * .5, y + dy * L * .5, 6, 4, q * 33], [x + dx * L, y + dy * L, 4, 3, q * 25]], { n: 8 }); this.box(group, 'rubber', x + dx * L * .38, y + dy * L * .38, q * 21, 14, 40, 12, ang); this.disc(group, 'alu', x, y, 6, q * 22, q * 40, 10); }
    this.rod(group, 'steel', [[x + dx * L, y + dy * L, -25], [x + dx * (L + 6), y + dy * (L + 6), 0], [x + dx * L, y + dy * L, 25]], 1.8);
  }
  caliper(group, x, y, ang = 0) { const z = -.036 / this.s; this.box(group, 'black', x, y, z, 34, 46, 26, ang); this.disc(group, 'steel', x, y - 8, 9, z - 16, z - 13, 12); this.box(group, 'black', x + 14, y + 22, z, 16, 28, 14, ang + 30); }
  handlebar(o) { // c merkez, i: iç kol, e: kol ucu, w yarı genişlik m
    const s = this.s, W = o.w / s, m = o.mat || 'black', gl = (o.gl || .125) / s, r = o.r || 9, gr = o.gr || 14; const i = o.i, e = o.e, c = o.c;
    for (const q of [-1, 1]) {
      const pts = [[c[0], c[1], 0], [c[0], c[1], q * .035 / s], ...(o.mid ? o.mid.map(k => [k[0], k[1], q * k[2] * W]) : [[i[0], i[1], q * (W - gl) * .62]]), [i[0], i[1], q * (W - gl)], [e[0], e[1], q * W]];
      this.rod('steer', m, pts, r, { n: 40, m: 10, t: 'catmullrom' });
      this.bar('steer', 'grip', [i[0], i[1], q * (W - gl)], [e[0], e[1], q * W], gr * .92, gr); this.bar('steer', 'grip', [i[0], i[1], q * (W - gl - 4)], [i[0], i[1], q * (W - gl + 2)], gr * 1.25); if (o.flange) this.bar('steer', 'grip', [e[0], e[1], q * (W - 3)], [e[0], e[1], q * (W + 3)], o.flange, o.flange, 32); else this.bar('steer', 'grip', [e[0], e[1], q * (W - 1)], [e[0], e[1], q * (W + 3)], gr * 1.1);
      for (const t of [.25, .5, .75]) { const L = (a, b) => a + (b - a) * t; this.bar('steer', 'grip', [L(i[0], e[0]), L(i[1], e[1]), q * (W - gl + gl * t - 1.5)], [L(i[0], e[0]), L(i[1], e[1]), q * (W - gl + gl * t + 1.5)], gr * 1.07); }
      if (o.nolever) continue; const lv = o.lever || [58, 6], bx = i[0] + 10, by = i[1]; this.box('steer', o.levMat || 'black', bx, by, q * (W - gl - 14), 26, 20, 18); this.rod('steer', o.levMat || 'black', [[bx + 8, by, q * (W - gl - 14)], [bx + lv[0] * .7, by + lv[1], q * (W - gl + 6)], [bx + lv[0], by + lv[1] * 1.4, q * (W - gl * .25)]], 4.5);
      this.disc('steer', 'black', bx - 2, by, gr * 1.05, q * (W - gl - 34), q * (W - gl - 20), 14);
    }
    this.grips = [1, -1].map(q => this.v((i[0] + e[0]) / 2, (i[1] + e[1]) / 2, q * (W - gl * .5)));
  }
  suspFork(o) { // crown, split, axle
    const { top, split, axle, z = .048 / this.s, rs = 13, rl = 18, mat = 'black' } = o; this.tube('steer', mat, [[top[0] - 8, top[1] - 18, 22, 22], [top[0] + 6, top[1] + 14, 20, 34]]);
    this.bar('steer', mat, [top[0] + 4, top[1] + 8, -z - rs * 1.2], [top[0] + 4, top[1] + 8, z + rs * 1.2], 19, 19);
    for (const q of [-1, 1]) { this.bar('steer', mat, [top[0] - 6, top[1] - 12, q * z], [top[0] + 12, top[1] + 24, q * z], rs * 1.45); this.bar('steer', 'chrome', [top[0], top[1], q * z], [split[0] + 4, split[1] + 10, q * z], rs); this.bar('steer', mat, [split[0] - 4, split[1] - 8, q * z], [split[0] + 2, split[1] + 6, q * z], rl * 1.12); }
    const leg = this.pair('steer', mat, [[split[0], split[1], rl, rl, z], [(split[0] + axle[0]) / 2 - 4, (split[1] + axle[1]) / 2 + 6, rl, rl * .95, z], [axle[0], axle[1], rl * .85, rl * .7, z]]);
    this.disc('steer', mat, axle[0], axle[1], rl * 1.05, z - rl * .6, z + rl * .8, 18); this.disc('steer', mat, axle[0], axle[1], rl * 1.05, -z - rl * .8, -z + rl * .6, 18); this.disc('steer', 'steel', axle[0], axle[1], 7, -z - 24, z + 24, 6);
    this.rod('steer', mat, [[split[0] + 8, split[1] + 10, -z], [split[0] + 34, split[1] - 14, -z * .7], [split[0] + 40, split[1] - 22, 0], [split[0] + 34, split[1] - 14, z * .7], [split[0] + 8, split[1] + 10, z]], 9);
    this.legs = leg; return leg;
  }
  // A→B: yazının fotoğraftaki başlangıç/bitiş pikseli, Hp: yazı yüksekliği (px)
  decal(t, A, B, Hp, W, H, draw, o = {}) {
    const near = q => { const v = this.p(...q); let b = 0, d = 9; for (let i = 0; i <= 200; i++) { const c = t.curve.getPoint(i / 200), e = Math.hypot(c.x - v.x, c.y - v.y); if (e < d) { d = e; b = i / 200; } } return b; };
    const u0 = near(A), u1 = near(B), flip = t.curve.getTangent((u0 + u1) / 2).x < 0; const tm = (u0 + u1) / 2, C = t.curve.getPoint(tm), mid = t.at(tm, 0).pos.sub(C), hh = mid.length(), hd = mid.normalize();
    const off = (o.up || 0) * this.s, thAt = y => { let b = 90, d = 9; for (let q = 4; q < 176; q++) { const e = Math.abs(t.at(tm, rad(q)).pos.sub(C).dot(hd) - y); if (e < d) { d = e; b = q; } } return rad(b); };
    const lim = v => Math.max(-hh * .97, Math.min(hh * .97, v)), sg = flip ? -1 : 1, t0 = thAt(lim(sg * (off + Hp * this.s / 2))), t1 = thAt(lim(sg * (off - Hp * this.s / 2)));
    const tx = canvasTex(W, H, draw), mt = new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: o.rough ?? .35, metalness: o.metal || 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, emissive: o.emissive ?? 0, emissiveMap: o.emissive !== undefined ? tx : null, emissiveIntensity: o.ei || 1 });
    const pos = [], nor = [], uv = [], idx = [], n = 30, m = 8;
    for (const side of (o.sides || [1, -1])) for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { const u = i / n, v = j / m, a = t.at(u0 + (u1 - u0) * u, side * (t1 + (t0 - t1) * v), .0007); pos.push(...a.pos); nor.push(...a.nor); uv.push(side > 0 ? u : 1 - u, v); if (i < n && j < m) { const k = pos.length / 3 - 1, l = k + m + 1; side > 0 ? idx.push(k, l, k + 1, k + 1, l, l + 1) : idx.push(k, k + 1, l, k + 1, l + 1, l); } }
    const O = this.origin[t.group]; if (O) for (let i = 0; i < pos.length; i += 3) { pos[i] -= O.x; pos[i + 1] -= O.y; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    const M = new THREE.Mesh(g, mt); M.renderOrder = 2; this.groups[t.group].add(M); if (o.tag) (this.tags ||= {})[o.tag] = (this.tags[o.tag] || []).concat(mt); return M;
  }
  // Düz yüzeye etiket (plakalar için): merkez px, açı, boy/en px, z
  sticker(group, x, y, ang, L, Hh, z, W, H, draw) {
    const tx = canvasTex(W, H, draw), mt = new THREE.MeshStandardMaterial({ map: tx, transparent: true, roughness: .35, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 });
    for (const q of [1, -1]) { const g = new THREE.PlaneGeometry(L * this.s, Hh * this.s); if (q < 0) g.rotateY(Math.PI); g.rotateZ(rad(ang)); const v = this.v(x, y, q * z), O = this.origin[group]; g.translate(v.x - (O?.x || 0), v.y - (O?.y || 0), v.z); const m = new THREE.Mesh(g, mt); m.renderOrder = 2; this.groups[group].add(m); }
  }
  saddle(pts, post, mat = 'black', o = {}) {
    const P = pts.map(q => [...q]); const t = this.tube('frame', 'saddle', P, { n: 40, m: 28, e: 2.35 }); this.saddleT = t;
    for (const q of [-1, 1]) this.rod('frame', o.rail || 'steel', [[pts[1][0] + 10, pts[1][1] + pts[1][2] * .7, q * 26], [post[0] - 30, post[1] - 4, q * 14], [post[0] + 30, post[1] - 6, q * 13], [pts[4][0] - 8, pts[4][1] + pts[4][2] * .6, q * 6]], 3.4);
    this.disc('frame', mat, post[0], post[1], 13, -18, 18, 16);
    const top = pts[1]; this.seat = this.v(top[0] + 45, top[1] - top[2]);
  }
  build() {
    const G = this.groups, root = new THREE.Group(), body = new THREE.Group(); body.position.set(-this.wb / 2, this.r, 0); root.add(body);
    for (const { group, m, list } of this.bucket.values()) { const g = mergeGeometries(list); const me = new THREE.Mesh(g, m); me.castShadow = !m.transparent; me.receiveShadow = true; G[group].add(me); list.forEach(x => x.dispose()); }
    G.steer.position.copy(this.pivot); G.fw.position.set(this.wb - this.pivot.x, -this.pivot.y, 0); G.steer.add(G.fw); G.crank.position.set(this.bb.x, this.bb.y, 0);
    body.add(G.frame, G.steer, G.rw, G.crank);
    return { root, body, groups: G, mats: this.M, tags: this.tags || {}, wb: this.wb, r: this.r, seat: this.seat, grips: this.grips, bb: this.bb, crankLen: this.crankLen, crank0: this.crank0, crankZ: this.crankZ, axis: this.axis, pivot: this.pivot, chainMat: this.chainMat, Rg: this.Rg, extras: this.extras || {} };
  }
}
export { TAU, rad };
