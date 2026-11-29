// 第359便aw(前倒し —— 論文 5 の探索の第 36 ラウンドの版): **線 x = p(1/2 − s)= 1/6 の 2 つの端 (1/3, 1)・(0, 1/3) を、同じ重さで確かめる**
//   前の版の lib(tests/lib-w358av-line.mjs・tests/lib-w358au-spin32.mjs・tests/lib-w358ar-pairE.mjs ほか)を import して口を借り、本文は変えない。診断だけ。
//
// ■ 式の 1 枚(走行の前に書いた)
// (R) 乱数の口: 押しの外れ B = B_配置(σ_ref)+ dB。
//     B_配置 = VW.B2H(T, tab, ε)—— 向きの表 tab(K 8000・nR 480・**種 2 で固定**)の配置の積分。走行の種に依らない(すべての走行が同じ表を共有する)。
//     dB = dB_散 + dB_束(E.B2kinAtt の sRef の口 —— 同じ標本で σ(g_E) と σ_ref の軌道の差)。乱数の列は **1 本**: mkRnd(70001 + 131 × 種)(線形合同・法 2³²・a 1664525・c 1013904223)。
//       ① 散る対(nS 個): 1 個につき rnd 2(相対の速さ)+ 24(2 つの分子の向き 3 正規 + 回転 3 正規 —— 正規 1 つに rnd 2)+ 2(当たりの径・角)= 28 引き。
//       ② 束ねられた対(nSb 個・①の後に同じ列で続けて): 1 個につき 1(R)+ 6(向き)+ 24(分子の向きと回転)+ 6(相対の運動量)= 37 引き。
//       1 倍(1.2 万 + 6 万)で 2,556,000 引き・4 倍で 10,224,000 引き。周期 2³² = 4,294,967,296(c 奇数・a ≡ 1 (mod 4) —— 全周期)。
//     温度を替えても、同じ種なら同じ乱数(g は √T で伸びる)—— 温度の間で標本を共有する。当て直し(solve2)も種 31 で、的の温度の B を数える。
// (E) 1 走行の標本の誤差: err = √(err_散² + err_束²)・err_散 = (ḡ ÷ 6T) sd(v − v_ref) ÷ √nS(標本が独り立ちのときの式)。
// (D) 種の列の重なり: 種 a・b の列の始めの状態の、周期の上の隔たり k(x_k(a) = x_0(b) となる最小の k ≥ 0)を、列を歩いて数える。
//     k が 1 走行の引きの数より小さいと、2 つの走行は標本の大部分を共有する(独り立ちでない)。
//     法 2³² の線形合同では、始めの状態の差 δ の 2 つの列の差は d_n = δ a^n (mod 2³²)—— 種の差に依り、始めの状態に依らない。
// (G) 種の散り: 互いに遠い種 8 つ(走行の前に固定 —— SEEDS8)で、標本 1 倍の B(50 K)を数え、標準偏差を、1 走行の err と比べる(係数 2 の内か)。
// ■ lib-2(T1 の後・項 2・3 の走行の前に足した —— lib-1 の口は変えていない。T1 の正本は lib-1)
// (V) 時を逆にする試験(孤立の対): 前の版の E.pairRevE の写し。違いは σ の口(cfg.sigFn(ta, tb, g) —— 渡さなければ前の版と同じ口)だけ。1 步(stepE)・帳簿の写しも同じ式・同じ順。
//     零試験: 口を渡さなければ E.pairRevE と bit で同じ。
// (W) 違う種の対の σ(線の上の点 (s, p) へ延ばした「決まり」—— **この枝で置いた延ばし方の候補**): 前の版の 'rule' は (イ) の (A u)_{i←j} = A_i u_i (A_i/A_j) √(m_j/m_i) を
//     2 つの向きで平均して σ = (A u)_x/g · ln(D_s/σ) の根。点 (s, p) では、同じ種の A_eff = A (u/g)^p に合わせて、A_eff,x = ½ Σ_{向き} A_i (A_i/A_j) (u_i √(m_j/m_i) / g)^p(u_i は s の口)。
//     s 1/2・p 1・A_X = κ R_X で前の版の 'rule' に戻る(零試験)。比べ 'am' = ½(σ_HH(g) + σ_MM(g))(同じ g で)。下の端は 2 つの種の下の端の平均。
// (X) 混ぜた箱: 前の版の E.simMixE2 の写し。違いは 3 つの σ の口(cfg.sHH・sMM・sX —— 渡さなければ前の版と同じ口)だけ。零試験: 口を渡さなければ bit で同じ(短い走行)。
// (D) lib-3(項 5 の走行の前に足した): 自己拡散 × 密度 ÷ 粘性 —— 前の版の S.etaKin の写しに Q⁽¹⁾ の帳簿を足した etaDiffKin(下の注)。lib-1・lib-2 の口は変えていない。
export const LIB_VERSION = 'w358aw-ends-lib-3';
import * as E from './lib-w358ar-pairE.mjs';
import * as Q from './lib-w358aq-enc.mjs';
import * as VW from './lib-w358an-vdw.mjs';
import * as P from './lib-w358ap-r6.mjs';
import * as Li from './lib-w358i-diatom.mjs';
import * as L from './lib-w358at-soft.mjs';
import * as S from './lib-w358as-spinT.mjs';


