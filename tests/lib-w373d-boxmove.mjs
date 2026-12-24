// 第373便d(原仮定者の文(2026-12-20)「つまり、箱宇宙だけを移動回転させた場合、完全な引きずりにならないのが正解である」「箱宇宙だけが移動回転しても、引きずられる。」):
//   **箱だけが移動する本 🚃 boxmove の lib**(幅の宣言 DECL・純関数の判定・自己試験)。器 tests/exp-w373d-boxmove.mjs が html を読んで測り、この lib の判定で門を作る。
//   html を読まない・エンジンを持たない。
//
// ■ 式(在位の箱の運び S._boxCarry —— 〔第372便c〕と同じ。新しい式は無い)
//     χ = W_B ÷ (W_self + W_B)・W_self = m ÷ ε²。止まって置いた粒は χ·V で動くので、遅れ 1 − Δx ÷ (V t) = 1 − χ。
//     移動と回転を同時にした写し(箱の中心は原点のまま): z′ = χ (V + iΩ z) → z = A + (z₀ − A) e^{iχΩt}・A = iV ÷ Ω(止まって置いた粒)。
//     回転の速さは、移動した先の場所で変わるので、〈移動だけ + 回転だけ〉の足し算には成らない(差は記録に置く —— 門ではない)。
//
// ■ 幅(走らせる前に置いた字 —— 結果を見て動かさない。ただし、式の値も、写しの試しの数も、この器を書く前に見ていた数で、独立の裏づけではない)
//   止まって置いた粒の遅れ = 1 − χ と差 1e-3 の内・質量 200 と 2000 は相対 1e-3 の内も/質量 1e-6 と、箱と共に動かして置いた粒は、遅れの大きさ 1e-3 以下/
//   同時の写し: 閉じた式との位置の差 ÷ 箱の道のり 1e-3 以下・刻み ½ の比 2 ± 0.05/受理・警告 0/kFrame 0 の写しは、止まって置いた粒が動かない(ちょうど 0)/走り直しの指紋が同じ。
export const LIB_VERSION = 'w373d-boxmove-lib-1';
export const DECL = Object.freeze({ bookId: 'boxmove', steps: 3000, V: 5, WB: 80, eps: 4, masses: Object.freeze([2000, 200, 20, 2, 0.05, 1e-6]), coMasses: Object.freeze([200, 1e-6]),
  LAG_ABS: 1e-3, LAG_REL: 1e-3, relMasses: Object.freeze([200, 2000]), OMEGA_BOTH: 0.05, BOTH_REL: 1e-3, RATIO: 0.05, kf0Steps: 600,
  seenBefore: '式の値と写しの試しの数は、器を書く前に見ていた(独立の裏づけではない)' });

