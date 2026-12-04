// 第360便a(統括の検証項目 R535): **論文 5 の気体の圧力(古典の式の版)—— 主の候補(力の形・冪 12)を、与えられた値(文献の値・未照合)に当てて、粘性・自己拡散 × 密度 ÷ 粘性・押しの外れ・違う種の対を並べる —— 純関数の lib**
//   主の候補: 同じ種の原子の対に u(r) = E_X (1/r)^12 − E_X r_c^{−12} − ε_X (1/r − 1/r_c)(r < r_c = 4)。物理化学の側の「柔らかい球」と同じ形で、形そのものに、仮説に固有の所は無い。
//   原仮定者の回答(2026-11-29)で、気体の圧力の主の候補を、この力の形(冪 12)に替えた。隣の冪 10・11 は、並べる列(同じ的で当て直す —— 主の冪は選び直さない)。
//   ヘリウム = 単原子(質量 4)・水素 = 長さを固定した一対(端の原子どうし 4 つの対の和)。気体ごとに数 2 つ(E_X・ε_X)を、的 2 つに当てる。
//   探索の lib(tests/lib-w358bd-refit.mjs・tests/lib-w358ba-force.mjs・tests/lib-w358bb-forcebox.mjs —— 1 字も変えない)を import して口を呼び、宣言した小さい表を、その場で数え直す。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数は探索の lib の口の、定めた種の線形合同のまま。
//
// ■ 式(探索の lib のまま —— この lib は口を呼ぶだけ)
//   (B) 押しの外れ ÷ 密度 B(T) = −2π ∫ (e^{−u/T} − 1) r² dr(古典の配置の積分 —— 低い温度の量子の効きは入れていない。量子の効きは、原仮定者の指示(2026-11-29)で、次の段で、計算を合わせるのに必要な範囲で入れる —— この段の数は、入れる前の、古典の式の数)。ヘリウムは台形 4 万点(乱数なし)・
//       水素は向きの組の表(種 2・組 8000・重心の距離の区切り 960)—— 標本の誤差は、向きの組の半分ずつの B の差の半分。
//   (F) 当て直し: (ln E, ε) のニュートン(探索の lib の solveEF)・範囲は 300 K の正面の折り返し 0.3〜3・ε は 0〜5 倍。的は気体ごとに 2 つ(DECL.targets)。
//   (K) 粘性 η = 5T/(8 Ω⁽²²⁾)・自己拡散 × 密度 ÷ 粘性 = (3/5) Ω⁽²²⁾/Ω⁽¹¹⁾(2 つの粒の出会いの式の第 1 近似 —— 探索の lib の etaDiffF)。
//   (C) 違う種の対(ヘリウムの原子と水素の端の原子)B_HM: 探索の lib の B2cross(向きはガウス–ルジャンドル 48 点・乱数なし)。
//       置き方 ア E_HM = √(E_He E_H)・ε_HM = √(ε_He ε_H)(主)/イ 300 K の正面の折り返しが 2 つの気体の算術平均(ε は ア)—— 並べる。2 つの気体は同じ冪。
// ■ 宣言(走行の前に固定 —— 見た後に替えない)は DECL。主の数の組(冪 12・与えられた値を的に当てた数)は MAIN に定数で置き、当て直しがその数を返すことを門で見る。
//   粘性は、ヘリウムだけを数え直す(標本 4000・種 41 —— 探索の表の標本 2 万・種 41 + 4 本より減らした)。水素の粘性と自己拡散は、探索の走行の記録(器は数えない)。
export const LIB_VERSION = 'w360a-softgas-lib-1';
import * as R from './lib-w358bd-refit.mjs';
import * as F from './lib-w358ba-force.mjs';
import * as G from './lib-w358bb-forcebox.mjs';

