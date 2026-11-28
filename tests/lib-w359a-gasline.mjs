// 第359便a(統括の検証項目 R529): **論文 5 の気体の圧力 —— ファンデルワールスの状態方程式の線と、主の列(近づけない距離は定数・引き合いは距離の 2 乗に反比例)の比べ —— 純関数の lib**
//   主の列: ヘリウム = 単原子(質量 4 の点)・水素 = 長さを固定した一対(質量 1 の粒 2 つ)。違う分子の原子どうしは近づけない距離 σ で弾性に返す(σ は定数)。
//   引き合いは違う分子の原子どうしに ε ÷ r²(位置のエネルギー −ε(1/r − 1/r_c)・届く長さ r_c は定数)。
//   この列は、物理化学の「決まった大きさの球 + 引き合い」と同じ形。仮説に固有の所(近づけない距離が、スピンと近づく速さで決まる形)は、この lib では扱わない。
//   探索の lib(tests/lib-w358an-vdw.mjs・tests/lib-w358ap-r6.mjs —— 1 字も変えない)を import して口を呼び、宣言した小さい表を、その場で数え直す。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数は探索の lib の口の、定めた種の線形合同のまま。
//
// ■ 式(2 つの粒の式 —— 近づけない距離が速さに依らないとき、押しの外れ ÷ 密度 B(T) = lim (Z − 1) ÷ n は 2 つの粒の配置だけで決まる)
//   (M) B(T) = 2π [ σ³/3 + ∫_σ^{r_c} r² (1 − e^{ε(1/r − 1/r_c)/T}) dr ](探索の lib の B2M)。
//   (H) B(T) = ½ ∫ d³R ⟨1 − e^{−U₂/T}⟩_向き(端の粒の 4 つの対・向きの組 K を定めた種で —— 探索の lib の tableH・B2H)。向きの組を半分ずつに分けた差の半分を「標本の誤差」とする。
//   ファンデルワールスの式の線: B = b − a ÷ (R T)(与えられた a・b —— 文献の値・未照合)。
//   a・b の読み: B(T) を 1/T の直線に当てる(探索の lib の fitBA)。当てる温度 = 気体ごとの B = 0 の温度 T_B の [0.5, 4] 倍を、温度の逆数で等間隔の 8 点(探索の lib の fitGas・tset)。
//   単位: 長さ ℓ³ = b_He ÷ (N_A b_M)・温度 τ = (a_He ÷ (R b_He)) ÷ (a_M ÷ b_M)(探索の lib の unitMap)。
// ■ 置いた形(宣言 —— 探索で定めた値をそのまま写す。見た後に替えない)
//   ヘリウム σ 1・ε 0.1/水素 σ 0.9064086914062499(比)・ε 0.1798089…(比 1.7980892372736657)・結びの長さ d 0.27957287884203885(= 0.74 Å ÷ ℓ)・r_c 4。
//   合わせに使った数 4 つ: ヘリウムの b・a → 長さと温度の単位/水素の b の比・a の比 → 近づけない距離の比・引き合いの強さの比。
export const LIB_VERSION = 'w359a-gasline-lib-1';
import * as VW from './lib-w358an-vdw.mjs';
import * as AP from './lib-w358ap-r6.mjs';