export const LCG = Object.freeze({ a: 1664525, c: 1013904223, base: 70001, mul: 131 });
/** 押しの外れの積分(B2kinAtt)の、種から始めの状態 */
export const stateOf = (seed, base = LCG.base) => (base + LCG.mul * seed) >>> 0;
/** 互いに遠い種 8 つ(走行の前に固定) */
export const SEEDS8 = Object.freeze([1, 1009, 20011, 300007, 4000037, 50000017, 123456791, 987654323]);
/** 前の版で使った種 */
export const SEEDS_PREV = Object.freeze([31, 101, 102, 103]);
/** 1 走行の引きの数(読んだ口から): ① 28 × nS + ② 37 × nSb */
export const drawsOf = (nS, nSb) => 28 * nS + 37 * nSb;
/** 周期の上の隔たり: from から歩いて、targets のそれぞれに最初に当たる步の数(当たらなければ null)。maxSteps は既定で周期の全部 */
export function lagScan(from, targets, maxSteps = 4294967296) {
  const T = targets.map((t) => t >>> 0), flag = new Uint8Array(65536); for (const t of T) flag[t & 0xffff] = 1;
  const out = T.map(() => null); let left = T.length, st = from >>> 0;
  for (let k = 0; k < maxSteps && left > 0; k++) {
    if (flag[st & 0xffff]) for (let i = 0; i < T.length; i++) if (out[i] === null && T[i] === st) { out[i] = k; left--; }
    st = (Math.imul(st, LCG.a) + LCG.c) >>> 0;
  }
  return out;
}
/** 円の上の、2 つの隔たりの小さい方(前と後ろ) */
export const circDist = (k, P = 4294967296) => (k == null ? null : Math.min(k, P - k));
export function meanSd(xs) { const n = xs.length, m = xs.reduce((s, v) => s + v, 0) / n, v = xs.reduce((s, x) => s + (x - m) ** 2, 0) / (n - 1); return { n, mean: m, sd: Math.sqrt(v), se: Math.sqrt(v / n) }; }

/* ───────── (V)(X) の 1 步 —— 前の版の stepE の写し ───────── */
function stepE(S0, co, acc, h, fo, st) {
  const N = S0.N, kickG = (hh) => { for (let i = 0; i < N; i++) for (let a = 0; a < 3; a++) { S0.V[3 * i + a] += hh * fo.F[3 * i + a] / S0.Mi[i]; if (!S0.typ[i]) S0.w[3 * i + a] += hh * fo.Tq[3 * i + a] / S0.Ii[i]; } };
  if (fo.on) kickG(0.5 * h);
  Li.freeMove(S0, 0.5 * h); Li.wrap(S0, co.per); co.stamp = st; E.collideE(S0, co, acc); Li.freeMove(S0, 0.5 * h); Li.wrap(S0, co.per);
  if (fo.on) { fo.r = Q.forceG(S0, fo.epsOf, fo.rc, co.per, fo.F, fo.Tq); kickG(0.5 * h); }
}
const energiesG = (S0) => { let et = 0, er = 0; for (let j = 0; j < 3 * S0.N; j++) { const i = (j / 3) | 0; et += 0.5 * S0.Mi[i] * S0.V[j] * S0.V[j]; if (!S0.typ[i]) er += 0.5 * S0.Ii[i] * S0.w[j] * S0.w[j]; } return { et, er }; };