/** 与えられた値(文献の値・未照合 —— 出典の名は照合の後に書く。種別だけ)—— 探索の lib の GIVEN をそのまま */
export const GIVEN = R.GIVEN;
/** 主の数の組(冪 12・与えられた値の的に当てた数 —— 探索の当て直しの値) */
export const MAIN = Object.freeze({ nu: 12, M: Object.freeze({ E: 0.6694133809382612, eps: 0.15244362638202988 }), H: Object.freeze({ E: 1.2338286454779306, eps: 0.2367709862833806 }) });
/** 宣言 */
export const DECL = Object.freeze({
  form: 'soft-r^-nu + 1/r 引き合い', rc: F.RC, nuMain: 12, nuList: Object.freeze(R.NU_LIST.slice()),
  targets: Object.freeze({ M: Object.freeze(R.TARGETS_NEW.M.map((q) => Object.freeze(q.slice()))), H: Object.freeze(R.TARGETS_NEW.H.map((q) => Object.freeze(q.slice()))) }),
  targetsOld: Object.freeze({ M: Object.freeze(F.TARGETS.M.map((q) => Object.freeze(q.slice()))), H: Object.freeze(F.TARGETS.H.map((q) => Object.freeze(q.slice()))) }),
  tabH: Object.freeze({ K: 8000, nR: 960, seed: 2 }),
  TBM: Object.freeze(R.T_BM.slice()), TBH: Object.freeze(R.T_BH.slice()), TB223: 223.152,
  TzeroH: Object.freeze([]),                                             // 水素の B が 0 に成る温度は数えない(1 回 約 9 秒 —— 本体の時間の内に。探索の表の値は報告の側)
  lowK: 24,                                                              // ヘリウムの 24 K 以下の B は古典の式(量子の効きを入れていない)—— 表の行の名に書く
  TBHMmain: Object.freeze(R.T_BHM.slice()), TBHMside: Object.freeze([50, 100, 300, 500]),   // 違う種の対: 主の冪は 11 温度・隣の冪は 4 温度(本体の時間の内に)
  rules: Object.freeze(['a', 'b']),
  eta: Object.freeze({ kind: 'M', TK: Object.freeze(R.T_ETA4.slice()), nS: 4000, seed: 41, rDeSeeds: Object.freeze([41, 1, 1009]), cN: 0.02, cF: 0.05 }),
  explored: Object.freeze({ nS: 20000, nSH: 12000, seedEta: 41, rDeSeedsM: Object.freeze([41, 1, 1009, 20011, 300007]), rDeSeedsH: Object.freeze([41, 1]), TK5: Object.freeze(R.T_ETA5.slice()) }),
  reduced: '粘性の標本を 2 万 → 4000・自己拡散 × 密度 ÷ 粘性の種を 5 本 → 3 本(41・1・1009)に減らした(ヘリウムだけ —— 本体 1 回を 150 秒の内に)。水素の粘性と自己拡散は数え直さない(探索の走行の記録)',
  notRefit: Object.freeze(['違う種の対に効く数(置き方の外の数)', '気体ごとの冪']),
});

/* ───────── 口(探索の lib を呼ぶだけ) ───────── */
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));
export const ctxOf = (kind, nu) => (kind === 'H' ? { nu, tab: F.tableHf(nu, { K: DECL.tabH.K, nR: DECL.tabH.nR, seed: DECL.tabH.seed }) } : { nu });
const etaU = (kind) => F.etaUnit(kind, F.UNITS.ell, F.UNITS.tau);
const ms = (v) => { const m = v.reduce((x, y) => x + y, 0) / v.length, sd = v.length > 1 ? Math.sqrt(v.reduce((x, y) => x + (y - m) ** 2, 0) / (v.length - 1)) : null; return { mean: m, sd, se: sd === null ? null : sd / Math.sqrt(v.length), n: v.length }; };

