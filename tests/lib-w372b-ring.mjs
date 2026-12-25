// 第372便b: 光ファイバージャイロ(円周)の読み口 HP.dfmRingPhase と本 ringFogToy の段 ring-372b の lib(純関数 —— 宣言の値・幅と門)。
// 宣言の値と幅は、走らせる前に置いた(2026-12-21 —— 下の declaredAt)。後から変えない。数の出どころは、走らせない机の台本(倍精度・RK4)。
// 原仮定者の文(字のまま): 「位相は決定力場に対して光が進んだ距離で数える」「移動速度は、光が進む方向の成分」(2026-12-21)/
//   「円周上を光が局所光速で移動するサンプルを用意する。円周上に干渉計が有り、円周を移動回転させて、2方向の位相差を調べる」(2026-12-20)
// 割る波長は、発光体の c/f₁ で割る列と、光が保持する波長 λ₀ で割る列の、2 つを並べる(どちらが観測に近いかは、分からない —— 2026-12-21)。読み口の初めの列は c/f₁。
// コリオリの項は、数・式・つまみとして入れていない(主の置き方 —— 場は回転と一緒に回らない —— では経路として要らない)。
// 版 2(第372便b の続き —— 地表付近の決定力場についての 2026-12-21 の答え〈並進にはほぼ一致するが、自転には一致しない〉「観測に合わせる」): 主の置き方を、場が台と一緒に回る割合 1 → 0 へ。
//   台に固定した円周が台の回転 Ω 0.1 で差 25.386607 を読む(門 g3_platMain)・場が台と一緒に回る割合 1・0.5 は名の付いた比べる列(門 g8_cmp)。
//   宣言の値は、走らせる前に置いた(declaredAt2)—— 前の版の宣言の値は変えていない(門 g3 の中身だけが、主の置き方の替わった分)。
// 版 3(第374便b —— λ₀ の式と、受け手の振動数の式の、時計の因子に入れる速さを、光が進む方向の成分から、素材の、場に対する全速さへ): 動くのは、円周を場に対して並進させる行の、
//   λ₀ で割る列(dNHeld・dNHeldLocal)と f2 だけ。並進の無い行は、どの欄も 1 ビットも動かない(門 g11)。前の数え方は、引数 clockSpeed:"component" で出る(門 g12 が、2 つの数え方の宣言の値を見る)。
//   宣言の値 deskFull は、頁を使わない別の台本(求積と割線)の数で、変えた頁の器を走らせる前に置いた(declaredAt3)。前の宣言の値(desk —— 成分)は変えていない。
export const LIB_VERSION = 'w372b-ring-lib-3';
export const BOOK_ID = 'ringFogToy';
// 名の型(新しい鍵・段・正本の名): 器 tests/exp-w372b-ring.mjs・lib tests/lib-w372b-ring.mjs・正本 tests/out/ring-w372b.json・段 ring-372b
export const NAMES = Object.freeze({ harness: 'tests/exp-w372b-ring.mjs', lib: 'tests/lib-w372b-ring.mjs', out: 'tests/out/ring-w372b.json', stage: 'ring-372b' });
export const DECL = Object.freeze({
  declaredAt: '2026-12-21T14:36Z', declaredAt2: '2026-12-21T19:27Z', declaredAt3: '2026-12-25T08:47Z',
  base: Object.freeze({ R: 1, c: 1, f1: 20 }),           // 単位 1 の例(止まった時の 1 方向の位相の数 2π × 20)
  restN: 125.663706, restTol: 5e-7,                      // ① 静止の 1 方向の数(印字の 6 桁 —— 2π × 20 = 125.66370614359172)
  rot: Object.freeze({ omega: 0.1 }),
  dtWant: 1.269330, dNWant: 25.386607, sixTol: 5e-7,     // ④ 回転だけの Δt・Ni の差(印字の 6 桁)
  closedRelTol: 1e-12,                                   // ④ 積分と閉じた式の差(相対)—— 決めの幅
  trans: Object.freeze({ V: Object.freeze({ x: 0.5, y: 0 }) }),               // ② 台と場ごとの移動(kT 1)
  plat: Object.freeze({ omegaPlat: 0.1 }),                                    // ③ 台に固定・台の回転 Ω_台 0.1(版 2 の主 —— 差 25.386607・回転だけとビットで同じ)
  platNeg: Object.freeze({ omegaPlat: -0.1 }),                                // ③ 逆回り(差のビットの反転)
  platTurns3: Object.freeze({ omegaPlat: 0.1, turns: 3 }),                    // ③ 3 巻き(76.159822)
  cmpKR1: Object.freeze({ omegaPlat: 0.1, kR: 1 }), cmpKR1Want: 0,            // ⑧ 比べる列: 場が台と一緒に回る割合 1(差ビット 0 —— 同じ日の前の文の置き方)
  cmpKR05: Object.freeze({ omegaPlat: 0.1, kR: 0.5 }), cmpKR05Want: 12.597865, // ⑧ 比べる列: 割合 0.5(机 D5 の数 —— 印字の 6 桁)
  transRot: Object.freeze({ omega: 0.1, V: Object.freeze({ x: 0.5, y: 0 }) }), // ④ の 2 つめ(V 0.5c・kT 1 + Ω 0.1)
  neg: Object.freeze({ omega: -0.1 }),                   // ⑤ 符号(差 −25.386607 —— 回転だけの差のビットの反転)
  turns3: Object.freeze({ omega: 0.1, turns: 3 }), dt3Want: 3.807991, dN3Want: 76.159822, ratio3RelTol: 1e-12,   // ⑥ 巻き数
  ctrl: Object.freeze({ dL: 0.01 }), ctrlWant: 0.2, ctrlRelTol: 1e-12,      // ⑦ 正対照(ΔL·f₁/c = 0.2)
  detIn: Object.freeze({ omega: 0.1, V: Object.freeze({ x: 0.5, y: 0 }), kT: 0, theta0: 1 }),   // ⑨ 決定性(並進の在る積分の道)
  divisorMain: 'emitter', kRMain: 0, kTMain: 1,   // 版 2: kRMain 1 → 0
  book: Object.freeze({ n: 9, radius: 10 }),            // 本の形: 中心の印 1 + 円周の上の印 8(干渉計を含む)—— 回転台(同じ railOmega・中心 0・半径 10)
  // 記録だけ(門にしない)—— 机の数(印字の 6 桁)と並べて記録する行
  records: Object.freeze([
    Object.freeze({ name: 'transRel-theta0', cfg: Object.freeze({ V: Object.freeze({ x: 0.5, y: 0 }), kT: 0 }), desk: Object.freeze({ dNEmitter: 0, NEmitterEach: 156.529302, dNHeld: 0 }), deskFull: Object.freeze({ dNEmitter: 0, dNHeld: 0, dNHeldLocal: 0, f2: [20, 20] }) }),
    Object.freeze({ name: 'transRel-theta1', cfg: Object.freeze({ V: Object.freeze({ x: 0.5, y: 0 }), kT: 0, theta0: 1 }), desk: Object.freeze({ dNEmitter: 0, dNHeld: -152.578732 }), deskFull: Object.freeze({ dNEmitter: 0, dNHeld: -157.964682, dNHeldLocal: 0, f2: [20, 20] }) }),
    Object.freeze({ name: 'transRelRot-theta0', cfg: Object.freeze({ omega: 0.1, V: Object.freeze({ x: 0.5, y: 0 }), kT: 0 }), desk: Object.freeze({ dNEmitter: 35.188753, dNHeld: 82.922191, dNHeldLocal: 94.170954, f2: [33.314430, 16.372897] }), deskFull: Object.freeze({ dNEmitter: 35.188753, dNHeld: 82.485871, dNHeldLocal: 92.377019, f2: [33.265628, 14.922846] }) }),
    Object.freeze({ name: 'transRelRot-thetaHalfPi', cfg: Object.freeze({ omega: 0.1, V: Object.freeze({ x: 0.5, y: 0 }), kT: 0, theta0: Math.PI / 2 }), desk: Object.freeze({ dNEmitter: 37.255784, dNHeld: -90.127632, dNHeldLocal: 97.578692, f2: [14.141674, 20.594284] }), deskFull: Object.freeze({ dNEmitter: 37.255784, dNHeld: -90.127632, dNHeldLocal: 98.963430, f2: [15.699652, 21.091551] }) }),
  ]),
  clockMain: 'full', clockOld: 'component', recTol: 1e-5,   // ⑫ 並進の在る行(積分)と、別の台本の数との差の幅(印字の 6 桁 + 積分の刻みの分)
  still: Object.freeze([Object.freeze({ omega: 0.1, theta0: 1 }), Object.freeze({ omegaPlat: 0.1, kR: 0.5, turns: 3 }), Object.freeze({ omega: -0.7, theta0: 2.3, dL: 0.01 })]), stillN: 4000,   // ⑪ 並進の無い行(2 つの数え方で、全部の欄がビット同一)
  recordDesk: Object.freeze({ rotHeld: 51.029001, rotProper: 25.259355, rot1219: 0 }),
});
export const relOf = (a, b) => Math.abs(a / b - 1);
// 宣言の欄(数か、数の並び)を、正本の行の同じ名の欄と比べる。NEmitterEach は 1 方向の数 1 つの宣言
const near = (r, w, tol) => Object.keys(w).every((k) => [].concat(w[k]).every((x, i) => Math.abs([].concat(r[k])[i] - x) <= tol));
const six = (x, w, tol) => Math.abs(x - w) <= tol;
// 閉じた式(lib の側で独立に —— 読み口の閉じた式と別の書き方): Δt = 4πR·n·u/(c² − u²)
export const dtClosed = (R, c, u, n = 1) => 4 * Math.PI * R * n * u / (c * c - u * u);
export function gatesOf(J) {
  const D = DECL, M = J.m;
  const rot = M.rot, tr = M.transRot;
  return {
    g0_nullGate: M.gate === true,
    g0_main: M.divisor === D.divisorMain && M.kRDefault === D.kRMain && M.kTDefault === D.kTMain && Object.is(M.rot.dN, M.rot.dNEmitter),
    g1_static: Object.is(M.stat.dN, 0) && six(M.stat.Nccw, D.restN, D.restTol) && Object.is(M.stat.Nccw, M.stat.Ncw),
    g2_transOnly: Object.is(M.trans.dN, 0) && M.trans.source === 'closed',
    g3_platMain: Object.is(M.plat.dN, rot.dN) && Object.is(M.plat.dt, rot.dt) && six(M.plat.dN, D.dNWant, D.sixTol) && M.plat.source === 'closed'
      && Object.is(M.platNeg.dN, -M.plat.dN) && six(M.platTurns3.dN, D.dN3Want, D.sixTol) && relOf(M.platTurns3.dN, 3 * M.plat.dN) <= D.ratio3RelTol,
    g4a_rotDecl: six(rot.dt, D.dtWant, D.sixTol) && six(rot.dN, D.dNWant, D.sixTol),
    g4b_rotClosed: relOf(rot.integDt, rot.dt) <= D.closedRelTol && relOf(rot.integDN, rot.dN) <= D.closedRelTol && relOf(rot.dt, M.libDt) <= D.closedRelTol,
    g4c_transRotClosed: relOf(tr.integDt, tr.dt) <= D.closedRelTol && relOf(tr.integDN, tr.dN) <= D.closedRelTol && six(tr.dN, D.dNWant, D.sixTol) && tr.source === 'closed',
    g5_sign: Object.is(M.neg.dN, -rot.dN) && Object.is(M.neg.dt, -rot.dt),
    g6_turns: six(M.turns3.dt, D.dt3Want, D.sixTol) && six(M.turns3.dN, D.dN3Want, D.sixTol) && relOf(M.turns3.dN, 3 * rot.dN) <= D.ratio3RelTol,
    g7_ctrl: relOf(M.ctrl.dN, D.ctrlWant) <= D.ctrlRelTol,
    g8_cmp: Object.is(M.cmpKR1.dN, D.cmpKR1Want) && M.cmpKR1.source === 'closed' && six(M.cmpKR05.dN, D.cmpKR05Want, D.sixTol),
    g9_det: M.det === true,
    g10_book: !!M.book && M.book.found === true && M.book.warn === 0 && M.book.n === D.book.n && M.book.heavy === 0 && M.book.cls === 'principle' && M.book.ab === false
      && M.book.rail.slice(1).every((r) => r[0] === 0 && r[1] === 0 && r[3] === D.book.radius && r[2] === M.book.rail[1][2]) && M.book.rail[1][2] > 0,
    g11_stillBits: M.clock.main === D.clockMain && M.clock.stillSame.length === D.still.length && M.clock.stillSame.every((v) => v === true),
    g12_clockRecords: M.clock.bad === true && D.records.every((z, i) => near(M.records[i], z.deskFull, D.recTol) && near(M.recordsComponent[i], z.desk, D.recTol)
      && Object.is(M.records[i].dNEmitter, M.recordsComponent[i].dNEmitter) && Object.is(M.records[i].dt, M.recordsComponent[i].dt)),
    settle: J.settleUnstable === 0,
  };
}
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
// 門と記録の表(正本の数 —— 文書の数の出どころ)
export function tableOf(J) {
  const M = J.m;
  return {
    restN: M.stat.Nccw, rotDt: M.rot.dt, rotDN: M.rot.dN, rotIntegRel: relOf(M.rot.integDN, M.rot.dN), transRotIntegRel: relOf(M.transRot.integDN, M.transRot.dN),
    negDN: M.neg.dN, turns3Dt: M.turns3.dt, turns3DN: M.turns3.dN, ctrlDN: M.ctrl.dN, platDN: M.plat.dN, transDN: M.trans.dN,
    platNegDN: M.platNeg.dN, platTurns3DN: M.platTurns3.dN, cmpKR1DN: M.cmpKR1.dN, cmpKR05DN: M.cmpKR05.dN, cmpKR05Held: M.cmpKR05.dNHeld,
    rotHeld: M.rot.dNHeld, rotProper: M.rot.dNProper, rot1219: M.rot.dN1219,
    records: M.records.map((r) => ({ name: r.name, dNEmitter: r.dNEmitter, dNHeld: r.dNHeld, dNHeldLocal: r.dNHeldLocal, f2: r.f2 })),
    recordsComponent: M.recordsComponent.map((r) => ({ name: r.name, dNEmitter: r.dNEmitter, dNHeld: r.dNHeld, dNHeldLocal: r.dNHeldLocal, f2: r.f2 })),
  };
}
