import * as THREE from 'three';
export const TAU = Math.PI * 2, clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);
export const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export function rng(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const hash = (x, y) => { let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) | 0; h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
export function noise(x, y, p = 0) { const X = Math.floor(x), Y = Math.floor(y), u = ease(x - X), v = ease(y - Y), w = q => p ? ((q % p) + p) % p : q; const a = hash(w(X), w(Y)), b = hash(w(X + 1), w(Y)), c = hash(w(X), w(Y + 1)), d = hash(w(X + 1), w(Y + 1)); return lerp(lerp(a, b, u), lerp(c, d, u), v); }
export function fbm(x, y, o = 4, p = 0) { let s = 0, a = .5; for (let i = 0; i < o; i++) { s += a * noise(x, y, p); x *= 2; y *= 2; p *= 2; a *= .5; } return s; }
export function tex(w, h, draw, o = {}) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = o.linear ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8; if (o.clamp !== 1) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; }
// Yükseklikten kusursuz döşenen renk + normal haritası
export function surface(size, hfn, cfn, bump = 2) {
  const H = new Float32Array(size * size); for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) H[y * size + x] = hfn(x / size, y / size);
  const at = (x, y) => H[((y + size) % size) * size + (x + size) % size];
  const map = tex(size, size, g => { const I = g.createImageData(size, size), D = I.data; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const i = y * size + x, c = cfn(H[i], x / size, y / size); D[i * 4] = c[0]; D[i * 4 + 1] = c[1]; D[i * 4 + 2] = c[2]; D[i * 4 + 3] = 255; } g.putImageData(I, 0, 0); });
  const normalMap = tex(size, size, g => { const I = g.createImageData(size, size), D = I.data; for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) { const dx = (at(x - 1, y) - at(x + 1, y)) * bump * 8, dy = (at(x, y + 1) - at(x, y - 1)) * bump * 8, l = Math.hypot(dx, dy, 1), i = (y * size + x) * 4; D[i] = (dx / l * .5 + .5) * 255; D[i + 1] = (dy / l * .5 + .5) * 255; D[i + 2] = (1 / l * .5 + .5) * 255; D[i + 3] = 255; } g.putImageData(I, 0, 0); }, { linear: true });
  // pürüzlülük: çukurlar mat, aşınmış tepeler daha parlak
  let lo = 9, hi = -9; for (const v of H) { if (v < lo) lo = v; if (v > hi) hi = v; } const roughnessMap = tex(size, size, g => { const I = g.createImageData(size, size), D = I.data; for (let i = 0; i < H.length; i++) { const k = (H[i] - lo) / (hi - lo || 1); D[i * 4] = D[i * 4 + 2] = 0; D[i * 4 + 1] = 255 * clamp(1.06 - k * k * .62, .3, 1); D[i * 4 + 3] = 255; } g.putImageData(I, 0, 0); }, { linear: true });
  return { map, normalMap, roughnessMap };
}
const mix = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const cache = {}; let SZ = 512; export const surfSize = n => { SZ = n; };
export const SURF = n => cache[n] ||= ({
  detail: () => surface(256, (u, v) => fbm(u * 8, v * 8, 5, 8), (h) => { const c = 150 + h * 120; return [c, c, c]; }, 1.6),
  grass: () => surface(SZ, (u, v) => fbm(u * 12, v * 12, 4, 12) * .55 + noise(u * 90, v * 90, 90) * .3 + noise(u * 180, v * 60, 60) * .15, (h) => { const c = 70 + h * 210; return [c * .96, c, c * .9]; }, 1.5),
  dirt: () => surface(SZ, (u, v) => { const s = noise(u * 34, v * 34, 34), q = noise(u * 80 + 3, v * 80, 80); return fbm(u * 6, v * 6, 6, 6) * .7 + (s > .78 ? Math.sqrt(s - .78) * .34 : 0) + (q > .8 ? (q - .8) * .8 : 0); }, (h) => { const c = 88 + h * 170; return [c, c * .97, c * .93]; }, 2.2),
  // motokros zemini: gidiş yönünde uzayan tekerlek izleri ve ezilmiş kesekler
  rut: () => { const H = new Float32Array(SZ * SZ), R = rng(77), add = (v0, w, d, m) => { const p1 = R() * TAU, p2 = R() * TAU, p3 = R() * TAU; for (let x = 0; x < SZ; x++) { const u = x / SZ, c = (v0 + m * (Math.sin(u * TAU + p1) + .5 * Math.sin(u * TAU * 2 + p2) + .22 * Math.sin(u * TAU * 5 + p3))) * SZ, W = w * SZ, k = d * (.62 + .38 * Math.sin(u * TAU * 3 + p2)); for (let y = Math.floor(c - W * 2.2); y <= c + W * 2.2; y++) { const q = (y - c) / W, g = -Math.exp(-q * q * 2.2) + .62 * Math.exp(-5 * (Math.abs(q) - 1.35) ** 2); H[((y % SZ) + SZ) % SZ * SZ + x] += g * k; } } }; for (let i = 0; i < 13; i++) add(R(), .011 + R() * .013, .3 + R() * .2, .012); for (let i = 0; i < 70; i++) add(R(), .003 + R() * .004, .1 + R() * .12, .016);
    return surface(SZ, (u, v) => { const h = H[(v * SZ | 0) * SZ + (u * SZ | 0)], n = noise(u * 40, v * 40, 40); return .55 + h * .62 + (fbm(u * 5, v * 5, 5, 5) - .47) * .5 + (n > .72 ? (n - .72) * .5 : 0) + (noise(u * 128, v * 128, 128) - .5) * .13; }, (h) => { const c = 62 + clamp(h, 0, 1.15) * 178; return [c, c * .965, c * .93]; }, 2.6); },
  asphalt: () => surface(SZ, (u, v) => { const k = Math.abs(fbm(u * 3 + 5, v * 3, 4, 0) - .5); return noise(u * 170, v * 170, 170) * .5 + fbm(u * 6, v * 6, 4, 6) * .45 - (k < .006 ? .35 : 0); }, (h) => { const c = 58 + h * 52; return [c, c, c + 3]; }, .8),
  path: () => surface(SZ, (u, v) => noise(u * 170, v * 170, 170) * .5 + fbm(u * 6, v * 6, 4, 6) * .5, (h) => mix([112, 34, 30], [186, 80, 66], h), .8),
  puddle: () => surface(256, (u, v) => fbm(u * 4, v * 4, 5, 4), (h) => { const c = clamp((h - .42) * 6) * 120 + 14; return [c, c, c]; }, .1),
  paver: () => surface(256, (u, v) => { const r = Math.floor(v * 8), x = (u * 4 + (r % 2) * .5) % 1, y = (v * 8) % 1; const e = Math.min(x, 1 - x) < .035 || Math.min(y, 1 - y) < .06; return (e ? 0 : .55) + noise(u * 64, v * 64, 64) * .25 + hash(Math.floor(u * 4 + (r % 2) * .5) % 4, r) * .18; }, (h) => mix([92, 88, 84], [196, 190, 180], clamp(h)), 1.2),
  wood: () => surface(SZ, (u, v) => { const p = Math.floor(u * 6), x = (u * 6) % 1; if (x < .04 || x > .96) return 0; return .4 + fbm(u * 6 * 5 + p * 7, v * 2 + p, 4) * .5 + noise(u * 90, v * 6 + p * 3) * .2; }, (h, u) => { const p = hash(Math.floor(u * 6), 3) * .3; return mix([58, 38, 22], [196, 146, 92], clamp(h - p * .5)); }, 1.6),
  concrete: () => surface(SZ, (u, v) => fbm(u * 5, v * 5, 5, 5) * .8 + (noise(u * 60, v * 60, 60) > .93 ? -.3 : 0) + (Math.min(u, 1 - u) < .008 ? -.4 : 0), (h) => mix([112, 112, 110], [206, 205, 200], clamp(h * 1.2)), .9),
  plastic: () => surface(128, (u, v) => .5 + (Math.sin(u * TAU * 8) > .75 ? .12 : 0), () => [255, 255, 255], .8),
  foam: () => surface(256, (u, v) => { const x = (u * 2) % 1, y = (v * 2) % 1, e = Math.min(x, 1 - x, y, 1 - y); return (e < .012 ? 0 : .5) + noise(u * 100, v * 100, 100) * .12; }, (h) => { const c = 175 + h * 110; return [c, c, c]; }, .9),
  snow: () => surface(256, (u, v) => fbm(u * 6, v * 6, 5, 6), (h) => { const c = 205 + h * 60; return [c, c, Math.min(255, c + 6)]; }, 1.2),
}[n])();
export const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
