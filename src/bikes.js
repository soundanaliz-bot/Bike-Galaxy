// İlk 10 bisikletin modeli (diğerleri bikes2.js içinde). Sayılar ürün fotoğraflarından ölçülen piksel koordinatlarıdır.
import * as THREE from 'three';
import { Kit, canvasTex, fitText, F, TAU, rad } from './bikekit.js';
import { bbmtn, bbyouth, kyouth, kkids, jump, nova, cv, rolly, raddy, lindaBike, cross } from './bikes2.js';

const txt = (t, col, font = F.sans, o) => (g, w, h) => fitText(g, t, 6, 6, w - 12 - (o?.skew ? h * o.skew : 0), h - 12, font, col, o);
const RAINBOW = ['#ffd800', '#b6f000', '#19e04a', '#00e5c8', '#00a8ff', '#3a4bff', '#a020ff', '#ff2bd6'];

// ————— KESKIN E-City —————
function kcity() {
  const k = new Kit({ r: .345, rpx: 286, rear: [324, 595], front: [1186, 598], head: [[1012, 195], [1050, 300]], bb: [682, 642], paint: 0x3b3b3d, matte: 1, rimMetal: .3, gear: 0x1d1d1f, rotorCol: 0x3a3b3e });
  k.wheel('rw', { tyreIn: 238, rimIn: 227, tw: .019, tread: 'city', spokes: 32, motor: 66, cassette: 48, cogs: 7, valve: 300, rotor: 58 });
  k.wheel('fw', { tyreIn: 238, rimIn: 227, tw: .019, tread: 'city', spokes: 32, hubR: .016, rotor: 62, valve: 240 });
  const tt = k.tube('frame', 'paint', [[575, 293, 13, 15], [720, 268, 17, 16], [860, 240, 20, 17], [905, 235, 25, 18], [1005, 224, 27, 18]], { e: 3.6 });
  k.tube('frame', 'paint', [[562, 246, 21, 15], [600, 380, 26, 17], [650, 565, 33, 21], [668, 630, 34, 24]], { e: 3.4 });
  const dt = k.tube('frame', 'paint', [[690, 640, 34, 26], [742, 585, 33, 26], [1000, 285, 33, 26], [1030, 246, 26, 24]], { e: 4.2 });
  k.pair('frame', 'black', [[752, 590, 1.6, 1.2, 26.6], [930, 383, 1.6, 1.2, 26.6], [968, 338, 1.6, 1.2, 26.6]]);
  k.pair('frame', 'plastic', [[778, 545, 10, 1.4, 26.2], [940, 357, 10, 1.4, 26.2]], { e: 4 });
  for (const q of [-1, 1]) { k.disc('frame', 'black', 955, 325, 14, q * 20, q * 27.5); k.disc('frame', 'steel', 955, 325, 7, q * 20, q * 28.5); }
  k.tube('frame', 'paint', [[1010, 186, 24, 22], [1032, 245, 27, 24], [1052, 300, 24, 23]]);
  k.pair('frame', 'paint', [[572, 308, 10, 6, 12], [545, 340, 16, 8, 20], [430, 455, 14, 8, 38], [328, 562, 12, 6, 52]], { e: 3 });
  k.pair('frame', 'paint', [[670, 642, 14, 8, 22], [540, 630, 13, 8, 36], [370, 602, 11, 7, 50], [324, 594, 12, 6, 54]], { e: 3 });
  k.pair('frame', 'paint', [[318, 555, 9, 3, 54], [335, 575, 14, 3, 54], [350, 602, 9, 3, 54]]);
  k.bar('frame', 'black', [562, 262, 0], [543, 186, 0], 11); k.bar('frame', 'black', [560, 254, 0], [556, 240, 0], 18, 17);
  k.saddle([[421, 131, 7, 38], [445, 140, 15, 62], [505, 151, 15, 58], [560, 153, 11, 30], [606, 153, 10, 18], [628, 155, 6, 12]], [522, 184]);
  k.tube('frame', 'red', [[480, 197, 7, 9], [487, 224, 8, 10]]); k.rod('frame', 'black', [[490, 210, 0], [495, 195, 0], [512, 188, 0]], 3);
  // entegre gidon boğazı
  k.tube('steer', 'paint', [[1012, 186, 23, 20], [1002, 150, 24, 20], [990, 112, 22, 20]], { e: 3 }); k.tube('steer', 'paint', [[976, 118, 14, 19], [1010, 112, 22, 20], [1045, 102, 22, 18]], { e: 3 });
  k.tube('steer', 'plastic', [[945, 118, 4, 14], [985, 106, 7, 18]], { e: 4 });
  k.handlebar({ c: [1040, 92], i: [1050, 74], e: [1003, 46], w: .3, gr: 13, lever: [44, 14] });
  k.box('steer', 'black', 1062, 118, 0, 34, 22, 22, 12); k.disc('steer', 'lamp', 1078, 116, 7, -8, 8);
  const legs = k.pair('steer', 'paint', [[1052, 306, 26, 17, 44], [1120, 455, 24, 15, 46], [1168, 560, 18, 11, 47], [1190, 604, 15, 9, 47]], { e: 2.8 });
  k.tube('steer', 'paint', [[1046, 292, 24, 24], [1060, 325, 22, 54]], { e: 3 }); k.disc('steer', 'black', 1188, 600, 17, 38, 56); k.disc('steer', 'black', 1188, 600, 17, -56, -38); k.disc('steer', 'steel', 1188, 600, 7, -60, 60, 6);
  k.fender('frame', 'fender', 'rw', 297, 4, 173, .026, { flare: 8 }); k.fender('steer', 'fender', 'fw', 295, 77, 191, .026, { flare: 8 });
  for (const q of [-1, 1]) { k.rod('frame', 'black', [[45, 497, q * 20], [180, 528, q * 40], [318, 566, q * 56]], 2.4); k.rod('steer', 'black', [[918, 468, q * 20], [1010, 492, q * 42], [1120, 527, q * 50]], 2.4); }
  k.tube('frame', 'plastic', [[330, 545, 5, 5, 42], [480, 551, 7, 6, 42], [600, 566, 13, 6, 42], [690, 562, 9, 6, 42]], { e: 3 }); k.tube('frame', 'plastic', [[600, 575, 8, 5, 42], [680, 560, 7, 5, 42], [740, 585, 6, 5, 42], [765, 640, 5, 5, 42]]);
  k.crankset({ r: 78, guard: 1, arms: 6, ro: .76, ri: .32, gap: .34, len: 150, ang: -76, teeth: 74 }); k.chain({ rc: 40, der: [308, 742], col: ['#2b2a29', '#161616'] }); k.derailleur([322, 672], [306, 738]);
  k.caliper('steer', 1118, 575); k.caliper('frame', 372, 560);
  k.tube('frame', 'plastic', [[498, 645, 10, 9, -34], [512, 730, 7, 7, -58], [527, 830, 7, 8, -74]]);
  k.rod('steer', 'rubber', [[1058, 78, 40], [1092, 92, 20], [1090, 165, 8], [1062, 255, 18], [1040, 300, 22]], 2.6); k.rod('steer', 'rubber', [[1060, 84, -40], [1082, 110, -20], [1078, 180, -6], [1050, 260, -18], [1038, 296, -20]], 2.6);
  k.decal(tt, [603, 287], [657, 279], 15, 512, 100, txt('KESKIN', '#c9ccd0'));
  k.extras = { beam: [.93, .55] }; return k.build();
}

// ————— BERLIN BIKE Kleine Abenteuer 20" —————
function emma() {
  const k = new Kit({ r: .262, rpx: 268, rear: [306, 690], front: [1194, 696], head: [[1045, 262], [1078, 380]], bb: [687, 702], paint: 0x33435a, metallic: .35, paint2: 0xdb3480, rim: 0xb9bcc4, rimMetal: .95, gear: 0x6a4a2c });
  const W = { tyreIn: 208, rimIn: 192, tw: .026, tread: 'mtb', spokes: 28, machined: 1, valve: 230 };
  k.wheel('rw', { ...W, cassette: 58, cogs: 6, reflectors: [[157, 142], [-46, 144]] }); k.wheel('fw', { ...W, reflectors: [[66, 144], [-90, 140]] });
  const tt = k.tube('frame', 'paint', [[640, 500, 21, 17], [800, 418, 21, 17], [940, 351, 24, 18], [1045, 303, 30, 19]], { e: 2.8 });
  k.tube('frame', 'paint', [[628, 445, 21, 17], [660, 560, 20, 17], [690, 690, 22, 20]]);
  const dt = k.tube('frame', 'paint', [[688, 700, 30, 24], [740, 640, 33, 25], [880, 470, 35, 25], [980, 362, 36, 24], [1055, 328, 34, 20]], { e: 2.8 });
  k.tube('frame', 'paint', [[1045, 260, 25, 22], [1062, 320, 23, 21], [1078, 381, 24, 22]]);
  const ss = k.pair('frame', 'paint', [[640, 500, 15, 9, 10], [540, 540, 14, 9, 34], [420, 590, 15, 8, 46], [345, 628, 17, 7, 54], [300, 682, 20, 6, 58]], { e: 2.8 });
  const cs = k.pair('frame', 'paint', [[687, 702, 14, 9, 24], [560, 700, 13, 9, 40], [400, 700, 13, 8, 54], [300, 692, 14, 6, 58]], { e: 2.8 });
  k.bar('frame', 'black', [628, 455, 0], [596, 312, 0], 14); k.bar('frame', 'black', [626, 450, 0], [622, 432, 0], 23, 23); k.bar('frame', 'black', [600, 440, 14], [658, 428, 14], 5);
  k.saddle([[448, 262, 14, 30], [485, 272, 30, 64], [540, 282, 34, 60], [605, 264, 23, 34], [670, 259, 21, 23], [706, 261, 11, 14]], [580, 318]);
  k.bar('steer', 'black', [1048, 262, 0], [1014, 128, 0], 14); k.tube('steer', 'black', [[1005, 122, 14, 16], [1040, 112, 18, 18], [1078, 108, 20, 20]]); k.bar('steer', 'black', [1046, 262, 0], [1040, 244, 0], 20, 17);
  k.handlebar({ c: [1078, 110], i: [1082, 78], e: [1062, 62], w: .26, gr: 20, gl: .11, flange: 27, r: 11, lever: [70, 0], mat: 'black' }); k.box('steer', 'plastic', 1100, 140, 60, 14, 34, 14);
  const fk = k.pair('steer', 'paint2', [[1082, 392, 18, 14, 34], [1106, 480, 20, 15, 46], [1135, 590, 19, 14, 50], [1165, 655, 17, 11, 50], [1202, 702, 15, 8, 50]]); k.tube('steer', 'paint2', [[1077, 384, 20, 22], [1086, 412, 20, 46]]); k.disc('steer', 'black', 1194, 696, 20, 44, 58); k.disc('steer', 'black', 1194, 696, 20, -58, -44); k.disc('steer', 'steel', 1194, 696, 8, -66, 66, 6);
  k.vbrake('steer', 1158, 520, 104, 'black', 112); k.vbrake('frame', 430, 560, 28, 'black', 108);
  k.crankset({ r: 80, guard: 1, arms: 5, ro: .78, ri: .3, gap: .36, len: 140, ang: 0, teeth: 66 }); k.chain({ rc: 48, der: [290, 868] }); k.derailleur([290, 772], [288, 862]);
  k.rod('frame', 'black', [[620, 720, -30], [600, 748, -44], [520, 754, -50], [450, 748, -54]], 6); k.tube('frame', 'rubber', [[424, 748, 9, 9, -54], [452, 748, 6, 6, -54]]);
  k.rod('steer', 'rubber', [[1100, 78, 90], [1180, 130, 50], [1206, 230, 20], [1160, 320, 10], [1084, 365, 18]], 3); k.rod('steer', 'rubber', [[1100, 84, -90], [1140, 130, -40], [1140, 220, 0], [1084, 295, 14]], 3); k.rod('steer', 'rubber', [[1110, 82, -80], [1158, 140, -30], [1166, 260, 0], [1140, 390, 0]], 3);
  k.rod('frame', 'alu', [[770, 655, 28], [890, 520, 30], [990, 420, 26]], 1.7); k.rod('frame', 'alu', [[730, 487, 18], [900, 393, 19]], 1.7); for (const [x, y] of [[730, 484], [900, 392], [988, 422]]) k.box('frame', 'black', x, y, 16, 14, 14, 10, 30);
  k.decal(dt, [818, 562], [965, 404], 36, 1024, 170, txt('BERLIN BIKE', '#dbe9f0'));
  const ac = k.M.paint2.color, tint = m => { m.material.color = ac; return m; };
  tint(k.decal(tt, [672, 482], [1015, 316], 42, 1024, 170, g => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(60, 96); g.lineTo(890, 40); g.lineTo(800, 112); g.lineTo(520, 92); g.fill(); }));
  const nm = ['Emma 2.0', 'Grizz 2.0'].map(t => tint(k.decal(tt, [672, 482], [1015, 316], 42, 1024, 170, g => fitText(g, t, 70, 100, 170, 48, F.script, '#fff', { stroke: '#fff', lw: 5 })))); nm[1].visible = false;
  k.decal(tt, [672, 482], [1015, 316], 42, 1024, 170, g => { g.fillStyle = '#e4eef2'; g.beginPath(); g.moveTo(800, 30); g.lineTo(1000, 24); g.lineTo(930, 78); g.fill(); fitText(g, 'KLEINE ABENTEUER', 560, 62, 220, 22, F.ital, '#1d2536'); });
  k.decal(cs, [440, 700], [560, 700], 20, 512, 80, g => { fitText(g, 'MTB', 60, 26, 120, 28, F.sans, '#eef5f8'); g.fillStyle = '#eef5f8'; g.fillRect(196, 24, 4, 32); fitText(g, 'KLEINE', 215, 26, 130, 12, F.sans, '#eef5f8'); fitText(g, 'ABENTEUER', 215, 42, 130, 12, F.sans, '#eef5f8'); });
  tint(k.decal(ss, [335, 632], [530, 560], 26, 512, 90, g => { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(10, 28); g.lineTo(330, 34); g.lineTo(260, 62); g.fill(); })); k.decal(ss, [335, 632], [530, 560], 26, 512, 90, g => { g.fillStyle = '#e4eef2'; g.beginPath(); g.moveTo(330, 30); g.lineTo(505, 40); g.lineTo(420, 66); g.fill(); });
  k.extras = { paint: c => { nm[0].visible = !c.tag; nm[1].visible = !!c.tag; } }; return k.build();
}

