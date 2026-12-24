// 第373便a(検証項目 R593): **惑星の表(近点・係数 k・長半径の差・周期の差)と、9 体の走りの平均の恒星周期の記録**(段 planetk-373a —— 正本 tests/out/planetk-w373a.json)。**診断だけ** —— アプリ・計算の核・受理器・内蔵の本は変えない。
// ■ 何をするか
//   t1 惑星 8 つの、1PN の近点の進み・近点の比 1 + 4η/3・係数 k(今の計算の組と 1PN)・差 Δk・長半径の差 Δk/3 × GM/c²・同じ長半径での周期の差・黄経の差(一次の式)。
//   t2 太陽と 8 惑星(衛星は惑星の重心へまとめる)を、公開の J2000 の状態から 4 次の刻みで走らせ、日心の黄経の傾きから平均の恒星周期を数える(250 年・1000 年、刻み 0.1 日・0.05 日、力の列 3 つ: 0 = ニュートン・1 = 1PN の組(−4, 4, 1)・2 = 今の計算の組(−14, 10, 0)、どちらも太陽の項だけ)。
// ■ 式: k_今 = (6 + 8η) ÷ (1 − e²) − 20・k_1PN = 6 ÷ (1 − e²) − 9 + η・Δk → −11(η → 0)。
// ■ 入力: tests/data-w318c-solar16-input.json(公開の転写の表の状態と質量)・tests/out/solar16table-w368b.json の長半径 a0 と離心率 e0。地球だけは、名目の長半径 149.598×10⁹ m・離心率 0.0167(月との重心の質量)。
// ■ 言わないこと: 周期と長半径の関係が立った/立たない、とは書かない。周期の行は、観測の周期と〈合う〉の列を作らない。水星の刻みの粗さの差(刻み 0.1 日と 0.05 日で 3e-8)は、刻みの誤差のまま。
// Node だけ・html を読まない・乱数なし・1 プロセス。標準の形(一行の型)。周期の走りは、尺度の走り直しに入れない(1 回だけ走らせ、前の記録と比べる)。
// 使い方: node tests/exp-w373a-planetk.mjs   W373A_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { DECL as WIDTH, compare, fsum } from './lib-w373a-records.mjs';
import { PREV } from './lib-w373a-planetkprev.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w373a-planetk-1';
export const OUT_MAIN = 'tests/out/planetk-w373a.json';
export const TARGET = 'tests/exp-w373a-planetk.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const INPUT = Object.freeze({
  GM: 1.32712440018e20, c: 299792458, files: Object.freeze(['tests/data-w318c-solar16-input.json', 'tests/out/solar16table-w368b.json']), earth: Object.freeze({ a: 149.598e9, e: 0.0167 }),
  groups: Object.freeze([['太陽', [0]], ['水星', [1]], ['金星', [2]], ['地球', [3, 4]], ['火星', [5]], ['木星', [6, 7, 8, 9, 10]], ['土星', [11, 12]], ['天王星', [13]], ['海王星', [14, 15]]]),
  single: Object.freeze({ 水星: [1], 金星: [2], 火星: [5], 木星: [6], 土星: [11], 天王星: [13], 海王星: [14] }), G: 6.674, unit: '長さ 10⁹ m・時間 10⁵ s・質量は表の単位(G = 6.674)', cols: Object.freeze([[0, 0, 0], [-4, 4, 1], [-14, 10, 0]]),
  runs: Object.freeze([[250, .1, 0, 1], [250, .1, 0, -1], [1000, .1, 0, 1], [1000, .1, 0, -1], [1000, .05, 0, 1], [1000, .1, 1, 1], [1000, .1, 2, 1], [1000, .05, 1, 1], [1000, .05, 2, 1]].map(Object.freeze)),
});
export const DECL = Object.freeze({ rel: WIDTH.rel, ...WIDTH.planetk });
export const FORMULA = Object.freeze(['1PN の近点の進み = 6π GM ÷ (c² a (1 − e²)) を 1 世紀の秒角で', '近点の比 = 1 + 4η ÷ 3', 'k_今 = (6 + 8η) ÷ (1 − e²) − 20・k_1PN = 6 ÷ (1 − e²) − 9 + η', 'Δa = Δk ÷ 3 × GM ÷ c²・同じ長半径での周期の差 = −Δk ÷ 2 × GM ÷ (c² a) × 周期', '周期 = 2π ÷ (日心の黄経の、ハンの窓の重みつきの傾き)']);
export const PRIOR = Object.freeze({ width: '前の計算は、幅を先に置いていない', status: 'もう見ていた数(Δk = −11.0000〜−10.9933・長半径の差 −5.4143〜−5.4162 km)', gate: '門は〈前の記録と同じ〉と、変異だけ' });
export const NOT_CLAIM = Object.freeze(['周期と長半径の関係が立った/立たない、とは書かない', '周期は、9 体・太陽の項だけ、の条件つきの数(観測の周期と合うかの列は作らない)', '前の記録と同じ数が出た事は、写し違いが無い事の確かめ']);