/** (i) 当て直し(気体 2 × 冪の格子)。ctxs は口の中で作る(水素の向きの表は冪ごとに 1 枚) */
export function fitRows(ctxs, targets = DECL.targets) {
  const rows = [];
  for (const kind of ['M', 'H']) for (const nu of DECL.nuList) {
    const ctx = ctxs[kind + nu], s = R.refit(kind, nu, ctx, targets[kind]);
    const tg = targets[kind].map(([K, want]) => { const q = R.Bcm3(kind, K, s.E, s.eps, ctx); return { K, want, B: q.B, err: q.err, resid: r9(q.B - want) }; });
    const onEdge = s.tries.find((q) => q.status === s.status && q.E === s.E)?.onEdge ?? null;
    rows.push({ kind, nu, E: s.E, eps: s.eps, epsRatio: s.epsRatio, rT300: s.rT300, status: s.status, onEdge, rangeE: s.range.E, rangeEps: s.range.eps, targets: tg });
  }
  return rows;
}
/** (ii) 押しの外れ B の温度の列(cm³/mol) */
export function bRows(fits, ctxs) {
  return fits.map((f) => { const ctx = ctxs[f.kind + f.nu], Ks = f.kind === 'M' ? DECL.TBM : DECL.TBH;
    const B = Ks.map((K) => { const q = R.Bcm3(f.kind, K, f.E, f.eps, ctx); return { K, B: q.B, err: q.err, classical: f.kind === 'M' && K <= DECL.lowK }; });
    const doTz = f.kind === 'M' || DECL.TzeroH.includes(f.nu);
    return { kind: f.kind, nu: f.nu, B, Tzero: doTz ? R.Tzero(f.kind, f.E, f.eps, ctx) : null, B223: f.kind === 'M' ? R.Bcm3('M', DECL.TB223, f.E, f.eps, ctx).B : null }; });
}
/** (iii) 違う種の対 B_HM(置き方 2 つ) */
export function bhmRows(fits) {
  const rows = [];
  for (const nu of DECL.nuList) { const PM = fits.find((f) => f.kind === 'M' && f.nu === nu), PH = fits.find((f) => f.kind === 'H' && f.nu === nu), Ks = nu === DECL.nuMain ? DECL.TBHMmain : DECL.TBHMside;
    for (const rule of DECL.rules) { const cr = R.crossRuleP(rule, PM, PH, nu); rows.push({ nu, rule, E: cr.E, eps: cr.eps, B: Ks.map((K) => ({ K, B: R.BHMcm3(K, cr) })) }); } }
  return rows;
}
/** (iv) ヘリウムの粘性(4 温度)・温度への依り方(4 点の ln η の傾き —— 標本を 10 の塊に分けた塊ごとの傾きの平均の標準誤差)・自己拡散 × 密度 ÷ 粘性(300 K・種 3 本) */
export function etaRows(fits) {
  const E = DECL.eta, out = [];
  for (const nu of DECL.nuList) { const P = fits.find((f) => f.kind === E.kind && f.nu === nu), o = { E: P.E, nu, eps: P.eps, nS: E.nS, cN: E.cN, cF: E.cF };
    const rows = E.TK.map((K) => F.etaDiffF(F.toT(K), E.kind, Object.assign({ seed: E.seed }, o)));
    const slope = F.slopeLog(E.TK, rows.map((r) => r.eta)), blk = Array.from({ length: 10 }, (_, b) => F.slopeLog(E.TK, rows.map((r) => r.blocks[b].eta))), sb = ms(blk);
    const r300 = rows[E.TK.indexOf(300)], seeds = E.rDeSeeds.map((sd) => { const r = sd === E.seed ? r300 : F.etaDiffF(F.toT(300), E.kind, Object.assign({ seed: sd }, o)); return { seed: sd, rDe: r.rhoDoverEta, rDeErr: r.rhoDoverEtaErr, eta: r.eta * etaU(E.kind), etaErr: r.err * etaU(E.kind), dEmaxT: r.dEmaxT, nGuard: r.nGuard }; });
    const a = ms(seeds.map((q) => q.rDe));
    out.push({ kind: E.kind, nu, nS: E.nS, pts: rows.map((r, i) => ({ K: E.TK[i], eta: r.eta * etaU(E.kind), err: r.err * etaU(E.kind), dEmaxT: r.dEmaxT, nGuard: r.nGuard })), slope, slopeSe: sb.se,
      rDe: { seeds, mean: a.mean, sd: a.sd, se: a.se, n: a.n } });
  }
  return out;
}
/** (v) 与えられた値との差の表(GIVEN から —— 差の葉は 9 桁に丸める) */
export function givenRows(J) {
  const g = GIVEN, out = { eta: [], slope: [], rDe: [], BM: [], BH: [], BHM: [] };
  for (const e of J.eta) { for (const p of e.pts) { const i = g.etaM.K.indexOf(p.K); out.eta.push({ nu: e.nu, K: p.K, v: p.eta, given: g.etaM.v[i], rel: r9(p.eta / g.etaM.v[i] - 1) }); }
    out.slope.push({ kind: 'M', nu: e.nu, v: e.slope, given: g.slope.M, diff: r9(e.slope - g.slope.M) });
    for (const q of g.rDeM) out.rDe.push({ kind: 'M', nu: e.nu, v: e.rDe.mean, given: q.v, src: q.src, diff: r9(e.rDe.mean - q.v) }); }
  for (const b of J.B) {
    if (b.kind === 'M') for (const q of b.B) { const gr = g.BM.rows[q.K]; if (!gr) continue; gr.forEach((gv, k) => { if (gv !== null) out.BM.push({ nu: b.nu, K: q.K, v: q.B, given: gv, src: g.BM['src' + (k + 1)], diff: r9(q.B - gv), classical: q.classical }); }); }
    else for (const q of b.B) {
      const m = g.BHn_meas.rows[q.K], c = g.BHn_calc.rows[q.K], a = g.BHall.rows[q.K];
      if (m !== undefined) out.BH.push({ nu: b.nu, K: q.K, v: q.B, err: q.err, given: m, gErr: null, src: g.BHn_meas.src, diff: r9(q.B - m) });
      if (c) out.BH.push({ nu: b.nu, K: q.K, v: q.B, err: q.err, given: c[0], gErr: c[1], src: g.BHn_calc.src, diff: r9(q.B - c[0]) });
      if (a) out.BH.push({ nu: b.nu, K: q.K, v: q.B, err: q.err, given: a[0], gErr: a[1], src: g.BHall.src, diff: r9(q.B - a[0]) }); }
  }
  for (const h of J.BHM) for (const q of h.B) { const c = g.BHM_calc.rows[q.K], m = g.BHM_meas.rows[q.K];
    if (c) out.BHM.push({ nu: h.nu, rule: h.rule, K: q.K, v: q.B, given: c[0], gErr: c[1], src: g.BHM_calc.src, diff: r9(q.B - c[0]) });
    if (m !== undefined) out.BHM.push({ nu: h.nu, rule: h.rule, K: q.K, v: q.B, given: m, gErr: null, src: g.BHM_meas.src, diff: r9(q.B - m) }); }
  return out;
}

