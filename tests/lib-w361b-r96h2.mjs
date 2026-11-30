// 第361便b(統括の検証項目 R541): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の押しの外れの表(量子の効きの道 4 本)—— 純関数の lib**
//   9 乗 + 6 乗の列: 同じ種の原子の対に u(r) = E (1/r)^9 − C (1/r)^6(切らない形)。水素は、長さを固定した一対の、端の原子どうし 4 対の和。
//   物理化学の側の形で、形そのものには、仮説に固有の所が無い。原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」—— 主の候補は押し返し 12 乗 + これまでの引き合いのまま、この形は並べる列。
//   この lib は、替えるかどうかを見るために、走行の前に線を固定して置いた確かめ 2 つのうちの 1 つ目〔水素の低い温度〕の数を表にする。
//   量子の効きは、物理化学の側の決まった補正(仮説から出したものではない —— 入るのは、プランクの定数と質量だけ。当てる数は、気体ごとに 2 つのまま)。
//   原仮定者の文(2026-11-29)「量子の効きを、計算を合わせるのに必要な範囲で入れる」。
//   探索の lib(tests/lib-w358bk-rotlevel.mjs —— その閉包の tests/lib-w358bj-hroute.mjs・lib-w358bi-r6.mjs・lib-w358bh-quantum.mjs・lib-w358bd-refit.mjs ほか。1 字も変えない)を import して口を呼び、
//   宣言した小さい表を、その場で数え直す。足した口(levelPhase・orientRoute・setups・levelSummary)は、探索の器の中に在った組み合わせを、この lib に置き直したもの(同じ入力で、探索の数と同じに成ることを零試験と、探索の走行の記録との照らし合わせで見る)。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数を使わない(この lib の表は、格子の積分だけ)。
//
// ■ 道 4 本(何を量子で数えて、何を落としているか)
//   回転の準位を持つ道: パラ j 0・オルト j 1 の重なった状態を、中心を結ぶ線を軸に組み直し、曲線ごとに(区別できる粒の)位相のずれの和で数える。
//       通常の水素 = (1/16) パラ–パラ + (6/16) パラ–オルト + (9/16) オルト–オルト。曲線は 1・3・9 本(重なりを数えて)。
//       落としているもの: (a) 線が回ることで曲線どうしが混ざる効き (b) 離れた準位(0 → 2・1 → 3)を経る 2 次の効き (c) 同じ粒の入れ替え (d) j 2・3 の分子。
//   向きを止める道(向きを止めた位相のずれの和を、向きで均す + 回転の 1 次): 向きを線に対して止めて中心の力にし、向きごとに位相のずれの和。回転は展開の 1 次のまま。
//       落としているもの: 線に直交する並進の成分(1 次で見て 1.2〜1.5%)・回転の 2 次より上・核のスピンの数え分け。
//   球に均す道(球に均した形): 向きで u を算術平均した球の形 ū の位相のずれの和(向きの分布が丸い極限)。落としているもの: 向きの相関・回転の効き。
//   展開の道(古典 + 展開の 1 次): 向きを持つ古典の B + 並進と回転の 1 次。低い温度で行き過ぎる。
// ■ この表の代表の列の決め(走行の前に固定): 113.15 K より下は回転の準位を持つ道・198.15 K より上は向きを止める道。球に均す道は、同じ当ての数で、曲線どうしの混ざりの幅として並べる。展開の道は並べる列。
//   替える訳: 113.15 K では、パラの中の j 2 の重みが 4.5%(98.15 K で 2.3%)—— 準位 j 0・1 だけを持つ道の前提が保たれる。198.15 K では 25.9% に成り、その前提が外れる。
//   向きを止める道は、低い温度で回転を 1 次で止めた分が行き過ぎる(同じ当ての数で 50 K の差 +2.90)。間(113.15〜198.15 K)に、与えられた値の行は無い。
//   当ての数(E・C)は、298.15 K の的 14.38 を向きを止める道で・98.15 K の的 −2.98 を回転の準位を持つ道で当てた数(探索のまま —— この lib は当て直さない)。
export const LIB_VERSION = 'w361b-r96h2-lib-1';
import * as K from './lib-w358bk-rotlevel.mjs';
const { J, L, Q, F } = K;
const R = L.R;

