// 第372便c(2026-12-20「箱宇宙の検証において、箱宇宙だけを移動回転させる場合、箱の中が空であれば、光が一緒に移動回転する。箱の中の物質は引きずられるが、
//   物質自身の質量があるので、完全な座標変換にはならない。…つまり、箱宇宙だけを移動回転させた場合、完全な引きずりにならないのが正解である」):
//   **箱の運び(universeBox.carry:"self")の本 🌀 boxrot の lib**(宣言 DECL・純関数の判定・自己試験)。器 tests/exp-w372c-boxcarry.mjs が html を読んで測り、この lib の判定で門を作る。
//   html を読まない・エンジンを持たない(数を作るのは器 —— 本の JSON と html の本文の受理器・build・步)。
//
// ■ この版の運びの形(html の S._boxCarry —— 走らせる前に置いた式):
//     観測の移動 U = v + χ (u_B(x) − v)・χ = kFrame · W_B ÷ (W_self + W_B)・W_self = m ÷ ε²(重みの指数 2 —— 引きずりの重みと同じ核の距離 0 の値)
//     慣性の速さ v は、力が無ければ変わらず、向きだけを χ·Ω で回す。位置は、直前の步の U で進める(**積み方は 1 次** —— 前進のオイラー)。
//   止まって置いた粒(v = 0)は χ·Ω で回る(箱だけの並進なら χ·V で進む)ので、遅れ = 1 − χ = W_self ÷ (W_self + W_B)(刻みに依らない)。
//
// ■ 門(宣言 —— 走行の前に置く・結果を見て変えない。幅を後から広げない)
//   G1 質量 0 と空の箱の光は完全:
//     (a) 倍精度の写し(physics.stateCarry:"double")で、止まって置いた質量 0 の粒の、回る箱 − 回らない写しの相対の位置の差 ÷ 距離 dPos が、
//         1 次の刻みの誤差の式 E1 = ½ · Ω·Δt · Ω·t と、相対 G1_REL(1e-2)の内(1/4 回転と 1 回転)。刻み ½ の比 dPos(Δt) ÷ dPos(Δt/2) が 2 ± G1_RATIO(0.02)。
//         箱だけの並進(Ω 0・V 1)の止まって置いた質量 0 の粒は、倍精度で |遅れ − 宣言 1 − χ(7.8e-10)| ≤ 1e-12(一様な運びは前進のオイラーで刻みの誤差 0)。
//     (b) 本の精度(単精度の状態)では、同じ量が、倍精度の値と、丸めの幅 W_R の内。
//     (c) 空の箱の光(重い天体の無い箱 —— 光の位置を運ぶ場は箱だけ): 箱の座標での光子のずれ ÷ 飛んだ距離 dev が、1 次の項 Ω·Δt と、
//         相対 LIGHT_REL(1e-2)の内(両側 —— 小さ過ぎても落ちる)。刻み ½ の比 dev(Δt) ÷ dev(Δt/2) が 2 ± LIGHT_RATIO(0.02)。物質の (a) と同じ形・同じ幅。
//         否定の対照: 箱の運びの鍵を外した写し(光の向きを回さない)は、ずれ ÷ 飛んだ距離が 10 · Ω·Δt を越える(前のまま)。
//     **言い直しの記録(2026-12-21 —— 隠さない。DECL.LIGHT_RESTATED に同じ字・正本の json にも出る)**:
//         前の宣言は〈dev ≤ Ω·Δt・比 2 ± 0.2〉。その宣言で走らせた数は dev 3.20116e-4(Ω·Δt 3.2e-4 の 1.000363 倍 —— 落ちた)・比 2.000008・否定の対照 5.34231e-2。
//         訳: 上限を 1 次の項そのものに置き、高い次の項の分を入れていなかった(宣言の形の誤り)。同じ器の物質の門 (a) が走らせる前から持っていた形
//         〈1 次の項との差が相対 1e-2 の内・比 2 ± 0.02〉に揃えた。幅の 1e-2 は、測った数に合わせて選んだ物ではない。
//         前の宣言の lib のコミットは、器の初めの試走の後だった(宣言の字は試走の前に書いてあり、結果を見て変えていない)。この言い直しは、走り直しの前にコミットする。
//   G2 質量の在る物は宣言した遅れと合う: 止まって置く列(回る箱)と、箱だけの並進の列で、遅れの読み = 遅れ(質量 m) − 遅れ(同じ刻み・同じ置き方の質量 0 の写し)が、
//     宣言 1 − χ と、幅 tol(m) = max(1e-3 × (1 − χ), 2 · W_R) の内(1/4 回転と 1 回転・本の精度)。
//   丸めの幅 W_R(走らせる前に式で置いた —— 最悪の向きが揃った場合の上限): W_R = N · √2 · ulp(R_max) ÷ 2 ÷ L
//     (N 步のそれぞれで、位置の 2 成分が単精度の半 ulp まで同じ向きに丸まる・R_max は走りの中の座標の大きさの上限・L は質量 0 の粒が走る道のりで割って遅れの単位へ)。
//     **実装の後に測る**: 単精度と倍精度の遅れの差(質量ごと)が W_R 以下である事(門 round)。超えたら、止めて知らせる(幅を広げない)。
//   G3 つまみで遅れが増える: 6 つの質量で、遅れの読みが、質量と共に単調に増え(隣どうしの差が 2 · W_R を越えて増える —— 床の上で読む)、
//     質量 0 の読みが |·| ≤ 2 · W_R(止まって置く列・並進の列のそれぞれ)。質量 0.05 の段は、床(2 · W_R)より小さい宣言 —— 単調の比べは、0.05 → 2 を、0 → 2 と同じ床で読む。
//   残す門: count(本の粒の数と印)・kf0(kFrame 0 の写しで、共に回して置いた粒が飛ぶ —— 半径の比の最大 > 1.5)・
//     keep(本の全部の粒で、半径の比 − 1 の最大 < 0.05 —— 本の共に回して置く列は質量 20 まで。質量 200・2000 の共に回して置く列は記録だけ)・rerun・settle・self。
//   記録だけ(門にしない): 共に回して置く列の遅れ(1 − χ の形に成らない)・1 回転の時刻・半径の外へのずれ・本の粒と単独の写しの一致。
export const LIB_VERSION = 'w372c-boxcarry-lib-2';

