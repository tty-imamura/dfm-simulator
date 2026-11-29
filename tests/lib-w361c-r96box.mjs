// 第361便c(統括の検証項目 R542): **論文 5 の気体の圧力 —— 新しい主の候補(押し返し 9 乗 + 引き合い 6 乗)の箱(古典の式で当てた数)と、熱力学の関係の確かめの記録 —— 純関数**
//   探索の lib(tests/lib-w358bl-box96.mjs —— 形を引数に取る箱・面・見込み・古典の当て/tests/lib-w358bm-slow.mjs —— 壁の分の式 w(u)・組の数の数え方 —— 1 字も変えない)を
//   import して口を呼び、次を返す: (i) 古典の当て(切らない形 —— He・通常の水素)と、切ること(r_c 4 でずらす)の B への効き
//   (ii) 面の点(探索の走行の記録 tests/data-w361c-r96boxrec.json の surf)からの、見込み A・A′・A″・B と、外れの大きさ Δ ÷ (nT₀)・1 周の ∮dQ/T の作り直し
//   (iii) 壁を有限の速さで動かす分の式 w(u)(閉じた形と 1 次)(iv) 圧縮の箱の記録(種ごとの行)からの、組ごとの数(箱の平均・箱 − B・σ・差 ÷ σ)と、同じ種の対の差。
//   箱そのものは回さない(1 本 240〜980 秒 —— 全部、探索の走行の記録)。診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。
//   ファイルを読まない(記録は器が読んで渡す)。乱数は使わない(見込みの揺らしは探索の lib の中の定めた種の線形合同 —— 種 12345・200 回)。
//
// ■ 式(探索の lib のまま —— ここでは呼ぶだけ)
//   形 P: u(r) = E (1/r)^9 − C (1/r)^6(2 つの粒の式は切らない形)。箱では r_c = 4 で切り、切る所で 0 に成るようにずらす。古典の当て: He は B(293.153 K) = 11.863・B(23.2 K) = 0、
//     通常の水素(長さを固定した一対の、端の原子どうし 4 対の和)は B(298.15 K) = 14.38・B(98.15 K) = −2.98(cm³/mol —— 与えられた値〔文献の値・未照合〕を的に)。
//   見込み A(箱の置き方)・B(熱力学の関係から組んだ置き方)・A′・A″(読み)・Δ = (∂e/∂v)_T − [T(∂p/∂T)_v − p]・1 周 ∮dQ/T —— tests/lib-w358bl-box96.mjs の predict。
//   壁の分の式(読み): 内へ速さ u で動く壁 1 枚が受ける押し ÷ 止まった壁の押し = (1 + a²)(1 + erf(a/√2)) + a√(2/π) e^{−a²/2}(a = u ÷ √(T/M))= 1 + 2u√(2M ÷ (πT)) + …
//     前提(数えていない): 壁の前の速さの分布はその時の T の熱の分布・壁の前の濃さは u に依らない。w(u) = 押しの外れの 1 次の式の道で、この分を入れた T の倍率 − 入れない T の倍率。
//   組の数: 箱 − B = T の倍率 − (B + 傾き × (始めの T ÷ T₀ − 1))(種ごと)・σ = √((種の標準偏差 ÷ √本数)² + 見込み B の揺らしの散り²)・差 ÷ σ。
// ■ 判定の線(3σ)は探索の記録として書く —— この lib の門にはしない(門は、数え直しが記録と同じか、だけ)。
export const LIB_VERSION = 'w361c-r96box-lib-1';
import * as L from './lib-w358bl-box96.mjs';
import * as S from './lib-w358bm-slow.mjs';

const I6 = L.I6, T0 = L.T0, V = L.V, toT = L.toT;
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));
export const r6 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(6));
export const ms = (v) => { const m = v.reduce((x, y) => x + y, 0) / v.length, sd = v.length > 1 ? Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / (v.length - 1)) : null; return { m, sd, se: sd == null ? null : sd / Math.sqrt(v.length), n: v.length }; };

