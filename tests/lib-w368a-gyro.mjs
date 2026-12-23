// 第368便a(統括の検証項目 R566): **ジャイロトルク効果を運動の計算に —— 2 つの経路(起こす/倒す・歳差)と比率のノブ** の lib
//   (器 tests/exp-w368a-gyro.mjs が使う —— 宣言・門・純計算の表。html を読まない)。
//   式 dŝ/dt = g [ ρ sgn(s) Ω⊥ − (1 − ρ) Ω × ŝ ](g = 効き具合・ρ = 2 つの経路の比率・Ω = 受け手に掛かる軸引きずり回転の合成)。
//   原仮定者の文(2026-11-24 —— 2026-12-07 に引き直し):「つまり、両方の経路が有り、比率は天体の構造などに起因するので、ノブにする」
//   原仮定者の文(2026-12-06):「ジャイロトルク効果のノブは、効き具合そのものであり、固体天体と気体天体で大きく異なり、天体固有で変わる」
//   第371便ab(版 lib-2): 歳差の経路の動かなかった分を自転のエネルギーへ —— 原仮定者の文(2026-12-13)「自転軸が安定した天体では、全て歳差の経路になる」
//   「歳差の経路で、歳差運動に繋がらなかったエネルギーが、パワーボール効果で回転エネルギーになる」。式は Q = (1 − g) I|ω_T||Ω⊥|² dt・Q_A = ρQ(熱)・Q_B = (1 − ρ)Q(自転へ)・
//   s′ = sgn(s)√(s² + 2Q_B/I)・s = 0 の間は Q_B も熱の列へ(向きの決め方は原仮定者の文に無い —— 開いている問い)。門の幅は走らせる前に置いた(DECL の spin・main の欄)。
//   第372便a(版 lib-4): 自転 0 の受け手は gyro の入口を通さない —— 原仮定者の文「自転軸を軸引きずりの軸に向ける力が歳差の経路。自転ゼロの場合は、
//   軸引きずりの回転が自転をそのまま引きずる」(2026-12-20)。門 s_z9 の期待を〈熱 0・Q 0・自転 0 のまま・帳簿は 3 つの量がちょうど 0〉へ(前の期待〈Q > 0 で熱に数える〉は
//   記録の欄 z9.prev に残す)・門 s_z9_axis を足す(gyro の宣言だけを外した写しと、8 公転の後の軸の向きがビットで同じ・軸が動いた)。ほかの門と幅は変えない。
// ■ 門の幅は、走らせる前に置いた(結果を見て変えない)。
export const LIB_VERSION = 'w368a-gyro-lib-4';
export const BOOK_ID = 'twoBodyGyro3d';
const D2R = Math.PI / 180;

