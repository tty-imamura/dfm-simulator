// 第361便g(統括の検証項目 R546): **論文 5 の気体の圧力 —— パラ水素の押しの外れ(50・80・100 K): 2 通りの読みのうち採る数と、パラ–パラの組だけで数えた数との差 —— 純関数の lib**
//   与えられた値(文献の値・未照合)のパラ水素の 50 K・80 K は、2 通りの読み(−33.85/−33.39・−10.42/−9.88)が在った。原仮定者の回答(2026-11-29)で、−33.39・−9.88 を採る(100 K は −2.52)。
//   もう一方(−33.85・−10.42)は、採らない読み(第360便より前の表が使った数)。同じ出どころの、別の当ての列(−33.49・−9.96)は、並べる読み(並べるだけ)。行ごとの幅は、与えられていない。
//   数える量: 回転の準位を持つ道の「パラ–パラの組」(j 0 と j 0 の対 —— 曲線 1 本 = 向きで均した形)だけの押しの外れ。形は 2 つ:
//     並べる列(押し返し 9 乗 + 引き合い 6 乗)と、主の候補(押し返し 12 乗 + これまでの引き合い)を同じ道で当てた数。
//   当ての数は、tests/lib-w361b-r96h2.mjs の MAIN と SIDE.old12 をそのまま使う(通常の水素の 298.15 K と 98.15 K の 2 点に当てた数 —— パラ水素には当てていない。この lib は当て直さない)。
//   探索の lib(tests/lib-w358bk-rotlevel.mjs の curves・curvePhase・pairQ・tailD —— 1 字も変えない)の口を、tests/lib-w361b-r96h2.mjs の setups・levelPhase から呼ぶ。
//   診断だけ —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。ファイルを読まない。乱数を使わない。
//
// ■ 見る列と表の形(走行の前に固定 —— 数を見た後に替えない)
//   表: 温度(50・80・100 K)× 〔採る数/9 乗 + 6 乗の列のパラ–パラ/差(数えた数 − 採る数)/主の候補のパラ–パラ/差〕。
//   小さい表: 採らない読み・並べる読みに対する差(並べるだけ)。**線は引かない**(見る所 —— 当てに使っていない・幅が与えられていない)。
//   通常の水素の同じ温度の数(パラ–パラ・パラ–オルト・オルト–オルトを 1/16・6/16・9/16 で足した数)とは、別の列(混ぜない)。
//   落としている効き(曲線どうしの混ざり・離れた準位を経る 2 次の効き・同じ粒の入れ替え・j 2 の分子)は、ここでも落としている。
export const LIB_VERSION = 'w361g-parah2-lib-1';
import * as B from './lib-w361b-r96h2.mjs';
import * as K from './lib-w358bk-rotlevel.mjs';
const { J, F } = K;