export const DECL = Object.freeze({
  forms: Object.freeze({ P: '新しい主の候補(押し返し 9 乗 + 引き合い 6 乗 —— 古典の式で当てた数・箱は r_c 4 で切ってずらす)', Q: 'これまでの主の候補(押し返し 12 乗 + これまでの引き合い —— 並べる列)' }),
  rel: 1e-9, absD: 1e-12, slopeAbs: 2e-6, lineK: 3,   // 傾きの葉は数の微分(T₀ と 1.02 T₀ の差)なので、Math の関数の最後の桁で 1e-9 を越えて動く —— 絶対 2e-6 で比べる
  nBoot: 200,
  walls: Object.freeze([0.01, 0.005, 0.0025]),
  // 組(記録の id)—— 役: firstLine = 走行の前に固定した最初の線・addedCol = 後から足した列・refixLine = 線を先に固定した回し直し・record = 記録
  groups: Object.freeze(['SQ-P-v010-old', 'SQ-P-v005-old', 'SQ-P-v005-new', 'SQ-P-v0025-new', 'SQ-Q-v010-old', 'SQ-Q-v005-old', 'SQ-Q-v0025-new']),
  pairs: Object.freeze([['SQ-P-v010-old', 'SQ-P-v005-old'], ['SQ-P-v005-new', 'SQ-P-v0025-new'], ['SQ-Q-v010-old', 'SQ-Q-v005-old'], ['SQ-P-v0025-new', 'SQ-Q-v0025-new']]),
  // 零試験 z5 の照らし: 組ごとの「箱 − B ÷ σ」を 2 桁で(探索の記録に書かれた数 —— 桁を決める)。数え直した数を、2 桁に丸めて比べる
  expectZ: Object.freeze({ 'SQ-P-v010-old': 3.22, 'SQ-P-v005-old': 0.47, 'SQ-P-v005-new': 1.02, 'SQ-P-v0025-new': 1.75, 'SQ-Q-v010-old': 1.41, 'SQ-Q-v005-old': 0.54, 'SQ-Q-v0025-new': -0.93 }),
  surfRows: 18, thinRows: 2, seedsPerGroup: 8, h2Rows: 8, viscRows: 4, eta2Rows: 5, zeroRecRows: 16,
  fitTol: 1e-9, cutT: Object.freeze({ He: Object.freeze([293.153, 23.2, 100, 500]), H2: Object.freeze([298.15, 98.15]) }),
});

/* ───────── 形 ───────── */
export const formP = (rec) => L.formR96(rec.forms.P.E, rec.forms.P.C, rec.forms.P.rc);
export const formQ = (rec) => L.formOld(rec.forms.Q.E, rec.forms.Q.nu, rec.forms.Q.eps, rec.forms.Q.rc);

/* ───────── (i) 古典の当てと、切ることの効き ───────── */
/** 切らない形の古典の当て(探索の器の段 FIT と同じ式・同じ初めの値)。tabs は水素の向きの表(重い —— 1 回だけ作る) */
export function fitClassical(rec, tabs) {
  const q = rec.fit.quantumHe, tgM = rec.fit.He.targets, tgH = rec.fit.H2.targets;
  const sM = I6.solve2((y) => tgM.map(([K, b]) => L.Bseries9(toT(K), Math.exp(y[0]), Math.exp(y[1])) * V - b), [Math.log(q.E), Math.log(q.C)], { tol: 1e-10, h: 1e-6 });
  const sH = I6.solve2((y) => tgH.map(([K, b]) => L.BHfull(K, tabs, Math.exp(y[0]), Math.exp(y[1])) - b), [Math.log(4.86), Math.log(3.90)], { tol: 1e-7, h: 1e-5 });
  return { He: { E: sM.E, C: sM.C, status: sM.status, it: sM.it }, H2: { E: sH.E, C: sH.C, status: sH.status, it: sH.it } };
}
/** 切ることの B への効き(箱の形 − 切らない形・cm³/mol) */
export function cutEffect(fit, tabs) {
  const fm = L.formR96(fit.He.E, fit.He.C);
  const He = DECL.cutT.He.map((K) => { const T = toT(K), full = L.Bseries9(T, fit.He.E, fit.He.C) * V, box = L.Bbox(T, fm) * V; return { K, full: r9(full), box: r9(box), cut: r9(box - full) }; });
  const H2 = DECL.cutT.H2.map((K) => { const full = L.BHfull(K, tabs, fit.H2.E, fit.H2.C), box = L.BHcut(K, tabs, fit.H2.E, fit.H2.C); return { K, full: r9(full), box: r9(box), cut: r9(box - full) }; });
  return { He, H2 };
}
/** 当ての照らし: 数え直した E・C と記録の数(相対 1e-9)・切ることの効きと記録の数(絶対 1e-6 cm³/mol) */
export function fitZero(fit, cut, rec) {
  const rows = [['He.E', fit.He.E, rec.fit.He.E], ['He.C', fit.He.C, rec.fit.He.C], ['H2.E', fit.H2.E, rec.fit.H2.E], ['H2.C', fit.H2.C, rec.fit.H2.C]].map(([k, a, b]) => { const rel = Math.abs(a - b) / Math.abs(b); return { k, mine: a, rec: b, rel: r6(rel), ok: rel <= DECL.fitTol }; });
  const cutRows = [...cut.He.map((c) => ['He@' + c.K, c.cut, rec.fit.cutM.find((x) => x.K === c.K).cut]), ...cut.H2.map((c) => ['H2@' + c.K, c.cut, rec.fit.cutH.find((x) => x.K === c.K).cut])]
    .map(([k, a, b]) => ({ k, mine: a, rec: r9(b), abs: r9(Math.abs(a - b)), ok: Math.abs(a - b) <= 1e-6 }));
  return { rows, cutRows, ok: rows.every((r) => r.ok) && cutRows.every((r) => r.ok) && fit.He.status === 'ok' && fit.H2.status === 'ok' };
}