/* ───────── 零試験 ───────── */
const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);
export function pureScenes(ctxH12 = null) {
  const z = {};
  // z1 これまでの的(B が 0 に成る温度 23 K・100 K の −2.52)で当て直すと、探索の lib の PAR(これまでの当ての数)と同じ(相対 1e-9)
  { const cH = ctxH12 ?? ctxOf('H', 12), rows = ['M', 'H'].map((kind) => { const s = R.refit(kind, 12, kind === 'H' ? cH : { nu: 12 }, DECL.targetsOld[kind]), o = G.PAR[kind];
      return { kind, E: s.E, eps: s.eps, Eref: o.E, epsRef: o.eps, dE: r9(s.E / o.E - 1), dEps: r9(s.eps / o.eps - 1), status: s.status }; });
    z.z1 = { what: 'これまでの的(He B(293.153 K) 11.863・B(23 K) 0/H₂ B(298.15 K) 14.38・B(100 K) −2.52)で当て直す = 探索の lib tests/lib-w358bb-forcebox.mjs の PAR(相対 1e-9)', rows, ok: rows.every((q) => q.status === 'ok' && rel(q.E, q.Eref) <= 1e-9 && rel(q.eps, q.epsRef) <= 1e-9) }; }
  // z2 引き合い 0 の B = 閉じた式 (2π/3)(E/T)^{3/ν}Γ(1 − 3/ν)(届く長さ 40 で切る —— 冪 10・11・12)
  { const rows = []; for (const nu of DECL.nuList) for (const [T, E] of [[F.toT(300), 1], [F.toT(50), 0.7]]) { const v = F.B2Mf(T, E, nu, 0, { rc: 40, nR: 40000 }), ref = F.B2soft(T, E, nu); rows.push({ nu, T, E, v, ref, rel: r9(rel(v, ref)) }); }
    z.z2 = { what: '引き合い 0・届く長さ 40 の B(台形 4 万点)= (2π/3)(E/T)^{3/ν}Γ(1 − 3/ν)(相対 1e-6)', rows, ok: rows.every((q) => rel(q.v, q.ref) <= 1e-6) }; }
  // z3 置き方 ア・イ の口(値と冪を引数に取る)が、探索の lib の口(冪 12 とこれまでの値に固定)と bit で同じ・B_HM の口 = B2cross × 体積の単位
  { const rows = DECL.rules.map((rule) => { const a = R.crossRuleP(rule, G.PAR.M, G.PAR.H, 12), b = G.crossRule(rule), B = R.BHMcm3(300, a), B2 = G.B2cross(F.toT(300), b.E, b.nu, b.eps, 0.5 * F.UNITS.d) * F.UNITS.vol; return { rule, E: [a.E, b.E], eps: [a.eps, b.eps], B300: [B, B2] }; });
    z.z3 = { what: '置き方 ア・イ の口 = 探索の lib tests/lib-w358bb-forcebox.mjs の crossRule(bit)・B_HM(300 K)= B2cross × 体積の単位(bit)', rows, ok: rows.every((q) => q.E[0] === q.E[1] && q.eps[0] === q.eps[1] && q.B300[0] === q.B300[1]) }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
export const N_PURE = 3;

/* ───────── 本体の表と門 ───────── */
/** 表を全部作る(器の本体 —— 同期・settleRun が Math の関数をずらして走らせ直す) */
export function tablesAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const ctxs = {}; for (const kind of ['M', 'H']) for (const nu of DECL.nuList) ctxs[kind + nu] = ctxOf(kind, nu); mark('ctx');
  const J = {};
  J.fits = fitRows(ctxs); mark('fits');
  J.B = bRows(J.fits, ctxs); mark('B');
  J.BHM = bhmRows(J.fits); mark('BHM');
  J.eta = etaRows(J.fits); mark('eta');
  J.timing = tm;
  return J;
}
/** settle の後に足す欄(零試験・与えられた値との差・まとめ・門) */
export function finish(J) {
  J.pure = { scenes: pureScenes() };   // 零試験は Math の関数をずらさない走行で(bit の比べを、ずらした走り直しで揺らさない)
  J.pure.gates = pureGates(J.pure.scenes);
  J.given = givenRows(J);
  const fit = (k, nu) => J.fits.find((f) => f.kind === k && f.nu === nu), e = (nu) => J.eta.find((q) => q.nu === nu), bm = (nu, rule) => J.BHM.find((q) => q.nu === nu && q.rule === rule);
  J.summary = {
    main: { M: { E: fit('M', 12).E, eps: fit('M', 12).eps }, H: { E: fit('H', 12).E, eps: fit('H', 12).eps } },
    slopeM: Object.fromEntries(DECL.nuList.map((nu) => [nu, e(nu).slope])), eta300M: Object.fromEntries(DECL.nuList.map((nu) => [nu, e(nu).pts.find((p) => p.K === 300).eta])),
    rDeM: Object.fromEntries(DECL.nuList.map((nu) => [nu, e(nu).rDe.mean])),
    BHM300: Object.fromEntries(DECL.nuList.map((nu) => [nu, DECL.rules.map((r) => bm(nu, r).B.find((q) => q.K === 300).B)])),
    TzeroM: Object.fromEntries(DECL.nuList.map((nu) => [nu, J.B.find((b) => b.kind === 'M' && b.nu === nu).Tzero])), nPure: Object.keys(J.pure.gates).length,
  };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
// 第367便c: 門 fitHe・fitH・B・BHM・eta に、行の中の要素の温度(K)が宣言の温度の一覧(DECL.targets・DECL.TBM・DECL.TBH・DECL.TBHMmain・DECL.TBHMside・DECL.eta.TK)の全部を、ちょうど 1 回ずつ持つ条件を足した(既存の条件は、字を変えずに前に置いたまま)。
export function gatesOf(J) {
  const nF = 2 * DECL.nuList.length, fM = J.fits.filter((f) => f.kind === 'M'), fH = J.fits.filter((f) => f.kind === 'H'), m12 = (k) => J.fits.find((f) => f.kind === k && f.nu === DECL.nuMain);
  const inR = (f) => f.status === 'ok' && f.onEdge === false && f.E > f.rangeE[0] && f.E < f.rangeE[1] && f.eps > f.rangeEps[0] && f.eps < f.rangeEps[1];
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === N_PURE,
    fitHe: fM.length === DECL.nuList.length && fM.every((f) => f.targets.every((t) => Math.abs(t.resid) <= 1e-9)) && fM.every((f) => f.targets.length === DECL.targets.M.length && DECL.targets.M.every(([K]) => f.targets.filter((t) => t.K === K).length === 1)),
    fitH: fH.length === DECL.nuList.length && fH.every((f) => f.targets.every((t) => Math.abs(t.B - t.want) <= t.err && t.err > 0)) && fH.every((f) => f.targets.length === DECL.targets.H.length && DECL.targets.H.every(([K]) => f.targets.filter((t) => t.K === K).length === 1)),
    inRange: J.fits.length === nF && J.fits.every(inR),
    main: ['M', 'H'].every((k) => rel(m12(k).E, MAIN[k].E) <= 1e-9 && rel(m12(k).eps, MAIN[k].eps) <= 1e-9),
    B: J.B.length === nF && J.B.every((b) => b.B.length === (b.kind === 'M' ? DECL.TBM.length : DECL.TBH.length) && b.B.every((q) => Number.isFinite(q.B))) && J.B.filter((b) => b.kind === 'M' || DECL.TzeroH.includes(b.nu)).every((b) => Number.isFinite(b.Tzero)) && J.B.every((b) => (b.kind === 'M' ? DECL.TBM : DECL.TBH).every((K) => b.B.filter((q) => q.K === K).length === 1)),
    BHM: J.BHM.length === DECL.nuList.length * DECL.rules.length && J.BHM.every((h) => h.B.length === (h.nu === DECL.nuMain ? DECL.TBHMmain.length : DECL.TBHMside.length) && h.B.every((q) => Number.isFinite(q.B))) && J.BHM.every((h) => (h.nu === DECL.nuMain ? DECL.TBHMmain : DECL.TBHMside).every((K) => h.B.filter((q) => q.K === K).length === 1)),
    eta: J.eta.length === DECL.nuList.length && J.eta.every((q) => q.pts.length === DECL.eta.TK.length && q.pts.every((p) => Number.isFinite(p.eta) && p.nGuard === 0) && Number.isFinite(q.slope) && q.rDe.n === DECL.eta.rDeSeeds.length && q.rDe.seeds.every((s) => s.nGuard === 0)) && J.eta.every((q) => DECL.eta.TK.every((K) => q.pts.filter((p) => p.K === K).length === 1)),
  };
}