/** (V) 時を逆にする(孤立の対)—— E.pairRevE の写し + σ の口 cfg.sigFn */
export function pairRevSP(cfg) {
  const c = Object.assign({ pair: [0, 0], rule: 'cmE', eps: [0.1798, 0.1], rc: P.RC, d: 0.28, T: 1, g: null, b: 0.4, Z0: 4.2, steps: 1200, h: 0.004, seed: 1, A: [0.7, 1 / Math.log(Q.DS)], sig0: 1, spin: 'S1', TB: [1, 1], Ds: Q.DS, bound: 'top', wScale: 1, sigFn: null }, cfg);
  const S0 = Q.makeMixed(c.pair, { d: c.d }), rn = Q.mkRnd(4242 + 17 * c.seed), per = [Infinity, Infinity, Infinity];
  for (let i = 0; i < 2; i++) { let x = rn.gauss(), y = rn.gauss(), z = rn.gauss(), m = Math.hypot(x, y, z); S0.n[3 * i] = x / m; S0.n[3 * i + 1] = y / m; S0.n[3 * i + 2] = z / m;
    if (!S0.typ[i]) { let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S0.n[3 * i] + by * S0.n[3 * i + 1] + bz * S0.n[3 * i + 2]; bx -= pr * S0.n[3 * i]; by -= pr * S0.n[3 * i + 1]; bz -= pr * S0.n[3 * i + 2]; const sc = c.wScale * Math.sqrt(c.T / S0.Ii[i]); S0.w[3 * i] = sc * bx; S0.w[3 * i + 1] = sc * by; S0.w[3 * i + 2] = sc * bz; } }
  const MA = S0.Mi[0], MB = S0.Mi[1], Mt = MA + MB, mu = MA * MB / Mt, g = c.g ?? Math.sqrt(3 * c.T / mu);
  S0.R[3 * 1] = c.b; S0.R[3 * 1 + 2] = c.Z0; S0.V[2] = (MB / Mt) * g; S0.V[3 + 2] = -(MA / Mt) * g;
  const kindOf = (t) => (t ? 'M' : 'H'), uOf = (t) => Q.uSpin(kindOf(t), c.T, c.spin, c.TB[t]);
  const sigFn = c.sigFn ?? ((ta, tb, gg) => { if (ta === tb) return Q.sigOf(gg, c.A[ta], uOf(ta), c.Ds); return 0.5 * (Q.sigOf(gg, c.A[ta], uOf(ta), c.Ds) + Q.sigOf(gg, c.A[tb], uOf(tb), c.Ds)); });
  const epsOf = (ta, tb) => (ta === tb ? c.eps[ta] : Math.sqrt(c.eps[0] * c.eps[1]));
  const co = { rule: c.rule, sig0: c.sig0, Dmax: (c.rule === 'const' ? c.sig0 : c.Ds) * 1.0000001, per, mem: new Map(), stamp: 0, sigFn, eps: 1, epsOf, rc: c.rc, Ds: c.Ds, bound: c.bound };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, fo = { on: c.eps[0] > 0 || c.eps[1] > 0, F: new Float64Array(6), Tq: new Float64Array(6), epsOf, rc: c.rc, r: null };
  if (fo.on) fo.r = Q.forceG(S0, epsOf, c.rc, per, fo.F, fo.Tq);
  const R0 = Float64Array.from(S0.R), n0 = Float64Array.from(S0.n), V0 = Float64Array.from(S0.V), w0 = Float64Array.from(S0.w);
  const Etot = () => { const e = energiesG(S0); return e.et + e.er + (fo.on ? fo.r.U : 0); }, E0 = Etot();
  let st = 0; for (let i = 0; i < c.steps; i++) stepE(S0, co, acc, c.h, fo, st++);
  const nCollF = acc.nColl, memMid = co.mem.size, Rmid = Math.hypot(S0.R[3] - S0.R[0], S0.R[4] - S0.R[1], S0.R[5] - S0.R[2]), Emid = Etot(), nEncF = acc.nEnc, sEncF = acc.sEnc;
  for (let j = 0; j < 6; j++) { S0.V[j] = -S0.V[j]; S0.w[j] = -S0.w[j]; }
  for (let i = 0; i < c.steps; i++) stepE(S0, co, acc, c.h, fo, st++);
  let dR = 0, dn = 0, dV = 0; for (let j = 0; j < 6; j++) { dR = Math.max(dR, Math.abs(S0.R[j] - R0[j])); dn = Math.max(dn, Math.abs(S0.n[j] - n0[j])); dV = Math.max(dV, Math.abs(-S0.V[j] - V0[j]), Math.abs(-S0.w[j] - w0[j]) * (S0.typ[(j / 3) | 0] ? 0 : 1)); }
  return { pair: c.pair, rule: c.rule, eps: c.eps, b: c.b, Z0: c.Z0, g, E0, nCollF, nCollB: acc.nColl - nCollF, nEncF, nEncB: acc.nEnc - nEncF, sigF: nEncF ? sEncF / nEncF : null, nBound: acc.nBound, memAtTurn: memMid, Rturn: Rmid, dR, dn, dV, dE: (Emid - E0) / Math.abs(E0) };
}