/** 与えられた値(文献の値・未照合 —— 出典の名は照合の後に書く。種別だけ)。パラ水素の 3 温度 */
export const PARA = Object.freeze({
  src: '与えられた値(文献の値・未照合)—— パラ水素',
  width: '行ごとの幅は、与えられていない',
  take: Object.freeze({ 50: -33.39, 80: -9.88, 100: -2.52 }),          // 採る数(原仮定者の回答(2026-11-29))
  notTaken: Object.freeze({ 50: -33.85, 80: -10.42 }),                 // 採らない読み(第360便より前の表が使った数)
  beside: Object.freeze({ 50: -33.49, 80: -9.96 }),                    // 並べる読み(同じ出どころの、別の当ての列 —— 並べるだけ)
  ruling: '原仮定者の回答(2026-11-29): 2 通りの読みのうち −33.39・−9.88 を採る(100 K は −2.52)。もう一方は使わない',
});
/** 形 2 つ(当ての数は tests/lib-w361b-r96h2.mjs のまま) */
export const FORMS = Object.freeze({
  r6nu9: Object.freeze({ kind: B.MAIN.kind, nu: B.MAIN.nu, E: B.MAIN.E, c: B.MAIN.C, name: '並べる列(押し返し 9 乗 + 引き合い 6 乗)' }),
  old12: Object.freeze({ kind: B.SIDE.old12.kind, nu: B.SIDE.old12.nu, E: B.SIDE.old12.E, c: B.SIDE.old12.eps, name: '主の候補(押し返し 12 乗 + これまでの引き合い)を同じ道で当てた数' }),
});
const fz = (a) => Object.freeze(a.slice());
/** 宣言(走行の前に固定) */
export const DECL = Object.freeze({
  TK: fz([50, 80, 100]),                                   // 数える温度
  forms: fz(['r6nu9', 'old12']),                           // 数える形
  pair: 'pp',                                              // パラ–パラの組だけ(j 0 と j 0 —— 曲線 1 本)
  cols: fz(['K', 'take', 'r6nu9', 'd_r6nu9', 'old12', 'd_old12']),   // 見る列(差 = 数えた数 − 採る数)
  sideCols: fz(['K', 'notTaken', 'beside', 'd_r6nu9_notTaken', 'd_r6nu9_beside', 'd_old12_notTaken', 'd_old12_beside']),
  kmaxK: 113.15,                                           // 位相の表の k の上の端の温度(tests/lib-w361b-r96h2.mjs の KML と同じ)
  gateK: fz([50, 100]),                                    // 門: この温度の数が、通常の水素の表の探索の走行の記録の B-pp の行と同じ(相対 1e-9)
  gateRel: 1e-9,
  line: null,                                              // 線は引かない(見る所 —— 当てに使っていない・幅が与えられていない)
  zero: Object.freeze({ zW: 1e-12, zP: 1e-8 }),
  zPR: fz([0.9, 1.0, 1.2, 1.5, 2.0, 3.0]),                 // パラ–パラの曲線 = 向きの平均 ū を見る距離
  notCounted: fz(['曲線どうしの混ざり(線が回る効き)', '離れた準位を経る 2 次の効き', '同じ粒の入れ替え(核のスピンの数え分け)', 'j 2 の分子', '箱(粒を動かす走行)']),
});

/* ───────── 口 ───────── */
export const r9 = B.r9;
const V = () => F.UNITS.vol;
const toT = (Kk) => Kk / F.UNITS.tau;
export const formOf = (key) => { const f = FORMS[key]; return J.mkForm(f.kind, f.E, f.c, f.nu); };
const form0Of = (key) => { const f = FORMS[key]; return J.mkForm(f.kind, 1, 1, f.nu); };
/** パラ–パラの組だけの押しの外れ(cm³/mol)—— tests/lib-w361b-r96h2.mjs の setups(1 枚の基の表で 3 対)と levelPhase を、パラ–パラの対だけで呼ぶ */
export function ppB(key, Ks = DECL.TK) {
  const fm = formOf(key), SU = B.setups(form0Of(key), B.ang()).filter((p) => p.name === DECL.pair), Ts = Ks.map(toT), v = V();
  const rr = B.levelPhase(Ts, SU, fm.E, fm.c, J.kmaxH(DECL.kmaxK));
  return Ks.map((Kk, i) => { const tl = K.tailD(Ts[i], fm), q = rr.rows[i].pairs[DECL.pair]; return { K: Kk, B: (q.Bphase + tl) * v, cl: (q.Bcl + tl) * v, tail: tl * v, nb: rr.info[DECL.pair].curves[0].nb }; });
}
/** 表(数えた数 J0.pp から)—— 差 = 数えた数 − 採る数 */
export function tableRows(pp) {
  const at = (key, Kk) => pp[key].find((r) => r.K === Kk).B;
  return DECL.TK.map((Kk) => { const t = PARA.take[Kk], a = at('r6nu9', Kk), o = at('old12', Kk); return { K: Kk, take: t, r6nu9: a, d_r6nu9: r9(a - t), old12: o, d_old12: r9(o - t) }; });
}
/** 小さい表(採らない読み・並べる読みに対する差 —— 並べるだけ。100 K は読みが 1 つなので置かない) */
export function sideRows(pp) {
  const at = (key, Kk) => pp[key].find((r) => r.K === Kk).B;
  return DECL.TK.filter((Kk) => PARA.notTaken[Kk] !== undefined).map((Kk) => { const n = PARA.notTaken[Kk], b = PARA.beside[Kk], a = at('r6nu9', Kk), o = at('old12', Kk);
    return { K: Kk, notTaken: n, beside: b, d_r6nu9_notTaken: r9(a - n), d_r6nu9_beside: r9(a - b), d_old12_notTaken: r9(o - n), d_old12_beside: r9(o - b) }; });
}