/* ───────── 零試験 z1〜z3 ───────── */
export function zeroTests(fit) {
  const E = fit.He.E, C = fit.He.C, fm = L.formR96(E, C);
  // 相対の差は、その温度の B と 293.153 K の B の大きい方で割る(23.2 K の B は、当てで 0 に置いた所なので)
  const Bref = Math.abs(L.Bseries9(toT(293.153), E, C));
  const z1 = [5, 23.2, 100, 293.153, 500].map((K) => { const T = toT(K), a = L.BfullNum(T, E, C), b = L.Bseries9(T, E, C); return { K, num: r9(a * V), series: r9(b * V), rel: Math.abs(a - b) / Math.max(Math.abs(b), Bref) }; });
  const fc = L.forceCheck(fm);
  const z3rows = [];
  for (const fT of [1, 1.6]) for (const u of [0.0025, 0.005, 0.01, 0.05]) { const T = fT * T0, c = S.wallRatio(u, T), n = S.wallRatioNum(u, T); z3rows.push({ fT, u, closed: c, num: n, rel: Math.abs(c - n) / n, first: 1 + S.wallDelta1(u, T) }); }
  const z3b = [1, 1.6].map((fT) => { const T = fT * T0, h = 1e-3, cen = (S.wallRatioNum(h, T) - S.wallRatioNum(-h, T)) / (2 * h), d1 = S.wallDelta1(1, T); return { fT, central: cen, delta1: d1, rel: Math.abs(cen - d1) / d1 }; });
  const out = {
    z1: { rows: z1.map((r) => Object.assign({}, r, { rel: r6(r.rel * 1e6) / 1e6 })), relMax: Math.max(...z1.map((r) => r.rel)), gate: 1e-8 },
    z2: { rel: fc.rel, gate: 1e-7 },
    z3: { rows: z3rows.map((r) => ({ fT: r.fT, u: r.u, closed: r.closed, num: r.num, rel: r.rel < 1e-12 ? 0 : r6(r.rel * 1e6) / 1e6, first: r.first })), relMax: Math.max(...z3rows.map((r) => r.rel)), gate: 1e-6 },
    z3b: { rows: z3b.map((r) => ({ fT: r.fT, central: r.central, delta1: r.delta1 })), relMax: Math.max(...z3b.map((r) => r.rel)), gate: 1e-6 },
  };
  out.z1.ok = out.z1.relMax <= out.z1.gate; out.z2.ok = out.z2.rel <= out.z2.gate; out.z3.ok = out.z3.relMax <= out.z3.gate; out.z3b.ok = out.z3b.relMax <= out.z3b.gate;
  // 葉は桁を落として持つ(尺度の走り直しで最後の桁が動く)
  out.z1.relMax = out.z1.relMax < 1e-12 ? 0 : Number(out.z1.relMax.toExponential(1)); out.z2.rel = Number(out.z2.rel.toExponential(1)); out.z3.relMax = out.z3.relMax < 1e-12 ? 0 : Number(out.z3.relMax.toExponential(1)); out.z3b.relMax = Number(out.z3b.relMax.toExponential(1));
  out.ok = out.z1.ok && out.z2.ok && out.z3.ok && out.z3b.ok;
  return out;
}

