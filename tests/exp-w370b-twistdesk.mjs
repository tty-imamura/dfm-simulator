// 第370便b(原仮定者の文(2026-12-07)「軸引きずりの捻れ: 軸引きずりに対して、潮汐力や他の軸引きずりなどにより、逆らう動きで生じる捻れ。イオは銀河由来の軸引きずりと、木星や太陽の潮汐力や軸引きずり。地球は銀河由来の軸引きずりと、月や太陽由来の潮汐力や軸引きずり」・
//   統括の検証項目 R576): **〈捻れ〉の試しの形の机の器**(段 twistdesk-370b —— 正本 tests/out/twistdesk-w370b.json)。tests だけ —— アプリは変えない。
// ■ 何をするか: 〈捻れ〉の大きさの式は、原仮定者の文に無い。銀河由来の軸引きずりを土台に、近くの天体の潮汐力と軸引きずりを逆らう側に置いた試しの形 6 つ
//   (小さい方・ブレーキ・積・逆向き・保つ・ずれ —— どれも置いた形で、この模型の式ではない)× 土台の読み 2(銀河由来に限る/どの軸引きずりでも)× 背景の列 5 ×
//   潮汐の応答の係数 k₂/Q 2 列 × 物差し 2(質量あたり・面積あたり)を数え、4 つの比べ(イオ > 金星・イオ > 木星・地球 > 金星・地球 > 木星)が立つ欄の数・順位・
//   地球 ÷ 金星 の比・零の場面 4 つ・並べる列・火星の仮の衛星の格子を、数えの結果として記録する。
//   〔第368便b〕⑨ の〈捻れ〉の検証の経過と、その訂正(2026-12-12)が〈まだ公開の木に無い〉と書いた、机の記録の台本と出力を、この器と正本に置く。
// ■ 入力: 公開の lib 11 本(相対の import —— 天体の表は lib の本の時刻 T1)と、この器の定数(DECL370B —— k₂/Q の与えられた値・q = (B − A)/C・背景 5 列・火星の格子・
//   離心率 —— どれも与えられた値・未照合)。観測の熱流は、公開の文書に既に在る値だけ(OBS_HEAT370B —— 文献の値・未照合。並べるだけ)。html を読まない。入力のファイルは無い。
// ■ 門(数えの結果を記録する —— どの形が〈正しい〉か、順が〈立つ〉かを、合格の条件にしない): ① 零の場面 4 つ ② 手で入力を渡した手順と lib の数の相対の差 ≤ 1e-9
//   ③ 4 つの比べが全部立つ欄の数が、走らせる前に書いた記録の数(RECORD370B.all4)と同じ ④ 地球 ÷ 金星 の比が、記録の桁で同じ ⑤ 有限・NaN 0。
//   火星の仮の衛星の格子と、観測の熱流との桁の差は、記録だけ(門にしない)。
// ■ 言わないこと: 〈捻れ〉の式・量を決めたとは書かない(どれも置いた形)。内部熱は未解決(2026-12-07)—— 観測の熱流と合わせない・〈照合した〉と書かない。
//   潮汐のトルクの式は、比べる為に借りた式(この模型の式ではない)。火星に大きな衛星が有った、とは書かない(仮の衛星を置く条件の記録)。
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 測りの本体を第338便c の settleRun で包む(純関数 —— 走りごとに作り直す)。
//   正本に書く値は St.value・門はその値から作る。門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as E from './lib-w347e-spintorque.mjs';
import * as ZK from './lib-w353zk-lockdef.mjs';
import * as ZF from './lib-w353zf-threecols.mjs';
import * as P from './lib-w353p-cancelstd.mjs';
import * as K from './lib-w352k-spinform.mjs';
import * as G3 from './lib-w348h-axisgeo3.mjs';
import * as SC from './lib-w350b-sphereconv.mjs';
import * as H from './lib-w347h-axisdiff.mjs';
import * as C from './lib-w348c-axisbalance.mjs';
import * as SP from './lib-w351c-srcparts.mjs';
import * as TL from './lib-w337c-tidelock.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w370b-twistdesk-1';
export const OUT_MAIN = 'tests/out/twistdesk-w370b.json';
export const TARGET = 'tests/exp-w370b-twistdesk.mjs';
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
/** 閉包に仮の値の lib が入る(第353便zk の lib を通して —— この器は仮の値を読まない)。正本の最上位に印 */
export const PROV_KEYS = Object.freeze(['earth.precSense', 'earth.psiA.rate', 'mars.prec.rate', 'venus.prec.rate', 'venus.spin.period']);
export const NOT_CLAIM = Object.freeze([
  '〈捻れ〉の式・量を決めたとは書かない —— 6 つの形は、どれも置いた形(この模型の式ではない)',
  '内部熱は未解決(2026-12-07)—— 観測の熱流と合わせない・観測の値は文献の値・未照合',
  '潮汐のトルクの式は比べる為に借りた式 —— k₂/Q は与えられた値・未照合',
  '火星に大きな衛星が有った、とは書かない(仮の衛星を置く条件の記録)',
  'どの形が正しいか・順が立つかを、合格の条件にしない(数えの結果の記録)',
  'アプリ・エンジン・内蔵の本・lib の本文は変えない(html を読まない)']);