/* ───────── 零試験(軽いもの —— tests/lib-w361b-r96h2.mjs の zRot・zN・z2 と同じ置き方を、パラ–パラの組だけで) ───────── */
export function pureScenes() {
  const z = {}, Z = DECL.zero, Q = K.Q;
  // zRot 回転の定数と準位の重み(50・80・100 K —— パラの中の重みの和が 1)
  { const I = 0.5 * Q.MASS.H * F.UNITS.d ** 2, br = Q.Q0 / (2 * I), lv = DECL.TK.map(B.levelSummary), dev = Math.max(...lv.map((q) => Math.abs(q.sumP - 1)));
    z.zRot = { what: '回転の定数 B_r = q0/(2I)・I = m_H d²/2 が tests/lib-w361b-r96h2.mjs の宣言の数と同じ(bit)・パラの中の準位の重みの和が 1(50・80・100 K —— ≤ ' + Z.zW + ')', BROT: br, levels: lv, sumDev: dev,
      ok: br === B.DECL.BROT && K.BROT === B.DECL.BROT && dev <= Z.zW }; }
  // zN パラ–パラの組は曲線 1 本(重なり 1)・通常の水素の中の重み 1/16 = x_p²
  { const per = DECL.forms.map((key) => { const fm = formOf(key), SU = B.setups(form0Of(key), B.ang(), { h: 0.01, Rmin: 0.6 }).filter((p) => p.name === DECL.pair), C = K.curves(SU[0].PS, fm.E, fm.c); return { key, N: C.N, nList: C.list.length, mult: C.list.map((cv) => cv.mult), w: SU[0].w }; });
    z.zN = { what: 'パラ–パラの組は曲線 1 本(重なり 1)・通常の水素の中の重みは 1/16 = x_p²(形 2 つ)', per, ok: per.every((q) => q.N === 1 && q.nList === 1 && q.mult[0] === 1 && Math.abs(q.w - K.XP * K.XP) <= Z.zW) }; }
  // zP パラ–パラの曲線 = 向きで均した ū(格子 40x40 の直の平均 —— 形 2 つ・R 6 点)
  { const gr = K.angGrid(40, 40), rows = []; let mx = 0;
    for (const key of DECL.forms) { const fm = formOf(key);
      for (const R_ of DECL.zPR) { const ref = K.uAvg(fm, gr, R_), PS = K.pairSetup(0, 0, form0Of(key), B.ang(), { h: R_, Rm: R_, Rmin: 0 }), C = K.curves(PS, fm.E, fm.c), d = Math.abs(C.list[0].V[1] - ref) / Math.max(1, Math.abs(ref)); mx = Math.max(mx, d); rows.push({ key, R: R_, V: C.list[0].V[1], uAvg40: ref, d }); } }
    z.zP = { what: 'パラ–パラの曲線 = 向きで均した ū(格子 40x40 の直の平均・形 2 つ・R 0.9〜3 —— 相対 ≤ ' + Z.zP + ')', max: mx, rows, ok: mx <= Z.zP }; }
  return z;
}
export function pureGates(z) { return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, !!v.ok])); }
export const N_PURE = 3;

