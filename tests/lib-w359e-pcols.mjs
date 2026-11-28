// 第359便e(原仮定者の回答(2026-11-26)「反発するので斥力に見えたが、斥力では合わなかった。回転の並進引きずりがフィットした」・同じ日の回答「推奨」・統括の検証項目 R533):
//   **論文 5 の引きずりの数え直し —— 4 つの数え方の表を固める数の、宣言した小さい表を、その場で数え直す純関数の lib**。
//   探索の lib `tests/lib-w358x-pcols.mjs` の口(pointX・pointW・powersW・powers3・pureScenes・pureGates)を import して呼ぶだけで、式の行は持たない
//   (探索の lib は 1 字も変えていない —— 足りない口〔並べ方を直さない対照を同じ器の中で数える口・表のまとめ〕だけをここに置く)。
//   (1) 並べ方を直した対照(周期の箱の初めの格子の間隔を L ÷ side に)と、直さない並べ方(L ÷ (side − 1))を、同じ種・同じ乱数の列で並べて数える
//       —— 三次元の粒 64・216・二次元の粒 64(種 3 本・(T) と (T+S1)・3 つの列)と、粒 64 の刻み h/2。
//   (2) 壁の箱(壁に渡る力積 —— 〔第356便d〕の壁の箱)と、壁を源にする箱(〔第356便i〕の M_w 10)の粒 64・216 —— (T) との比・壁に入る率・1 回あたりの力積・壁の近くの層の数え口・3 つの冪。
//   (3) 3 つの列((ア) 絶対値の流れ・(ア′) 符号つきの流れ・(ア″) 位置の進みの流れ)× 3 つの冪(箱・粒の数・温度)—— 三次元と二次元の粒 64(種 3 本・(T) の種 0・刻み h/2)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。physics の鍵を足さない。列を 1 つに絞らない。乱数は使わない(定めた種の線形合同 —— 探索の lib のまま)。
//   アナロジーとしての玩具の量(現実の熱力学の記述ではない)。
// 記号: D = 次元/N = 粒の数/L = 箱の一辺/ρ = N ÷ L^D/h = 刻み/種 k = 〔第356便i〕と同じ種の番号/(T) = 引きずりなし/(T+S1) = 引きずる側の回転の分だけを足した箱。
// ■ ± は種 3 本の幅(最大 − 最小 の半分)。「幅の内/外」は、2 つの数の差の大きさと、2 つの幅の和の比べ(〔第356便i〕と同じ印)。
import * as X from './lib-w358x-pcols.mjs';
import * as Y from './lib-w358y-spinheat.mjs';
import * as H from './lib-w355g-heat3d.mjs';

export const LIB_VERSION = 'w359e-pcols-lib-1';
/** 宣言(走行の前に置く —— 結果を見て変えない) */
export const DECL = Object.freeze({
  seedK: X.DECL.seedK,
  window: X.DECL.window, stepTol: X.DECL.stepTol,
  rho: Object.freeze({ 3: X.DECL.d3.rho[1], 2: X.DECL.d2.rho[1] }),
  /** (1) 並べ方の対照の点(次元・粒) —— 二次元の粒 225・三次元の粒 512 は探索の走行の記録 */
  lat: Object.freeze([[3, 64], [3, 216], [2, 64]]),
  /** (2) 壁の箱の粒(粒 512・1000 は探索の走行の記録)・粒 216 の冪の粒の数を振る点 */
  wallN: Object.freeze([64, 216]), wallBig: X.DECL.wallBig,
  /** (3) 3 つの列 × 3 つの冪の箱(三次元の粒 216 は探索の走行の記録) */
  pow3: Object.freeze([[3, 64], [2, 64]]),
  /** 比べる列: いまの形の斥力の箱の P ÷ (ρ T)(〔第355便i〕の正本の数 —— 比べるだけ) */
  cmpLine: 1.305,
  /** 〔第356便d〕の壁の箱の種 0 の (T+S1) の比(正本の数 —— 零試験で照合) */
  wallK0Canon: 0.891605,
  /** 〔第356便i〕の表の三次元の粒 64 の (T+S1) の比(直さない並べ方の数) */
  table356i: 1.094,
  digits: 9,
});
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(DECL.digits));
const meanOf = (v) => v.reduce((s, x) => s + x, 0) / v.length;
export const inW = (z) => z >= DECL.window[0] && z <= DECL.window[1];
export const relD = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);
export const TS1 = Object.freeze({ cond: 'TS', sKind: 'S1' }), T0 = Object.freeze({ cond: 'T' });
/** 種の散り(探索の lib の spread と同じ —— 平均と、最大 − 最小 の半分) */
export const sp = (v) => { const s = X.spread(v); return { mean: r9(s.mean), half: r9(s.half), n: v.length }; };
/** 標準誤差(種の数 − 1 で割る分散 ÷ 種の数 の平方根) */
export const se = (v) => { if (v.length < 2) return null; const m = meanOf(v); return r9(Math.sqrt(v.reduce((s, x) => s + (x - m) * (x - m), 0) / (v.length - 1) / v.length)); };
export const rat3 = (s, t) => ({ A: s.P / t.P, S: s.Psigned / t.Psigned, C: s.PCS / t.PCS });
export const mark = (a, b) => { const d = relD(a, b); return { rel: r9(d), step: d <= DECL.stepTol ? '依らない' : '刻みに依る' }; };
/** 幅の内/外の印(差の大きさ ≤ 2 つの幅の和) */
export const widthMark = (A, B) => { const d = A.mean - B.mean, s = A.half + B.half; return { d: r9(d), sumHalf: r9(s), within: Math.abs(d) <= s ? '幅の内' : '幅の外' }; };