export const DECL = Object.freeze({
  bookId: 'boxrot',
  omega: 0.05,             // 箱の角速度(本の宣言)
  V: 1,                    // 箱だけの並進の列の箱の速さ(写し —— Ω 0)
  WB: 80,                  // 箱の重み(本の D 80・dPower 0)
  eps: 4,                  // 軟化の長さ(本の softening)
  r0: 100,                 // 単独の写しの粒の、軸からの距離
  masses: Object.freeze([1e-6, 0.05, 2, 20, 200, 2000]),   // 質量 0 の列は受理器の下限 1e-6(1 − χ = 7.8e-10)
  turns: Object.freeze([0.25, 1]),
  dtHalf: 0.5,             // 刻み ½
  G1_REL: 1e-2,
  G1_RATIO: 0.02,
  G1_TRANS: 1e-12,
  LIGHT_REL: 1e-2,         // 2026-12-21 言い直し(前は〈dev ≤ Ω·Δt〉—— LIGHT_RESTATED)
  LIGHT_RATIO: 0.02,       // 2026-12-21 言い直し(前は 0.2)
  LIGHT_NEG: 10,
  LIGHT_RESTATED: Object.freeze({
    date: '2026-12-21',
    before: Object.freeze({ rule: 'dev <= Omega*dt; ratio 2 +- 0.2; neg > 10*Omega*dt', dev: 3.20116e-4, omDt: 3.2e-4, factor: 1.000363, ratio: 2.000008, neg: 5.34231e-2, ok: false }),
    after: 'abs(dev/(Omega*dt) - 1) <= 1e-2 (both sides); ratio 2 +- 0.02; neg > 10*Omega*dt (unchanged)',
    why: '前の上限は 1 次の項そのもので、高い次の項の分を入れていなかった(宣言の形の誤り)。同じ器の物質の門が走らせる前から持っていた形と幅(相対 1e-2・比 2 ± 0.02)に揃えた —— 測った数に合わせた幅ではない',
    order: '前の宣言の lib のコミットは器の初めの試走の後(字は試走の前に書いてあり、変えていない)。言い直しは走り直しの前にコミットした',
  }),
  G2_REL: 1e-3,
  flyMin: 1.5,             // kf0(前の器の窓を写した)
  keepTol: 0.05,           // keep(前の器の窓を写した)
  nRest: 6, nCo: 4,        // 本の粒: 止まって置く列 6・共に回して置く列 4(質量 1e-6・0.05・2・20)
});