/** 走らせる前に書いた宣言(後から変えない) */
export const DECL370B = Object.freeze({
  forms: Object.freeze({
    min: '小さい方: P = min(N_土台, N_逆) × abs(g)。N_土台 = I abs(s) abs(g × ŝ)',
    brake: 'ブレーキ(逆らう側のトルク × 土台の率): P = N_逆 × abs(g)',
    product: '積の形: P = N_逆 × abs(g × ŝ)',
    opposite: '逆向きの成分だけ: P = abs(g) × [Σ N_t,j c_j + Σ N_ax(ω_j) max(0, −ĝ·ω̂_j)](ロックの相手 c = 1・ほかは max(0, −τ̂_j·ĝ))',
    hold: '保つ(向きを保つ潮汐の物差し): P = abs(g) × Σ N_r,j・N_r,j = 1.5 G M_j / a_j³ × q × I',
    offset: '土台との向きのずれ: P = I abs(s) abs(g) Σ abs(ω_j)(1 − ĝ·ω̂_j)/2',
  }),
  tideTorque: 'N_t,j = 1.5 (k₂/Q) G M_j² R⁵ / a_j⁶(比べる為に借りた式)・N_ax(v) = I abs(s) abs(v × ŝ)',
  readings: Object.freeze({ R1: '土台は銀河由来の軸引きずりに限る', R2: '土台は、どの軸引きずりでも(背景と局所の全部が順に土台に成り、残りが逆らう側)' }),
  cols: Object.freeze({
    Ug: '主(金星で太陽由来の分と等大・本の向き)', U: '主の大きさ・太陽系の基準の軸の向き',
    Cg: '対照 (ア) 銀河の外から見た大きさ(1 倍・本の向き —— 参考)',
    G1: '対照 (イ) 銀河の中心部を、遠くの 1 つの源として足した分(中心部に直接由来する分の対照)', C: '足し: 1 倍・太陽系の基準の軸の向き' }),
  k2q: Object.freeze({ K1: '共通 1e-2', K2: '与えられた値・未照合(地球 0.000937・月 6.4e-4・イオ 0.015・火星 0.00168・ほかは 1e-2)' }),
  q: 1e-5,
  scales: Object.freeze({ PM: 'P ÷ 質量 [W/kg]', PA: 'P ÷ 表面積 [W/m²]' }),
  bodies: Object.freeze(['Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Moon', 'Io']),
  sources: 'イオ = 木星・太陽/地球 = 太陽 + 月(足して打ち消さない)/月 = 太陽・地球/金星・水星・火星・木星・土星 = 太陽/エウロパ(並べるだけ)= 木星・太陽',
  listCols: '並べる列: 金星 + 地球の潮汐(内合)・木星 + ガリレオ衛星 4 つ・火星 + フォボスとダイモス(主の列だけ)',
  marsGrid: Object.freeze({ massRatio: Object.freeze([1e-4, 3e-4, 1e-3, 3e-3, 1e-2, 1.23e-2, 3e-2, 1e-1]), radiiMars: Object.freeze([3, 5, 10, 20, 30, 40, 60]), modes: Object.freeze(['sync', 'nonsync']) }),
  ecc: Object.freeze({ Moon: 0.0549, Io: 0.0041, Europa: 0.009 }),
  gates: Object.freeze({
    zero: '零の場面 4 つ(源も背景も無い/逆らう側 0 の読み 1/土台 0 の読み 1/天体 2 つの読み 1)の 6 つの形が、尺度 × 1e-12 の内(尺度 = 同じ天体の主の列の 6 つの形の最大)・天体 2 つの読み 2 のブレーキの形は > 0',
    steps: '手で入力を渡した手順と lib の数の相対の差 ≤ 1e-9(地球–太陽・イオ–木星・月–地球・金星–太陽)',
    all4: '4 つの比べが全部立つ欄の数(各 20 欄)が RECORD370B.all4 と同じ',
    ev: '地球 ÷ 金星 の比(主の列・読み 1・質量あたり)を RECORD370B.ev の桁に丸めて、記録と同じ',
    finite: '正本の数の葉が全部有限',
  }),
  stepTol: 1e-9, zeroTol: 1e-12,
});
/** 走らせる前に書いた、元の記録の数(印字の桁)—— 門 ③ ④ が見る */
export const RECORD370B = Object.freeze({
  all4: Object.freeze({ 'min|R1': 6, 'min|R2': 6, 'brake|R1': 0, 'brake|R2': 0, 'product|R1': 8, 'product|R2': 12, 'opposite|R1': 0, 'opposite|R2': 0, 'hold|R1': 20, 'hold|R2': 12, 'offset|R1': 0, 'offset|R2': 0 }),
  ev: Object.freeze({ 'K1|brake': '0.867', 'K1|product': '0.880', 'K1|opposite': '0.393', 'K1|hold': '1.34', 'K2|brake': '0.081', 'K2|opposite': '0.037', 'K2|hold': '1.34' }),
});
/** 観測の熱流 [W] —— 公開の文書(docs/PHYSICS.md の内部熱の本の節 ⑥)に既に在る値だけ。文献の値・未照合(並べるだけ —— 合わせない)。金星は宣言の区間の中央 */
export const OBS_HEAT370B = Object.freeze({ Venus: 2.058e13, Earth: 4.7e13, Jupiter: 3.35e17, Io: 1.00e14 });
export const OBS_MARK370B = '文献の値・未照合(公開の文書に既に在る値 —— 並べるだけ)';

