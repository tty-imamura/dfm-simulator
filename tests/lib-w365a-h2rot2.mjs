// 第365便a(統括の検証項目 R556): **論文 5 の気体の圧力 —— 水素の低い温度: 離れた回転の準位を経る効きを入れた道(この表の代表の列)と、さらに、線が回る効きを入れた道(確かめの列)・パラ水素・原子 1 個の形にした水素 —— 純関数の lib**
//   2 つの形を、同じ大きさの 2 列で並べる: 主の候補(押し返し 12 乗 + これまでの引き合い)と、並べる列 1(押し返し 9 乗 + 引き合い 6 乗)。どの形も「候補」—— どちらが良い、とは書かない。
//   原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」。原仮定者の文(2026-11-30)「「9乗+6乗」と「12乗」の物理的な意味と、「単原子のヘリウム」と「二原子分子の水素」の関係を、比較する」。
//   量子の効きは、物理化学の側の決まった補正(仮説から出したものではない —— 入るのは、プランクの定数と質量だけ。当てる数は、気体ごとに 2 つのまま)。
//   探索の lib(tests/lib-w358bo-rot2.mjs・tests/lib-w358bp-cc.mjs・tests/lib-w358bs-twoby2.mjs —— その閉包の tests/lib-w358bk-rotlevel.mjs ほか。1 字も変えない)を import して口を呼ぶ。
//   足した口(normalB・ccSum・oneCenter・zero の口)は、探索の器の中に在った組み合わせを、この lib に置き直したもの(同じ入力で、探索の数と同じに成ることを、零試験と、探索の走行の記録との照らし合わせで見る)。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない(読むのは器)。乱数を使わない。
//
// ■ 道(何を足したか —— 〔第361便b〕の「回転の準位を持つ道」が落としていた効き 2 つ〔(a) 線が回ることで曲線どうしが混ざる効き・(b) 離れた準位を経る 2 次の効き〕のうち)
//   離れた回転の準位を経る効きを入れた道(この表の代表の列 —— 効き (b) を入れた): 回転の基底をパラ j 0・2/オルト j 1・3 に広げ、回転の準位 + u の行列を、
//       中心を結ぶ線を軸にした回りの量子数 M の塊ごとに、距離 R ごとに対角にした曲線(下から数えて同じ番めの固有の値を追う)で、曲線ごとに(区別できる粒の)位相のずれの和。
//       通常の水素 = (1/16) パラ–パラ + (6/16) パラ–オルト + (9/16) オルト–オルト。パラ水素 = パラ–パラの組だけ。
//       落としているもの: (a) 線が回る効き・同じ粒の入れ替え(核のスピンの数え分け)・j 2・3 の分子(熱の重み)・分子の伸び縮み・基底の打ち切り(j 4・5 より上)。
//   さらに、線が回る効きを入れた道(確かめの列 —— 効き (a) も入れた): 最も低い回転の組の中の実効の行列を、全体の角運動量 J と相対の運動の l の基底へ回し、結合した動径の式を解く。
//       パラ–パラの組は、上の道と同じ式(効きは 0)。効きは小さい(50 K の通常の水素で +0.04 cm³/mol の桁)。
//   原子 1 個の形にした水素: 質量は水素の分子の質量・中心は 1 つ(向きも、回転も無い —— パラとオルトの別も無い)。統計はヘリウムの口のまま(ボース粒子・スピン 0)。当てる数は、2 つの的に当て直した 2 つ。
// ■ 当ての数: 探索のまま(この lib は当て直さない)。298.15 K の的 14.38 は向きを止めた位相のずれの和を向きで均す道・98.15 K の的 −2.98 は、それぞれの道で当てた数。
//   〔第361便b〕〔第361便d〕の水素の低い温度の数とは、道と当ての数が違う(それらの節の数は、書き換えていない)。
export const LIB_VERSION = 'w365a-h2rot2-lib-1';
import * as X from './lib-w358bo-rot2.mjs';
import * as C from './lib-w358bp-cc.mjs';
import * as S from './lib-w358bs-twoby2.mjs';
const { K, J, Q, F, V, toT } = X;
export { X, C, S };

