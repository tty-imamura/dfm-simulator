// 第360便b(統括の検証項目 R536): **論文 5 の気体の圧力 —— 熱力学の関係 (∂e/∂v)_T = T(∂p/∂T)_v − p と、熱の補足を数えた箱の記録 —— 純関数**
//   主の候補(力の形: 同じ種の原子の対に u(r) = E (1/r)^12 + これまでの引き合い —— 当て直した数の組)と、並べる列(鏡の形: 近づく速さで決まる距離の所で、
//   鏡のように跳ね返る —— 指数 0・冪 1/3)の 2 列で、周期の箱の面の点(探索の走行の記録 tests/data-w360b-gasboxrec.json の (S))から、
//   見込み A・A′・A″・B・外れの大きさ Δ ÷ (nT₀)・1 周の ∮dQ/T を、その場で当て直して数え直す。
//   探索の lib(tests/lib-w358az-thermo.mjs の fitSurface・adiabat・ecOf・delta・cycleQT・surfU/tests/lib-w358bb-forcebox.mjs の Bpoly・surfUg/
//   tests/lib-w358ba-force.mjs の B2Mf/tests/lib-w358ax-squeeze.mjs の Binterp —— 1 字も変えない)を import して口を呼ぶ。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない(記録は器が読んで渡す)。乱数は定めた種の線形合同(揺らし 200 回・種 12345)。
//
// ■ 式
//   e = 1 粒あたりのエネルギー・v = 1/n・T = T_kin。L = ln(T ÷ T₀)。面の式(探索の lib の fitSurface):
//     Z(n, T) = 1 + B(T) n + n² [c₀ + c₁ L + (d₀ + d₁ L) n]・u(n, T) = U ÷ N = T n [a₀ + a₁ L + a₂ L² + (b₀ + b₁ L) n]
//   見込み A(箱の置き方): e = 3/2 T + u・p = nTZ —— 熱を逃がさない道 de = (p ÷ n²) dn を積む。
//   見込み B(熱力学の関係を満たす置き方): 同じ p・e = 3/2 T − T² ∫₀ⁿ (∂Z/∂T) dn′/n′。
//   見込み A′(読み): A に、壁の箱の面の分(壁の向こうに引き合いの相手が居ない分 —— 一様な密度・g = 1)を足す。A″(読み —— 力の形だけ): 全部の u と g = e^{−u/T₀}。
//   外れの大きさ: Δ = (∂e/∂v)_T − [T(∂p/∂T)_v − p] = −n² ∂u/∂n − n T² ∂Z/∂T(箱の置き方で —— N あたり)。熱力学の関係を満たす置き方では 0。
//   1 周(n₀ → n₁ の熱を逃がさない圧縮 → n₁ で体積を保って T₀ へ冷ます → T₀ を保って n₀ へ膨らます)の ∮dQ ÷ T(N あたり —— 満たす置き方では 0)。
//   1 次の式(薄い極限 —— 2 つの粒の式): Z = 1 + B(T) n なら、配置のエネルギー ÷ (NT) = −n T B′(T)、
//     Δ ÷ (nT) の 1 次の形 = [−n T B′(T)] − [箱の U ÷ (NT)](箱の U は記録の数 —— 密度 0.0125)。
//     B(T): 力の形は積分そのもの(tests/lib-w358ba-force.mjs の B2Mf —— 乱数なし)/鏡の形は記録の 3 点を通す ln T の 2 次(Binterp —— 3 点のうち 2 つは 2 つの粒の式の標本の数)。
// ■ 比べ(見る所 —— 門にしない): 記録の圧縮の箱(種ごと)と見込みの差 ÷ σ(σ² = (種の標準偏差 ÷ √本数)² + 見込みの揺らしの散り²)。
//   各走行の始めの T のずれは、見込みの傾き(T の倍率の、始めの T への依り方)で直す。判定の言葉は探索のまま: |差| ≤ 2σ「来る」・≥ 5σ「来ない」・その間は「どちらとも言わない」。
// ■ 門: 零試験(記録の面の点から当て直した見込みの真ん中の数が、記録の見込みの数と相対 1e-9 で同じ —— 鏡の形・力の形・これまでの当ての数・鏡の形の薄い側と粒 125)・
//   記録の行の数と型・B の口が探索の lib の数と同じ。「関係を満たす/外す」は門にしない。
export const LIB_VERSION = 'w360b-thermorel-lib-1';
import * as Z from './lib-w358az-thermo.mjs';
import * as G from './lib-w358bb-forcebox.mjs';
import * as X from './lib-w358ax-squeeze.mjs';