/* ───────── (ii) 面の点からの見込み ───────── */
export function predictRec(rec, o = {}) {
  const q = L.predict(rec.surf.rows, formP(rec), { nBoot: o.nBoot ?? DECL.nBoot });
  const p = q.pred, Dn = [0.0125, 0.05, 0.0707, 0.1];
  const out = { A: p.A.T, B: p.B.T, Ap: p.Ap.T, App: p.App.T, A_p: p.A.p, B_p: p.B.p, A_W: p.A.W / T0, v1: p.v1.T, Draw: p.D, D: p.D.map(r9), DoverN: p.D.map((x, i) => r9(x / Dn[i])), Dn, cycRaw: p.cyc.sum, cyc: r9(p.cyc.sum), B0: q.meta.B0,
    fit: { cZ: q.fit.cZ, cU: q.fit.cU, chi2Z: r6(q.fit.chi2Z), chi2U: r6(q.fit.chi2U), dofZ: q.fit.dofZ, dofU: q.fit.dofU }, nPts: q.pts.length };
  if (q.boot) {
    out.boot = Object.fromEntries(Object.entries(q.boot).map(([k, v]) => [k, { m: r9(v.m), sd: r9(v.sd) }]));
    out.slope = Object.fromEntries(Object.entries(q.slope).map(([k, v]) => [k, r6(v)]));
    out.slopeRaw = q.slope; out.bootRaw = q.boot;
    out.line1 = [['D05', 0.05, 1], ['D0707', 0.0707, 2], ['D1', 0.1, 3]].map(([k, n, i]) => { const v = p.D[i] / n, s = q.boot[k].sd / n; return { n, DnT: r9(v), sigma: r9(s), ratio: r6(v / s), inside: Math.abs(v) <= DECL.lineK * s }; });
    out.cycSd = r9(q.boot.cyc.sd);
  }
  return out;
}
/** 零試験 z4: 当て直した見込みの数が記録の数と同じ(揺らしの種を固定して —— 相対 1e-9・差の型の葉は絶対 1e-12 も) */
export function zeroPred(P, R) {
  const pairs = [['A', P.A, R.A.T, 0], ['B', P.B, R.B.T, 0], ['Ap', P.Ap, R.Ap.T, 0], ['App', P.App, R.App.T, 0], ['v1', P.v1, R.v1, 0], ['A_W', P.A_W, R.A.W / T0, 0], ['cyc', P.cycRaw, R.cyc.sum, 1]];
  P.Draw.forEach((x, i) => pairs.push(['D' + P.Dn[i], x, R.D[i], 1]));
  if (P.bootRaw) { for (const k of ['A_T', 'B_T', 'Ap_T', 'App_T', 'D05', 'D0707', 'D1', 'cyc']) pairs.push(['boot.' + k + '.sd', P.bootRaw[k].sd, R.boot[k].sd, 0]);
    for (const k of ['A', 'B', 'Ap', 'App']) pairs.push(['slope.' + k, P.slopeRaw[k], R.slope[k], 2]); }
  const rows = pairs.map(([k, a, b, isD]) => { const d = Math.abs(a - b), rel = d === 0 ? 0 : d / Math.max(Math.abs(a), Math.abs(b));
    return { k, rel: rel < 1e-15 ? 0 : Number(rel.toExponential(1)), ok: Number.isFinite(a) && Number.isFinite(b) && (isD === 2 ? d <= DECL.slopeAbs : (rel <= DECL.rel || (isD === 1 && d <= DECL.absD))) }; });
  return { rows, n: rows.length, ok: rows.every((r) => r.ok) };
}