const fz = (a) => Object.freeze(a.slice());
/** 列の名(公開の字)—— 主の候補と並べる列 1。鏡の形(並べる列 2)は、この表に入れない */
export const COLS = Object.freeze({
  main: '主の候補(押し返し 12 乗 + これまでの引き合い)',
  col1: '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)',
  given: '与えられた値(文献の値・未照合)',
});
/** 当ての数(離れた回転の準位を経る効きを入れた道で、98.15 K の的に当てた数 —— 探索のまま。探索の走行の記録の当ての行と同じ数) */
export const P = Object.freeze({
  main: Object.freeze({ kind: 'old', nu: 12, E: 1.2307549814714487, c: 0.25769116034612893 }),
  col1: Object.freeze({ kind: 'r6', nu: 9, E: 4.5510547735154745, c: 3.7090685678948265 }),
});
/** 原子 1 個の形にした水素の当ての数(探索のまま —— 記録の行と同じ数) */
export const ONE = Object.freeze({
  main: Object.freeze({ kind: 'old', nu: 12, E: 10.48378150162992, c: 1.0708030717330126 }),
  col1: Object.freeze({ kind: 'r6', nu: 9, E: 27.909725153244587, c: 17.776450045946962 }),
});
/** 零試験で使う、前の当ての数(〔第361便b〕の lib の MAIN と SIDE.old12 と同じ数 —— 曲線の照らしに使うだけ) */
export const PREV = Object.freeze({
  main: Object.freeze({ kind: 'old', nu: 12, E: 1.2903892867015982, c: 0.26355200710242255 }),
  col1: Object.freeze({ kind: 'r6', nu: 9, E: 4.7831071542376264, c: 3.8543988594244065 }),
});
/** 宣言(走行の前に固定 —— 見た後に替えない) */
export const DECL = Object.freeze({
  forms: fz(['main', 'col1']),
  set: 1, ang: Object.freeze({ nc: 12, nh: 12 }), table: Object.freeze({ Rm: 5, h: 0.0005, Rmin: 0.4 }), KML: 113.15,
  pairs: fz([fz(['pp', 1 / 16]), fz(['po', 6 / 16]), fz(['oo', 9 / 16])]),
  TK: fz([50]),                                            // 器が数え直す温度(離れた回転の準位を経る効きを入れた道の通常の水素と、原子 1 個の形にした水素 —— 2 つの形)
  one: Object.freeze({ mass: 'H2', Klo: 98.15, split: 150 }),
  recTol: 1e-6,                                            // 数え直した数 − 探索の走行の記録の数(cm³/mol)の門
  zero: Object.freeze({ z1: 1e-10, z2: 1e-12, z3: 1e-3, z3aniso: 1e-2, z4: 1e-6, z5: 1e-12 }),
  zeroList: fz(['z1', 'z2', 'z3', 'z4', 'z5']),
  z3R: fz([2.5, 3.0, 3.5]),
  conv: Object.freeze({ K: 50, gate: 0.05 }),              // 基底を 1 段広げた版との差の門(探索の記録の行で見る —— 器は数え直さない)
  line: Object.freeze({ K: fz([50, 75, 100]), lim: fz([1.5, 0.9, 0.9]), col: 'col1', note: '走行の前に固定した線(並べる列 1 の、通常の水素の差の大きさ)—— 線を固定した道ごとに分けて、探索の記録として、そのまま書く(器の門には、しない)' }),
  outside: Object.freeze({ name: 'cc-z1', gate: 1e-6, note: '線が回る効きを入れた道の零試験のうち、門の外だった 1 つ(向きに依らない形で、この道の B − 1 本の曲線の B)—— 門は動かしていない。器の門には、しない' }),
  settle: '尺度の走り直し(settleRun)は原子 1 個の形にした水素の 50 K —— 通常の水素の 50 K は 1 回だけ(曲線 9 本の位相の表が重い)',
  reduced: '器が数え直すのは、離れた回転の準位を経る効きを入れた道の通常の水素の 50 K(2 つの形・対ごと)と、原子 1 個の形にした水素の 50 K(2 つの形)と、零試験 5 つだけ。ほかの温度・パラ水素・線が回る効きを入れた道・当て直し・基底を 1 段広げた版は、探索の走行の記録',
  notCounted: fz(['同じ粒の入れ替え(核のスピンの数え分け)', 'j 2・3 の分子(熱の重み)', '分子の伸び縮み', '箱(粒を動かす走行)']),
});