/** (W) 点 (s, p) の σ の口: 同じ種(sigFnD と同じ式)と、違う種('rule' の延ばし方の候補・'am')。fH・fM = { A } 。T は器の単位 */
export const MASS = Object.freeze({ H: VW.DECL.mAtom, M: VW.DECL.mHe });
export function sigSet(C, T, s, p, AH, AM, Ds = 2.5) {
  const uH = S.uSpinS('H', T, s, C.TB('H')), uM = S.uSpinS('M', T, s, C.TB('M')), sLoH = 0.5 * Q.sigRef(AH, Ds), sLoM = 0.5 * Q.sigRef(AM, Ds), sLoX = 0.5 * (sLoH + sLoM);
  const sHH = (g) => L.sigP(g, AH, uH, sLoH, p, Ds), sMM = (g) => L.sigP(g, AM, uM, sLoM, p, Ds);
  const kHM = AH * (AH / AM), kMH = AM * (AM / AH), vHM = uH * Math.sqrt(MASS.M / MASS.H), vMH = uM * Math.sqrt(MASS.H / MASS.M);
  const root = (Ae) => { let lo = 1e-12, hi = Ds; for (let it = 0; it < 60; it++) { const m = 0.5 * (lo + hi); if (m - Ae * Math.log(Ds / m) > 0) hi = m; else lo = m; } return 0.5 * (lo + hi); };
  const sXrule = (g) => { if (!(g > 0)) return Ds; const Ae = 0.5 * (kHM * Math.pow(vHM / g, p) + kMH * Math.pow(vMH / g, p)); return Math.max(sLoX, root(Ae)); };
  const sXam = (g) => 0.5 * (sHH(g) + sMM(g));
  return { uH, uM, sLoH, sLoM, sLoX, sHH, sMM, sXrule, sXam, AuX: 0.5 * (kHM * vHM + kMH * vMH) };
}

