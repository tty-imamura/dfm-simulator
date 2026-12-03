// w358bv: 混ぜた形の 2 つの点(ヘリウム (冪 9.5・割合 1)・水素 (冪 11・割合 0.25))で、点の選びに使っていない「残りの行」を数える口。診断だけ。箱は数えない。
//   前の lib(tests/lib-w358bu-frac.mjs・lib-w358bt-between.mjs ほか)を import して口を借り、本文は変えない。ファイルを読まない(読むのは器)。
//   乱数は使わない(水素の粘性の向きの表は、前の lib の種つきの表 —— tableG の既定の種のまま)。
//
// ■ この lib の数は、全部「後から足した点」(2 つの点は、鍵の行を見た後に選んだ点)。選んだ後の、残りの行での並べ。どの点が良い、とは書かない。
// ■ 点(走行の前に固定 —— 当てた数は動かさない・当て直さない):
//     ヘリウム = (9.5, 1)(当てた数 = tests/out/frac-358bu-HEROWS-nu9.5-a1.json の /P)
//     水素     = (11, 0.25)(当てた数 = tests/out/between-358bt-HROWS-nu11-a0.25.json の /P)
//   時間が在れば(この順): (ア) 水素を (9.5, 1)(tests/out/frac-358bu-HROWS-nu9.5-a1.json の /P)・ヘリウムを (11, 0.25)
//   (tests/out/between-358bt-HEROWS-nu11-a0.25.json の /P)/(イ) ヘリウムの (9.25, 1)(tests/out/frac-358bu-HEROWS-nu9.25-a1.json の /P)。
// ■ 見る決め(線は 1 つ・動かさない・比べは ≤): 残りの行ごとに |差| ≤ 1.1 × min(|主の候補の差|, |9 乗 + 6 乗の列の差|) なら「内」。
//   2 つの形の差は、器が正本と記録から読んだ数そのまま(丸めない)。あわせて、行ごとに「どちらよりも近い/片方より近い/どちらよりも遠い」(比べは <)。
//   気体ごとに「内の行の数 / 残りの行の数」をそのまま書く(点数にしない)。
// ■ 差の作り: 押しの外れ = 数えた数 − 与えられた値(cm³/mol)/粘性 = 100 × (数えた数 ÷ 与えられた値 − 1)(%)/
//   粘性の温度への依り方 = 4 点(100・200・300・500 K)の ln η の傾き − 与えられた値/自己拡散 × 密度 ÷ 粘性 = 数えた数 − 与えられた値。
// ■ ヘリウムの口(前の lib のまま): 低い温度の B(5・10・15・20・23・24 K)は 50 K の e^{−30} の偶の l の表・束縛の項(boundMatch2)/
//   高い温度の B(100〜500 K)は 500 K の e^{−30} の偶の l の表・束縛の項/粘性・依り方・自己拡散 × 密度 ÷ 粘性は tests/lib-w361a-r96he.mjs の etaRows。
// ■ 水素の口(前の lib のまま): 113.15 K 以下 = 道 D2(基底 パラ j 0, 2/オルト j 1, 3・パラ水素 = パラ–パラの組)/198.15 K 以上 = 道 A(古典と回転 8x8・量子の差 2x2・
//   位相の表の端 500 K)/粘性 = 向きで均した ū(R) の位相のずれ・区別できる粒の量子の断面積(R_m 4・k の上の端 500 K の因子 32)。
//   混ぜた形の向きの表は、基だけの形(mixForm0 —— 掛ける数 1・1)で作り、掛ける数 E′・C′ で足す(道 D2 の表と同じ作り)。
export const LIB_VERSION = 'w358bv-rest-lib-1';
import * as U from './lib-w358bu-frac.mjs';
const { B, X, S, J, L, Q, F, V, toT, K } = U;
export { U, B, X, S, J, L, Q, F, V, toT, K };

export const LABEL = '後から足した点';
export const FACTOR = 1.1;

/** 点(走行の前に固定)—— src は当てた数を読む正本(/P)*/
export const POINTS = Object.freeze({
  he: Object.freeze({ nu: 9.5, a: 1, src: 'tests/out/frac-358bu-HEROWS-nu9.5-a1.json' }),
  h: Object.freeze({ nu: 11, a: 0.25, src: 'tests/out/between-358bt-HROWS-nu11-a0.25.json' }),
  // 時間が在れば(この順)
  hA: Object.freeze({ nu: 9.5, a: 1, src: 'tests/out/frac-358bu-HROWS-nu9.5-a1.json', extra: '(ア)' }),
  heA: Object.freeze({ nu: 11, a: 0.25, src: 'tests/out/between-358bt-HEROWS-nu11-a0.25.json', extra: '(ア)' }),
  heB: Object.freeze({ nu: 9.25, a: 1, src: 'tests/out/frac-358bu-HEROWS-nu9.25-a1.json', extra: '(イ)' }),
});

