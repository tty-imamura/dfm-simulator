// 第369便q(原仮定者の 2026-12-06 のお答え —— 🌀 を〈回る背景の箱 + 座標変換慣性〉に作り直す):
//   **回る背景の箱の本 🌀 boxrot の lib**(宣言 DECL・純関数の判定・自己試験)。器 tests/exp-w369q-boxrot.mjs が html を読んで測り、この lib の判定で門を作る。
//   html を読まない・エンジンを持たない(数を作るのは器 —— 本の JSON と html の本文の受理器・build・步)。
//
// ■ 門(宣言 —— 走行の前に置く・結果を見て変えない)
//   ① count   粒を質量で分けて、天体(質量 ≥ 100)が 1 つ・見張り(質量 0.05)が 26・試験粒子の印 0(箱の宇宙では試験粒子の契約が入らないので、見張りは軽い源として走る)・
//             座標変換慣性の印が真・受理の警告 0
//   ② rot     本(箱が Ω で回る)と、回転を 0 にした写し(箱の Ω 0・輪の ω 0・時計の速度から Ω×r を引く)を 1/4 回転ずつ走らせ、回る走行を箱の座標へ戻して
//             天体と見張りの粒の相対の位置(相対の差 ÷ 距離)・相対の速さ(差)・時計の比 τ/t(差)が 1e-3 の内(☝️ の門の幅を写した)
//   ③ kf0     kFrame 0 の写しで、輪の粒の半径 ÷ 初めの半径の最大 > 1.5(座標変換慣性が切れて飛ぶ —— 前の box.rot-support の窓を写した)
//   ④ keep    本の走行で、輪の粒の半径 ÷ 初めの半径 − 1 の最大 < 0.05(共動の輪が保たれる —— 前の box.rot-support の窓を写した)
//   ⑤ rerun   本を 2 回組んで同じ步数 —— 位置・速度・時計のビットの sha256 が同じ
//   self      lib の自己試験(門の検出力の変異を含む)
// ■ 読み(門ではない —— 数を残すだけ): 箱の座標での光子のずれ ÷ 飛んだ距離(光子 2 本 —— 天体から見張りへ)・運動量とエネルギーの変化(箱の源が回るので閉じた系ではない)・
//   座標変換慣性の追従比 χ の最大と作用の数。光線のずれは門にしない(読みの割れる所 —— 公開の文書の表に、日付で 2 つを並べる)。
export const LIB_VERSION = 'w369q-boxrot-lib-3';

export const DECL = Object.freeze({
  bookId: 'boxrot',
  omega: 0.05,              // 本の宣言の箱の角速度(写しは 0)
  turn: 0.25,               // 1/4 回転
  body: Object.freeze({ m: 200 }),
  nWatch: 26,               // 輪 3 × 8 + 時計 2(質量 0.05)
  bodyMin: 100,             // 天体と数える質量の下限(天体 200・見張り 0.05)
  watchM: 0.05,
  nRing: 24,
  rotTol: 1e-3,             // ② の幅(☝️ の transTol と同じ —— 写した幅)
  flyMin: 1.5,              // ③ の窓(前の box.rot-support の r.rotFly > 1.5)
  keepTol: 0.05,            // ④ の窓(前の box.rot-support の共動の輪の窓)
  photonAims: Object.freeze([1, 25]),   // 読みの光子の向け先(輪の粒 1 と、固有運動の時計 25)
  rebuildTol: 1e-9,
});

/** 粒を質量で分ける(天体 = 質量 ≥ bodyMin・見張り = 質量 watchM)と、試験粒子の印の数。parts = [{ test, m }] */
export function countBodies(parts) {
  let test = 0, massive = 0, watch = 0, other = 0, watchMass = 0;
  for (const p of parts) { if (p.test) test++; if (p.m >= DECL.bodyMin) massive++; else if (Math.fround(p.m) === Math.fround(DECL.watchM)) { watch++; watchMass += p.m; } else other++; }
  return { test, massive, watch, other, watchMass: Number(watchMass.toFixed(9)) };
}

/** 回る走行(B)を箱の座標へ戻す回転 */
export const rotate = (x, y, a) => [Math.cos(a) * x - Math.sin(a) * y, Math.sin(a) * x + Math.cos(a) * y];

/**
 * 3 量の比べ。rows = [{ rA:[x,y](回らない写しの相対の位置), rB:[x,y](回る走行の、箱の座標へ戻した相対の位置), vA, vB(同じく —— 箱の座標の相対の速さ), tauA, tauB }]
 */
export function rotCompare(rows) {
  let dPos = 0, dVel = 0, dTau = 0;
  for (const r of rows) {
    const dist = Math.hypot(r.rA[0], r.rA[1]);
    dPos = Math.max(dPos, Math.hypot(r.rB[0] - r.rA[0], r.rB[1] - r.rA[1]) / dist);
    dVel = Math.max(dVel, Math.hypot(r.vB[0] - r.vA[0], r.vB[1] - r.vA[1]));
    dTau = Math.max(dTau, Math.abs(r.tauB - r.tauA));
  }
  const fx = (x) => Number(x.toExponential(6));
  return { n: rows.length, dPos: fx(dPos), dVel: fx(dVel), dTau: fx(dTau), ok: rows.length > 0 && dPos < DECL.rotTol && dVel < DECL.rotTol && dTau < DECL.rotTol };
}