// ————— BERLIN BIKE Harmony 16" —————
function harmony() {
  const k = new Kit({ r: .208, rpx: 257, rear: [298, 861], front: [1210, 864], head: [[1025, 405], [1063, 545]], bb: [675, 833], paint: 0x8ccbe0, metallic: .05, tyre: 0xe2d3b4, rim: 0x8ccbe0, rimMetal: .1, saddle: 0xb5622f, grip: 0xb5622f, spoke: 0xc9ccd2 });
  const W = { tyreIn: 199, rimIn: 184, tw: .024, tread: 'city', spokes: 20, cross: .6, hubR: .016, hubMat: 'alu', spokeR: .0012 };
  k.wheel('rw', { ...W, valve: -90 }); k.wheel('fw', { ...W, valve: -78 });
  const tt = k.tube('frame', 'paint', [[648, 688, 22, 18], [725, 655, 21, 18], [790, 588, 22, 18], [860, 505, 25, 19], [950, 455, 25, 19], [1035, 438, 24, 19]], { n: 40 });
  const dt = k.tube('frame', 'paint', [[680, 832, 30, 24], [752, 772, 30, 24], [830, 690, 33, 25], [900, 590, 36, 25], [970, 520, 36, 24], [1052, 492, 34, 22]], { n: 40 });
  k.tube('frame', 'paint', [[588, 528, 21, 19], [625, 650, 21, 19], [675, 833, 23, 22]]); k.tube('frame', 'paint', [[1024, 403, 24, 23], [1044, 470, 22, 22], [1063, 542, 23, 23]]);
  k.pair('frame', 'paint', [[600, 580, 11, 9, 14], [500, 670, 11, 9, 46], [400, 745, 11, 8, 54], [296, 855, 11, 6, 60]]); k.pair('frame', 'paint', [[675, 835, 13, 9, 26], [480, 850, 12, 9, 50], [292, 866, 12, 6, 60]]);
  k.bar('frame', 'chrome', [580, 535, 0], [526, 375, 0], 13); k.bar('frame', 'alu', [588, 545, 0], [582, 524, 0], 24, 24); k.disc('frame', 'steel', 551, 547, 11, -16, 16, 14);
  k.saddle([[376, 304, 22, 42], [415, 308, 38, 82], [485, 325, 40, 80], [555, 317, 32, 48], [615, 304, 25, 28], [651, 306, 12, 15]], [500, 384], 'chrome', { rail: 'chrome' });
  for (const q of [-1, 1]) { const pts = []; for (let i = 0; i <= 48; i++) pts.push([430 + Math.cos(i / 48 * TAU * 4) * 19, 355 + i / 48 * 38, q * 42 + Math.sin(i / 48 * TAU * 4) * 19]); k.rod('frame', 'chrome', pts, 3.6, { n: 110, m: 6 }); }
  k.bar('steer', 'chrome', [1028, 410, 0], [984, 250, 0], 13); k.disc('steer', 'chrome', 1002, 256, 15, -22, 22); k.tube('steer', 'chrome', [[972, 252, 14, 16], [1006, 256, 15, 20]]); k.bar('steer', 'steel', [1024, 402, 0], [1016, 374, 0], 25, 18);
  k.handlebar({ c: [1003, 255], mid: [[995, 210, .3], [975, 118, .42]], i: [938, 82], e: [872, 78], w: .24, gl: .09, gr: 19, flange: 28, r: 10, mat: 'chrome', levMat: 'chrome', lever: [62, 22] });
  k.disc('steer', 'chrome', 957, 70, 8, 60, 92); k.ball('steer', 'chrome', 957, 58, 96, 25, 1, .8, 1); k.disc('steer', 'chrome', 957, 66, 25, 92, 100, 20);
  k.pair('steer', 'paint', [[1068, 556, 18, 14, 40], [1100, 640, 19, 14, 50], [1140, 740, 17, 13, 54], [1190, 858, 13, 8, 54]]); k.tube('steer', 'paint', [[1062, 548, 22, 22], [1072, 582, 20, 52]]); k.disc('steer', 'paint', 1210, 864, 24, 48, 58); k.disc('steer', 'paint', 1210, 864, 24, -58, -48); k.disc('steer', 'steel', 1210, 864, 9, -70, 70, 6); k.bar('steer', 'chrome', [1062, 552, 0], [1058, 540, 0], 25, 25);
  k.fender('frame', 'paint', 'rw', 285, 22, 160, .032, { flare: 10 }); k.fender('steer', 'paint', 'fw', 283, 85, 191, .032, { flare: 10 });
  for (const q of [-1, 1]) { k.rod('frame', 'chrome', [[76, 700, q * 30], [180, 780, q * 48], [288, 862, q * 66]], 2.6); k.rod('steer', 'chrome', [[918, 846, q * 30], [1060, 872, q * 48], [1206, 868, q * 64]], 2.6); k.rod('steer', 'chrome', [[918, 850, q * 30], [1100, 890, q * 48], [1206, 870, q * 64]], 2.6); }
  // bagaj
  for (const q of [-1, 1]) { k.rod('frame', 'paint', [[72, 526, q * 20], [90, 526, q * 48], [250, 532, q * 52], [392, 536, q * 50], [440, 556, q * 44], [540, 618, q * 26]], 8.5); k.rod('frame', 'paint', [[206, 540, q * 52], [212, 700, q * 62], [235, 790, q * 64], [290, 862, q * 66]], 8.5); }
  k.rod('frame', 'paint', [[236, 545, -30], [240, 680, -40], [270, 780, -50], [300, 830, -60]], 7); for (const x of [72, 180, 300, 385]) k.rod('frame', 'paint', [[x, 528, -48], [x, 530, 0], [x, 528, 48]], 6.5); for (const z of [-18, 18]) k.rod('frame', 'paint', [[76, 527, z], [230, 531, z], [390, 535, z]], 5.5);
  k.box('frame', 'black', 122, 565, 0, 24, 44, 64); k.box('frame', 'red', 108, 565, 0, 6, 40, 58);
  // konfeti zincir muhafazası
  const conf = canvasTex(1024, 512, (g, w, h) => { g.fillStyle = '#ece8f3'; g.fillRect(0, 0, w, h); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 120; i++) { g.save(); g.translate(R() * w, R() * h); g.rotate(R() * 6.3); const q = 6 + R() * 15; g.fillStyle = R() < .5 ? '#a84f1c' : '#4fa9c4'; g.beginPath(); g.moveTo(0, -q); g.lineTo(q * .9, q * .7); g.lineTo(-q * .9, q * .7); g.fill(); g.restore(); } }, { repeat: true });
  conf.repeat.set(2.6, 5.2); const cm = new THREE.MeshPhysicalMaterial({ map: conf, roughness: .35, clearcoat: .6 });
  const out = [[285, 808], [450, 770], [650, 728], [715, 730], [765, 772], [783, 832], [768, 892], [700, 938], [500, 936], [290, 926], [248, 900], [237, 858], [250, 822]];
  k.plate('frame', cm, out, 52, 62, { smooth: 1, bevel: 3, holes: [k.circlePts(675, 832, 45)] });
  k.disc('frame', 'chrome', 287, 866, 12, 60, 72, 6);
  k.crankset({ r: 44, guard: 1, arms: 5, ro: .85, ri: .5, gap: .5, len: 140, ang: -3, teeth: 38, z: .046, armMat: 'black', pedalMat: 'cream', mat: 'steel' });
  // sepet
  const wk = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7a4420'; g.fillRect(0, 0, w, h); for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { const o = (y % 2) * 16; const gr = g.createLinearGradient(0, y * 16, 0, y * 16 + 16); gr.addColorStop(0, '#d18a50'); gr.addColorStop(.5, '#b86d35'); gr.addColorStop(1, '#6e3c1a'); g.fillStyle = gr; g.beginPath(); g.roundRect(x * 32 + o - 14, y * 16 + 1, 29, 14, 7); g.fill(); } }, { repeat: true }); wk.repeat.set(9, 3.4);
  const wm = new THREE.MeshStandardMaterial({ map: wk, roughness: .75, side: THREE.DoubleSide, bumpMap: wk, bumpScale: 2 });
  { const c0 = [[1030, 212], [1254, 242]], c1 = [[1048, 428], [1200, 456]], n = 48, m = 8, pos = [], uv = [], idx = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const t = j / m, a = i / n * TAU, L = (p, q) => p + (q - p) * t; const cx = L((c0[0][0] + c0[1][0]) / 2, (c1[0][0] + c1[1][0]) / 2), cy = L(227, 442), hx = L(112, 76), hz = L(138, 100), sl = L(.134, .184), cc = Math.cos(a), ss = Math.sin(a), X = Math.sign(cc) * Math.abs(cc) ** .55 * hx, Zz = Math.sign(ss) * Math.abs(ss) ** .55 * hz; const v = k.v(cx + X, cy + X * sl, Zz); pos.push(v.x, v.y, v.z); uv.push(i / n, 1 - t); if (i < n && j < m) { const q = j * (n + 1) + i; idx.push(q, q + 1, q + n + 1, q + n + 1, q + 1, q + n + 2); } }
    const b = pos.length / 3, v = k.v(1124, 442, 0); pos.push(v.x, v.y, v.z); uv.push(.5, .5); for (let i = 0; i < n; i++) idx.push(b, m * (n + 1) + i, m * (n + 1) + i + 1); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); k.add('steer', wm, g);
    const rim = []; for (let i = 0; i <= 40; i++) { const a = i / 40 * TAU, cc = Math.cos(a), ss = Math.sin(a), X = Math.sign(cc) * Math.abs(cc) ** .55 * 113; rim.push([1142 + X, 225 + X * .134, Math.sign(ss) * Math.abs(ss) ** .55 * 139]); } k.rod('steer', wm, rim, 7, { n: 90 }); }
  k.vbrake('steer', 1172, 715, 112, 'alu', 150); k.vbrake('frame', 375, 730, 42, 'alu', 130);
  k.rod('steer', 'cream', [[1000, 112, 70], [1030, 150, 40], [1040, 270, 20], [1080, 430, 10], [1120, 520, 5]], 4); k.rod('frame', 'cream', [[1000, 470, 22], [900, 540, 26], [750, 650, 24], [600, 668, 20], [500, 625, 10]], 3.2);
  k.rod('steer', wm, [[985, 232, 24], [1015, 250, 26], [1034, 262, 26]], 6); k.rod('steer', wm, [[985, 232, -24], [1015, 250, -26], [1034, 262, -26]], 6);
  k.decal(tt, [845, 516], [975, 456], 30, 512, 110, txt('Harmony', '#9a7d4c', F.serif)); k.decal(dt, [808, 708], [950, 556], 56, 1024, 220, txt('Berlin Bike', '#8d7345', F.script, { stroke: '#8d7345', lw: 1.5 }));
  k.extras = { basket: k.v(1140, 230, 0) }; return k.build();
}