export function readInputs(root = ROOT) { const [b, t] = INPUT.files.map((f) => JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'))); return { B: b.bodies, T: Object.fromEntries(t.rows.map((r) => [r.name, { a0: r.a0, e0: r.e0 }])) }; }
/** t1 惑星の表。mut = true で、k_今 の自由な項 −20 を +20 に(変異)*/
export function tableOf({ B, T }, mut = false) {
  const { GM, c } = INPUT, AS = 206264.806, CY = 100 * 365.25 * 86400, out = [];
  for (const n of [...Object.keys(INPUT.single), '地球']) {
    let q, a, e; if (n === '地球') { q = (B[3].m + B[4].m) / B[0].m; a = INPUT.earth.a; e = INPUT.earth.e; } else { q = INPUT.single[n].reduce((s, i) => s + B[i].m, 0) / B[0].m; a = T[n].a0 * 1e9; e = T[n].e0; }
    const eta = q / (1 + q) ** 2, g = 1 - e * e, gm = GM * (1 + q), nn = Math.sqrt(gm / a ** 3), P = 2 * Math.PI / nn, ep = gm / (c * c * a);
    const w = 6 * Math.PI * ep / g * (CY / P) * AS, k1 = (6 + 8 * eta) / g + (mut ? 20 : -20), k2 = 6 / g - 9 + eta, dk = k1 - k2;
    out.push({ name: n, a, e, eta, q1pn: w, p: 1 + 4 * eta / 3, kNow: k1, kPN: k2, dk, daKm: dk / 3 * gm / c ** 2 / 1e3, ratio: dk / 3, dPs: -dk / 2 * ep * P, rel: -dk / 2 * ep, dlon: dk / 2 * ep * nn * 100 * 365.25 * 86400 * AS });
  } return out;
}
export function stateOf(B) { return INPUT.groups.map(([, g]) => { const M = fsum(g.map((i) => B[i].m)); return [M, ...['x', 'y', 'z', 'vx', 'vy', 'vz'].map((k) => fsum(g.map((i) => B[i].m * B[i][k])) / M)]; }); }
/** t2 9 体の走り 1 つ(4 次の刻み)→ 惑星 8 つの平均の恒星周期(日)*/
export function periods(S, [yr, hDay, col, sgn]) {
  const N = 9, G = INPUT.G, [L, Bc, mu] = INPUT.cols[col], c2 = 29979.2458 * 29979.2458, h = hDay * 0.864, on = L !== 0 || Bc !== 0 || mu !== 0;
  const m = S.map((r) => r[0]), x = new Float64Array(3 * N), v = new Float64Array(3 * N); S.forEach((r, i) => { for (let k = 0; k < 3; k++) { x[3 * i + k] = r[1 + k]; v[3 * i + k] = sgn < 0 ? -r[4 + k] : r[4 + k]; } });
  const acc = (x, v, a) => {
    a.fill(0);
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) {
      const I = 3 * i, J = 3 * j, d0 = x[J] - x[I], d1 = x[J + 1] - x[I + 1], d2 = x[J + 2] - x[I + 2], r2 = d0 * d0 + d1 * d1 + d2 * d2, q = 1 / (r2 * Math.sqrt(r2)), mj = G * m[j], mi = G * m[i];
      a[I] += mj * d0 * q; a[J] -= mi * d0 * q; a[I + 1] += mj * d1 * q; a[J + 1] -= mi * d1 * q; a[I + 2] += mj * d2 * q; a[J + 2] -= mi * d2 * q;
    }
    if (on) { const gm = G * m[0]; for (let i = 1; i < N; i++) {
      const I = 3 * i, d = [x[I] - x[0], x[I + 1] - x[1], x[I + 2] - x[2]], w = [v[I] - v[0], v[I + 1] - v[1], v[I + 2] - v[2]], r2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2], v2 = w[0] * w[0] + w[1] * w[1] + w[2] * w[2], rv = d[0] * w[0] + d[1] * w[1] + d[2] * w[2], r = Math.sqrt(r2), rd = rv / r, g = gm / (r2 * c2);
      for (let k = 0; k < 3; k++) { const f = g * (-(d[k] / r) * (L * gm / r + mu * v2) + Bc * rd * w[k]); a[I + k] += f; a[k] -= f * m[i] / m[0]; }
    } }
  };
  const n = Math.trunc(yr * 365.25 * 0.864 / h), M3 = 3 * N, A = () => new Float64Array(M3), la = A(), lp = A(), l0 = A(), Sy = A(), Sty = A(), a1 = A(), a2 = A(), a3 = A(), a4 = A(), x2 = A(), v2 = A(), v3 = A(), v4 = A(); let S1 = 0, St = 0, Stt = 0;
  for (let s = 0; s <= n; s++) {
    const t = s * h;
    for (let i = 1; i < N; i++) { const l = Math.atan2(x[3 * i + 1] - x[1], x[3 * i] - x[0]); if (s === 0) { la[i] = l; lp[i] = l; l0[i] = l; } let d = l - lp[i]; d -= 2 * Math.PI * Math.round(d / (2 * Math.PI)); la[i] += d; lp[i] = l; }
    const w = 1 - Math.cos(2 * Math.PI * s / n); S1 += w; St += w * t; Stt += w * t * t; for (let i = 1; i < N; i++) { Sy[i] += w * (la[i] - l0[i]); Sty[i] += w * t * (la[i] - l0[i]); }
    acc(x, v, a1); for (let i = 0; i < M3; i++) { x2[i] = x[i] + h / 2 * v[i]; v2[i] = v[i] + h / 2 * a1[i]; }
    acc(x2, v2, a2); for (let i = 0; i < M3; i++) { x2[i] = x[i] + h / 2 * v2[i]; v3[i] = v[i] + h / 2 * a2[i]; }
    acc(x2, v3, a3); for (let i = 0; i < M3; i++) { x2[i] = x[i] + h * v3[i]; v4[i] = v[i] + h * a3[i]; }
    acc(x2, v4, a4); for (let i = 0; i < M3; i++) { x[i] += h / 6 * (v[i] + 2 * v2[i] + 2 * v3[i] + v4[i]); v[i] += h / 6 * (a1[i] + 2 * a2[i] + 2 * a3[i] + a4[i]); }
  }
  const out = []; for (let i = 1; i < N; i++) { const k = (S1 * Sty[i] - St * Sy[i]) / (S1 * Stt - St * St); out.push(2 * Math.PI / Math.abs(k) / 0.864); } return out;
}
export const runRow = (B, r) => ({ yr: r[0], h: r[1], col: r[2], sign: r[3], P: periods(stateOf(B), r) });
/** 印字の有効数字(最後の桁の半分)*/
export const digitHalf = (a, d = DECL.digits) => 0.5 * 10 ** (Math.floor(Math.log10(Math.abs(a))) - d + 1);
const zeroOf = (p, a) => (/\/P\/\d+$/.test(p) ? digitHalf(a) : undefined);
export const vsPrev = (M, prev = PREV) => compare(prev, M, { zero: zeroOf });
/** 尺度の走り直しに入れる部(閉じた式だけ)*/
export function runTable(IN) {
  const table = tableOf(IN), bad = compare(PREV.table, tableOf(IN, true));
  return { table, mutation: { what: 'k_今 の自由な項 −20 を +20 に', over: bad.nOver, falls: bad.nOver > 0 } };
}
export function gatesOf(J) {
  const v = vsPrev({ table: J.table, runs: J.runs });
  return { table8: J.table.length === 8, runs9: J.runs.length === INPUT.runs.length && J.runs.every((r) => r.P.length === 8 && r.P.every(Number.isFinite)), vsPrev: v.nOver === 0, dkSame: J.table.every((r) => Math.abs(r.dk - (-11 + r.eta * (8 / (1 - r.e * r.e) - 1))) <= 1e-9 * 11), mutationFalls: J.mutation.falls === true };
}
export const CODE = ['tests/exp-w373a-planetk.mjs', 'tests/lib-w373a-records.mjs', 'tests/lib-w373a-planetkprev.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W373A_OUT ? path.resolve(ROOT, process.env.W373A_OUT) : path.join(ROOT, OUT_MAIN), t0 = Date.now(), IN = readInputs();
  console.log('第373便a planetk(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const runs = INPUT.runs.map((r) => { const q = runRow(IN.B, r); console.log('  ' + r.join(' ') + ' → ' + q.P.map((p) => p.toPrecision(9)).join(' ')); return q; });
  const St = settleRun(() => runTable(IN));
  const R = { ...St.value, runs, step: { what: '水星: 刻み 0.1 日と 0.05 日の差 ÷ 周期(1000 年・ニュートン)', rel: (runs[2].P[0] - runs[4].P[0]) / runs[4].P[0] } }; R.gates = gatesOf(R); R.ok = Object.values(R.gates).every(Boolean);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET, check: 'R593', input: INPUT, formula: FORMULA, columns: ['水星', '金星', '地球', '火星', '木星', '土星', '天王星', '海王星'], decl: DECL, prior: PRIOR, notClaim: NOT_CLAIM, ...R, vsPrev: vsPrev({ table: tableOf(IN), runs }), node: process.version };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第373便a', target: TARGET, code: CODE, inputs: [...INPUT.files] }), { harnessVersion: HARNESS_VERSION, stage: 'planetk', engine: 'Node(html を読まない —— 純関数)・1 プロセス', notClaim: NOT_CLAIM, recheck: { ...St.meta, decl: 'tests/lib-w338c-recheck.mjs の DECL' } });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '前の記録との差', JSON.stringify(out.vsPrev), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error('第373便a planetk: 失敗 —', e && e.stack ? e.stack : e); process.exitCode = 1; } }