/** 輪の半径の比(r ÷ r0)の最大と、|r ÷ r0 − 1| の最大。ring = [{ r0, r }] */
export function ringRatio(ring) {
  let mx = 0, dev = 0;
  for (const q of ring) { const k = q.r / q.r0; mx = Math.max(mx, k); dev = Math.max(dev, Math.abs(k - 1)); }
  const fx = (x) => Number(x.toExponential(6));
  return { n: ring.length, maxRatio: fx(mx), maxDev: fx(dev) };
}

/** 門(正本の値から) */
export function gatesOf(J) {
  return {
    count: J.count.massive === 1 && J.count.watch === DECL.nWatch && J.count.other === 0 && J.count.test === 0 && J.count.coordInertia === true && J.count.warnings === 0,
    rot: J.rot.ok === true && J.rot.n === DECL.nWatch && J.rot.nanA === false && J.rot.nanB === false,
    kf0: J.kf0.n === DECL.nRing && J.kf0.maxRatio > DECL.flyMin,
    keep: J.keep.n === DECL.nRing && J.keep.maxDev < DECL.keepTol,
    rerun: J.rerun.same === true,
    self: J.selfTest.ok === true,
    settle: J.settleUnstable === 0,
  };
}

/** 生の値から門まで(標準の形 —— 器が settleRun で包む部分)。unstable は器が渡す */
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}

/** 自己試験(門の検出力の変異を含む) */
export function selfTest() {
  const bad = []; let cases = 0;
  const chk = (nm, c) => { cases++; if (!c) bad.push(nm); };
  const row = (d) => ({ rA: [70, 0], rB: [70 + d, 0], vA: [0, 3.5], vB: [0, 3.5], tauA: 1, tauB: 1 });
  chk('同じ相対の量は門の内', rotCompare([row(0)]).ok === true);
  chk('単精度の丸めの桁(1e-5)は門の内', rotCompare([row(70 * 1e-5)]).ok === true);
  chk('変異: 相対の位置が 1e-3 ずれたら門の外', rotCompare([row(70 * 1.01e-3)]).ok === false);
  chk('変異: 相対の速さが 2e-3 ずれたら門の外', rotCompare([{ ...row(0), vB: [2e-3, 3.5] }]).ok === false);
  chk('変異: 時計の比が 2e-3 ずれたら門の外', rotCompare([{ ...row(0), tauB: 1 - 2e-3 }]).ok === false);
  chk('空の行は門の外', rotCompare([]).ok === false);
  const [x1, y1] = rotate(1, 0, Math.PI / 2);
  chk('箱の座標へ戻す回転(1/4 回転で x → y)', Math.abs(x1) < 1e-15 && Math.abs(y1 - 1) < 1e-15);
  chk('輪の比: 保たれる輪は dev 0', ringRatio([{ r0: 70, r: 70 }]).maxDev === 0);
  chk('変異: 飛んだ輪は比 > 1.5', ringRatio([{ r0: 70, r: 140 }]).maxRatio > DECL.flyMin);
  const J0 = () => ({ count: { massive: 1, watch: 26, other: 0, test: 0, coordInertia: true, warnings: 0 }, rot: { ok: true, n: 26, nanA: false, nanB: false },
    kf0: { n: 24, maxRatio: 1.8 }, keep: { n: 24, maxDev: 1e-4 }, rerun: { same: true }, selfTest: { ok: true } });
  chk('門: 全部の型どおりは真', finish(J0(), 0).ok === true);
  chk('変異: 不安定の葉が在れば偽', finish(J0(), 1).ok === false);
  chk('変異: 天体 2 は偽', finish(Object.assign(J0(), { count: { ...J0().count, massive: 2 } })).ok === false);
  chk('変異: 座標変換慣性の印が偽なら偽', finish(Object.assign(J0(), { count: { ...J0().count, coordInertia: false } })).ok === false);
  chk('変異: kFrame 0 で飛ばなければ偽', finish(Object.assign(J0(), { kf0: { n: 24, maxRatio: 1.2 } })).ok === false);
  chk('変異: 輪が保たれなければ偽', finish(Object.assign(J0(), { keep: { n: 24, maxDev: 0.06 } })).ok === false);
  chk('変異: 試験粒子の印が在れば偽(契約が入らない宣言)', finish(Object.assign(J0(), { count: { ...J0().count, test: 26 } })).ok === false);
  chk('数え: 天体 200 と見張り 0.05 を分ける', (() => { const c = countBodies([{ m: 200 }, { m: 0.05 }, { m: 0.05, test: true }]); return c.massive === 1 && c.watch === 2 && c.test === 1 && c.other === 0; })());
  chk('数え: 質量の配列は Float32(massPrec single)—— 0.05 を Float32 に丸めた値も見張りに数える', (() => { const c = countBodies([{ m: Math.fround(200) }, { m: Math.fround(0.05) }, { m: 0.06 }]); return c.massive === 1 && c.watch === 1 && c.other === 1; })());
  chk('変異: 受理の警告が在れば偽', finish(Object.assign(J0(), { count: { ...J0().count, warnings: 1 } })).ok === false);
  return { ok: bad.length === 0, cases, bad };
}