/** 与えられた値(文献の値・未照合 —— 出典の名は照合の後に書く。種別だけ)—— 探索の lib の GIVEN をそのまま */
export const GIVEN = R.GIVEN;
/** 9 乗 + 6 乗の列の数の組( 298.15 K = 向きを止める道・98.15 K = 回転の準位を持つ道の当て。探索のまま・当て直さない) */
export const MAIN = Object.freeze({ kind: 'r6', nu: 9, E: 4.7831071542376264, C: 3.8543988594244065 });
/** 並べる列の数の組(同じ的・同じ道の当て —— 器は数えない。探索の走行の記録の行と同じ数) */
export const SIDE = Object.freeze({
  old12: Object.freeze({ kind: 'old', nu: 12, E: 1.2903892867015982, eps: 0.26355200710242255, name: '主の候補(押し返し 12 乗 + これまでの引き合い)' }),
  r6nu12: Object.freeze({ kind: 'r6', nu: 12, E: 2.8262788280809534, C: 2.5338619606383594, name: '押し返し 12 乗 + 引き合い 6 乗' }),
});
const fz = (a) => Object.freeze(a.slice());
/** 宣言(走行の前に固定 —— 見た後に替えない) */
export const DECL = Object.freeze({
  form: '押し返し 9 乗 + 引き合い 6 乗(切らない形)・長さを固定した一対の端の原子どうし 4 対の和', nu: 9,
  q0: 0.27382570559920655,                                                   // 単位の数(探索の lib の Q0 —— CODATA 2018)
  BROT: 3.4761539198793208,                                                  // 回転の定数 B_r = q0/(2I)・I = m_H d²/2(τ —— 探索の lib の BROT)
  mass: Object.freeze({ H: Q.MASS.H }), d: F.UNITS.d,
  targets: Object.freeze([fz([298.15, 14.38]), fz([98.15, -2.98])]), targetWay: fz(['向きを止める道(向きを止めた位相のずれの和を、向きで均す + 回転の 1 次)', '回転の準位を持つ道']),
  fitTol: 1e-3,                                                              // 探索の当ての止まりの規則(的の残り ≤ 1e-3 cm³/mol・量子の差の動き ≤ 1e-4)—— 宣言の数を入れたときの残りの門
  switchK: Object.freeze({ lowBelow: 113.15, highAbove: 198.15 }),          // この表の代表の列の替え: 113.15 K 以下は回転の準位を持つ道・198.15 K 以上は向きを止める道(間の 2 点は置かない)
  pairs: fz([fz([0, 0, 1 / 16, 'pp']), fz([0, 1, 6 / 16, 'po']), fz([1, 1, 9 / 16, 'oo'])]), nCurves: Object.freeze({ pp: 1, po: 3, oo: 9 }),
  ang: Object.freeze({ nc: 12, nh: 12 }), table: Object.freeze({ Rm: 5, h: 0.0005, Rmin: 0.4 }), KML: 113.15,   // 回転の準位を持つ道: 角の格子 GL 12 × φ 12・曲線の表の刻み・位相の表の k の上の端の温度
  orient: Object.freeze({ gridF: '8x8', gridQ: '2x2', KM: 298.15 }),        // 向きを止める道: 古典と回転の格子・量子の差の格子・位相の表の k の上の端の温度
  TL: fz([50, 75, 80, 98.15, 100, 103.15, 113.15]),                         // 器が数える回転の準位を持つ道の温度(位相の表は 1 枚ずつ —— 温度を足しても重くならない)
  TO: fz([198.15, 273.15, 298.15]),                                          // 器が数える向きを止める道の温度(位相の表は 298.15 K の上の端まで —— 400・500 K は記録)
  line: Object.freeze({ K: fz([50, 75, 100]), lim: fz([1.5, 0.9, 0.9]), note: '走行の前に固定した線(9 乗 + 6 乗の列の、回転の準位を持つ道の B の差の大きさ)—— 探索の記録として、そのまま書く(器の門には、しない)' }),
  zero: Object.freeze({ z1: 1e-10, z2: 1e-8, z3: 1e-8, zFar: 0.02, zW: 1e-12, zCL: 0.05 }),
  zFarR: 4.9,                                                                // 遠くでの極限を見る距離(曲線の表の端の近く)
  zCL: Object.freeze({ K: 98.15, s: 0.5 }),                                  // 古典の極限: パラ–パラの曲線 1 本で、ħ を s 倍(s² の項と 1 次の展開の比べ)
  reduced: '器が数えるのは、9 乗 + 6 乗の列の数の組だけ: 回転の準位を持つ道 7 温度(50〜113.15 K)・向きを止める道 3 温度(198.15・273.15・298.15 K)・的 2 つの残り・零試験。同じ当ての数の向きを止める道・球に均す道・展開の道の低い温度、向きを止める道の 400・500 K、主の候補と 12 乗 + 6 乗の列、落としている効きの目安、水素の粘性(球に均した読み)、違う種の対、探索の零試験の回は、探索の走行の記録',
  notCounted: fz(['曲線どうしの混ざり(線が回る効き)', '離れた準位を経る 2 次の効き(当てには入れていない —— 目安だけ)', '同じ粒の入れ替え(核のスピンの数え分け)', 'j 2・3 の分子', '箱(粒を動かす走行)']),
});

