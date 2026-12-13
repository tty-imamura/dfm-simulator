// 第370便a: **論文 2 の 2 つの検査の器** —— (1) 自己を運ぶ式の 2 つの書き方(分子に自分を入れた平均 (A) と、v を分けた形 (B))の差/(2) 天体が 2 つの検査(回る枠と並進の枠)。
//   段 carryforms-370a —— 正本 tests/out/carryforms-w370a.json。原仮定者の文(2026-11-12)「自分自身は分母に入る。分子にも入れた場合と、vとして別途加算した場合が、同じになる想定。vを分けた方がシンプル」
//   ・(2026-12-04)「宇宙に天体が２つしかなかったら、相手が自転しているのか、自分が公転しているのか、区別が付かない」(文の内の 2 節)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib と正本は変えない。新しい力・新しい式を足さない(数えるのは、在る定義の 2 つの書き方の丸めの桁)。
//
// Node だけ・**html を読まない**(純関数 —— import する公開の lib は tests/lib-w335b-carryledger.mjs の carriedVelocity 1 つ。入力のファイルは無い)。1 プロセス。正本は第338便c の settleRun で書く。
//
// ■ 配置の作り方(この器の作り —— 種・群・群の順・組ごとの生成の順・値の幅)
//   乱数: 線形合同法 seed ← (seed × 1103515245 + 12345) mod 2^31・一様の値 = seed ÷ 2^31・種 12345(走りの初めに 1 回だけ置く —— 群をまたいで続けて引く)。
//   ベクトル rv(s) = 成分ごとに (一様 × 2 − 1) × s を x・y・z の順に。重み = 10^(一様 × 6 − 3)(10^−3〜10^3)。
//   群の順: 源の数 N = 1・2・3 の外の輪 × 背景 なし(0)/あり(1)の内の輪 —— N1 なし・N1 あり・N2 なし・N2 あり・N3 なし・N3 あり。群ごとに 2000 組(全部で 12 000 組)。
//   組ごとの生成の順: 受け手の位置 p_i = rv(10) → 受け手の速度 v_i = rv(3) → 自分の重み W_s → 背景の重み W_0(背景ありの群だけ引く —— なしの群は 0 で、乱数を引かない)
//     → 背景の速度 v_bg = rv(3)(どちらの群も引く)→ 源ごとに(j = 1..N): 位置 p_j = rv(10) → 速度 v_j = rv(3) → 自転 s_j = rv(0.5) → 重み W_j。
//   源の座標の速度 C_j = v_j + s_j × (p_i − p_j)(半径を見ない)。
//   2 つの書き方: (A) = (W_s v_i + W_0 v_bg + Σ W_j C_j) ÷ W・(B) = v_i + (W_0 (v_bg − v_i) + Σ W_j (C_j − v_i)) ÷ W・W = W_s + W_0 + Σ W_j。
//   尺度 = max_j |C_j − v_i|(背景ありは |v_bg − v_i| も max に)。差 = |A − B| ÷ 尺度 の、群ごとの最大。
//   否定の対照(恒等が〈何でも通る〉でない事): (C) = v_i + (W_0 v_bg + Σ W_j C_j) ÷ W(絶対の速さに v を足す —— 二重)・(D) = v_i + (分子は (B) と同じ) ÷ (W_0 + Σ W_j)(分母から自分を外す)・
//     (E) = v_i + Σ W_j (C_j − v_i) ÷ W(背景を分母にだけ —— 背景ありの群だけ)。どれも (B) との差 ÷ 尺度。
//   (b) の列: 同じ組で、公開の lib の carriedVelocity の U と direct を作り、U − (B)・direct − (A)・U − direct を ÷ 尺度 で。
//   玩具(重力なし・2 体): 受け手は原点から静止・源は (5, 0, 0) から速度 (0, 1, 0)・自分の重み 1・源の重み 50 ÷ 距離・刻み 0.01 × 1000 步。
//     運び方 2 つ: 分ける(位置 += (v + u) h —— v は触らない)/上書き(v ← v + u・位置 += v h)。u = (v_src − v) × W_src ÷ (1 + W_src)。差 = 位置の差の大きさ。
//   天体が 2 つ: A は原点で自転 Ω ẑ・B は (r, 0, 0)(r = r/R = 1・10・100・1000 —— 長さは A の引きずりの半径 R を 1 に)。A の重み 1/x(B から見た源)・B の自分の重み 1.5。
//     枠 1(慣性の枠): v_B = 0・A の座標の速度 C = f (Ω × p_B)(f = 自転の写りの核 —— 主は 1)。枠 2(A と一緒に回る枠): A の自転 0・v′_B = −Ω × p_B・背景も −Ω × p_B。
//     枠 2 で作った U′ に Ω × p_B を足して枠 1 へ戻し、枠 1 の U との差 ÷ (Ω r)。列: 定義(自分の重み 0)・(B)・(C)・背景を分母にだけ・背景を分子と分母に・核 (R/(R + x))^2・核 R²/(5 x²)。
//     足した場合(主の 4 配置とは別の欄): Ω 0.03・0.3・3 × 自分の重み 0.5・1.5・5 × 4 配置の (B) の回る枠と、並進の枠(枠 2 が一定の速度 V = (0.7, −0.4, 0.2) で動く —— U′ に V を足して戻す・尺度 max(Ω r, |V|))。
// ■ 宣言(走らせる前に置いた —— DECL。結果を見て変えない)
//   ① 組の数 = 12 000 ② 6 群とも差の最大 ≤ 1e-12 ③ (C)・(D) の群ごとの最大 ≥ 0.5 ④ 玩具の差 > 0.5 ⑤ 天体が 2 つ: (B) ≤ 1e-12・定義の列 = 0・(C) = 1/(1 + 1.5 x) と相対 1e-12
//   ⑤′ 足した場合の (B) ≤ 1e-12 ⑥ 走らせ直し(settleRun の照合)⑦ (b) の列 ≤ 1e-12。どの数が〈立つ〉かは合格の条件にしない —— 差の最大は恒等式の丸めの桁の記録(全桁)。
// ■ 言わないこと: 2 つの書き方の一致は定義の恒等式(慣性の導出ではない)。丸めの桁の大小で式の採否を言わない。天体が 2 つの回る枠の一致は、この定義の座標の速さの置き方の下の数え(観測との照合ではない)。
// ■ 全桁の記録: 差の最大は丸めの桁の量 —— settleRun は尺度(Math の関数を ±1〜2 ulp ずらした走り直しの差)の 4 倍の内の葉を 0 と書く。生の値は record に全桁で残し、門と summary は生の値で見る。
// 標準の形(二行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む。門が落ちたら終了コード 1・尺度の走り直しで構造が変わる葉が在れば終了コード 1。
// 使い方: node tests/exp-w370a-carryforms.mjs   W370A_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import { carriedVelocity } from './lib-w335b-carryledger.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w370a-carryforms-1';
export const OUT_MAIN = 'tests/out/carryforms-w370a.json';
export const TARGET = 'tests/exp-w370a-carryforms.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const DECL = Object.freeze({
  seed: 12345, lcg: 'seed ← (seed × 1103515245 + 12345) mod 2^31・一様 = seed ÷ 2^31', perGroup: 2000, groups: ['N1_bg0', 'N1_bg1', 'N2_bg0', 'N2_bg1', 'N3_bg0', 'N3_bg1'],
  nPairs: 12000, widthAB: 1e-12, contrastMin: 0.5, toyMin: 0.5, twoBodyWidth: 1e-12, twoBodyCRel: 1e-12, libWidth: 1e-12,
  twoBody: { x: [1, 10, 100, 1000], Om: 0.3, selfW: 1.5, srcW: '1/x' },
  twoBodyExt: { Om: [0.03, 0.3, 3], selfW: [0.5, 1.5, 5], x: [1, 10, 100, 1000], V: [0.7, -0.4, 0.2] },
  toy: { steps: 1000, h: 0.01, pSrc: [5, 0, 0], vSrc: [0, 1, 0], selfW: 1, srcW0: 50 },
});
export const NOT_CLAIM = Object.freeze([
  '2 つの書き方の一致は定義の恒等式 —— 慣性の導出ではない。丸めの桁の大小で式の採否を言わない',
  '天体が 2 つの回る枠の一致は、この定義の座標の速さの置き方の下の数え —— 観測との照合ではない',
  '公開の lib(carriedVelocity)・内蔵の本・エンジン・受理器は変えない']);