/* ───────── 口 ───────── */
export const formOf = (p) => J.mkForm(p.kind, p.E, p.c, p.nu);
const fm0Of = (p) => J.mkForm(p.kind, 1, 1, p.nu);
/** 基の表を持つ対の器(set の基底・対の名を絞れる) */
export function mkSX(set, p, o = {}) { return X.tablesX(X.setupsX(set, fm0Of(p), { nc: o.nc ?? DECL.ang.nc, nh: o.nh ?? DECL.ang.nh, names: o.names }), fm0Of(p), { Rm: DECL.table.Rm, h: o.h ?? DECL.table.h, Rmin: o.Rmin ?? DECL.table.Rmin, uFn: o.uFn }); }
/** 通常の水素とパラ水素の B(cm³/mol)—— 曲線ごとの位相のずれの和 + 尾(探索の器の組み合わせと同じ)。rows: [{ K, B, pairs: { pp, po, oo: { B, cl } } }] */
export function normalB(p, Ks, o = {}) {
  const set = o.set ?? DECL.set, SX = mkSX(set, p, o), CX = X.curvesX(SX, p.E, p.c), fm = formOf(p), Ts = Ks.map(toT), rr = X.phaseX(Ts, CX, J.kmaxH(DECL.KML));
  const wsum = CX.reduce((s, q) => s + q.w, 0);
  return Ks.map((Kk, i) => { const tl = K.tailD(Ts[i], fm), q = rr.rows[i], pr = {}; for (const [nm, x] of Object.entries(q.pairs)) pr[nm] = { B: (x.Bphase + tl) * V, cl: (x.Bcl + tl) * V };
    return { K: Kk, B: wsum > 0.999 ? (q.Bphase + tl) * V : null, pairs: pr }; });
}
/** 線が回る効きを入れた道の、通常の水素の B = 対ごとの B の重みつきの和(1/16・6/16・9/16) */
export function ccSum(pairsB) { return DECL.pairs.reduce((s, [nm, w]) => s + w * pairsB[nm], 0); }
/** 原子 1 個の形にした水素の B(cm³/mol —— ボース粒子・束縛の項つき。表は 98.15 K の端と 500 K の端) */
export function oneCenter(p, Ks) { const r = S.oneRows(p, S.MASS.H2, Ks, { Klo: DECL.one.Klo, split: DECL.one.split }); return r.rows.map((q) => ({ K: q.K, B: q.B, noBound: q.noBound, table: q.table })); }

