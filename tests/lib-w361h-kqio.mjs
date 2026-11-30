// 第361便h(原仮定者の回答(2026-11-29)・統括の検証項目 R547):
//   **背景の大きさの範囲の「6 組の共通部分」の、k₂/Q の候補の表を、イオの 2 つの値に潮の種類(公転の周期の潮)と周期(42.5 時間 —— 別の読み 1.769138 日は並べる列)を
//   入れた、与えられた値の表で数え直す純関数** —— 診断だけ(器 tests/exp-w361h-kqio.mjs —— 正本 tests/out/kqio-361h.json)。
//   〔第360便d〕の lib tests/lib-w360d-kqbody.mjs の口(colAssign・unitRows・solve・GIVEN・DECL)を import して呼ぶ。その lib・器・正本・節は変えない。
//   〔第360便d〕の periodTable は凍った定数 GIVEN を直に読むので、表を引数に取る periodTableOf をこの lib に置く —— **書き写した規則の所**(下の COPIED に一覧):
//   (1) X の要る潮(衛星 = 母天体の潮・公転の周期/惑星 = 太陽の潮・観測の自転での半日周潮)(2) 与えられた値の周期の数(periodS か periodFrom の式 M2・Phobos)
//   (3) そろう(ア)= DECL.matchRule(4) 周期の種類がそろう(ア′)= DECL.matchRuleAp と DECL.apRatio(5) 印の字(6) ある程度ロックをロックの側に(DECL.partAsLock)。
//   書き写した所は、器の零試験 z1(元の表を渡すと、〔第360便d〕の正本と同じ数)で見る。規則は〔第360便d〕のまま —— 変えない。
//   イオの 2 つの値(0.0109 ± 0.0054・0.015 ± 0.003)は、別の筋書き(平均しない・どちらも主にしない)。係数は選ばない・どの列も主にしない。乱数は使わない。ファイルを読まない。
import * as K from './lib-w360d-kqbody.mjs';
import * as Z from './lib-w353zk-lockdef.mjs';
import * as TL from './lib-w337c-tidelock.mjs';

export const LIB_VERSION = 'w361h-kqio-lib-1';
export const rel = K.rel;
const { HOUR, DAY } = K;
const val = (id, k) => (TL.BODY_SRC[id] && TL.BODY_SRC[id][k] ? TL.BODY_SRC[id][k][0] : null);

/** イオの潮(原仮定者の回答(2026-11-29)): 2 つの値とも、木星がイオに起こす離心率の潮(周期 = イオの公転の周期)。周期は与えられた値(文献の値・未照合) */
export const IO_TIDE = Object.freeze({
  tide: 'orbit',
  periodMainS: 42.5 * HOUR,            // 42.5 時間(与えられた値 —— 文献の値・未照合)
  periodAltS: 1.769138 * DAY,          // 別の読み 1.769138 日(並べる列)
  mainText: '42.5 時間(与えられた値 —— 文献の値・未照合)',
  altText: '1.769138 日(別の読み —— 並べる列)',
  note: '木星がイオに起こす離心率の潮(周期 = イオの公転の周期)—— 原仮定者の回答(2026-11-29)',
});

/** 書き写した規則の所(〔第360便d〕の lib の periodTable から —— 零試験 z1 で見る) */
export const COPIED = Object.freeze([
  'X の要る潮(衛星 = 母天体の潮・公転の周期 —— lib の公転の周期/惑星 = 太陽の潮・観測の自転での半日周潮)',
  '与えられた値の周期の数(periodS・periodFrom の式 M2 と Phobos)',
  'そろう(ア)= 相手が同じ・周期の種類が同じ・周期の明記が在る・種別が測った値から(DECL.matchRule)',
  '周期の種類がそろう(ア′)= 周期の種類が同じ・周期の比が DECL.apRatio の内・種別が測った値から(DECL.matchRuleAp)',
  '印の字(そろう・周期が違う〔相手が違う・周期の明記なし・周期の種類が違う〕・周期の種類がそろう・周期の比が閾の外・模型の上限)',
  'ロックの側 = ロック か ある程度ロック(DECL.partAsLock)',
]);

