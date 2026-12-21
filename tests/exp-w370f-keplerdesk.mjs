// 第370便f(統括の検証項目 R580): **周期と長半径の関係の机の器**(tests だけ —— アプリは変えない)
//   (段 keplerdesk-370f —— 正本 tests/out/keplerdesk-w370f.json)。**診断だけ** —— 状態の札(周期と長半径の関係は、立っていない)・エンジン・受理器・内蔵の本・在位の正本は変えない。
// ■ 何をするか(一次・試験粒子・太陽は止まっている)
//   平均運動² × 長半径³ ÷ GM − 1 = k × GM ÷(c² × 長半径)と置いた係数 k の、束縛の楕円での一次の式 k = [Λ + μ + e²(2B + μ)] ÷ (1 − e²) を、
//   今の在位の計算の組 (Λ, B, μ) = (−14, 10, 0)(並進引きずりの取り分 10ψ と局所重力・次数 2)と、1PN(等方の座標)の組 (−4, 4, 1)で数える。
//   t1 係数の差 Δk を、e = 0, 0.07, …, 0.98 の 15 点で、整数の分数(BigInt)で厳密に。分子の差 = −11 + 11 e² = −11 (1 − e²)。
//   t2 水星の e で k・内訳(局所重力の分 −4 ÷ (1 − e²)・並進引きずりの分 (−10 + 20 e²) ÷ (1 − e²))。
//   t3 円の極限と離心率: 並進引きずりの分 対 1PN の速さの項 (1 + 9 e²) ÷ (1 − e²)(e = 0・0.01・水星・0.5)。
//   t4 長半径の差(同じ周期・同じ GM): Δa = Δk × GM ÷ (3 c²)・外合の片道 2 |Δa|・往復の時間 4 |Δa| ÷ c・内合は 0。
//   t5 模した測距: 円軌道・同じ恒星周期・地球から火星・金星・水星への距離を、日心の角 φ の全部(等しい重み・等分 16384・端の重なりなし)で。
//      対象を順に増やし、毎回 GM を 1 つだけ決め直して(δa = (δGM ÷ (3 GM)) × a —— 集まり全体の二乗の和を最小に)、集まり全体の二乗平均の根。
//      比べる列: 惑星 1 つだけで決め直した時(金星・水星)。決め直す前の二乗平均の根。
//   t6 零試験(今の組 = 1PN の組で Δk・Δa・二乗平均の根が 0)・否定の対照(B を 10 → 9 にした組では Δk が e に依る)。
//   t7 公開の文書の在位の字(〔第368便c〕の〈周期と長半径の関係〉の段)の数と、この器の数の、印字の桁。
// ■ 言わないこと: 周期と長半径の関係が立った/立たない、とは書かない(数えの結果の記録)。暦の要素を全部合わせ直した後に何が残るかは、この器は測らない。
//   測距の数は〈円軌道で、合わせるのは GM だけ〉の条件つきの数。1PN と同じ形の比べる列を〈今の計算〉と書かない。観測の値と照らさない。
// Node だけ・**html を読まない**・ファイルを読まない(入力の定数は、この器の中)・import は来歴と走り直しの lib だけ。乱数は使わない。1 プロセス。
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 本体を第338便c の settleRun で包む。門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1。
// 使い方: node tests/exp-w370f-keplerdesk.mjs   W370F_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w370f-keplerdesk-1';
export const OUT_MAIN = 'tests/out/keplerdesk-w370f.json';
export const TARGET = 'tests/exp-w370f-keplerdesk.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