/* ───────── 零試験(探索で通った 5 つを、同じ門で) ───────── */
const tau = () => F.UNITS.tau;
/** z1 基底を最低の組だけ(set 0)に切った曲線 = 前の lib の曲線(同じ格子 12x12・刻み 0.0005・R 0.4〜5・形 2 つ・対 3 つ) */
export function z1() {
  const per = {}; let m1 = 0;
  for (const key of DECL.forms) { const p = PREV[key], g = K.angGrid(12, 12), PSs = K.pairSetups([[0, 0], [0, 1], [1, 1]], fm0Of(p), g, { Rm: 5, h: 0.0005, Rmin: 0.4 }), CX = X.curvesX(mkSX(0, p), p.E, p.c); per[key] = {};
    ['pp', 'po', 'oo'].forEach((nm, ip) => { const Cc = K.curves(PSs[ip], p.E, p.c), D = CX[ip].C; let mx = 0;
      for (const cv of Cc.list) { const dv = D.list.find((q) => q.M === cv.M && q.k === cv.k); if (!dv) { mx = Infinity; continue; } for (let i = 0; i <= Cc.n; i++) { const a = cv.V[i], b = dv.V[i]; if (!Number.isFinite(a) && !Number.isFinite(b)) continue; const d = Math.abs(a - b) / Math.max(1, Math.abs(a)); if (!(d <= mx)) mx = Number.isFinite(d) ? Math.max(mx, d) : Infinity; } }
      if (Cc.list.length !== D.list.length) mx = Infinity; per[key][nm] = { n: Cc.list.length, max: mx }; m1 = Math.max(m1, mx); }); }
  return { what: '基底を最低の組だけに切った曲線 = 前の lib の曲線(格子 12x12・刻み 0.0005・R 0.4〜5・形 2 つ・対 3 つ —— 相対 ≤ ' + DECL.zero.z1 + '·max(1, |V|))', per, max: m1, ok: m1 <= DECL.zero.z1 };
}
/** z2 向きに依らない u = 3R^{−12} − 2R^{−6} を渡すと、広げた基底(set 1・set 2)の曲線が全部 u に重なる(R 0.6〜5・刻み 0.01) */
export function z2() {
  const f = (r) => 3 * r ** -12 - 2 * r ** -6, per = {}; let m2 = 0;
  for (const set of [1, 2]) { const p = PREV.col1, SX = X.tablesX(X.setupsX(set, fm0Of(p), { nc: 12, nh: 12 }), fm0Of(p), { Rm: 5, h: 0.01, Rmin: 0.6, uFn: (Rz) => f(Rz) }), CX = X.curvesX(SX, 1, 0); per['set' + set] = {};
    for (const q of CX) { let mx = 0; for (const cv of q.C.list) for (let i = 0; i <= q.C.n; i++) { if (SX.tabs.bad[i]) continue; const R_ = i * q.C.h, d = Math.abs(cv.V[i] - f(R_)) / Math.max(1, Math.abs(f(R_))); if (!(d <= mx)) mx = Number.isFinite(d) ? Math.max(mx, d) : Infinity; } per['set' + set][q.name] = mx; m2 = Math.max(m2, mx); } }
  return { what: '向きに依らない u = 3R^{−12} − 2R^{−6} → 広げた基底の曲線が全部 u(R 0.6〜5・刻み 0.01 —— 相対 ≤ ' + DECL.zero.z2 + '·max(1, |u|))', per, max: m2, ok: m2 <= DECL.zero.z2 };
}
/** z3 遠い R(2.5・3.0・3.5)のパラ–パラの曲線のずれ(set 1 − set 0)÷ 2 次の式 −Σ_k |⟨k|u|0⟩|² ÷ ΔE_k(形 2 つ・前の当ての数) */
export function z3() {
  const rows = {}; let m3 = 0, aniso = true;
  for (const key of DECL.forms) { const p = PREV[key]; rows[key] = [];
    for (const R_ of DECL.z3R) { const SX = X.tablesX(X.setupsX(1, fm0Of(p), { nc: 12, nh: 12, names: ['pp'] }), fm0Of(p), { Rm: R_, h: R_, Rmin: 0 }), CX = X.curvesX(SX, p.E, p.c), q = SX.per[0], bl = q.mf.blocks[0], ix = q.idx[0], val = (e) => p.E * SX.tabs.Mr[e][1] + p.c * SX.tabs.Ma[e][1];
      const u00 = val(ix[0][0]); let pt = 0, mxo = 0; const dmin = Math.min(...bl.diag.slice(1));
      for (let k = 1; k < bl.st.length; k++) { const v = val(ix[k][0]); pt += -v * v / bl.diag[k]; mxo = Math.max(mxo, Math.abs(v)); }
      const shift = CX[0].C.list[0].V[1] - u00, ratio = shift / pt; m3 = Math.max(m3, Math.abs(ratio - 1)); if (!(mxo / dmin < DECL.zero.z3aniso)) aniso = false;
      rows[key].push({ R: R_, shiftK: shift * tau(), ptK: pt * tau(), ratio, anisoOverGap: mxo / dmin }); } }
  return { what: '遠い R(' + DECL.z3R.join('・') + ')のパラ–パラの曲線のずれ ÷ 2 次の式(|比 − 1| ≤ ' + DECL.zero.z3 + ' かつ 異方 ÷ 準位の差 < ' + DECL.zero.z3aniso + ')', rows, max: m3, aniso, ok: m3 <= DECL.zero.z3 && aniso };
}
/** z4 前の正本の B の 1 点ずつを、自分の口(set 0)で数え直して同じ: canon = { level50: 〔第361便b〕の正本の 50 K の B(並べる列 1・3 対の和), pp100: 〔第361便g〕の正本のパラ–パラ・主の候補・100 K の B }(器が渡す) */
export function z4(canon) {
  const a = normalB(PREV.col1, [50], { set: 0 })[0].B, b = normalB(PREV.main, [100], { set: 0, names: ['pp'] })[0].pairs.pp.B;
  const rows = [{ src: '〔第361便b〕の正本の 50 K の B(並べる列 1・3 対の和)', mine: a, canon: canon.level50, d: Math.abs(a - canon.level50) }, { src: '〔第361便g〕の正本のパラ–パラ・主の候補・100 K の B', mine: b, canon: canon.pp100, d: Math.abs(b - canon.pp100) }];
  const mx = Math.max(...rows.map((r) => r.d));
  return { what: '前の正本の B の 1 点ずつを、基底を最低の組だけに切った口で数え直して同じ(|差| ≤ ' + DECL.zero.z4 + ' cm³/mol)', rows, max: mx, ok: Number.isFinite(mx) && mx <= DECL.zero.z4 };
}
/** z5 回転の定数・準位の差が、前の lib の数(canon = { BROT, q0 } —— 〔第361便b〕の lib の宣言)から数えた数と同じ */
export function z5(canon) {
  const bro = canon.BROT, q0 = canon.q0, I0 = q0 / (2 * bro);
  const relB = Math.abs(X.BROT2 / bro - 1), relQ0 = Math.abs(Q.Q0 / q0 - 1), relI = Math.abs(X.IROT / I0 - 1), g2 = Math.abs((X.Erot(2) - X.Erot(0)) / (6 * bro) - 1), g3 = Math.abs((X.Erot(3) - X.Erot(1)) / (10 * bro) - 1);
  const mx = Math.max(relB, relQ0, relI, g2, g3);
  return { what: '回転の定数と準位の差 E₂ − E₀・E₃ − E₁ が、前の lib の数から数えた数と同じ(相対 ≤ ' + DECL.zero.z5 + ')', BROT2: X.BROT2, BROT2_K: X.BROT2 * tau(), E2mE0_K: (X.Erot(2) - X.Erot(0)) * tau(), E3mE1_K: (X.Erot(3) - X.Erot(1)) * tau(), max: mx, ok: mx <= DECL.zero.z5 };
}

