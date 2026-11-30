// 第361便a(統括の検証項目 R540): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表 —— 純関数の lib**
//   9 乗 + 6 乗の列: 同じ種の原子の対に u(r) = E (1/r)^9 − C (1/r)^6(切らない形)。物理化学の側の形で、形そのものに、仮説に固有の所は無い。
//   原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」—— 主の候補は、押し返し 12 乗 + これまでの引き合い(〔第360便e〕)のまま。この lib の形は、並べる列。
//   量子の効きは、物理化学の側の決まった補正(入るのは、プランクの定数と質量だけ —— 当てる数は、気体ごとに 2 つのまま)。
//   原仮定者の文(2026-11-29)「量子の効きを、計算を合わせるのに必要な範囲で入れる」。
//   探索の lib(tests/lib-w358bj-hroute.mjs —— その閉包の tests/lib-w358bi-r6.mjs・lib-w358bh-quantum.mjs ほか。1 字も変えない)と、
//   〔第360便e〕の lib(tests/lib-w360e-softgasq.mjs —— 零試験 z1 の比べの相手。1 字も変えない)を import して口を呼び、宣言した小さい表を、その場で数え直す。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数を使わない。箱(粒を動かす走行)は回さない。
//
// ■ 式(探索の lib のまま —— この lib は口を呼ぶだけ)
//   (V) 形: 探索の lib の mkForm('r6', E, C, 9) = E r^{−9} − C r^{−6}(切らない)。これまでの形(押し返し 12 乗 + これまでの引き合い)は mkForm('old', E, ε, 12)。
//   (B) 古典の B: 0〜R_m を台形 + R_m〜∞ を e^{−u/T} の 4 次までの解析の足し(BexpG・tailB)/閉じた級数 B = −(2π/ν) Σ_j (C/T)^j/j! (E/T)^{(3−6j)/ν} Γ((6j−3)/ν)(BseriesN)。
//   (Q) 展開の 1 次・2 次(BexpG —— R_m 6)/位相のずれの和(ヘリウム 4 はスピン 0 のボース粒子 —— 偶の l・入れ替えの項つき。R_m 5 で切った u の位相 + R_m の外の古典の尾 —— BphaseG)。
//       B の列は、束縛の状態の項 Σ(e^{−βE_b} − 1) を足す(探索の B の列と同じ)。**束縛の状態は、探索の lib tests/lib-w358bj-hroute.mjs の boundMatch2 の口で数える**
//       (深い状態を落とさない口 —— 偶の l 0・2・4。κ の上の端は、井戸の深さから)。探索の B の列の束縛の状態(tests/lib-w358bi-r6.mjs の boundG)と同じ数に成ることを零試験 zBd に置く。
//   (K) 粘性: 量子の断面積(ボースの Ω⁽²²⁾・区別できる粒の Ω⁽¹¹⁾ —— R_m 4・500 K の k の上の端の表 1 枚で温度の列)。η = 5T/(8Ω⁽²²⁾)・自己拡散 × 密度 ÷ 粘性 = (3/5)Ω⁽²²⁾/Ω⁽¹¹⁾。
// ■ 宣言(走行の前に固定 —— 見た後に替えない)は DECL。9 乗 + 6 乗の列の数の組(量子の効きを入れて当てた数・冪 9)は MAIN に定数で置く —— 器は、この数を入れたときの「的の残り」を見る(解き直さない)。
//   冪を選ぶ規則(走行の前に固定): ヘリウムの粘性の温度への依り方(4 点の ln η の傾き)と、与えられた値 0.6750 の差の大きさが最も小さい冪を、格子 {9・10・11・12} から選ぶ。
//   格子の 8 点(引き合い 2 つ × 冪 4 つ)は、探索の走行の記録(器は、9 乗 + 6 乗の列の点だけを数え直す)。
export const LIB_VERSION = 'w361a-r96he-lib-1';
import * as J from './lib-w358bj-hroute.mjs';
import * as P360 from './lib-w360e-softgasq.mjs';
const L = J.L, Q = J.Q, R = J.R, F = J.F;

