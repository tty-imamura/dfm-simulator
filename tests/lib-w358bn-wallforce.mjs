// 第361便e(探索の lib): 濃い側の圧縮の箱で、動く壁が受ける力積と、止まった壁が受ける力積を、分けて数える口。診断だけ —— 判定に使わない(記録)。
//   箱の作りは tests/lib-w358bl-box96.mjs の simSqueeze と同じ(makeSys・mkRnd・VW.DECL は、その lib の口を import する)。
//   simSqueeze の壁の跳ね返しは関数の中に閉じているので、段の回しの本体だけをここに写し、壁ごとの力積・当たりの数・気体の運動量の足し場を足した
//   (乱数・步の順・窓・帳簿は同じ —— 零試験 z1 で、同じ引数の simSqueeze と bit で比べる)。tests/lib-w358bm-slow.mjs の口(COND・種・形・壁の分の式・wOf)を借りる。
//
// ■ 走行の前に固定(最初の走行の前にコミットする —— 動かさない)
// (C) 条件: tests/lib-w358bm-slow.mjs の COND のまま —— He・粒 216・密度 0.05 → 0.1(fac 0.5)・dt 0.001・掛け直し 4000 步・落ち着き 20・窓 80(前後)・熱を逃がさない。
// (G) 組の表(GROUPS_W —— 替えるのは、形・壁の速さ・種だけ):
//     W1 形 P(押し返し 9 乗 + 引き合い 6 乗)・壁 0.0025・SEEDS_NEW 8 本(回し直しの線の組と同じ種・同じ条件 —— T の倍率が記録の数と bit で同じ、を見る)
//     W2 形 P・壁 0.01・SEEDS_OLD 8 本(最初の線の組と同じ)
//     W3 形 P・壁 0.005・SEEDS_NEW 8 本(記録の組と同じ)
//     W4 形 P・壁 0.02 と 0.04・SEEDS_NEW の先頭 4 本ずつ(速い側 —— 新しい走行)
//     W5 形 Q(押し返し 12 乗 + これまでの引き合い)・壁 0.01・SEEDS_OLD 8 本(形で変わるか —— 時間が在れば)
//     減らす順(時間の上限に届かないとき): W5 → W4 の 0.04 → W3。W1・W2 は落とさない。
// (R) 主の見る列 ρ: 圧縮の段(comp)の間に、動く壁(x > X)が受けた力積 J_mov と、止まった壁(x < 0)が受けた力積 J_stat(同じ面積 L0²・同じ時間)から
//     ρ = J_mov ÷ J_stat − 1。種ごとに 1 つ・組の平均 ± 標本の誤差(種の標準偏差 ÷ √本数)。
// (D) 比べる 2 つの数(式で固定):
//     (ア)薄い極限の式 δ_fm: wallRatio(u, T) − 1(tests/lib-w358bm-slow.mjs の閉じた形 —— 壁の前の気体が、止まった壁の前と同じ密さ・同じ温度で、壁と一緒に動かない)。
//         T = 圧縮の始めの T(窓 W0 の運動の温度)での数 δ_s・終わりの T(窓 W1)での数 δ_e・その真ん中 δ_fm = (δ_s + δ_e) ÷ 2。1 次の式 wallDelta1 の同じ 3 つも添える。
//     (イ)0(壁の前の気体が、壁と一緒に動く極限 —— u の 1 次で、動く壁と止まった壁の押しが同じ)。
//     z_ア = (ρ の平均 − δ_fm の組の平均) ÷ 標本の誤差・z_イ = ρ の平均 ÷ 標本の誤差(組ごと)。
// (W) 帳簿の側の列 ω = W ÷ W_B − 1: W = 箱の ledger.W(動く壁 1 枚が気体にした仕事 —— 圧縮の段だけが 0 でない)・
//     W_B = N T₀ × wOf(0, form, { Ts: 始めの T }).W(ゆっくりの極限の、押しの外れの 1 次の式の道の仕事 —— tests/lib-w358bm-slow.mjs の wOf と同じ作り)。
//     添える: 同じ道で δ を 1 次の式で積んだ ω_fm = wOf(u).W ÷ wOf(0).W − 1(薄い極限の式が見込む ω)。
// (A) 添える数: 圧縮の段の壁ごとの当たりの数・λ ÷ X(λ = 1 ÷ (√2 π σ₀² n)・σ₀ = sigma0(form)・始め n 0.05・X = L0/終わり n 0.1・X = L0 ÷ 2)・
//     気体の x 向きの運動量の、圧縮の段の始めと終わりの数(P0・P1)。
// (Z) 零試験(門は走行の前に固定): z1 simSqueezeW と同じ引数の simSqueeze で、T の倍率・ledger.W・ledger.rel・窓 W1 の運動の温度が bit で同じ(短い箱 —— 粒 64・壁 0.04)/
//     z2 J_mov + J_stat(全部の段)= Jsum の増分(相対 1e-9)/z3 止まった窓(W0・W1)の J_mov ÷ J_stat − 1(記録 —— 種の散りの内かを、走行の数から書く)/
//     z4 wallRatio と wallRatioNum(相対 1e-6)/z5 ぶつかり合いの無い箱(作れるなら —— E = C = 0 に相当する形)/
//     z6 運動量の帳簿: 圧縮の段の J_stat − J_mov = P1 − P0(気体の運動量の変わり —— 対の力は向きが逆で同じ大きさ。相対 J_stat の 1e-9)。
// 言わないこと: 「壁の分の式で、外れの訳がついた」「前提が確かめられた」「式が正しい/誤り」。書くのは ρ・ω・2 つの極限の数と、何倍離れているか、だけ。
export const LIB_VERSION = 'w358bn-wallforce-lib-1';
import * as L from './lib-w358bl-box96.mjs';
import * as S from './lib-w358bm-slow.mjs';
export { L, S };
const VW = L.VW;
export const T0 = L.T0;