/** χ と 1 − χ(宣言 —— 自分の重み m ÷ ε²) */
export function chiOf(m, WB = DECL.WB, eps = DECL.eps) { const Ws = m / (eps * eps); return { Ws, chi: WB / (Ws + WB), oneMinusChi: Ws / (Ws + WB) }; }
/** 1 次の刻みの誤差の式 E1 = ½ Ω Δt Ω t */
export const E1 = (om, dt, t) => 0.5 * om * dt * om * t;
/** 単精度の ulp(R) = 2^(⌊log2 R⌋ − 23) */
export const ulp32 = (R) => Math.pow(2, Math.floor(Math.log2(R)) - 23);
/** 丸めの幅 W_R = N · √2 · ulp(R_max) ÷ 2 ÷ L */
export const WR = (N, Rmax, L) => N * Math.SQRT2 * ulp32(Rmax) / 2 / L;
/** 遅れの読みの幅 tol(m) = max(G2_REL × 宣言, 2 · W_R) */
export const tolOf = (decl, wr) => Math.max(DECL.G2_REL * decl, 2 * wr);
const fx = (x) => (typeof x === 'number' && Number.isFinite(x) ? Number(x.toExponential(6)) : x);

/** G1(a)(b) —— rows: [{ turn, dt, dPosD, dPosS, E1, wr }](止まって置いた質量 0・回る箱)・ratio: { quarter, one }(倍精度の dPos(Δt) ÷ dPos(Δt/2))・trans: [{ lagD, lagS, wr, decl }] */
export function g1Of(rows, ratio, trans) {
  const bad = [];
  for (const r of rows) {
    if (!(Math.abs(r.dPosD / r.E1 - 1) <= DECL.G1_REL)) bad.push('E1 ' + r.turn + ' ' + r.dt);
    if (!(Math.abs(r.dPosS - r.dPosD) <= r.wr)) bad.push('round ' + r.turn + ' ' + r.dt);
  }
  for (const k of Object.keys(ratio)) if (!(Math.abs(ratio[k] - 2) <= DECL.G1_RATIO)) bad.push('ratio ' + k);
  for (const t of trans) { if (!(Math.abs(t.lagD - t.decl) <= DECL.G1_TRANS)) bad.push('trans D ' + t.turn); if (!(Math.abs(t.lagS - t.lagD) <= t.wr)) bad.push('trans S ' + t.turn); }
  return { ok: rows.length > 0 && Object.keys(ratio).length > 0 && trans.length > 0 && bad.length === 0, bad };
}

/** G1(c) 空の箱の光 —— dev: 回る箱の光子のずれ ÷ 飛んだ距離(刻み Δt)・devHalf(刻み Δt/2)・neg(鍵を外した写し)・omDt = Ω·Δt */
export function lightOf(dev, devHalf, neg, omDt) {
  const ratio = dev / devHalf;
  const rel = dev / omDt - 1;
  const ok = Number.isFinite(dev) && Math.abs(rel) <= DECL.LIGHT_REL && Math.abs(ratio - 2) <= DECL.LIGHT_RATIO && neg > DECL.LIGHT_NEG * omDt;
  return { dev: fx(dev), devHalf: fx(devHalf), ratio: Number(ratio.toFixed(6)), neg: fx(neg), omDt: fx(omDt), rel: fx(rel), relMax: DECL.LIGHT_REL,
    negMin: fx(DECL.LIGHT_NEG * omDt), restated: DECL.LIGHT_RESTATED, ok };
}