/** 筋書き(走行の前に固定): 入れる前/0.0109 に周期を入れた後/0.015 に周期を入れた後 —— 周期は 42.5 時間が並べる列の 1 つ目・1.769138 日が 2 つ目 */
export const SCEN = Object.freeze(['before', 'io1', 'io2', 'io1alt', 'io2alt']);
export const SCEN_LABEL = Object.freeze({
  before: '入れる前(〔第360便d〕の表 —— イオの周期の明記なし)',
  io1: '入れた後(0.0109 —— 公転の周期の潮・42.5 時間)',
  io2: '入れた後(0.015 —— 公転の周期の潮・42.5 時間)',
  io1alt: '入れた後(0.0109 —— 公転の周期の潮・別の読み 1.769138 日)',
  io2alt: '入れた後(0.015 —— 公転の周期の潮・別の読み 1.769138 日)',
});
/** 列(走行の前に固定 —— 〔第360便d〕の DECL.cols のまま): ア・ア′・イ〔2 つ〕・いまの置き方 2 つ */
export const COLS = K.DECL.cols;

export const DECL = Object.freeze({
  base: 'tests/lib-w360d-kqbody.mjs',
  matchRule: K.DECL.matchRule, matchRuleAp: K.DECL.matchRuleAp, apRatio: K.DECL.apRatio, partAsLock: K.DECL.partAsLock, modes: K.DECL.modes,
  cols: COLS, scen: SCEN, scenLabel: SCEN_LABEL, io: IO_TIDE,
  /** 筋書きごとに、周期を入れるのはイオの値の片方だけ(もう片方は〔第360便d〕の表のまま —— 周期の明記なし)。平均しない・どちらも主にしない */
  scenRule: '筋書き io1・io1alt は 0.0109 だけに、io2・io2alt は 0.015 だけに、潮の種類(公転の周期の潮)と周期を入れる —— もう片方は〔第360便d〕の表のまま(周期の明記なし)',
  /** 表の形(走行の前に固定): 列 × 筋書き —— 割り当て(どの天体が「値が在る」か)・入れる前から変わった天体・値の在る天体だけの下の端・上の端・開いているか・端を決める天体と置き方・水星の条件・記号の条件の数 */
  watch: Object.freeze(['割り当て', '入れる前から変わった天体', '下の端', '上の端', '開いているか', '端を決める天体と置き方', '水星の条件(値の端に対して)', '記号の条件の数']),
  judge: '零試験は相対 1e-9(〔第360便d〕の正本と同じ入力)・表の数は有効数字 3 桁',
});
const lockSide = (st, pl = K.DECL.partAsLock) => st === 'lock' || (pl && st === 'part');

/** 表を作る: 筋書きの名 → 与えられた値の表(凍った写し)。'none' はイオの値を 2 つとも外した表(零試験 z3) */
export function givenOf(scen) {
  const G = { ...K.GIVEN };
  if (scen === 'before') return Object.freeze(G);
  if (scen === 'none') { delete G.Io1; delete G.Io2; return Object.freeze(G); }
  const m = /^io([12])(alt)?$/.exec(scen);
  if (!m) throw new RangeError('givenOf: 筋書きは ' + SCEN.join('・') + '・none');
  const key = 'Io' + m[1], periodS = m[2] ? IO_TIDE.periodAltS : IO_TIDE.periodMainS;
  G[key] = Object.freeze({ ...K.GIVEN[key], tide: IO_TIDE.tide, periodS, note: K.GIVEN[key].note.replace(/[(\uff08]周期は表に明記なし[)\uff09]/, '').replace(/・周期は表に明記なし/, '') + ' —— ' + IO_TIDE.note + '・周期 ' + (m[2] ? IO_TIDE.altText : IO_TIDE.mainText) });
  return Object.freeze(G);
}

