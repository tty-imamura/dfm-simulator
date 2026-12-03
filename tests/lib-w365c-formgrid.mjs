// 第365便c(統括の検証項目 R558): **論文 5 の気体の圧力 —— 2 つの形の「間の条件」の記録: 混ぜた形(押し返しの冪 ν・6 乗の引き合いの割合 a)の格子 20 点・後から足した点・気体ごとの点の残りの行・割合 0 の線 —— 純関数の lib**
//   原仮定者の文(2026-11-30)「「9乗+6乗」と「12乗」の、間の条件があるか調べる」。原仮定者の回答(2026-11-30)「主の候補は替えない。改めて検討する」。
//   形は替えない: 主の候補(押し返し 12 乗 + これまでの引き合い)= 格子の点 (12, 0)・並べる列 1(押し返し 9 乗 + 引き合い 6 乗)= 格子の点 (9, 1)。どの形も「候補」—— どちらが良い、とは書かない。
//   探索の lib(tests/lib-w358bt-between.mjs・tests/lib-w358bu-frac.mjs・tests/lib-w358bv-rest.mjs —— 1 字も変えない)と、tests/lib-w361a-r96he.mjs の口を import して呼ぶ。
//   足した口(heKeyAt・hKeyAt・insideOf・countIn・zero の口)は、探索の器の中に在った組み合わせを、この lib に置き直したもの(同じ入力で、探索の数と同じに成ることを、零試験と、探索の走行の記録との照らし合わせで見る)。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない(読むのは器)。乱数を使わない。
//
// ■ 混ぜた形(探索の lib tests/lib-w358bt-between.mjs の式のまま): u(r) = (1 − a) U_old(r; E, S, ν) + a U_6(r; E, n₆ S, ν)
//     U_old = E r^{−ν} − E r_c^{−ν} − S(1/r − 1/r_c)(r < r_c = 4・外は 0)・U_6 = E r^{−ν} − n₆ S r^{−6}(切らない)・n₆ = r₀⁶ (1/r₀ − 1/r_c)(r₀ 1.3 —— 当てない)。
//     気体ごとに 2 つの数 E・S を、それぞれの点で、同じ 2 つの的に当てる(当ての数は探索のまま —— この lib は当て直さない)。
// ■ 格子(走行の前に決めた): 冪 9・10・11・12 × 割合 0・0.25・0.5・0.75・1 の 20 点。鍵の行 = ヘリウム 4 行(押しの外れ 5・10 K・粘性 300 K・粘性の温度への依り方)と
//     水素 3 行(通常の水素の押しの外れ 50・500 K・パラ水素 50 K)。行ごとの線 = 2 つの形の差の大きさの小さい方の 1.1 倍(探索の lib の LIMIT のまま)。
//     「内」= |差| ÷ 線 ≤ 1。「両立する点」= 鍵の 7 行が全部「内」の格子の点(走行の前に決めた決め)。
// ■ 後から足した点(冪を端数にした点・気体ごとの点・割合 0 の線の上の点)は、形を替えない・選びに使わない —— 記録として並べるだけ。
export const LIB_VERSION = 'w365c-formgrid-lib-1';
import * as B from './lib-w358bt-between.mjs';
import * as U from './lib-w358bu-frac.mjs';
import * as R from './lib-w358bv-rest.mjs';
import * as H361 from './lib-w361a-r96he.mjs';
export { B, U, R, H361 };