/* ───────── 本体(器の本体 —— 同期) ───────── */
export function tables() {
  const t0 = Date.now(), J0 = { pp: {} }, tm = {};
  for (const key of DECL.forms) { J0.pp[key] = ppB(key); tm[key] = { wallSec: (Date.now() - t0) / 1000 }; }
  J0.timing = tm;
  return J0;
}
/** 記録との照らし合わせ(rec = 通常の水素の表の探索の走行の記録の行の配列 —— 器が読んで渡す。この lib はファイルを読まない) */
export function recCheck(J0, recRows) {
  const out = [];
  for (const key of DECL.forms) for (const Kk of DECL.TK) {
    const r = recRows.find((q) => q.set === 'B-level-pair' && q.qty === 'B-pp' && q.form === key && q.K === Kk), b = J0.pp[key].find((q) => q.K === Kk).B;
    out.push({ form: key, K: Kk, B: b, rec: r ? r.value : null, rel: r ? Math.abs(b - r.value) / Math.max(1, Math.abs(r.value)) : null, gate: DECL.gateK.includes(Kk) });
  }
  return out;
}
/** 当ての数が、記録の FIT の行と同じか */
export function fitCheck(recRows) {
  const g = (form, qty) => { const r = recRows.find((q) => q.set === 'FIT' && q.form === form && q.qty === qty); return r ? r.value : null; };
  return { r6nu9: { E: g('r6nu9', 'E'), C: g('r6nu9', 'C') }, old12: { E: g('old12', 'E'), C: g('old12', 'C') },
    same: g('r6nu9', 'E') === FORMS.r6nu9.E && g('r6nu9', 'C') === FORMS.r6nu9.c && g('old12', 'E') === FORMS.old12.E && g('old12', 'C') === FORMS.old12.c };
}
/** 門の行(rec の gate が真の行)の鍵の組 [form, K] の、決まった全部(第367便b —— 宣言 DECL.forms・DECL.gateK から作る。門 rec が、門の行の鍵の組とちょうど 1 対 1 で照らす) */
export const REC_GATE_KEYS = fz(DECL.forms.flatMap((key) => DECL.gateK.map((Kk) => JSON.stringify([key, Kk]))));
/** 行の鍵の並び ks が、決まった全部 want と、ちょうど 1 対 1(件数が同じ・重なりなし・全部が在る) */
export const keysOnce = (ks, want) => ks.length === want.length && new Set(ks).size === ks.length && want.every((k) => ks.includes(k));
export function finish(J0, recRows, unstable = 0) {
  J0.pure = { scenes: pureScenes() };
  J0.pure.gates = pureGates(J0.pure.scenes);
  J0.settleUnstable = unstable;
  J0.table = tableRows(J0.pp);
  J0.side = sideRows(J0.pp);
  J0.rec = recCheck(J0, recRows);
  J0.fit = fitCheck(recRows);
  J0.gates = gatesOf(J0); J0.ok = Object.values(J0.gates).every(Boolean);
  return J0;
}
export function gatesOf(J0) {
  const fin = (x) => Number.isFinite(x);
  return {
    pure: Object.values(J0.pure.gates).every(Boolean) && Object.keys(J0.pure.gates).length === N_PURE,
    rec: J0.rec.filter((q) => q.gate).length === DECL.gateK.length * DECL.forms.length && J0.rec.filter((q) => q.gate).every((q) => q.rel !== null && q.rel <= DECL.gateRel) && keysOnce(J0.rec.filter((q) => q.gate).map((q) => JSON.stringify([q.form, q.K])), REC_GATE_KEYS) && J0.rec.filter((q) => q.gate).every((q) => typeof q.rel === 'number' && Number.isFinite(q.rel)),
    fit: J0.fit.same === true,
    table: J0.table.length === DECL.TK.length && J0.table.every((r) => fin(r.r6nu9) && fin(r.old12)),
    bound: DECL.forms.every((key) => J0.pp[key].every((r) => Array.isArray(r.nb) && r.nb.length >= 2)),
    settle: J0.settleUnstable === 0,
  };
}
