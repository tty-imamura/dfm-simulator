// 第359便ay(前倒し —— 論文 5 の探索の第 38 ラウンドの版): **熱を通す壁でつないだ 2 つの部屋の箱・回転が並進に追いつく時間**
// 注(2026-11-29): この lib の注の「主の候補」「並べる列」は、書いた時点の呼び名(「主の候補」= 鏡の形 —— 指数 0・冪 1/3)。原仮定者の回答(2026-11-29)で、気体の圧力の主の候補は、力の形(冪 12)に替わり、鏡の形は並べる列に成った。式と数の行は、書いた時点のまま。
//   原仮定者の文(2026-11-28・熱の補足 2)「温度は結果なので、スピンが変われば温度は変わる、密度が変われば温度は変わる。温度は、熱の流れを決めるので、電気の電位に相当する」
//   前の版の lib(tests/lib-w358ax-squeeze.mjs ほか)を import して口を借り、本文は変えない。診断だけ。乱数は定めた種の線形合同。
//
// ■ 式の 1 枚(走行の前に書いた)
// (R) 2 つの部屋: 部屋 a・部屋 b は、それぞれ前の版の圧縮の箱と同じ作り(x の向きに 2 枚の壁・y z は周期・一辺 L = (N ÷ n)^{1/3}・壁は重心に当たる硬い滑らかな壁・
//     返しは自由な運動の半歩の所 —— 前の版の lib-2 の形)。粒は部屋を移らない。部屋 a の右の壁(x = L_a)と、部屋 b の左の壁(x = 0)を、**同じ 1 枚の熱を通す壁**とする。
//     ほかの 2 枚(a の左・b の右)は、熱を通さない硬い壁(V_x' = −V_x —— 圧力は、この壁に渡る力積から読む)。
// (W) 熱を通す壁の作り: 壁は、自分の熱の量 E_w と熱の容れ物の大きさ C_w を持ち、壁の温度 T_w = E_w ÷ C_w。
//     壁に当たった粒(どちらの部屋でも)は、その時の T_w の拡散の壁で速さを引き直される(法線はレイリー・接線はガウス —— 並進だけに触れる。前の版の熱を通す壁と同じ式)。
//     当たる前の並進の運動エネルギー − 当たった後 = ΔQ を、その場で E_w に足す(E_w += ΔQ → T_w が動く)。**壁は、両側の当たる粒の平均で、ゆっくり動く**(C_w が大きいほどゆっくり)。
//     C_w = ∞ では T_w が動かない(前の版の、温度を保つ熱を通す壁そのもの —— 零試験)。
// (L) 帳尻: E_a + E_b + E_w = 一定(E = 並進 + 回転 + 引き合いの位置のエネルギー)。熱を通さない壁は仕事も熱も 0。
//     引き合い 0(硬い球)では丸めの内(1e-12 以下)・引き合いありでも、前の版の lib-2 の箱の帳簿の大きさ(1e-4 以下)—— 零試験。
//     壁を通って b へ流れた熱 Q_ab = (a が壁へ出した熱)−(a が壁から得た熱)… を部屋ごとに足し上げる: Q_a(a → 壁)・Q_b(b → 壁)・E_w(t) − E_w(0) = Q_a + Q_b。
// (T) 2 つの温度(前の版と同じ読み): T_kin = 2E_並進 ÷ (3N)(運動から読む温度)・T_p = p × (V ÷ N)(p = 熱を通さない壁に渡る力積 ÷ (L² × 窓の時間))。
//     比べの列: ビリアルの押し p_vir(前の版の式 —— 返しの力積 + 引き合いの対の和)から T_p,vir = p_vir V ÷ N。
// (Q) 問い: 流れが止まったとき(T_w の時刻の列が平らになった後の窓)、2 つの部屋で等しいのは T_kin か、T_p か。
//     読み(数えていない —— 統計力学の式): 温度 T_w の拡散の壁とつり合った部屋は、正準の分布(密度に依らず T_kin = T_w)→ T_kin が等しく、
//     T_p の比は Z_a ÷ Z_b = (1 + B n_a) ÷ (1 + B n_b)(He・主の候補・300 K で 1.053 ÷ 1.013 = 1.039)。
// (O) 回転が並進に追いつく時間: 周期の箱(壁なし)で、並進と回転を同じ T₀ に掛け直した後、並進の速さだけを √1.2 倍にする(並進の温度 1.2 倍)。
//     回転 ÷ 並進(E_rot ÷ (3/2 N T_kin))が、2/3 × (1/1.2) から 2/3 へ戻る時刻の列。δ(t) = 2/3 − 比 の指数の当て(τ_rot)を、出会いの間の時間 τ_c = N t ÷ (2 × 返しの数)の何倍かで。
export const LIB_VERSION = 'w358ay-rooms-lib-1';
import * as X from './lib-w358ax-squeeze.mjs';
import * as Lt from './lib-w358at-soft.mjs';
import * as S from './lib-w358as-spinT.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';

