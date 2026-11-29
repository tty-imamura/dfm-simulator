// 第361便e(統括の検証項目 R544): **論文 5 の気体の圧力 —— 圧縮の箱で、動く壁が受ける力を直に数える列(記録 —— 判定に使わない)—— 純関数**
//   探索の lib tests/lib-w358bn-wallforce.mjs(動く壁と止まった壁の力積を分ける箱の口・ρ・δ_fm・ω・λ ÷ X の式)を import して口を呼び、
//   探索の走行の記録 tests/data-w361e-wallforcerec.json(器が読んで渡す)の種ごとの行から、次を数え直す:
//   (i) 種ごとの ρ = J_mov ÷ J_stat − 1・薄い極限の式 δ_fm(始め・終わり・真ん中 —— 閉じた形と 1 次)・ω = W ÷ W_B − 1・ω_fm・λ ÷ X
//   (ii) 組ごとの平均 ± 標本の誤差・z_ア(δ_fm から)・z_イ(0 から)(iii) 零試験の作り直し: z2(段ごとの力積の和 = Jsum)・z4(閉じた形と数の積分)・z6(運動量の帳簿)
//   (iv) 公開の〔第361便c〕の記録(tests/data-w361c-r96boxrec.json)の同じ種の行と、T の倍率が bit で同じか。
//   箱そのものは回さない(1 本 140〜450 秒 —— 全部、探索の走行の記録)。ファイルを読まない。乱数は使わない。診断だけ —— 線は引かない・判定に使わない。
//
// ■ 式(探索の lib のまま —— ここでは呼ぶだけ)
//   ρ = J_mov ÷ J_stat − 1(圧縮の段の間 —— 同じ面積 L0²・同じ時間)。
//   (ア)δ_fm = [wallRatio(u, T_s) − 1 + wallRatio(u, T_e) − 1] ÷ 2(T_s・T_e = 窓 W0・W1 の運動の温度 —— 薄い極限の式: 壁の前の気体が、止まった壁の前と同じ密さ・同じ温度で、壁と一緒に動かない)。
//   (イ)0(壁の前の気体が、壁と一緒に動く極限)。z_ア = (ρ̄ − δ̄_fm) ÷ 標本の誤差・z_イ = ρ̄ ÷ 標本の誤差(標本の誤差 = 種の標準偏差 ÷ √本数)。
//   ω = W ÷ W_B − 1(W = ledger.W・W_B = N T₀ × wOf(0, form, { Ts: T_s }).W)・ω_fm = wOf(u).W ÷ wOf(0).W − 1。
//   λ ÷ X: λ = 1 ÷ (√2 π σ₀² n)(σ₀ = 箱の形の u の 0 の点)・始め n 0.05・X = L0/終わり n 0.1・X = L0 ÷ 2。
//   運動量の帳簿(z6): 圧縮の段の J_stat − J_mov = P1 − P0(気体の x 向きの運動量の変わり)。
export const LIB_VERSION = 'w361e-wallforce-lib-1';
import * as WF from './lib-w358bn-wallforce.mjs';

const S = WF.S, L = WF.L;
export const r9 = (x) => (x === null || x === undefined || !Number.isFinite(x)) ? x : Number(x.toPrecision(10));
export const DECL = Object.freeze({
  rel: 1e-9, z2: WF.GATE.z2, z4: WF.GATE.z4, z6: WF.GATE.z6,
  groupIds: Object.freeze(['W1-v0.0025', 'W2-v0.01', 'W3-v0.005', 'W4-v0.02', 'W4-v0.04', 'W5-v0.01']),
  mustHave: Object.freeze(['W1-v0.0025', 'W2-v0.01']),   // 減らす順で落とさない組
  z4grid: Object.freeze({ u: Object.freeze([0.0025, 0.005, 0.01, 0.02, 0.04]), Tf: Object.freeze([1, 1.6]) }),
});
const near = (a, b, t = DECL.rel) => a === b || Math.abs(a - b) <= t * Math.max(Math.abs(a), Math.abs(b), 1e-300);
const formOf = (rec, f) => (f === 'P' ? L.formR96(rec.forms.P.E, rec.forms.P.C) : L.formOld(rec.forms.Q.E, rec.forms.Q.nu, rec.forms.Q.eps));