// ————— BERLIN BIKE katlanır e-bike 20" —————
function fold() {
  const k = new Kit({ r: .258, rpx: 224, rear: [309, 893], front: [1245, 895], head: [[1075, 490], [1125, 600]], bb: [667, 875], paint: 0xd6efe8, metallic: .05, rimMetal: .3, spoke: 0x202226, gear: 0x4a4a4c });
  const W = { tyreIn: 181, rimIn: 166, tw: .023, tread: 'city', spokes: 32, stripe: 204, rw: .014, hubR: .018 };
  k.wheel('rw', { ...W, cassette: 52, cogs: 7, rotor: 60, valve: 75, reflectors: [[-115, 140, 'clear']] }); k.wheel('fw', { ...W, rotor: 68, valve: 200, reflectors: [[-72, 130, 'clear', .09]] });
  const front = [[742, 742], [800, 752], [845, 742], [880, 706], [990, 552], [1035, 518], [1075, 508], [1106, 505], [1127, 582], [1085, 592], [1058, 600], [1020, 640], [822, 878], [790, 918], [752, 870], [740, 800]];
  k.plate('frame', 'paint', front, -30, 30, { bevel: 13, bs: 6 });
  k.tube('frame', 'paint', [[1080, 492, 26, 27], [1100, 540, 25, 28], [1122, 592, 25, 27]]);
  k.plate('frame', 'paint', [[420, 602], [584, 603], [584, 572], [622, 570], [634, 620], [646, 672], [700, 712], [746, 744], [746, 812], [752, 862], [700, 885], [600, 880], [574, 770], [560, 712], [522, 662], [455, 634], [420, 630]], -24, 24, { bevel: 10, bs: 6, holes: [[[512, 613], [588, 612], [597, 652], [560, 640]]] });
  for (const q of [0, 1]) { const z0 = q ? 26 : -48; k.plate('frame', 'paint', [[282, 880], [300, 872], [330, 878], [440, 852], [570, 828], [592, 850], [592, 912], [420, 922], [330, 932], [300, 912]], z0, z0 + 22, { bevel: 5, holes: [[[360, 905], [450, 880], [522, 868], [524, 886], [450, 898]]] }); }
  k.bar('frame', 'plastic', [598, 575, 0], [545, 405, 0], 15); k.bar('frame', 'black', [600, 584, 0], [596, 562, 0], 24, 24); k.bar('frame', 'black', [568, 576, 14], [622, 558, 14], 5);
  k.saddle([[403, 370, 8, 40], [440, 382, 20, 70], [500, 378, 18, 62], [555, 363, 12, 32], [605, 352, 9, 20], [638, 354, 6, 13]], [530, 408]);
  for (const q of [-1, 1]) { k.tube('frame', 'black', [[748, 783, 12, 5, q * 31], [800, 783, 12, 6, q * 33], [852, 784, 12, 5, q * 31]], { e: 4 }); k.disc('frame', 'steel', 800, 783, 7, q * 30, q * 40, 6); for (const [x, y] of [[627, 768], [613, 862], [784, 902]]) k.disc('frame', 'black', x, y, 8, q * 22, q * 31, 12); }
  k.box('frame', 'red', 431, 619, 0, 26, 24, 54); k.box('frame', 'black', 690, 706, 0, 40, 18, 24);
  // orta motor
  k.plate('frame', 'plastic', [[590, 840], [640, 800], [720, 810], [768, 862], [792, 915], [772, 955], [735, 972], [660, 962], [600, 930]], -40, 38, { bevel: 8 }); for (let i = 0; i < 7; i++) k.box('frame', 'black', 742 + i * 6, 900 + i * 9, 0, 5, 60, 84, -58);
  // direksiyon kulesi
  k.tube('steer', 'plastic', [[1072, 488, 21, 20], [1058, 400, 17, 17], [1046, 290, 15, 15], [1032, 128, 13, 13], [1038, 84, 13, 14]]); k.tube('steer', 'black', [[1086, 500, 24, 25], [1070, 465, 27, 26], [1062, 440, 22, 22]], { e: 3 }); k.box('steer', 'black', 1044, 466, 16, 28, 20, 24); k.bar('steer', 'black', [1047, 296, 0], [1045, 272, 0], 21, 21); k.box('steer', 'black', 1032, 284, 10, 26, 10, 14);
  k.handlebar({ c: [1045, 92], i: [1048, 74], e: [1026, 56], w: .29, gr: 15, gl: .12, lever: [70, -4] }); k.box('steer', 'black', 1068, 90, 34, 34, 34, 30); k.box('steer', 'clear', 1052, 78, 0, 18, 26, 34, 40);
  k.suspFork({ top: [1128, 612], split: [1160, 705], axle: [1245, 900], rs: 13, rl: 18 }); k.disc('steer', 'black', 1245, 898, 28, 40, 62, 24);
  k.box('steer', 'black', 1166, 555, 0, 44, 32, 40, 4); k.disc('steer', 'lamp', 1184, 552, 12, -14, 14); k.rod('steer', 'black', [[1164, 570, 0], [1164, 640, 0], [1148, 660, 0]], 5);
  k.fender('frame', 'plastic', 'rw', 236, 18, 168, .03, { flare: 34 }); k.fender('steer', 'plastic', 'fw', 246, 73, 184, .03, { flare: 16 });
  for (const q of [-1, 1]) { k.rod('frame', 'black', [[108, 640, q * 38], [240, 638, q * 46], [385, 640, q * 46], [420, 668, q * 40], [540, 800, q * 34]], 6.5); k.rod('frame', 'black', [[148, 640, q * 46], [150, 690, q * 50], [185, 750, q * 52], [303, 888, q * 54]], 6.5); k.rod('frame', 'black', [[178, 640, q * 46], [170, 685, q * 50], [240, 770, q * 52], [300, 850, q * 54]], 5); k.rod('steer', 'black', [[1035, 815, q * 24], [1100, 812, q * 42], [1165, 806, q * 46]], 3.4); }
  for (const x of [110, 220, 330]) k.rod('frame', 'black', [[x, 639, -40], [x, 637, 0], [x, 639, 40]], 6); k.box('frame', 'black', 122, 663, 0, 24, 34, 50); k.box('frame', 'red', 108, 663, 0, 5, 30, 46);
  k.crankset({ r: 95, guard: 1, arms: 5, ro: .8, ri: .3, gap: .5, len: 165, ang: -90, teeth: 80, z: .05 }); k.chain({ rc: 44, der: [302, 1012], col: ['#c9cbce', '#8d9095'], z: .05, zr: .032 }); k.derailleur([290, 952], [300, 1006]);
  k.caliper('steer', 1180, 862); k.caliper('frame', 362, 845);
  const br = canvasTex(32, 32, g => { g.fillStyle = '#16171a'; g.fillRect(0, 0, 32, 32); g.strokeStyle = '#6d7178'; g.lineWidth = 4; g.beginPath(); g.moveTo(0, 0); g.lineTo(32, 32); g.moveTo(32, 0); g.lineTo(0, 32); g.stroke(); }, { repeat: true }); br.repeat.set(46, 2);
  k.rod('steer', new THREE.MeshStandardMaterial({ map: br, roughness: .7 }), [[1075, 115, 24], [1115, 160, 20], [1150, 280, 14], [1150, 410, 14], [1105, 475, 26], [1050, 520, 34]], 6.5, { n: 60 }); k.rod('steer', 'rubber', [[1080, 100, -30], [1140, 200, -10], [1162, 400, 0], [1168, 540, 0]], 3); k.rod('steer', 'rubber', [[1050, 545, 32], [1080, 640, 40], [1130, 690, 46], [1190, 830, 50]], 3);
  k.sticker('frame', 953, 678, 49.5, 152, 26, 30.6, 1024, 180, txt('BERLIN BIKE', '#17191c'));
  k.extras = { beam: [.95, .75] }; return k.build();
}