/** 与えられた値(文献の値・未照合 —— 外の資料は見ていない)。L²·bar/mol²・L/mol・Å・cm³/mol */
export const GIVEN = Object.freeze({
  He: Object.freeze({ a: AP.LIT.He.a, b: AP.LIT.He.b }), H2: Object.freeze({ a: AP.LIT.H2.a, b: AP.LIT.H2.b }),
  bondH2A: AP.LIT.bondH2,
  real300: Object.freeze({ He: AP.LIT.mem.B300He, H2: AP.LIT.mem.B300H2 }),   // 300 K の押しの外れ ÷ 密度(与えられた値・未照合 —— 式の線と実在の値の違いを 1 行書くためだけ)
  R: AP.CONST.R, NA: AP.CONST.NA,
});
/** 置いた形と当てる温度(宣言) */
export const DECL = Object.freeze({
  form: 'r2', rc: AP.RC, epsM: AP.EPS.r2, sigM: 1,
  sigH: 0.9064086914062499, epsRatio: 1.7980892372736657, dH: 0.27957287884203885,
  range: Object.freeze(AP.RANGES.main.slice()), rangesCmp: Object.freeze({ lo: Object.freeze(AP.RANGES.lo.slice()), hi: Object.freeze(AP.RANGES.hi.slice()) }), nFit: 8,
  three: Object.freeze([1, 2, 4]),                                      // 箱の記録と同じ 3 つの温度(T_B の倍)で当てた比 —— 比べ
  tbMult: Object.freeze([0.5, 0.75, 1, 1.5, 2, 3]), TK: Object.freeze([100, 200, 300, 500]),
  recPts: Object.freeze({ H2: Object.freeze([1, 2, 4]), He: Object.freeze([0.5, 0.75, 1, 1.5, 2, 3]) }),   // 探索の走行の記録の箱と同じ名目の温度(水素は T_B の倍・ヘリウムは器の温度)—— 式の値を並べるため(器は記録を読まない)
  tabSolve: Object.freeze({ K: 8000, nR: 320, seed: 5 }),               // 合わせ(同時に満たす点)に使った向きの組
  tabRead: Object.freeze({ K: 8000, nR: 480, seed: 2 }),                // 表(物の単位の B・押しが理想と同じになる温度)に使う向きの組
  tbNominal: Object.freeze({ He: 0.6875034447908492, H2: 4.399943951545807 }),   // 合わせの点の名目の温度(器の単位 —— 当てる温度の物差し。探索の解の記録の値)
  explored: Object.freeze({ bRatio: 1.1175204541163195, aRatio: 7.156064532814982, ell: 2.646894802761274, tau: 25.28554761181218, B0H: 2.3316 }),
  used: Object.freeze(['ヘリウムの b(→ 長さの単位)', 'ヘリウムの a(a ÷ b → 温度の単位)', '水素の b の比(→ 近づけない距離の比)', '水素の a の比(→ 引き合いの強さの比)']),
  notUsed: Object.freeze(['押しの外れ ÷ 密度の温度ごとの値(100・200・300・500 K)', '押しが理想と同じになる温度', '入れ替わる温度 ÷ 押しが理想と同じになる温度', '箱の目印(探索の走行の記録 —— 回転 ÷ 並進・比熱・箱の温度・2 つの部屋)']),
});
export const TGT = Object.freeze({ b: GIVEN.H2.b / GIVEN.He.b, a: GIVEN.H2.a / GIVEN.He.a });
const epsH = () => DECL.epsRatio * DECL.epsM;

/* ───────── 口(探索の lib を呼ぶだけ) ───────── */
export const BM = (T, eps = DECL.epsM) => VW.B2M(T, { eps, sig: DECL.sigM });
export const tabOf = (spec) => VW.tableH({ sig: DECL.sigH, d: DECL.dH, K: spec.K, nR: spec.nR, seed: spec.seed });
export const BH = (T, tab, eps = epsH(), half = 0) => VW.B2H(T, tab, eps, half);
/** 標本の誤差(向きの組の半分ずつの差の半分) */
export const BHerr = (T, tab, eps = epsH()) => Math.abs(BH(T, tab, eps, 1) - BH(T, tab, eps, 2)) / 2;
export const fitOn = (Bf, range) => AP.fitGas(Bf, range);
export const fitFixed = (Bf, Ts) => VW.fitBA(Ts, Ts.map(Bf));
/** ファンデルワールスの式の線(cm³/mol) */
export const vdwLine = (g, TK) => (GIVEN[g].b - GIVEN[g].a / (GIVEN.R * TK)) * 1000;
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));