/* ───────── (iii) 壁の分の式 ───────── */
export function wRec(rec) {
  const out = {};
  for (const f of ['P', 'Q']) { const t = S.wTable(f === 'P' ? formP(rec) : formQ(rec)), R = rec.w[f];
    out[f] = { base: t.base.T, rows: t.rows.map((r) => ({ u: r.u, w: r9(r.w), dW: r9(r.dW), wExact: r9(r.wExact), ratioExact: r6(r.wExact / r.w), delta0: r9(r.delta0) })),
      zero: t.rows.map((r, i) => { const a = R.rows[i]; return { u: r.u, ok: a.u === r.u && Math.abs(r.w - a.w) <= DECL.rel * Math.abs(a.w) + DECL.absD && Math.abs(r.dW - a.dW) <= DECL.rel * Math.abs(a.dW) + DECL.absD && Math.abs(r.wExact - a.wExact) <= DECL.rel * Math.abs(a.wExact) + DECL.absD }; }) };
    out[f].ok = out[f].zero.every((z) => z.ok) && Math.abs(t.base.T - R.base.T) <= DECL.rel * R.base.T; }
  return out;
}
/** w(u) を記録の数から引く(読みの列)—— 組の u に合う行 */
export const wAt = (rec, form, u) => rec.w[form].rows.find((r) => r.u === u).w;

/* ───────── (iv) 圧縮の箱の記録からの組ごとの数 ───────── */
const groupOf = (rec, id) => { const g = rec.squeeze.find((x) => x.id === id); if (!g) throw new Error('記録に組が無い: ' + id); return g; };
export function groupStat(rec, id) {
  const g = groupOf(rec, id), P = rec.pred[g.form], sl = P.slope.B, sB = P.boot.B_T.sd;
  const rB = g.rows.map((r) => r.T1 - (P.B.T + sl * (r.Ts - 1)));
  const rBok = g.rows.every((r, i) => Math.abs(rB[i] - r.rB) <= 1e-12);   // 種ごとの数を、記録の見込みから作り直して、記録の行の数と同じ
  const T1 = ms(g.rows.map((r) => r.T1)), d = ms(rB), sig = Math.sqrt(d.se ** 2 + sB ** 2), z = d.m / sig, w = wAt(rec, g.form, g.vw);
  const led = Math.max(...g.rows.map((r) => Math.abs(r.ledger)));
  return { id, form: g.form, vw: g.vw, seedSet: g.seedSet, role: g.role, flags: g.flags, n: g.rows.length,
    box: r9(T1.m), boxSe: r9(T1.se), boxSd: r9(T1.sd), predB: P.B.T, sB: r9(sB), diff: r9(d.m), diffSe: r9(d.se), sigma: r9(sig), z: r6(z), z2: Number(z.toFixed(2)), inside: Math.abs(z) <= DECL.lineK,
    w: r9(w), diffMinusW: r9(d.m - w), zMinusW: r6((d.m - w) / sig), ledgerMax: Number(led.toExponential(2)), gateAll: g.rows.every((r) => r.gate && Math.abs(r.ledger) <= 1e-4), rBok };
}
/** 同じ種の対の差(箱どうし —— 種ごとの T の倍率の差の平均 ± 標準偏差 ÷ √本数) */
export function pairStat(rec, a, b) {
  const A = groupOf(rec, a), B = groupOf(rec, b), seeds = A.rows.map((r) => r.seed);
  if (!(B.rows.length === A.rows.length && B.rows.every((r, i) => r.seed === seeds[i]))) throw new Error('同じ種の対に成らない: ' + a + '・' + b);
  const d = ms(A.rows.map((r, i) => r.T1 - B.rows[i].T1)), wd = A.form === B.form ? wAt(rec, A.form, A.vw) - wAt(rec, B.form, B.vw) : null;
  return { a, b, n: d.n, diff: r9(d.m), se: r9(d.se), sd: r9(d.sd), z: r6(d.m / d.se), wDiff: wd === null ? null : r9(wd), predDiff: A.form === B.form ? null : r9(rec.pred[A.form].B.T - rec.pred[B.form].B.T) };
}
/** z5: 組ごとの「箱 − B ÷ σ」(2 桁)が、探索の記録に書かれた数と同じ */
export function zeroGroups(groups) {
  const rows = groups.map((g) => ({ id: g.id, z2: g.z2, expect: DECL.expectZ[g.id], ok: Math.abs(g.z2 - DECL.expectZ[g.id]) < 0.0051 && g.rBok }));
  return { rows, ok: rows.every((r) => r.ok) && rows.length === DECL.groups.length };
}