/** G2・G3・round —— cols: { rotRest: [{ m, turn, lagS, lagD, decl, wr }], transRest: [...] }(質量の順・lag は質量 0 の写しを引く前の値) */
export function g23Of(cols) {
  const out = {};
  let okAll = true;
  for (const [name, rows] of Object.entries(cols)) {
    const res = [];
    for (const turn of DECL.turns) {
      const rs = rows.filter((r) => r.turn === turn).sort((a, b) => a.m - b.m);
      const z = rs[0];
      const read = rs.map((r) => ({ m: r.m, decl: r.decl, readS: r.lagS - z.lagS, readD: r.lagD - z.lagD, roundDiff: Math.abs(r.lagS - r.lagD), wr: r.wr, tol: tolOf(r.decl, r.wr) }));
      const g2 = read.filter((q) => q.m > DECL.masses[0]).every((q) => Math.abs(q.readS - q.decl) <= q.tol);
      const round = read.every((q) => q.roundDiff <= q.wr);
      const zero = Math.abs(z.lagS) <= 2 * z.wr;
      let mono = true;
      // 床の上で読む: 宣言が床 2·W_R より小さい段(0.05)は飛ばし、残りを隣どうしで比べる(質量 0 → 2 も床の上で増える事を含む)
      const above = read.filter((q, j) => j === 0 || q.decl > 2 * q.wr);
      for (let j = 1; j < above.length; j++) if (!(above[j].readS - above[j - 1].readS > 2 * above[j].wr)) mono = false;
      const ok = g2 && round && zero && mono && rs.length === DECL.masses.length;
      if (!ok) okAll = false;
      res.push({ turn, n: rs.length, g2, round, zero, mono, ok,
        rows: read.map((q) => ({ m: q.m, decl: fx(q.decl), readS: fx(q.readS), readD: fx(q.readD), diff: fx(q.readS - q.decl), tol: fx(q.tol), roundDiff: fx(q.roundDiff), wr: fx(q.wr) })) });
    }
    out[name] = res;
  }
  return { cols: out, ok: okAll && Object.keys(cols).length === 2 };
}

/** 輪の半径の比(r ÷ r0)の最大と、|r ÷ r0 − 1| の最大。ring = [{ r0, r }] */
export function ringRatio(ring) {
  let mx = 0, dev = 0;
  for (const q of ring) { const k = q.r / q.r0; mx = Math.max(mx, k); dev = Math.max(dev, Math.abs(k - 1)); }
  return { n: ring.length, maxRatio: fx(mx), maxDev: fx(dev) };
}

/** 門(正本の値から) */
export function gatesOf(J) {
  return {
    count: J.count.rest === DECL.nRest && J.count.co === DECL.nCo && J.count.test === 0 && J.count.carry === true && J.count.coordInertia === false && J.count.warnings === 0,
    g1: J.g1.ok === true,
    light: J.light.ok === true,
    g23: J.g23.ok === true,
    kf0: J.kf0.n === DECL.nCo && J.kf0.maxRatio > DECL.flyMin,
    keep: J.keep.n === DECL.nRest + DECL.nCo && J.keep.maxDev < DECL.keepTol,
    rerun: J.rerun.same === true,
    self: J.selfTest.ok === true,
    settle: J.settleUnstable === 0,
  };
}

/** 生の値から門まで(標準の形 —— 器が settleRun で包む部分)。unstable は器が渡す */
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}

