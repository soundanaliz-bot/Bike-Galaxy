// Rakip bisikletçiler. Her rakip tek (derili) örgüye indirgenir: onlarca parça yerine 1-2 çizim çağrısı.
import * as THREE from 'three';
import { TAU, clamp, lerp, damp, ease } from './util.js';
import { LANE, HALF } from './tracks.js';
import { BIKES, makeBike } from './bikes.js';
import { Rider } from './rider.js';
import { CUT } from './world.js';
import { rim } from './gfx.js';
import { toon } from './ani.js';
const V3 = THREE.Vector3, M4 = THREE.Matrix4, GR = 9.8 * 1.25, I4 = new M4();
const FIT = (top, top2, leg, helm, helm2, no) => ({ top, top2, leg, leg2: top, helm, helm2, shoe: 0xf0f0f0, no, num: '#ffffff' });
const FITS = [FIT(0x1d62d8, 0x0b1c46, 0xf2f4f8, 0xffffff, 0x1d62d8, '7'), FIT(0xf2b500, 0x23201a, 0x23262c, 0xf2b500, 0x17181b, '31'), FIT(0x18a05a, 0x0a2417, 0xf0f2ee, 0x18a05a, 0xffffff, '52'), FIT(0xf0641a, 0x20140e, 0x2b2d33, 0xf4f4f4, 0xf0641a, '64'), FIT(0x8a35c9, 0x1f0f36, 0xf3f0f8, 0x1b1522, 0xb46af0, '93')];
// skill: hız katsayısı, gap: oyuncuya göre durmak istediği yer (m)
const PLAN = [{ x: 7.4, z: -1.9, k: 1.0, gap: 9, r: .05 }, { x: 7.4, z: 1.9, k: .985, gap: 4, r: .16 }, { x: 4.2, z: -2.5, k: .97, gap: -1, r: .1 }, { x: 4.2, z: 2.5, k: .955, gap: -7, r: .24 }, { x: 10.6, z: 0, k: .94, gap: -13, r: .3 }];