// ————— BERLIN BIKE Bella 2 28" —————
function bella() {
  const k = new Kit({ r: .352, rpx: 282, rear: [308, 614], front: [1185, 625], head: [[995, 160], [1042, 315]], bb: [662, 675], paint: 0xf3f0f4, metallic: 0, tyre: 0x5a2c27, rim: 0xc6c9d0, rimMetal: .95, saddle: 0x54241f, grip: 0x4b2420, spoke: 0xb9bcc4, gear: 0x40312a });
  const W = { tyreIn: 244, rimIn: 231, tw: .021, tread: 'city', spokes: 36, machined: 1, hubMat: 'alu', text: [['Mitas', 226, 44]], textCol: '#f2eee9' };
  k.wheel('rw', { ...W, cassette: 46, cogs: 7, reflectors: [[215, 152], [47, 215]], valve: 200 }); k.wheel('fw', { ...W, reflectors: [[133, 152], [-38, 145]], valve: 145 });
  const dt = k.tube('frame', 'paint', [[668, 680, 28, 22], [735, 650, 28, 22], [800, 580, 28, 22], [848, 470, 30, 23], [895, 335, 33, 23], [945, 230, 34, 22], [1006, 172, 26, 20]], { n: 48 });
  k.tube('frame', 'paint', [[632, 548, 15, 14], [710, 543, 15, 14], [780, 516, 15, 14], [838, 480, 14, 14]], { n: 24 }); k.tube('frame', 'paint', [[905, 372, 14, 13], [950, 322, 15, 13], [1035, 288, 16, 14]]);
  k.tube('frame', 'paint', [[583, 343, 17, 16], [612, 460, 17, 16], [660, 672, 18, 18]]); k.tube('frame', 'paint', [[996, 162, 20, 20], [1018, 235, 18, 18], [1042, 312, 19, 19]]);
  const ss = k.pair('frame', 'paint', [[588, 382, 11, 8, 12], [460, 475, 11, 8, 36], [330, 592, 11, 6, 48]]); k.pair('frame', 'paint', [[662, 672, 12, 8, 22], [480, 640, 11, 8, 42], [310, 612, 11, 6, 48]]);
  k.bar('frame', 'chrome', [582, 345, 0], [545, 200, 0], 10); k.bar('frame', 'chrome', [584, 350, 0], [579, 334, 0], 20, 20);
  k.saddle([[446, 150, 14, 42], [478, 150, 26, 76], [535, 158, 25, 66], [590, 155, 19, 34], [625, 154, 16, 23], [641, 157, 9, 14]], [530, 192], 'chrome', { rail: 'chrome' });
  k.bar('steer', 'chrome', [996, 160, 0], [986, 122, 0], 11); k.tube('steer', 'chrome', [[986, 126, 12, 12], [998, 104, 11, 12], [1018, 88, 13, 16]]);
  k.handlebar({ c: [1018, 88], mid: [[1030, 50, .32]], i: [955, 48], e: [888, 57], w: .3, gr: 14, gl: .13, r: 8, mat: 'chrome', lever: [52, 4] }); k.box('steer', 'black', 985, 52, 130, 44, 26, 30);
  k.pair('steer', 'paint', [[1046, 322, 14, 12, 34], [1080, 420, 14, 12, 40], [1130, 545, 12, 10, 42], [1160, 598, 10, 8, 42], [1187, 624, 9, 6, 42]]); k.tube('steer', 'paint', [[1042, 315, 17, 18], [1050, 342, 16, 44]]); k.bar('steer', 'chrome', [1043, 318, 0], [1040, 306, 0], 22, 21); k.disc('steer', 'chrome', 1185, 625, 12, -56, 56, 14);
  k.fender('frame', 'paint', 'rw', 294, 6, 157, .028, { flare: 10 }); k.fender('steer', 'paint', 'fw', 293, 82, 171, .028, { flare: 10 });
  for (const q of [-1, 1]) { k.rod('frame', 'chrome', [[66, 438, q * 22], [180, 520, q * 44], [300, 606, q * 52]], 2.2); k.rod('steer', 'chrome', [[902, 512, q * 22], [1040, 566, q * 42], [1180, 622, q * 48]], 2.2);
    k.rod('frame', 'paint', [[150, 290, q * 18], [160, 290, q * 40], [310, 290, q * 42], [465, 287, q * 42]], 5); k.rod('frame', 'paint', [[242, 300, q * 42], [275, 430, q * 50], [298, 545, q * 52], [304, 600, q * 52]], 5); k.rod('frame', 'paint', [[392, 298, q * 42], [355, 430, q * 50], [335, 545, q * 52], [318, 600, q * 52]], 5); k.rod('frame', 'paint', [[300, 300, q * 42], [180, 390, q * 48], [160, 425, q * 50], [250, 450, q * 50], [350, 462, q * 50]], 4); k.rod('frame', 'paint', [[460, 290, q * 38], [540, 360, q * 24]], 4); }
  for (const x of [150, 260, 370, 465]) k.rod('frame', 'paint', [[x, 289, -40], [x, 288, 0], [x, 289, 40]], 4.5); for (const z of [-14, 14]) k.rod('frame', 'paint', [[155, 289, z], [465, 287, z]], 4);
  k.box('frame', 'black', 185, 314, 0, 20, 28, 40); k.box('frame', 'red', 170, 314, 0, 12, 26, 36);
  k.plate('frame', 'paint', [[332, 582], [380, 574], [450, 571], [540, 573], [630, 586], [700, 602], [738, 640], [744, 690], [722, 738], [664, 757], [608, 738], [580, 698], [576, 642], [556, 622], [450, 610], [334, 604]], 46, 54, { bevel: 3, holes: [k.circlePts(662, 675, 42)] });
  k.crankset({ r: 40, guard: 1, arms: 6, ro: .88, ri: .5, gap: .5, len: 140, ang: -6, teeth: 36, z: .05, mat: 'plastic' }); k.chain({ rc: 34, der: [310, 760], z: .043 }); k.derailleur([298, 662], [308, 752]);
  k.vbrake('steer', 1098, 412, 112, 'alu', 95); k.vbrake('frame', 460, 442, 45, 'alu', 90); k.rod('frame', 'alu', [[640, 700, -20], [600, 712, -36], [520, 704, -46], [440, 690, -52]], 5); k.tube('frame', 'rubber', [[420, 688, 9, 9, -52], [440, 690, 6, 6, -52]]);
  k.tube('steer', 'chrome', [[1072, 268, 4, 5], [1088, 260, 17, 20], [1120, 258, 25, 27], [1137, 260, 26, 28]]); k.disc('steer', 'lamp', 1137, 260, 23, -1, 1); { const v = k.v(1139, 260, 0), g = new THREE.CylinderGeometry(24 * k.s, 24 * k.s, .003, 24); g.rotateZ(Math.PI / 2); g.translate(v.x, v.y, 0); k.add('steer', 'lamp', g); } k.rod('steer', 'chrome', [[1105, 285, 0], [1085, 320, 0], [1060, 338, 0]], 4);
  k.rod('steer', 'rubber', [[1030, 45, 110], [1110, 80, 50], [1115, 150, 20], [1035, 222, 14]], 2.4); k.rod('steer', 'rubber', [[1030, 45, -110], [1125, 80, -50], [1130, 170, 0], [975, 256, 22]], 2.4); k.rod('steer', 'rubber', [[1030, 50, -100], [1140, 110, -20], [1120, 230, 0], [1085, 330, 0]], 2.4);
  k.decal(dt, [878, 392], [936, 264], 44, 1024, 220, txt('Berlin Bike', '#e8a93a', F.script, { stroke: '#e8a93a', lw: 2 }));
  const leaf = (col) => (g, w, h) => { g.strokeStyle = g.fillStyle = col; g.lineWidth = 3; for (let i = -2; i <= 2; i++) { g.save(); g.translate(8, h / 2); g.rotate(i * .42); g.beginPath(); g.moveTo(8, 0); g.quadraticCurveTo(w * .4, -h * .16, w * .8, 0); g.quadraticCurveTo(w * .4, h * .1, 8, 0); i % 2 ? g.stroke() : g.fill(); g.restore(); } };
  k.decal(dt, [950, 240], [980, 205], 40, 200, 150, leaf('#efb24a')); k.decal(dt, [856, 466], [880, 412], 40, 200, 150, leaf('#a9abb2'));
  k.sticker('frame', 565, 596, -6, 130, 26, 54.5, 640, 128, g => { fitText(g, 'Bella', 270, 34, 200, 66, F.script, '#8f9199', { stroke: '#8f9199', lw: 2 }); fitText(g, '2', 500, 20, 80, 86, F.serif, '#8f9199'); g.strokeStyle = '#eab04c'; g.lineWidth = 6; g.beginPath(); for (let i = 0; i < 5; i++) { g.moveTo(30 + i * 44, 64); g.quadraticCurveTo(50 + i * 44, 10, 66 + i * 44, 60); g.quadraticCurveTo(50 + i * 44, 110, 30 + i * 44, 64); } g.stroke(); });
  k.decal(ss, [420, 505], [500, 446], 17, 400, 90, g => { g.strokeStyle = '#efb24a'; g.lineWidth = 5; g.beginPath(); for (let i = 0; i < 8; i++) { g.moveTo(20 + i * 44, 45); g.bezierCurveTo(40 + i * 44, 5, 60 + i * 44, 85, 64 + i * 44, 45); } g.stroke(); });
  k.extras = { beam: [.9, .62] }; return k.build();
}

// ————— BERLIN BIKE MTB 1 Kid 20" —————
function mtbkid() {
  const k = new Kit({ r: .262, rpx: 264, rear: [288, 612], front: [1206, 604], head: [[985, 150], [1028, 268]], bb: [655, 602], paint: 0xff5cab, metallic: 0, rim: 0x9a9ca6, rimMetal: .95, spoke: 0x9b9da6, gear: 0x4c3722 });
  const W = { tyreIn: 206, rimIn: 190, tw: .027, tread: 'mtb', spokes: 28, machined: 1 };
  k.wheel('rw', { ...W, cassette: 56, cogs: 7, reflectors: [[178, 146], [-28, 146]], valve: 212 }); k.wheel('fw', { ...W, reflectors: [[17, 146], [220, 146]], valve: 253 });
  const tt = k.tube('frame', 'paint', [[598, 396, 21, 16], [740, 324, 22, 16], [880, 248, 24, 17], [998, 190, 26, 18]], { e: 2.6 });
  k.tube('frame', 'paint', [[592, 350, 16, 15], [612, 430, 18, 16], [655, 600, 20, 18]]);
  const dt = k.tube('frame', 'paint', [[668, 598, 28, 22], [735, 510, 31, 24], [850, 365, 35, 25], [935, 262, 37, 25], [1012, 222, 32, 20]], { e: 2.8 });
  k.tube('frame', 'paint', [[985, 148, 24, 22], [1005, 208, 23, 21], [1028, 270, 23, 22]]);
  const ss = k.pair('frame', 'paint', [[596, 408, 14, 9, 10], [500, 460, 14, 9, 36], [400, 510, 14, 8, 48], [310, 550, 16, 7, 56], [272, 598, 16, 6, 58]], { e: 2.6 }); const cs = k.pair('frame', 'paint', [[655, 604, 14, 9, 26], [480, 609, 13, 8, 50], [285, 610, 14, 6, 58]], { e: 2.6 });
  k.bar('frame', 'black', [592, 360, 0], [562, 258, 0], 14); k.bar('frame', 'black', [594, 366, 0], [590, 348, 0], 20, 20); k.disc('frame', 'steel', 566, 357, 7, -14, 20, 12);
  k.tube('frame', 'red', [[530, 292, 5, 14], [546, 320, 6, 14]]); k.rod('frame', 'black', [[545, 300, 0], [575, 292, 0]], 5);
  k.saddle([[420, 238, 9, 38], [452, 228, 26, 70], [515, 232, 28, 64], [575, 214, 22, 36], [630, 202, 17, 22], [661, 210, 9, 14]], [545, 268]);
  k.bar('steer', 'black', [992, 160, 0], [980, 118, 0], 18); k.tube('steer', 'black', [[952, 100, 9, 16], [985, 98, 13, 17], [1030, 82, 15, 18]], { e: 3 }); k.bar('steer', 'black', [990, 154, 0], [986, 140, 0], 23, 20);
  k.handlebar({ c: [1034, 80], i: [1058, 74], e: [1020, 48], w: .27, gr: 15, gl: .11, r: 9, lever: [62, 16] }); k.box('steer', 'black', 1082, 90, 120, 40, 34, 40, 20); k.box('steer', 'black', 1082, 90, -120, 40, 34, 40, 20);
  k.suspFork({ top: [1042, 288], split: [1088, 400], axle: [1206, 606], rs: 12, rl: 17 });
  const fd = (g, pts) => k.tube(g, 'plastic', pts, { n: 24 }); fd('frame', [[272, 308, 2, 8], [350, 330, 4, 32], [430, 375, 4, 34], [500, 425, 4, 30], [545, 545, 3, 20]]); fd('steer', [[1250, 325, 2, 10], [1170, 322, 4, 32], [1080, 352, 4, 32], [1000, 410, 4, 32], [940, 478, 2, 14]]);
  k.vbrake('steer', 1150, 420, 108, 'black', 100); k.vbrake('frame', 405, 480, 38, 'black', 100);
  k.crankset({ r: 92, guard: 1, arms: 4, ro: .72, ri: .34, gap: .5, len: 158, ang: -2, teeth: 74, triple: 1 }); k.chain({ rc: 40, der: [240, 768] }); k.derailleur([275, 690], [236, 748]);
  k.rod('frame', 'rubber', [[600, 660, -30], [560, 668, -42], [470, 684, -50], [390, 688, -54]], 7); k.disc('frame', 'steel', 612, 470, 10, 10, 26, 12); k.box('frame', 'black', 618, 495, 18, 30, 50, 20, 15);
  k.rod('steer', 'rubber', [[1100, 95, 100], [1140, 150, 50], [1100, 235, 20], [1040, 266, 22]], 2.6); k.rod('steer', 'rubber', [[1095, 100, -100], [1090, 140, -40], [1030, 195, 18]], 2.6); k.rod('steer', 'alu', [[1100, 100, -90], [1112, 200, -10], [1130, 325, 0]], 2.4);
  k.rod('frame', 'rubber', [[945, 312, 24], [990, 290, 26], [1035, 268, 24]], 2.4); k.rod('frame', 'rubber', [[690, 390, 16], [620, 435, 20], [540, 430, 14], [490, 412, 6]], 2.4); for (const [x, y] of [[692, 384], [857, 290], [942, 315]]) k.box('frame', 'paint', x, y, 14, 12, 14, 9, 28);
  k.decal(dt, [728, 522], [928, 290], 46, 1024, 170, txt('BERLIN BIKE', '#1a1a1e', F.ital)); k.decal(tt, [645, 384], [725, 346], 15, 512, 80, txt('MTB 1 KID', '#8b6379', F.ital)); k.decal(tt, [896, 230], [944, 214], 17, 200, 90, g => { g.fillStyle = '#4a4a50'; g.beginPath(); g.moveTo(60, 20); g.lineTo(195, 20); g.lineTo(140, 70); g.lineTo(5, 70); g.fill(); });
  k.sticker('frame', 425, 611, 0, 130, 22, 64, 640, 100, g => { fitText(g, 'BERLIN BIKE', 10, 24, 450, 54, F.ital, '#1f1c20'); g.fillStyle = '#55525a'; g.beginPath(); g.moveTo(530, 24); g.lineTo(630, 24); g.lineTo(580, 78); g.lineTo(480, 78); g.fill(); });
  k.sticker('frame', 385, 530, 27, 72, 16, 60, 400, 80, txt('MTB 1 KID', '#2c2529', F.ital));
  return k.build();
}