/** ヘリウムの残りの行(15 行 —— 走行の前に固定。鍵の 4 行〔5・10 K・粘性 300 K・依り方〕は除く)。
 *  与えられた値は、押しの外れは値 1(計算値)・15 K だけ値 2(値 1 が無い)/粘性は計算値/自己拡散 × 密度 ÷ 粘性は 2 つの値を 2 行に(幅にしない)。
 *  どの行にも、幅は表に無い。near は「的(23.2 K の 0・293.153 K)のすぐ近くの行」の札(見る所 —— 行は外さない)。*/
export const HE_REST = Object.freeze([
  { id: 'He-B15', qty: 'B', K: 15, given: -9.49, gsrc: '値 2', width: null },
  { id: 'He-B20', qty: 'B', K: 20, given: -2.842, gsrc: '値 1', width: null },
  { id: 'He-B23', qty: 'B', K: 23, given: -0.227, gsrc: '値 1', width: null, near: '的 23.2 K のすぐ近く' },
  { id: 'He-B24', qty: 'B', K: 24, given: 0.494, gsrc: '値 1', width: null, near: '的 23.2 K のすぐ近く' },
  { id: 'He-B100', qty: 'B', K: 100, given: 11.64, gsrc: '値 1', width: null },
  { id: 'He-B200', qty: 'B', K: 200, given: 12.14, gsrc: '値 1', width: null },
  { id: 'He-B300', qty: 'B', K: 300, given: 11.799, gsrc: '値 1', width: null, near: '的 293.153 K の近く' },
  { id: 'He-B400', qty: 'B', K: 400, given: 11.383, gsrc: '値 1', width: null },
  { id: 'He-B500', qty: 'B', K: 500, given: 10.991, gsrc: '値 1', width: null },
  { id: 'He-eta100', qty: 'eta', K: 100, given: 9.558, gsrc: '計算値', width: null },
  { id: 'He-eta200', qty: 'eta', K: 200, given: 15.137, gsrc: '計算値', width: null },
  { id: 'He-eta400', qty: 'eta', K: 400, given: 24.272, gsrc: '計算値', width: null },
  { id: 'He-eta500', qty: 'eta', K: 500, given: 28.344, gsrc: '計算値', width: null },
  { id: 'He-rDe-1', qty: 'rDe', K: 300, given: 1.388, gsrc: 'D の計算値と η から', width: null },
  { id: 'He-rDe-2', qty: 'rDe', K: 300, given: 1.45, gsrc: 'D の測定の当てはめから', width: null },
].map(Object.freeze));
/** ヘリウムの鍵の 4 行(零試験 z3 の比べ・点の選びに使った行)*/
export const HE_KEY_K = Object.freeze([5, 10]);

/** 水素の残りの行(13 行 —— 走行の前に固定。的の 98.15・298.15 K と、鍵の 50 K・500 K・パラ 50 K は除く)。
 *  200 K は、組成を分けない計算値 10.99 ± 0.16 の行(198.15 K の測定 10.99 は、幅の無い同じ値 —— 下の LOOK に、内・外を数えない見る所として並べる)。
 *  パラ水素は、パラ–パラの組 − 採る数(80 K の採る数 −9.88。別の写しの値 −10.42 は使わない)。粘性の依り方の与えられた値は 0.6999。*/