const fz = (a) => Object.freeze(a.slice());
/** 列の名(公開の字)—— 主の候補と並べる列 1。鏡の形(並べる列 2)は、この表に入れない */
export const COLS = Object.freeze({
  main: '主の候補(押し返し 12 乗 + これまでの引き合い)',
  col1: '並べる列 1(押し返し 9 乗 + 引き合い 6 乗)',
  given: '与えられた値(文献の値・未照合)',
});
/** 行の札(記録の行の全部に、どれか 1 つ) */
export const LABELS = Object.freeze({ grid: '走行の前に決めた格子', added: '後から足した点' });
export const OTHER_MOUTH = '別の口で数えた数';
/** 形の点(格子の上の位置 —— 形は替えない) */
export const FORM_AT = Object.freeze({ main: Object.freeze({ nu: 12, a: 0 }), col1: Object.freeze({ nu: 9, a: 1 }) });
/** 宣言(走行の前に固定 —— 見た後に替えない) */
export const DECL = Object.freeze({
  nuGrid: fz(B.NU_GRID), aGrid: fz(B.A_GRID), heKeys: fz(B.HE_KEYS), hKeys: fz(B.H_KEYS), limit: Object.freeze({ ...B.LIMIT }), n6: B.N6, r0: B.R0, rc: B.RC,
  recount: Object.freeze({ nu: 10, a: 0.75, KB: fz([5, 10]) }),   // 器が数え直す格子の点(ヘリウムの鍵の 4 行 —— 当ての数は記録の行から)
  recTol: 1e-9,                                                    // 数え直した差 − 記録の差(押しの外れ cm³/mol・粘性 %・依り方)の門
  zero: Object.freeze({ z1: 1e-12, z3: 1e-6, z4: 1e-14 }),
  zeroList: fz(['z1', 'z3', 'z4']),
  zRs: fz([0.9, 1.1, 1.3, 2.0, 3.5, 4.5]),
  outside: Object.freeze({ name: 'grid-z2-corner', nu: 12, a: 0, gate: 1e-6, note: '格子の、角の点 (12, 0) の数え直しの零試験(押しの外れ 5・10 K を、記録の当ての数から数え直して記録の数と同じか)は、探索で門の外だった —— 門は動かしていない。器の門には、しない' }),
  settle: '尺度の走り直し(settleRun)は格子の点 (10, 0.75) の押しの外れ 5・10 K —— 粘性 300 K と依り方は 1 回だけ(粘性の表が重い)',
  reduced: '器が数え直すのは、格子の点 (10, 0.75) のヘリウムの鍵の 4 行と、零試験 3 つだけ。ほかの点・水素の鍵の行・当て・後から足した点・気体ごとの点の残りの行・割合 0 の線は、探索の走行の記録(1 走行が分の桁)',
  notCounted: fz(['箱(粒を動かす走行)', '格子の点の間の内挿', '気体ごとに形を置く読み(いまは採っていない)']),
});

/* ───────── 口 ───────── */
/** 点 P = { nu, a, E, S } の形 */
export const formAt = (P) => B.mixForm(P);
/** ヘリウムの鍵の 4 行の差(押しの外れ 5・10 K は cm³/mol・粘性 300 K は %・依り方は与えられた値 0.675 との差)。etaToo = false なら押しの外れだけ */
export function heKeyAt(P, o = {}) {
  const fm = formAt(P), hr = B.heRows(fm, DECL.recount.KB), B5 = hr.rows.find((r) => r.K === 5).B, B10 = hr.rows.find((r) => r.K === 10).B;
  if (o.etaToo === false) return { B5, B10, He5: B5 - B.GIVEN_KEY.He5, He10: B10 - B.GIVEN_KEY.He10 };
  const e = H361.etaRows(fm), eta300 = e.rows.find((r) => r.K === 300).eta;
  return Object.assign({ B5, B10, eta300, slopeRaw: e.slope }, B.heKey(B5, B10, eta300, e.slope));
}
/** 粘性の 2 行だけ(器の 1 回だけの部分) */
export function heEtaAt(P) { const e = H361.etaRows(formAt(P)), eta300 = e.rows.find((r) => r.K === 300).eta; return { eta300, slopeRaw: e.slope, eta300d: 100 * (eta300 / B.GIVEN_KEY.eta300 - 1), sloped: e.slope - B.GIVEN_KEY.slope }; }
/** 水素の鍵の 3 行の差(通常の水素 50 K = 離れた回転の準位を経る効きを入れた道・500 K = 向きを止めた位相のずれの和を向きで均す道・パラ水素 50 K = パラ–パラの組)。
 *  探索の器の組み合わせのまま(記録の行の口の名)。水素の鍵の行の口は、器と検査では回していない(1 点の所要 171 秒)—— 記録の数は、探索の走行のもの */
export function hKeyAt(P) {
  const fm = formAt(P), r = U.routeDX([50], R.X.curvesX(U.mkSX(1, P), fm.E, fm.c), fm), a = U.routeA([500].map(B.toT), fm, B.J.kmaxH(500));
  return B.hKey(r.rows[0].B, a[0].tot, r.rows[0].pairs.pp.B);
}
/** 行の「内か外か」: |差| ÷ 線 ≤ 1(線が無い・差が数でない行は null) */
export function insideOf(d, line) { if (!(Number.isFinite(d) && Number.isFinite(line) && line > 0)) return null; return Math.abs(d) / line <= 1; }
/** 鍵の行の差の組 → 内の数・数えた行の数・比(探索の lib の degree と同じ決め) */
export function countIn(d, keys) { const g = B.degree(d, keys); return { nIn: g.nIn, nRows: Object.keys(g.per).length, per: g.per, max: g.max }; }
/** 両立する点か(鍵の 7 行が全部数えてあって、全部「内」) */
export function compatibleOf(d) { const c = countIn(d, B.KEY_ROWS); return c.nRows === B.KEY_ROWS.length ? c.nIn === B.KEY_ROWS.length : null; }