/** 種ごとの行を数え直す(記録の数と比べる)*/
export function rowsOf(rec) {
  const Bf = {}, out = [];
  for (const g of rec.groups) {
    const form = formOf(rec, g.form); Bf[g.form] = Bf[g.form] || L.BpolyBox(form).f;
    for (const r of g.rows) {
      const rho = WF.rhoOf({ Jst: r.Jst, Jmv: r.Jmv }), d = WF.deltaFm(g.vw, r.Ts0, r.Te0), om = WF.omegaOf(r.W, form, g.vw, r.Ts0, g.N, { Bf: Bf[g.form] }), lx = WF.lamX(form, g.n[0], g.n[0] / g.n[1], Math.sqrt(r.A));
      const sumAll = Object.values(r.phases).reduce((a, p) => a + p.Jst + p.Jmv, 0), dJ = Object.values(r.phases).reduce((a, p) => a + p.dJ, 0);
      const same = near(rho, r.rho) && near(d.s, r.deltaS) && near(d.e, r.deltaE) && near(d.mid, r.deltaMid) && near(d.mid1, r.delta1Mid) && near(om.omega, r.omega) && near(om.omegaFm, r.omegaFm) && near(om.WB, r.WB) && near(lx.start, r.lamXs) && near(lx.end, r.lamXe);
      out.push({ id: g.id, seed: r.seed, rho: r9(rho), deltaMid: r9(d.mid), omega: r9(om.omega), omegaFm: r9(om.omegaFm), same,
        z2: r9(Math.abs(sumAll - r.Jsum) / Math.abs(r.Jsum)), z2b: r9(Math.abs(dJ - r.Jsum) / Math.abs(r.Jsum)), z6: r9(Math.abs((r.Jst - r.Jmv) - (r.P1 - r.P0)) / Math.abs(r.Jst)),
        rhoMom: r9(-(r.P1 - r.P0) / r.Jst), rhoW0: r9(r.phases.W0.Jmv / r.phases.W0.Jst - 1), rhoW1: r9(r.phases.W1.Jmv / r.phases.W1.Jst - 1) });
    }
  }
  return out;
}
/** 組ごとの数(探索の lib の groupOf と同じ式を、記録の行の形で)*/
export function groupsOf(rec) {
  return rec.groups.map((g) => {
    const v = (f) => WF.msd(g.rows.map(f)), rho = v((r) => r.Jmv / r.Jst - 1), dm = v((r) => r.deltaMid), om = v((r) => r.omega);
    return { id: g.id, g: g.g, form: g.form, vw: g.vw, seedSet: g.seedSet, ranBy: g.ranBy, n: g.rows.length, nPlanned: g.nPlanned, partial: g.partial,
      rho: r9(rho.m), rhoSe: r9(rho.se), rhoSd: r9(rho.sd), deltaS: r9(v((r) => r.deltaS).m), deltaE: r9(v((r) => r.deltaE).m), deltaMid: r9(dm.m), delta1Mid: r9(v((r) => r.delta1Mid).m),
      zA: r9((rho.m - dm.m) / rho.se), zI: r9(rho.m / rho.se), omega: r9(om.m), omegaSe: r9(om.se), omegaFm: r9(v((r) => r.omegaFm).m),
      rhoW0: r9(v((r) => r.phases.W0.Jmv / r.phases.W0.Jst - 1).m), rhoW0Se: r9(v((r) => r.phases.W0.Jmv / r.phases.W0.Jst - 1).se),
      rhoW1: r9(v((r) => r.phases.W1.Jmv / r.phases.W1.Jst - 1).m), rhoW1Se: r9(v((r) => r.phases.W1.Jmv / r.phases.W1.Jst - 1).se),
      hSt: r9(v((r) => r.hSt).m), hMv: r9(v((r) => r.hMv).m), lamXs: r9(g.rows[0].lamXs), lamXe: r9(g.rows[0].lamXe),
      Tratio: r9(v((r) => r.Tratio).m), TratioSe: r9(v((r) => r.Tratio).se), ledgerMax: Number(Math.max(...g.rows.map((r) => Math.abs(r.ledger.rel))).toExponential(2)),
      dP: r9(v((r) => r.P1 - r.P0).m), dPsd: r9(v((r) => r.P1 - r.P0).sd), Jst: r9(v((r) => r.Jst).m) };
  });
}
/** z4 の作り直し(閉じた形と熱の分布の数の積分)*/
export function z4Of() {
  let mx = 0; for (const u of DECL.z4grid.u) for (const f of DECL.z4grid.Tf) { const T = f * WF.T0, a = S.wallRatio(u, T), b = S.wallRatioNum(u, T); mx = Math.max(mx, Math.abs(a - b) / b); }
  return { max: Number(mx.toExponential(2)), ok: mx <= DECL.z4 };
}
/** 公開の〔第361便c〕の記録と、同じ種の T の倍率が bit で同じか */
export function cross361c(rec, rec361c) {
  const rows = [];
  for (const g of rec.groups) { if (!g.rec361c) continue; const c = rec361c.squeeze.find((q) => q.id === g.rec361c); if (!c) { rows.push({ id: g.id, rec: g.rec361c, n: 0, same: 0, ok: false }); continue; }
    let same = 0, ts = 0; for (const r of g.rows) { const q = c.rows.find((x) => x.seed === r.seed); if (q && q.T1 === r.Tratio) same++; if (q && q.Ts === r.Ts0 / rec.units.T0) ts++; }
    rows.push({ id: g.id, rec: g.rec361c, n: g.rows.length, same, ts, ok: same === g.rows.length }); }
  return { rows, ok: rows.length > 0 && rows.every((r) => r.ok) };
}
/** 後から足した列(走行の後に決めた —— 判定に使わない): ω′ = W ÷ W_B′ − 1・W_B′ = N × 〔第361便c〕の記録の見込み B の仕事 × (始めの T ÷ T₀)(壁の仕事の見込みの直しと同じ形)*/
export function omegaB2(rec, rec361c) {
  const T0 = rec.units.T0;
  return rec.groups.map((g) => { const P = rec361c.pred[g.form], v = WF.msd(g.rows.map((r) => r.W / (g.N * P.B.W * (r.Ts0 / T0)) - 1));
    return { id: g.id, WB2perN: r9(P.B.W / T0), WBperN: r9(g.rows[0].WB / (g.N * T0) / (g.rows[0].Ts0 / T0)), omega2: r9(v.m), omega2Se: r9(v.se) }; });
}
/** 記録の型 */
export function recShape(rec) {
  const ids = rec.groups.map((g) => g.id), need = ['id', 'g', 'form', 'vw', 'seedSet', 'role', 'ranBy', 'mouth', 'args', 'N', 'n', 'dt', 'node', 'ranAt', 'rows'];
  const grpOk = ids.every((id) => DECL.groupIds.includes(id)) && DECL.mustHave.every((id) => ids.includes(id)) && rec.groups.every((g) => need.every((k) => g[k] !== undefined) && g.ranBy in rec.ranByLegend
    && /^tests\/lib-w358[a-z]+-[a-zA-Z0-9]+\.mjs の /.test(g.mouth) && /^v\d+\.\d+\.\d+$/.test(g.node) && /^\d{4}-\d{2}-\d{2}$/.test(g.ranAt) && g.rows.length >= 1 && g.rows.every((r) => ['Jst', 'Jmv', 'W', 'Tratio', 'Ts0', 'Te0', 'P0', 'P1'].every((k) => Number.isFinite(r[k]))));
  const dropOk = rec.dropped.every((d) => DECL.groupIds.includes(d.id) && !DECL.mustHave.includes(d.id)) && ids.length + rec.dropped.length === DECL.groupIds.length;
  const fixOk = rec.fixed.fixCommitAt < rec.fixed.firstRunAt && rec.groups.every((g) => g.rows.every((r) => r.startedUtc >= rec.fixed.firstRunAt));
  const zeroOk = rec.zero.z1.P.ok === true && rec.zero.z1.Q.ok === true && rec.zero.z2.P.ok && rec.zero.z2.Q.ok && rec.zero.z6.P.ok && rec.zero.z6.Q.ok && rec.zero.z5.made === true;
  return { nGroups: ids.length, nDropped: rec.dropped.length, grpOk, dropOk, fixOk, zeroOk, ok: grpOk && dropOk && fixOk && zeroOk };
}
/** 本体(同期)*/
export function tablesAll(rec, rec361c) {
  const rows = rowsOf(rec), J = {};
  J.rowsCheck = { n: rows.length, same: rows.filter((r) => r.same).length, z2max: Math.max(...rows.map((r) => r.z2), ...rows.map((r) => r.z2b)), z6max: Math.max(...rows.map((r) => r.z6)),
    momSame: rows.every((r) => Math.abs(r.rho - r.rhoMom) <= 1e-9) };
  J.rowsCheck.ok = J.rowsCheck.same === rows.length && J.rowsCheck.z2max <= DECL.z2 && J.rowsCheck.z6max <= DECL.z6;
  J.rows = rows.map((r) => ({ id: r.id, seed: r.seed, rho: r.rho, deltaMid: r.deltaMid, omega: r.omega, omegaFm: r.omegaFm, rhoW0: r.rhoW0, rhoW1: r.rhoW1 }));
  J.groups = groupsOf(rec);
  J.z4 = z4Of();
  J.z5 = { made: rec.zero.z5.made, rho: r9(rec.zero.z5.rho), deltaMid: r9(rec.zero.z5.deltaMid), N: rec.zero.cfg.N, vw: rec.zero.cfg.vw };
  J.cross361c = cross361c(rec, rec361c);
  J.omegaB2 = omegaB2(rec, rec361c);
  J.dropped = rec.dropped; J.fixed = rec.fixed;
  return J;
}
export function finish(J, rec) {
  J.shape = recShape(rec);
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function gatesOf(J) {
  return { rows: J.rowsCheck.ok, z4: J.z4.ok, cross361c: J.cross361c.ok, recShape: J.shape.ok,
    finite: J.groups.every((g) => [g.rho, g.deltaMid, g.omega, g.lamXs].every(Number.isFinite)) };
}