/* ───────── 本体(器の本体) ───────── */
/** 原子 1 個の形にした水素の 50 K(settleRun が Math の関数をずらして走らせ直す部分 —— 1 回 20 s の桁) */
export function body() {
  const t0 = Date.now(), tm = {}, J0 = { one: [] };
  for (const key of DECL.forms) { for (const r of oneCenter(ONE[key], DECL.TK)) J0.one.push({ form: key, K: r.K, B: r.B }); tm['one-' + key] = { wallSec: (Date.now() - t0) / 1000 }; }
  J0.timing = tm;
  return J0;
}
/** 離れた回転の準位を経る効きを入れた道の通常の水素の 50 K(1 回だけ —— 曲線 9 本の位相の表が重いので、尺度の走り直しはしない。値は 0 に潰す葉の無い大きさ〔B と対ごとの B —— どれも 30 cm³/mol の桁〕) */
export function bodyNormal() {
  const t0 = Date.now(), tm = {}, recount = [];
  for (const key of DECL.forms) { for (const r of normalB(P[key], DECL.TK)) recount.push({ form: key, K: r.K, B: r.B, pairs: { pp: r.pairs.pp.B, po: r.pairs.po.B, oo: r.pairs.oo.B } }); tm['normal-' + key] = { wallSec: (Date.now() - t0) / 1000 }; }
  return { recount, timingN: tm };
}
/** 零試験の全部(Math の関数をずらさない走行で —— finish から)。canon は器が渡す(lib はファイルを読まない) */
export function pureScenes(canon) { return { z1: z1(), z2: z2(), z3: z3(), z4: z4(canon.z4), z5: z5(canon.z5) }; }