/* ───────── 零試験(探索で通った 3 つを、同じ門で —— 格子の、角の点 (12, 0) の数え直しは門の外だった: 記録の行 —— 門にしない) ───────── */
/** z1 割合 0・冪 12 で主の候補の形(前の lib の formOld)・割合 1・冪 9 で並べる列 1 の形(formRN —— C = n₆ S)の u・u′・u″ に重なる(代表の 6 点) */
export function z1() {
  const cases = [{ name: 'a0-nu12', ref: B.J.mkForm('old', H361.OLD.E, H361.OLD.eps, 12), mine: (r) => B.mixU(r, 12, 0, H361.OLD.E, H361.OLD.eps) },
    { name: 'a1-nu9', ref: B.J.mkForm('r6', H361.MAIN.E, H361.MAIN.C, 9), mine: ((fm) => (r) => fm.uD(r))(B.mixGeneral(9, 1, H361.MAIN.E, H361.MAIN.C / B.N6)) }];
  let mx = 0; const rows = [];
  for (const c of cases) for (const r of DECL.zRs) { const a = c.mine(r), b = c.ref.uD(r), d = Math.max(...[0, 1, 2].map((i) => Math.abs(a[i] - b[i]) / Math.max(1, Math.abs(b[0])))); mx = Math.max(mx, d); rows.push({ case: c.name, r, d }); }
  return { what: '割合 0・冪 12 → 主の候補の形・割合 1・冪 9 → 並べる列 1 の形(u・u′・u″・代表の 6 点 —— |差| ≤ ' + DECL.zero.z1 + '·max(1, |u|))', rows, max: mx, ok: mx <= DECL.zero.z1 };
}
/** z3 冪を端数にした口: 並べる列 1 の当ての数で、冪 9.0000001 の u が冪 9 の u に重なる(代表の 6 点・相対) */
export function z3() {
  const E = H361.MAIN.E, Sx = H361.MAIN.C / B.N6, f9 = B.mixGeneral(9, 1, E, Sx), fx = B.mixGeneral(9.0000001, 1, E, Sx); let mx = 0; const rows = [];
  for (const r of DECL.zRs) { const a = fx.uD(r)[0], b = f9.uD(r)[0], d = Math.abs(a - b) / Math.abs(b); mx = Math.max(mx, d); rows.push({ r, d }); }
  return { what: '冪 9.0000001 の u が冪 9 の u に重なる(割合 1・代表の 6 点 —— 相対 ≤ ' + DECL.zero.z3 + ')', rows, max: mx, ok: mx <= DECL.zero.z3 };
}
/** z4 n₆ の式: r₀ = 1.3 で 2 つの引き合いの大きさが同じ */
export function z4() {
  const lhs = 1 / B.R0 - 1 / B.RC, rhs = B.N6 * Math.pow(B.R0, -6), rel = Math.abs(lhs - rhs) / lhs;
  return { what: 'r₀ = 1.3 で S(1/r₀ − 1/r_c) = n₆ S r₀^{−6}(相対 ≤ ' + DECL.zero.z4 + ')', n6: B.N6, max: rel, ok: rel <= DECL.zero.z4 };
}
export function pureScenes() { return { z1: z1(), z3: z3(), z4: z4() }; }

/* ───────── 本体(器の本体) ───────── */
/** 当ての数を記録の行から引く(器が渡す) */
export const recFit = (rows, nu, a) => { const g = (q) => { const h = rows.filter((r) => r.set === 'grid-fit' && r.gas === 'He' && r.nu === nu && r.a === a && r.qty === q); return h.length === 1 ? h[0].value : null; }; return { nu, a, E: g('E'), S: g('S') }; };
/** 格子の点 (10, 0.75) の押しの外れ 5・10 K(settleRun が Math の関数をずらして走らせ直す部分 —— 1 回 16 s の桁)。P は器が記録から渡す */
export function body(P) {
  const t0 = Date.now(), k = heKeyAt(P, { etaToo: false });
  return { recount: { nu: P.nu, a: P.a, He5: k.He5, He10: k.He10, B5: k.B5, B10: k.B10 }, timing: { heRows: { wallSec: (Date.now() - t0) / 1000 } } };
}
/** 粘性の 2 行(1 回だけ —— 粘性の表が重いので、尺度の走り直しはしない。値は 0 に潰す葉の無い大きさ〔粘性 20 の桁・依り方 0.68 の桁〕) */
export function bodyEta(P) { const t0 = Date.now(), e = heEtaAt(P); return { eta: { eta300: e.eta300, slopeRaw: e.slopeRaw, eta300d: e.eta300d, sloped: e.sloped }, timingE: { eta: { wallSec: (Date.now() - t0) / 1000 } } }; }