// ————— BERLIN BIKE e-SUV 27.5" —————
function suv() {
  const k = new Kit({ r: .365, rpx: 281, rear: [288, 672], front: [1196, 690], head: [[955, 198], [1012, 332]], bb: [627, 725], paint: 0xbfdccd, metallic: .05, rimMetal: .3, gear: 0xb7bac0, spoke: 0x1a1b1e });
  const W = { tyreIn: 225, rimIn: 209, tw: .029, tread: 'mtb', spokes: 32, stripe: 238, rw: .016, hubR: .02, hz: .034, textCol: '#aeb4ba' };
  k.wheel('rw', { ...W, cassette: 44, cogs: 8, rotor: 62, reflectors: [[168, 160, 'orange', .1]], text: [['SMART SAM', 218, 52], ['SCHWALBE', 6, 48]] }); k.wheel('fw', { ...W, rotor: 70, reflectors: [[-2, 172, 'orange', .11]], text: [['SCHWALBE', 205, 52], ['SMART SAM', 24, 48]] });
  const dt = k.tube('frame', 'paint', [[700, 690, 48, 34], [762, 598, 40, 33], [860, 424, 36, 32], [945, 280, 39, 32], [975, 238, 34, 28]], { e: 2.7, n: 40 });
  k.plate('frame', 'paint', [[594, 580], [612, 592], [680, 596], [735, 592], [768, 562], [800, 590], [748, 700], [722, 738], [690, 734], [664, 684], [628, 656], [596, 644]], -34, 34, { bevel: 14, bs: 6 });
  k.tube('frame', 'paint', [[536, 376, 14, 17], [556, 450, 18, 18], [584, 555, 23, 24], [604, 636, 30, 30]], { e: 2.4 }); k.tube('frame', 'paint', [[956, 197, 24, 24], [984, 262, 27, 25], [1012, 332, 25, 25]]);
  k.pair('frame', 'paint', [[546, 430, 13, 9, 14], [470, 478, 14, 9, 36], [350, 575, 12, 8, 48], [262, 658, 12, 6, 52]], { e: 2.8 }); k.pair('frame', 'paint', [[620, 715, 13, 10, 34], [540, 710, 12, 9, 44], [400, 690, 11, 8, 50], [262, 660, 12, 6, 52]], { e: 2.8 });
  k.pair('frame', 'black', [[380, 692, 7, 2, 58], [480, 699, 8, 2, 54], [545, 706, 5, 2, 52]]);
  k.bar('frame', 'chrome', [530, 370, 0], [494, 246, 0], 10); k.M.chrome2 = k.M.black; k.bar('frame', 'black', [530, 370, 0], [494, 246, 0], 10.6); k.bar('frame', 'black', [533, 384, 0], [526, 352, 0], 18, 16); k.bar('frame', 'black', [512, 382, 12], [550, 376, 12], 5); k.rod('frame', 'black', [[494, 236, 0], [520, 234, 14], [546, 226, 18]], 3.5);
  k.saddle([[380, 212, 14, 42], [418, 212, 21, 74], [485, 203, 16, 62], [530, 187, 12, 32], [565, 178, 10, 18], [586, 180, 7, 13]], [482, 238]);
  // ayarlı boğaz
  k.tube('steer', 'black', [[952, 200, 19, 19], [938, 165, 18, 17], [936, 140, 17, 17]]); k.disc('steer', 'plastic', 940, 136, 19, -18, 18); k.tube('steer', 'black', [[940, 136, 15, 15], [970, 108, 15, 16], [988, 88, 17, 19]], { e: 3 }); k.disc('steer', 'steel', 943, 136, 7, -20, 20, 6);
  k.handlebar({ c: [988, 88], mid: [[985, 72, .34]], i: [942, 52], e: [866, 48], w: .33, gr: 15, gl: .14, r: 9, lever: [48, 24] }); k.ball('steer', 'black', 957, 28, 126, 20, 1, .7, 1); k.box('steer', 'black', 975, 66, 100, 44, 30, 26); k.box('steer', 'plastic', 970, 66, 0, 26, 8, 70, 35);
  k.box('steer', 'black', 1022, 98, 0, 36, 28, 40, 5); k.disc('steer', 'lamp', 1036, 98, 12, -17, 17); k.rod('steer', 'black', [[1005, 95, 0], [990, 90, 0]], 6);
  const legs = k.suspFork({ top: [1022, 350], split: [1082, 468], axle: [1190, 692], rs: 12, rl: 20, z: .052 / k.s });
  k.fender('frame', 'plastic', 'rw', 297, 4, 157, .034, { flare: 10 }); k.fender('steer', 'plastic', 'fw', 302, 82, 183, .034, { flare: 8 });
  for (const q of [-1, 1]) { k.rod('frame', 'black', [[106, 357, q * 40], [230, 358, q * 48], [355, 361, q * 46], [385, 375, q * 44], [418, 404, q * 40]], 6.5); k.rod('frame', 'black', [[130, 362, q * 46], [160, 435, q * 52], [215, 540, q * 58], [268, 645, q * 60]], 7); k.rod('frame', 'black', [[140, 383, q * 47], [250, 384, q * 48], [340, 384, q * 46], [355, 366, q * 46]], 5); k.rod('steer', 'black', [[975, 603, q * 30], [1050, 608, q * 46], [1108, 612, q * 52]], 3); }
  for (const x of [108, 200, 300]) k.rod('frame', 'black', [[x, 357, -42], [x, 356, 0], [x, 357, 42]], 6); k.rod('frame', 'black', [[150, 358, 0], [360, 361, 0]], 6);
  k.tube('frame', 'plastic', [[240, 353, 13, 2, 50], [240, 450, 12, 2, 58], [240, 535, 12, 3, 62]], { e: 4 }); k.tube('frame', 'plastic', [[238, 353, 3, 13], [246, 353, 3, 13]]); k.box('frame', 'plastic', 240, 354, 0, 28, 5, 100); k.disc('frame', 'steel', 241, 533, 13, 62, 69, 20); k.tube('frame', 'plastic', [[272, 380, 12, 2, -50], [282, 540, 12, 3, -60]], { e: 4 });
  k.tube('frame', 'plastic', [[302, 634, 11, 6, 52], [420, 640, 11, 6, 52], [540, 652, 14, 7, 52], [650, 668, 22, 8, 52], [692, 712, 14, 7, 52], [688, 750, 6, 6, 52]], { e: 3 });
  k.crankset({ r: 56, guard: 1, arms: 4, ro: .74, ri: .36, gap: .5, len: 150, ang: -24, teeth: 57, z: .048, mat: 'steel', gearMat: 'alu' }); k.chain({ rc: 34, der: [306, 824], col: ['#c9cbce', '#8d9095'], z: .046, zr: .036 }); k.derailleur([292, 738], [308, 812], 'black', 'alu');
  k.caliper('steer', 1118, 672); k.caliper('frame', 345, 640); k.tube('frame', 'plastic', [[330, 720, 9, 8, -58], [350, 790, 7, 7, -72], [374, 868, 8, 9, -86]]);
  for (const [x, y] of [[588, 493], [604, 542], [943, 260], [958, 306]]) k.disc('frame', 'alu', x, y, 6, 14, 34, 12);
  k.rod('steer', 'rubber', [[1000, 60, 60], [1045, 76, 30], [1030, 105, 10], [990, 95, 6]], 2.6); k.rod('frame', 'rubber', [[960, 330, 22], [985, 385, 30], [1045, 412, 44]], 2.8); k.rod('steer', 'rubber', [[1080, 480, 60], [1090, 560, 66], [1130, 630, 62], [1130, 668, 40]], 2.6);
  k.decal(dt, [782, 578], [886, 380], 38, 1024, 190, txt('BERLIN BIKE', '#15171a', F.sans)); k.decal(legs, [1102, 516], [1118, 568], 15, 400, 90, txt('XCM32', '#e9ebee')); k.decal(legs, [1126, 582], [1150, 640], 14, 400, 70, txt('SR SUNTOUR', '#e9ebee', F.ital));
  k.extras = { beam: [1.0, .95] }; return k.build();
}