export const GROUPS_W = Object.freeze([
  { g: 'W1', form: 'P', vws: [0.0025], seeds: 'new', nSeeds: 8, role: '回し直しの線の組と同じ種・同じ条件(T の倍率が記録の数と bit で同じ、を見る)', rec: 'SQ-P-v0025-new' },
  { g: 'W2', form: 'P', vws: [0.01], seeds: 'old', nSeeds: 8, role: '最初の線の組と同じ', rec: 'SQ-P-v010-old' },
  { g: 'W3', form: 'P', vws: [0.005], seeds: 'new', nSeeds: 8, role: '記録の組と同じ', rec: 'SQ-P-v005-new' },
  { g: 'W4', form: 'P', vws: [0.02, 0.04], seeds: 'new', nSeeds: 4, role: '速い側(新しい走行)', rec: null },
  { g: 'W5', form: 'Q', vws: [0.01], seeds: 'old', nSeeds: 8, role: '形で変わるか(時間が在れば)', rec: 'SQ-Q-v010-old' }]);
export const DROP_ORDER = Object.freeze(['W5', 'W4@0.04', 'W3']);
export const GATE = Object.freeze({ z2: 1e-9, z4: 1e-6, z6: 1e-9 });
export const formOf = (f) => (f === 'P' ? S.formP() : S.formQ());
export const seedsOf = (gr) => (gr.seeds === 'new' ? S.SEEDS_NEW : S.SEEDS_OLD).slice(0, gr.nSeeds);