/**
 * 1 つの部屋。c: 前の版の simSqueeze の cfg と同じ名(kind・N・n0・T・rule・sig0・eps・rc・A・s・p・forceP・Ds・TB・d・dt・k・walls・attrCell・thSep・bound・gFloorF・sLo)。
 *   left・right: 'hard' | 'thermal'(walls true のとき)。wall: 共有の壁 { Tw(), give(ΔQ) }(thermal のときに使う)。
 *   乱数・置き方・步の順は、前の版の simSqueeze と同じ(零試験で bit を見る)。
 */
export function makeRoom(cfg, wall) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.0125, T: 1, rule: 'const', sig0: 1, eps: 0, rc: P.RC, A: null, s: 0, p: 1, Ds: Q.DS, TB: 1, d: VW.DECL.d, dt: 0.01, k: 0, walls: true, attrCell: true,
    thSep: false, bound: 'top', gFloorF: 0.1, sLo: null, left: 'hard', right: 'hard' }, cfg);
  const N = c.N, L0 = Math.cbrt(N / c.n0), dt = c.dt, kind = c.kind;
  const S0 = VW.makeGas(kind, N, L0, c.walls ? { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: L0, margin: 0.5 } : { d: c.d, T: c.T, Tr: c.T, k: c.k, Lx: null, margin: 0 });
  const one = S0.ns === 1, M = S0.M, per = c.walls ? [Infinity, L0, L0] : [L0, L0, L0];
  const u = S.uSpinS(kind, c.T, c.s, c.TB);
  const A = c.A ?? 1 / Math.log(c.Ds), sLo = c.sLo ?? 0.5 * Q.sigRef(A, c.Ds);
  const Dmax = c.rule === 'const' ? c.sig0 * 1.0000001 : c.Ds * 1.0000001;
  const co = { rule: c.rule, sig0: c.sig0, Dmax, per, mem: new Map(), stamp: 0, eps: c.eps, rc: c.rc, Ds: c.Ds, bound: c.bound, gFloor: c.gFloorF * u, sigFn: null };
  co.sigFn = c.p === 1 && !c.forceP ? (ta, tb, g) => VW.sigEnc(g, u, { Ds: c.Ds, A0: A, sLo }) : (ta, tb, g) => Lt.sigP(g, A, u, sLo, c.p, c.Ds);
  const acc = { nColl: 0, nEnc: 0, sEnc: 0, nBound: 0, vir: 0 }, useF = c.eps > 0, F = new Float64Array(3 * N), Tq = new Float64Array(3 * N);
  const attr = () => X.attractC(S0, c.eps, c.rc, per, F, Tq, c.attrCell);
  const kick = (hh) => { for (let i = 0; i < 3 * N; i++) { S0.V[i] += hh * F[i] / M; if (!one) S0.w[i] += hh * Tq[i] / S0.I; } };
  let fr = useF ? attr() : { U: 0, vir: 0 };
  const rnd = Q.mkRnd(918273 + 104729 * c.k + N);
  const Xw = L0;
  const led = { Jhard: 0, Jth: 0, Q: 0, nHard: 0, nTh: 0 };
  const thermalHit = (i, sgn) => {   // sgn +1: 左の壁(粒は +x へ返る)・−1: 右の壁
    const R = S0.R, Vv = S0.V, Tw = wall.Tw(), sd = Math.sqrt(Tw / M), vx = Vv[3 * i];
    const ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = sgn * sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300));
    Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss();
    const dQ = ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); led.Q += dQ; wall.give(dQ); led.Jth += M * Math.abs(vn - vx); led.nTh++;
  };
  const walls = (thermalOn) => {
    const R = S0.R, Vv = S0.V;
    for (let i = 0; i < N; i++) { const x = R[3 * i], vx = Vv[3 * i];
      if (x < 0 && vx < 0) { if (thermalOn && c.left === 'thermal') thermalHit(i, 1); else { Vv[3 * i] = -vx; led.Jhard += -2 * M * vx; led.nHard++; } }
      else if (x > Xw && vx > 0) { if (thermalOn && c.right === 'thermal') thermalHit(i, -1); else { Vv[3 * i] = -vx; led.Jhard += 2 * M * vx; led.nHard++; } }
    }
  };
  let st = 0, tNow = 0;
  const en = () => Li.energies(S0);
  /** 1 步。thT: 掛け直しの温度(null で切る)・thTr: 回転の掛け直しの温度(thSep のとき —— 既定は thT)・thermalOn: 熱を通す壁を入れるか */
  const step = (thT, thermalOn, thTr) => {
    if (thT != null && st % VW.DECL.thEvery === 0 && st > 0) { const e = en(), f = Math.sqrt(thT / e.T), Tr = thTr ?? thT, fw = c.thSep && !one && e.Er > 0 ? Math.sqrt(Tr / e.Er) : f; for (let i = 0; i < 3 * N; i++) { S0.V[i] *= f; if (!one) S0.w[i] *= fw; } }
    if (useF) kick(0.5 * dt);
    Li.freeMove(S0, 0.5 * dt); Li.wrap(S0, per); co.stamp = st; X.collideW(S0, co, acc);
    if (c.walls) walls(thermalOn);
    Li.freeMove(S0, 0.5 * dt); Li.wrap(S0, per);
    if (useF) { fr = attr(); kick(0.5 * dt); }
    tNow += dt; st++;
  };
  const Etot = () => { const e = en(); return e.et + e.er + fr.U; };
  const scaleTrans = (f) => { for (let i = 0; i < 3 * N; i++) S0.V[i] *= f; };
  return { c, N, L0, V: L0 * L0 * L0, S0, one, acc, led, step, en, Etot, scaleTrans, fr: () => fr, get st() { return st; }, get t() { return tNow; }, u, A, sigEncMean: () => (acc.nEnc > 0 ? acc.sEnc / acc.nEnc : null) };
}