export const DECL = Object.freeze({
  /** 鍵を宣言しない在位の本 5 本 × 600 步(状態の sha256 —— 基点の html が在る時だけ照らす) */
  zeroBooks: Object.freeze(['solarSystem16Inertial3d', 'mercurySunInertial3d', 'chainDiskToy3dTilt', 'coord3dSpinPrecess', 'saturnRotVertExplore3d']),
  zeroSteps: 600,
  /** 一様の場の写し(👥 の写し・源の自転 0・galaxyAxial (0, 0, W_U) —— 解析解が在る) */
  uniformW: 2.5e-4, uniformOrbits: 4, uniformSpo: 360,
  /** (c) 解析解との角・g 比・lib 359c との率の差 */
  angTol: 1e-10, ratioTol: 1e-3, libRateTol: 1e-3,
  /** (c″) 経路 A の閉じた形 tan(θ/2) = tan(θ₀/2) e^(−g|Ω|t) との角の最大(ρ = 1) */
  closedTol: 1e-10,
  /** (d) 仕事の比・熱の比 g 0.3 ÷ g 0(ρ = 0)= 0.7 の幅(第371便ab: 熱の列は ρ 0 で 0 に成ったので、比は Σ(ΔQ ÷ |ω_T|)—— 步ごとの Q の (1 − g) の因子 —— で読む。幅は前のまま) */
  workTol: 1e-12, heatRatio: 0.7, heatTol: 1e-6, heatRatioRead: 'sum(dQ/|wT|)',
  /** (e) 刻み(步/公転)と傾きのずれ(ρ = 0) */
  stepList: Object.freeze([360, 720, 1440, 2880]), tiltTol: 1e-10,
  /** 本 🔄(宣言 A2)の走り: 8 公転・360 步/公転 */
  bookOrbits: 8,
  /** 主の宣言(ρ 0.5)の門: 歳差の率 = ρ 0 の列の (1 − ρ) 倍(相対 1e-6)・傾き = 閉じた形の角(1e-9 rad) */
  mainRateTol: 1e-6, mainTiltTol: 1e-9,
  /** ρ 0 の列の門(第1版の門 —— 測った後に置いた幅・回帰の守り) */
  rho0Deg: 50.62, rho0Tol: 0.01, gRatio: 0.3, gRatioTol: 1e-2, probeAxisMax: 1e-3,
  /** 比べる列: 背景の軸引きずり W ẑ = 源の項の平均 × 0.5・2(平均 = 受け手の位置の |Ω| の 1 公転の時間平均 —— 背景なしの走りで数える) */
  bgFactors: Object.freeze([0.5, 2]),
  /** (c‴) 符号の表: ρ = 1・g = 1・8 公転 —— 受け手 3 つ × 背景 W 2 つ。行き先は Ω の平均の向き(終わりの ŝ_eff と Ω̂ の角 ≤ 1°) */
  signRows: Object.freeze([
    Object.freeze({ id: 'pro30', tilt: 30, spin: 0.05 }), Object.freeze({ id: 'ax150', tilt: 150, spin: 0.05 }), Object.freeze({ id: 'neg30', tilt: 30, spin: -0.05 })]),
  signW: Object.freeze([0, 1e-3]), signDestTolDeg: 1,
  /** 期待の符号(走らせる前に式から書いた —— 起きる = ŝ_eff·Ω̄ > 0・倒れる = < 0) */
  signExpect: Object.freeze({ 'pro30|0': 'tilt', 'pro30|0.001': 'raise', 'ax150|0': 'raise', 'ax150|0.001': 'tilt', 'neg30|0': 'raise', 'neg30|0.001': 'tilt' }),
  /** 観測カードの行き先の表(純計算): 太陽由来 Ω_s = −ŝun・銀河由来 Ω_g = r ẑ。ŝun = ẑ(一直線)と ẑ から 6°。r の列 */
  destRatios: Object.freeze([0.5, 0.9, 1, 1.1, 2]), destSunTiltDeg: 6, destRk4Steps: 200000, destRk4T: 2000, destTol: 1e-6,
  /** 拒否の表(受理器が拒否する宣言) */
  rejectCases: Object.freeze(['oldRule', 'withAxisHold', 'gOut', 'rhoOut', 'onlyG', 'onlyRho', 'unknownKey', 'noBookKey', 'bookKeyBad']),
  /** 第371便ab: 動かなかった分を自転へ(本 🔄 の写し・8 公転・360 步/公転)。Z5 = g × ρ の 6 例・閉じ 2 つ(帳簿 = (熱 + Σ Q_B − Σ Q) ÷ Σ Q・
   *  エネルギー = (状態の s から数えた ½I(s_end² − s_0²) − Σ Q_B) ÷ Σ Q_B)の幅。Z9 = s 0・g 0.3・ρ 0 の 1 体(本の動きは〈熱の列へ〉だけ —— 宣言した軸の + へ・受理で拒否は写しの欄) */
  spinG: Object.freeze([0.3, 0.7]), spinRho: Object.freeze([0, 0.5, 1]), spinOrbits: 8, closeTol: 1e-12, z9: Object.freeze({ g: 0.3, rho: 0, spin: 0 }), z3Spin: Math.fround(0.05),
  /** 第372便a: Z9(自転 0)の門 —— 熱・Q・SpinE がちょうど 0・自転の終わりがちょうど 0(帳簿は Q = 0 なので比でなく差 = 0 で閉じる —— closeTol は変えない)。
   *  軸の欄: 同じ受け手から gyro の宣言だけを外した写し(本の鍵は残す —— 鍵なしの運び)と、8 公転の後の軸の単位ベクトルがビットで同じ・初めとの角 > 0。
   *  記録だけ(門にしない): 自転を 0 に近づけた時の熱と Q(z9NearSpins の自転 —— 自転 0 で跳ぶ事を残す) */
  z9NearSpins: Object.freeze([1e-3, 1e-6]),
  /** 本 🔄 の主(g 1・ρ 0)の門: 1 公転の歳差の角 50.62° ± 1%(rho0Deg・rho0Tol と同じ幅)・8 公転の終わりの傾き 30° ± 1e-6° */
  mainDeg: 50.62, mainDegTol: 0.01, mainTiltDeg: 30, mainTiltTolDeg: 1e-6,
  /** 比べる列 ρ 0.5(本の前の主の宣言 —— 器の中の例だけ) */
  rhoCtl: 0.5,
});