/** 与えられた値(文献の値・未照合 —— 出典の名は照合の後に書く。種別だけ)—— 探索の lib の GIVEN をそのまま */
export const GIVEN = R.GIVEN;
/** 並べる列の数の組(押し返し 9 乗 + 引き合い 6 乗・量子の効きを入れて当てた数 —— 的はこれまでと同じ 2 つ) */
export const MAIN = Object.freeze({ kind: 'r6', nu: 9, E: 2.6327137380826313, C: 2.3416516922346493 });
/** 主の候補(押し返し 12 乗 + これまでの引き合い・量子の効きを入れて当てた数 —— 〔第360便e〕の数の組。零試験 z1 の入力) */
export const OLD = Object.freeze({ kind: 'old', nu: 12, E: P360.MAIN_Q.M.E, eps: P360.MAIN_Q.M.eps });
const fz = (a) => Object.freeze(a.slice());
/** 宣言 */
export const DECL = Object.freeze({
  form: '押し返し 9 乗 + 引き合い 6 乗(切らない)+ 量子の補正(ħ と質量だけ)', nu: 9, mass: Q.MASS.He,
  targets: fz([fz([293.153, 11.863]), fz([23.2, 0])]),
  fitWay: fz(['293.153 K は展開の 1 次 + 2 次(R_m 6)', '23.2 K は位相のずれの和(ボース粒子・束縛の状態の項を足す・R_m 5・k の上の端は 23.2 K の e^{−30})']),
  fitTol: 1e-4,                                                              // 的の残りの門(探索の当ての止まりの規則と同じ数 —— cm³/mol)
  Rm: Object.freeze({ phase: 5, exp: 6, eta: 4 }),
  TBlo: fz([5, 10, 15, 20, 23, 24]), kmaxLoK: 23.2,                          // 低い温度の B(偶の l の表 1 枚 —— 的の残りの 23.2 K の表と同じ表〔k の上の端は 23.2 K の e^{−30}〕。探索の B の列の表〔50 K の端〕とは、表の端だけが違う)
  TBhi: fz([100, 200, 300, 400, 500]), kmaxHiK: 500,                          // 高い温度の B(同じく 500 K の e^{−30})
  kmaxF: 30,
  zHT: Object.freeze({ K: fz([200, 300, 400, 500]), gate: 0.05 }),            // 2 つの道(展開 1 次 + 2 次・位相のずれの和)の差 ≤ 0.05 cm³/mol(探索と同じ数)
  eta: Object.freeze({ TK: fz([100, 200, 300, 400, 500]), kmaxK: 500, kmaxF: 32, slopeK: fz([100, 200, 300, 500]), rDeK: 300, rDeF: 32 }),   // 偶の l の表は 500 K の端・奇の l の表は 300 K の端(自己拡散は 300 K だけ —— 〔第360便e〕と同じ作り)
  bound: Object.freeze({ ls: fz([0, 2, 4]), h: 0.002 }),
  rule: Object.freeze({ what: 'ヘリウムの粘性の温度への依り方(4 点 100・200・300・500 K の ln η の傾き)と与えられた値の差の大きさが最も小さい冪', grid: fz([9, 10, 11, 12]), given: 0.675 }),
  zero: Object.freeze({ z1: 1e-12, z1b: 1e-3, z2: 1e-8, zK: 0.02, zBd: 1e-9 }),
  z1note: 'これまでの形を、この lib の口に渡したときの数を、〔第360便e〕の lib の口の数と比べる(展開の列・位相の表・位相のずれの和〔束縛の項なし〕・量子の断面積は相対 1e-12。束縛の状態の項を足した B は、数え方が違う〔この lib は boundMatch2・〔第360便e〕は探索の lib の boundStates〕ので、差の大きさ 1e-3 cm³/mol の門)',
  reduced: '9 乗 + 6 乗の列の点(冪 9・6 乗)だけを数え直す: B は 11 温度(偶の l の表 2 枚 —— 23.2 K〔的の残りと共有〕と 500 K の k の上の端。探索の 50 K の行は数えない)・的の残り 2 つ・粘性 5 温度(偶の l の表は 500 K の端・奇の l の表は 300 K の端 —— R_m 4。自己拡散 × 密度 ÷ 粘性は 300 K だけ)。当ては解き直さない。格子の 7 点(冪 10・11・12 と、これまでの引き合いの側)と、当ての歩・零試験の探索の回は、探索の走行の記録',
  notCounted: fz(['箱(粒を動かす走行)', '水素と、違う種の対', '格子の外の冪(9 より下・12 より上)', '核のスピンの数え分け']),
});