/** 自分の重みと分け前 */
export function chiOf(m, WB = DECL.WB, eps = DECL.eps) { const Ws = m / (eps * eps); return { chi: WB / (Ws + WB), oneMinusChi: Ws / (Ws + WB) }; }
/** 変異: χ の分母から自分の重みを外す(χ = 1 —— 遅れ 0) */
export const chiNoSelf = () => ({ chi: 1, oneMinusChi: 0 });
/** 同時の写しの閉じた式(止まって置いた粒) */
export function closedBoth(m, x0, y0, t, V = DECL.V, om = DECL.OMEGA_BOTH, chi = chiOf) {
  const a = chi(m).chi * om * t, Ay = V / om, dy = y0 - Ay;
  return [Math.cos(a) * x0 - Math.sin(a) * dy, Ay + Math.sin(a) * x0 + Math.cos(a) * dy];
}
/** 遅れの判定。rows = [{m, co, lag}]・chi は変異で差し替える */
export function lagOf(rows, chi = chiOf) {
  const out = rows.map((r) => {
    const decl = r.co ? 0 : chi(r.m).oneMinusChi, diff = r.lag - decl, rel = !r.co && DECL.relMasses.includes(r.m) ? diff / decl : null;
    const small = r.co || r.m === 1e-6;
    return { m: r.m, co: r.co, lag: r.lag, decl, diff, rel, ok: Math.abs(diff) <= DECL.LAG_ABS && (rel === null || Math.abs(rel) <= DECL.LAG_REL) && (!small || Math.abs(r.lag) <= DECL.LAG_ABS) };
  });
  return { rows: out, maxAbs: Math.max(...out.map((r) => Math.abs(r.diff))), ok: out.length > 0 && out.every((r) => r.ok) };
}
/** 同時の写しの判定。rows = [{m, err, errD, errDHalf}](÷ 箱の道のり) */
export function bothOf(rows) {
  const out = rows.map((r) => { const ratio = r.errD / r.errDHalf; return { m: r.m, err: r.err, errD: r.errD, ratio, ok: r.err <= DECL.BOTH_REL && r.errD <= DECL.BOTH_REL && Math.abs(ratio - 2) <= DECL.RATIO }; });
  return { rows: out, maxErr: Math.max(...out.map((r) => Math.max(r.err, r.errD))), ok: out.length > 0 && out.every((r) => r.ok) };
}
/** 門(正本の数だけから作り直せる) */
export function gatesOf(J) {
  return {
    accept: J.accept.ok === true && J.accept.warnings === 0 && J.accept.errors === 0 && J.accept.carry === true,
    book: J.book.rest === DECL.masses.length && J.book.co === DECL.coMasses.length && J.book.V === DECL.V && J.book.WB === DECL.WB && J.book.eps === DECL.eps && J.book.omega === 0 && J.book.G === 0,
    lag: lagOf(J.lag.rows).ok,
    mutChi: lagOf(J.lag.rows, chiNoSelf).ok === false,
    both: bothOf(J.both.raw).ok,
    center: J.center.x === 0 && J.center.y === 0,
    kf0: J.kf0.restMaxMove === 0,
    rerun: J.rerun.same === true && J.nan === false,
    selfTest: J.selfTest.ok === true,
    settle: J.settleUnstable === 0,
  };
}
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}
export function selfTest() {
  const bad = []; let cases = 0;
  const chk = (nm, c) => { cases++; if (!c) bad.push(nm); };
  chk('χ: 質量 200 で 1 − χ = 0.13513514', Math.abs(chiOf(200).oneMinusChi - 0.13513513513513514) < 1e-15);
  chk('χ: 質量 2000 で 1 − χ = 0.60975610', Math.abs(chiOf(2000).oneMinusChi - 0.6097560975609756) < 1e-15);
  chk('χ: 質量 0 で遅れ 0', chiOf(0).oneMinusChi === 0);
  const good = DECL.masses.map((m) => ({ m, co: false, lag: chiOf(m).oneMinusChi })).concat(DECL.coMasses.map((m) => ({ m, co: true, lag: 0 })));
  chk('式の値そのものは通る', lagOf(good).ok === true);
  chk('変異: χ の分母から自分の重みを外すと落ちる', lagOf(good, chiNoSelf).ok === false);
  chk('変異: 質量 2000 の遅れを相対 1.1e-3 ずらすと落ちる', lagOf(good.map((r) => (r.m === 2000 ? { ...r, lag: r.lag * 1.0011 } : r))).ok === false);
  chk('変異: 共に動かして置いた粒の遅れ 1.1e-3 は落ちる', lagOf(good.map((r) => (r.co ? { ...r, lag: 1.1e-3 } : r))).ok === false);
  const z0 = closedBoth(200, -150, -90, 0);
  chk('閉じた式: t = 0 で初めの場所', Math.hypot(z0[0] + 150, z0[1] + 90) < 1e-9);
  const h = 1e-6, a = closedBoth(200, -150, -90, h), c = chiOf(200).chi;
  chk('閉じた式: 初めの速さ = χ (V + iΩ z₀)', Math.hypot((a[0] + 150) / h - c * (DECL.V + DECL.OMEGA_BOTH * 90), (a[1] + 90) / h - c * DECL.OMEGA_BOTH * -150) < 1e-3);
  const b = DECL.masses.map((m) => ({ m, err: 3e-4, errD: 3e-4, errDHalf: 1.5e-4 }));
  chk('同時の写し: 比 2 は通る', bothOf(b).ok === true);
  chk('変異: 比 2.06 は落ちる', bothOf(b.map((r) => ({ ...r, errDHalf: r.errD / 2.06 }))).ok === false);
  chk('変異: 差 1.1e-3 は落ちる', bothOf(b.map((r) => ({ ...r, err: 1.1e-3 }))).ok === false);
  return { ok: bad.length === 0, cases, bad };
}