// ————— KESKIN LED Serien —————
function led() {
  const k = new Kit({ r: .178, rpx: 253, rear: [270, 682], front: [1219, 690], head: [[1058, 215], [1107, 385]], bb: [665, 652], paint: 0x0b0b0d, metallic: .2, rim: 0x0f0f11, rimMetal: .4 });
  const W = { tyreIn: 172, rimIn: 160, tw: .025, tread: 'mtb', spokes: 20, cross: .5, hubR: .012, spokeR: .001 };
  k.wheel('rw', { ...W, reflectors: [[98, 102, 'orange', .1]] }); k.wheel('fw', { ...W, reflectors: [[72, 108, 'orange', .095]], valve: -90 });
  const tt = k.tube('frame', 'paint', [[556, 438, 24, 19], [800, 356, 25, 20], [1052, 272, 28, 22]], { n: 20 }), st = k.tube('frame', 'paint', [[534, 372, 19, 18], [580, 500, 19, 18], [662, 645, 21, 20]]);
  const dt = k.tube('frame', 'paint', [[690, 628, 26, 21], [870, 485, 26, 21], [1072, 332, 27, 22]], { n: 20 });
  k.tube('frame', 'paint', [[1058, 218, 25, 24], [1080, 295, 23, 23], [1106, 384, 24, 24]]);
  const ss = k.pair('frame', 'paint', [[552, 448, 13, 10, 12], [440, 530, 13, 10, 48], [300, 636, 13, 7, 60], [268, 676, 12, 6, 62]]); k.pair('frame', 'paint', [[665, 652, 13, 10, 26], [480, 655, 12, 9, 54], [272, 680, 12, 6, 62]]);
  k.bar('frame', 'black', [540, 388, 0], [508, 268, 0], 13); k.bar('frame', 'black', [544, 392, 0], [538, 366, 0], 24, 23); k.bar('frame', 'black', [530, 350, 0], [524, 330, 0], 20, 20); k.disc('frame', 'black', 500, 386, 11, -12, 12, 12); k.rod('frame', 'black', [[525, 340, 0], [490, 352, 0], [455, 352, 0]], 9); k.tube('frame', 'black', [[433, 312, 9, 26], [448, 360, 9, 26]], { e: 4 }); k.tube('frame', 'red', [[428, 314, 5, 23], [442, 358, 5, 23]], { e: 4 });
  k.saddle([[340, 232, 14, 46], [385, 226, 38, 90], [455, 235, 42, 86], [530, 222, 32, 50], [600, 214, 27, 34], [648, 224, 13, 19]], [482, 290]);
  k.bar('steer', 'black', [1062, 228, 0], [1034, 128, 0], 15); k.bar('steer', 'black', [1060, 222, 0], [1056, 206, 0], 28, 24); k.tube('steer', 'black', [[1012, 146, 18, 19], [1050, 134, 20, 22], [1085, 136, 24, 24]], { e: 3 });
  k.handlebar({ c: [1082, 140], mid: [[1078, 112, .3]], i: [1064, 84], e: [1024, 77], w: .2, gr: 24, gl: .085, flange: 34, r: 12, lever: [66, -6] }); k.disc('steer', 'black', 1057, 60, 8, 56, 80); k.ball('steer', 'black', 1057, 42, 80, 26, 1, .75, 1); k.disc('steer', 'black', 1057, 50, 27, 76, 84, 20);
  k.box('steer', 'clear', 1147, 108, 0, 10, 46, 80); k.rod('steer', 'black', [[1142, 110, 0], [1115, 138, 0], [1085, 140, 0]], 6);
  const fk = k.pair('steer', 'paint', [[1110, 398, 19, 16, 38], [1135, 470, 20, 16, 52], [1160, 570, 19, 15, 57], [1196, 668, 16, 11, 57], [1218, 692, 14, 8, 57]]); k.tube('steer', 'paint', [[1106, 388, 22, 24], [1116, 425, 21, 54]]); k.disc('steer', 'black', 1218, 692, 28, 52, 62, 20); k.disc('steer', 'black', 1218, 692, 28, -62, -52, 20); k.disc('steer', 'steel', 1218, 692, 10, -74, 74, 6); k.bar('steer', 'black', [1106, 388, 0], [1100, 364, 0], 28, 28);
  k.vbrake('steer', 1212, 590, 100, 'black', 180);
  const out = []; for (let i = 0; i <= 16; i++) { const a = rad(97 + i / 16 * 166); out.push([270 + Math.cos(a) * 60, 682 - Math.sin(a) * 60]); } for (let i = 0; i <= 20; i++) { const a = rad(-96 + i / 20 * 192); out.push([664 + Math.cos(a) * 102, 648 - Math.sin(a) * 102]); }
  k.M.guard = new THREE.MeshPhysicalMaterial({ color: 0x3d2b20, transparent: true, opacity: .55, roughness: .12, clearcoat: 1, side: THREE.DoubleSide }); k.plate('frame', 'guard', out, 52, 64, { bevel: 3, holes: [k.circlePts(665, 652, 58)] });
  k.crankset({ r: 56, guard: 1, arms: 5, ro: .55, ri: .5, gap: 1, len: 160, ang: -4, teeth: 50, z: .036, pedal: .075 }); k.chain({ rc: 40, z: .036, col: ['#3a3836', '#1f1e1d'] });
  // LED şeritleri
  k.leds = []; const strip = (t, A, B) => { k.decal(t, A, B, 19, 1024, 96, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, 0); RAINBOW.forEach((c, i) => gr.addColorStop(i / (RAINBOW.length - 1), c)); g.fillStyle = '#0a0a0c'; g.beginPath(); g.roundRect(0, 4, w, h - 8, 44); g.fill(); g.fillStyle = gr; g.beginPath(); g.roundRect(8, 14, w - 16, h - 28, 34); g.fill(); for (let i = 0; i < 16; i++) { const x = 40 + i * (w - 80) / 15, q = g.createRadialGradient(x, h / 2, 0, x, h / 2, 26); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(.35, 'rgba(255,255,255,.95)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(x - 26, 0, 52, h); } }, { emissive: 0xffffff, ei: 1.1, tag: 'led', up: t === tt ? -7 : 0 }); };
  strip(tt, [634, 414], [975, 299]); strip(dt, [772, 565], [996, 378]);
  // ışıklı destek tekerleri
  k.train = []; for (const q of [-1, 1]) {
    const z = 62; k.tube('frame', 'black', [[270, 665, 16, 3, q * 70], [262, 760, 20, 3, q * 72], [250, 860, 18, 3, q * 92]], { e: 4 }); const G = new THREE.Group(), v = k.v(236, 892, q * 112); G.position.copy(v); k.groups.frame.add(G); const R = 95 * k.s;
    const tw = new THREE.Mesh(new THREE.TorusGeometry(R * .86, R * .14, 14, 48), new THREE.MeshPhysicalMaterial({ color: 0x8a8488, transparent: true, opacity: .55, roughness: .15 })); tw.scale.z = 1.5; G.add(tw); const hub = new THREE.Mesh(new THREE.CylinderGeometry(R * .32, R * .32, R * .34, 20), k.M.plastic); hub.rotation.x = Math.PI / 2; G.add(hub); const sp = new THREE.MeshStandardMaterial({ color: 0x19191b, roughness: .5 });
    for (let i = 0; i < 8; i++) { const b = new THREE.Mesh(new THREE.BoxGeometry(R * .56, R * .12, R * .2), sp); b.position.set(Math.cos(i / 8 * TAU) * R * .5, Math.sin(i / 8 * TAU) * R * .5, 0); b.rotation.z = i / 8 * TAU + .3; G.add(b); } const rr = new THREE.Mesh(new THREE.TorusGeometry(R * .74, R * .05, 8, 40), sp); G.add(rr); const bolt = new THREE.Mesh(new THREE.CylinderGeometry(R * .1, R * .1, R * .5, 6), k.M.steel); bolt.rotation.x = Math.PI / 2; G.add(bolt);
    for (let i = 0; i < 12; i++) { const c = new THREE.Color(['#ff8a00', '#ffd800', '#19e04a', '#00c8ff', '#2f7bff', '#c12bff', '#ff2bd6', '#2f7bff', '#00e5c8', '#b6f000', '#ffd800', '#e02bff'][i]); const m = new THREE.Mesh(new THREE.SphereGeometry(R * .075, 10, 8), new THREE.MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: 3 })); m.position.set(Math.cos(i / 12 * TAU) * R * .8, Math.sin(i / 12 * TAU) * R * .8, q * R * .17); G.add(m); k.leds.push(m.material); } k.train.push(G);
  }
  k.rod('steer', 'rubber', [[1100, 88, -40], [1125, 150, 0], [1155, 270, 0], [1168, 340, 0]], 3.4); k.bar('steer', 'alu', [1166, 332, 0], [1171, 358, 0], 6); k.rod('steer', 'steel', [[1170, 355, 0], [1180, 405, 0]], 2);
  k.decal(tt, [842, 341], [966, 300], 22, 512, 96, txt('KESKIN', '#f4f6f8'), { up: 14 }); k.sticker('frame', 392, 562, 37, 112, 17, 65, 512, 70, txt('LED SERIEN', '#eef1f4')); k.decal(fk, [1152, 552], [1192, 668], 24, 512, 96, txt('KESKIN', '#eef1f4'));
  k.extras = { train: k.train, leds: k.leds, trainR: 95 * k.s }; const o = k.build(); o.root.updateMatrixWorld(true); for (const t of k.train) t.position.y += 95 * k.s - .001 - t.getWorldPosition(new THREE.Vector3()).y; return o; // destek tekerleri yere tam değer
}

// ————— KESKIN BIKE MTB 27.5" —————
function copper() {
  const k = new Kit({ r: .36, rpx: 282, rear: [300, 616], front: [1199, 625], head: [[1013, 170], [1042, 265]], bb: [658, 655], paint: 0xb5733a, metallic: .55, paint2: 0x121214, rimMetal: .4, spoke: 0x222326, gear: 0x6e4a26 });
  const W = { tyreIn: 226, rimIn: 212, tw: .029, tread: 'mtb', spokes: 32, rw: .014, hubR: .017 };
  k.wheel('rw', { ...W, cassette: 58, cogs: 7, pie: 72, rotor: 62, reflectors: [[99, 168, 'orange', .11]], valve: -90 }); k.wheel('fw', { ...W, rotor: 62, reflectors: [[95, 176, 'orange', .11]], valve: -92 });
  k.tube('frame', 'paint', [[588, 398, 12, 12], [720, 332, 12, 13], [860, 262, 13, 15], [945, 220, 17, 17], [1018, 196, 24, 18]], { n: 40, e: 2.6 });
  k.tube('frame', 'paint', [[578, 368, 15, 14], [604, 450, 16, 15], [624, 515, 17, 16]]); k.tube('frame', 'paint2', [[624, 515, 17, 16], [640, 580, 18, 17], [658, 655, 20, 20]]);
  const dt = k.tube('frame', 'paint', [[780, 500, 29, 25], [845, 410, 30, 26], [915, 320, 34, 27], [965, 262, 36, 25], [1030, 232, 28, 20]], { n: 40, e: 2.8 }); k.tube('frame', 'paint2', [[672, 640, 27, 23], [710, 594, 27, 24], [781, 499, 29.2, 25.2]], { e: 2.8 });
  k.tube('frame', 'paint', [[1012, 168, 22, 21], [1026, 215, 25, 21], [1042, 264, 24, 22]]);
  k.pair('frame', 'paint', [[588, 405, 9, 7, 10], [500, 455, 9, 7, 32], [425, 498, 9, 7, 42]]); k.pair('frame', 'paint2', [[425, 498, 9.2, 7.2, 42], [360, 540, 9, 7, 48], [296, 604, 11, 6, 52]]); const cs = k.pair('frame', 'paint2', [[655, 652, 14, 10, 24], [500, 640, 12, 9, 46], [296, 618, 12, 6, 52]], { e: 2.8 });
  k.bar('frame', 'black', [580, 378, 0], [534, 232, 0], 13); k.bar('frame', 'black', [580, 380, 0], [575, 362, 0], 19, 19); k.disc('frame', 'black', 553, 370, 7, -16, 20, 12); k.tube('frame', 'black', [[545, 240, 15, 14], [515, 212, 12, 14], [490, 206, 7, 14]]); k.rod('frame', 'black', [[536, 246, 0], [512, 250, 0]], 6); k.tube('frame', 'red', [[500, 240, 7, 12], [500, 274, 6, 12]], { e: 3 });
  k.saddle([[395, 149, 10, 38], [428, 160, 20, 70], [495, 170, 19, 62], [555, 158, 13, 30], [600, 153, 11, 19], [626, 161, 6, 13]], [492, 200], 'black', { rail: 'black' });
  k.bar('steer', 'black', [1012, 178, 0], [994, 120, 0], 18, 19); k.tube('steer', 'black', [[962, 122, 14, 16], [995, 116, 19, 19], [1050, 96, 18, 20]], { e: 3 });
  k.handlebar({ c: [1050, 96], i: [1064, 62], e: [1056, 34], w: .36, gr: 15, gl: .13, r: 9, flange: 18, lever: [72, 8] }); k.box('steer', 'black', 1088, 72, 150, 36, 28, 40, 12); k.box('steer', 'black', 1088, 72, -150, 36, 28, 40, 12);
  const legs = k.suspFork({ top: [1052, 278], split: [1100, 395], axle: [1204, 632], rs: 14, rl: 22, z: .054 / k.s }); k.disc('steer', 'black', 1204, 632, 29, 46, 68, 22);
  k.crankset({ r: 80, guard: 1, arms: 4, ro: .68, ri: .32, gap: .7, len: 155, ang: -8, teeth: 66, triple: 1, pedalMat: 'black' }); k.chain({ rc: 48, der: [322, 792], col: ['#8b8984', '#55524d'] }); k.derailleur([288, 700], [320, 780]);
  k.caliper('steer', 1120, 612); k.caliper('frame', 322, 530); k.rod('frame', 'black', [[590, 660, -26], [540, 670, -40], [470, 674, -48], [398, 675, -52]], 5);
  k.box('frame', 'alu', 632, 566, 20, 40, 26, 8, 8); k.box('frame', 'black', 622, 535, 16, 22, 50, 18, 12);
  k.rod('steer', 'rubber', [[1092, 82, 120], [1150, 150, 60], [1135, 225, 20], [1080, 248, 16], [975, 246, 27]], 3); k.rod('steer', 'rubber', [[1092, 90, -120], [1135, 160, -50], [1120, 225, -10], [1070, 330, 40], [1090, 520, 50], [1095, 580, 40]], 3); k.rod('steer', 'rubber', [[1090, 86, -110], [1105, 120, -40], [1070, 180, 0], [1036, 200, 20]], 3); k.rod('frame', 'rubber', [[465, 462, 44], [380, 492, 50], [318, 518, 40]], 3); k.rod('frame', 'rubber', [[655, 388, 10], [625, 418, 18], [560, 434, 20]], 3);
  for (const [x, y] of [[770, 469], [738, 513], [554, 428]]) k.disc('frame', 'alu', x, y, 6, 6, 26, 10);
  k.decal(dt, [803, 452], [896, 334], 54, 1024, 230, (g, w, h) => { fitText(g, 'KESKIN', 10, 26, 980, 116, F.sans, '#17120d'); fitText(g, 'BIKE', 590, 158, 400, 60, F.sans, '#17120d'); });
  k.decal(legs, [1134, 472], [1172, 578], 26, 768, 160, (g, w, h) => { fitText(g, 'KESKIN', 8, 14, 560, 80, F.sans, '#9b9ea4'); fitText(g, 'BIKE', 330, 106, 240, 42, F.sans, '#9b9ea4'); g.fillStyle = '#8b8f97'; g.fillRect(600, 10, 10, 140); });
  k.sticker('frame', 452, 638, -1.5, 118, 17, 58, 700, 90, g => { fitText(g, 'SHIMANO', 6, 18, 400, 56, F.sans, '#b5643a'); g.fillStyle = '#b5643a'; g.fillRect(426, 12, 5, 66); fitText(g, 'TOURNEY', 446, 18, 230, 22, F.sans, '#b5643a'); fitText(g, 'EQUIPPED', 446, 52, 200, 20, F.sans, '#b5643a'); });
  return k.build();
}

// ————— BERLIN BIKE Scoly 24" —————
function scoly() {
  const k = new Kit({ r: .308, rpx: 282, rear: [299, 677], front: [1197, 676], head: [[1010, 240], [1052, 372]], bb: [692, 733], paint: 0xb3ccf6, metallic: .05, rimMetal: .45, spoke: 0x55585f, gear: 0x4a3a2a });
  const W = { tyreIn: 224, rimIn: 205, tw: .024, tread: 'city', spokes: 36, rw: .015 };
  k.wheel('rw', { ...W, cassette: 52, cogs: 7, pie: 66, reflectors: [[185, 178, 'clear', .11], [8, 170, 'clear', .11]], valve: 282 }); k.wheel('fw', { ...W, reflectors: [[197, 172, 'clear', .11], [12, 178, 'clear', .11]], valve: 309, hubR: .024 });
  const tt = k.tube('frame', 'paint', [[640, 536, 18, 16], [720, 534, 18, 16], [800, 496, 19, 16], [880, 415, 19, 16], [1018, 258, 19, 17]], { n: 44 });
  const dt = k.tube('frame', 'paint', [[700, 725, 26, 21], [740, 672, 26, 21], [1040, 330, 27, 21]], { n: 24 });
  k.tube('frame', 'paint', [[606, 405, 16, 16], [640, 520, 17, 16], [690, 725, 18, 18]]); k.tube('frame', 'paint', [[1009, 238, 20, 20], [1030, 305, 19, 19], [1052, 372, 18, 19]]);
  k.pair('frame', 'paint', [[622, 455, 13, 9, 12], [500, 540, 14, 9, 38], [318, 672, 12, 6, 54]]); k.pair('frame', 'paint', [[690, 730, 13, 9, 24], [500, 712, 12, 9, 48], [302, 680, 12, 6, 54]]); k.pair('frame', 'paint', [[299, 676, 16, 3, 54], [335, 684, 18, 3, 54]]);
  k.bar('frame', 'black', [607, 408, 0], [568, 268, 0], 13); k.bar('frame', 'black', [608, 412, 0], [604, 394, 0], 22, 22); k.bar('frame', 'black', [570, 410, 12], [628, 396, 12], 5);
  const sd = k.saddle([[441, 228, 16, 42], [478, 231, 27, 72], [550, 236, 27, 62], [610, 219, 21, 34], [660, 207, 19, 22], [698, 208, 11, 14]], [555, 272]);
  k.bar('steer', 'black', [1012, 242, 0], [972, 138, 0], 13); k.bar('steer', 'black', [1010, 240, 0], [1003, 218, 0], 21, 17); k.tube('steer', 'black', [[966, 140, 10, 14], [1000, 126, 13, 15], [1032, 108, 14, 17]], { e: 3 }); k.tube('steer', 'black', [[985, 180, 5, 8], [1015, 135, 6, 9]]);
  k.handlebar({ c: [1032, 108], i: [1024, 90], e: [980, 90], mid: [[1040, 90, .34]], w: .29, gr: 16, gl: .115, r: 9, lever: [78, -4] }); k.ball('steer', 'black', 1030, 48, 110, 16, 1, .75, 1); k.box('steer', 'black', 1044, 82, 120, 40, 34, 34); k.box('steer', 'clear', 1052, 122, 0, 6, 32, 40);
  k.pair('steer', 'paint', [[1058, 386, 16, 13, 38], [1090, 470, 17, 13, 48], [1130, 570, 15, 12, 50], [1165, 640, 12, 9, 50], [1200, 678, 11, 7, 50]]); k.tube('steer', 'paint', [[1052, 376, 18, 19], [1062, 402, 17, 50]]); k.bar('steer', 'black', [1053, 376, 0], [1050, 364, 0], 20, 20); k.disc('steer', 'black', 1200, 678, 30, -32, 32, 22); k.disc('steer', 'steel', 1197, 676, 8, -66, 66, 6);
  k.fender('frame', 'black', 'rw', 302, 2, 160, .031, { flare: 8 }); k.fender('steer', 'black', 'fw', 299, 84, 192, .031, { flare: 8 });
  for (const q of [-1, 1]) { k.rod('frame', 'black', [[50, 498, q * 28], [170, 590, q * 48], [292, 670, q * 58]], 2.4); k.rod('steer', 'black', [[902, 656, q * 28], [1050, 664, q * 46], [1190, 674, q * 58]], 2.4);
    k.rod('frame', 'black', [[102, 350, q * 40], [250, 350, q * 48], [480, 356, q * 46]], 7); k.rod('frame', 'black', [[430, 362, q * 44], [470, 382, q * 38], [570, 466, q * 24]], 6.5); k.rod('frame', 'black', [[165, 360, q * 48], [205, 485, q * 56], [245, 585, q * 60], [285, 606, q * 60], [325, 575, q * 60], [350, 470, q * 56], [374, 364, q * 48]], 6.5, { n: 40 }); k.tube('frame', 'black', [[284, 585, 15, 3, q * 60], [294, 660, 12, 3, q * 58]]); }
  for (const x of [104, 220, 340, 480]) k.rod('frame', 'black', [[x, 351, -42], [x, 350, 0], [x, 351, 42]], 6); for (const z of [-15, 15]) k.rod('frame', 'black', [[106, 350, z], [478, 355, z]], 5); k.box('frame', 'black', 138, 392, 0, 18, 44, 44); k.box('frame', 'red', 118, 396, 0, 24, 48, 50);
  k.vbrake('steer', 1130, 490, 112, 'black', 108); k.vbrake('frame', 445, 540, 42, 'black', 108);
  k.box('steer', 'black', 1112, 328, 0, 36, 34, 36, 4); k.disc('steer', 'lamp', 1128, 326, 14, -15, 15); k.rod('steer', 'black', [[1102, 345, 0], [1085, 378, 0], [1062, 388, 0]], 4);
  k.crankset({ r: 85, guard: 1, arms: 5, ro: .74, ri: .38, gap: .4, len: 160, ang: 5, teeth: 72, triple: 1 }); k.chain({ rc: 42, der: [232, 816], col: ['#7d766c', '#46413b'] }); k.derailleur([262, 748], [226, 796]);
  k.rod('frame', 'steel', [[272, 700, 62], [270, 800, 74], [280, 845, 76], [320, 842, 76], [322, 760, 74], [312, 720, 62]], 4); k.tube('frame', 'black', [[612, 760, 9, 9, -30], [632, 830, 7, 7, -52], [650, 898, 10, 10, -70]]);
  k.rod('steer', 'rubber', [[1070, 80, 110], [1150, 130, 60], [1140, 250, 20], [985, 368, 23]], 2.8); k.rod('steer', 'rubber', [[1070, 86, -110], [1090, 130, -50], [1060, 230, 0], [965, 310, 17]], 2.8); k.rod('steer', 'rubber', [[1075, 78, -110], [1190, 140, -40], [1195, 260, 0], [1130, 370, 0]], 2.8); k.rod('frame', 'rubber', [[705, 548, 16], [640, 568, 20], [575, 520, 16], [535, 470, 8]], 2.8);
  k.decal(dt, [775, 632], [886, 505], 44, 1024, 220, g => { fitText(g, 'BERLIN', 10, 30, 850, 130, F.sans, '#17191e'); fitText(g, 'BIKE', 700, 176, 160, 34, F.sans, '#17191e'); });
  k.decal(dt, [890, 500], [990, 387], 40, 640, 160, g => { g.fillStyle = '#17191e'; for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) if ((i + j) % 2) { g.save(); g.transform(1, 0, -.35, 1, 40, 0); g.fillRect(i * 66 + 10, 22 + j * 58, 66, 58); g.restore(); } });
  k.decal(tt, [872, 422], [950, 336], 27, 512, 120, txt('SCOLY', '#17191e', F.mid));
  k.decal(k.saddleT, [624, 215], [665, 206], 12, 256, 60, txt('BERLIN', '#d8dbe0'));
  { const tx = canvasTex(1024, 1024, g => { g.translate(512, 512); for (const off of [0, Math.PI]) { g.save(); g.rotate(off + .5); g.font = '900 34px Archivo'; g.fillStyle = '#d6d9de'; let a = 0; for (const ch of 'BERLIN BIKE') { g.save(); g.rotate(a); g.fillText(ch, -8, -389); g.restore(); a += .064; } for (let i = 0; i < 16; i++) { g.save(); g.rotate(a + .05 + i * .02); g.fillRect(0, -414, 3, 26); g.restore(); } g.restore(); } }); const s = k.s; for (const n of ['rw', 'fw']) for (const q of [1, -1]) { const g = new THREE.RingGeometry(207 * s, 223 * s, 96), P = g.attributes.position, U = g.attributes.uv; for (let i = 0; i < P.count; i++) U.setXY(i, .5 + P.getX(i) * q / (282 * s) / 2, .5 + P.getY(i) / (282 * s) / 2); if (q < 0) g.scale(1, 1, 1); const m = new THREE.Mesh(g, k.M.rimTx ||= new THREE.MeshStandardMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })); m.position.z = q * .0162; k.groups[n].add(m); } }
  k.extras = { beam: [.92, .62] }; return k.build();
}