export const H_REST = Object.freeze([
  { id: 'H-B75', qty: 'B', route: 'D2', K: 75, given: -12.2, gsrc: '通常の水素・計算値(k = 2)', width: 0.3 },
  { id: 'H-B100', qty: 'B', route: 'D2', K: 100, given: -2.3, gsrc: '通常の水素・計算値(k = 2)', width: 0.3 },
  { id: 'H-B113.15', qty: 'B', route: 'D2', K: 113.15, given: 0.28, gsrc: '通常の水素・密度の測定から', width: null },
  { id: 'H-B200', qty: 'B', route: 'A', K: 200, given: 10.99, gsrc: '組成を分けない計算値', width: 0.16 },
  { id: 'H-B400', qty: 'B', route: 'A', K: 400, given: 15.69, gsrc: '組成を分けない計算値', width: 0.09 },
  { id: 'H-pp80', qty: 'pp', route: 'D2', K: 80, given: -9.88, gsrc: 'パラ水素・採る数', width: null },
  { id: 'H-pp100', qty: 'pp', route: 'D2', K: 100, given: -2.52, gsrc: 'パラ水素', width: null },
  { id: 'H-eta100', qty: 'eta', K: 100, given: 4.134, gsrc: '通常の水素', width: null },
  { id: 'H-eta200', qty: 'eta', K: 200, given: 6.758, gsrc: '通常の水素', width: null },
  { id: 'H-eta300', qty: 'eta', K: 300, given: 8.946, gsrc: '通常の水素', width: null },
  { id: 'H-eta400', qty: 'eta', K: 400, given: 10.919, gsrc: '通常の水素', width: null },
  { id: 'H-eta500', qty: 'eta', K: 500, given: 12.757, gsrc: '通常の水素', width: null },
  { id: 'H-slope', qty: 'slope', K: null, given: 0.6999, gsrc: '4 点の ln η の傾き', width: null },
].map(Object.freeze));
/** 見る所(内・外を数えない —— 行の数に入れない)*/
export const H_LOOK = Object.freeze([Object.freeze({ id: 'H-B198.15', qty: 'B', route: 'A', K: 198.15, given: 10.99, gsrc: '通常の水素・密度の測定から', width: null, look: true })]);

/** 差(数えた数 − 与えられた値。粘性は %)*/
export function diffOf(row, x) {
  if (x === null || x === undefined || !Number.isFinite(x)) return null;
  return row.qty === 'eta' ? 100 * (x / row.given - 1) : x - row.given;
}
/** 行の判定: 1.1 倍の線と、どちらより近いか */
export function verdict(d, dMain, d96) {
  if (d === null || !Number.isFinite(d)) return { inside: null, near: '数えられない' };
  const aM = Math.abs(dMain), a9 = Math.abs(d96), lim = FACTOR * Math.min(aM, a9), a = Math.abs(d);
  const nM = a < aM, n9 = a < a9;
  return { limit: lim, ratio: lim > 0 ? a / lim : Infinity, inside: a <= lim,
    near: nM && n9 ? 'どちらよりも近い' : (nM ? '片方より近い(主の候補より近い)' : (n9 ? '片方より近い(9 乗 + 6 乗の列より近い)' : 'どちらよりも遠い')) };
}

/* ───────── ヘリウムの残りの行の数(前の lib の口)───────── */
export function heAll(P) {
  const fm = B.mixForm(P), mHe = B.mHe;
  const tLo = S.tabEven(fm, mHe, S.kmaxAt(B.KLO_ROWS, mHe)), bLo = S.boundEven(fm, tLo);
  const lo = [5, 10, 15, 20, 23, 24].map((Kk) => { const p = S.phaseB(fm, Kk, tLo, bLo); return { K: Kk, B: p.withBound, noBound: p.noBound }; });
  const tHi = S.tabEven(fm, mHe, S.kmaxAt(500, mHe)), bHi = S.boundEven(fm, tHi);
  const hi = [100, 200, 300, 400, 500].map((Kk) => { const p = S.phaseB(fm, Kk, tHi, bHi); return { K: Kk, B: p.withBound, noBound: p.noBound }; });
  return { fm, lo, hi, kmaxLo: tLo.ks[tLo.ks.length - 1], kmaxHi: tHi.ks[tHi.ks.length - 1], boundLo: bLo.map((b) => ({ l: b.l, n: b.n, EK: b.E.map((x) => x * F.UNITS.tau) })) };
}

/* ───────── 水素の粘性(混ぜた形 —— 基だけの形の向きの表 + 掛ける数 E′・C′)───────── */
export function etaHmix(P, Ks = [100, 200, 300, 400, 500], o = {}) {
  const fm = B.mixForm(P), fm0 = B.mixForm0(P), Rm = o.Rm ?? (P.a === 0 ? 4.3 : 4);
  const tab = L.tableG(fm0, { K: 8000, Rmax: Rm }), Sx = J.sphereU(fm, { E: fm.E, c: fm.c }, { Rm, tab }), m = J.mH2;
  const etaU = F.etaUnit('H', F.UNITS.ell, F.UNITS.tau) / Math.sqrt(2.016 / 2);
  const kmax = Math.sqrt(32 * toT(Math.max(...Ks)) / (Q.Q0 / m)), ptab = Q.phaseTable({ ufun: Sx.ufun, rc: Sx.rc }, m, { kmax, parity: 'all' });
  const rows = Ks.map((Kk) => ({ K: Kk, eta: Q.etaQ(toT(Kk), ptab, 'boltz').eta * etaU })), K4 = [100, 200, 300, 500];
  return { Rm, rows, slope: F.slopeLog(K4, K4.map((k) => rows.find((r) => r.K === k).eta)) };
}
