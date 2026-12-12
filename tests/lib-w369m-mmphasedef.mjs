// 第369便m(統括の検証項目 R572): 🪞 mmPhaseToy の定義の器 HP.dfmMMPhaseDef の段 mmphasedef-369m の lib(純関数 —— 床・幅の宣言と門)。
// 床・幅は、走らせる前に置いた値(2026-12-11 23:17 UTC の宣言 —— 状態は Float32Array で持つ事から式で置いた)。後から変えない。
// 定義(2026-12-11): 「発光した瞬間の光の波長は、発光体の移動に対して相対で決まる」—— 位相 = 腕の往復に並ぶ波長の数 2L/λ₀(定義 —— 導いた物ではない)。
export const LIB_VERSION = 'w369m-mmphasedef-lib-1';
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
    gS_settle: J.settleUnstable === 0,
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
  };
}