/** 表 units */
export function unitsRows() {
  const fM = fitOn((T) => BM(T), DECL.range), u = AP.unitMap(fM, DECL.epsM);
  return { bM: fM.b, aM: fM.a, TBM: fM.TBroot, Ts: fM.Ts, ell: u.ell, tau: u.tau, vol: u.volCm3mol, TBHeK: u.TBHe, TBH2K: u.TBH2, epsMK: u.epsMK, epsHK: epsH() * u.tau,
    dFromBond: GIVEN.bondH2A / u.ell, sigHA: DECL.sigH * u.ell, sigHeA: DECL.sigM * u.ell, rcA: DECL.rc * u.ell, dOverSigH: DECL.dH / DECL.sigH,
    givenRatio: { b: TGT.b, a: TGT.a } };
}
/** 表 B(2 つの粒の式)。U: unitsRows の戻り・tab: 表に使う向きの組 */
export function bRows(U, tab) {
  const rows = [];
  const one = (gas, Tdev, tag) => {
    const isH = gas === 'H2', B = isH ? BH(Tdev, tab) : BM(Tdev), err = isH ? BHerr(Tdev, tab) : null, TK = Tdev * U.tau, BK = B * U.vol, line = vdwLine(gas, TK);
    return { gas, tag, Tdev, TK, B, err, Bcm3: BK, errCm3: err === null ? null : err * U.vol, line, diff: r9(BK - line), B0: isH ? BH(Tdev, tab, 0) : BM(Tdev, 0) };
  };
  for (const gas of ['He', 'H2']) { const tb = DECL.tbNominal[gas]; for (const m of DECL.tbMult) rows.push(Object.assign(one(gas, m * tb, 'tb'), { mult: m })); for (const TK of DECL.TK) rows.push(Object.assign(one(gas, TK / U.tau, 'K'), { mult: null })); }
  return rows;
}
/** 表 ab: tabS = 合わせに使った向きの組・tabR = 表に使う向きの組 */
export function abRows(tabS, tabR) {
  const fM = (rg) => fitOn((T) => BM(T), rg), fH = (rg, tb) => fitOn((T) => BH(T, tb), rg);
  const rowOf = (name, rg, tb, tbName) => { const m = fM(rg), h = fH(rg, tb); return { name, range: rg, tab: tbName, bM: m.b, aM: m.a, bH: h.b, aH: h.a, TBM: m.TBroot, TBH: h.TBroot, bRatio: h.b / m.b, aRatio: h.a / m.a, dB: r9(h.b / m.b - TGT.b), dA: r9(h.a / m.a - TGT.a) }; };
  const rows = [rowOf('main', DECL.range, tabS, 'solve'), rowOf('main', DECL.range, tabR, 'read'), rowOf('lo', DECL.rangesCmp.lo, tabS, 'solve'), rowOf('hi', DECL.rangesCmp.hi, tabS, 'solve')];
  const Ts = (g) => DECL.three.map((k) => k * DECL.tbNominal[g]), m3 = fitFixed((T) => BM(T), Ts('He')), h3 = fitFixed((T) => BH(T, tabS), Ts('H2'));
  rows.push({ name: 'three', range: DECL.three, tab: 'solve', bM: m3.b, aM: m3.a, bH: h3.b, aH: h3.a, TBM: null, TBH: null, bRatio: h3.b / m3.b, aRatio: h3.a / m3.a, dB: r9(h3.b / m3.b - TGT.b), dA: r9(h3.a / m3.a - TGT.a) });
  const halves = [1, 2].map((hf) => { const h = fitOn((T) => BH(T, tabS, epsH(), hf), DECL.range), m = fM(DECL.range); return { half: hf, bRatio: h.b / m.b, aRatio: h.a / m.a }; });
  return { rows, halves };
}
/** 表 boyle(押しが理想と同じになる温度と、合わせの点の名目の温度 —— 書き分ける) */
export function boyleRows(U, tabR) {
  const bo = (f) => AP.tB(f, 0.01, 2000, 40), iv = (f) => VW.tInv(f, 0.05, 2000);
  const fHe = (T) => BM(T), fH = (T) => BH(T, tabR), bHe = bo(fHe), bH = bo(fH), iHe = iv(fHe), iH = iv(fH);
  const vb = (g) => GIVEN[g].a / (GIVEN.R * GIVEN[g].b);
  return [
    { gas: 'He', boyleDev: bHe, boyleK: bHe * U.tau, nominalDev: DECL.tbNominal.He, nominalK: DECL.tbNominal.He * U.tau, lineK: vb('He'), invK: iHe * U.tau, invRatio: iHe / bHe, dK: r9(bHe * U.tau - vb('He')) },
    { gas: 'H2', boyleDev: bH, boyleK: bH * U.tau, nominalDev: DECL.tbNominal.H2, nominalK: DECL.tbNominal.H2 * U.tau, lineK: vb('H2'), invK: iH * U.tau, invRatio: iH / bH, dK: r9(bH * U.tau - vb('H2')) },
  ];
}

/** 記録の箱と同じ名目の温度の、2 つの粒の式(並べるためだけ) */
export function recPtsRows(tabR) {
  return DECL.recPts.H2.map((m) => { const T = m * DECL.tbNominal.H2; return { gas: 'H2', mult: m, T0: T, B: BH(T, tabR), err: BHerr(T, tabR) }; })
    .concat(DECL.recPts.He.map((T) => ({ gas: 'He', mult: null, T0: T, B: BM(T), err: null })));
}