/* ───────── 口 ───────── */
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));
const V = () => F.UNITS.vol;
const toT = (K) => K / F.UNITS.tau;
const rel = (a, b) => (a === b ? 0 : Math.abs(a - b) / Math.max(Math.abs(a), Math.abs(b), 1e-300));
/** 形(探索の lib の mkForm) */
export const formOf = (P = MAIN) => J.mkForm(P.kind, P.E, P.kind === 'old' ? P.eps : P.C, P.nu);
/** k の上の端(e^{−A k²/T} ≥ e^{−f}) */
export const kmaxAt = (K, f = DECL.kmaxF) => Math.sqrt(f * toT(K) / (Q.Q0 / DECL.mass));
/** 粘性の単位(器の単位 → μPa·s —— 探索の器と同じ書き方) */
export const etaUnitM = () => F.etaUnit('M', F.UNITS.ell, F.UNITS.tau) / Math.sqrt(4.0026 / 4);

/** 束縛の状態(偶の l —— 探索の lib の boundMatch2。κ の上の端は井戸の深さから〔探索の lib の boundAll と同じ決め〕) */
export function boundEven(fm, tab, ls = DECL.bound.ls) {
  const Rr = tab.Rr ?? 5, A = tab.A, uO = (r) => (r < Rr ? fm.uD(r)[0] : 0) / A;
  let um = 0; for (let r = 0.3; r < Rr; r += 0.001) { const v = uO(r); if (v < um) um = v; }
  const kmx = Math.max(6, 1.05 * Math.sqrt(-um) + 0.5);
  return ls.map((l) => { const b = J.boundMatch2(l, uO, Rr, A, { h: DECL.bound.h, kmax: kmx }); return { l, n: b.n, E: b.E, EK: b.E.map((e) => e * F.UNITS.tau) }; });
}
/** 偶の l の位相の表(R_m 5 で切った u —— 探索の lib の phaseTableG) */
export const tableEven = (fm, kmax, Rm = DECL.Rm.phase) => L.phaseTableG(fm, DECL.mass, { kmax, parity: 'even', Rm });
/** ヘリウムの B の行(展開と位相のずれの和 —— 束縛の項を足す/足さない・閉じた級数) */
/** 展開の列(古典・1 次・2 次 —— R_m 6) */
export function expRows(fm, Ks) {
  const v = V(), m = DECL.mass;
  return Ks.map((K) => { const T = toT(K), e = L.BexpG(T, fm, m, { Rm: DECL.Rm.exp }), s = fm.kind === 'r6' ? L.BseriesN(T, fm.E, fm.C, fm.nu ?? 12).B * v : null;
    return { K, cl: e.Bc * v, series: s, q1: e.B1 * v, q2: e.B2 * v, exp12: (e.Bc + e.B1 + e.B2) * v, ratio21: Math.abs(e.B2 / e.B1) }; });
}
export function heRows(fm, Ks, tab, bound) {
  const v = V();
  return expRows(fm, Ks).map((r) => { const b = L.BphaseG(toT(r.K), fm, tab, 'bose', bound); return Object.assign(r, { phase: b.withBound * v, phaseNoBound: b.noBound * v }); });
}
/** 的の残り(解き直さない —— 宣言の数を入れたときの、B − 的)。tab・bound は 23.2 K の端の偶の l の表と、その束縛の状態 */
export function fitResid(fm, tab, bound) {
  const v = V(), [[K1, b1], [K2, b2]] = DECL.targets, e = L.BexpG(toT(K1), fm, DECL.mass, { Rm: DECL.Rm.exp }), b = L.BphaseG(toT(K2), fm, tab, 'bose', bound);
  return { resid: [(e.Bc + e.B1 + e.B2) * v - b1, b.withBound * v - b2], noBound23: b.noBound * v };
}
/** 粘性の行(量子の断面積 —— 偶の l の表〔500 K の端〕と奇の l の表〔300 K の端〕を合わせる・R_m 4。偶・奇を分けた作りは〔第360便e〕の lib の phaseTableP・mergeTab) */
export function etaRows(fm, Ks = DECL.eta.TK) {
  const E = DECL.eta, u = etaUnitM(), m = DECL.mass, kmax = Math.sqrt(E.kmaxF * toT(E.kmaxK) / (Q.Q0 / m)), { Rr, ufun } = L.ufunOf(fm, DECL.Rm.eta), PP = { ufun, rc: Rr };
  const ev = P360.phaseTableP(PP, m, { ks: Q.kGrid(kmax), parity: 'even' }), kR = Math.sqrt(E.rDeF * toT(E.rDeK) / (Q.Q0 / m)), od = P360.phaseTableP(PP, m, { ks: ev.ks.filter((k) => k <= kR), parity: 'odd' }), all = P360.mergeTab(ev, od);
  const rows = Ks.map((K) => { const T = toT(K), a = Q.etaQ(T, ev, 'bose'); return { K, eta: a.eta * u, Om22: a.Om22 }; });
  const T3 = toT(E.rDeK), q3 = Q.etaQ(T3, ev, 'bose'), d3 = Q.etaQ(T3, all, 'boltz');
  const slope = F.slopeLog(E.slopeK.slice(), E.slopeK.map((K) => rows.find((r) => r.K === K).eta));
  return { kmax, nk: ev.ks.length, kmaxOdd: kR, nkOdd: od.ks.length, rows, slope, rDe: { K: E.rDeK, v: 0.6 * q3.Om22 / d3.Om11, Om22: q3.Om22, Om11: d3.Om11 } };
}
/** 冪を選ぶ規則(走行の前に固定): 傾きと与えられた値の差の大きさが最も小さい冪(格子の中だけ)—— slopes: { 冪: 傾き } */
export function pickNu(slopes, given = DECL.rule.given) {
  let best = null; for (const nu of DECL.rule.grid) { const s = slopes[nu]; if (!Number.isFinite(s)) continue; const d = Math.abs(s - given); if (best === null || d < best.d) best = { nu, s, d }; }
  return best ? Object.assign(best, { edge: best.nu === DECL.rule.grid[0] || best.nu === DECL.rule.grid[DECL.rule.grid.length - 1] }) : null;
}