/** simSqueeze(tests/lib-w358bl-box96.mjs)と同じ作りで、壁の力積を止まった壁/動く壁に分けて、段ごとに返す */
export function simSqueezeW(cfg, form) {
  const c = Object.assign({ kind: 'M', N: 216, n0: 0.0125, T: T0, dt: 0.002, k: 0, thSteps: 2000, tRelax0: 50, tW0: 200, vw: 0.01, fac: 0.5, tRelax1: 50, tW1: 200, heat: false, tHeat: 150, tW2: 100, every: 500 }, cfg);
  const sys = L.makeSys(Object.assign({}, c, { slab: true }), form), N = c.N, L0 = sys.L0, dt = c.dt, St = sys.St, M = sys.M;
  const nOf = (t) => Math.round(t / dt), Xend = c.fac * L0, nComp = nOf((L0 - Xend) / c.vw);
  const ph = [['th', c.thSteps], ['relax0', nOf(c.tRelax0)], ['W0', nOf(c.tW0)], ['comp', nComp], ['relax1', nOf(c.tRelax1)], ['W1', nOf(c.tW1)]];
  if (c.heat) ph.push(['heat', nOf(c.tHeat)], ['W2', nOf(c.tW2)]);
  let Xw = L0, vWall = 0, thermal = false, Wsum = 0, Qsum = 0, Jsum = 0, nHit = 0, E0p = null; const rnd = L.mkRnd(918273 + 104729 * c.k + N), tr = [], win = {};
  let Jst = 0, Jmv = 0, hSt = 0, hMv = 0; // 足した足し場(状態を変えない)
  const walls = () => { const Rr = St.R, Vv = St.V;
    for (let i = 0; i < N; i++) { const x = Rr[3 * i], vx = Vv[3 * i];
      if (x < 0 && vx < 0) { nHit++; hSt++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vn - vx); Jst += M * (vn - vx); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { Vv[3 * i] = -vx; Jsum += -2 * M * vx; Jst += -2 * M * vx; } }
      else if (x > Xw && vx > vWall) { nHit++; hMv++;
        if (thermal) { const sd = Math.sqrt(c.T / M), ke0 = 0.5 * M * (vx * vx + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2), vn = -sd * Math.sqrt(-2 * Math.log(rnd.rnd() + 1e-300)); Vv[3 * i] = vn; Vv[3 * i + 1] = sd * rnd.gauss(); Vv[3 * i + 2] = sd * rnd.gauss(); Jsum += M * (vx - vn); Jmv += M * (vx - vn); Qsum += ke0 - 0.5 * M * (vn * vn + Vv[3 * i + 1] ** 2 + Vv[3 * i + 2] ** 2); }
        else { const v1 = 2 * vWall - vx; Jsum += M * (vx - v1); Jmv += M * (vx - v1); Wsum += 0.5 * M * (v1 * v1 - vx * vx); Vv[3 * i] = v1; } } } };
  const pxTot = () => { let p = 0; for (let i = 0; i < N; i++) p += St.V[3 * i]; return M * p; };
  let st = 0, tNow = 0; const wall = {};
  for (const [name, nSt] of ph) {
    const isW = name[0] === 'W', w0 = { J: Jsum, hits: nHit, t: tNow }, sm = { T: 0, U: 0, Ur: 0, Ua: 0, E: 0, n: 0, Fv: 0, Er: 0, pcm: 0, pcm2: 0 };
    const b0 = { Jst, Jmv, hSt, hMv, J: Jsum, P0: pxTot(), X0: Xw };
    vWall = name === 'comp' ? -c.vw : 0; if (name === 'heat') thermal = true;
    if (name === 'relax0' && E0p === null) { E0p = sys.Etot(); Wsum = 0; Qsum = 0; }
    for (let j = 0; j < nSt; j++, st++) {
      if (st % c.every === 0) { let px = 0; for (let i = 0; i < N; i++) px += St.V[3 * i]; tr.push([+tNow.toFixed(3), name, sys.Tk(), sys.fr.U / N, Xw, Wsum, Qsum, px / N, sys.er() / N]); }
      if (name === 'th' && st % VW.DECL.thEvery === 0 && st > 0) { if (sys.isH) sys.rescale(c.T); else { const T = 2 * sys.et() / (3 * N), f = Math.sqrt(c.T / T); for (let i = 0; i < 3 * N; i++) St.V[i] *= f; } }
      sys.kick(0.5 * dt); sys.drift(0.5 * dt);
      { const Xe = name === 'comp' && j === nSt - 1 ? Xend : Xw + vWall * dt; Xw = 0.5 * (Xw + Xe); walls(); Xw = Xe; }
      sys.drift(0.5 * dt); sys.force(); sys.kick(0.5 * dt); tNow += dt;
      if (isW && st % 10 === 0) { const ek = sys.et(), fr = sys.fr; let px = 0; for (let i = 0; i < N; i++) px += St.V[3 * i]; px /= N;
        sm.T += 2 * ek / (3 * N); sm.U += fr.U; sm.Ur += fr.Ur; sm.Ua += fr.Ua; sm.E += ek + sys.er() + fr.U; sm.Fv += fr.vir; sm.Er += sys.er() / N; sm.pcm += px; sm.pcm2 += px * px; sm.n++; }
    }
    wall[name] = { Jst: Jst - b0.Jst, Jmv: Jmv - b0.Jmv, hSt: hSt - b0.hSt, hMv: hMv - b0.hMv, dJ: Jsum - b0.J, P0: b0.P0, P1: pxTot(), X0: b0.X0, X1: Xw, t: nSt * dt, A: L0 * L0 };
    if (isW) { const tw = tNow - w0.t, Vol = Xw * L0 * L0, p = (Jsum - w0.J) / (2 * L0 * L0 * tw), Tk = sm.T / sm.n, pVir = N * Tk / Vol + sm.Fv / sm.n / (3 * Vol);
      win[name] = { t0: w0.t, tw, X: Xw, V: Vol, n: N / Vol, Tkin: Tk, pVir, Zvir: pVir * Vol / (N * Tk), U: sm.U / sm.n, Ur: sm.Ur / sm.n, Ua: sm.Ua / sm.n, E: sm.E / sm.n, Er: sm.Er / sm.n, rotRatio: sys.isH ? (sm.Er / sm.n) / (1.5 * Tk) : null,
        p, Tp: p * Vol / N, Z: p * Vol / (N * Tk), hits: nHit - w0.hits, vcmRms: Math.sqrt(sm.pcm2 / sm.n), vcmMean: sm.pcm / sm.n }; }
  }
  const E1 = sys.Etot(), ledger = { dE: E1 - E0p, W: Wsum, Q: Qsum, rel: (E1 - E0p - (Wsum - Qsum)) / Math.abs(E0p) };
  return { kind: c.kind, N, n0: c.n0, L0, T0: c.T, form, dt, vw: c.vw, k: c.k, phases: ph, win, ledger, track: tr, nBuild: sys.nl.nBuild,
    Tratio: win.W1 ? win.W1.Tkin / win.W0.Tkin : null, pRatioVir: win.W1 ? win.W1.pVir / win.W0.pVir : null, wall, Jsum };
}

