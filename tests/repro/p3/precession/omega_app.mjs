// 走らせ方(公開の木の根から): node tests/repro/p3/precession/omega_app.mjs → 横の omega_app.json を書き直す
// 公開のアプリの計算の核で、太陽系 16 体の写しの、受け手ごとの軸引きずり Ω を、〈銀河だけ〉〈局所(太陽ほか 15 体)だけ〉〈合成〉で読む。核の S._rdWX/WY/WZ。
import path from 'node:path'; import fs from 'node:fs'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T = fileURLToPath(new URL('../../../../', import.meta.url)); const imp = (f) => import(pathToFileURL(T + '/tests/' + f));
const { loadHtmlHeadless } = await imp('lib-w279b-headless.mjs'); const HB = await imp('lib-w368b-heatbudget.mjs');
const { HP } = loadHtmlHeadless(T + '/beta/index.html'); const cl = (x) => JSON.parse(JSON.stringify(x));
const src = HP.allPresets().find((p) => p.id === 'solarSystem16Inertial3d');
const nums = JSON.parse(fs.readFileSync(T + '/tests/out/heatbudget-w368b.json')).nums, C = nums.C, L = nums.Lhat;
const gM = HB.galaxyDeclOf(C, { dirVec: L }), gP = HB.galaxyDeclOf(C, {});
const NAME = ['太陽', '水星', '金星', '地球', '月', '火星', '木星', 'イオ', 'エウロパ', 'ガニメデ', 'カリスト', '土星', 'タイタン', '天王星', '海王星', 'トリトン'];
function run(gal, only) {
  const b = cl(src); delete b.abBody; delete b.fitRecord; b.id = '__probe';
  const rd = { law: 'inertial', invSq: { kernel: 'k1', rdRule: 'kappaM' }, pairs: 'all', history: 'positions', initMotion: 'observed', spinDrag: { rot: 'off', axial: 'on', axialModel: 'bevel' } };
  if (gal) rd.galaxyAxial = gal; b.physics.relativeDrag = rd;
  if (only) b.bodies.forEach((q, i) => { if (!only.includes(i)) q.spin = 0; });
  const v = HP.validatePreset(b); if (!v.ok) throw new Error(v.errors.slice(0, 3).join(' / '));
  const S = HP.coord3d.makeSim(); S.build(cl(v.preset));
  const s0 = Array.from({ length: S.n }, (_, i) => [S.sax[i], S.say[i], S.saz[i]]), sp = Array.from(S.spin).slice(0, S.n);
  const st = Array.from({ length: S.n }, (_, i) => [S.x[i], S.y[i], S.z[i], S.vx[i], S.vy[i], S.vz[i], S.m[i], S.R[i]]);
  S.step(b.physics.stepDt);
  return { W: Array.from({ length: S.n }, (_, i) => [S._rdWX[i], S._rdWY[i], S._rdWZ[i]]), s0, sp, st, dt: b.physics.stepDt };
}
const out = { NAME, L, gM, gP, none: run(null), main: run(gM), prev: run(gP), lam1: run(HB.galaxyDeclOf(C, { dirVec: L, lambda: 1 })), sunonly: run(null, [0]) };
fs.writeFileSync(fileURLToPath(new URL('omega_app.json', import.meta.url)), JSON.stringify(out));
const n = (a) => Math.hypot(...a); for (let i = 0; i < 16; i++) console.log(NAME[i], 'loc', n(out.none.W[i]).toExponential(4), 'main', n(out.main.W[i]).toExponential(4), 'gal=main-loc', n(out.main.W[i].map((q, k) => q - out.none.W[i][k])).toExponential(4), 'prev', n(out.prev.W[i]).toExponential(4), 'sunonly', n(out.sunonly.W[i]).toExponential(4));