const C = (n, hex, x = {}) => ({ n, hex, ...x });
// Oyundaki kimlik kartları
export const BIKES = [
  { id: 'copper', name: 'KESKIN MTB', brand: 'KESKIN BIKE', photo: '11', make: copper, worlds: ['dag'], kind: 'Dağ bisikleti', rider: 'adult', scale: 1, stats: [6, 6, 7, 5], fx: 'fire', fxName: 'Ateş izi', trick: 'superman', free: true, colors: [C('Bakır', 0xb5733a), C('Çelik mavi', 0x2f5f9e), C('Orman', 0x3c6b3a), C('Kırmızı', 0xb01722), C('Titanyum', 0x8b8f96)] },
  { id: 'mtbkid', name: 'MTB 1 Kid', brand: 'BERLIN BIKE', photo: '8', make: mtbkid, worlds: ['dag', 'park'], kind: 'Çocuk dağ bisikleti', rider: 'kid', scale: 1.22, stats: [5, 7, 8, 5], fx: 'stars', fxName: 'Yıldız patlaması', trick: 'nohander', gems: 250, need: ['dag', 3], colors: [C('Pembe', 0xff5cab), C('Turkuaz', 0x19b9c4), C('Limon', 0xc9e52b), C('Turuncu', 0xff7a1f), C('Beyaz', 0xf2f2f4)] },
  { id: 'suv', name: 'e-SUV', brand: 'BERLIN BIKE', photo: '9', make: suv, worlds: ['dag', 'sehir'], kind: 'Elektrikli SUV', rider: 'adult', scale: 1, e: true, stats: [8, 8, 6, 9], fx: 'aurora', fxName: 'Kutup ışığı', trick: 'nofooter', gems: 900, need: ['dag', 6], colors: [C('Nane', 0xbfdccd), C('Gece mavisi', 0x1f3352), C('Kum', 0xcbb491), C('Grafit', 0x3a3d42), C('Kiremit', 0xb1452c)] },
  { id: 'scoly', name: 'Scoly', brand: 'BERLIN BIKE', photo: '12', make: scoly, worlds: ['sehir'], kind: 'Şehir bisikleti', rider: 'teen', scale: 1.08, stats: [5, 6, 6, 5], fx: 'checker', fxName: 'Damalı bayrak', trick: 'spin', free: true, colors: [C('Bebek mavisi', 0xb3ccf6), C('Lavanta', 0xb9a4e8), C('Mercan', 0xff7f6b), C('Fıstık', 0xb5dd8a), C('Siyah', 0x202226)] },
  { id: 'bella', name: 'Bella 2', brand: 'BERLIN BIKE', photo: '6', make: bella, worlds: ['sehir'], kind: 'Şehir bisikleti', rider: 'adult', scale: 1, stats: [6, 5, 6, 5], fx: 'gold', fxName: 'Altın yapraklar', trick: 'cancan', gems: 200, need: ['sehir', 2], colors: [C('İnci beyazı', 0xf3f0f4), C('Şarap', 0x7a1830), C('Adaçayı', 0x9fb59a), C('Krem', 0xeadcbc), C('Lacivert', 0x22335c)] },
  { id: 'fold', name: 'Katlanır e-Bike', brand: 'BERLIN BIKE', photo: '5', make: fold, worlds: ['sehir'], kind: 'Katlanır elektrikli', rider: 'adult', scale: 1, e: true, stats: [7, 9, 7, 8], fx: 'pulse', fxName: 'Enerji halkaları', trick: 'tailwhip', gems: 500, need: ['sehir', 4], colors: [C('Buz nanesi', 0xd6efe8), C('Elektrik sarısı', 0xf3d21b), C('Antrasit', 0x3b3e43), C('Gökyüzü', 0x5ba6e0), C('Kırmızı', 0xc81d28)] },
  { id: 'kcity', name: 'KESKIN e-City', brand: 'KESKIN', photo: '2', make: kcity, worlds: ['sehir'], kind: 'Elektrikli şehir', rider: 'adult', scale: 1, e: true, stats: [9, 8, 7, 9], fx: 'lightning', fxName: 'Şimşek', trick: 'barspin', gems: 800, need: ['sehir', 7], colors: [C('Mat antrasit', 0x3b3b3d), C('Mat kum', 0xa99b85), C('Mat petrol', 0x1f4a55), C('Mat bordo', 0x5c1c27), C('Mat beyaz', 0xd9d9d6)] },
  { id: 'emma', name: 'Kleine Abenteuer', brand: 'BERLIN BIKE', photo: '3', make: emma, worlds: ['park', 'dag'], kind: 'Çocuk dağ bisikleti', rider: 'kid', scale: 1.22, stats: [5, 6, 7, 5], fx: 'paint', fxName: 'Boya sıçraması', trick: 'tailwhip', free: true, colors: [C('Lacivert & pembe', 0x33435a, { hex2: 0xdb3480 }), C('Mor & turkuaz', 0x55358c, { hex2: 0x20c5c0 }), C('Beyaz & kırmızı', 0xeeeef0, { hex2: 0xe01e28 }), C('Yeşil & sarı', 0x22624a, { hex2: 0xf5c518 }), C('Siyah & turuncu', 0x1c1d20, { hex2: 0xff6a13 }), C('Grizz mavi', 0x34445b, { hex2: 0x1f9fc4, tag: 'Grizz 2.0' }), C('Grizz turuncu', 0x34445b, { hex2: 0xf26a1b, tag: 'Grizz 2.0' })] },
  { id: 'harmony', name: 'Harmony', brand: 'BERLIN BIKE', photo: '4', make: harmony, worlds: ['park'], kind: 'Çocuk bisikleti', rider: 'small', scale: 1.4, stats: [4, 6, 8, 5], fx: 'petals', fxName: 'Çiçek ve kelebek', trick: 'cancan', gems: 250, need: ['park', 3], colors: [C('Gök mavisi', 0x8ccbe0, { rim: 0x8ccbe0 }), C('Pudra pembe', 0xf0b3bd, { rim: 0xf0b3bd }), C('Nane', 0xa8dcc0, { rim: 0xa8dcc0 }), C('Lila', 0xc4b1e6, { rim: 0xc4b1e6 }), C('Vanilya', 0xf3dfa2, { rim: 0xf3dfa2 })] },
  { id: 'led', name: 'LED Serien', brand: 'KESKIN', photo: '10', make: led, worlds: ['park'], kind: 'Işıklı çocuk bisikleti', rider: 'small', scale: 1.5, stats: [6, 7, 9, 7], fx: 'neon', fxName: 'Neon ışık izi', trick: 'superman', free: true, colors: [C('Siyah', 0x0b0b0d), C('Uzay moru', 0x2a1250), C('Beyaz', 0xf0f0f3), C('Yarış kırmızısı', 0xb80f1c), C('Kobalt', 0x0f3aa8)] },
  { id: 'bbmtn', name: 'Berlin MTB 1', brand: 'BERLIN BIKE', photo: 'bbmtn', make: bbmtn, worlds: ['dag'], kind: 'Dağ bisikleti', rider: 'adult', scale: 1, stats: [7, 6, 7, 6], fx: 'meteor', fxName: 'Meteor kuyruğu', trick: 'nohander', gems: 450, need: ['dag', 4], colors: [C('Siyah & mavi', 0x17181b, { hex2: 0x35b5cc }), C('Siyah & gümüş', 0x17181b, { hex2: 0xc3c8ce }), C('Beyaz & kırmızı', 0xeeeef0, { hex2: 0xe01e28 }), C('Lacivert & turuncu', 0x1b2a45, { hex2: 0xff7a1f }), C('Orman', 0x2f5638, { hex2: 0xd8e84a })] },
  { id: 'bbyouth', name: 'MTB 1 Youth', brand: 'BERLIN BIKE', photo: 'bbyouth', make: bbyouth, worlds: ['dag'], kind: 'Genç dağ bisikleti', rider: 'teen', scale: 1.08, stats: [6, 6, 7, 5], fx: 'ice', fxName: 'Buz kristalleri', trick: 'cancan', gems: 300, need: ['dag', 2], colors: [C('Mavi', 0x2b7391), C('Pembe', 0xc9527f), C('Beyaz', 0xf0f0f2), C('Kiremit', 0xb1452c), C('Limon', 0xc9e52b)] },
  { id: 'kyouth', name: 'KESKIN MTB Youth', brand: 'KESKIN BIKE', photo: 'kyouth', make: kyouth, worlds: ['dag'], kind: 'Genç dağ bisikleti', rider: 'teen', scale: 1.08, stats: [6, 7, 7, 6], fx: 'acid', fxName: 'Neon damlalar', trick: 'barspin', gems: 380, need: ['dag', 5], colors: [C('Neon yeşil', 0xaec916, { hex2: 0x1c6fb0 }), C('Turuncu', 0xf26a1b, { hex2: 0x2b3442 }), C('Kobalt', 0x1746b8, { hex2: 0xe9edf2 }), C('Kırmızı', 0xb01722, { hex2: 0x14161a }), C('Beyaz', 0xf0f0f2, { hex2: 0x1c6fb0 })] },
  { id: 'kkids', name: 'KESKIN MTB Kids', brand: 'KESKIN BIKE', photo: 'kkids', make: kkids, worlds: ['dag', 'park'], kind: 'Çocuk dağ bisikleti', rider: 'kid', scale: 1.22, stats: [5, 7, 8, 6], fx: 'swirl', fxName: 'Girdap', trick: 'spin', gems: 320, need: ['park', 2], colors: [C('Neon yeşil', 0xaebb12, { hex2: 0x1c6fb0 }), C('Turuncu', 0xf26a1b, { hex2: 0x2b3442 }), C('Turkuaz', 0x12a9b5, { hex2: 0x14223a }), C('Mor', 0x6a35b0, { hex2: 0xffd23f }), C('Siyah', 0x202226, { hex2: 0xaec916 })] },
  { id: 'jump', name: 'Jump Up', brand: 'BERLIN BIKE', photo: 'jump', make: jump, worlds: ['dag', 'park'], kind: 'Çocuk dağ bisikleti', rider: 'kid', scale: 1.22, stats: [6, 7, 9, 6], fx: 'firework', fxName: 'Havai fişek', trick: 'superman', gems: 420, need: ['dag', 7], colors: [C('Sarı', 0xffbf0d), C('Turuncu', 0xff7a1f), C('Beyaz', 0xf2f2f4), C('Turkuaz', 0x19b9c4), C('Nane', 0xa8dcc0)] },
  { id: 'nova', name: 'Nova Youth', brand: 'BERLIN BIKE', photo: 'nova', make: nova, worlds: ['sehir'], kind: 'Şehir bisikleti', rider: 'teen', scale: 1.08, stats: [5, 6, 6, 6], fx: 'autumn', fxName: 'Sonbahar yaprakları', trick: 'nofooter', gems: 220, need: ['sehir', 1], colors: [C('Krem', 0xd9ccb2), C('Adaçayı', 0x9fb59a), C('Gökyüzü', 0x8fbfe0), C('Pudra pembe', 0xf0b3bd), C('Lacivert', 0x22335c)] },
  { id: 'cv', name: 'KESKIN e-City V', brand: 'KESKIN', photo: 'cv', make: cv, worlds: ['sehir'], kind: 'Elektrikli şehir', rider: 'adult', scale: 1, e: true, stats: [8, 9, 7, 8], fx: 'sonic', fxName: 'Ses dalgası', trick: 'superman', gems: 750, need: ['sehir', 6], colors: [C('Mat siyah', 0x222325), C('Mat krem', 0xe6dcc3), C('Mat petrol', 0x1f4a55), C('Mat bordo', 0x5c1c27), C('Mat beyaz', 0xd9d9d6)] },
  { id: 'linda', name: 'Linda', brand: 'BERLIN BIKE', photo: 'linda', make: lindaBike, worlds: ['park'], kind: 'Çocuk bisikleti', rider: 'small', scale: 1.42, stats: [4, 7, 8, 5], fx: 'hearts', fxName: 'Uçan kalpler', trick: 'nohander', gems: 220, need: ['park', 2], colors: [C('Pembe', 0xff2a8c), C('Turkuaz', 0x4fd8c0), C('Lila', 0xb48ae8), C('Mercan', 0xff7f6b), C('Gök mavisi', 0x6fc4ee)] },
  { id: 'cross', name: 'Cross', brand: 'BERLIN BIKE', photo: 'cross', make: cross, worlds: ['park'], kind: 'Çocuk bisikleti', rider: 'small', scale: 1.4, stats: [5, 7, 8, 6], fx: 'sparks', fxName: 'Kıvılcım', trick: 'tailwhip', gems: 280, need: ['park', 4], colors: [C('Yeşil', 0x6fa283), C('Turuncu', 0xff4a16), C('Mavi', 0x2f7fd0), C('Kum', 0xcbb491), C('Grafit', 0x6a6e75)] },
  { id: 'rolly', name: 'Rolly Growy', brand: 'BERLIN BIKE', photo: 'rolly', make: rolly, worlds: ['park'], kind: 'Denge bisikleti', rider: 'small', scale: 1.72, stats: [4, 8, 9, 5], fx: 'bubbles', fxName: 'Baloncuklar', trick: 'spin', gems: 150, need: ['park', 1], colors: [C('Mavi', 0x0d86d6), C('Turuncu', 0xff7a1f), C('Pembe', 0xff2456), C('Limon', 0xc9e52b), C('Mor', 0x7a3fd0)] },
  { id: 'raddy', name: 'Raddy Laffy', brand: 'BERLIN BIKE', photo: 'raddy', make: raddy, worlds: ['park'], kind: 'Denge bisikleti', rider: 'small', scale: 1.72, stats: [5, 8, 8, 5], fx: 'rainbow', fxName: 'Gökkuşağı', trick: 'barspin', gems: 200, need: ['park', 5], colors: [C('Mavi', 0x2590da, { hex2: 0x2590da }), C('Turuncu', 0xff8a2a, { hex2: 0x1a1b1e }), C('Pembe', 0xff1f55, { hex2: 0xff1f55 }), C('Nane', 0x7fd8b4, { hex2: 0x7fd8b4 }), C('Beyaz', 0xf2f2f4, { hex2: 0x1a1b1e })] },
];
export const bikeById = id => BIKES.find(b => b.id === id);

