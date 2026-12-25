// 第369便m(統括の検証項目 R572): 🪞 mmPhaseToy の定義の器 HP.dfmMMPhaseDef の段 mmphasedef-369m の lib(純関数 —— 床・幅の宣言と門)。
// 床・幅は、走らせる前に置いた値(2026-12-11 23:17 UTC の宣言 —— 状態は Float32Array で持つ事から式で置いた)。後から変えない。
// 定義(2026-12-11): 「発光した瞬間の光の波長は、発光体の移動に対して相対で決まる」—— 位相 = 腕の往復に並ぶ波長の数 2L/λ₀(定義 —— 導いた物ではない)。
// 第372便b(版 2 —— 2026-12-21 の文「位相は決定力場に対して光が進んだ距離で数える」「移動速度は、光が進む方向の成分」に合わせた定義の変え):
//   読み口 dfmMMPhaseCount の主の規約 fieldDistance(決定力場に対して光が進んだ距離 ÷ 割る波長 —— 主は発光体の c/f₁)の門 4 つを足した(5a〜5d)。
//   前の門(1a〜4)と、その床・幅は、1 つも変えていない。stretch(取り下げた定義(2026-12-21)の列)の 6・6・0 は、門 3 で見続ける。
//   宣言の値(下の field の欄)は、走らせる前に置いた(declaredAt372b)。
// 第374便b(版 3 —— λ₀ の式の時計の因子に入れる速さを、光が進む方向の成分から、決定力場に対する全速さへ): λ₀ で割る列の、直交する腕だけが動く。
//   門 5b に、λ₀ で割る列の宣言の値 2 組(主 = 全速さ・前の数え方 = 引数 clockSpeed:"component")を足した。c/f₁ で割る列と、ほかの門・床・幅は変えていない。
//   宣言の値(recordHeld・recordHeldComponent)は、変えた頁の器を走らせる前に置いた(declaredAt374b)。
export const LIB_VERSION = 'w369m-mmphasedef-lib-3';
const U32 = Math.pow(2, -20);   // ulp_f32 の [8, 16) —— 腕 10 の座標の刻み
export const DECL = Object.freeze({
  declaredAt: '2026-12-11T23:17Z',
  si: Object.freeze({ c: 299792458, lambda0: 5e-7, L: 11, dL: 1e-3, beta: 1e-4 }),
  armDiffFloor: 2 * U32,                       // 1a: |L1−L2| ≤ 2·ulp_f32(10)
  cosPerStep: Math.pow(2, -22),                // 1b: |cos| ≤ 歩の数 × 2⁻²²
  phaseFloor: 4 * Math.PI * 2 * U32,           // 1c: |Δφ|(λ₀ = 1)≤ 4π·2·ulp_f32(10)
  armDecl: 10, nAzimuth: 12, maxSteps: 2400, dt: 0.016, lambdaSim: 1,
  killRelTol: 1e-12,                           // 2a
  killWant: 4 * Math.PI * 1e-3 / 5e-7,         // 25132.741228718347
  killCopyDL: 0.5,                             // 2c: 鏡 M1 を 0.5 外へ
  stretch: Object.freeze({ L: 3, lambda0: 1, beta: 0.5, c: 1 }),
  cmDN: 4.0957290262993205, cmTol: 1e-12,      // 3′
  dtWant: 3.669205093044737e-16, dtRelTol: 1e-6,   // 4
  declaredAt372b: '2026-12-21T14:37Z',
  field: Object.freeze({ L: 6, lambda0: 1, c: 6, beta: 0.5 }),   // l = c = f₁ = 6(c/f₁ = 1)・比べる列は v = 3
  fieldMainN: 12,                                   // 5a: 装置が場に対して止まっている(ほぼ完全に引きずられている)—— 沿った腕も直交する腕も 12・差 0(ビット)
  fieldCmpN: 16, fieldCmpNp: 13.856406, fieldCmpDN: 2.143594, sixTol: 5e-7,   // 5b: 装置が場に対して動く、と置いた比べる列(印字の 6 桁)
  withdrawnN1219: 12, withdrawnNp1219: 10.392305,   // 5c: 取り下げた定義(2026-12-21)の 2026-12-19 の列(印字の 6 桁)
  declaredAt374b: '2026-12-25T08:47Z',
  recordHeld: Object.freeze([23.094011, 16.000000, 7.094011]),     // 5b: 光が保持する波長 λ₀ で割る数(沿った・直交・差)—— 時計の因子は全速さ
  recordHeldComponent: Object.freeze([23.094011, 17.888544, 5.205467]),   // 5b: 前の数え方(時計の因子に、光が進む方向の成分)
  recordProper: Object.freeze([13.856406, 12.000000, 1.856406]),   // 記録だけ: 発光体の時計(当事者時間)で数えた列
});
export const relOf = (a, b) => Math.abs(a / b - 1);
export function gatesOf(J) {
  const D = DECL, M = J.m;
  const rowsOk = M.rows.length === D.nAzimuth;
  return {
    g1a_armDiff: rowsOk && M.rows.every((r) => Math.abs(r.dL) <= D.armDiffFloor),
    g1b_ortho: rowsOk && M.rows.every((r) => Math.abs(r.cos) <= Math.max(1, r.step) * D.cosPerStep),
    g1b_azimuth: rowsOk && M.rows.every((r, i) => Math.abs(r.deg - 30 * i) < 1),
    g1c_phase: rowsOk && M.rows.every((r) => Math.abs(r.dphi) <= D.phaseFloor),
    g1d_declZero: M.declL[0] === D.armDecl && M.declL[1] === D.armDecl && Object.is(M.declDphi, 0)
      && Object.is(M.eq.dN, 0) && Object.is(M.eq.dphi, 0) && M.eq.N1 === 4.4e7 && M.eq.N2 === 4.4e7,
    g1e_book: M.warn === 0 && M.n === 3 && M.heavy === 0 && M.bMoved === false
      && M.rail.every((r) => r[0] === 0 && r[1] === 0 && r[3] === D.armDecl) && M.rail[0][2] === M.rail[1][2] && M.rail[0][2] > 0,
    g1_gateDet: M.gate === true && M.det === true,
    g2a_kill: relOf(M.kill.dphi, D.killWant) <= D.killRelTol,
    g2b_killExact: M.killExact === true,
    g2c_killCopy: Math.abs(M.killCopy.dphi - 4 * Math.PI * D.killCopyDL) <= D.phaseFloor,
    g3_stretch: [M.stretch.N, M.stretch.Np, M.stretch.dN1, M.stretch.dN2].every((v) => Object.is(v, 6)) && Object.is(M.stretch.dN, 0) && Object.is(M.stretch.ddN, 0),
    g3p_classicalMedium: M.cm.same === true && M.cm.name === 'classicalMedium' && M.cm.nameOld === 'classicalMedium' && Math.abs(M.cm.dN - D.cmDN) < D.cmTol,
    g4_arrival: relOf(M.dt.dtExact, D.dtWant) <= D.dtRelTol,
    g5a_fieldMain: Object.is(M.field.main.N, D.fieldMainN) && Object.is(M.field.main.Np, D.fieldMainN) && Object.is(M.field.main.dN, 0),
    g5b_fieldCompare: Object.is(M.field.cmp.N, D.fieldCmpN) && Math.abs(M.field.cmp.Np - D.fieldCmpNp) <= D.sixTol && Math.abs(M.field.cmp.dN - D.fieldCmpDN) <= D.sixTol
      && M.field.clockSpeed === 'full' && M.field.cmpComponent.clockSpeed === 'component'
      && ['NHeld', 'NpHeld', 'dNHeld'].every((k, i) => Math.abs(M.field.cmp[k] - D.recordHeld[i]) <= D.sixTol && Math.abs(M.field.cmpComponent[k] - D.recordHeldComponent[i]) <= D.sixTol)
      && Object.is(M.field.cmp.NHeld, M.field.cmpComponent.NHeld) && ['N', 'Np', 'dN'].every((k) => Object.is(M.field.cmp[k], M.field.cmpComponent[k])),
    g5c_withdrawn: Object.is(M.field.st6.N, 12) && Object.is(M.field.st6.Np, 12) && Object.is(M.field.st6.dN, 0) && M.field.st6.match === true
      && Math.abs(M.field.cmp.N1219 - D.withdrawnN1219) <= D.sixTol && Math.abs(M.field.cmp.Np1219 - D.withdrawnNp1219) <= D.sixTol,
    g5d_main: M.field.defaultRule === 'fieldDistance' && M.field.divisor === 'emitter' && Object.is(M.field.cmp.N, M.field.cmp.NEmitter),
    settle: J.settleUnstable === 0,
  };
}
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
// 門の表(正本の数 —— 文書の数の出どころ)
export function tableOf(J) {
  const M = J.m, mx = (f) => Math.max(...M.rows.map(f));
  return {
    armDiffMax: mx((r) => Math.abs(r.dL)), cosMax: mx((r) => Math.abs(r.cos)), phaseMax: mx((r) => Math.abs(r.dphi)),
    killDphi: M.kill.dphi, killRel: relOf(M.kill.dphi, DECL.killWant), killCopy: M.killCopy.dphi,
    stretch: [M.stretch.N, M.stretch.Np, M.stretch.dN], cm: [M.cm.N, M.cm.Np, M.cm.dN], dtExact: M.dt.dtExact, N: M.eq.N1,
    fieldMain: [M.field.main.N, M.field.main.Np, M.field.main.dN], fieldCmp: [M.field.cmp.N, M.field.cmp.Np, M.field.cmp.dN],
    withdrawn1219: [M.field.cmp.N1219, M.field.cmp.Np1219], held: [M.field.cmp.NHeld, M.field.cmp.NpHeld, M.field.cmp.dNHeld],
    heldComponent: [M.field.cmpComponent.NHeld, M.field.cmpComponent.NpHeld, M.field.cmpComponent.dNHeld],
    proper: [M.field.cmp.NProper, M.field.cmp.NpProper, M.field.cmp.dNProper],
  };
}