/** (X) 混ぜた箱 —— E.simMixE2 の写し + σ の口 cfg.sHH・sMM・sX */
export function simMixSP(cfg) {
  const c = Object.assign({ NH: 54, NM: 54, n: 0.02, T: 1, d: 0.28, eH: 0.18, eM: 0.1, rc: P.RC, k: 0, steps: 30000, warm: 10000, thUntil: 4000, dt: 0.008, every: 1000, kappa: 1.28, AH: 1.08, sLoH: 0.5, sLoM: 0.54, cross: 'rule', Ds: Q.DS, rule: 'cmE', bound: 'top', sHH: null, sMM: null, sX: null }, cfg);
  const N = c.NH + c.NM, Lb = Math.cbrt(N / c.n), per = [Lb, Lb, Lb], S1 = Li.makeState(N, Lb, { d: c.d, T: c.T, Tr: c.T, k: c.k });
  const typ = []; for (let i = 0; i < N; i++) typ.push(Math.floor((i + 1) * c.NM / N) > Math.floor(i * c.NM / N) ? 1 : 0);
  const S0 = Q.makeMixed(typ, { d: c.d }); S0.R.set(S1.R); S0.V.set(S1.V); S0.n.set(S1.n); S0.w.set(S1.w);
  { const f = Math.sqrt(2 / VW.DECL.mHe); for (let i = 0; i < N; i++) if (typ[i]) for (let q = 0; q < 3; q++) { S0.V[3 * i + q] *= f; S0.w[3 * i + q] = 0; }
    const Pm = [0, 0, 0]; let Mt = 0; for (let i = 0; i < N; i++) { Mt += S0.Mi[i]; for (let q = 0; q < 3; q++) Pm[q] += S0.Mi[i] * S0.V[3 * i + q]; } for (let i = 0; i < N; i++) for (let q = 0; q < 3; q++) S0.V[3 * i + q] -= Pm[q] / Mt; }
  const uH = Q.uSpin('H', c.T), uM = Q.uSpin('M', c.T), rho = c.AH / c.kappa, au = Q.crossAu(c.T, c.kappa, rho), sLoX = 0.5 * (c.sLoH + c.sLoM);
  const sHH = c.sHH ?? ((g) => VW.sigEnc(g, uH, { Ds: c.Ds, A0: c.AH, sLo: c.sLoH })), sMM = c.sMM ?? ((g) => VW.sigEnc(g, uM, { Ds: c.Ds, A0: c.kappa, sLo: c.sLoM }));
  const sX = c.sX ?? (c.cross === 'am' ? (g) => 0.5 * (sHH(g) + sMM(g)) : (g) => VW.sigEnc(g, 1, { Ds: c.Ds, A0: au.mean, sLo: sLoX }));
  const stat = [[0, 0], [0, 0], [0, 0]];
  const sigFn = (ta, tb, g) => { const s = ta === tb ? (ta ? sMM(g) : sHH(g)) : sX(g), j = ta === tb ? (ta ? 1 : 0) : 2; stat[j][0] += s; stat[j][1]++; return s; };
  const epsOf = (ta, tb) => (ta === tb ? (ta ? c.eM : c.eH) : Math.sqrt(c.eH * c.eM));
  const co = { rule: c.rule, Dmax: c.Ds * 1.0000001, per, mem: new Map(), stamp: 0, sigFn, eps: 1, epsOf, rc: c.rc, Ds: c.Ds, bound: c.bound };
  const acc = { nColl: 0, vir: 0, nEnc: 0, sEnc: 0, nBound: 0 }, fo = { on: true, F: new Float64Array(3 * N), Tq: new Float64Array(3 * N), epsOf, rc: c.rc, r: null };
  fo.r = Q.forceG(S0, epsOf, c.rc, per, fo.F, fo.Tq);
  const tr = () => { let tH = 0, tM = 0, er = 0; for (let i = 0; i < N; i++) { let q = 0; for (let z = 0; z < 3; z++) q += 0.5 * S0.Mi[i] * S0.V[3 * i + z] ** 2; if (typ[i]) tM += q; else { tH += q; for (let z = 0; z < 3; z++) er += 0.5 * S0.Ii[i] * S0.w[3 * i + z] ** 2; } } return { TH: 2 * tH / (3 * c.NH), TM: 2 * tM / (3 * c.NM), Er: er / c.NH, T: 2 * (tH + tM) / (3 * N), Etot: tH + tM + er }; };
  let E0 = tr().Etot + fo.r.U, dEmax = 0; const sum = { T: 0, TH: 0, TM: 0, Er: 0, Fv: 0, n: 0 }, blocks = []; let vir0 = 0, t0 = 0, st0 = [];
  for (let st = 0; st <= c.steps; st++) {
    if (st === c.thUntil) { E0 = tr().Etot + fo.r.U; dEmax = 0; }
    if (st % c.every === 0 && st >= c.thUntil) dEmax = Math.max(dEmax, Math.abs(tr().Etot + fo.r.U - E0) / Math.abs(E0));
    if (st === c.warm) { vir0 = acc.vir; t0 = st * c.dt; st0 = stat.map((q) => q.slice()); }
    if (st >= c.warm && st % 10 === 0) { const e = tr(); sum.T += e.T; sum.TH += e.TH; sum.TM += e.TM; sum.Er += e.Er; sum.Fv += fo.r.vir; sum.n++; if (st % 4000 === 0) blocks.push(e.TH / e.TM); }
    if (st === c.steps) break;
    if (st < c.thUntil && st % VW.DECL.thEvery === 0 && st > 0) { const e = tr(), f = Math.sqrt(c.T / e.T), fw = e.Er > 0 ? Math.sqrt(c.T / e.Er) : f; for (let j = 0; j < 3 * N; j++) { S0.V[j] *= f; S0.w[j] *= fw; } }
    stepE(S0, co, acc, c.dt, fo, st);
  }
  const nw = sum.n, Tm = sum.T / nw, V = Lb ** 3, tw = c.steps * c.dt - t0, Pkin = N * Tm / V, Pcol = (acc.vir - vir0) / (3 * V * tw), Patt = sum.Fv / nw / (3 * V), Pt = Pkin + Pcol + Patt;
  const sig = stat.map((q, j) => (q[1] - st0[j][1] > 0 ? (q[0] - st0[j][0]) / (q[1] - st0[j][1]) : null));
  return { NH: c.NH, NM: c.NM, n: c.n, T0: c.T, cross: c.cross, rule: c.rule, T: Tm, TH: sum.TH / nw, TM: sum.TM / nw, THoverTM: (sum.TH / nw) / (sum.TM / nw), Er: sum.Er / nw, ratio: (sum.Er / nw) / (1.5 * sum.TH / nw), P: Pt, Z: Pt / (c.n * Tm), sigHH: sig[0], sigMM: sig[1], sigHM: sig[2], au, dEmax, blocks, boundFrac: acc.nEnc ? acc.nBound / acc.nEnc : null };
}