/* ───────── 零試験(Math の関数をずらさない走行で —— finish から) ───────── */
export function pureScenes() {
  const z = {}, Z = DECL.zero, m = DECL.mass, v = V(), fo = formOf(OLD), P12 = { E: OLD.E, eps: OLD.eps, nu: 12 };
  // z1 これまでの形を、この lib の口に渡す → 〔第360便e〕の lib の口と同じ数
  { const a = expRows(fo, P360.DECL.TBM).map((r) => [r.cl, r.q1, r.q2, r.exp12]), b = P360.heBRows(OLD, null, null).map((r) => [r.cl, r.q1, r.q2, r.exp12]);
    let dExp = 0; a.forEach((row, i) => row.forEach((x, k) => { dExp = Math.max(dExp, rel(x, b[i][k])); }));
    const ks = [0.004, 0.5, 2.5, 9.05, 30.2], ta = L.phaseTableG(fo, m, { ks, parity: 'even' }), tb = P360.phaseTableP(P12, m, { ks, parity: 'even' }), tA = L.phaseTableG(fo, m, { ks, parity: 'all' }), tB = P360.mergeTab(tb, P360.phaseTableP(P12, m, { ks, parity: 'odd' }));
    let dPh = 0, nPh = 0; for (let i = 0; i < ks.length; i++) for (let l = 0; l <= ta.rows[i].lmax; l++) { nPh++; dPh = Math.max(dPh, rel(ta.rows[i].d[l], tb.rows[i].d[l]), rel(tA.rows[i].d[l], tB.rows[i].d[l])); }
    const T5 = toT(5), bA = L.BphaseG(T5, fo, ta, 'bose', null).noBound, bB = Q.Bphase(T5, tb, 'bose', null), dB = rel(bA, bB);
    let dQ = 0; for (let i = 0; i < ks.length; i++) { const qa = Q.crossQ(tA.rows[i], 'bose'), qb = Q.crossQ(tB.rows[i], 'bose'); dQ = Math.max(dQ, rel(qa.q2, qb.q2), rel(qa.q1, qb.q1)); }
    z.z1 = { what: 'これまでの形(押し返し 12 乗 + これまでの引き合い・〔第360便e〕の数の組)を、この lib の口に渡すと、〔第360便e〕の lib の同じ入力の数と同じ —— 展開の列 ' + P360.DECL.TBM.length + ' 温度 × 4・位相 ' + nPh + '・位相のずれの和(束縛の項なし・5 K)・量子の断面積(相対 ≤ ' + Z.z1 + ')',
      dExp, dPh, nPh, dB, dQ, ok: Math.max(dExp, dPh, dB, dQ) <= Z.z1 }; }
  // z1b 束縛の状態の数え方(この lib: boundMatch2/〔第360便e〕: 探索の lib の boundStates)—— これまでの形・l 0。B(23.2 K)の束縛の項の差の大きさ
  { const A = Q.Q0 / m, tabStub = { Rr: Q.RC, A }, mine = boundEven(fo, tabStub, [0])[0], theirs = Q.boundStates(0, (r) => Q.potD(r, P12)[0] / A, Q.RC, A), T = toT(23.2), lam3 = Math.pow(2 * Math.PI * Q.Q0 / (m * T), 1.5);
    const sumB = (Es) => Es.reduce((s, E) => s + (Math.exp(-E / T) - 1), 0), dBb = Math.abs(Math.pow(2, 1.5) * lam3 * (sumB(mine.E) - sumB(theirs.E))) * v;
    z.z1b = { what: '束縛の状態の数え方の違い(これまでの形・l 0)—— B(23.2 K)の束縛の項の差の大きさ ≤ ' + Z.z1b + ' cm³/mol', mine: mine.E, theirs: theirs.E, ratio: (mine.E[0] ?? NaN) / (theirs.E[0] ?? NaN), dB23: dBb, ok: mine.n === theirs.n && dBb <= Z.z1b }; }
  // z2 古典の B: 数の積分 + 尾 = 閉じた級数(9 乗 + 6 乗の列の数の組・5 温度 × R_m 3)
  { let d = 0; const fm = formOf(MAIN), rows = [];
    for (const K of [5, 23.2, 100, 293.153, 500]) { const T = toT(K), s = L.BseriesN(T, fm.E, fm.C, fm.nu).B; for (const Rm of [5, 6, 8]) { const e = L.BexpG(T, fm, m, { Rm }); d = Math.max(d, rel(e.Bc, s)); rows.push({ K, Rm, num: e.Bc * v, series: s * v }); } }
    z.z2 = { what: '古典の B: 数の積分 + 尾(R_m 5・6・8)= 閉じた級数(9 乗 + 6 乗の列の数の組・5・23.2・100・293.153・500 K —— 相対 ≤ ' + Z.z2 + ')', max: d, rows, ok: d <= Z.z2 }; }
  // zK 古典の極限: 区別できる粒の量子の Q⁽²⁾(ħ を 1・1/2・1/4 倍)÷ 古典の χ の積分(E 10 τ・9 乗 + 6 乗の列の数の組・R_m 5 で切った u)
  { const fm = formOf(MAIN), Ek = 10, { Rr, ufun } = L.ufunOf(fm, DECL.Rm.phase), PP = { ufun, rc: Rr }, cl = Q.Qcl(Ek, PP, { bmax: Rr }), rows = [];
    for (const s of [1, 0.5, 0.25]) { const A = Q.Q0 * s * s / m, k = Math.sqrt(Ek / A), tab = Q.phaseTable(PP, m, { ks: [k], parity: 'all', s }), qd = Q.crossQ(tab.rows[0], 'boltz'); rows.push({ s, k, q2: qd.q2, q1: qd.q1, r2: qd.q2 / cl.q2 - 1, r1: qd.q1 / cl.q1 - 1 }); }
    z.zK = { what: '古典の極限: 区別できる粒の量子の Q⁽²⁾(ħ を 1/4 に)÷ 古典の χ の積分 − 1 の大きさ ≤ ' + Z.zK + '(E 10 τ・9 乗 + 6 乗の列の数の組・R_m ' + DECL.Rm.phase + ' で切った u)', cl, rows, ok: Math.abs(rows[2].r2) <= Z.zK }; }
  // zBd 束縛の状態: boundMatch2(この lib の口)= 探索の B の列の数え方(tests/lib-w358bi-r6.mjs の boundG)—— 9 乗 + 6 乗の列の数の組・偶の l 0・2・4
  { const fm = formOf(MAIN), tab = { Rr: DECL.Rm.phase, A: Q.Q0 / m }, a = boundEven(fm, tab), b = L.boundG(fm, tab, DECL.bound.ls.slice());
    let d = 0, same = a.length === b.length; a.forEach((x, i) => { if (x.n !== b[i].n) same = false; x.E.forEach((e, k) => { d = Math.max(d, rel(e, b[i].E[k])); }); });
    z.zBd = { what: '束縛の状態: boundMatch2(この lib の口)= 探索の B の列の数え方(boundG)—— 9 乗 + 6 乗の列の数の組・偶の l 0・2・4(数が同じ・エネルギーが相対 ≤ ' + Z.zBd + ')', mine: a.map((x) => x.EK), theirs: b.map((x) => x.E.map((e) => e * F.UNITS.tau)), max: d, ok: same && d <= Z.zBd }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, x]) => [k, !!x.ok])); }