const F = G.F;
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));
/** σ の倍・傾きの葉(数の微分の入れ子 —— Node の版の Math.pow の最後の桁で 1e-9 の桁が動く)は 6 桁で持つ */
export const r6 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(6));
export const DECL = Object.freeze({
  forms: Object.freeze(['mirror', 'force', 'forceOld']),
  formName: Object.freeze({ mirror: '並べる列(鏡の形 —— 指数 0・冪 1/3)', force: '主の候補(力の形・冪 12 —— 当て直した数の組)', forceOld: '力の形(冪 12 —— これまでの当ての数の組・刻み 0.002)' }),
  nBoot: 200, bootSeed: 12345, dense: Object.freeze([0.05, 0.1]), thin: Object.freeze([0.0125, 0.025]), nThinBox: 0.0125,
  judge: Object.freeze({ come: 2, notCome: 5 }),
  rel: 1e-9, absD: 1e-12,   // 零試験: 見込みは相対 1e-9・Δ と 1 周(差の型の葉 —— T₀ の単位・N あたり)は相対 1e-9 か絶対 1e-12
  recRows: 113, recSurf: 18,
  recSects: Object.freeze({ BOX: 3, C: 31, H: 13, H2: 11, M: 19, R: 10, V: 4, Y: 22 }),
  sigmaFactor: 1.5,  // Σ″ の傾き (3/2) —— 式の値(当てていない)
});