const avg = new Map(); const mapCol = m => { if (avg.has(m)) return avg.get(m); const c = new THREE.Color(1, 1, 1); try { const k = document.createElement('canvas'); k.width = k.height = 4; const q = k.getContext('2d', { willReadFrequently: true }); q.drawImage(m.image, 0, 0, 4, 4); const d = q.getImageData(0, 0, 4, 4).data; let r = 0, g = 0, b = 0; for (let i = 0; i < 64; i += 4) { r += d[i]; g += d[i + 1]; b += d[i + 2]; } c.setRGB(r / 4080, g / 4080, b / 4080, THREE.SRGBColorSpace); } catch { } avg.set(m, c); return c; };
// yakın köşeleri birleştirerek sadeleştirir; ince parçalar olduğu gibi kalır
function thin(P, N, U, ix, cell) {
  const run = c => { const key = new Map(), to = new Int32Array(P.length / 3), p = [], n = [], f = [], u = [], o = []; for (let i = 0; i < to.length; i++) { const a = i * 3, k = Math.round(P[a] / c) + ',' + Math.round(P[a + 1] / c) + ',' + Math.round(P[a + 2] / c) + ',' + (Math.round(N[a] * .8) + 3 * Math.round(N[a + 1] * .8) + 9 * Math.round(N[a + 2] * .8)); let j = key.get(k); if (j === undefined) { j = p.length / 3; key.set(k, j); p.push(P[a], P[a + 1], P[a + 2]); n.push(0, 0, 0); f.push(N[a], N[a + 1], N[a + 2]); if (U) u.push(U[i * 2], U[i * 2 + 1]); } n[j * 3] += N[a]; n[j * 3 + 1] += N[a + 1]; n[j * 3 + 2] += N[a + 2]; to[i] = j; } for (let i = 0; i < n.length; i += 3) if (Math.hypot(n[i], n[i + 1], n[i + 2]) < .3) { const z = Math.hypot(f[i], f[i + 1], f[i + 2]) > .1; n[i] = z ? f[i] : 0; n[i + 1] = z ? f[i + 1] : 1; n[i + 2] = z ? f[i + 2] : 0; } for (let i = 0; i < ix.length; i += 3) { const a = to[ix[i]], b = to[ix[i + 1]], d = to[ix[i + 2]]; if (a !== b && b !== d && a !== d) o.push(a, b, d); } return { p, n, u, o }; };
  let r = run(cell); if (r.o.length < ix.length * .12) r = run(cell * .3); return r;
}
class Racer {
  constructor(id, col, fit) {
    const d = BIKES.find(b => b.id === id), b = this.b = makeBike(id, { color: col }), S = this.S = d.scale; this.d = d; this.hex = fit.top.toString(16).padStart(6, '0'); this.w = b.wb * S; this.src = new THREE.Group(); const sp = new THREE.Group(); sp.scale.setScalar(S); sp.add(b.root); this.src.add(sp); this.rd = new Rider(b, d.rider, fit); sp.add(this.rd.g);
    const pose = (q, s) => { b.setSpin(q, q * .7 + b.crank0); b.steer(s.st || 0); this.rd.update(9, { stand: 0, tuck: 0, lean: 0, turn: 0, ...s }); this.src.updateMatrixWorld(true); };
    const ms = []; pose(0, {}); this.src.traverse(o => { if (!o.isMesh || !o.visible || !o.geometry.attributes.normal) return; const m = o.material; if (Array.isArray(m) || (m.transparent && m.opacity < .95) || m.blending === THREE.AdditiveBlending || (m.transparent && m.map)) return; ms.push(o); });
    const A = ms.map(o => o.matrixWorld.clone()), inv = A.map(m => m.clone().invert()), D = ms.map(() => []), T = new M4();
    for (const [q, s] of [[1.1, { st: .3, stand: .8, turn: .9 }], [2.3, { st: -.2, turn: -.9, tuck: .5 }], [3.9, { stand: .5, trick: { k: 'nofooter', t: .5 } }]]) { pose(q, s); ms.forEach((o, i) => D[i].push(...T.multiplyMatrices(o.matrixWorld, inv[i]).elements.map(v => Math.round(v * 500)))); }
    const cl = new Map(), G = { 0: [], 1: [], 2: [] }; this.rep = []; ms.forEach((o, i) => { const k = D[i].join(); let c = cl.get(k); if (c === undefined) { c = this.rep.length; cl.set(k, c); this.rep.push([o, inv[i]]); } const jersey = o.material.map && this.under(o, this.rd.g); G[o.userData.face ? 2 : jersey ? 1 : 0].push([o, A[i], c]); });
    const melt = m => { m.onBeforeCompile = s => { s.uniforms.uCut = CUT; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uCut;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n{ float n = max(uCut, 1.7); if (smoothstep(n * .55, n, vViewPosition.z) <= fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715))))) discard; }'); }; m.customProgramCacheKey = () => 'rakip'; return m; };
    this.g = new THREE.Group(); this.g.rotation.order = 'YZX'; const bones = this.rep.map(() => { const q = new THREE.Bone(); q.matrixAutoUpdate = q.matrixWorldAutoUpdate = false; return q; }); this.sk = new THREE.Skeleton(bones, bones.map(() => new M4()));
    const v = new V3(), nm = new THREE.Matrix3(); this.tri = 0;
    for (const t of [0, 1, 2]) { if (!G[t].length) continue; const pos = [], nor = [], uv = [], col2 = [], si = [], ix = []; for (const [o, m, c] of G[t]) { const g = o.geometry, a = g.attributes, n = a.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3); nm.getNormalMatrix(m); for (let i = 0; i < n; i++) { v.fromBufferAttribute(a.position, i).applyMatrix4(m); v.toArray(P, i * 3); v.fromBufferAttribute(a.normal, i).applyMatrix3(nm).normalize(); v.toArray(N, i * 3); } const I = g.index ? g.index.array : Uint32Array.from({ length: n }, (_, i) => i), flip = m.determinant() < 0, r = thin(P, N, t ? a.uv.array : null, I, t ? .004 : .025), base = pos.length / 3; const mt = o.material, cc = (mt.color || new THREE.Color(1, 1, 1)).clone(); if (!t && mt.map) cc.multiply(mapCol(mt.map)); if (mt.emissive && mt.emissiveIntensity) cc.add(mt.emissive.clone().multiplyScalar(Math.min(1, mt.emissiveIntensity))); for (const q of r.p) pos.push(q); for (const q of r.n) nor.push(q); for (const q of r.u) uv.push(q); for (let i = 0; i < r.p.length / 3; i++) { col2.push(cc.r, cc.g, cc.b); si.push(c, 0, 0, 0); } for (let i = 0; i < r.o.length; i += 3) flip ? ix.push(base + r.o[i], base + r.o[i + 2], base + r.o[i + 1]) : ix.push(base + r.o[i], base + r.o[i + 1], base + r.o[i + 2]); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.normalizeNormals(); if (t) g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); else g.setAttribute('color', new THREE.Float32BufferAttribute(col2, 3)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(si, 4)); const w = new Float32Array(si.length); for (let i = 0; i < w.length; i += 4) w[i] = 1; g.setAttribute('skinWeight', new THREE.BufferAttribute(w, 4)); g.setIndex(ix); this.tri += ix.length / 3;
      const me = new THREE.SkinnedMesh(g, melt(t ? G[t][0][0].material.clone() : fit.ani ? toon(0xffffff, { vertexColors: true, side: THREE.DoubleSide }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .5, metalness: .12 }))); me.bindMode = 'detached'; me.bind(this.sk, I4); me.frustumCulled = false; me.castShadow = !t; me.receiveShadow = true; this.g.add(me); if (!t) this.body = me; }
    rim(this.g, .8);
    // kaynak ağaçta yalnız hareket temsilcileri kalsın
    const keep = new Set(this.rep.map(r => r[0])); ms.forEach(o => { if (!keep.has(o) && !o.children.length) o.removeFromParent(); }); this.T = T;
  }
  under(o, p) { while (o) { if (o === p) return true; o = o.parent; } return false; }
  skin() { this.src.updateMatrixWorld(true); this.rep.forEach(([o, i], k) => this.sk.bones[k].matrixWorld.multiplyMatrices(o.matrixWorld, i)); }
}
const pool = new Map();
const racer = (w, i, not) => { const L = BIKES.filter(b => b.worlds.includes(w)); const d = L[(i * 11 + 2) % L.length], k = w + i; if (!pool.has(k)) pool.set(k, new Racer(d.id, (i * 2 + 1) % d.colors.length, w === 'yokus' ? { ...FITS[i % FITS.length], ani: 1, look: i + 1 } : FITS[i % FITS.length])); return pool.get(k); };