/** 第371便ab の Z9 の門(前の期待 —— 第372便a から記録だけ): 自転 0 の 1 体の Q > 0 で熱に数える */
export const z9Prev371 = (z9i, D = DECL) => !!(z9i && z9i.heatIsQ === true && z9i.spinZero === true && z9i.q > 0 && typeof z9i.ledgerClose === 'number' && Number.isFinite(z9i.ledgerClose) && Math.abs(z9i.ledgerClose) <= D.closeTol);

export const NOT_CLAIM = Object.freeze([
  '太陽系の天体の g・ρ の値を言わない(g と ρ は、宣言の値 —— 天体の構造から出した値ではない)',
  '実在の天体の歳差の率・自転軸の傾きを説明したとは言わない・再現したとは言わない',
  '〈背景の軸引きずりあり〉の列は、2 つの源が釣り合う所を見せる列で、銀河の大きさの主張ではない',
  '軸引きずりの捻れの量と内部熱は、この本では計算しない(内部熱は未解決)',
  's = 0 の天体は、ジャイロトルク効果の経路を通らない(軸は軸引きずりの回しで運ばれる —— 熱 0)・自転の増えは、実在の天体の自転を説明したとは言わない',
]);

/* ───────── 小さな道具 ───────── */
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
const scl = (a, s) => [a[0] * s, a[1] * s, a[2] * s];
const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const unit = (a) => { const m = nrm(a); return m > 0 ? scl(a, 1 / m) : [0, 0, 0]; };
export const angRad = (a, b) => Math.atan2(nrm(crs(a, b)), dot(a, b));
export const spinAxisUnit = (tiltDeg, azDeg = 0) => [Math.sin(tiltDeg * D2R) * Math.cos(azDeg * D2R), Math.sin(tiltDeg * D2R) * Math.sin(azDeg * D2R), Math.cos(tiltDeg * D2R)];
/** v を軸 k(単位)のまわりに角 a 回す(Rodrigues の全項) */
export function rot(v, k, a) { const c = Math.cos(a), s = Math.sin(a), kd = dot(k, v) * (1 - c), x = crs(k, v); return [v[0] * c + x[0] * s + k[0] * kd, v[1] * c + x[1] * s + k[1] * kd, v[2] * c + x[2] * s + k[2] * kd]; }
/** 経路 A の閉じた形の角(θ₀ から、Σ|Ω|dt = A の後) */
export const closedTheta = (th0, g, A) => 2 * Math.atan(Math.tan(th0 / 2) * Math.exp(-g * A));