/** 共有の熱を通す壁。Cw = Infinity で温度を保つ壁(T₀)。 */
export function makeWall(T0, Cw) {
  const fixed = !Number.isFinite(Cw); let Ew = fixed ? 0 : Cw * T0, Qin = 0;
  return { Tw: () => (fixed ? T0 : Ew / Cw), give: (dQ) => { Qin += dQ; if (!fixed) Ew += dQ; }, get Ew() { return Ew; }, get Qin() { return Qin; }, fixed, Cw };
}

/** 窓の集め(10 步ごと)。 */
function winAcc() { return { T: 0, Er: 0, U: 0, Fv: 0, n: 0, Tw: 0, nTw: 0 }; }
function winClose(rm, sm, w0, tw) {
  const Vol = rm.V, L = rm.L0, Tk = sm.T / sm.n, p = (rm.led.Jhard - w0.Jhard) / (L * L * tw);
  const pVir = rm.N * Tk / Vol + (rm.acc.vir - w0.vir) / (3 * Vol * tw) + sm.Fv / sm.n / (3 * Vol);
  return { tw, n: rm.N / Vol, Tkin: Tk, p, Tp: p * Vol / rm.N, Z: p * Vol / (rm.N * Tk), pVir, TpVir: pVir * Vol / rm.N, Zvir: pVir * Vol / (rm.N * Tk), Er: sm.Er / sm.n, rotRatio: rm.one ? null : (sm.Er / sm.n) / (1.5 * Tk), U: sm.U / sm.n, hitsHard: rm.led.nHard - w0.nHard, hitsTh: rm.led.nTh - w0.nTh, Q: rm.led.Q - w0.Q };
}
const snap = (rm) => ({ Jhard: rm.led.Jhard, vir: rm.acc.vir, nHard: rm.led.nHard, nTh: rm.led.nTh, Q: rm.led.Q });

