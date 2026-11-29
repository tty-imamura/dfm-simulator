// 第360便d(原仮定者の指示(2026-11-25)「この結果を尊重する」・原仮定者の回答(2026-11-25)「推奨。ただし、必ず0.98 倍である必要は無い」・統括の検証項目 R538):
//   **背景の大きさの範囲の「6 組の共通部分」を、固体の天体の k₂/Q の、天体ごと・周期ごとの入力の列で数える純関数** —— 診断だけ
//   (器 tests/exp-w360d-kqbody.mjs —— 正本 tests/out/kqbody-360d.json)。アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。ファイルを読まない。
//   主の作り・物差しの半径 = 観測の半径・ある程度ロックをロックの側に(〔第355便e〕の口のまま —— unitRows の a を借りる)。天体 p・自転の置き方 m の X(u 1)= a_m(p) × k(p)。
//   入力の列 = 天体ごとの k₂/Q の割り当て(数・自由な記号)。列の組 S の共通部分が開く ⇔ すべての (列 i・置き方 m・ロックしない側 p)・(列 j・置き方 m'・ロックの側 q) で
//   a_m(p) k_i(p) < a_m'(q) k_j(q)。両方が数なら定数の条件・片方が記号なら記号の下限か上限・両方が記号なら記号の比の条件(同じ記号なら a の比の条件)—— 閉じた形(最大と最小)。
//   潮汐のトルクは「比べる列(DFM の式ではない)」。k₂/Q は与えられた値(文献の値・未照合 —— 種別と潮だけを札に持つ)か仮の値・未照合。乱数は使わない。
//   入力の列は 3 つ(走行の前に固定): ア = 相手も周期の種類もそろう値だけ/ア′ = 周期の種類がそろう値(相手は問わない —— 周期の比が 0.9〜1.1 の内)/イ = その天体の値として(印つき —— 2 つの値の天体は別の列)。
// ■ 言わないこと: 共通部分が開く・開かないことを、当否の語で書かない(「この入力の列では、共通部分は …」)。範囲を 1 つの値に置かない。共通部分が開くことを理由に係数を選ばない。
//   どの列が良い、とは書かない。水星の模型の上限は入力にしない(並べる線)。月・イオの値を水星・金星に流用しない。イオの 2 つの値は平均しない。
import * as Q from './lib-w355e-kqopen.mjs';
import * as B from './lib-w355b-bgrange.mjs';
import * as Z from './lib-w353zk-lockdef.mjs';
import * as TL from './lib-w337c-tidelock.mjs';

export const LIB_VERSION = 'w360d-kqbody-lib-1';
export const rel = B.rel;
const fin = (x) => typeof x === 'number' && Number.isFinite(x);
const DAY = 86400, HOUR = 3600;
const val = (id, k) => (TL.BODY_SRC[id] && TL.BODY_SRC[id][k] ? TL.BODY_SRC[id][k][0] : null);

/** 与えられた値の札(出典の名は持たない —— 照合の後に書く) */
export const GIVEN_MARK = '与えられた値(文献の値・未照合)';
/** 種別の名: 'meas' = 測った値から・'model' = 模型の上限(入力にせず、並べる線)・値の無い天体は 'none' */
export const KIND_LABEL = Object.freeze({ meas: '測った値から', model: '模型の上限', none: '値は無い' });
/**
 * 与えられた値(文献の値・未照合)。種別と、その値の潮(相手・周期の種類)だけを持つ。
 * period: 周期の数(秒)か、lib の数から出す式の名(periodFrom)か null(表に明記なし)。
 */