/* ───────── 走らせる口(生の値 —— 器の settleRun が尺度のため走り直す) ───────── */
const key = (Dm, N, cond, lat, k, extra = '') => Dm + 'D/N' + N + '/' + cond + '/' + lat + '/k' + k + extra;
/** (1) 並べ方の対照: 'fix' と 'old' × (T)・(T+S1) × 種 3 本、粒 64 の 'fix' の h/2(種 0) */
export function runLat() {
  const P = {};
  for (const [Dm, N] of DECL.lat) for (const k of DECL.seedK) for (const lat of X.DECL.lattices) {
    P[key(Dm, N, 'T', lat, k)] = X.pointX(Dm, T0, DECL.rho[Dm], 1, { N, k, lattice: lat });
    P[key(Dm, N, 'S1', lat, k)] = X.pointX(Dm, TS1, DECL.rho[Dm], 1, { N, k, lattice: lat });
  }
  for (const [Dm, N] of DECL.lat) if (N === 64) { P[key(Dm, N, 'T', 'fix', 0, '/h2')] = X.pointX(Dm, T0, DECL.rho[Dm], 1, { N, k: 0, lattice: 'fix', hf: 2 }); P[key(Dm, N, 'S1', 'fix', 0, '/h2')] = X.pointX(Dm, TS1, DECL.rho[Dm], 1, { N, k: 0, lattice: 'fix', hf: 2 }); }
  return P;
}
/** (2) 壁の箱と壁を源にする箱の粒 N: (T)・(T+S1) × 種 3 本 + 3 つの冪(粒 64 は種 3 本と (T) の種 0・h/2/粒 216 は種 0) */
export function runWall(N) {
  const P = {}, pow = {}, rho = Y.DECL.d3.rho[1];
  for (const box of ['wall', 'wallsrc']) {
    for (const k of DECL.seedK) { P[box + '/T/k' + k] = X.pointW(box, T0, rho, 1, { N, k }); P[box + '/S1/k' + k] = X.pointW(box, TS1, rho, 1, { N, k }); }
    if (N === 64) {
      for (const k of DECL.seedK) pow[box + '/S1/k' + k] = X.powersW(box, TS1, { N0: 64, k });
      pow[box + '/T/k0'] = X.powersW(box, T0, { N0: 64, k: 0 });
      P[box + '/T/k0/h2'] = X.pointW(box, T0, rho, 1, { N, k: 0, hf: 2 }); P[box + '/S1/k0/h2'] = X.pointW(box, TS1, rho, 1, { N, k: 0, hf: 2 });
    } else {
      pow[box + '/S1/k0'] = X.powersW(box, TS1, { N0: N, nScan: DECL.wallBig.nScan, k: 0 });
      pow[box + '/T/k0'] = X.powersW(box, T0, { N0: N, nScan: DECL.wallBig.nScan, k: 0 });
    }
  }
  return { pts: P, pow };
}
/** (3) 3 つの列 × 3 つの冪(並べ方は探索の作法のまま 'old'): 種 3 本の (T+S1)・(T) の種 0・(T+S1) の種 0 の h/2 */
export function runPow3() {
  const pow = {};
  for (const [Dm, N0] of DECL.pow3) {
    for (const k of DECL.seedK) pow[Dm + 'D/N' + N0 + '/S1/k' + k] = X.powers3(Dm, TS1, { k });
    pow[Dm + 'D/N' + N0 + '/T/k0'] = X.powers3(Dm, T0, { k: 0 });
    pow[Dm + 'D/N' + N0 + '/S1/k0/h2'] = X.powers3(Dm, TS1, { k: 0, hf: 2 });
  }
  return pow;
}