/* ───────── 記録との照らし合わせ・格子の数え直し(記録の行から)・まとめ・門 ───────── */
const recKey = (rows, nu, a, q) => { const h = rows.filter((r) => r.set === 'grid-key' && r.nu === nu && r.a === a && r.qty === q); return h.length === 1 ? h[0].value : null; };
/** 数え直した数と、探索の走行の記録の数の照らし(鍵の 4 行) */
export function recCompare(J0, rows) {
  const { nu, a } = DECL.recount, mine = { He5: J0.recount.He5, He10: J0.recount.He10, eta300: J0.eta.eta300d, slope: J0.eta.sloped };
  return B.HE_KEYS.map((q) => { const rv = recKey(rows, nu, a, q); return { qty: q, nu, a, mine: mine[q], rec: rv, d: rv === null ? null : mine[q] - rv }; });
}
/** 格子 20 点を、記録の行から数え直す(点ごと: 内の数・数えた行の数・両立)—— 記録の点ごとの数と照らす */
export function gridFromRec(rows) {
  const out = [];
  for (const nu of DECL.nuGrid) for (const a of DECL.aGrid) {
    const d = {}; for (const q of B.KEY_ROWS) { const v = recKey(rows, nu, a, q); if (v !== null) d[q] = v; }
    const c = countIn(d, B.KEY_ROWS), cnt = (q) => { const h = rows.filter((r) => r.set === 'grid-count' && r.nu === nu && r.a === a && r.qty === q); return h.length === 1 ? h[0].value : undefined; };
    out.push({ nu, a, nIn: c.nIn, nRows: c.nRows, compatible: c.nRows === B.KEY_ROWS.length ? c.nIn === B.KEY_ROWS.length : null, recNIn: cnt('nIn'), recNRows: cnt('nRows'), recCompatible: cnt('compatible') });
  }
  return out;
}
/** 門の外だった零試験(記録の行から —— 門にしない) */
export function outsideRec(rows) { return rows.filter((r) => r.set === 'zero' && r.test === 'bt-z2' && r.nu === 12 && r.a === 0 && (r.qty === 'dB5' || r.qty === 'dB10')).map((r) => ({ qty: r.qty, value: r.value, gate: DECL.outside.gate, inside: Math.abs(r.value) <= DECL.outside.gate })); }
/** settle の後に足す欄(零試験・記録との照らし・門)—— unstable は settleRun の尺度で構造が変わる葉の数。J0.recRows は器が置く */
export function finish(J0, unstable = 0) {
  J0.pure = { scenes: pureScenes() };
  J0.pure.gates = Object.fromEntries(Object.entries(J0.pure.scenes).map(([k, v]) => [k, !!v.ok]));
  J0.settleUnstable = unstable;
  J0.cmp = recCompare(J0, J0.recRows);
  J0.grid = gridFromRec(J0.recRows);
  J0.outside = outsideRec(J0.recRows);
  delete J0.recRows;
  J0.summary = { recount: { nu: DECL.recount.nu, a: DECL.recount.a, ...Object.fromEntries(J0.cmp.map((r) => [r.qty, r.mine])) }, maxRecDiff: Math.max(...J0.cmp.map((r) => (r.d === null ? Infinity : Math.abs(r.d)))),
    nCompatible: J0.grid.filter((p) => p.compatible === true).length, nFull: J0.grid.filter((p) => p.nRows === B.KEY_ROWS.length).length, outsideInside: J0.outside.map((q) => q.inside) };
  J0.gates = gatesOf(J0); J0.ok = Object.values(J0.gates).every(Boolean);
  return J0;
}
export function gatesOf(J0) {
  const fin = (x) => Number.isFinite(x);
  return {
    pure: Object.keys(J0.pure.gates).length === DECL.zeroList.length && DECL.zeroList.every((k) => Object.keys(J0.pure.gates).filter((g) => g === k).length === 1 && J0.pure.gates[k] === true),
    recount: J0.recount.nu === DECL.recount.nu && J0.recount.a === DECL.recount.a && fin(J0.recount.He5) && fin(J0.recount.He10) && fin(J0.eta.eta300d) && fin(J0.eta.sloped),
    rec: J0.cmp.length === B.HE_KEYS.length && B.HE_KEYS.every((q) => J0.cmp.filter((r) => r.qty === q).length === 1) && J0.cmp.every((r) => r.d !== null && Math.abs(r.d) <= DECL.recTol),
    grid: J0.grid.length === DECL.nuGrid.length * DECL.aGrid.length && DECL.nuGrid.every((nu) => DECL.aGrid.every((a) => J0.grid.filter((p) => p.nu === nu && p.a === a).length === 1))
      && J0.grid.every((p) => p.nIn === p.recNIn && p.nRows === p.recNRows && p.compatible === p.recCompatible),
    settle: J0.settleUnstable === 0,
  };
}