/** 自己試験(門の検出力の変異を含む) */
export function selfTest() {
  const bad = []; let cases = 0;
  const chk = (nm, c) => { cases++; if (!c) bad.push(nm); };
  chk('χ: 質量 200 で 1 − χ = 0.1351351', Math.abs(chiOf(200).oneMinusChi - 0.13513513513513514) < 1e-15);
  chk('χ: 質量 0 で 1 − χ = 0', chiOf(0).oneMinusChi === 0);
  chk('E1: 刻み 0.0064・1/4 回転で 2.513274e-4', Math.abs(E1(0.05, 0.0064, 2 * Math.PI * 0.25 / 0.05) - 2.513274e-4) < 1e-9);
  chk('ulp32(100) = 2^-17', ulp32(100) === Math.pow(2, -17));
  const g1row = (dPosD, dPosS) => ({ turn: 0.25, dt: 0.0064, dPosD, dPosS, E1: 2.5e-4, wr: 1e-5 });
  const tr = [{ turn: 0.25, lagD: 7.8e-10, lagS: 1e-7, wr: 1e-5, decl: 7.8e-10 }];
  chk('G1: 式どおりは真', g1Of([g1row(2.5e-4, 2.5e-4 + 5e-6)], { q: 2.0 }, tr).ok === true);
  chk('変異 G1: 式から 2% ずれたら偽', g1Of([g1row(2.55e-4, 2.55e-4)], { q: 2.0 }, tr).ok === false);
  chk('変異 G1: 比が 2 次(4)なら偽', g1Of([g1row(2.5e-4, 2.5e-4)], { q: 4.0 }, tr).ok === false);
  chk('変異 G1: 単精度が丸めの幅の外なら偽', g1Of([g1row(2.5e-4, 2.5e-4 + 2e-5)], { q: 2.0 }, tr).ok === false);
  chk('変異 G1: 並進の倍精度に遅れが在れば偽', g1Of([g1row(2.5e-4, 2.5e-4)], { q: 2.0 }, [{ turn: 0.25, lagD: 1e-6, lagS: 1e-6, wr: 1e-5, decl: 7.8e-10 }]).ok === false);
  chk('光: 1 次の項と合えば真', lightOf(3.2e-4 * 1.003, 1.6e-4 * 1.003, 5.8e-2, 3.2e-4).ok === true);
  chk('変異 光: 回さない(ずれ 5.8e-2)は偽', lightOf(5.8e-2, 5.8e-2, 5.8e-2, 3.2e-4).ok === false);
  chk('変異 光: 否定の対照が効かなければ偽', lightOf(3.2e-4, 1.6e-4, 1e-3, 3.2e-4).ok === false);
  chk('変異 光: 1 次の項より小さ過ぎれば偽(両側)', lightOf(1.6e-4, 0.8e-4, 5.8e-2, 3.2e-4).ok === false);
  chk('変異 光: 1 次の項より 2% 大きければ偽', lightOf(3.2e-4 * 1.02, 1.6e-4 * 1.02, 5.8e-2, 3.2e-4).ok === false);
  chk('変異 光: 刻みの比が 2.1 なら偽', lightOf(3.2e-4, 3.2e-4 / 2.1, 5.8e-2, 3.2e-4).ok === false);
  const col = (f) => DECL.masses.flatMap((m) => DECL.turns.map((turn) => { const d = chiOf(m).oneMinusChi; return { m, turn, lagS: f(m, d), lagD: d, decl: d, wr: 1e-6 }; }));
  const ok23 = g23Of({ rotRest: col((m, d) => d), transRest: col((m, d) => d) });
  chk('G2・G3: 宣言どおりは真', ok23.ok === true);
  chk('変異 G2: 自分の重みを入れない(遅れ 0)は偽', g23Of({ rotRest: col(() => 0), transRest: col((m, d) => d) }).ok === false);
  chk('変異 G2: 質量 200 の遅れが相対 2e-3 ずれたら偽', g23Of({ rotRest: col((m, d) => (m === 200 ? d * (1 + 2e-3) : d)), transRest: col((m, d) => d) }).ok === false);
  chk('変異 round: 単精度と倍精度の差が丸めの幅を越えたら偽', g23Of({ rotRest: col((m, d) => (m === 20 ? d + 5e-6 : d)), transRest: col((m, d) => d) }).ok === false);
  chk('変異 G3: 遅れが減ったら偽', g23Of({ rotRest: col((m, d) => (m === 2000 ? 0.1 : d)), transRest: col((m, d) => d) }).ok === false);
  chk('輪の比: 保たれる輪は dev 0', ringRatio([{ r0: 70, r: 70 }]).maxDev === 0);
  chk('変異 輪: 飛んだ輪は比 > 1.5', ringRatio([{ r0: 70, r: 140 }]).maxRatio > DECL.flyMin);
  const J0 = () => ({ count: { rest: 6, co: 4, test: 0, carry: true, coordInertia: false, warnings: 0 }, g1: { ok: true }, light: { ok: true }, g23: { ok: true },
    kf0: { n: 4, maxRatio: 1.8 }, keep: { n: 10, maxDev: 1e-4 }, rerun: { same: true }, selfTest: { ok: true } });
  chk('門: 全部の型どおりは真', finish(J0(), 0).ok === true);
  chk('変異: 不安定の葉が在れば偽', finish(J0(), 1).ok === false);
  chk('変異: 箱の運びの印が偽なら偽', finish(Object.assign(J0(), { count: { ...J0().count, carry: false } })).ok === false);
  chk('変異: kFrame 0 で飛ばなければ偽', finish(Object.assign(J0(), { kf0: { n: 4, maxRatio: 1.2 } })).ok === false);
  chk('変異: 輪が保たれなければ偽', finish(Object.assign(J0(), { keep: { n: 10, maxDev: 0.06 } })).ok === false);
  chk('変異: 受理の警告が在れば偽', finish(Object.assign(J0(), { count: { ...J0().count, warnings: 1 } })).ok === false);
  return { ok: bad.length === 0, cases, bad };
}