/* ───────── 口 ───────── */
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toFixed(9));
const V = () => F.UNITS.vol;
const toT = (Kk) => Kk / F.UNITS.tau;
export const formMain = () => J.mkForm(MAIN.kind, MAIN.E, MAIN.C, MAIN.nu);
export const ang = () => K.angGrid(DECL.ang.nc, DECL.ang.nh);
const gridOf = (s) => { const [a, b] = s.split('x').map(Number); return J.orientGrid(a, b); };
/** 対の器(1 枚の基の表で 3 対)—— [{ name, w, PS }] */
export function setups(fm0, g, o = {}) { const PSs = K.pairSetups(DECL.pairs.map(([j1, j2]) => [j1, j2]), fm0, g, Object.assign({ Rm: DECL.table.Rm, h: DECL.table.h, Rmin: DECL.table.Rmin }, o)); return DECL.pairs.map(([, , w, name], i) => ({ name, w, PS: PSs[i] })); }
/** 回転の準位を持つ道: 曲線ごとの位相のずれの和と、切った古典(探索の器と同じ組み合わせ —— 器の体積 ℓ³) */
export function levelPhase(Ts, SU, E, c, kmax) { const res = Ts.map(() => ({ dQ: 0, Bphase: 0, Bcl: 0, pairs: {} })), info = {};
  for (const p of SU) { const C = K.curves(p.PS, E, c), CP = C.list.map((cv) => K.curvePhase(cv.V, C.h, C.Rm, kmax));
    info[p.name] = { N: C.N, curves: C.list.map((cv, i) => ({ M: cv.M, k: cv.k, mult: cv.mult, nb: CP[i].nb, EminK: CP[i].Emin * F.UNITS.tau, ...K.curveMin(cv.V, C.h, C.n) })) };
    Ts.forEach((T, t) => { const q = K.pairQ(T, C, CP, 'boltz'); res[t].dQ += p.w * q.dQ; res[t].Bphase += p.w * q.Bphase; res[t].Bcl += p.w * q.Bcl; res[t].pairs[p.name] = { Bphase: q.Bphase, Bcl: q.Bcl }; }); }
  return { rows: res, info }; }
/** 向きを止める道(古典と回転は 8x8・量子の差は 2x2 —— 探索の器と同じ組み合わせ・cm³/mol) */
export function orientRoute(Ts, fm, kmax, o = {}) { const gF = gridOf(o.gridF ?? DECL.orient.gridF), gQ = gridOf(o.gridQ ?? DECL.orient.gridQ), OP = J.orientPhase(fm, gQ, kmax), d = J.orientDQT(Ts, OP, fm), cl = J.orientClT(Ts, fm, gF), v = V();
  return Ts.map((T, i) => ({ tot: (cl[i].Bc + cl[i].rot) * v + d[i].dQ * v, cl: cl[i].Bc * v, rot: cl[i].rot * v, dQ: d[i].dQ * v })); }