/**
 * 2 つの部屋。cfg: a・b(makeRoom の cfg —— 部屋ごとの n0・T〔始めの温度〕・k)・T0(壁の始めの温度)・Cw・thSteps・tRelax・tWin・nBlk・every。
 *   段: ① 掛け直し(部屋ごとに、その部屋の T へ —— 壁は熱を通さない)② 熱を通す壁を入れて tRelax ③ 窓 tWin(nBlk の塊に分ける)。
 */
export function simRooms(cfg) {
  const c = Object.assign({ T0: 1, Cw: 20, thSteps: 2000, tRelax: 300, tWin: 600, nBlk: 6, every: 100 }, cfg);
  const wall = makeWall(c.T0, c.Cw);
  const ra = makeRoom(Object.assign({}, c.a, { left: 'hard', right: 'thermal' }), wall), rb = makeRoom(Object.assign({}, c.b, { left: 'thermal', right: 'hard' }), wall);
  if (ra.c.dt !== rb.c.dt) throw new Error('2 つの部屋の刻みは同じに');
  const dt = ra.c.dt, nOf = (t) => Math.round(t / dt);
  for (let j = 0; j < c.thSteps; j++) { ra.step(ra.c.T, false); rb.step(rb.c.T, false); }
  const E0 = ra.Etot() + rb.Etot() + wall.Ew, Ea0 = ra.Etot(), Eb0 = rb.Etot(), Ew0 = wall.Ew;
  const tr = [], blocks = [];
  const nRel = nOf(c.tRelax), nWin = nOf(c.tWin), nB = Math.floor(nWin / c.nBlk);
  let tNow = 0;
  const rec = () => { const ea = ra.en(), eb = rb.en(); tr.push([+tNow.toFixed(3), ea.T, eb.T, wall.Tw(), ea.Er, eb.Er, ra.led.Q, rb.led.Q]); };
  for (let j = 0; j < nRel; j++) { if (j % c.every === 0) rec(); ra.step(null, true); rb.step(null, true); tNow += dt; }
  const full = { a: winAcc(), b: winAcc() }, w0f = { a: snap(ra), b: snap(rb) }; const tW0 = tNow;
  for (let bk = 0; bk < c.nBlk; bk++) {
    const sm = { a: winAcc(), b: winAcc() }, w0 = { a: snap(ra), b: snap(rb) }, t0 = tNow; let Tws = 0, nTw = 0;
    for (let j = 0; j < nB; j++) {
      if (j % c.every === 0) rec();
      ra.step(null, true); rb.step(null, true); tNow += dt;
      if (j % 10 === 0) { for (const [nm, rm] of [['a', ra], ['b', rb]]) { const e = rm.en(), f = rm.fr(); for (const s of [sm[nm], full[nm]]) { s.T += e.T; s.Er += e.Er; s.U += f.U; s.Fv += f.vir; s.n++; } } Tws += wall.Tw(); nTw++; }
    }
    blocks.push({ a: winClose(ra, sm.a, w0.a, tNow - t0), b: winClose(rb, sm.b, w0.b, tNow - t0), Tw: Tws / nTw });
  }
  const win = { a: winClose(ra, full.a, w0f.a, tNow - tW0), b: winClose(rb, full.b, w0f.b, tNow - tW0), Tw: blocks.reduce((x, q) => x + q.Tw, 0) / blocks.length };
  const E1 = ra.Etot() + rb.Etot() + wall.Ew;
  const ledger = { E0, E1, rel: (E1 - E0) / Math.abs(E0), dEa: ra.Etot() - Ea0, dEb: rb.Etot() - Eb0, dEw: wall.Ew - Ew0, Qa: ra.led.Q, Qb: rb.led.Q,
    relW: Number.isFinite(c.Cw) ? (wall.Ew - Ew0 - (ra.led.Q + rb.led.Q)) / Math.abs(E0) : null };
  return { T0: c.T0, Cw: c.Cw, dt, a: { n0: ra.c.n0, N: ra.N, L: ra.L0, T: ra.c.T, k: ra.c.k, sigEncMean: ra.sigEncMean(), nColl: ra.acc.nColl }, b: { n0: rb.c.n0, N: rb.N, L: rb.L0, T: rb.c.T, k: rb.c.k, sigEncMean: rb.sigEncMean(), nColl: rb.acc.nColl },
    win, blocks, ledger, track: tr, tEnd: tNow };
}