const RIMS = [null, 0xd6152a, 0x1677ff, 0xffc21a, 0x18c76a, 0xf3f4f6], TYRES = [null, 0xe2d3b4, 0x5a2c27, 0x2c2d31, 0xb3202c, 0x1e57b8], SEATS = [null, 0xb5622f, 0x54241f, 0xe8e8ea, 0xc3172a, 0x1d6fd1], NEON = [null, 0x00e5ff, 0xff2bd6, 0x39ff5a, 0xffb300, 0xff2a2a];
export const PARTS = { rim: { n: 'Jant', cols: RIMS, gems: 0, coins: 300 }, tyre: { n: 'Lastik', cols: TYRES, coins: 300 }, seat: { n: 'Sele ve elcik', cols: SEATS, coins: 250 }, neon: { n: 'Alt neon', cols: NEON, gems: 60 } };

export function makeBike(id, cfg = {}) {
  const d = bikeById(id), b = d.make(); b.def = d;
  const base = {}; for (const k of ['rim', 'tyre', 'saddle', 'grip']) base[k] = b.mats[k].color.clone();
  const gt = canvasTex(128, 64, (g, w, h) => { const q = g.createRadialGradient(64, 32, 0, 64, 32, 32); q.addColorStop(0, 'rgba(255,255,255,1)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.setTransform(2, 0, 0, 1, -64, 0); g.fillStyle = q; g.fillRect(0, 0, w, h); });
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(b.wb * 1.7, .9), new THREE.MeshBasicMaterial({ map: gt, transparent: true, opacity: .85, blending: THREE.AdditiveBlending, depthWrite: false })); glow.rotation.x = -Math.PI / 2; glow.position.y = .015; glow.visible = false; b.root.add(glow);
  const tube = new THREE.Mesh(new THREE.CapsuleGeometry(.007, b.wb * .32, 4, 8), new THREE.MeshBasicMaterial({ color: 0xffffff })); tube.rotation.z = Math.PI / 2; tube.position.set(b.bb.x + b.wb * .0, b.bb.y - .055, 0); tube.visible = false; b.groups.frame.add(tube);
  b.apply = c => {
    const col = d.colors[c.color || 0]; b.mats.paint.color.setHex(col.hex); if (col.hex2) b.mats.paint2.color.setHex(col.hex2); b.extras.paint?.(col);
    const set = (m, arr, i) => i && arr[i] ? b.mats[m].color.setHex(arr[i]) : b.mats[m].color.copy(base[m]);
    set('rim', RIMS, c.rim); if (!c.rim && col.rim) b.mats.rim.color.setHex(col.rim); set('tyre', TYRES, c.tyre); set('saddle', SEATS, c.seat); set('grip', SEATS, c.seat);
    const n = c.neon && NEON[c.neon]; glow.visible = tube.visible = !!n; if (n) { glow.material.color.setHex(n); tube.material.color.setHex(n).multiplyScalar(1.8); }
  };
  b.spin = 0; b.crankA = 0;
  b.setSpin = (roll, crank) => { b.groups.rw.rotation.z = -roll; b.groups.fw.rotation.z = -roll; b.groups.crank.rotation.z = -crank; b.groups.pedR.rotation.z = b.groups.pedL.rotation.z = crank; b.crankA = crank; b.chainMat && (b.chainMat.map.offset.x = -(crank * b.Rg / .0254) % 1); (b.extras.train || []).forEach(t => t.rotation.z = -roll * b.r / b.extras.trainR); };
  b.tick = t => { if (b.extras.leds) b.extras.leds.forEach((m, i) => m.emissiveIntensity = 1.6 + 2 * Math.max(0, Math.sin(t * 7 - i * .9))); if (b.tags.led) b.tags.led.forEach((m, i) => m.emissiveIntensity = 1.15 + .35 * Math.sin(t * 5 + i)); };
  b.steer = a => b.groups.steer.quaternion.setFromAxisAngle(b.axis, a);
  b.apply(cfg); return b;
}
