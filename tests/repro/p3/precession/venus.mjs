// 走らせ方(公開の木の根から): node tests/repro/p3/precession/venus.mjs > tests/repro/p3/precession/venus.txt(横の venus.json も書き直す)
// 金星の自転に掛かるトルクの比べを、背景の置き方(大きさは、内部の熱の収支の計算を走らせた終わりの位置で、金星の太陽の項と等しいと〈置いた〉値。初めの位置では太陽の項が 1.0007 倍。向きは +L̂)で数える。
// 潮汐・(E-g) は公開の libの口をそのまま呼ぶ(比べる列 —— DFM の式ではない)。軸引きずりは C M R² × 自転の率 × |Ω × ŝ|、Ω は omega_app.json(計算の核の数)。
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T = fileURLToPath(new URL('../../../../', import.meta.url)); const Z = await import(pathToFileURL(T + '/tests/lib-w353zk-lockdef.mjs')), ZF = await import(pathToFileURL(T + '/tests/lib-w353zf-threecols.mjs'));
const A = JSON.parse(fs.readFileSync(fileURLToPath(new URL('omega_app.json', import.meta.url)))), J = JSON.parse(fs.readFileSync(T + '/tests/out/lockdef-353zk.json'));
const crs = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]], n = (a) => Math.hypot(...a), sub = (a, b) => a.map((q, i) => q - b[i]);
const t4 = JSON.parse(JSON.stringify(J.t4)), old = t4.rows, r0 = Z.venusEarthRow('U'), w = Z.omOf('Venus', 'U');
console.log('lib U を写しの木で呼び直し: Nax', r0.Nax, '(正本', old[0].Nax, ') bg', w.bgMag, 'loc', w.loc, 'bg/rad s', w.bg, 'perp', w.perp);
const b = Z.bodyOf ? Z.bodyOf('Venus') : null, s = Math.abs(A.none.sp[2]) / 1e5, I = r0.Nax / (w.perp * s);
console.log('慣性(lib の Nax ÷ (自転 × 直交)) I =', I, ' C =', I / (4.8675e24 * 6.0518e6 ** 2), '自転', s);
const S = A.none.s0[2].map((q) => q * Math.sign(A.none.sp[2]));
const cols = { 銀河だけ: sub(A.main.W[2], A.none.W[2]), 太陽だけ: A.none.W[2], 合成: A.main.W[2], '合成(前の向き −ĝ)': A.prev.W[2], '合成(大きさ λ=1・+L̂)': A.lam1.W[2] };
const eg = r0.eg.map((e) => [e.q, e.torque]), out = { I, s, tide: { earthInf: r0.tideInf, earthMean: r0.tideMean, sun: r0.tideSun, k2Q: 1e-2 }, eg, lib: { U: old[0], A: old[1], I: old[2] }, cols: {} };
for (const [k, Wv] of Object.entries(cols)) { const O = Wv.map((q) => q / 1e5), perp = n(crs(O, S)), N = I * s * perp;
  const R = out.cols[k] = { Om: n(O), perp, N, NfullAbs: I * s * n(O), earthInf: r0.tideInf / N, earthMean: r0.tideMean / N, sun: r0.tideSun / N, k2Q_need_earthInf: 1e-2 * N / r0.tideInf, k2Q_need_sun: 1e-2 * N / r0.tideSun, earthInf_abs: r0.tideInf / (I * s * n(O)), sun_abs: r0.tideSun / (I * s * n(O)), eg: eg.map(([q, t]) => [q, t / N]) };
  console.log(k, 'Ω', R.Om.toExponential(4), '⊥', perp.toExponential(4), 'N', N.toExponential(4), '| 地球の潮汐(内合)', R.earthInf.toExponential(3), '(会合平均)', R.earthMean.toExponential(3), '太陽の潮汐', R.sun.toExponential(3), 'E-g', R.eg.map((e) => e[1].toExponential(2)).join(' '), '| |Ω| で割ると 地球', R.earthInf_abs.toExponential(3), '太陽', R.sun_abs.toExponential(3)); }
fs.writeFileSync(fileURLToPath(new URL('venus.json', import.meta.url)), JSON.stringify(out, null, 1));