/* ───────── 記録との照らし合わせ・まとめ・門 ───────── */
const recVal = (R, set, form, Kk, extra = {}) => { const hit = R.filter((r) => r.set === set && r.form === form && r.K === Kk && Object.entries(extra).every(([k, v]) => r[k] === v)); return hit.length === 1 ? hit[0].value : null; };
/** 数え直した数と、探索の走行の記録の数の照らし(行ごと) */
export function recCompare(J0, rows) {
  const out = [];
  for (const r of J0.recount) { const rv = recVal(rows, 'B-rot2', r.form, r.K, { qty: 'B-normal' }); out.push({ what: 'B-normal', form: r.form, K: r.K, mine: r.B, rec: rv, d: rv === null ? null : r.B - rv });
    for (const nm of ['pp', 'po', 'oo']) { const pv = recVal(rows, 'B-rot2-pair', r.form, r.K, { qty: 'B-' + nm }); out.push({ what: 'B-' + nm, form: r.form, K: r.K, mine: r.pairs[nm], rec: pv, d: pv === null ? null : r.pairs[nm] - pv }); } }
  for (const r of J0.one) { const rv = recVal(rows, 'one-B', r.form, r.K, { qty: 'B-normal' }); out.push({ what: 'one-B', form: r.form, K: r.K, mine: r.B, rec: rv, d: rv === null ? null : r.B - rv }); }
  return out;
}
/** 記録との照らしの行(cmp)の鍵の組 [what, form, K] の、決まった全部(第367便b —— 宣言 DECL.pairs・DECL.forms・DECL.TK と recCompare の行の種類から作る。門 rec が、行の鍵の組とちょうど 1 対 1 で照らす) */
export const CMP_WHAT = fz(['B-normal', ...DECL.pairs.map(([nm]) => 'B-' + nm), 'one-B']);
export const CMP_KEYS = fz(CMP_WHAT.flatMap((w) => DECL.forms.flatMap((f) => DECL.TK.map((Kk) => JSON.stringify([w, f, Kk])))));
/** 行の鍵の並び ks が、決まった全部 want と、ちょうど 1 対 1(件数が同じ・重なりなし・全部が在る) */
export const keysOnce = (ks, want) => ks.length === want.length && new Set(ks).size === ks.length && want.every((k) => ks.includes(k));
/** 基底を 1 段広げた版との差(記録の行から —— 器は数え直さない) */
export function convRows(rows) { return DECL.forms.flatMap((f) => DECL.pairs.map(([nm]) => { const h = rows.filter((r) => r.set === 'conv' && r.form === f && r.pair === nm && r.K === DECL.conv.K); return { form: f, pair: nm, n: h.length, d: h.length === 1 ? h[0].value : null }; })); }
/** 門の外だった零試験(記録の行から —— 門にしない) */
export function outsideRec(rows) { const h = rows.filter((r) => r.set === 'zero-cc' && r.qty === 'z1'); return h.map((r) => ({ pair: r.pair, value: r.value, gate: DECL.outside.gate, inside: Math.abs(r.value) <= DECL.outside.gate })); }
/** settle の後に足す欄(零試験・記録との照らし・門)—— unstable は settleRun の尺度で構造が変わる葉の数。J0.recRows・J0.canon は器が置く */
export function finish(J0, unstable = 0) {
  J0.pure = { scenes: pureScenes(J0.canon) };
  J0.pure.gates = Object.fromEntries(Object.entries(J0.pure.scenes).map(([k, v]) => [k, !!v.ok]));
  J0.settleUnstable = unstable;
  J0.cmp = recCompare(J0, J0.recRows);
  J0.conv = convRows(J0.recRows);
  J0.outside = outsideRec(J0.recRows);
  delete J0.recRows;
  J0.summary = { normal50: Object.fromEntries(J0.recount.map((r) => [r.form, r.B])), one50: Object.fromEntries(J0.one.map((r) => [r.form, r.B])), maxRecDiff: Math.max(...J0.cmp.map((r) => (r.d === null ? Infinity : Math.abs(r.d)))), outsideInside: J0.outside.map((q) => q.inside) };
  J0.gates = gatesOf(J0); J0.ok = Object.values(J0.gates).every(Boolean);
  return J0;
}
export function gatesOf(J0) {
  const fin = (x) => Number.isFinite(x);
  return {
    pure: Object.keys(J0.pure.gates).length === DECL.zeroList.length && DECL.zeroList.every((k) => Object.keys(J0.pure.gates).filter((g) => g === k).length === 1 && J0.pure.gates[k] === true),
    recount: J0.recount.length === DECL.forms.length * DECL.TK.length && DECL.forms.every((f) => DECL.TK.every((Kk) => J0.recount.filter((r) => r.form === f && r.K === Kk).length === 1)) && J0.recount.every((r) => fin(r.B) && ['pp', 'po', 'oo'].every((nm) => fin(r.pairs[nm]))),
    one: J0.one.length === DECL.forms.length * DECL.TK.length && DECL.forms.every((f) => DECL.TK.every((Kk) => J0.one.filter((r) => r.form === f && r.K === Kk).length === 1)) && J0.one.every((r) => fin(r.B)),
    rec: J0.cmp.length === DECL.forms.length * DECL.TK.length * 5 && J0.cmp.every((r) => r.d !== null && Math.abs(r.d) <= DECL.recTol) && keysOnce(J0.cmp.map((r) => JSON.stringify([r.what, r.form, r.K])), CMP_KEYS) && J0.cmp.every((r) => typeof r.d === 'number' && Number.isFinite(r.d)),
    conv: J0.conv.length === DECL.forms.length * DECL.pairs.length && DECL.forms.every((f) => DECL.pairs.every(([nm]) => J0.conv.filter((r) => r.form === f && r.pair === nm).length === 1)) && J0.conv.every((r) => r.n === 1 && fin(r.d) && Math.abs(r.d) <= DECL.conv.gate),
    settle: J0.settleUnstable === 0,
  };
}