/* ───────── (D) 自己拡散 × 密度 ÷ 粘性 —— 前の版の S.etaKin の写し(運動・乱数の順は同じ)+ Q⁽¹⁾ の帳簿だけ足した ─────────
 * 第 1 近似: η = 5T/(8 Ω⁽²²⁾)・n D = 3T/(16 μ Ω⁽¹¹⁾)・Ω⁽ˡˢ⁾ = √(T/2πμ) ∫ e^{−γ²} γ^{2s+3} Q⁽ˡ⁾ dγ・Q⁽¹⁾ = 2π ∫ (1 − g·g′/g²) b db。
 * 同じ種で μ = m/2 → ρD/η = (3/5) Ω⁽²²⁾/Ω⁽¹¹⁾(固い球で 6/5)。零試験: η が S.etaKin と bit で同じ・σ 定数・引き合い 0 で ρD/η が 6/5 に誤差の内で。束ねられた対は数えない(前の版の宣言のまま)。 */
const cr = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export function etaDiffKin(T, kind, o = {}) {
  const isH = kind === 'H', d = isH ? (o.d ?? 0.28) : 0, eps = o.eps ?? 0.1, rc = o.rc ?? P.RC, nS = o.nS ?? 4000, cH = o.cH ?? 0.004, cF = o.cF ?? 0.02, sFn = o.sFn, nBlk = o.nBlk ?? 10, pIn = o.pIn ?? 0.75;
  const mA = VW.DECL.mAtom, M = isH ? 2 * mA : VW.DECL.mHe, I = isH ? 0.5 * mA * d * d : 0, mu = M / 2, h2 = 0.5 * d, nA = isH ? 2 : 1, irc = 1 / rc;
  const rn = Q.mkRnd(50003 + 131 * (o.seed ?? 5));
  const S = { N: 2, d, R: new Float64Array(6), V: new Float64Array(6), n: new Float64Array(6), w: new Float64Array(6) };
  const arm = (i, s) => (isH ? [s * h2 * S.n[3 * i], s * h2 * S.n[3 * i + 1], s * h2 * S.n[3 * i + 2]] : [0, 0, 0]);
  const sgn = isH ? [-1, 1] : [-1];
  const F = new Float64Array(6), Tq = new Float64Array(6);
  const force = () => { F.fill(0); Tq.fill(0); let U = 0; const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2];
    for (const sa of sgn) for (const sb of sgn) { const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < rc * rc) || !(r2 > 0)) continue;
      const r = Math.sqrt(r2), f = eps / r2, fx = -f * dx / r, fy = -f * dy / r, fz = -f * dz / r; U += -eps * (1 / r - irc);
      F[3] += fx; F[4] += fy; F[5] += fz; F[0] -= fx; F[1] -= fy; F[2] -= fz;
      if (isH) { Tq[3] += rb[1] * fz - rb[2] * fy; Tq[4] += rb[2] * fx - rb[0] * fz; Tq[5] += rb[0] * fy - rb[1] * fx; Tq[0] -= ra[1] * fz - ra[2] * fy; Tq[1] -= ra[2] * fx - ra[0] * fz; Tq[2] -= ra[0] * fy - ra[1] * fx; } }
    return { U }; };
  const kick = (hh) => { for (let j = 0; j < 6; j++) { S.V[j] += hh * F[j] / M; if (isH) S.w[j] += hh * Tq[j] / I; } };
  const move = (hh) => { if (isH) Li.freeMove(S, hh); else for (let j = 0; j < 6; j++) S.R[j] += hh * S.V[j]; };
  const drawOrient = () => { if (!isH) return 0; let Er = 0; for (let i = 0; i < 2; i++) { let a = rn.gauss(), b = rn.gauss(), cc = rn.gauss(), m = Math.hypot(a, b, cc); S.n[3 * i] = a / m; S.n[3 * i + 1] = b / m; S.n[3 * i + 2] = cc / m;
      let bx = rn.gauss(), by = rn.gauss(), bz = rn.gauss(); const pr = bx * S.n[3 * i] + by * S.n[3 * i + 1] + bz * S.n[3 * i + 2]; bx -= pr * S.n[3 * i]; by -= pr * S.n[3 * i + 1]; bz -= pr * S.n[3 * i + 2]; const sc = Math.sqrt(T / I); S.w[3 * i] = sc * bx; S.w[3 * i + 1] = sc * by; S.w[3 * i + 2] = sc * bz; }
    for (let j = 0; j < 6; j++) Er += 0.5 * I * S.w[j] * S.w[j]; return Er; };
  let dEmax = 0, nGuard = 0, nC = 0, nSteps = 0, sSum = 0, nInCore = 0;
  const traj = (sg, bmax, g, Er) => {
    const wmax = isH ? Math.max(Math.hypot(S.w[0], S.w[1], S.w[2]), Math.hypot(S.w[3], S.w[4], S.w[5])) : 0, depth = nA * nA * eps * Math.max(0, 1 / Math.min(sg, rc) - irc);
    const vmax = Math.sqrt(g * g + 2 * (depth + Er) / mu) + (isH ? 2 * wmax * h2 + 2 * Math.sqrt(2 * (depth + Er) / I) * h2 : 0) + 1e-12, hNear = cH * Math.min(sg, 1) / vmax, hFar = cF / vmax;
    let fr = eps > 0 ? force() : { U: 0 }; const E0 = 0.5 * mu * g * g + Er + fr.U; let guard = 0, hit = 0;
    for (;;) {
      const Dx0 = S.R[3] - S.R[0], Dy0 = S.R[4] - S.R[1], Dz0 = S.R[5] - S.R[2], R0 = Math.sqrt(Dx0 * Dx0 + Dy0 * Dy0 + Dz0 * Dz0), gap = R0 - d - sg;
      const hh = gap > 0 ? Math.max(hNear, Math.min(hFar, 0.25 * gap / vmax)) : hNear;
      if (eps > 0) kick(0.5 * hh);
      move(0.5 * hh); nSteps++;
      const Dx = S.R[3] - S.R[0], Dy = S.R[4] - S.R[1], Dz = S.R[5] - S.R[2], R2 = Dx * Dx + Dy * Dy + Dz * Dz;
      if (R2 < (sg + d) * (sg + d)) for (const sa of sgn) for (const sb of sgn) {
        const ra = arm(0, sa), rb = arm(1, sb), dx = Dx + rb[0] - ra[0], dy = Dy + rb[1] - ra[1], dz = Dz + rb[2] - ra[2], r2 = dx * dx + dy * dy + dz * dz; if (!(r2 < sg * sg)) continue;
        const wa = isH ? cr([S.w[0], S.w[1], S.w[2]], ra) : [0, 0, 0], wb = isH ? cr([S.w[3], S.w[4], S.w[5]], rb) : [0, 0, 0], gx = S.V[3] + wb[0] - S.V[0] - wa[0], gy = S.V[4] + wb[1] - S.V[1] - wa[1], gz = S.V[5] + wb[2] - S.V[2] - wa[2], gr = gx * dx + gy * dy + gz * dz;
        if (!(gr < 0)) continue;
        const r = Math.sqrt(r2), ex = dx / r, ey = dy / r, ez = dz / r; let k = 2 / M, ca = null, cb = null; if (isH) { ca = cr(ra, [ex, ey, ez]); cb = cr(rb, [ex, ey, ez]); k += (ca[0] ** 2 + ca[1] ** 2 + ca[2] ** 2) / I + (cb[0] ** 2 + cb[1] ** 2 + cb[2] ** 2) / I; }
        const J = -2 * (gr / r) / k;
        S.V[0] -= J * ex / M; S.V[1] -= J * ey / M; S.V[2] -= J * ez / M; S.V[3] += J * ex / M; S.V[4] += J * ey / M; S.V[5] += J * ez / M;
        if (isH) { S.w[0] -= J * ca[0] / I; S.w[1] -= J * ca[1] / I; S.w[2] -= J * ca[2] / I; S.w[3] += J * cb[0] / I; S.w[4] += J * cb[1] / I; S.w[5] += J * cb[2] / I; }
        nC++; hit = 1; }
      move(0.5 * hh);
      if (eps > 0) { fr = force(); kick(0.5 * hh); }
      const Dx2 = S.R[3] - S.R[0], Dy2 = S.R[4] - S.R[1], Dz2 = S.R[5] - S.R[2], vr = (S.V[3] - S.V[0]) * Dx2 + (S.V[4] - S.V[1]) * Dy2 + (S.V[5] - S.V[2]) * Dz2;
      if (Dx2 * Dx2 + Dy2 * Dy2 + Dz2 * Dz2 > bmax * bmax && vr > 0) break;
      if (++guard > 4e5) { nGuard++; break; }
    }
    let Ek = 0; for (let j = 0; j < 6; j++) Ek += 0.5 * M * S.V[j] * S.V[j] + (isH ? 0.5 * I * S.w[j] * S.w[j] : 0); dEmax = Math.max(dEmax, Math.abs(Ek + (eps > 0 ? fr.U : 0) - E0) / E0);
    nInCore += hit; };
  const blk = Array.from({ length: nBlk }, () => ({ n: 0, Ws: 0, We: 0 }));
  let sWs = 0, sWs2 = 0, sWe = 0, sWe2 = 0, sGp = 0;
  let sW1 = 0, sW12 = 0, sX1 = 0;   // (D) 足した帳簿: Q⁽¹⁾ の重み 1 − g·g′/g² を、ガンマ(4) の標本から ガンマ(3) へ 3/x で移す(運動は変えない)
  for (let q = 0; q < nS; q++) {
    const x = -Math.log((rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300) * (rn.rnd() + 1e-300)), g = Math.sqrt(2 * x * T / mu), Er = drawOrient(), gE = Math.sqrt(g * g + 2 * Er / mu), sg = sFn(gE); sSum += sg;
    const bmax = (eps > 0 ? Math.max(rc, sg) : sg) + d, KE = 0.5 * mu * g * g, dep = nA * nA * eps * Math.max(0, 1 / sg - irc);
    const bin = Math.min(bmax, 1.1 * (sg + d) * Math.sqrt(1 + dep / KE)), Ain = Math.PI * bin * bin, Aout = Math.PI * (bmax * bmax - bin * bin);
    const uL = rn.rnd(), uB = rn.rnd(), ph = 2 * Math.PI * rn.rnd(); let rr, wt;
    if (Aout <= 0 || uL < pIn) { rr = bin * Math.sqrt(uB); wt = Aout > 0 ? Ain / pIn : Ain; } else { rr = Math.sqrt(bin * bin + uB * (bmax * bmax - bin * bin)); wt = Aout / (1 - pIn); }
    const z0 = Math.sqrt(Math.max(0, bmax * bmax - rr * rr)) + 1e-9;
    S.R.fill(0); S.V.fill(0); S.R[3] = rr * Math.cos(ph); S.R[4] = rr * Math.sin(ph); S.R[5] = z0; S.V[2] = 0.5 * g; S.V[5] = -0.5 * g;
    traj(sg, bmax, g, Er);
    const gx = S.V[3] - S.V[0], gy = S.V[4] - S.V[1], gz = S.V[5] - S.V[2], gp2 = gx * gx + gy * gy + gz * gz, gdot = -g * gz, g2 = g * g;
    const Wsym = ((g2 * g2 + gp2 * gp2) / 3 - gdot * gdot + g2 * gp2 / 3) / (g2 * g2), Wel = 1 - gdot * gdot / (g2 * gp2);
    const vs = wt * Wsym, ve = wt * Wel; sWs += vs; sWs2 += vs * vs; sWe += ve; sWe2 += ve * ve; sGp += Math.sqrt(gp2 / g2);
    { const v1 = wt * (1 - gdot / g2) * 3 / x; sW1 += v1; sW12 += v1 * v1; sX1 += (wt * Wsym) * v1; }
    const b = blk[q % nBlk]; b.n++; b.Ws += vs; b.We += ve;
  }
  const pre = 3 * Math.sqrt(T / (2 * Math.PI * mu)), mS = sWs / nS, mE = sWe / nS, sdS = Math.sqrt(Math.max(0, sWs2 / nS - mS * mS) / nS), sdE = Math.sqrt(Math.max(0, sWe2 / nS - mE * mE) / nS);
  const eta = 5 * T / (8 * pre * mS), etaEl = 5 * T / (8 * pre * mE);
  const m1 = sW1 / nS, sd1 = Math.sqrt(Math.max(0, sW12 / nS - m1 * m1) / nS), cov = (sX1 / nS - mS * m1) / nS;
  // ρD/η = (3/5) Ω⁽²²⁾/Ω⁽¹¹⁾ = (3/5) ⟨Q⁽²⁾⟩_{G4} ÷ ⟨3 Q⁽¹⁾/x⟩_{G4} × 3(Ω⁽²²⁾ = 3√(T/2πμ)⟨Q⁽²⁾⟩・Ω⁽¹¹⁾ = √(T/2πμ)⟨Q⁽¹⁾⟩_{G3})。誤差は比の一次の伝わり(同じ標本の相関を入れる)
  const Om22 = pre * mS, Om11 = (pre / 3) * m1, rDe = 0.6 * Om22 / Om11, rDeErr = rDe * Math.sqrt(Math.max(0, (sdS / mS) ** 2 + (sd1 / m1) ** 2 - 2 * cov / (mS * m1)));
  const Dn = 3 * T / (16 * mu * Om11);   // n D(第 1 近似 —— 器の単位)
  return { rhoDoverEta: rDe, rhoDoverEtaErr: rDeErr, Om11, Om22, nD: Dn, nDerr: Dn * sd1 / m1, T, kind, M, eta, err: eta * sdS / mS, etaEl, errEl: etaEl * sdE / mE, Q2: mS, Q2el: mE, blocks: blk.map((b) => ({ eta: 5 * T / (8 * pre * b.Ws / b.n), etaEl: 5 * T / (8 * pre * b.We / b.n) })),
    sigMean: sSum / nS, gRatioMean: sGp / nS, nS, nC, nSteps, nGuard, dEmax, fCore: nInCore / nS };
}