/* ───────── 零試験 ───────── */
const rel = (a, b) => Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300);
export function pureScenes() {
  const z = {}, U = unitsRows();
  // g1: 引き合い 0・近づけない距離が定数の単原子 = 2π/3(硬い球)
  { const v = BM(1, 0), ref = 2 * Math.PI / 3; z.g1 = { what: '(M) 引き合い 0 の 2 つの粒の式 = 2π/3', v, ref, ok: Math.abs(v - ref) < 1e-12 }; }
  // g2: 水素の引き合い 0 の値 2.3316 に、標本の誤差の内(表に使う向きの組)
  { const tb = tabOf(DECL.tabRead), v = BH(1, tb, 0), e = BHerr(1, tb, 0), ref = DECL.explored.B0H; z.g2 = { what: '(H) 引き合い 0 の 2 つの粒の式 —— 2.3316 と、標本の誤差(向きの組の半分ずつ)の 3 倍の内', v, err: e, ref, ok: Math.abs(v - ref) <= Math.max(3 * e, 5e-3) && e > 0 }; }
  // g3: 探索の lib の口(lib-w358ap-r6 の B2M6・'r2')を同じ引数で呼ぶと bit で同じ
  { const Ts = [0.3, 0.6875, 2, 11.8], a = Ts.map((T) => BM(T)), b = Ts.map((T) => AP.B2M6(T, { form: 'r2', eps: DECL.epsM, sig: DECL.sigM })); z.g3 = { what: '(M) の口 = lib-w358ap-r6 の B2M6(r2)—— bit で同じ', a, b, ok: a.every((x, i) => x === b[i]) }; }
  // g4: (H) の向きの組の表 —— lib-w358ap-r6 の tableH6(r2)と bit で同じ(小さい組)
  { const s = { K: 200, nR: 60, seed: 5 }, ta = VW.tableH({ sig: DECL.sigH, d: DECL.dH, K: s.K, nR: s.nR, seed: s.seed }), tb = AP.tableH6({ form: 'r2', sig: DECL.sigH, d: DECL.dH, K: s.K, nR: s.nR, seed: s.seed });
    const a = BH(4.4, ta), b = BH(4.4, tb); z.g4 = { what: '(H) の表 = lib-w358ap-r6 の tableH6(r2)—— bit で同じ', a, b, ok: a === b && ta.U.every((x, i) => x === tb.U[i]) }; }
  // g5: 単位の換算(a・b → 長さ・温度・体積)を逆に戻すと与えられた値
  { const bBack = U.bM * U.vol / 1000, tbBack = U.tau * U.aM / U.bM, volBack = U.ell ** 3 * 1e-24 * GIVEN.NA; z.g5 = { what: '単位の換算 —— b_M × 体積の単位 = ヘリウムの b・τ × a_M ÷ b_M = a ÷ (R b)・体積の単位 = ℓ³ N_A', bBack, tbBack, volBack, ok: rel(bBack, GIVEN.He.b) < 1e-12 && rel(tbBack, GIVEN.He.a / (GIVEN.R * GIVEN.He.b)) < 1e-12 && rel(volBack, U.vol) < 1e-12 }; }
  // g6: 宣言の結びの長さ = 0.74 Å ÷ ℓ(探索の記録の値と bit で同じ)・ℓ・τ も探索の記録と bit で同じ
  { z.g6 = { what: '結びの長さ 0.74 Å ÷ ℓ = 宣言の d・ℓ・τ = 探索の解の記録(相対 1e-12 —— Node の版の末尾の bit を許す)', d: U.dFromBond, ell: U.ell, tau: U.tau, ok: rel(U.dFromBond, DECL.dH) < 1e-12 && rel(U.ell, DECL.explored.ell) < 1e-12 && rel(U.tau, DECL.explored.tau) < 1e-12 }; }
  // g7: 合わせに使った向きの組・当てる範囲で、b の比・a の比 = 探索の解の記録(bit)・与えられた比との差は二分の幅の内
  { const tb = tabOf(DECL.tabSolve), m = fitOn((T) => BM(T), DECL.range), h = fitOn((T) => BH(T, tb), DECL.range), bR = h.b / m.b, aR = h.a / m.a;
    z.g7 = { what: '同時に満たす点 —— 比と B = 0 の根 = 探索の解の記録(相対 1e-12)・与えられた比との差 < 1e-3(b)・< 1e-3(a ÷ a)', bR, aR, TBH: h.TBroot, ok: rel(bR, DECL.explored.bRatio) < 1e-12 && rel(aR, DECL.explored.aRatio) < 1e-12 && rel(h.TBroot, DECL.tbNominal.H2) < 1e-12 && rel(m.TBroot, DECL.tbNominal.He) < 1e-12 && Math.abs(bR - TGT.b) < 1e-3 && Math.abs(aR / TGT.a - 1) < 1e-3 }; }
  // g8: 直線の当てはめ —— b − a/T の点から b・a を戻す
  { const Ts = [0.5, 1, 2, 4], f = fitFixed((T) => 2.1 - 1.4 / T, Ts); z.g8 = { what: 'fitBA —— 直線の点から b・a を戻す', b: f.b, a: f.a, ok: Math.abs(f.b - 2.1) < 1e-12 && Math.abs(f.a - 1.4) < 1e-12 }; }
  // g9: 式の線 —— T = a ÷ (R b) で 0・高い温度で b へ
  { const v0 = vdwLine('He', GIVEN.He.a / (GIVEN.R * GIVEN.He.b)), vInf = vdwLine('H2', 1e12); z.g9 = { what: '式の線 b − a ÷ (R T) —— T = a ÷ (R b) で 0・高い温度で b', v0, vInf, ok: Math.abs(v0) < 1e-12 && Math.abs(vInf - GIVEN.H2.b * 1000) < 1e-6 }; }
  // g10: (H) の d 0 の極み(粒 2 つが同じ所)は引き合い 0 で (M) と同じ 2πσ³/3(σ_H で)
  { const t0 = VW.tableH({ sig: DECL.sigH, d: 0, K: 50, nR: 4000 }), v = BH(1, t0, 0), ref = 2 * Math.PI * DECL.sigH ** 3 / 3; z.g10 = { what: '(H) d 0 の極み・引き合い 0 = 2π σ_H³ ÷ 3', v, ref, ok: Math.abs(v - ref) / ref < 0.01 }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
export const N_PURE = 10;

/* ───────── 本体の表と門 ───────── */
/** 表を全部作る(器の本体 —— 同期・settleRun が Math の関数をずらして走らせ直す) */
export function tablesAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const J = {};
  const tabS = tabOf(DECL.tabSolve), tabR = tabOf(DECL.tabRead); mark('tables');
  J.units = unitsRows(); mark('units');
  J.B = bRows(J.units, tabR); mark('B');
  J.ab = abRows(tabS, tabR); mark('ab');
  J.boyle = boyleRows(J.units, tabR); mark('boyle');
  J.recPts = recPtsRows(tabR); mark('recPts');
  J.timing = tm;
  return J;
}
/** settle の後に足す欄(零試験・まとめ・門) */
export function finish(J) {
  J.pure = { scenes: pureScenes() };   // 零試験は Math の関数をずらさない走行で(bit の比べを、ずらした走り直しで揺らさない)
  J.pure.gates = pureGates(J.pure.scenes);
  const at = (gas, TK) => J.B.find((r) => r.gas === gas && r.tag === 'K' && r.TK === TK);
  J.summary = {
    diff300: { He: at('He', 300).diff, H2: at('H2', 300).diff }, diff100: { He: at('He', 100).diff, H2: at('H2', 100).diff },
    B0atNominal: { He: J.B.find((r) => r.gas === 'He' && r.mult === 1).B0, H2: J.B.find((r) => r.gas === 'H2' && r.mult === 1).B0 },
    abMain: (() => { const r = J.ab.rows.find((q) => q.name === 'main' && q.tab === 'solve'); return { b: r.bRatio, a: r.aRatio }; })(),
    abThree: (() => { const r = J.ab.rows.find((q) => q.name === 'three'); return { b: r.bRatio, a: r.aRatio }; })(),
    abMove: J.ab.rows.filter((q) => q.name === 'lo' || q.name === 'hi').map((q) => ({ name: q.name, range: q.range, b: q.bRatio, a: q.aRatio })),
    boyleK: Object.fromEntries(J.boyle.map((r) => [r.gas, r.boyleK])), nominalK: Object.fromEntries(J.boyle.map((r) => [r.gas, r.nominalK])),
    given: { b: TGT.b, a: TGT.a }, used: DECL.used.length,
  };
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function gatesOf(J) {
  const nB = 2 * (DECL.tbMult.length + DECL.TK.length);
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === N_PURE,
    units: [J.units.ell, J.units.tau, J.units.vol, J.units.bM, J.units.aM].every(Number.isFinite),
    B: J.B.length === nB && J.B.every((r) => Number.isFinite(r.B) && Number.isFinite(r.line) && (r.gas === 'He' ? r.err === null : Number.isFinite(r.err))),
    ab: J.ab.rows.length === 5 && J.ab.rows.every((r) => Number.isFinite(r.bRatio) && Number.isFinite(r.aRatio)) && J.ab.halves.length === 2,
    boyle: J.boyle.length === 2 && J.boyle.every((r) => Number.isFinite(r.boyleK) && Number.isFinite(r.nominalK)),
    recPts: J.recPts.length === DECL.recPts.H2.length + DECL.recPts.He.length && J.recPts.every((r) => Number.isFinite(r.B)),
    used4: DECL.used.length === 4 && J.summary.used === 4,
  };
}
