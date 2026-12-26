// 走らせ方(公開の木の根から): node tests/repro/p3/precession/orbit_points.mjs → 横の orbit_points.json を書き直す
// 公開のアプリの計算の核で、太陽系 16 体の写しの 8 惑星を、楕円の道の 24 点(真近点角で等分)へ動かし、太陽の自転だけの軸引きずり Ω を読む。
// 楕円は、サンプルの初めの位置と速さ(衛星を持つ惑星は、衛星ごとの重心)から決める。動かすのは位置だけで、速さと、残りの天体は初めのまま。0 番めは、動かさない初めの位置。
import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T = fileURLToPath(new URL('../../../../', import.meta.url)); const imp = (f) => import(pathToFileURL(T + '/tests/' + f));
const { loadHtmlHeadless } = await imp('lib-w279b-headless.mjs');
const { HP } = loadHtmlHeadless(T + '/beta/index.html'); const cl = (x) => JSON.parse(JSON.stringify(x));
const N = 24, G = 6.674;
const FAMILY = { 水星: [1], 金星: [2], 地球: [3, 4], 火星: [5], 木星: [6, 7, 8, 9, 10], 土星: [11, 12], 天王星: [13], 海王星: [14, 15] };   // 惑星と、その衛星の番号
const b = cl(HP.allPresets().find((p) => p.id === 'solarSystem16Inertial3d')); delete b.abBody; delete b.fitRecord; b.id = '__points';
b.physics.relativeDrag = { law: 'inertial', invSq: { kernel: 'k1', rdRule: 'kappaM' }, pairs: 'all', history: 'positions', initMotion: 'observed', spinDrag: { rot: 'off', axial: 'on', axialModel: 'bevel' } };
b.bodies.forEach((q, i) => { if (i) q.spin = 0; });
const v = HP.validatePreset(b); if (!v.ok) throw new Error(v.errors.join(' / '));
const dot = (a, c) => a[0] * c[0] + a[1] * c[1] + a[2] * c[2], len = (a) => Math.hypot(...a), mul = (a, k) => a.map((q) => q * k), add = (a, c) => a.map((q, i) => q + c[i]);
const cross = (a, c) => [a[1] * c[2] - a[2] * c[1], a[2] * c[0] - a[0] * c[2], a[0] * c[1] - a[1] * c[0]];
const points = []; let axis = null;
for (let k = -1; k < N; k++) {
  const S = HP.coord3d.makeSim(); S.build(cl(v.preset));
  const pos = (i) => [S.x[i] - S.x[0], S.y[i] - S.y[0], S.z[i] - S.z[0]], vel = (i) => [S.vx[i] - S.vx[0], S.vy[i] - S.vy[0], S.vz[i] - S.vz[0]];
  axis = [S.sax[0], S.say[0], S.saz[0]].map((q) => q * Math.sign(S.spin[0]));
  if (k >= 0) for (const ids of Object.values(FAMILY)) {
    let M = 0, x = [0, 0, 0], w = [0, 0, 0];
    for (const i of ids) { M += S.m[i]; x = add(x, mul(pos(i), S.m[i])); w = add(w, mul(vel(i), S.m[i])); }
    x = mul(x, 1 / M); w = mul(w, 1 / M);
    const mu = G * (S.m[0] + M), h = cross(x, w), ev = add(mul(cross(w, h), 1 / mu), mul(x, -1 / len(x))), e = len(ev), a = dot(h, h) / mu / (1 - e * e);
    const p1 = mul(ev, 1 / e), p2 = cross(mul(h, 1 / len(h)), p1), f = 2 * Math.PI * (k + 0.5) / N, r = a * (1 - e * e) / (1 + e * Math.cos(f));
    const shift = add(add(mul(p1, r * Math.cos(f)), mul(p2, r * Math.sin(f))), mul(x, -1));
    for (const i of ids) { S.x[i] += shift[0]; S.y[i] += shift[1]; S.z[i] += shift[2]; }
  }
  const o = {}; for (const [n, ids] of Object.entries(FAMILY)) o[n] = { d: pos(ids[0]) };
  S.step(b.physics.stepDt); for (const [n, ids] of Object.entries(FAMILY)) o[n].W = [S._rdWX[ids[0]], S._rdWY[ids[0]], S._rdWZ[ids[0]]];
  points.push(o);
}
fs.writeFileSync(fileURLToPath(new URL('orbit_points.json', import.meta.url)), JSON.stringify({ axis, N, points }));
console.log('点の数', N, '・金星の初めの Ω', len(points[0].金星.W).toExponential(6));