export const N_PURE = 5;

/* ───────── 本体の表(器の本体 —— 同期・settleRun が Math の関数をずらして走らせ直す) ───────── */
export function tablesAll() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; }, fm = formOf(MAIN), J0 = {};
  // 低い温度の B と的の残り(偶の l の表 —— 23.2 K の k の上の端)
  { const kmax = kmaxAt(DECL.kmaxLoK), tab = tableEven(fm, kmax), bound = boundEven(fm, tab), f = fitResid(fm, tab, bound);
    J0.lo = { kmax, nk: tab.ks.length, bound, rows: heRows(fm, DECL.TBlo, tab, bound) }; J0.fit = { resid: f.resid.map(r9), residRaw: f.resid, noBound23: f.noBound23 }; } mark('lo');
  // 高い温度の B(偶の l の表 —— 500 K の k の上の端)
  { const kmax = kmaxAt(DECL.kmaxHiK), tab = tableEven(fm, kmax), bound = boundEven(fm, tab); J0.hi = { kmax, nk: tab.ks.length, bound, rows: heRows(fm, DECL.TBhi, tab, bound) }; } mark('hi');
  J0.zHT = DECL.zHT.K.map((K) => { const r = J0.hi.rows.find((q) => q.K === K); return { K, phase: r.phase, exp12: r.exp12, d: r.phase - r.exp12 }; });
  // 粘性(量子の断面積)
  J0.eta = etaRows(fm); mark('eta');
  // 深さ・正面の折り返し
  J0.depth = L.depth(fm);
  J0.timing = tm;
  return J0;
}