export const GIVEN = Object.freeze({
  Earth: Object.freeze({ k: 0.000937, kind: 'meas', partner: 'Moon', tide: 'semi', periodFrom: 'M2', note: '固体の地球・月の半日周潮 M₂ —— k₂ 0.3017 ± 0.0008・Q 322(288〜363)の比',
    unc: Object.freeze({ k2: [0.3017, 0.0008], Q: [322, 288, 363] }) }),
  Moon: Object.freeze({ k: 6.4e-4, kind: 'meas', partner: 'Earth', tide: 'orbit', periodS: 27.2 * DAY, note: '27.2 日の潮 —— 採用の値 (6.4 ± 0.6)e-4(推定の解は 6.4 ± 1.5)',
    unc: Object.freeze({ pm: 0.6e-4, pmAlt: 1.5e-4 }) }),
  Io1: Object.freeze({ body: 'Io', k: 0.0109, kind: 'meas', partner: 'Jupiter', tide: null, periodS: null, note: '木星の潮汐 —— 0.0109 ± 0.0054(周期は表に明記なし)',
    unc: Object.freeze({ pm: 0.0054 }) }),
  Io2: Object.freeze({ body: 'Io', k: 0.015, kind: 'meas', partner: 'Jupiter', tide: null, periodS: null, note: '木星の潮汐 —— 0.015 ± 0.003(位置の観測からの解・周期は表に明記なし)',
    unc: Object.freeze({ pm: 0.003 }) }),
  Mars: Object.freeze({ k: 0.00168, kind: 'meas', partner: 'Phobos', tide: 'semi', periodFrom: 'Phobos', note: 'フォボスの潮 —— k₂ 0.148 ± 0.017・Q 88 ± 16 の比',
    unc: Object.freeze({ k2: [0.148, 0.017], Q: [88, 16] }) }),
  Mercury: Object.freeze({ k: 0.003, kind: 'model', bound: 'upper', partner: 'Sun', tide: null, periodS: null, note: '太陽の潮 —— 模型の推定で < 0.003(直の測定は無い —— 入力にせず、並べる線)' }),
});
export const NO_VALUE = Object.freeze(['Venus', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']);

export const DECL = Object.freeze({
  build: Q.DECL.build, ref: Q.DECL.ref, partAsLock: Q.DECL.partAsLock, modes: Q.DECL.modes, k0: Q.DECL.k0,
  bodies: Z.DECL.bodies,
  /** ア: そろう = 相手が同じ かつ 潮の周期の種類が同じ(どちらかが違う・明記が無い → 印「周期が違う」)。走行の前に固定 */
  matchRule: '相手が同じ・周期の種類(半日周・公転の周期)が同じ —— 両方が満たされたときだけ「そろう」。周期の明記が無いものは「そろう」に入れない',
  /** ア′: 周期の種類がそろう = 周期の種類が同じ かつ 周期の比(与えられた値の潮 ÷ X の要る潮)が閾の内(相手は問わない)。走行の前に固定 */
  matchRuleAp: '周期の種類(半日周・公転の周期)が同じ・周期の比(与えられた値の潮 ÷ X の要る潮)が 0.9〜1.1 の内 —— 相手は問わない。周期の明記が無いものは入れない',
  apRatio: Object.freeze([0.9, 1.1]),
  /** 入力の列(走行の前に固定): ア・ア′・イ(2 つの値の天体は別の列)・いまの置き方 2 つ */
  cols: Object.freeze(['A', 'Ap', 'I1', 'I2', 'now_c', 'now_s']),
  colLabel: Object.freeze({ A: '(ア)相手も周期の種類もそろう値だけ', Ap: '(ア′)周期の種類がそろう値(相手は問わない・周期の比 0.9〜1.1)', I1: '(イ)その天体の値として —— イオ 0.0109', I2: '(イ)その天体の値として —— イオ 0.015',
    now_c: 'いまの置き方: 共通 0.01(仮・未照合)', now_s: 'いまの置き方: 種類ごと 固体 0.003・気体 1e-5(仮・未照合)' }),
  judge: '零試験は相対 1e-9 の床(〔第355便e〕の正本と同じ入力)・表の数は有効数字 3 桁',
});
const lockSide = (st, pl = DECL.partAsLock) => st === 'lock' || (pl && st === 'part');

/* ───────── 表 1: 周期の照らし ───────── */
/** 天体の自転・公転の率(lib の数)と、半日周潮・公転の周期 */
function periodsOf(id) {
  const b = Z.bodyOf(id), spin = b.spin, n = b.nOrb;
  const semi = Math.PI / Math.abs(spin - n);    // 相手(太陽)に対する半日周潮(観測の自転)
  return { spinS: 2 * Math.PI / spin, porbS: 2 * Math.PI / n, semiS: semi };
}
export function periodTable() {
  return DECL.bodies.map((id) => {
    const b = Z.bodyOf(id), st = Z.lockStates[id], P = periodsOf(id), sat = id in Z.DECL.host;
    const need = sat ? { partner: b.pert, tide: 'orbit', periodS: P.porbS, text: '母天体の潮 —— ロックの側・公転の周期の類(lib の公転の周期)' }
      : { partner: 'Sun', tide: 'semi', periodS: P.semiS, text: '太陽の潮 —— 観測の自転での半日周潮(lib の自転と公転の率から)' };
    const gs = Object.entries(GIVEN).filter(([k, g]) => (g.body || k) === id).map(([k, g]) => {
      let periodS = g.periodS === undefined ? null : g.periodS;
      if (g.periodFrom === 'M2') periodS = Math.PI / (Math.abs(b.spin) - 2 * Math.PI / val('Moon', 'porb'));
      if (g.periodFrom === 'Phobos') periodS = Math.PI / Math.abs(2 * Math.PI / val('Phobos', 'porb') - b.spin);
      const samePartner = g.partner === need.partner, sameTide = g.tide !== null && g.tide === need.tide && periodS !== null;
      const match = g.kind === 'meas' && samePartner && sameTide;
      const periodRatio = periodS !== null ? periodS / need.periodS : null;
      const matchAp = g.kind === 'meas' && sameTide && periodRatio >= DECL.apRatio[0] && periodRatio <= DECL.apRatio[1];
      return { key: k, k: g.k, kind: g.kind, kindLabel: KIND_LABEL[g.kind], partner: g.partner, tide: g.tide, periodS, periodRatio, samePartner, sameTide, match, matchAp,
        mark: g.kind === 'model' ? '模型の上限(入力にしない —— 並べる線)' : match ? 'そろう' : '周期が違う(' + [samePartner ? null : '相手が違う', periodS === null ? '周期の明記なし' : sameTide ? null : '周期の種類が違う'].filter(Boolean).join('・') + ')',
        markAp: g.kind === 'model' ? '模型の上限(入力にしない —— 並べる線)' : matchAp ? '周期の種類がそろう' : periodS === null ? '周期の明記なし' : !sameTide ? '周期の種類が違う' : '周期の比が閾の外',
        given: GIVEN_MARK, note: g.note };
    });
    return { id, state: st, lockSide: lockSide(st), kindSG: b.kind, need, given: gs, none: gs.length === 0 };
  });
}

/* ───────── 入力の列(天体 → 数か記号)───────── */
/** 列の割り当て: 値の在る天体は数・値の無い天体は記号 'k_<天体>'(自由な数) */
export function colAssign(col, PT = periodTable()) {
  const A = {};
  for (const r of PT) {
    if (col === 'now_c') { A[r.id] = DECL.k0.c; continue; }
    if (col === 'now_s') { A[r.id] = r.kindSG === 'gas' ? DECL.k0.g : DECL.k0.s; continue; }
    const meas = r.given.filter((g) => g.kind === 'meas');
    let g = null;
    if (col === 'A') g = meas.find((q) => q.match) || null;
    else if (col === 'Ap') g = meas.find((q) => q.matchAp) || null;
    else if (col === 'I1' || col === 'I2') g = r.id === 'Io' ? meas.find((q) => q.key === (col === 'I1' ? 'Io1' : 'Io2')) : (meas[0] || null);
    else throw new RangeError('colAssign: 列は ' + DECL.cols.join('・'));
    A[r.id] = g ? g.k : 'k_' + r.id;
  }
  return A;
}
/** 天体ごとの a(k₂/Q 1 あたりの X(u 1)—— 〔第355便e〕の unitRows) */
export const unitRows = (o = {}) => Q.unitRows(o);

/** 列の組(assign の配列)の共通部分の閉じた形 —— 返す { known, cons, syms } */
export function solve(assigns, U, pl = DECL.partAsLock) {
  const P = [], L = [];
  assigns.forEach((A, ci) => { for (const m of DECL.modes) if (U[m]) for (const r of U[m]) {
    const e = { col: ci, mode: m, id: r.id, a: r.a, k: A[r.id] };
    (lockSide(r.state, pl) ? L : P).push(e);
  } });
  const isN = (e) => fin(e.k);
  // 値だけで決まる端
  const PN = P.filter(isN), LN = L.filter(isN);
  const lo = PN.reduce((a, e) => (a === null || e.a * e.k > a.X ? { X: e.a * e.k, at: e } : a), null);
  const hi = LN.reduce((a, e) => (a === null || e.a * e.k < a.X ? { X: e.a * e.k, at: e } : a), null);
  const known = { lo: lo ? lo.X : 0, loAt: lo ? lo.at : null, hi: hi ? hi.X : Infinity, hiAt: hi ? hi.at : null };
  known.open = known.lo < known.hi; known.gap = fin(known.hi) && known.hi > 0 ? known.lo / known.hi : null;
  // 記号の条件: 下限(ロックの側の記号 > …)・上限(ロックしない側の記号 < …)・比(x/y > …)
  const sy = {}, ratio = {};
  const S = (s) => (sy[s] || (sy[s] = { sym: s, lo: 0, loAt: null, hi: Infinity, hiAt: null }));
  for (const p of P) for (const q of L) {
    if (isN(p) && isN(q)) continue;
    if (isN(p)) { const v = p.a * p.k / q.a, s = S(q.k); if (v > s.lo) { s.lo = v; s.loAt = { p, q }; } continue; }
    if (isN(q)) { const v = q.a * q.k / p.a, s = S(p.k); if (v < s.hi) { s.hi = v; s.hiAt = { p, q }; } continue; }
    // 両方が記号: k_q / k_p > a_p / a_q
    const key = q.k + '/' + p.k, v = p.a / q.a;
    if (!(key in ratio) || v > ratio[key].lo) ratio[key] = { num: q.k, den: p.k, lo: v, at: { p, q } };
  }
  const syms = Object.values(sy).map((s) => ({ ...s, open: s.lo < s.hi }));
  const cons = Object.values(ratio).map((r) => ({ ...r, same: r.num === r.den, ok: r.num === r.den ? r.lo < 1 : null }));
  return { known, syms, cons };
}
/** 列の組と、記号に数を置いた共通部分(置いた数だけで数える —— 零試験と表 4 の照合) */
export function commonWith(assigns, U, fill = {}, pl = DECL.partAsLock) {
  const As = assigns.map((A) => Object.fromEntries(Object.entries(A).map(([id, k]) => [id, fin(k) ? k : fill[k]])));
  if (As.some((A) => Object.values(A).some((k) => !fin(k)))) throw new RangeError('commonWith: 記号に数が無い');
  const S = solve(As, U, pl);
  return { lo: S.known.lo, hi: S.known.hi, open: S.known.open, loAt: S.known.loAt, hiAt: S.known.hiAt, gap: S.known.gap };
}
/** 列の組を、置き方ごとの組(each)に分けた範囲(零試験の組ごとの照合) */
export function eachOf(assigns, U, pl = DECL.partAsLock) {
  return assigns.flatMap((A, ci) => DECL.modes.map((m) => { const S = solve([A], { [m]: U[m] }, pl);
    return { col: ci, mode: m, lo: S.known.lo, hi: S.known.hi, loBody: S.known.loAt && S.known.loAt.id, hiBody: S.known.hiAt && S.known.hiAt.id }; }));
}

/* ───────── 不確かさの端(与えられた値の幅を端から端へ)───────── */
export function uncEnds() {
  const E = GIVEN.Earth.unc, M = GIVEN.Mars.unc;
  return {
    Earth: { lo: (E.k2[0] - E.k2[1]) / E.Q[2], hi: (E.k2[0] + E.k2[1]) / E.Q[1], loQ: E.k2[0] / E.Q[2], hiQ: E.k2[0] / E.Q[1] },
    Mars: { lo: (M.k2[0] - M.k2[1]) / (M.Q[0] + M.Q[1]), hi: (M.k2[0] + M.k2[1]) / (M.Q[0] - M.Q[1]) },
    Moon: { lo: GIVEN.Moon.k - GIVEN.Moon.unc.pm, hi: GIVEN.Moon.k + GIVEN.Moon.unc.pm, loAlt: GIVEN.Moon.k - GIVEN.Moon.unc.pmAlt, hiAlt: GIVEN.Moon.k + GIVEN.Moon.unc.pmAlt },
    Io1: { lo: GIVEN.Io1.k - GIVEN.Io1.unc.pm, hi: GIVEN.Io1.k + GIVEN.Io1.unc.pm },
    Io2: { lo: GIVEN.Io2.k - GIVEN.Io2.unc.pm, hi: GIVEN.Io2.k + GIVEN.Io2.unc.pm },
  };
}
export const fp3 = Q.fp3;
export { HOUR, DAY };