/**
 * 1 つの部屋で、前の版の simSqueeze の EQ の段(熱を通す壁 —— 温度を保つ)の並びを、この lib の部屋の口で再び踏む(零試験: 終わりのエネルギーと熱が bit で同じ)。
 *   ph: th(thSteps)→ relax0 → W0 → heat → W2(前の版で comp・relax1・W1 は 0 步)。
 */
export function replayEQ(cfg) {
  const c = Object.assign({ thSteps: 2000, tRelax0: 50, tW0: 1000, tHeat: 50, tW2: 1000 }, cfg);
  const wall = makeWall(c.T, Infinity), rm = makeRoom(Object.assign({}, c, { left: 'thermal', right: 'thermal' }), wall), nOf = (t) => Math.round(t / rm.c.dt);
  for (let j = 0; j < c.thSteps; j++) rm.step(c.T, false);
  const E0 = rm.Etot(), Q0 = rm.led.Q;
  for (let j = 0; j < nOf(c.tRelax0) + nOf(c.tW0); j++) rm.step(null, false);
  for (let j = 0; j < nOf(c.tHeat) + nOf(c.tW2); j++) rm.step(null, true);
  return { E1: rm.Etot(), Q: rm.led.Q - Q0, dE: rm.Etot() - E0 };
}

/** 回転が並進に追いつく時間: 周期の箱(壁なし)・並進と回転を T へ掛け直し → 並進だけ √fT 倍 → tRun の時刻の列(rec 步ごと) */
export function simRotLag(cfg) {
  const c = Object.assign({ thSteps: 4000, fT: 1.2, tRun: 100, rec: 10 }, cfg);
  const rm = makeRoom(Object.assign({}, c, { walls: false }), makeWall(c.T, Infinity));
  for (let j = 0; j < c.thSteps; j++) rm.step(c.T, false, c.T);
  const e0 = rm.en(); rm.scaleTrans(Math.sqrt(c.fT)); const e1 = rm.en();
  const n0c = rm.acc.nColl, nRun = Math.round(c.tRun / rm.c.dt), tr = []; let t = 0;
  const E0 = rm.Etot();
  for (let j = 0; j <= nRun; j++) { if (j % c.rec === 0) { const e = rm.en(); tr.push([+t.toFixed(4), e.Er / (1.5 * e.T), e.T, e.Er]); } if (j < nRun) { rm.step(null, false); t += rm.c.dt; } }
  const nC = rm.acc.nColl - n0c, tauC = rm.N * t / (2 * nC);
  return { N: rm.N, n0: rm.c.n0, T: c.T, fT: c.fT, ratio0: e0.Er / (1.5 * e0.T), ratioKick: e1.Er / (1.5 * e1.T), track: tr, tRun: t, nColl: nC, tauC, ledgerRel: (rm.Etot() - E0) / Math.abs(E0), sigEncMean: rm.sigEncMean() };
}
/** 指数の当て: δ(t) = δ₀ e^{−t/τ}(δ = 平らな所 − 比)。平らな所は、後ろ半分の平均。ln δ の重みなしの直線(δ が δ₀ の 1/10 を割るまで) */
export function fitTau(track, iCol = 1) {
  const n = track.length, tail = track.slice(Math.floor(n / 2)), flat = tail.reduce((x, q) => x + q[iCol], 0) / tail.length;
  const d0 = flat - track[0][iCol]; let sx = 0, sy = 0, sxx = 0, sxy = 0, m = 0;
  for (const q of track) { const d = (flat - q[iCol]) / d0; if (!(d > 0.1)) break; const y = Math.log(d); sx += q[0]; sy += y; sxx += q[0] * q[0]; sxy += q[0] * y; m++; }
  const b = (m * sxy - sx * sy) / (m * sxx - sx * sx);
  return { flat, d0, tau: -1 / b, m };
}