const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = (a) => Math.hypot(a[0], a[1], a[2]);

/** 2 つの書き方と否定の対照(式の順は、この器の作りのとおり —— 変えると丸めの桁が変わる) */
export function forms({ vi, Ws, W0, vbg, src }) {
  let SW = Ws + W0, num = add(mul(vi, Ws), mul(vbg, W0)), rel = mul(sub(vbg, vi), W0), absNoSelf = mul(vbg, W0), relNoSelfDen = W0;
  for (const s of src) { SW += s.W; num = add(num, mul(s.C, s.W)); rel = add(rel, mul(sub(s.C, vi), s.W)); absNoSelf = add(absNoSelf, mul(s.C, s.W)); relNoSelfDen += s.W; }
  const A = mul(num, 1 / SW), B = add(vi, mul(rel, 1 / SW));
  const C = add(vi, mul(absNoSelf, 1 / SW));
  const D = add(vi, mul(rel, 1 / relNoSelfDen));
  let relE = [0, 0, 0]; for (const s of src) relE = add(relE, mul(sub(s.C, vi), s.W));
  const E = add(vi, mul(relE, 1 / SW));
  return { A, B, C, D, E };
}
/** (1) 2 つの書き方の差(6 群 × 2000 組)と (b) の列 */
export function pairs() {
  let seed = DECL.seed; const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const rv = (s) => [(rnd() * 2 - 1) * s, (rnd() * 2 - 1) * s, (rnd() * 2 - 1) * s];
  const g = {}; let n = 0;
  for (const N of [1, 2, 3]) for (const bg of [0, 1]) {
    let maxAB = 0, maxC = 0, maxD = 0, maxE = 0, maxLibU = 0, maxLibDirect = 0, maxLibSelf = 0, cnt = 0;
    for (let k = 0; k < DECL.perGroup; k++) {
      const pi = rv(10), vi = rv(3), Ws = Math.pow(10, rnd() * 6 - 3), W0 = bg ? Math.pow(10, rnd() * 6 - 3) : 0, vbg = rv(3);
      const src = []; for (let j = 0; j < N; j++) { const pj = rv(10), vj = rv(3), sj = rv(0.5), W = Math.pow(10, rnd() * 6 - 3); src.push({ W, C: add(vj, cross(sj, sub(pi, pj))) }); }
      let scale = norm(sub(vbg, vi)) * (bg ? 1 : 0); for (const s of src) scale = Math.max(scale, norm(sub(s.C, vi)));
      const f = forms({ vi, Ws, W0, vbg, src });
      maxAB = Math.max(maxAB, norm(sub(f.A, f.B)) / scale); maxC = Math.max(maxC, norm(sub(f.C, f.B)) / scale); maxD = Math.max(maxD, norm(sub(f.D, f.B)) / scale); maxE = Math.max(maxE, norm(sub(f.E, f.B)) / scale);
      const L = carriedVelocity({ v: vi, selfW: Ws, W0, vBg: bg ? vbg : null, sources: src.map((s) => ({ w: s.W, C: s.C })) });
      maxLibU = Math.max(maxLibU, norm(sub(L.U, f.B)) / scale); maxLibDirect = Math.max(maxLibDirect, norm(sub(L.direct, f.A)) / scale); maxLibSelf = Math.max(maxLibSelf, norm(sub(L.U, L.direct)) / scale);
      cnt++;
    }
    n += cnt;
    g[`N${N}_bg${bg}`] = { n: cnt, maxAB, maxC_vs_B: maxC, maxD_vs_B: maxD, maxE_vs_B: bg ? maxE : null, lib: { U_vs_B: maxLibU, direct_vs_A: maxLibDirect, U_vs_direct: maxLibSelf } };
  }
  return { groups: g, n };
}
/** 玩具(重力なし・2 体・1000 步): 分ける/上書き の 2 つの運び方 */
export function runToy(mode) {
  const T = DECL.toy; let pA = [0, 0, 0], vA = [0, 0, 0], pB = T.pSrc.slice(); const vB = T.vSrc.slice(), Ws = T.selfW, WB0 = T.srcW0;
  for (let k = 0; k < T.steps; k++) {
    const r = norm(sub(pB, pA)), WB = WB0 / r;
    const u = mul(sub(vB, vA), WB / (Ws + WB));
    if (mode === 'split') pA = add(pA, mul(add(vA, u), T.h));
    else { vA = add(vA, u); pA = add(pA, mul(vA, T.h)); }
    pB = add(pB, mul(vB, T.h));
  }
  return pA;
}
/** (2) 天体が 2 つ —— 回る枠(この器の作りの列) */
export function rotRow(r, Om, Ws, WA, fKernel, form) {
  const pB = [r, 0, 0], s = [0, 0, Om], Oxp = cross(s, pB);
  const C1 = mul(Oxp, fKernel), C2 = [0, 0, 0];
  const v1 = [0, 0, 0], v2 = mul(Oxp, -1);
  const bgv1 = [0, 0, 0], bgv2 = mul(Oxp, -1);
  const W0 = (form === 'E' || form === 'Bbg') ? 1 : 0;
  const U = (C, v, bgv) => {
    const SW = Ws + WA + W0;
    if (form === 'C') return add(v, mul(C, WA / SW));
    if (form === 'E') return add(v, mul(sub(C, v), WA / SW));
    if (form === 'Bbg') return add(v, mul(add(mul(sub(C, v), WA), mul(sub(bgv, v), W0)), 1 / SW));
    return add(v, mul(sub(C, v), WA / SW));
  };
  const U1 = U(C1, v1, bgv1), U2back = add(U(C2, v2, bgv2), Oxp);
  return norm(sub(U1, U2back)) / (Om * r);
}
/** (2) 天体が 2 つ —— 並進の枠((B) の形。枠 2 は一定の速度 V で動く) */
export function transRow(r, Om, Ws, WA, V) {
  const pB = [r, 0, 0], Oxp = cross([0, 0, Om], pB);
  const U = (C, v) => add(v, mul(sub(C, v), WA / (Ws + WA)));
  const U1 = U(Oxp, [0, 0, 0]);
  const U2back = add(U(sub(Oxp, V), mul(V, -1)), V);
  return norm(sub(U1, U2back)) / Math.max(Om * r, norm(V));
}
export function twoBody() {
  const T = DECL.twoBody, rows = [];
  for (const x of T.x) {
    const WA = 1 / x;
    rows.push({ r_over_R: x,
      def_self0: rotRow(x, T.Om, 0, WA, 1, 'B'),
      B_self: rotRow(x, T.Om, T.selfW, WA, 1, 'B'),
      contrast_C: rotRow(x, T.Om, T.selfW, WA, 1, 'C'),
      contrast_C_closed: 1 / (1 + T.selfW * x),
      bg_den_only: rotRow(x, T.Om, T.selfW, WA, 1, 'E'),
      bg_num_and_den: rotRow(x, T.Om, T.selfW, WA, 1, 'Bbg'),
      kernel_q2: rotRow(x, T.Om, T.selfW, WA, Math.pow(1 / (1 + x), 2), 'B'),
      kernel_isq: rotRow(x, T.Om, T.selfW, WA, 1 / (5 * x * x), 'B') });
  }
  const E = DECL.twoBodyExt, ext = []; let maxRot = 0, maxTrans = 0;
  for (const Om of E.Om) for (const Ws of E.selfW) for (const x of E.x) {
    const rot = rotRow(x, Om, Ws, 1 / x, 1, 'B'), trans = transRow(x, Om, Ws, 1 / x, E.V);
    maxRot = Math.max(maxRot, rot); maxTrans = Math.max(maxTrans, trans);
    ext.push({ Om, selfW: Ws, r_over_R: x, rot, trans });
  }
  return { rows, ext, extMax: { rot: maxRot, trans: maxTrans }, extN: ext.length };
}
export function runAll() {
  const P = pairs(), pS = runToy('split'), pO = runToy('overwrite');
  return { pairs: P, toy: { split: pS, overwrite: pO, diff: norm(sub(pS, pO)) }, twoBody: twoBody() };
}
/** 全桁の記録(settle の前の生の値 —— 差の最大は丸めの桁の量なので、settle は尺度の 4 倍の内の葉を 0 と書く。その値を、ここに全桁で残す) */
export function recordOf(R) {
  const G = R.pairs.groups;
  return { node: process.version,
    why: 'settle の前の生の値(JSON の数の全桁)。同じ版の Node の走らせ直しではビットで同じ・違う版の Node では Math.pow の末尾の bit で丸めの桁が動き得る(照合は尺度の内)',
    maxAB: Object.fromEntries(DECL.groups.map((k) => [k, G[k].maxAB])),
    lib: Object.fromEntries(DECL.groups.map((k) => [k, G[k].lib])),
    twoBodyB: R.twoBody.rows.map((r) => r.B_self), twoBodyDef: R.twoBody.rows.map((r) => r.def_self0), twoBodyExtMax: R.twoBody.extMax };
}
/** まとめと門(門は生の値で見る —— settle の後の値〔0 と書いた葉を含む〕は正本の木) */
export function finish(J, R) {
  const D = DECL, G = R.pairs.groups, keys = D.groups;
  const maxAB = Math.max(...keys.map((k) => G[k].maxAB));
  const argMax = keys.find((k) => G[k].maxAB === maxAB);
  const tb = R.twoBody.rows;
  const maxB2 = Math.max(...tb.map((r) => r.B_self));
  const gates = {
    count: R.pairs.n === D.nPairs && keys.every((k) => G[k].n === D.perGroup) && J.pairs.n === D.nPairs,
    identity: keys.every((k) => G[k].maxAB <= D.widthAB),
    contrastC: keys.every((k) => G[k].maxC_vs_B >= D.contrastMin && J.pairs.groups[k].maxC_vs_B >= D.contrastMin),
    contrastD: keys.every((k) => G[k].maxD_vs_B >= D.contrastMin && J.pairs.groups[k].maxD_vs_B >= D.contrastMin),
    toy: R.toy.diff > D.toyMin && J.toy.diff > D.toyMin,
    twoBodyB: tb.every((r) => r.B_self <= D.twoBodyWidth),
    twoBodyDef: tb.every((r) => r.def_self0 === 0),
    twoBodyC: tb.every((r) => Math.abs(r.contrast_C - r.contrast_C_closed) <= D.twoBodyCRel * r.contrast_C_closed),
    twoBodyExt: R.twoBody.extMax.rot <= D.twoBodyWidth && R.twoBody.extMax.trans <= D.twoBodyWidth && R.twoBody.extN === 36,
    libCols: keys.every((k) => G[k].lib.U_vs_B <= D.libWidth && G[k].lib.direct_vs_A <= D.libWidth && G[k].lib.U_vs_direct <= D.libWidth),
  };
  const summary = { nPairs: R.pairs.n, maxAB, maxAB_group: argMax, maxAB_byGroup: Object.fromEntries(keys.map((k) => [k, G[k].maxAB])),
    twoBodyMaxB: maxB2, twoBodyB_byX: tb.map((r) => [r.r_over_R, r.B_self]), twoBodyCases: tb.length,
    twoBodyExtMax: R.twoBody.extMax, twoBodyExtCases: R.twoBody.extN, toyDiff: R.toy.diff,
    contrastMin: { C: Math.min(...keys.map((k) => G[k].maxC_vs_B)), D: Math.min(...keys.map((k) => G[k].maxD_vs_B)) },
    settledZeroGroups: keys.filter((k) => J.pairs.groups[k].maxAB === 0) };
  return { gates, summary };
}
export function codeClosure(start = TARGET) {
  const seen = new Set(), stack = [start];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}
export async function main() {
  const OUT = process.env.W370A_OUT ? (path.isAbsolute(process.env.W370A_OUT) ? process.env.W370A_OUT : path.join(ROOT, process.env.W370A_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第370便a carryforms(版 ' + HARNESS_VERSION + ')・1 プロセス');
  const St = settleRun(runAll), raw = runAll();
  const F = finish(St.value, raw);
  const out = { version: HARNESS_VERSION, generator: TARGET, decl: DECL, notClaim: NOT_CLAIM, ...St.value, record: recordOf(raw), ...F, ok: Object.values(F.gates).every(Boolean) };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第370便a', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'carryforms-370a', engine: 'Node(html を読まない —— 純関数・公開の lib tests/lib-w335b-carryledger.mjs の carriedVelocity を呼ぶ)・1 プロセス', node: process.version, notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '最大の差 ' + F.summary.maxAB + '・天体が 2 つ ' + F.summary.twoBodyMaxB, '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (St.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