/** 準位の重み(種の中 —— 探索の lib の levelWeights)の要約 */
export function levelSummary(Kk) { const lw = K.levelWeights(Kk), p = (arr, j) => (arr.find((q) => q.j === j) || { w: 0 }).w; return { K: Kk, p0: p(lw.para, 0), p2: p(lw.para, 2), o1: p(lw.ortho, 1), o3: p(lw.ortho, 3), sumP: lw.para.reduce((a, q) => a + q.w, 0), sumO: lw.ortho.reduce((a, q) => a + q.w, 0) }; }

/* ───────── 零試験(Math の関数をずらさない走行で —— finish から) ───────── */
const relD = (a, b) => Math.abs(a - b) / Math.max(1, Math.abs(b));
export function pureScenes() {
  const z = {}, Z = DECL.zero, fm = formMain(), fm0 = J.mkForm(MAIN.kind, 1, 1, MAIN.nu), g = ang(), co = { Rm: DECL.table.Rm, h: 0.01, Rmin: 0.6 };
  // zRot 回転の定数と準位の重み: B_r = q0/(2I)(I = m_H d²/2)が宣言の数と同じ・種の中の重みの和が 1
  { const I = 0.5 * Q.MASS.H * F.UNITS.d ** 2, br = Q.Q0 / (2 * I), lv = [50, 98.15, 298.15].map(levelSummary), sums = lv.map((q) => Math.max(Math.abs(q.sumP - 1), Math.abs(q.sumO - 1)));
    z.zRot = { what: '回転の定数 B_r = q0/(2I)・I = m_H d²/2 が宣言の数と同じ(bit)・種の中の準位の重みの和が 1(50・98.15・298.15 K —— ≤ ' + Z.zW + ')', BROT: br, BROT_K: br * F.UNITS.tau, decl: DECL.BROT, q0: Q.Q0, levels: lv, sumDev: Math.max(...sums),
      ok: br === DECL.BROT && K.BROT === DECL.BROT && Q.Q0 === DECL.q0 && Math.max(...sums) <= Z.zW }; }
  // zN 曲線の数(重なりを数えて 1・3・9 本)と、対の重みの和(1/16 + 6/16 + 9/16 = 1 —— オルト 3 : パラ 1 の 2 乗の展開と同じ)
  { const SU = setups(fm0, g, co), per = SU.map((p) => { const C = K.curves(p.PS, fm.E, fm.c); return { name: p.name, N: C.N, nList: C.list.length, sumMult: C.list.reduce((a, cv) => a + cv.mult, 0) }; }), w = DECL.pairs.map((p) => p[2]), xp = K.XP, xo = K.XO;
    z.zN = { what: '曲線の数(重なりを数えて パラ–パラ 1・パラ–オルト 3・オルト–オルト 9)と、対の重み(1/16・6/16・9/16 = x_p²・2x_p x_o・x_o²・和 1 —— ≤ ' + Z.zW + ')', per, w,
      ok: per.every((q) => q.N === DECL.nCurves[q.name] && q.sumMult === q.N) && per.map((q) => q.nList).join(',') === '1,2,6' && Math.abs(w.reduce((a, b) => a + b, 0) - 1) <= Z.zW && Math.abs(w[0] - xp * xp) <= Z.zW && Math.abs(w[1] - 2 * xp * xo) <= Z.zW && Math.abs(w[2] - xo * xo) <= Z.zW }; }
  // z1 向きに依らない u = 3R^{−12} − 2R^{−6} → 曲線が全部 u(R 0.6〜5・刻み 0.01・対 3 つ)
  { const f = (r) => 3 * r ** -12 - 2 * r ** -6; let mx = 0; const per = {};
    for (const [j1, j2, , name] of DECL.pairs) { const PS = K.pairSetup(j1, j2, J.mkForm('r6', 1, 1, 12), g, Object.assign({ uFn: (Rz) => f(Rz) }, co)), C = K.curves(PS, 1, 0); let m = 0;
      for (const cv of C.list) for (let i = 0; i <= C.n; i++) { if (PS.tabs.bad[i]) continue; const R_ = i * C.h, d = Math.abs(cv.V[i] - f(R_)) / Math.max(1, Math.abs(f(R_))); if (d > m) m = d; } per[name] = m; mx = Math.max(mx, m); }
    z.z1 = { what: '向きに依らない u = 3R^{−12} − 2R^{−6} を渡すと、曲線が全部 u に重なる(R 0.6〜5・対 3 つ —— 相対 ≤ ' + Z.z1 + ')', per, max: mx, ok: mx <= Z.z1 }; }
  // z3 手で解ける形: (0,1) に u₀ + u₂P₂(c₂) → u₀ + (2/5)u₂・u₀ − (1/5)u₂/(1,1) に u₂(P₂(c₁)+P₂(c₂)) → u₂(a_{m₁}+a_{m₂})
  { const P2 = (x) => 1.5 * x * x - 0.5, u0 = (r) => 2 * r ** -12 - r ** -6, u2 = (r) => 0.3 * r ** -7 - 0.1 * r ** -9, a = { 0: 0.4, 1: -0.2, '-1': -0.2 }, fm12 = J.mkForm('r6', 1, 1, 12); let m3 = 0; const per = {};
    { const PS = K.pairSetup(0, 1, fm12, g, Object.assign({ uFn: (Rz, c1, c2) => u0(Rz) + u2(Rz) * P2(c2) }, co)), C = K.curves(PS, 1, 0); let m = 0;
      for (const cv of C.list) for (let i = 0; i <= C.n; i++) { if (PS.tabs.bad[i]) continue; const R_ = i * C.h, hand = u0(R_) + (cv.M === 0 ? 0.4 : -0.2) * u2(R_), d = Math.abs(cv.V[i] - hand) / Math.max(1, Math.abs(hand)); if (d > m) m = d; } per.po = m; m3 = Math.max(m3, m); }
    { const PS = K.pairSetup(1, 1, fm12, g, Object.assign({ uFn: (Rz, c1, c2) => u2(Rz) * (P2(c1) + P2(c2)) }, co)), C = K.curves(PS, 1, 0); let m = 0;
      for (const bl of PS.mf.blocks) { const cvs = C.list.filter((cv) => cv.M === bl.M);
        for (let i = 0; i <= C.n; i++) { if (PS.tabs.bad[i]) continue; const R_ = i * C.h, hand = bl.st.map((s) => u2(R_) * (a[s.m1] + a[s.m2])).sort((x, y) => x - y); cvs.forEach((cv, k) => { const d = Math.abs(cv.V[i] - hand[k]) / Math.max(1, Math.abs(hand[k])); if (d > m) m = d; }); } }
      per.oo = m; m3 = Math.max(m3, m); }
    z.z3 = { what: '手で解ける形: パラ–オルトに u₀ + u₂P₂ → u₀ + (2/5)u₂(m 0)・u₀ − (1/5)u₂(m ±1)/オルト–オルトに u₂(P₂ + P₂)→ u₂(a_{m₁} + a_{m₂})(相対 ≤ ' + Z.z3 + ')', per, max: m3, ok: m3 <= Z.z3 }; }
  // z2 行列の対角の和 ÷ 状態の数 = 向きで均した ū(細かい格子 40x40 の直の平均 —— 主の数の組・R 6 点・対 3 つ)
  { const gr = K.angGrid(40, 40), rows = []; let mx = 0;
    for (const R_ of [0.9, 1.0, 1.2, 1.5, 2.0, 3.0]) { const ref = K.uAvg(fm, gr, R_);
      for (const [j1, j2, , name] of DECL.pairs) { const PS = K.pairSetup(j1, j2, fm0, g, { h: R_, Rm: R_, Rmin: 0 }), C = K.curves(PS, fm.E, fm.c); let s = 0; for (const cv of C.list) s += cv.mult * cv.V[1];
        const tr = s / C.N, d = Math.abs(tr - ref) / Math.max(1, Math.abs(ref)); mx = Math.max(mx, d); rows.push({ R: R_, pair: name, trN: tr, uAvg40: ref, d }); } }
    z.z2 = { what: '行列の対角の和 ÷ 状態の数 = 向きで均した ū(格子 40x40 の直の平均・9 乗 + 6 乗の列の数の組・R 0.9〜3・対 3 つ —— 相対 ≤ ' + Z.z2 + ')', max: mx, rows, ok: mx <= Z.z2 }; }
  // zFar 遠くでの極限: 曲線は、端の原子どうし 4 対の和の、向きに依らない形 4E R^{−9} − 4C R^{−6} に近づく(R 4.9 で全部の曲線が相対 ≤ zFar・パラ–パラは R 3 → 4.9 で単調に近づく)
  { const SU = setups(fm0, g, co), iso = (R_) => 4 * fm.E * R_ ** -9 - 4 * fm.c * R_ ** -6, per = {}; let mx = 0, mono = true;
    for (const p of SU) { const C = K.curves(p.PS, fm.E, fm.c), i = Math.round(DECL.zFarR / C.h), R_ = i * C.h, ds = C.list.map((cv) => cv.V[i] / iso(R_) - 1); per[p.name] = ds; mx = Math.max(mx, ...ds.map(Math.abs));
      if (p.name === 'pp') { const seq = [3, 4, 4.5, DECL.zFarR].map((Rx) => { const j = Math.round(Rx / C.h); return Math.abs(C.list[0].V[j] / iso(j * C.h) - 1); }); per.ppSeq = seq; for (let k = 1; k < seq.length; k++) if (!(seq[k] < seq[k - 1])) mono = false; } }
    z.zFar = { what: '遠くでの極限: 曲線が 4E R^{−9} − 4C R^{−6}(端の原子どうし 4 対の和の、向きに依らない形)に近づく(R ' + DECL.zFarR + ' で全部の曲線が相対 ≤ ' + Z.zFar + '・パラ–パラは R 3・4・4.5・' + DECL.zFarR + ' で単調に近づく)', R: DECL.zFarR, per, max: mx, mono, ok: mx <= Z.zFar && mono }; }
  // zCL 古典の極限: パラ–パラの曲線 1 本(= ū)で、ħ を s 倍した (位相のずれの和 − 切った古典) ÷ (s² × 展開の 1 次) が 1 に近づく(s 0.5 で |比 − 1| ≤ zCL・s 1 より 1 に近い)
  //   束縛の状態は boundMatch2(κ の上の端を井戸の深さから)—— 直す前の置き方(κ の上の端 6)の数も並べる(見る所)
  { const PS = K.pairSetup(0, 0, fm0, g, { Rm: DECL.table.Rm, h: DECL.table.h, Rmin: DECL.table.Rmin }), C = K.curves(PS, fm.E, fm.c), Vt = C.list[0].V, T = toT(DECL.zCL.K), uf = K.curveUfun(Vt, C.h, C.Rm), mu = J.mH2 / 2, v = V();
    let c1 = 0; for (let i = 1; i < C.n; i++) { const R_ = i * C.h, u = Vt[i]; if (!Number.isFinite(u) || u / T > 700) continue; const up = (Vt[i + 1] - Vt[i - 1]) / (2 * C.h); if (!Number.isFinite(up)) continue; c1 += R_ * R_ * Math.exp(-u / T) * up * up; }
    const B1 = 2 * Math.PI * (Q.Q0 / (24 * mu * T ** 3)) * c1 * C.h, cl = K.curveCl(T, Vt, C.h, C.n);
    const rows = [1, DECL.zCL.s].map((s) => { const tab = Q.phaseTable({ ufun: uf, rc: C.Rm }, J.mH2, { kmax: J.kmaxH(DECL.KML, 30, s), parity: 'all', s }), uO = (r) => uf(r) / tab.A, bn = J.boundAll(uO, C.Rm, tab.A), bo = J.boundAll(uO, C.Rm, tab.A, { kmax: 6 });
      const bp = Q.Bphase(T, tab, 'boltz', bn), bpo = Q.Bphase(T, tab, 'boltz', bo); return { s, dQ: (bp - cl) * v, s2B1: s * s * B1 * v, ratio: (bp - cl) / (s * s * B1), dQold: (bpo - cl) * v, nb: bn.map((b) => b.n), nbOld: bo.map((b) => b.n) }; });
    z.zCL = { what: '古典の極限: パラ–パラの曲線 1 本(' + DECL.zCL.K + ' K)で、ħ を ' + DECL.zCL.s + ' 倍した (位相のずれの和 − 切った古典) ÷ (s² × 展開の 1 次) − 1 の大きさ ≤ ' + Z.zCL + '・ħ そのままより 1 に近い(束縛の状態は boundMatch2 —— κ の上の端を井戸の深さから。上の端 6 の置き方の数も並べる)', K: DECL.zCL.K, rows,
      ok: Math.abs(rows[1].ratio - 1) <= Z.zCL && Math.abs(rows[1].ratio - 1) < Math.abs(rows[0].ratio - 1) }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
export const N_PURE = 7;

/* ───────── 本体の表(器の本体) ───────── */
/** 回転の準位を持つ道の表(同期 —— settleRun が Math の関数をずらして走らせ直す部分) */
export function tablesLevel() {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; }, v = V(), fm = formMain(), J0 = {};
  const SU = setups(J.mkForm(MAIN.kind, 1, 1, MAIN.nu), ang()); mark('setups');
  const TsL = DECL.TL.map(toT), rr = levelPhase(TsL, SU, fm.E, fm.c, J.kmaxH(DECL.KML));
  J0.level = DECL.TL.map((Kk, i) => { const tl = K.tailD(TsL[i], fm), q = rr.rows[i], pr = {}; for (const [nm, x] of Object.entries(q.pairs)) pr[nm] = { B: (x.Bphase + tl) * v, cl: (x.Bcl + tl) * v };
    return { K: Kk, B: (q.Bphase + tl) * v, cl: (q.Bcl + tl) * v, dQ: q.dQ * v, tail: tl * v, pairs: pr }; });
  J0.curves = Object.fromEntries(Object.entries(rr.info).map(([nm, x]) => [nm, { N: x.N, curves: x.curves.map((c) => ({ M: c.M, k: c.k, mult: c.mult, nb: c.nb, EminK: c.EminK, uminK: c.umin * F.UNITS.tau, rmin: c.rmin })) }]));
  mark('level');
  J0.levels = DECL.TL.concat(DECL.TO).map(levelSummary);
  J0.timing = tm;
  return J0;
}
/** 向きを止める道の表(1 回だけ —— 向き 9 つの位相の表が重いので、尺度の走り直しはしない。値は 0 に潰す葉の無い大きさ〔B・古典・回転・量子の差 —— どれも 0.3 cm³/mol 以上〕) */
export function tablesOrient() {
  const t0 = Date.now(), fm = formMain();
  const orient = orientRoute(DECL.TO.map(toT), fm, J.kmaxH(DECL.orient.KM)).map((r, i) => Object.assign({ K: DECL.TO[i] }, r));
  return { orient, timingO: { orient: { wallSec: (Date.now() - t0) / 1000 } } };
}
/** 回転の準位を持つ道の、位相の表を作らない所(曲線の底・切った古典と尾・準位の重み —— QA の作り直しの照合に使う。器の表と同じ数) */
export function levelClassical() {
  const v = V(), fm = formMain(), SU = setups(J.mkForm(MAIN.kind, 1, 1, MAIN.nu), ang()), CC = SU.map((p) => ({ p, C: K.curves(p.PS, fm.E, fm.c) }));
  const rows = DECL.TL.map((Kk) => { const T = toT(Kk), tl = K.tailD(T, fm), pr = {}; let s = 0; for (const { p, C } of CC) { const b = K.pairCl(T, C); pr[p.name] = (b + tl) * v; s += p.w * b; } return { K: Kk, cl: (s + tl) * v, tail: tl * v, pairsCl: pr }; });
  const mins = Object.fromEntries(CC.map(({ p, C }) => [p.name, C.list.map((cv) => { const m = K.curveMin(cv.V, C.h, C.n); return { M: cv.M, k: cv.k, uminK: m.umin * F.UNITS.tau, rmin: m.rmin }; })]));
  return { rows, mins, levels: DECL.TL.concat(DECL.TO).map(levelSummary) };
}
/** 本体の全部(QA や試しの走行で、1 回で数えるとき) */
export function tablesOrientll() { const J0 = tablesLevel(), a = tablesOrient(); J0.orient = a.orient; J0.timing = Object.assign(J0.timing, a.timingO); return J0; }

/* ───────── 与えられた値との差・この表の代表の列・まとめ・門 ───────── */
/** この表の代表の列(113.15 K 以下は回転の準位を持つ道・198.15 K 以上は向きを止める道) */
export function mainCol(J0) { return J0.level.filter((r) => r.K <= DECL.switchK.lowBelow).map((r) => ({ K: r.K, route: 'level', B: r.B })).concat(J0.orient.filter((r) => r.K >= DECL.switchK.highAbove).map((r) => ({ K: r.K, route: 'orient', B: r.tot }))); }
export function givenRows(J0) {
  const g = GIVEN, out = [];
  for (const r of mainCol(J0)) { const c = g.BHn_calc.rows[r.K], m = g.BHn_meas.rows[r.K], al = g.BHall.rows[r.K];
    for (const [gv, ge, src] of [[c ? c[0] : undefined, c ? c[1] : null, g.BHn_calc.src], [m, null, g.BHn_meas.src], [al ? al[0] : undefined, al ? al[1] : null, g.BHall.src]]) if (gv !== undefined) out.push({ K: r.K, route: r.route, src, given: gv, gErr: ge, B: r.B, d: r9(r.B - gv) }); }
  return out;
}
/** 走行の前に固定した線(探索の記録として —— 門にしない): 50・75・100 K の差の大きさが線の内か */
export function lineRec(J0) { return DECL.line.K.map((Kk, i) => { const r = J0.level.find((q) => q.K === Kk), gv = GIVEN.BHn_calc.rows[Kk][0], d = r9(r.B - gv); return { K: Kk, B: r.B, given: gv, d, lim: DECL.line.lim[i], inside: Math.abs(d) <= DECL.line.lim[i] }; }); }
/** settle の後に足す欄(零試験・与えられた値との差・線・まとめ・門)—— unstable は settleRun の尺度で構造が変わる葉の数 */
export function finish(J0, unstable = 0) {
  J0.pure = { scenes: pureScenes() };
  J0.pure.gates = pureGates(J0.pure.scenes);
  J0.settleUnstable = unstable;
  J0.mainCol = mainCol(J0);
  J0.given = givenRows(J0);
  J0.line = lineRec(J0);
  const a298 = J0.orient.find((r) => r.K === DECL.targets[0][0]), d98 = J0.level.find((r) => r.K === DECL.targets[1][0]);
  J0.resid = [a298.tot - DECL.targets[0][1], d98.B - DECL.targets[1][1]];
  J0.summary = { E: MAIN.E, C: MAIN.C, resid: J0.resid.map((x) => Number(x.toExponential(3))), line: J0.line.map((q) => q.d), lineInside: J0.line.every((q) => q.inside), nPure: Object.keys(J0.pure.gates).length,
    pairs50: Object.fromEntries(Object.entries(J0.level.find((r) => r.K === 50).pairs).map(([k, x]) => [k, x.B])), deepestK: Math.min(...Object.values(J0.curves).flatMap((x) => x.curves.map((c) => c.uminK))) };
  J0.gates = gatesOf(J0); J0.ok = Object.values(J0.gates).every(Boolean);
  return J0;
}
export function gatesOf(J0) {
  const fin = (x) => Number.isFinite(x);
  return {
    pure: Object.values(J0.pure.gates).every(Boolean) && Object.keys(J0.pure.gates).length === N_PURE,
    resid: J0.resid.length === 2 && J0.resid.every((r) => Math.abs(r) <= DECL.fitTol),
    bound: Object.values(J0.curves).every((x) => x.curves.every((c) => c.nb.length >= 2 && c.nb[0] === 1 && c.nb[1] === 1 && c.nb.slice(2).every((n) => n === 0))),
    curves: Object.entries(J0.curves).every(([nm, x]) => x.N === DECL.nCurves[nm] && x.curves.reduce((a, c) => a + c.mult, 0) === x.N),
    level: J0.level.length === DECL.TL.length && J0.level.every((r) => fin(r.B) && fin(r.cl) && Object.keys(r.pairs).length === 3),
    orient: J0.orient.length === DECL.TO.length && J0.orient.every((r) => fin(r.tot)),
    settle: J0.settleUnstable === 0,
  };
}