/** 入力の定数(走らせる前に置いた —— 公開の文書の在位の段が使った入力の桁は、公開の木に記録が無い) */
export const INPUT = Object.freeze({
  GM: 1.32712440018e20, c: 299792458, AU: 149597870700,
  aAU: Object.freeze({ mars: 1.523679, venus: 0.723332, mercury: 0.387098 }), eMercury: 0.20563593, nPhi: 16384,
  NOW: Object.freeze({ L: -14, B: 10, mu: 0 }), PN: Object.freeze({ L: -4, B: 4, mu: 1 }), NEG: Object.freeze({ L: -14, B: 9, mu: 0 }),
  eGrid: Object.freeze({ from: 0, step: 7, below: 100, den: 100 }), eTable: Object.freeze([0, 0.01, 0.20563593, 0.5]),
  sets: Object.freeze([['mars'], ['mars', 'venus'], ['mars', 'venus', 'mercury']]), singles: Object.freeze(['venus', 'mercury']),
});
/** 宣言(走らせる前に置いた幅 —— 前に数えた数の印字の最後の桁の半分。[0] = その印字の値・[1] = 幅) */
export const DECL = Object.freeze({
  dkExact: '15 点の全部で、Δk = −11 ちょうど(整数の分数で等しい)',
  mercury: Object.freeze({ kNow: [-13.73508, 5e-6], kPN: [-2.73508, 5e-6], dk: [-11.00000, 5e-6], local: [-4.1766, 5e-5], transl: [-9.5585, 5e-5] }),
  limit: Object.freeze([[-10.0000, 1.0000], [-9.9990, 1.0010], [-9.5585, 1.4415], [-6.6667, 4.3333]]), limitH: 5e-5,
  length: Object.freeze({ rgM: [1476.625, 5e-4], daKm: [-5.414, 5e-4], conjKm: [10.829, 5e-4], rtUs: [72.24, 5e-3] }),
  ranging: Object.freeze([
    Object.freeze({ rmsKm: [0.829993, 5e-7], dmu: [8.24944e-08, 5e-13], rawKm: [7.5431, 5e-5] }),
    Object.freeze({ rmsKm: [1.622880, 5e-7], dmu: [9.51797e-08, 5e-13], rawKm: [7.5632, 5e-5] }),
    Object.freeze({ rmsKm: [2.024852, 5e-7], dmu: [1.02047e-07, 5e-13], rawKm: [7.4728, 5e-5] }),
  ]),
  singles: Object.freeze({ venus: [0.5926, 5e-5], mercury: [2.0177, 5e-5] }),
  why: '幅は、前に数えた数の印字の最後の桁の半分(印字の桁で合う事を見る)。〈立つ/立たない〉は門にしない',
});
/** 公開の文書の在位の字(〔第368便c〕の〈周期と長半径の関係〉の段)—— 字と、印字の桁(小数の桁) */
export const PRINTED = Object.freeze([
  ['円軌道の式の k(今の計算)', '−14', 0], ['円軌道の k(1PN)', '−3', 0], ['水星の k(1PN)', '−2.74', 2], ['係数の差', '−11', 0],
  // 第372便H: 前の名 並進引きずり —— 2026-12-14 の改名(在位の字の表の名と、記録の名 2 つ —— 数と桁は変えない)
  ['局所重力の分', '−4.18', 2], ['運動引きずりの分', '−9.56', 2], ['円の極限の運動引きずり', '−10', 0], ['円の極限の 1PN の速さの項', '+1', 0],
  ['長半径の差(km)', '5.4', 1], ['外合の片道の差(km)', '10.8', 1], ['往復の時間(マイクロ秒)', '72', 0], ['二乗平均の根の下の端(km)', '0.8', 1], ['二乗平均の根の上の端(km)', '2.0', 1],
]);
/** この器の式からは出ない在位の字(記録だけ —— 門にしない) */
export const NOT_HERE = Object.freeze([
  Object.freeze({ what: '水星の k −13.73(在位の字 —— 水星のサンプルを、エンジンそのもので測った値)', why: 'この器は一次の式の値だけを数える(エンジンを走らせない)。式の値は −13.73508 で、小数 2 桁の印字は −13.74 —— 在位の印字 −13.73 と最後の桁で違う。k は e だけに依るので、入力の組の違いではない(別の量)' }),
  Object.freeze({ what: '近点から近点の周期で取った k の −20 対 −9(在位の字)', why: 'この器の式は恒星の周期の k だけ(近点から近点の周期への置き換えの式を、この器は持たない —— 新しい式を足さない)' }),
  Object.freeze({ what: '連星の 2 つの置き方の k と近点(等質量・離心率 0.2)', why: '試験粒子の式だけ(2 体の質量の比の項を、この器は持たない)' }),
  Object.freeze({ what: '比べる形の規則を光に当てた曲がり', why: '光の則を、この器は持たない' }),
]);
export const NOT_CLAIM = Object.freeze([
  '周期と長半径の関係が立った/立たない、とは書かない(状態の札は、立っていない、のまま —— 数えの結果の記録)',
  '暦の要素を全部合わせ直した後に何が残るかは、この器は測らない',
  '測距の数は、円軌道で、合わせるのは GM だけ、の条件つきの数(実の測距の残りとは、比べる条件が違う)',
  '1PN と同じ形の比べる列を、今の計算とは書かない・観測の値と照らさない']);