/** 走行 1 本(tests/lib-w358bm-slow.mjs の runOne と同じ引数の組み —— 箱の口だけが simSqueezeW)*/
export function runOneW(form, o) {
  const c = Object.assign({}, S.COND, o), N = c.N, n0 = c.n0;
  const cfg = { kind: 'M', N, n0, dt: c.dt, k: c.k, vw: c.vw, heat: false, thSteps: c.th, tRelax0: c.r0, tW0: c.w0, tRelax1: c.r1, tW1: c.w1, tHeat: 150, tW2: 100 };
  if (c.fac != null) cfg.fac = c.fac;
  const r = simSqueezeW(cfg, form);
  return { r, row: rowOf(r, form) };
}

/* ───────── 純関数(記録の行から数え直せる)───────── */
export const rhoOf = (w) => w.Jmv / w.Jst - 1;
/** (ア)薄い極限の式 —— 始め・終わり・真ん中(閉じた形と 1 次の式)*/
export function deltaFm(u, Ts, Te) {
  const s = S.wallRatio(u, Ts) - 1, e = S.wallRatio(u, Te) - 1, s1 = S.wallDelta1(u, Ts), e1 = S.wallDelta1(u, Te);
  return { s, e, mid: 0.5 * (s + e), s1, e1, mid1: 0.5 * (s1 + e1) };
}
/** ω と、薄い極限の式が見込む ω_fm(W は箱の ledger.W —— 全体の数)*/
export function omegaOf(W, form, u, Ts, N, o = {}) {
  const Bf = o.Bf ?? L.BpolyBox(form).f, z = S.wOf(0, form, { Bf, Ts }), a = S.wOf(u, form, { Bf, Ts }), WB = N * T0 * z.W;
  return { W, WB, omega: W / WB - 1, omegaFm: a.W / z.W - 1 };
}
/** λ ÷ X(始め・終わり)*/
export function lamX(form, n0, fac, L0) {
  const s0 = L.sigma0(form), lam = (n) => 1 / (Math.SQRT2 * Math.PI * s0 * s0 * n);
  return { sigma0: s0, start: lam(n0) / L0, end: lam(n0 / fac) / (fac * L0) };
}
/** 箱の結果から、記録の 1 行を作る */
export function rowOf(r, form, o = {}) {
  const cp = r.wall.comp, Ts = r.win.W0.Tkin, Te = r.win.W1.Tkin, d = deltaFm(r.vw, Ts, Te), om = omegaOf(r.ledger.W, form, r.vw, Ts, r.N, o), lx = lamX(form, r.n0, 0.5, r.L0);
  const wins = {}; for (const k of ['W0', 'W1']) { const w = r.wall[k]; wins[k] = { Jst: w.Jst, Jmv: w.Jmv, hSt: w.hSt, hMv: w.hMv, rho: rhoOf(w) }; }
  const sumAll = Object.values(r.wall).reduce((a, w) => a + w.Jst + w.Jmv, 0), dJall = Object.values(r.wall).reduce((a, w) => a + w.dJ, 0);
  return { k: r.k, vw: r.vw, Ts: Ts / T0, Te: Te / T0, Tratio: r.Tratio, W: r.ledger.W, ledger: r.ledger, comp: { Jst: cp.Jst, Jmv: cp.Jmv, hSt: cp.hSt, hMv: cp.hMv, P0: cp.P0, P1: cp.P1, t: cp.t, A: cp.A },
    rho: rhoOf(cp), delta: d, omega: om.omega, omegaFm: om.omegaFm, WB: om.WB, lamX: lx, wins,
    z2: Math.abs(sumAll - r.Jsum) / Math.abs(r.Jsum), z2phase: Math.abs(dJall - r.Jsum) / Math.abs(r.Jsum), z6: Math.abs((cp.Jst - cp.Jmv) - (cp.P1 - cp.P0)) / Math.abs(cp.Jst) };
}
const msd = (v) => { const n = v.length, m = v.reduce((a, b) => a + b, 0) / n, sd = n > 1 ? Math.sqrt(v.reduce((a, b) => a + (b - m) ** 2, 0) / (n - 1)) : NaN; return { m, sd, se: sd / Math.sqrt(n), n }; };
export { msd };
/** 組の数(行の配列から)*/
export function groupOf(rows) {
  const rho = msd(rows.map((q) => q.rho)), dm = msd(rows.map((q) => q.delta.mid)), ds = msd(rows.map((q) => q.delta.s)), de = msd(rows.map((q) => q.delta.e)), d1 = msd(rows.map((q) => q.delta.mid1));
  const om = msd(rows.map((q) => q.omega)), omf = msd(rows.map((q) => q.omegaFm));
  return { n: rows.length, rho, deltaS: ds.m, deltaE: de.m, deltaMid: dm.m, delta1Mid: d1.m, zA: (rho.m - dm.m) / rho.se, zI: rho.m / rho.se, omega: om, omegaFm: omf.m,
    rhoW0: msd(rows.map((q) => q.wins.W0.rho)), rhoW1: msd(rows.map((q) => q.wins.W1.rho)), hitsSt: msd(rows.map((q) => q.comp.hSt)).m, hitsMv: msd(rows.map((q) => q.comp.hMv)).m,
    lamXs: rows[0].lamX.start, lamXe: rows[0].lamX.end, Tratio: msd(rows.map((q) => q.Tratio)), z2max: Math.max(...rows.map((q) => q.z2)), z6max: Math.max(...rows.map((q) => q.z6)), ledgerMax: Math.max(...rows.map((q) => Math.abs(q.ledger.rel))) };
}