export class Rivals {
  constructor(game, n) {
    this.g = game; const T = this.T = game.T; for (const k of [...pool.keys()]) if (!k.startsWith(T.t.w)) { const r = pool.get(k); r.g.children.forEach(m => { m.geometry.dispose(); m.material.dispose(); }); r.sk.dispose(); pool.delete(k); }
    this.L = PLAN.slice(0, n).map((p, i) => { const m = racer(T.t.w, i); game.W.scene.add(m.g); return { m, p, nm: ['Mika', 'Leo', 'Ada', 'Tom', 'Nora'][i], x: p.x, z: p.z, home: p.z * .8, zv: 0, y: T.h(p.x), v: 0, vy: 0, ang: 0, air: 0, at: 0, roll: 0, crank: i, tl: 0, yw: 0, rot: 0, fl: 0, trick: null, loop: null, out: -1, tr: 0, boost: 0, done: 0, hop: -1, dust: 0, q: {} }; });
    this.rank = this.n = n + 1; this.pose(1 / 60); this.count();
  }
  dispose() { for (const r of this.L) r.m.g.removeFromParent(); this.L = []; }
  sim(x, y, vx, vy) { const T = this.T; let t = 0; for (; t < 3; t += .04) { vy -= GR * .04; x += vx * .04; y += vy * .04; if (y <= T.h(x)) break; } return { x, t }; }
  pit(x) { return this.T.pits.find(p => x > p[0] - .4 && x < p[1] + .5); }
  jump(r, vy) { let s; const vx = r.v * Math.cos(r.ang); for (let i = 0; i < 24; i++) { s = this.sim(r.x, r.y + .03, vx, vy); if (!this.pit(s.x)) break; vy += .45; } r.vx = vx; r.vy = vy; r.air = 1; r.at = 0; r.T = s.t; r.a0 = r.ang; r.rot = 0; r.fl = 0; r.trick = null; const q = Math.random(); if (s.t > .95 && q < .4) r.fl = q < .28 ? 1 : -1; else if (s.t > .6 && q < .8) r.trick = { k: r.m.d.trick === 'tailwhip' || r.m.d.trick === 'spin' || r.m.d.trick === 'barspin' ? 'nofooter' : r.m.d.trick, t: 0 }; }
  step(dt) {
    const G = this.g, T = this.T, px = G.px ?? 4, go = !G.hold, ez = G.opt.easy;
    this.L.forEach((r, i) => {
      const P = r.p; if (go) r.t = (r.t || 0) + dt; const on = go && r.t > P.r;
      if (r.loop) { const l = r.loop, R = l.l.r; l.v = Math.max(8.2, l.v + (-Math.sin(l.a) * GR * .55 + 2) * dt); l.a += l.v / R * dt; const a = Math.min(l.a, TAU); r.x = l.l.x + Math.sin(a) * R; r.y = l.y + R - Math.cos(a) * R; r.ang = a; r.z = lerp(.95, -.95, a / TAU); r.v = l.v; r.roll += l.v * dt; r.crank += 6 * dt; if (l.a >= TAU) { r.loop = null; r.out = l.l.x; r.ang = 0; } return; }
      // hız: beceri, oyuncuya uzaklık, engebe
      const d = r.x - px - P.gap + (ez ? 15 : 9) * clamp(px / T.fin); let f = d > 0 ? 1 - .3 * clamp((d - 4) / 32) : 1 + (G.ani ? .34 : .24) * clamp((-d - (G.ani ? 1 : 5)) / (G.ani ? 24 : 32)); f *= P.k * (G.ani ? 1.035 : 1) * (ez ? .955 : 1.02) * (1 + .03 * Math.sin(r.x * .06 + i * 2)); if (r.boost > 0) { r.boost -= dt; f *= 1.16; } let vm = G.vmax * f; if (r.x > T.fin) { vm = Math.max(0, (T.fin + 9 + i * 1.7 - r.x) * 1.1); r.done += dt; if (!this.first && !G.done) this.first = r; }
      const k = r.air ? 0 : T.k(r.x);
      if (!r.air) { const s = Math.tan(r.ang); r.v += clamp((on ? vm : 0) - r.v, -7 * dt, (5.6 - clamp(s, -.6, .8) * 2.5) * dt); if (r.v < .02) r.v = 0; }
      // şerit: engel, viraj, öteki sürücüler
      let tz = r.home + Math.sin(r.x * .05 + i * 1.7) * .5, sp = 3.2; if (Math.abs(k) > .012) tz = -Math.sign(k) * (i % 2 ? 1.5 : -.6) + r.home * .35; const o = T.obs.find(q => q.x > r.x - .2 && q.x - r.x < 15);
      if (o) { const near = o.x - r.x; if (o.z.length > 2) { if (!r.air && near < r.v * .17 + .45 && r.hop !== o.x) { r.hop = o.x; this.jump(r, Math.max(0, Math.sin(r.ang) * r.v) + 4.7); r.fl = 0; r.trick = null; } } else { tz = [-LANE, 0, LANE].filter(z => !o.z.includes(z)).sort((a, b) => Math.abs(a - r.z) - Math.abs(b - r.z))[0]; sp = 5.2; } }
      for (const c of T.cars) if (c.on) { const dx = c.x - r.x; if (dx > -3.5 && dx < 26 && Math.abs(r.z - c.z) < 2.3) { tz = c.z < 0 ? 1.5 : -1.5; sp = 8; } }
      if (T.haz.length || T.cuts.length) { r.pk = (r.pk || 0) - dt; if (r.pk <= 0) { r.pk = .1; r.pz = r.air ? null : T.pick(r.x, r.z, Math.max(4, r.v), G.tm, 6); } if (r.pz && !r.air) { tz = r.pz.z; sp = 7; if (r.pz.T0 < .2 && r.pz.low && r.hop !== Math.round(r.x / 6)) { r.hop = Math.round(r.x / 6); this.jump(r, Math.max(0, Math.sin(r.ang) * r.v) + 4.7); r.fl = 0; r.trick = null; } } }
      const zl = T.loops.find(l => r.x > l.x - 12 && r.x < l.x + 1 && r.out !== l.x); if (zl) { tz = .95; sp = 6; }
      let push = 0; const av = (x, z, y, w) => { const dx = x - r.x, dz = r.z - z; if (Math.abs(y - r.y) > 1.6) return; if (Math.abs(dx) < 2.3 && Math.abs(dz) < 1.05) push += (Math.sign(dz) || (i % 2 ? 1 : -1)) * (1.05 - Math.abs(dz)) * w; else if (dx > 0 && dx < 7 && Math.abs(dz) < .95 && !o && !zl) tz = z + (z > 0 ? -1.5 : 1.5); };
      this.L.forEach(q => q !== r && !q.loop && av(q.x, q.z, q.y, 5)); if (!G.crash && !G.loop && G.R) av(px, G.lat, (G.R.y + G.F.y) / 2, 7);
      // kamera koridorunu kapatmaz: oyuncunun hemen arkasındaysa yana açılır
      if (!o && !zl && !r.pz && px - r.x > .6 && px - r.x < 7 && Math.abs(r.z - G.lat) < 1.75) { const s = Math.abs(G.lat) > 1.3 ? -Math.sign(G.lat) : Math.sign(r.z - G.lat) || 1; tz = G.lat + s * 1.95; sp = 5.5; }
      const e = HALF - .55, zv = clamp((tz - r.z) * 3, -sp, sp) * clamp(r.v / 5) * (r.air ? .35 : 1) + push * clamp(r.v / 3); r.zv = damp(r.zv, zv, 9, dt); r.z = clamp(r.z + r.zv * dt, -e, e);
      if (zl && r.x > zl.x) { r.loop = { l: zl, a: 0, v: Math.max(11, r.v), y: T.h(zl.x) }; r.air = 0; r.rot = 0; r.trick = null; return; }
      if (r.air) { r.at += dt; r.vy -= GR * dt; r.x += r.vx * dt; r.y += r.vy * dt; const u = clamp(r.at / Math.max(.2, r.T * .9)); if (r.fl) r.rot = r.fl * TAU * ease(u); if (r.trick) { r.trick.t = clamp((r.at - .08) / Math.max(.4, r.T * .82)); if (r.trick.t >= 1) r.trick = null; } r.ang = damp(r.ang, lerp(Math.atan2(r.vy, Math.max(4, r.vx)) * .7, this.sl(r.x + r.vx * Math.max(0, r.T - r.at), r.m.w), ease(u)), 7, dt); const h = T.h(r.x); if (this.pit(r.x) && h < r.y - 5) { } if (r.y <= h) { if (this.pit(r.x)) { const p = this.pit(r.x); r.x = p[1] + .7; } r.y = T.h(r.x); r.air = 0; r.rot = 0; r.fl = 0; r.trick = null; r.v = Math.max(r.v * .97, 5); r.py = r.v * Math.sin(Math.atan(this.s1(r.x))); } }
      else { const y0 = r.y, vx = r.v * Math.cos(Math.atan(this.s1(r.x))); r.x += vx * dt; const h = T.h(r.x), vy = (r.py ?? 0); if (h < y0 + (vy - GR * dt) * dt - .035 && r.v > 3) { this.jump(r, clamp(vy, -3, 8)); } else { r.y = h; r.py = damp(vy, clamp((h - y0) / dt, -6, 8), 60, dt); r.ang = damp(r.ang, this.sl(r.x, r.m.w), 16, dt); } if (this.pit(r.x) && !r.air && T.h(r.x) < T.h(this.pit(r.x)[0] - .6) - .8) { r.x = this.pit(r.x)[1] + .7; r.y = T.h(r.x); }
        for (const X of T.boosts) if (r.x > X && r.x < X + 3) r.boost = 1; for (const [a, b] of T.tramps) if (r.x > a + .5 && r.x < b && r.tr !== a) { r.tr = a; r.v = clamp(r.v, 8, 12); r.ang = 0; this.jump(r, 9.6); } }
      r.roll += r.v * dt; if (!r.air && on && !r.done) r.crank += Math.min(r.v, 7.5) * dt * 1.15; r.tl = damp(r.tl, r.air ? 0 : clamp(Math.atan(T.k(r.x) * r.v * r.v / GR * .95), -.8, .8), 7, dt);
    });
  }
  s1(x) { return clamp((this.T.h(x + .1) - this.T.h(x - .15)) / .25, -1.3, 1.3); }
  sl(x, w) { return Math.atan(clamp((this.T.h(x + w / 2) - this.T.h(x - w / 2)) / w, -1.2, 1.2)); }
  count() { const G = this.g, p = this.rank; this.rank = 1 + this.L.filter(r => r.x > (G.px ?? 4)).length; return p - this.rank; }
  pose(dt) {
    const G = this.g, T = this.T;
    for (const r of this.L) {
      const m = r.m, dx = r.x - (G.px ?? 4), g = m.g; if (dx > 120 || dx < -14) { g.visible = false; continue; }
      const h = .78 * m.S * (Math.abs(r.rot) > .3 ? 1 : 0), a = r.ang + r.rot, q = T.map(r.x + Math.sin(a) * h, r.z, r.q), y = r.y + (r.loop ? 0 : T.by(r.x, r.z)) + (1 - Math.cos(a)) * h; r.vy2 = damp(r.vy2 ?? y - r.y, y - r.y, 10, dt); g.position.set(q.x, r.y + r.vy2 + T.up + .005, q.z); r.yw = damp(r.yw, -Math.atan2(r.zv, Math.max(5, r.v)) * .8 - r.tl * .3, 12, dt); g.rotation.set(clamp(r.tl + r.zv * .05, -.95, .95), r.yw - q.a, a);
      g.visible = true;
      const near = Math.abs(dx) < 45; m.body.castShadow = Math.abs(dx) < 24; r.fr = (r.fr || 0) + 1; if (!near && r.fr % 3) continue; const k = near ? dt : dt * 3;
      m.b.setSpin(r.roll / (m.b.r * m.S), r.crank); m.b.steer(r.air ? 0 : r.tl * .22); m.rd.update(k, { stand: r.air ? .75 : r.boost > 0 ? .8 : T.t.w === 'dag' ? .35 : .1, tuck: r.air ? .55 : 0, lean: r.fl > 0 ? 1 : r.fl < 0 ? -.7 : 0, trick: r.trick, turn: r.done ? 0 : r.tl / .82 * clamp(r.v / 6), cheer: r === this.first && r.done > .5 ? r.done : 0 }); m.skin();
      if (near && !r.air && r.v > 4 && (r.dust += dt) > (T.t.w === 'dag' ? .07 : 1e9)) { r.dust = 0; G.fx.roost(r.x - m.w / 2, r.y + T.by(r.x, r.z), r.z, r.v, -Math.sign(r.tl) * Math.abs(r.tl), 1, G.dustC()); }
    }
  }
}