/* ───── 整数の分数(BigInt)───── */
const gcd = (a, b) => { a = a < 0n ? -a : a; b = b < 0n ? -b : b; while (b) { [a, b] = [b, a % b]; } return a; };
const fr = (n, d = 1n) => { if (d < 0n) { n = -n; d = -d; } const g = gcd(n, d) || 1n; return [n / g, d / g]; };
const fadd = (x, y) => fr(x[0] * y[1] + y[0] * x[1], x[1] * y[1]);
const fsub = (x, y) => fr(x[0] * y[1] - y[0] * x[1], x[1] * y[1]);
const fmul = (x, y) => fr(x[0] * y[0], x[1] * y[1]);
const fdiv = (x, y) => fr(x[0] * y[1], x[1] * y[0]);
const fstr = (x) => x[0] + '/' + x[1];
/** k の一次の式(整数の分数) */
export function kFrac(P, e2) { const L = fr(BigInt(P.L)), B = fr(BigInt(P.B)), mu = fr(BigInt(P.mu)); return fdiv(fadd(fadd(L, mu), fmul(e2, fadd(fmul(fr(2n), B), mu))), fsub(fr(1n), e2)); }
/** k の一次の式(浮動小数) */
export const kOf = (P, e2) => (P.L + P.mu + e2 * (2 * P.B + P.mu)) / (1 - e2);
function dkGrid(A, B) {
  const g = INPUT.eGrid, rows = [];
  for (let num = g.from; num < g.below; num += g.step) {
    const e2 = fmul(fr(BigInt(num), BigInt(g.den)), fr(BigInt(num), BigInt(g.den)));
    const d = fsub(kFrac(A, e2), kFrac(B, e2));
    rows.push({ e: num / g.den, dk: fstr(d), isMinus11: d[0] === -11n && d[1] === 1n, isZero: d[0] === 0n });
  }
  return rows;
}
/** 模した測距(円軌道・同じ恒星周期)。D = 長半径の一定の差の大きさ [m]。names = 対象。fit = GM を決め直すか */
function ranging(D, names, fit) {
  const A = INPUT.AU, N = INPUT.nPhi, B = names.map((n) => INPUT.aAU[n] * INPUT.AU);
  const x = fit ? D * B.reduce((s, b) => s + (A + b), 0) / B.reduce((s, b) => s + (A * A + b * b), 0) : 0;
  let s = 0, cnt = 0;
  for (const b of B) for (let i = 0; i < N; i++) {
    const ph = 2 * Math.PI * i / N, r = Math.sqrt(A * A + b * b - 2 * A * b * Math.cos(ph));
    const dr = x * r - D * (A + b) * (1 - Math.cos(ph)) / r;
    s += dr * dr; cnt++;
  }
  return { dmu: 3 * x, rmsKm: Math.sqrt(s / cnt) / 1e3 };
}
function lengthOf(dk) {
  const rg = INPUT.GM / INPUT.c ** 2, da = dk * rg / 3, D = Math.abs(da);
  return { rgM: rg, daKm: da / 1e3, conjKm: 2 * D / 1e3, rtUs: 4 * D / INPUT.c * 1e6, infKm: 0, ratioOverRg: da / rg, D };
}
const within = (x, vh) => Math.abs(x - vh[0]) <= vh[1];
const roundTo = (x, d) => { const f = 10 ** d; return Math.round(Math.abs(x) * f) / f * Math.sign(x); };
const numOf = (s) => Number(String(s).replace('−', '-').replace('+', ''));