/* ───────── 水素の圧縮の箱・箱の粘性・2 つの粒の式(記録の平均 —— 数え直さない) ───────── */
export function h2Of(rec) {
  const r = rec.h2.rows, t = ms(r.map((x) => x.Teq1)), v = ms(r.map((x) => x.v1eq)), d = ms(r.map((x) => x.Teq1 - x.v1eq)), k = ms(r.map((x) => x.T1));
  return { n: r.length, Teq1: r9(t.m), Teq1Se: r9(t.se), Teq1Sd: r9(t.sd), v1eq: r9(v.m), diff: r9(d.m), diffSe: r9(d.se), z: r6(d.m / d.se), Tkin1: r9(k.m), Tkin1Se: r9(k.se), thin: r9(Math.pow(2, 2 / 5)), vw: rec.h2.args.vw,
    ledgerMax: Number(Math.max(...r.map((x) => Math.abs(x.ledger))).toExponential(2)) };
}
export function viscOf(rec) {
  const b = ms(rec.visc.rows.map((x) => x.eta10)), e = ms(rec.visc.eta2.rows.map((x) => x.eta)), rd = ms(rec.visc.eta2.rows.map((x) => x.rDe));
  return { n: b.n, box10: r9(b.m), box10Se: r9(b.se), box10Sd: r9(b.sd), box20: r9(ms(rec.visc.rows.map((x) => x.eta20)).m), box40: r9(ms(rec.visc.rows.map((x) => x.eta40)).m),
    eta2: r9(e.m), eta2Se: r9(e.se), nEta2: e.n, rhoDeta: r9(rd.m), diff: r9(b.m - e.m), z: r6((b.m - e.m) / Math.hypot(b.se, e.se)), pct: r6((b.m / e.m - 1) * 100) };
}

/* ───────── 公開の第360便b の記録との照らし(これまでの主の候補・壁 0.01 の行と見込み) ───────── */
export function cross360b(rec, rec360) {
  const g = groupOf(rec, 'SQ-Q-v010-old'), t = rec360.rows.find((q) => q.id === 'C-force-dense-Tratio'), s = rec360.rows.find((q) => q.id === 'C-force-dense-Tstart'), P = rec360.pred.force;
  const seedsOk = JSON.stringify(t.seeds) === JSON.stringify(g.rows.map((r) => r.seed)), T1ok = g.rows.every((r, i) => r.T1 === t.perSeed[i]), Tsok = g.rows.every((r, i) => r.Ts === s.perSeed[i]);
  const predOk = rec.pred.Q.A.T === P.A && rec.pred.Q.B.T === P.B && rec.pred.Q.boot.B_T.sd === P.boot.B_T.sd;
  const formOk = rec.forms.Q.E === rec360.forms.force.He.E && rec.forms.Q.eps === rec360.forms.force.He.eps && rec.forms.Q.nu === rec360.forms.force.He.nu;
  return { seedsOk, T1ok, Tsok, predOk, formOk, ok: seedsOk && T1ok && Tsok && predOk && formOk };
}