/* ───────── 与えられた値との差・まとめ・門 ───────── */
export function givenRows(Jx) {
  const g = GIVEN, out = { BM: [], eta: [], rDe: [], slope: null };
  for (const r of Jx.lo.rows.concat(Jx.hi.rows)) { const gr = g.BM.rows[r.K]; if (!gr) continue; gr.forEach((gv, k) => { if (gv !== null) out.BM.push({ K: r.K, src: g.BM['src' + (k + 1)], given: gv, q: r.phase, cl: r.cl, d: r9(r.phase - gv) }); }); }
  for (const p of Jx.eta.rows) { const i = g.etaM.K.indexOf(p.K); if (i >= 0) out.eta.push({ K: p.K, given: g.etaM.v[i], q: p.eta, rel: r9(p.eta / g.etaM.v[i] - 1) }); }
  for (const q of g.rDeM) out.rDe.push({ K: Jx.eta.rDe.K, given: q.v, src: q.src, q: Jx.eta.rDe.v, diff: r9(Jx.eta.rDe.v - q.v) });
  out.slope = { given: g.slope.M, q: Jx.eta.slope, diff: r9(Jx.eta.slope - g.slope.M) };
  return out;
}
/** settle の後に足す欄(零試験・与えられた値との差・まとめ・門)—— unstable は settleRun の尺度で構造が変わる葉の数 */
export function finish(Jx, unstable = 0) {
  Jx.pure = { scenes: pureScenes() };
  Jx.pure.gates = pureGates(Jx.pure.scenes);
  Jx.settleUnstable = unstable;
  Jx.given = givenRows(Jx);
  const row = (K) => Jx.lo.rows.concat(Jx.hi.rows).find((r) => r.K === K), g1 = (K) => GIVEN.BM.rows[K][0];
  Jx.summary = {
    resid: Jx.fit.resid, zHTmax: Math.max(...Jx.zHT.map((q) => Math.abs(q.d))),
    dB: Object.fromEntries([5, 10, 20, 100, 300, 500].map((K) => [K, r9(row(K).phase - g1(K))])),
    dEta: Object.fromEntries(Jx.eta.rows.map((p) => [p.K, r9(p.eta / GIVEN.etaM.v[GIVEN.etaM.K.indexOf(p.K)] - 1)])),
    slope: Jx.eta.slope, rDe300: Jx.eta.rDe.v, boundEK: Jx.lo.bound[0].EK[0], nPure: Object.keys(Jx.pure.gates).length,
  };
  Jx.gates = gatesOf(Jx); Jx.ok = Object.values(Jx.gates).every(Boolean);
  return Jx;
}
export function gatesOf(Jx) {
  const fin = (x) => Number.isFinite(x), rowOk = (r) => fin(r.cl) && fin(r.series) && fin(r.exp12) && fin(r.phase) && fin(r.phaseNoBound);
  return {
    pure: Object.values(Jx.pure.gates).every(Boolean) && Object.keys(Jx.pure.gates).length === N_PURE,
    fit: Jx.fit.residRaw.length === 2 && Jx.fit.residRaw.every((r) => Math.abs(r) <= DECL.fitTol),
    zHT: Jx.zHT.length === DECL.zHT.K.length && Jx.zHT.every((q) => Math.abs(q.d) <= DECL.zHT.gate),
    B: Jx.lo.rows.length === DECL.TBlo.length && Jx.hi.rows.length === DECL.TBhi.length && Jx.lo.rows.concat(Jx.hi.rows).every(rowOk),
    eta: Jx.eta.rows.length === DECL.eta.TK.length && Jx.eta.rows.every((p) => fin(p.eta)) && fin(Jx.eta.slope) && fin(Jx.eta.rDe.v),
    settle: Jx.settleUnstable === 0,
  };
}