const FORMS = Object.freeze(['min', 'brake', 'product', 'opposite', 'hold', 'offset']);
const add = (a, b) => a.map((x, i) => x + b[i]), scl = (a, s) => a.map((x) => x * s), dot = (a, b) => a.reduce((s, x, i) => s + x * b[i], 0), nrm = (a) => Math.sqrt(dot(a, a));
const crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const m = nrm(a); return m > 0 ? scl(a, 1 / m) : [0, 0, 0]; };
const perpPair = (a) => { const t = Math.abs(a[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0], e2 = unit(crs(a, t)), e3 = crs(a, e2); return [e2, e3]; };
const PI2 = 2 * Math.PI;

/** 測りの本体(純関数 —— 呼ぶたびに lib の表から作り直す) */
export function runAll() {
  const t0 = Date.now();
  const T1 = E.t1Table(), GEO = E.geometry(), G = TL.G_SI;
  const V = (id, k) => TL.BODY_SRC[id][k][0];
  /* lib の spinRot と同じ手順(形 M1・読み C2・成分 (S)・規則の半径・k 1)を、組の入力を手で渡して数える */
  const GL = H.gaussLegendre(K.DECL.ballN), F = K.formOf('M1');
  function spinRotP({ m, Ms, sAx, ws, a, nHat }, nPhase = K.DECL.nPhase) {
    const Rr = G3.YK * m, Rs = G3.YK * Ms;
    const x0 = crs(sAx, nHat), x = nrm(x0) > 1e-12 ? unit(x0) : perpPair(nHat)[0], y = crs(nHat, x);
    const radii = GL.x.map((xi, i) => { const rho = 0.5 * Rr * (xi + 1); return [SC.equivR(Rr, rho), 0.5 * Rr * GL.w[i] * 5 * Math.pow(rho, 4) / Math.pow(Rr, 5)]; });
    const spin = scl(sAx, ws), kernel = { kind: 'ball', al: F.al }, rot = F.form === 'M' ? { form: 'M' } : { form: 'q', q: F.q };
    let Om = [0, 0, 0];
    for (const [Ri, wt] of radii) {
      let mW = [0, 0, 0];
      for (let j = 0; j < nPhase; j++) {
        const ph = PI2 * (j + 0.5) / nPhase, rh = add(scl(x, Math.cos(ph)), scl(y, Math.sin(ph)));
        const f = G3.makeField3({ sources: [{ m: Ms, R: Rs, p: scl(rh, -a), v: [0, 0, 0], spin }], recv: { m, R: Ri, p: [0, 0, 0], v: [0, 0, 0] }, W0: 0, extraW: 0, kernel, rot, self: true, mut: null });
        mW = add(mW, scl(G3.rot3('W', f, [0, 0, 0], { Rb: Ri }), 1 / nPhase));
      }
      Om = add(Om, scl(mW, wt));
    }
    return Om;
  }
  const checks = {};
  for (const [id, src] of [['Earth', 'Sun'], ['Io', 'Jupiter'], ['Moon', 'EarthHi'], ['Venus', 'Sun']]) {
    const Pi = SP.pairInput(T1, GEO, id, src), mine = spinRotP(Pi), lib = ZF.localAtLam(id, src, 1);
    checks[id + '|' + src] = { mine: nrm(mine), lib: nrm(lib), relDiff: nrm(add(mine, scl(lib, -1))) / nrm(lib) };
  }
  /* 背景(土台)の列 */
  const OMG = nrm(ZF.bgUnit()), uV = ZF.uVenus();
  const bgN = unit(ZF.bgUnit()), bgG = unit(P.bg1(T1, GEO, 'Gm', 'L'));
  const COLS = [
    { col: 'Ug', u: uV, dir: bgG }, { col: 'U', u: uV, dir: bgN }, { col: 'Cg', u: 1, dir: bgG },
    { col: 'G1', u: 2.7e-7 * 0.3768003104939056 * uV, dir: bgG }, { col: 'C', u: 1, dir: bgN },
  ];
  const K2Q = { K1: () => 1e-2, K2: (id) => ({ Earth: 0.000937, Moon: 6.4e-4, Io: 0.015, Mars: 0.00168 })[id] ?? 1e-2 };
  const QBA = DECL370B.q;
  /* 天体と源 */
  const sHatOf = (id, src) => unit(K.spinRot(T1, GEO, id, src, { part: 'S' }).sHat);
  const wJ = GEO['Io|Jupiter'].s, wE = GEO['Earth|Sun'].w, wMars = GEO['Mars|Sun'].w;
  const aMoon = V('Moon', 'a'), nMoon = PI2 / V('Moon', 'porb');
  const planetSun = (id) => { const b = ZK.bodyOf(id); return { name: 'Sun', Mj: V('Sun', 'M'), a: b.a, om: ZF.localAtLam(id, 'Sun', 1), nVec: scl(GEO[id + '|Sun'].n, b.nOrb), locked: ['Mercury', 'Venus'].includes(id) }; };
  function satSrc(id, host, hostSrc) {
    const b = ZK.bodyOf(id), sg = ZK.sigmaHost(id);
    const sunOrbit = host === 'Earth' ? GEO['Moon|Sun'].n : GEO['Io|Sun'].n, nH = PI2 / V(host, 'porb');
    return [{ name: 'Sun', Mj: V('Sun', 'M'), a: V(host, 'aHel'), om: ZF.localAtLam(id, 'Sun', 1), nVec: scl(sunOrbit, nH), locked: false },
      { name: host, Mj: V(host, 'M'), a: b.a, om: scl(ZF.localAtLam(id, hostSrc, 1), sg), nVec: scl(GEO[id + '|' + hostSrc].n, b.nOrb), locked: true, sigma: sg }];
  }
  /* 小さい源(衛星)が惑星に及ぼす (S) —— 衛星は同期の自転〔置いた形〕 */
  const moonOnPlanet = (planetM, moonM, a, nOrbMoon, axis, nHat, name, locked = false) => ({ name, Mj: moonM, a, om: spinRotP({ m: planetM, Ms: moonM, sAx: axis, ws: nOrbMoon, a, nHat }), nVec: scl(nHat, nOrbMoon), locked });
  function body(id) {
    if (id === 'Europa') {
      const M = V('Europa', 'M'), R = V('Europa', 'R'), a = V('Europa', 'a'), n = PI2 / V('Europa', 'porb'), sg = ZK.sigmaHost('Io');
      const Pj = SP.pairInput(T1, GEO, 'Io', 'Jupiter'), Ps = SP.pairInput(T1, GEO, 'Io', 'Sun');
      const omJ = scl(spinRotP({ ...Pj, m: M, a }), sg), omS = spinRotP({ ...Ps, m: M });
      return { id, M, R, I: V('Europa', 'C') * M * R * R, s: n, sHat: sHatOf('Io', 'Jupiter'),
        srcs: [{ name: 'Sun', Mj: V('Sun', 'M'), a: V('Jupiter', 'aHel'), om: omS, nVec: scl(GEO['Io|Sun'].n, PI2 / V('Jupiter', 'porb')), locked: false },
          { name: 'Jupiter', Mj: V('Jupiter', 'M'), a, om: omJ, nVec: scl(GEO['Io|Jupiter'].n, n), locked: true, sigma: sg }] };
    }
    const b = ZK.bodyOf(id), base = { id, M: b.M, R: b.R, I: b.I, s: Math.abs(b.spin) };
    if (id === 'Moon') return { ...base, sHat: sHatOf('Moon', 'EarthHi'), srcs: satSrc('Moon', 'Earth', 'EarthHi') };
    if (id === 'Io') return { ...base, sHat: sHatOf('Io', 'Jupiter'), srcs: satSrc('Io', 'Jupiter', 'Jupiter') };
    const srcs = [planetSun(id)];
    if (id === 'Earth') srcs.push(moonOnPlanet(b.M, V('Moon', 'M'), aMoon, nMoon, GEO['Moon|EarthHi'].w, GEO['Moon|EarthHi'].n, 'Moon'));
    return { ...base, sHat: sHatOf(id, 'Sun'), srcs };
  }
  function listSrcs(id) {
    if (id === 'Venus') {
      const dInf = ZK.synAvg().dInf, bv = ZK.bodyOf('Venus');
      return [{ name: 'Earth', Mj: V('Earth', 'M'), a: dInf, om: spinRotP({ m: bv.M, Ms: V('Earth', 'M'), sAx: wE, ws: PI2 / V('Earth', 'spin'), a: dInf, nHat: GEO['Venus|Sun'].n }), nVec: scl(GEO['Venus|Sun'].n, bv.nOrb - ZK.bodyOf('Earth').nOrb), locked: true }];
    }
    if (id === 'Jupiter') return ['Io', 'Europa', 'Ganymede', 'Callisto'].map((m) => moonOnPlanet(V('Jupiter', 'M'), V(m, 'M'), V(m, 'a'), PI2 / V(m, 'porb'), wJ, wJ, m));
    if (id === 'Mars') return ['Phobos', 'Deimos'].map((m) => moonOnPlanet(V('Mars', 'M'), V(m, 'M'), V(m, 'a'), PI2 / V(m, 'porb'), wMars, wMars, m));
    return [];
  }
  /* 6 つの形 */
  function cands(B, b, opp) {
    const bm = nrm(b); if (!(bm > 0)) return { min: 0, brake: 0, product: 0, opposite: 0, hold: 0, offset: 0 };
    const bh = scl(b, 1 / bm), sv = scl(B.sHat, B.s);
    const Nax = (v) => B.I * B.s * nrm(crs(v, B.sHat));
    const Nt = opp.tides.reduce((s, t) => s + t.N, 0), Nd = opp.drags.reduce((s, v) => s + Nax(v), 0), Nopp = Nt + Nd;
    const Nbase = B.I * B.s * nrm(crs(b, B.sHat));
    const N3t = opp.tides.reduce((s, t) => { const c = t.locked ? 1 : Math.max(0, -dot(unit(add(t.nVec, scl(sv, -1))), bh)); return s + t.N * c; }, 0);
    const N3d = opp.drags.reduce((s, v) => s + Nax(v) * Math.max(0, -dot(unit(v), bh)), 0);
    return {
      min: Math.min(Nbase, Nopp) * bm, brake: Nopp * bm, product: Nopp * nrm(crs(b, B.sHat)), opposite: bm * (N3t + N3d),
      hold: bm * opp.tides.reduce((s, t) => s + t.Nr, 0),
      offset: B.I * B.s * bm * opp.drags.reduce((s, v) => s + nrm(v) * (1 - dot(unit(v), bh)) / 2, 0),
    };
  }
  const tidesOf = (B, srcs, k2q) => { const k = K2Q[k2q](B.id);
    return srcs.map((s) => ({ name: s.name, N: 1.5 * k * G * s.Mj * s.Mj * Math.pow(B.R, 5) / Math.pow(s.a, 6), Nr: 1.5 * G * s.Mj / Math.pow(s.a, 3) * QBA * B.I, nVec: s.nVec, locked: s.locked })); };
  function evalBody(B, g, k2q, { extra = [], reading } = {}) {
    const srcs = [...B.srcs, ...extra], tides = tidesOf(B, srcs, k2q), drags = srcs.map((s) => s.om);
    if (reading === 1) return cands(B, g, { tides, drags });
    const bases = [g, ...drags].filter((v) => nrm(v) > 0), out = Object.fromEntries(FORMS.map((k) => [k, 0]));
    bases.forEach((b) => { const others = [g, ...drags].filter((v) => v !== b && nrm(v) > 0); const c = cands(B, b, { tides, drags: others }); for (const k of FORMS) out[k] += c[k]; });
    return out;
  }
  /* 走り */
  const IDS = DECL370B.bodies, ALL = [...IDS, 'Europa'];
  const BODIES = Object.fromEntries(ALL.map((id) => [id, body(id)]));
  const LIST = Object.fromEntries(['Venus', 'Jupiter', 'Mars'].map((id) => [id, listSrcs(id)]));
  const area = (B) => 4 * Math.PI * B.R * B.R;
  const srcMag = {};
  for (const id of ALL) srcMag[id] = BODIES[id].srcs.map((s) => ({ src: s.name, om: nrm(s.om), angToBgDeg: Math.acos(dot(unit(s.om), bgG)) * 180 / Math.PI }));
  for (const id of ['Venus', 'Jupiter', 'Mars']) srcMag[id + '+list'] = LIST[id].map((s) => ({ src: s.name, om: nrm(s.om) }));
  const rankCell = (vals) => {
    const ord = IDS.slice().sort((a, b) => vals[b] - vals[a]), rk = (id) => ord.indexOf(id) + 1;
    return { order: ord, c4: [rk('Io') < rk('Venus'), rk('Io') < rk('Jupiter'), rk('Earth') < rk('Venus'), rk('Earth') < rk('Jupiter')], mercury: rk('Mercury'), moon: rk('Moon'), mars: rk('Mars'),
      vjOverSM: [rk('Venus') < rk('Saturn'), rk('Venus') < rk('Mars'), rk('Jupiter') < rk('Saturn'), rk('Jupiter') < rk('Mars')] };
  };
  const tables = {}, cells = [];
  for (const col of COLS) {
    const g = scl(col.dir, col.u * OMG);
    for (const reading of [1, 2]) for (const k2q of ['K1', 'K2']) for (const withL of [false, true]) {
      if (withL && col.col !== 'Ug') continue;
      const key = [col.col, 'R' + reading, k2q, withL ? 'L' : '-'].join('|');
      tables[key] = {};
      for (const id of ALL) { const B = BODIES[id], r = evalBody(B, g, k2q, { reading, extra: withL ? (LIST[id] || []) : [] });
        tables[key][id] = Object.fromEntries(FORMS.map((k) => [k, { P: r[k], PM: r[k] / B.M, PA: r[k] / area(B) }])); }
      for (const k of FORMS) for (const m of ['PM', 'PA']) {
        const vals = Object.fromEntries(IDS.map((id) => [id, tables[key][id][k][m]]));
        cells.push({ form: k, col: col.col, reading, k2q, L: withL, scale: m, ...rankCell(vals) });
      }
    }
  }
  /* 零の場面 */
  const zero = {};
  { const B = BODIES.Io, g = scl(bgG, uV * OMG), none = { ...B, srcs: [] }, two = { ...B, srcs: [B.srcs[1]] };
    zero.noSrcNoBg = { R1: evalBody(none, [0, 0, 0], 'K1', { reading: 1 }), R2: evalBody(none, [0, 0, 0], 'K1', { reading: 2 }) };
    zero.noOppR1 = evalBody(none, g, 'K1', { reading: 1 });
    zero.noBaseR1 = evalBody(B, [0, 0, 0], 'K1', { reading: 1 });
    zero.twoBodyR1 = evalBody(two, [0, 0, 0], 'K1', { reading: 1 });
    zero.twoBodyR2 = evalBody(two, [0, 0, 0], 'K1', { reading: 2 });
    zero.scaleIo = Math.max(...FORMS.map((k) => tables['Ug|R1|K1|-'].Io[k].P));
  }
  /* 比べる列: 離心の潮汐の熱(同期の衛星だけ —— 比べる為に借りた式・e は与えられた値・未照合) */
  const ecc = {};
  for (const id of ['Moon', 'Io', 'Europa']) { const B = BODIES[id], h = B.srcs[1], n = nrm(h.nVec);
    for (const k2q of ['K1', 'K2']) { const k = K2Q[k2q](id), Ed = 10.5 * k * G * h.Mj * h.Mj * Math.pow(B.R, 5) * n * DECL370B.ecc[id] ** 2 / Math.pow(h.a, 6); ecc[id + '|' + k2q] = { P: Ed, PM: Ed / B.M, PA: Ed / area(B) }; } }
  /* 火星の仮の衛星の格子 */
  const mars = {};
  { const B0 = BODIES.Mars, g = scl(bgG, uV * OMG), RM = B0.R, MM = B0.M, QS = DECL370B.marsGrid.massRatio, XS = DECL370B.marsGrid.radiiMars;
    const base = { V: {}, J: {} };
    for (const reading of [1, 2]) for (const k2q of ['K1', 'K2']) { const kk = reading + '|' + k2q;
      base.V[kk] = evalBody(BODIES.Venus, g, k2q, { reading }); base.J[kk] = evalBody(BODIES.Jupiter, g, k2q, { reading });
      mars['now|' + kk] = { sunOnly: evalBody(B0, g, k2q, { reading }), withPhobosDeimos: evalBody(B0, g, k2q, { reading, extra: LIST.Mars }) }; }
    const grid = [];
    for (const q of QS) for (const x of XS) { const a = x * RM, Mj = q * MM, n = Math.sqrt(G * (MM + Mj) / a ** 3);
      const src = moonOnPlanet(MM, Mj, a, n, wMars, wMars, 'hyp');
      for (const mode of ['sync', 'nonsync']) { const B = mode === 'sync' ? { ...B0, s: n, sHat: wMars } : B0, ext = [{ ...src, locked: mode === 'sync' }];
        for (const reading of [1, 2]) for (const k2q of ['K1', 'K2']) { const kk = reading + '|' + k2q, r = evalBody(B, g, k2q, { reading, extra: ext }), row = { q, x, mode, reading, k2q };
          for (const k of FORMS) { const pm = r[k] / MM, pa = r[k] / area(B0);
            row[k] = { gtV_PM: pm > base.V[kk][k] / BODIES.Venus.M, gtJ_PM: pm > base.J[kk][k] / BODIES.Jupiter.M, gtV_PA: pa > base.V[kk][k] / area(BODIES.Venus), gtJ_PA: pa > base.J[kk][k] / area(BODIES.Jupiter) }; }
          grid.push(row); } } }
    mars.grid = grid;
  }
  /* ── 要約(数えるだけ)── */
  const S = { all4: {}, orders: {}, nums: {}, ev: {}, list: {}, marsGrid: {}, marsNow: {}, ecc, zero, checks, srcMag, obsHeat: {} };
  for (const k of FORMS) for (const r of [1, 2]) {
    const cs = cells.filter((c) => c.form === k && c.reading === r && !c.L), uniq = (f) => [...new Set(cs.map(f))].sort((a, b) => a - b);
    S.all4[k + '|R' + r] = { cells: cs.length, all4: cs.filter((c) => c.c4.every(Boolean)).length, per: [0, 1, 2, 3].map((i) => cs.filter((c) => c.c4[i]).length),
      mercury: uniq((c) => c.mercury), moon: uniq((c) => c.moon), mars: uniq((c) => c.mars), vjOverSM: [0, 1, 2, 3].map((i) => cs.filter((c) => c.vjOverSM[i]).length) };
    S.list[k + '|R' + r] = cells.filter((c) => c.form === k && c.reading === r && c.L).map((c) => ({ k2q: c.k2q, scale: c.scale, order: c.order.join('>'), c4: c.c4.map((b) => (b ? '○' : '×')).join('') }));
  }
  for (const key of ['Ug|R1|K1|-', 'Ug|R2|K1|-', 'Ug|R1|K2|-', 'Ug|R2|K2|-', 'U|R1|K1|-', 'Cg|R1|K1|-', 'G1|R1|K1|-', 'G1|R2|K1|-']) for (const k of FORMS) for (const m of ['PM', 'PA']) {
    const c = cells.find((x) => [x.col, 'R' + x.reading, x.k2q, x.L ? 'L' : '-'].join('|') === key && x.form === k && x.scale === m);
    S.orders[key + '|' + k + '|' + m] = c.order.join('>') + '  ' + c.c4.map((b) => (b ? '○' : '×')).join('');
  }
  for (const key of ['Ug|R1|K1|-', 'Ug|R2|K1|-', 'Ug|R1|K2|-', 'Cg|R1|K1|-']) { S.nums[key] = {};
    for (const id of ALL) S.nums[key][id] = Object.fromEntries(FORMS.map((k) => [k, { P: tables[key][id][k].P, PM: tables[key][id][k].PM, PA: tables[key][id][k].PA }])); }
  for (const key of ['Ug|R1|K1|-', 'Ug|R2|K1|-', 'Ug|R1|K2|-', 'Ug|R2|K2|-']) for (const k of FORMS) for (const m of ['PM', 'PA']) S.ev[key + '|' + k + '|' + m] = tables[key].Earth[k][m] / tables[key].Venus[k][m];
  for (const k of FORMS) for (const r of [1, 2]) for (const kq of ['K1', 'K2']) for (const mode of ['sync', 'nonsync']) for (const m of ['PM', 'PA']) {
    const rows = mars.grid.filter((g) => g.reading === r && g.k2q === kq && g.mode === mode);
    const minQ = DECL370B.marsGrid.radiiMars.map((x) => { const ok = rows.filter((g) => g.x === x && g[k]['gtV_' + m] && g[k]['gtJ_' + m]).map((g) => g.q); return ok.length ? Math.min(...ok) : null; });
    const moonPt = rows.find((g) => g.x === 60 && g.q === 1.23e-2);
    S.marsGrid[[k, 'R' + r, kq, mode, m].join('|')] = { minQbyX: Object.fromEntries(DECL370B.marsGrid.radiiMars.map((x, i) => [x, minQ[i]])), moonPoint: moonPt ? (moonPt[k]['gtV_' + m] && moonPt[k]['gtJ_' + m]) : null,
      nOk: rows.filter((g) => g[k]['gtV_' + m] && g[k]['gtJ_' + m]).length, n: rows.length };
  }
  for (const kk of Object.keys(mars).filter((k) => k.startsWith('now|'))) S.marsNow[kk] = mars[kk];
  /* 観測の熱流(公開の文書に在る値 —— 文献の値・未照合)との桁の差: log10(観測 ÷ 形の熱)—— 並べるだけ */
  for (const key of ['Ug|R1|K1|-', 'Cg|R1|K1|-']) { S.obsHeat[key] = {};
    for (const id of Object.keys(OBS_HEAT370B)) S.obsHeat[key][id] = Object.fromEntries(FORMS.map((k) => { const p = tables[key][id][k].P; return [k, p > 0 ? Math.log10(OBS_HEAT370B[id] / p) : null]; })); }
  S.bg = { uV, OMG };
  S.wallSec = (Date.now() - t0) / 1000;
  return S;
}

/** 門(正本の値から —— 数えの結果を記録する。どの形が正しいかは門にしない) */
export function gatesOf(S) {
  const g = {};
  const z = S.zero, tol = DECL370B.zeroTol * z.scaleIo, small = (r) => FORMS.every((k) => Math.abs(r[k]) <= tol);
  g.zero = small(z.noSrcNoBg.R1) && small(z.noSrcNoBg.R2) && small(z.noOppR1) && small(z.noBaseR1) && small(z.twoBodyR1) && z.twoBodyR2.brake > 0 && z.scaleIo > 0;
  g.steps = Object.values(S.checks).length === 4 && Object.values(S.checks).every((c) => c.relDiff <= DECL370B.stepTol);
  g.all4 = Object.entries(RECORD370B.all4).every(([k, v]) => S.all4[k] && S.all4[k].cells === 20 && S.all4[k].all4 === v);
  const rnd = (x, s) => Number(x).toPrecision(s.replace('.', '').replace(/^0+/, '').length);   // 記録の字の有効数字の桁で丸める('0.081' → 2 桁・'1.34' → 3 桁)
  g.ev = Object.entries(RECORD370B.ev).every(([k, s]) => { const [kq, f] = k.split('|'), v = S.ev['Ug|R1|' + kq + '|-|' + f + '|PM']; return Number(rnd(v, s)) === Number(s); });
  const fin = (x) => (typeof x === 'number' ? Number.isFinite(x) : x && typeof x === 'object' ? Object.values(x).every(fin) : true);
  g.finite = fin(S);
  return g;
}
export const CODE = () => {
  const seen = new Set(), stack = [TARGET];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/from '\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
};
export async function main() {
  const OUT = process.env.W370B_OUT ? (path.isAbsolute(process.env.W370B_OUT) ? process.env.W370B_OUT : path.join(ROOT, process.env.W370B_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第370便b twistdesk(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  let wallSec = null;
  const St = settleRun(() => { const R = runAll(); if (wallSec === null) wallSec = R.wallSec; delete R.wallSec; return R; });
  const R = St.value, gates = gatesOf(R);
  const out = { version: HARNESS_VERSION, generator: TARGET, target: TARGET,
    ruling: '原仮定者の文(2026-12-07)「軸引きずりの捻れ: …」・「火星は、大きな衛星が有った可能性も推測」・「内部熱は未解決とする」・統括の検証項目 R576',
    provisional: true, provKeys: PROV_KEYS.slice(), provMark: '仮・未照合(閉包の lib が使う鍵 —— この器は値を読まない)',
    decl: DECL370B, record: RECORD370B, obsHeatW: OBS_HEAT370B, obsMark: OBS_MARK370B, notClaim: NOT_CLAIM, ...R, gates, ok: Object.values(gates).every(Boolean), wallSec };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第370便b', target: TARGET, code: CODE(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'twistdesk', engine: 'Node(html を読まない —— 公開の lib 11 本を相対の import で呼ぶ純関数)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