/* ───────── 純計算: 2 経路の式(RK4)と行き先の表 ───────── */
/** dŝ/dt = g [ ρ sgn(s) Ω⊥ − (1 − ρ) Ω × ŝ ] */
export function sdot(s, Om, g, rho, sg) { const perp = sub(Om, scl(s, dot(s, Om))); return scl(add(scl(perp, rho * sg), scl(crs(Om, s), -(1 - rho))), g); }
export function rk4Run(s0, Om, g, rho, sg, T, N) {
  let s = s0.slice(); const h = T / N;
  for (let k = 0; k < N; k++) {
    const k1 = sdot(s, Om, g, rho, sg), k2 = sdot(add(s, scl(k1, h / 2)), Om, g, rho, sg), k3 = sdot(add(s, scl(k2, h / 2)), Om, g, rho, sg), k4 = sdot(add(s, scl(k3, h)), Om, g, rho, sg);
    s = unit(add(s, scl(add(add(k1, scl(k2, 2)), add(scl(k3, 2), k4)), h / 6)));
  }
  return s;
}
/** 観測カードの行き先の表: ρ = 1・g = 1 の走りの終わりの傾き(ẑ との角)と、Ω_tot の向きの角(閉じた答え) */
export function destTable(D = DECL) {
  const rows = [];
  for (const sunTilt of [0, D.destSunTiltDeg]) {
    const sun = spinAxisUnit(sunTilt, 0);
    for (const r of D.destRatios) {
      const Om = add(scl(sun, -1), [0, 0, r]), om = nrm(Om);
      const recv = spinAxisUnit(23.4, 90);
      const sEnd = om > 1e-15 ? rk4Run(recv, Om, 1, 1, 1, D.destRk4T, D.destRk4Steps) : recv;
      const destDeg = om > 1e-15 ? angRad(unit(Om), [0, 0, 1]) / D2R : null;
      rows.push({ sunTiltDeg: sunTilt, r, omTot: om, destDeg, endTiltDeg: angRad(sEnd, [0, 0, 1]) / D2R, endVsDestRad: om > 1e-15 ? angRad(sEnd, unit(Om)) : null });
    }
  }
  return rows;
}