/* ───────── まとめ(純関数 —— 走らせた生の値から表を作る) ───────── */
/** (1) の行: 直した/直さない × 3 つの列 × 種 3 本 —— 幅の内/外の印・(T) の (ア) ÷ (イ)・「1 を越える分 × L」 */
export function latRows(P) {
  return DECL.lat.map(([Dm, N]) => {
    const per = (lat) => DECL.seedK.map((k) => rat3(P[key(Dm, N, 'S1', lat, k)], P[key(Dm, N, 'T', lat, k)]));
    const f = per('fix'), o = per('old'), L = P[key(Dm, N, 'T', 'fix', 0)].L;
    const row = { Dm, N, L: r9(L), fix: {}, old: {}, seFix: {}, seOld: {}, diff: {} };
    for (const a of ['A', 'S', 'C']) { row.fix[a] = sp(f.map((q) => q[a])); row.old[a] = sp(o.map((q) => q[a])); row.seFix[a] = se(f.map((q) => q[a])); row.seOld[a] = se(o.map((q) => q[a])); row.diff[a] = widthMark(row.fix[a], row.old[a]); }
    row.excessTimesL = r9((meanOf(f.map((q) => q.A)) - 1) * L);
    row.TfluxKin = sp(DECL.seedK.map((k) => { const t = P[key(Dm, N, 'T', 'fix', k)]; return t.P / t.Pkin; }));
    if (N === 64) { const h2 = rat3(P[key(Dm, N, 'S1', 'fix', 0, '/h2')], P[key(Dm, N, 'T', 'fix', 0, '/h2')]); row.step = Object.fromEntries(['A', 'S', 'C'].map((a) => [a, Object.assign({ h2: r9(h2[a]), h: r9(f[0][a]) }, mark(h2[a], f[0][a]))])); }
    return row;
  });
}
/** 冪のまとめ(種の平均と幅・窓の内/外) */
export const powSum = (pws, cols) => { const o = {}; for (const c of cols) { o[c || 'P'] = {}; for (const a of ['aBox', 'aN', 'aT']) { const v = pws.map((w) => (c ? w[c] : w)[a]); o[c || 'P'][a] = Object.assign(sp(v), { win: inW(meanOf(v)) ? '内' : '外' }); } } return o; };
/** (2) の粒 N のまとめ: (T) との比・その SE・P ÷ (ρ T)・壁に入る率・1 回あたりの力積・近くの層・3 つの冪・刻み */
export function wallSum(R, N) {
  const P = R.pts, ks = DECL.seedK, S = { N, boxes: {} };
  for (const box of ['wall', 'wallsrc']) {
    const t = (k) => P[box + '/T/k' + k], s = (k) => P[box + '/S1/k' + k], o = {};
    o.perSeed = ks.map((k) => r9(s(k).P / t(k).P));
    o.ratio = sp(ks.map((k) => s(k).P / t(k).P)); o.ratioSe = se(ks.map((k) => s(k).P / t(k).P));
    o.PoverRhoT_T = sp(ks.map((k) => t(k).P / t(k).Pkin));
    o.rateEnter = sp(ks.map((k) => s(k).rateEnter / t(k).rateEnter)); o.impulsePer = sp(ks.map((k) => s(k).impulsePer / t(k).impulsePer));
    o.carriedFracS1 = sp(ks.map((k) => s(k).carriedFrac)); o.carriedFracT = sp(ks.map((k) => t(k).carriedFrac));
    o.dwell = sp(ks.map((k) => s(k).dwell / t(k).dwell));
    o.nearFrac = sp(ks.map((k) => s(k).nearFrac / t(k).nearFrac)); o.nearV2 = sp(ks.map((k) => s(k).nearV2 / t(k).nearV2)); o.nearUnOverV = sp(ks.map((k) => s(k).nearUn / Math.sqrt(t(k).nearV2)));
    o.belowOne = o.ratio.mean < 1;
    if (N === 64) { const h2 = P[box + '/S1/k0/h2'].P / P[box + '/T/k0/h2'].P; o.step = Object.assign({ h2: r9(h2), h: r9(s(0).P / t(0).P) }, mark(h2, s(0).P / t(0).P));
      o.powS1 = powSum(ks.map((k) => R.pow[box + '/S1/k' + k]), ['']).P; }
    else o.powS1 = powSum([R.pow[box + '/S1/k0']], ['']).P;
    o.powT = powSum([R.pow[box + '/T/k0']], ['']).P;
    S.boxes[box] = o;
  }
  return S;
}
/** (3) の行: 3 つの列 × 3 つの冪 × 窓・中の点の (T) との比(分母は (T) の種 0 の中の点)・刻み h/2 の差 */
export function pow3Rows(pow) {
  return DECL.pow3.map(([Dm, N0]) => {
    const pws = DECL.seedK.map((k) => pow[Dm + 'D/N' + N0 + '/S1/k' + k]), T = pow[Dm + 'D/N' + N0 + '/T/k0'], h2 = pow[Dm + 'D/N' + N0 + '/S1/k0/h2'];
    const o = { Dm, N0, S1: powSum(pws, ['A', 'S', 'C']), T: powSum([T], ['A', 'S', 'C']) };
    o.midRatio = Object.fromEntries(['A', 'S', 'C'].map((c) => [c, sp(pws.map((w) => w.rhoPts[1][X.COLS3[c]] / T.rhoPts[1][X.COLS3[c]]))]));
    o.densOut = ['aBox', 'aN'].filter((a) => o.S1.C[a].win === '外').length;
    o.step = {}; for (const c of ['A', 'S', 'C']) { o.step[c] = {}; for (const a of ['aBox', 'aN', 'aT']) o.step[c][a] = { h2: r9(h2[c][a]), dAbs: r9(Math.abs(h2[c][a] - pws[0][c][a])) }; }
    return o;
  });
}
/** 熱を生まないことの門: 走った点の全部で、並進の運動エネルギー(周期の箱)・内部温度・スピンのエネルギーの動きが丁度 0 */
export function heatGate(objs) {
  const G = { n: 0, bad: [] };
  const one = (p, kk) => { if (p && p.gate) { G.n++; const g = p.gate; if (!((g.dKE === undefined || g.dKE === 0) && g.dT === 0 && g.dEs === 0)) G.bad.push(kk); } };
  const walk = (o, pre) => { for (const [k, v] of Object.entries(o)) { if (v && v.gate) one(v, pre + k); else if (v && (v.rhoPts || v.A)) { const w = v.rhoPts ? v : null; if (w) for (const a of ['rhoPts', 'tPts', 'nPts']) w[a].forEach((p, i) => one(p, pre + k + '/' + a + i)); } } };
  for (const [pre, o] of Object.entries(objs)) walk(o, pre + ':');
  return { nRuns: G.n, noHeat: G.bad.length === 0 && G.n > 0, badHead: G.bad.slice(0, 10) };
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const z = {};
  // e1: 探索の lib の零試験 8 を呼ぶ(並べ方 'old' は第358便y の箱と bit で同じ・'old' の位置は〔第356便i〕の初めの位置と bit で同じ・'fix' は層が重ならない ほか)
  z.e1 = X.pureGates(X.pureScenes());
  // e2: この lib の並べ方を直さない口(lattice 'old')は、探索の lib の第358便y の 1 点の口 pointY と bit で同じ(三次元・二次元・(T)・(T+S1)・種 1)
  z.e2 = [[3, 27], [2, 25]].flatMap(([Dm, N]) => [T0, TS1].map((spec) => { const a = X.pointX(Dm, spec, DECL.rho[Dm], 1, { N, k: 1, lattice: 'old' }), b = Y.pointY(Dm, spec, DECL.rho[Dm], 1, { N, k: 1 }); return a.P === b.P && a.Psigned === b.Psigned && a.PCS === b.PCS && a.cross === b.cross; }));
  // e3: 'fix' と 'old' は位置だけが違う: (T) の箱の (ア) ÷ (イ) は 1 の近く(面の格子の離散の内)・(T+S1) で点の数が違う
  z.e3 = [[3, 27], [2, 25]].map(([Dm, N]) => { const f = X.pointX(Dm, T0, DECL.rho[Dm], 1, { N, k: 0, lattice: 'fix' }), o = X.pointX(Dm, TS1, DECL.rho[Dm], 1, { N, k: 0, lattice: 'old' }), g = X.pointX(Dm, TS1, DECL.rho[Dm], 1, { N, k: 0, lattice: 'fix' }); return { kin: f.P / f.Pkin, diffPos: o.P !== g.P }; });
  // e4: まとめの口(合成の入力): 比 1 の入力で比は丁度 1・幅 0・幅の内/外の印の向き・標準誤差の式
  { const pt = (P, Ps, PCS, Pkin) => ({ P, Psigned: Ps, PCS, Pkin, L: 4, gate: { dKE: 0, dT: 0, dEs: 0 } }), Pm = {};
    for (const lat of ['fix', 'old']) for (const k of DECL.seedK) for (const [Dm, N] of DECL.lat) { Pm[key(Dm, N, 'T', lat, k)] = pt(2, 2, 2, 2); Pm[key(Dm, N, 'S1', lat, k)] = pt(2 * (1 + 0.01 * k + (lat === 'fix' ? 0 : 0.1)), 2, 2, 2); }
    for (const [Dm, N] of DECL.lat) if (N === 64) { Pm[key(Dm, N, 'T', 'fix', 0, '/h2')] = pt(2, 2, 2, 2); Pm[key(Dm, N, 'S1', 'fix', 0, '/h2')] = pt(2, 2, 2, 2); }
    const rows = latRows(Pm); z.e4 = { S1: rows[0].fix.S.mean, halfS: rows[0].fix.S.half, A: rows[0].fix.A.mean, halfA: rows[0].fix.A.half, mk: rows[0].diff.A.within, mkS: rows[0].diff.S.within, se: se([1, 2, 3]), ex: rows[0].excessTimesL }; }
  // e5: 冪の口(合成の入力): P ∝ ρ^1.25 の点から箱の冪 1.25 を返す(H.slope —— 対数の傾き)・窓の印
  { const xs = [0.02, 0.08, 0.32]; z.e5 = { a: H.slope(xs, xs.map((x) => 3 * Math.pow(x, 1.25))), win1: inW(1.0), win2: inW(1.25) }; }
  // e6: 壁の箱の 1 点: 圧力 = 壁に入る率 × 1 回あたりの力積(恒等式は探索の lib の零試験 q6)・(T) の運ばれて入った割合は 0・定めた手順(同じ入力で同じ数)
  { const a = X.pointW('wall', TS1, 0.08, 1, { N: 27, k: 1 }), b = X.pointW('wall', TS1, 0.08, 1, { N: 27, k: 1 }), t = X.pointW('wall', T0, 0.08, 1, { N: 27, k: 1 }); z.e6 = { same: a.P === b.P && a.rateEnter === b.rateEnter, carT: t.carriedFrac, pos: a.P > 0 }; }
  // e7: 熱の門の口: 0 でない動きを 1 つ混ぜると落ちる
  { const ok = { a: { gate: { dKE: 0, dT: 0, dEs: 0 } } }, bad = { a: { gate: { dKE: 0, dT: 1e-15, dEs: 0 } } }; z.e7 = { ok: heatGate({ x: ok }).noHeat, bad: heatGate({ x: bad }).noHeat }; }
  // e8: 宣言の表の大きさ(器が数える点の数)
  z.e8 = { lat: DECL.lat.length * DECL.seedK.length * 4 + 4, wallN: DECL.wallN.slice(), pow3: DECL.pow3.length * (DECL.seedK.length + 2) };
  return z;
}
export function pureGates(z) {
  return {
    e1_explorationZero: Object.keys(z.e1).length === 8 && Object.values(z.e1).every(Boolean),
    e2_oldIsY: z.e2.length === 4 && z.e2.every(Boolean),
    e3_fixOnlyPos: z.e3.every((r) => Math.abs(r.kin - 1) <= X.DECL.zeroTol && r.diffPos),
    e4_sumPure: z.e4.S1 === 1 && z.e4.halfS === 0 && Math.abs(z.e4.A - 1.01) <= 1e-12 && Math.abs(z.e4.halfA - 0.01) <= 1e-12 && z.e4.mk === '幅の外' && z.e4.mkS === '幅の内' && Math.abs(z.e4.se - Math.sqrt(1 / 3)) <= 1e-9 && Math.abs(z.e4.ex - 0.04) <= 1e-9,
    e5_slope: Math.abs(z.e5.a - 1.25) <= 1e-12 && z.e5.win1 && !z.e5.win2,
    e6_wallPoint: z.e6.same && z.e6.carT === 0 && z.e6.pos,
    e7_heatGate: z.e7.ok === true && z.e7.bad === false,
    e8_decl: z.e8.lat === 40 && z.e8.wallN.join() === '64,216' && z.e8.pow3 === 10,
  };
}