/* ───────── 記録の型 ───────── */
export function recShape(rec) {
  const g = rec.squeeze, need = ['id', 'form', 'vw', 'seedSet', 'role', 'flags', 'mouth', 'args', 'N', 'n', 'dt', 'node', 'ranAt', 'rows'];
  const grpOk = g.length === DECL.groups.length && g.every((x, i) => x.id === DECL.groups[i] && need.every((k) => x[k] !== undefined) && x.rows.length === DECL.seedsPerGroup && /^v\d+\.\d+\.\d+$/.test(x.node) && /^\d{4}-\d{2}-\d{2}$/.test(x.ranAt)
    && /^tests\/lib-w358[a-z]+-[a-zA-Z0-9]+\.mjs の /.test(x.mouth) && x.flags.every((f) => f in rec.flagsLegend) && x.rows.every((r) => ['seed', 'Ts', 'T1', 'Wn', 'ledger', 'B', 'rB'].every((k) => Number.isFinite(r[k])) && /^\d{4}-\d{2}-\d{2}T/.test(r.startedUtc)));
  const roles = Object.fromEntries(g.map((x) => [x.id, x.role]));
  const roleOk = roles['SQ-P-v010-old'] === 'firstLine' && roles['SQ-P-v005-old'] === 'addedCol' && roles['SQ-P-v0025-new'] === 'refixLine' && g.filter((x) => x.role === 'firstLine').length === 1 && g.filter((x) => x.role === 'refixLine').length === 1;
  const F = rec.fixed, fixOk = F.predFixCommitAt < F.firstSqueezeRunAt && F.refixCommitAt < F.firstRefixRunAt && F.firstSqueezeRunAt < F.addedColFirstRunAt && F.addedColFirstRunAt < F.refixCommitAt;
  const surfOk = rec.surf.rows.length === DECL.surfRows && rec.surf.rows.every((q) => ['n', 'fT', 'k', 'T', 'Z', 'u', 'seZ', 'seU'].every((k) => Number.isFinite(q[k]))) && rec.thin.rows.length === DECL.thinRows;
  const otherOk = rec.h2.rows.length === DECL.h2Rows && rec.visc.rows.length === DECL.viscRows && rec.visc.eta2.rows.length === DECL.eta2Rows && rec.zero.length === DECL.zeroRecRows && rec.zero.every((z) => z.ok === true);
  return { nGroups: g.length, grpOk, roleOk, fixOk, surfOk, otherOk, ok: grpOk && roleOk && fixOk && surfOk && otherOk };
}

/* ───────── 本体 ───────── */
/** tabs(水素の向きの表)は器が 1 回作って渡す(重い)。rec360 は公開の第360便b の記録 */
export function tablesAll(rec, rec360, tabs) {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const J = {};
  const fit = fitClassical(rec, tabs); mark('fit');
  J.cut = cutEffect(fit, tabs); J.fit = { He: { E: fit.He.E, C: fit.He.C, status: fit.He.status, it: fit.He.it }, H2: { E: fit.H2.E, C: fit.H2.C, status: fit.H2.status, it: fit.H2.it } };
  J.fitZero = fitZero(fit, J.cut, rec); mark('cut');
  J.z = zeroTests(fit); mark('zero');
  const P = predictRec(rec); J.zeroPred = zeroPred(P, rec.pred.P);
  delete P.Draw; delete P.cycRaw; delete P.slopeRaw; delete P.bootRaw; J.pred = P; mark('pred');
  J.w = wRec(rec); mark('w');
  Object.assign(J, tablesRec(rec, rec360)); mark('rec');
  J.timing = tm;
  return J;
}
/** 記録の数の表(組・対・水素・粘性・第360便b との照らし)—— QA はこの口を作り直す */
export function tablesRec(rec, rec360) {
  const J = {};
  J.groups = DECL.groups.map((id) => groupStat(rec, id));
  J.zeroGroups = zeroGroups(J.groups);
  J.pairs = DECL.pairs.map(([a, b]) => pairStat(rec, a, b));
  J.h2 = h2Of(rec); J.visc = viscOf(rec);
  J.cross360b = cross360b(rec, rec360);
  J.fixed = rec.fixed;
  return J;
}
export function finish(J, rec) {
  J.shape = recShape(rec);
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function gatesOf(J) {
  return {
    fit: J.fitZero.ok, z1: J.z.z1.ok, z2: J.z.z2.ok, z3: J.z.z3.ok && J.z.z3b.ok, z4: J.zeroPred.ok, z5: J.zeroGroups.ok,
    w: J.w.P.ok && J.w.Q.ok, cross360b: J.cross360b.ok, recShape: J.shape.ok,
    finite: [...J.groups.map((g) => g.z), ...J.pairs.map((p) => p.diff), J.h2.Teq1, J.visc.box10, ...J.pred.line1.map((l) => l.ratio)].every(Number.isFinite),
  };
}