/* ───────── 門 ───────── */
export function gatesFrom(J, D = DECL) {
  const g = {};
  const z = J.zero || {};
  g.a_twoBody = !!(z.keyOnNoBody && z.keyOnNoBody.same === true);
  g.a_books = !z.baseCompare || z.baseCompare.match === D.zeroBooks.length;
  g.b_g0 = !!(J.g0 && J.g0.every((r) => r.same === true));
  const c = J.uniform || {};
  g.c_sign = !!(c.rho0 && c.rho0.rateOverOm < 0);
  g.c_analytic = !!(c.rho0 && c.rho0.angAnalytic <= D.angTol);
  g.c_ratio = !!(c.ratio03 !== undefined && Math.abs(c.ratio03 - 0.3) <= 0.3 * D.ratioTol);
  g.c_lib = !!(c.libRel !== undefined && Math.abs(c.libRel) <= D.libRateTol);
  g.c_rev = !!(c.revSpin && c.revSpin.sameAsG1 === true && c.revOm && c.revOm.rateOverOm < 0);
  g.c2_closed = !!(c.closed && c.closed.maxDev <= D.closedTol);
  g.c3_signs = !!(J.signs && J.signs.length === 6 && J.signs.every((r) => r.label === D.signExpect[r.id + '|' + r.W] && r.endVsDestDeg <= D.signDestTolDeg));
  g.c4_k1 = !!(J.k1 && J.k1.length === 2 && J.k1.every((r) => r.same === true));
  g.d_work = !!(J.ledger && J.ledger.workRatioMax <= D.workTol);
  g.d_heat = !!(J.ledger && Math.abs(J.ledger.heatRatio - D.heatRatio) <= D.heatTol);
  // 第371便ab: 動かなかった分を自転へ(Z2・Z3・Z4・帳簿の閉じ・Z5・Z9)
  const P = J.spin || {}, cs = P.cases || [], fin = (x) => typeof x === 'number' && Number.isFinite(x);
  g.s_z2 = !!(P.z2 && P.z2.spinSame === true && P.z2.q === 0 && P.z2.spinE === 0);
  g.s_z3 = !!(P.z3 && P.z3.heatIsQ === true && P.z3.spinSame === true && (P.z3.baseHeatSame === null || P.z3.baseHeatSame === true));
  g.s_z4 = !!(P.z4 && P.z4.heat === 0 && fin(P.z4.eClose) && Math.abs(P.z4.eClose) <= D.closeTol);
  g.s_ledger = cs.length === D.spinG.length * D.spinRho.length && cs.every((r) => fin(r.ledgerClose) && Math.abs(r.ledgerClose) <= D.closeTol);
  g.s_z5 = cs.length === D.spinG.length * D.spinRho.length && cs.every((r) => r.spinE === 0 ? r.spinSame === true : (fin(r.eClose) && Math.abs(r.eClose) <= D.closeTol));
  // 第372便a(lib-4): 自転 0 の受け手は gyro の入口を通らない —— 熱 0・Q 0・SpinE 0・自転 0 のまま・帳簿の差 0(前の期待は z9Prev371 —— 記録だけ)
  g.s_z9 = !!(P.z9 && P.z9.i && P.z9.i.heat === 0 && P.z9.i.q === 0 && P.z9.i.spinE === 0 && P.z9.i.spinZero === true && P.z9.i.ledgerDiff === 0);
  g.s_z9_axis = !!(P.z9 && P.z9.axis && P.z9.axis.sameAsNoGyro === true && P.z9.axis.movedRad > 0);
  g.e_step = !!(J.steps && J.steps.every((r) => r.tiltDev <= D.tiltTol));
  g.f_copy = !!(J.copy && J.copy.canon === true && J.copy.toParticle === true && J.copy.moved > 0);
  g.reject = !!(J.reject && J.reject.length === D.rejectCases.length && J.reject.every((r) => r.rejected === true));
  const B = J.book || {};
  g.book_main_rate = !!(B.main && B.rho0 && Math.abs(B.main.azPerOrbitDeg / ((1 - B.main.rho) * B.rho0.azPerOrbitDeg) - 1) <= D.mainRateTol);   // 第371便ab: (1 − ρ) は主の宣言の値から(前は 0.5 の字)
  g.book_main_deg = !!(B.main && B.main.firstOrbitDeg > 0 && Math.abs(B.main.firstOrbitDeg - D.mainDeg) <= D.mainDeg * D.mainDegTol);
  g.book_main_keep = !!(B.main && Math.abs(B.main.tiltEndDeg - D.mainTiltDeg) <= D.mainTiltTolDeg);
  g.book_main_tilt = !!(B.main && Math.abs(B.main.thetaEnd - B.main.thetaClosed) <= D.mainTiltTol);
  g.book_rho0 = !!(B.rho0 && B.rho0.firstOrbitDeg > 0 && Math.abs(B.rho0.firstOrbitDeg - D.rho0Deg) <= D.rho0Deg * D.rho0Tol);
  g.book_gratio = !!(B.g03 && B.rho0 && Math.abs(B.g03.firstOrbitDeg / B.rho0.firstOrbitDeg - D.gRatio) <= D.gRatio * D.gRatioTol);
  g.book_keyoff = !!(B.keyOff && B.rho0 && Math.sign(B.keyOff.firstOrbitDeg) === -Math.sign(B.rho0.firstOrbitDeg));
  g.book_orbit = !!(B.orbitSame === true);
  g.book_probe = !!(B.probe && B.probe.axisOverEq <= D.probeAxisMax && B.probe.eqWz < 0);
  g.book_rho1 = !!(B.rho1 && B.rho1.tiltEndDeg > B.rho1.tiltStartDeg);
  g.book_bg = !!(B.bg && B.bg.length === 2 && B.bg[0].tiltEndDeg > B.bg[0].tiltStartDeg && B.bg[1].tiltEndDeg < B.bg[1].tiltStartDeg);
  g.book_card = !!(J.cardMatch === true);
  g.dest = !!(J.dest && J.dest.filter((r) => r.endVsDestRad !== null).every((r) => r.endVsDestRad <= D.destTol));
  g.nan = !!(J.nanAny === false);
  return g;
}