/* ───────── 書き写した規則(〔第360便d〕の periodTable —— 表を引数に取る)───────── */
function periodsOf(id) {
  const b = Z.bodyOf(id), spin = b.spin, n = b.nOrb;
  const semi = Math.PI / Math.abs(spin - n);
  return { spinS: 2 * Math.PI / spin, porbS: 2 * Math.PI / n, semiS: semi };
}
export function periodTableOf(G = K.GIVEN) {
  return K.DECL.bodies.map((id) => {
    const b = Z.bodyOf(id), st = Z.lockStates[id], P = periodsOf(id), sat = id in Z.DECL.host;
    const need = sat ? { partner: b.pert, tide: 'orbit', periodS: P.porbS, text: '母天体の潮 —— ロックの側・公転の周期の類(lib の公転の周期)' }
      : { partner: 'Sun', tide: 'semi', periodS: P.semiS, text: '太陽の潮 —— 観測の自転での半日周潮(lib の自転と公転の率から)' };
    const gs = Object.entries(G).filter(([k, g]) => (g.body || k) === id).map(([k, g]) => {
      let periodS = g.periodS === undefined ? null : g.periodS;
      if (g.periodFrom === 'M2') periodS = Math.PI / (Math.abs(b.spin) - 2 * Math.PI / val('Moon', 'porb'));
      if (g.periodFrom === 'Phobos') periodS = Math.PI / Math.abs(2 * Math.PI / val('Phobos', 'porb') - b.spin);
      const samePartner = g.partner === need.partner, sameTide = g.tide !== null && g.tide === need.tide && periodS !== null;
      const match = g.kind === 'meas' && samePartner && sameTide;
      const periodRatio = periodS !== null ? periodS / need.periodS : null;
      const matchAp = g.kind === 'meas' && sameTide && periodRatio >= K.DECL.apRatio[0] && periodRatio <= K.DECL.apRatio[1];
      return { key: k, k: g.k, kind: g.kind, kindLabel: K.KIND_LABEL[g.kind], partner: g.partner, tide: g.tide, periodS, periodRatio, samePartner, sameTide, match, matchAp,
        mark: g.kind === 'model' ? '模型の上限(入力にしない —— 並べる線)' : match ? 'そろう' : '周期が違う(' + [samePartner ? null : '相手が違う', periodS === null ? '周期の明記なし' : sameTide ? null : '周期の種類が違う'].filter(Boolean).join('・') + ')',
        markAp: g.kind === 'model' ? '模型の上限(入力にしない —— 並べる線)' : matchAp ? '周期の種類がそろう' : periodS === null ? '周期の明記なし' : !sameTide ? '周期の種類が違う' : '周期の比が閾の外',
        given: K.GIVEN_MARK, note: g.note };
    });
    return { id, state: st, lockSide: lockSide(st), kindSG: b.kind, need, given: gs, none: gs.length === 0 };
  });
}

/* ───────── 呼ぶだけ(〔第360便d〕の口)───────── */
/** 筋書きの、列ごとの割り当て(〔第360便d〕の colAssign に、この表の periodTableOf を渡す) */
export function assignOf(scen) {
  const PT = periodTableOf(givenOf(scen));
  return { PT, A: Object.fromEntries(COLS.map((c) => [c, K.colAssign(c, PT)])) };
}
export const unitRows = (o = {}) => K.unitRows(o);
export const solve = (as, U, pl) => K.solve(as, U, pl);

/** 表の 1 行(列 × 筋書き): 入れる前の割り当てと比べて、変わった天体 */
export function cellOf(A, A0, U) {
  const S = K.solve([A], U), hg = S.syms.find((s) => s.sym === 'k_Mercury');
  const valued = Object.keys(A).filter((id) => typeof A[id] === 'number');
  const changed = Object.keys(A).filter((id) => A[id] !== A0[id]).map((id) => ({ id, from: A0[id], to: A[id] }));
  const at = (e) => (e ? { mode: e.mode, body: e.id } : null);
  return { assign: A, valued, changed, lo: S.known.lo, hi: Number.isFinite(S.known.hi) ? S.known.hi : null, open: S.known.open, loAt: at(S.known.loAt), hiAt: at(S.known.hiAt),
    mercury: hg ? { lo: hg.lo, hi: Number.isFinite(hg.hi) ? hg.hi : null, open: hg.open } : null, nSyms: S.syms.length, nCons: S.cons.length };
}
export { HOUR, DAY };