export const ms = (v) => { const m = v.reduce((x, y) => x + y, 0) / v.length, sd = v.length > 1 ? Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / (v.length - 1)) : null; return { m, sd, se: sd == null ? null : sd / Math.sqrt(v.length), n: v.length }; };
/** 面の行 → 点(種で平均・誤差は種の散り ÷ √本数と塊の誤差の大きい方)—— 探索の器の手順の写し(足す順も同じ) */
export function pointsOf(raw) {
  const groups = {}; for (const r of raw) (groups[`${r.n}|${r.fT}`] ||= []).push(r);
  return Object.values(groups).map((g) => { const T = ms(g.map((r) => r.T)), Zs = ms(g.map((r) => r.Z)), us = ms(g.map((r) => r.u)), blkZ = Math.sqrt(g.reduce((s, r) => s + r.seZ ** 2, 0)) / g.length, blkU = Math.sqrt(g.reduce((s, r) => s + r.seU ** 2, 0)) / g.length;
    return { n: g[0].n, fT: g[0].fT, T: T.m, Z: Zs.m, seZ: Math.max(Zs.se ?? 0, blkZ), u: us.m, seU: Math.max(us.se ?? 0, blkU), nSeeds: g.length }; });
}
/** 形ごとの B(T)・引き合い・面の分の口 */
export function formOf(rec, form) {
  const T0 = rec.units.T0, f = rec.forms[form];
  if (form === 'mirror') return { T0, Bf: X.Binterp(f.Bpts), eps: f.eps, rc: f.rc, P: null, Bsrc: 'Binterp(記録の 3 点)' };
  const P = f.He, Bp = G.Bpoly(T0, P);
  return { T0, Bf: Bp.f, BpMaxErr: Bp.maxErr, eps: P.eps, rc: f.rc, P, Bsrc: 'Bpoly(B2Mf の積分を ln T の 6 次)' };
}
/** 見込みの一式(探索の器の PRED の写し)。surfFrom = 面の点を読む形(薄い側・粒 125 は mirror の面) */
export function predict(rec, form, o = {}) {
  const fo = formOf(rec, o.surfForm ?? form), T0 = fo.T0, Bf = fo.Bf, n0 = o.n0 ?? 0.05, n1 = o.n1 ?? 0.1, N = o.N ?? 216;
  const pts = pointsOf(rec.surf[o.surfForm ?? form].rows), fit = Z.fitSurface(pts, T0, Bf);
  const L0 = Math.cbrt(N / n0), Xof = (n) => L0 * n0 / n;
  const tabFit = (fn) => { const tb = Array.from({ length: 41 }, (x, i) => { const n = n0 * 0.9 * Math.pow(n1 * 1.1 / (n0 * 0.9), i / 40); return [Math.log(n / n0), fn(n)]; });
    const b = Z.wls(tb.map(([l]) => [1, l, l * l, l * l * l]), tb.map((q) => q[1]), tb.map(() => 1)).beta, f = (n) => { const l = Math.log(n / n0); return b[0] + l * (b[1] + l * (b[2] + l * b[3])); };
    return { f, maxErr: Math.max(...tb.map(([l, v]) => Math.abs(f(n0 * Math.exp(l)) - v))) / T0 }; };
  const isF = fo.P !== null, sA = tabFit((n) => Z.surfU(n, Xof(n), fo.eps, fo.rc)), sG = isF ? tabFit((n) => G.surfUg(n, Xof(n), Object.assign({ rc: fo.rc }, fo.P), T0)) : null;
  const Dn = isF ? [0.0125, 0.05, 0.0707, 0.1] : [0.0125, 0.05, 0.1];
  const pred = (ft, Ts) => { const B = Z.adiabat(ft.Zf, Z.ecOf(ft.Qf), n0, n1, Ts), A = Z.adiabat(ft.Zf, ft.uf, n0, n1, Ts), Ap = Z.adiabat(ft.Zf, (n, T) => ft.uf(n, T) + sA.f(n), n0, n1, Ts);
    const App = isF ? Z.adiabat(ft.Zf, (n, T) => ft.uf(n, T) + sG.f(n), n0, n1, Ts) : null;
    return { A, B, Ap, App, D: Dn.map((n) => Z.delta(ft.Zf, ft.uf, n, T0) / T0), cyc: Z.cycleQT(ft.Zf, ft.uf, n0, n1, T0) }; };
  const p0 = pred(fit, T0);
  let sd = DECL.bootSeed; const rnd = () => { sd = (sd * 1103515245 + 12345) % 2147483648; return (sd + 0.5) / 2147483648; }, gau = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(2 * Math.PI * rnd());
  const bs = []; for (let it = 0; it < (o.nBoot ?? DECL.nBoot); it++) { const pp = pts.map((q) => Object.assign({}, q, { Z: q.Z + q.seZ * gau(), u: q.u + q.seU * gau() })); const ft = Z.fitSurface(pp, T0, Bf), q = pred(ft, T0);
    bs.push([q.A.T, q.B.T, q.Ap.T, q.App ? q.App.T : NaN, q.A.T - q.B.T, q.Ap.T - q.B.T, ...q.D.map((x, i) => x / Dn[i]), q.cyc.sum]); }
  const names = ['A', 'B', 'Ap', 'App', 'AmB', 'ApmB', ...Dn.map((n) => 'Dn' + n), 'cyc'];
  const boot = Object.fromEntries(names.map((nm, i) => [nm, isF || nm !== 'App' ? (() => { const s = ms(bs.map((r) => r[i])); return { m: r9(s.m), sd: r9(s.sd) }; })() : null]));
  const pH = pred(fit, 1.02 * T0), slopeRaw = { A: (pH.A.T - p0.A.T) / 0.02, B: (pH.B.T - p0.B.T) / 0.02, Ap: (pH.Ap.T - p0.Ap.T) / 0.02, App: isF ? (pH.App.T - p0.App.T) / 0.02 : null };
  const slope = Object.fromEntries(Object.entries(slopeRaw).map(([k, v]) => [k, r6(v)]));
  return { form, surfForm: o.surfForm ?? form, n0, n1, N, nPts: pts.length, A: p0.A.T, B: p0.B.T, Ap: p0.Ap.T, App: isF ? p0.App.T : null, AmB: r9(p0.A.T - p0.B.T), ApmB: r9(p0.Ap.T - p0.B.T),
    Ap_p: p0.A.p, A_W: p0.A.W / T0, D: p0.D.map(r9), Draw: p0.D, Dn, DoverN: p0.D.map((x, i) => r9(x / Dn[i])), cyc: r9(p0.cyc.sum), cycRaw: p0.cyc.sum, cycCool: p0.cyc.cool, cycIso: p0.cyc.iso, v1: X.adiabat1(1.5, n0, T0, Bf, n1 / n0).T,
    boot, slope, fit: { cZ: fit.cZ, cU: fit.cU, chi2Z: fit.chi2Z, chi2U: fit.chi2U, dofZ: fit.dofZ, dofU: fit.dofU }, surfMaxErr: [sA.maxErr, sG ? sG.maxErr : null], B0: Bf(T0), Bsrc: fo.Bsrc };
}
/** 零試験: 当て直した見込みの真ん中の数 = 記録の見込みの数(相対 1e-9) */
export function zeroPred(P, R) {
  const pairs = [['A', P.A, R.A, 0], ['Ap', P.Ap, R.Ap, 0], ['B', P.B, R.B, 0], ['cyc', P.cycRaw, R.cyc, 1], ['v1', P.v1, R.v1, 0], ['A_W', P.A_W, R.A_W, 0]];
  if (R.App !== null && R.App !== undefined) pairs.push(['App', P.App, R.App, 0]);
  P.Draw.forEach((x, i) => pairs.push(['D' + P.Dn[i], x, R.D[i], 1]));
  const rows = pairs.map(([k, a, b, isD]) => { const d = Math.abs(a - b), rel = d === 0 ? 0 : d / Math.max(Math.abs(a), Math.abs(b));
    return { k, mine: isD ? r9(a) : a, rec: isD ? r9(b) : b, rel: r6(rel), abs: isD ? r9(d) : null, ok: Number.isFinite(a) && Number.isFinite(b) && (rel <= DECL.rel || (isD === 1 && d <= DECL.absD)) }; });
  return { rows, n: rows.length, ok: rows.every((r) => r.ok) && P.Dn.length === R.D.length };
}
const findRow = (rec, id) => { const r = rec.rows.find((q) => q.id === id); if (!r) throw new Error('記録に行が無い: ' + id); return r; };
/** 見る所の判定の言葉(門にしない) */
export const word = (z) => (!Number.isFinite(z) ? null : Math.abs(z) <= DECL.judge.come ? '来る(2σ の内)' : Math.abs(z) >= DECL.judge.notCome ? '来ない(5σ 以上)' : 'どちらとも言わない(2σ と 5σ の間)');
/** 圧縮の箱(記録・種ごと)と見込みの差 ÷ σ */
export function compare(rec, rowT, rowTs, P, keys) {
  const T1 = rowT.perSeed, Ts = rowTs ? rowTs.perSeed : T1.map(() => 1), box = ms(T1), out = { id: rowT.id, nSeeds: T1.length, box: box.m, boxSd: box.sd, boxSe: box.se, cmp: {} };
  for (const k of keys) {
    const base = P[k], sl = P.slope[k] ?? 0, pb = P.boot[k], d = ms(T1.map((t, i) => t - (base + sl * (Ts[i] - 1))));
    const sig = Math.sqrt(d.se ** 2 + (pb ? pb.sd : 0) ** 2), zz = d.m / sig;
    out.cmp[k] = { pred: base, diff: r9(d.m), sigma: r9(sig), z: r6(zz), word: word(zz) };
  }
  return out;
}
/** 1 次の式の値(薄い側)。力の形は B2Mf の積分・鏡の形は記録の 3 点の Binterp。箱の U は記録 */
export function firstOrder(rec) {
  const T0 = rec.units.T0, n = DECL.nThinBox, h = 1e-3;
  const TB1 = (Bf, T) => (Bf(T * Math.exp(h)) - Bf(T * Math.exp(-h))) / (2 * h);   // T dB/dT
  const fP = rec.forms.force.He, BfF = (T) => F.B2Mf(T, fP.E, fP.nu, fP.eps), BfM = X.Binterp(rec.forms.mirror.Bpts);
  const boxF = findRow(rec, 'BOX-force-thin-uT'), boxM = findRow(rec, 'BOX-mirror-thin-uT'), boxZ = findRow(rec, 'BOX-force-thin-Z');
  const mk = (form, Bf, box, Bsrc) => { const cfg = -n * TB1(Bf, T0), b = ms(box.perSeed); return { form, Bsrc, n, TB1: TB1(Bf, T0), B0: Bf(T0), confE: cfg, boxU: b.m, boxUse: b.se, boxUsd: b.sd, nSeeds: b.n, delta1: r9(cfg - b.m), boxKind: box.mouth }; };
  const out = { mirror: mk('mirror', BfM, boxM, 'Binterp(記録の 3 点)'), force: mk('force', BfF, boxF, 'B2Mf(積分 —— 乱数なし)') };
  out.force.boxZ = ms(boxZ.perSeed).m; out.force.boxZse = ms(boxZ.perSeed).se; out.force.Z1 = 1 + BfF(T0) * n; out.force.formulaRec = boxF.formula;
  return out;
}
/** 箱で直に回した 1 周(Σ″ = Σ′_当たり + (3/2) ln(T₁ ÷ T̄₁))—— 組ごと(決めの 6 本・9 本) */
export function cycleBox(rec) {
  const one = (form, set) => { const h = findRow(rec, `Y-${form}-hitCorr`), t = findRow(rec, `Y-${form}-Tratio`), idx = set === 'all' ? h.seeds.map((x, i) => i) : h.seeds.map((s, i) => (h.decided && h.decided.includes(s) ? i : -1)).filter((i) => i >= 0);
    const T1 = idx.map((i) => t.perSeed[i]), Tm = T1.reduce((a, b) => a + b, 0) / T1.length, S = ms(idx.map((i) => h.perSeed[i] + DECL.sigmaFactor * Math.log(t.perSeed[i] / Tm))), Hh = ms(idx.map((i) => h.perSeed[i]));
    return { form, set, n: idx.length, sigma2: S.m, se: S.se, sd: S.sd, hit: Hh.m, hitSe: Hh.se }; };
  const rows = [];
  for (const set of ['all', 'decided']) for (const form of ['mirror', 'constSigma', 'hardSphere']) { if (form === 'hardSphere' && set === 'decided') continue; rows.push(one(form, set)); }
  const g = (form, set) => rows.find((r) => r.form === form && r.set === set), cycPred = rec.pred.mirror.cyc, cycSd = rec.pred.mirror.boot.cyc.sd;
  const diffs = ['all', 'decided'].map((set) => { const a = g('mirror', set), b = g('constSigma', set), d = a.sigma2 - b.sigma2, s = Math.sqrt(a.se ** 2 + b.se ** 2);
    return { set, diff: r9(d), sigma: r9(s), zFrom0: r6(d / s), zFromPred: r6((d - cycPred) / Math.sqrt(s * s + cycSd * cycSd)), pred: cycPred,
      read: Math.abs(d / s) <= 2 && Math.abs((d - cycPred) / s) <= 2 ? '見分けられない(0 からも面からの式の値からも 2σ の内)' : '—' }; });
  const hs = g('hardSphere', 'all'), cs = g('constSigma', 'all');
  return { rows, diffs, toolBias: { hardSphere: hs.sigma2, hardSphereSe: hs.se, constSigma: cs.sigma2, constSigmaSe: cs.se } };
}
/** 判定の線(走行の前に固定 —— 記録の cyclePlan の字のまま)を差に当てる。σ = √(σ_鏡² + σ_比べる²) */
export function judge31(d, sig, pred) {
  const z0 = d / sig, zP = (d - pred) / sig, in0 = Math.abs(z0) <= 2, inP = Math.abs(zP) <= 2;
  const read = inP && !in0 ? '箱でも出た' : in0 && !inP ? '箱では見えない' : in0 && inP ? '見分けられない' : 'どちらの 2σ の内でもない(そのまま書く)';
  return { z0: r6(z0), zP: r6(zP), read };
}
/** 箱で直に回した 1 周 —— 走行の前に固定した 31 本(主)と、前に見た 9 本を足した 40 本(並べる)。Σ″ と Σ′_当たりの両方 */
export function cycle31(rec) {
  const pred = rec.pred.mirror.cyc, get = (id) => rec.rows.find((q) => q.id === id) || null;
  const set = (form, which) => { const nH = get(`Y3-${form}-hitCorr`), nT = get(`Y3-${form}-Tratio`); if (!nH) return null;
    let h = nH.perSeed.slice(), t = nT.perSeed.slice(), seeds = nH.seeds.slice();
    if (which === 'all40') { const oH = get(`Y-${form}-hitCorr`), oT = get(`Y-${form}-Tratio`); h = oH.perSeed.concat(h); t = oT.perSeed.concat(t); seeds = oH.seeds.concat(seeds); }
    const tm = t.reduce((a, b) => a + b, 0) / t.length, S2 = ms(h.map((v, i) => v + DECL.sigmaFactor * Math.log(t[i] / tm))), S1 = ms(h);
    return { form, which, n: h.length, sigma2: S2.m, se2: S2.se, sd2: S2.sd, hit: S1.m, seHit: S1.se, sdHit: S1.sd, seeds }; };
  const rows = [], diffs = [];
  for (const which of ['new31', 'all40']) {
    const a = set('mirror', which), b = set('constSigma', which), c = which === 'new31' ? set('hardSphere', which) : null;
    rows.push(a, b); if (c) rows.push(c);
    for (const [est, k, e] of [['sigma2', 'sigma2', 'se2'], ['hit', 'hit', 'seHit']]) { const d = a[k] - b[k], sg = Math.sqrt(a[e] ** 2 + b[e] ** 2);
      diffs.push(Object.assign({ which, est, diff: r9(d), sigma: r9(sg), pred }, judge31(d, sg, pred))); }
  }
  const hs = rows.find((r) => r && r.form === 'hardSphere');
  return { rows: rows.filter(Boolean).map((r) => { const o = Object.assign({}, r); delete o.seeds; return o; }), diffs, hardSphere: hs ? 'あり' : (rec.cyclePlan ? rec.cyclePlan.hardSphere : '記録なし'), primary: diffs.find((d) => d.which === 'new31' && d.est === 'sigma2') };
}
/** 記録の行の平均の表(数え直さない —— 種の平均 ± 種の標準偏差 ÷ √本数) */
export function recTable(rec, ids) { return ids.map((id) => { const r = findRow(rec, id); return { id, form: r.form, gas: r.gas, qty: r.qty, value: r.value, width: r.width ?? null, nSeeds: r.perSeed ? r.perSeed.length : null, flags: r.flags, note: r.note ?? null }; }); }
export const IDS = Object.freeze({
  rooms: ['R-mirror-rTkin', 'R-mirror-rTpVir', 'R-mirror-TwOverT0', 'R-forceOld-rTkin', 'R-forceOld-rTpVir', 'R-forceOld-TwOverT0'],
  heat: ['H-mirror-Tratio', 'H-mirror-T2overT0', 'H-mirror-pv2', 'H-mirror-heatOutNT0', 'H-forceOld-Tratio', 'H-forceOld-T2overT0', 'H-forceOld-pv2', 'H-forceOld-heatOutNT0', 'H-forceOld-workNT0', 'H-forceOld-dENT0'],
  h2: ['H2-force-TeqRatio', 'H2-force-TkinRatio', 'H2-forceOld-TeqRatio', 'H2-forceOld-TkinRatio'],
  visc: ['V-force-N512-tc10', 'V-force-N216-tc10', 'V-forceOld-N216-tc10', 'V-force-eta2-300'],
  pair: ['M-mirror-He-eta300', 'M-mirror-He-slope', 'M-mirror-He-B223.152', 'M-mirror-He-rhoDeta300', 'M-mirror-H2-eta300', 'M-mirror-H2-slope', 'M-mirror-H2-B80', 'M-mirror-H2-B50', 'M-mirror-H2-rhoDeta300'],
});
/** 記録の型(門): 行の数・節ごとの数・欄 */
export function recShape(rec) {
  const need = ['id', 'sect', 'form', 'qty', 'mouth', 'node', 'ranAt', 'flags'];
  const bySect = {}; for (const r of rec.rows) bySect[r.sect] = (bySect[r.sect] ?? 0) + 1;
  const rowsOk = rec.rows.every((r) => need.every((k) => r[k] !== undefined) && Array.isArray(r.flags) && Number.isFinite(r.value) && /^v\d+\.\d+\.\d+$/.test(r.node) && /^\d{4}-\d{2}-\d{2}$/.test(r.ranAt) && (!r.perSeed || (r.perSeed.every(Number.isFinite) && (!r.seeds || r.seeds.length === r.perSeed.length))));
  const ids = new Set(rec.rows.map((r) => r.id));
  const surfOk = DECL.forms.every((f) => rec.surf[f] && rec.surf[f].rows.length === DECL.recSurf && rec.surf[f].rows.every((q) => ['n', 'fT', 'k', 'T', 'Z', 'u', 'seZ', 'seU'].every((k) => Number.isFinite(q[k]))));
  return { nRows: rec.rows.length, bySect, rowsOk, uniqueIds: ids.size === rec.rows.length, surfOk, ok: rec.rows.length === DECL.recRows && Object.entries(DECL.recSects).every(([k, v]) => bySect[k] === v) && rowsOk && ids.size === rec.rows.length && surfOk };
}
/** B の口が探索の lib の数と同じ(力の形: lib の B2Mf を直に呼んだ数と bit・Bpoly の当ての外れ ≤ 1e-6/鏡の形: Binterp が記録の 3 点を通る) */
export function bMouth(rec) {
  const T0 = rec.units.T0, P = rec.forms.force.He, Ts = [0.7, 1, 1.3, 1.69].map((f) => f * T0), Bp = G.Bpoly(T0, P);
  const mine = Ts.map((T) => F.B2Mf(T, P.E, P.nu, P.eps)), poly = Ts.map((T) => Bp.f(T)), Bm = X.Binterp(rec.forms.mirror.Bpts);
  const through = rec.forms.mirror.Bpts.map(([T, B]) => Math.abs(Bm(T) - B) / Math.abs(B));
  const polyErr = Math.max(...mine.map((b, i) => Math.abs(poly[i] - b)));
  return { T: Ts, B2Mf: mine, Bpoly: poly, polyErr: r9(polyErr), polyMaxErr: r9(Bp.maxErr), mirrorThrough: through, ok: polyErr <= 1e-6 && Bp.maxErr <= 1e-6 && through.every((x) => x <= 1e-12) };
}
/** 本体(同期) */
export function tablesAll(rec) {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const J = {};
  J.pred = {};
  for (const f of DECL.forms) { J.pred[f] = predict(rec, f); mark('pred-' + f); }
  J.pred.mirrorThin216 = predict(rec, 'mirror', { n0: 0.0125, n1: 0.025, N: 216 }); mark('pred-thin');
  J.pred.mirrorN125 = predict(rec, 'mirror', { N: 125 }); mark('pred-N125');
  // 零試験(記録の見込みと)は、丸める前の数で —— その後、丸める前の差の型の葉を外す
  J.zero = Object.fromEntries(Object.keys(J.pred).map((k) => [k, zeroPred(J.pred[k], rec.pred[k])]));
  for (const P of Object.values(J.pred)) { delete P.Draw; delete P.cycRaw; }
  Object.assign(J, tablesRec(rec, J.pred)); mark('squeeze');
  J.first.mirror.surfDoverN = J.pred.mirror.DoverN[0]; J.first.force.surfDoverN = J.pred.force.DoverN[0];   // r9 済み
  J.first.mirror.fromSurfMinusFirst = r9(J.pred.mirror.DoverN[0] - J.first.mirror.delta1); J.first.force.fromSurfMinusFirst = r9(J.pred.force.DoverN[0] - J.first.force.delta1);
  J.timing = tm;
  return J;
}
/** 記録の数の表(見込み pred を受けて —— 圧縮の箱と見込みの差・水素・1 次の式・1 周・記録の平均)。QA はこの口を正本の見込みで作り直す */
export function tablesRec(rec, pred) {
  const J = { pred };
  const cmp = (idT, idTs, P, keys) => compare(rec, findRow(rec, idT), idTs ? findRow(rec, idTs) : null, P, keys);
  J.squeeze = [
    cmp('C-mirror-dense-Tratio', 'C-mirror-dense-Tstart', J.pred.mirror, ['A', 'Ap', 'B']),
    cmp('C-mirror-thin-vw001-Tratio', 'C-mirror-thin-vw001-Tstart', J.pred.mirrorThin216, ['A', 'Ap', 'B']),
    cmp('C-mirror-thin-vw002-Tratio', 'C-mirror-thin-vw002-Tstart', J.pred.mirrorThin216, ['A', 'Ap', 'B']),
    cmp('C-force-dense-Tratio', 'C-force-dense-Tstart', J.pred.force, ['A', 'Ap', 'App', 'B']),
    cmp('C-forceOld-dense-Tratio', 'C-forceOld-dense-Tstart', J.pred.forceOld, ['A', 'Ap', 'App', 'B']),
  ];
  // 粒 125 の鏡の形(始めの T の記録は行の欄 Tstart)
  { const r = findRow(rec, 'C-mirror-dense-N125-vw005-Tratio'), P = J.pred.mirrorN125, out = { id: r.id, nSeeds: r.perSeed.length, box: ms(r.perSeed).m, boxSe: ms(r.perSeed).se, cmp: {} };
    for (const k of ['Ap', 'B']) { const d = ms(r.perSeed.map((t, i) => t - (P[k] + P.slope[k] * (r.Tstart[i] - 1)))), s = Math.sqrt(d.se ** 2 + P.boot[k].sd ** 2); out.cmp[k] = { pred: P[k], diff: r9(d.m), sigma: r9(s), z: r6(d.m / s), word: word(d.m / s) }; }
    J.squeeze.push(out); }
  // 薄い側の力の形(これまでの当ての数)は 1 次の式と並べる(面の見込みは数えていない)
  for (const id of ['C-forceOld-thin-vw001-Tratio', 'C-forceOld-thin-vw0005-Tratio']) { const r = findRow(rec, id), b = ms(r.perSeed), d = b.m - r.v1;
    J.squeeze.push({ id, nSeeds: b.n, box: b.m, boxSd: b.sd, boxSe: b.se, cmp: { v1: { pred: r.v1, diff: r9(d), sigma: r9(b.se), z: r6(d / b.se), word: word(d / b.se) } } }); }
  // 水素(主 = T_eq の倍率 —— 走行の前に固定)
  { const t = findRow(rec, 'H2-force-TeqRatio'), v = findRow(rec, 'H2-force-v1eq'), d = ms(t.perSeed.map((x, i) => x - v.perSeed[i])), o = findRow(rec, 'H2-forceOld-TeqRatio'), dd = ms(t.perSeed).m - ms(o.perSeed).m, sdd = Math.sqrt(ms(t.perSeed).se ** 2 + ms(o.perSeed).se ** 2);
    J.h2 = { box: ms(t.perSeed).m, boxSe: ms(t.perSeed).se, v1: ms(v.perSeed).m, diffV1: r9(d.m), zV1: r6(d.m / d.se), wordV1: word(d.m / d.se), thin: t.thin, diffThin: r9(ms(t.perSeed).m - t.thin),
      old: ms(o.perSeed).m, oldSe: ms(o.perSeed).se, newMinusOld: r9(dd), zNewOld: r6(dd / sdd), oldFlags: o.flags }; }
  J.first = firstOrder(rec);
  J.cycle = cycleBox(rec);
  J.cycle31 = cycle31(rec);
  J.rec = Object.fromEntries(Object.entries(IDS).map(([k, ids]) => [k, recTable(rec, ids)]));
  delete J.pred;
  return J;
}
/** settle の後に足す欄(記録の型・B の口・門)—— 零試験は本体の中で、丸める前の数で数えた */
export function finish(J, rec) {
  J.shape = recShape(rec);
  J.bMouth = bMouth(rec);
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function gatesOf(J) {
  return {
    zeroMirror: J.zero.mirror.ok, zeroForce: J.zero.force.ok, zeroForceOld: J.zero.forceOld.ok, zeroThin: J.zero.mirrorThin216.ok, zeroN125: J.zero.mirrorN125.ok,
    recShape: J.shape.ok, bMouth: J.bMouth.ok,
    finite: [J.first.mirror.delta1, J.first.force.delta1, ...J.squeeze.map((s) => s.box), ...J.cycle.diffs.map((d) => d.diff), ...J.cycle31.diffs.map((d) => d.diff)].every(Number.isFinite),
  };
}