/** 本体(純関数 —— ファイルを読まない) */
export function runAll() {
  const NOW = INPUT.NOW, PN = INPUT.PN;
  // t1
  const grid = dkGrid(NOW, PN);
  const numerDiff = '(Λ + μ の差 ' + ((NOW.L + NOW.mu) - (PN.L + PN.mu)) + ') + e² × (2B + μ の差 ' + ((2 * NOW.B + NOW.mu) - (2 * PN.B + PN.mu)) + ')';
  // t2
  const e2m = INPUT.eMercury ** 2;
  const mercury = { e: INPUT.eMercury, kNow: kOf(NOW, e2m), kPN: kOf(PN, e2m), dk: kOf(NOW, e2m) - kOf(PN, e2m), local: -4 / (1 - e2m), transl: (-10 + 20 * e2m) / (1 - e2m) };
  // t3
  const limit = INPUT.eTable.map((e) => { const q = e * e; return { e, transl: (-10 + 20 * q) / (1 - q), pnSpeed: (1 + 9 * q) / (1 - q) }; });
  // t4
  const Lg = lengthOf(-11);
  const length = { rgM: Lg.rgM, daKm: Lg.daKm, conjKm: Lg.conjKm, rtUs: Lg.rtUs, infKm: Lg.infKm, ratioOverRg: Lg.ratioOverRg };
  // t5
  const rangingRows = INPUT.sets.map((names) => { const f = ranging(Lg.D, names, true), r = ranging(Lg.D, names, false); return { names: names.join('+'), dmu: f.dmu, rmsKm: f.rmsKm, rawKm: r.rmsKm }; });
  const singles = INPUT.singles.map((n) => ({ name: n, rmsKm: ranging(Lg.D, [n], true).rmsKm }));
  // t6
  const zGrid = dkGrid(NOW, NOW), zL = lengthOf(0), zR = INPUT.sets.map((names) => ranging(zL.D, names, true).rmsKm);
  const zero = { dkAllZero: zGrid.every((r) => r.isZero), daKm: zL.daKm, rmsKm: zR };
  const negGrid = dkGrid(INPUT.NEG, PN), neg = { notMinus11: negGrid.filter((r) => !r.isMinus11).length, dkAt0: negGrid[0].dk, dkAt098: negGrid[negGrid.length - 1].dk };
  // t7
  const ours = {
    '円軌道の式の k(今の計算)': kOf(NOW, 0), '円軌道の k(1PN)': kOf(PN, 0), '水星の k(1PN)': mercury.kPN, '係数の差': mercury.dk, '局所重力の分': mercury.local, '運動引きずりの分': mercury.transl,
    '円の極限の運動引きずり': limit[0].transl, '円の極限の 1PN の速さの項': limit[0].pnSpeed, '長半径の差(km)': Math.abs(length.daKm), '外合の片道の差(km)': length.conjKm, '往復の時間(マイクロ秒)': length.rtUs,
    '二乗平均の根の下の端(km)': Math.min(...rangingRows.map((r) => r.rmsKm)), '二乗平均の根の上の端(km)': Math.max(...rangingRows.map((r) => r.rmsKm)),
  };
  const printed = PRINTED.map(([nm, s, d]) => { const v = ours[nm], r = roundTo(v, d); return { name: nm, printed: s, digits: d, value: v, rounded: r, sameAtPrinted: Math.abs(r - numOf(s)) < 1e-9 }; });
  const engineK = { printed: '−13.73', formulaRounded2: roundTo(mercury.kNow, 2), sameAtPrinted: Math.abs(roundTo(mercury.kNow, 2) - (-13.73)) < 1e-9 };
  const J = { grid, numerDiff, mercury, limit, length, ranging: rangingRows, singles, zero, neg, printed, engineK };
  J.gates = gatesOf(J);
  J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
/** 門(宣言の幅・零試験・否定の対照・在位の字の印字の桁)—— 〈立つ/立たない〉は門にしない */
export function gatesOf(J) {
  const D = DECL;
  return {
    dkExact15: J.grid.length === 15 && J.grid.every((r) => r.isMinus11),
    mercury5: Object.keys(D.mercury).every((k) => within(J.mercury[k], D.mercury[k])),
    limit4: J.limit.length === 4 && J.limit.every((r, i) => within(r.transl, [D.limit[i][0], D.limitH]) && within(r.pnSpeed, [D.limit[i][1], D.limitH])),
    length: Object.keys(D.length).every((k) => within(J.length[k], D.length[k])) && J.length.infKm === 0,
    ranging6: J.ranging.length === 3 && J.ranging.every((r, i) => within(r.rmsKm, D.ranging[i].rmsKm) && within(r.dmu, D.ranging[i].dmu) && within(r.rawKm, D.ranging[i].rawKm)),
    singles4: J.singles.length === 2 && J.singles.every((r) => within(r.rmsKm, D.singles[r.name])),
    zero: J.zero.dkAllZero === true && J.zero.daKm === 0 && J.zero.rmsKm.every((v) => v === 0),
    negControl: J.neg.notMinus11 >= 1,
    printedDigits: J.printed.length === PRINTED.length && J.printed.every((r) => r.sameAtPrinted),
    finite: [J.mercury, J.length].every((o) => Object.values(o).every((v) => typeof v !== 'number' || Number.isFinite(v))) && J.ranging.every((r) => Number.isFinite(r.rmsKm)),
  };
}
export const CODE = ['tests/exp-w370f-keplerdesk.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W370F_OUT ? (path.isAbsolute(process.env.W370F_OUT) ? process.env.W370F_OUT : path.join(ROOT, process.env.W370F_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第370便f keplerdesk(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const St = settleRun(() => runAll());
  const R = St.value; R.gates = gatesOf(R); R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET, ruling: '統括の検証項目 R580', input: INPUT, decl: DECL, printedDecl: PRINTED, notHere: NOT_HERE, notClaim: NOT_CLAIM, ...R };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第370便f', target: TARGET, code: CODE, inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'keplerdesk', engine: 'Node(html を読まない —— 純関数の式と、整数の分数)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第370便f keplerdesk: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
