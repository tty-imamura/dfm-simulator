// 第370便c(原仮定者の文(2026-12-13)の確認事項 1・2 —— 歳差運動の向きの説明と、ジャイロトルク効果の説明・統括の検証項目 R577): **歳差の向きの器**
//   (段 gyrodir-370c —— 正本 tests/out/gyrodir-w370c.json)。**診断だけ** —— 式・エンジン・受理器・内蔵の本・在位の正本は変えない。
// ■ 何をするか(入力は、公開の木の 2 つのファイルだけ —— html を読まない・純関数)
//   入力: tests/data-w318c-solar16-input.json の 16 体の自転軸(傾き・方位)と自転の符号 /tests/out/heatbudget-w368b.json の銀河の極 ĝ(/nums/C/g0)と公転の極 L̂(/nums/Lhat)。
//   銀河由来の軸引きずりの回転軸の向き Ω̂ は、tests/lib-w368b-heatbudget.mjs の galaxyDeclOf の宣言(向き −ĝ —— sign −1)から取る。
//   σ = sgn(s) ŝ(自転のベクトルの向き)・〈自転軸を Ω̂ へ向ける力〉の向き d = Ω̂ −(Ω̂·σ)σ・それを自転の向きに 90 度進めた向き σ × d・
//   今の式の歳差の経路(経路 B)の向き −Ω̂ × σ(式 dŝ/dt = g [ ρ sgn(s) Ω⊥ − (1 − ρ) Ω × ŝ ] の第 2 項 —— tests/lib-w368a-gyro.mjs の注・EQ-195)。
//   ① 16 体の差 |σ × d −(−Ω̂ × σ)| ② 太陽と 8 惑星の表(力の向き・歳差の回り —— 自転に対して・公転に対して)③ σ と Ω̂・σ と L̂ の角 ④ Ω̂ と L̂ の角
//   ⑤ こま 3 例(鉛直 z・重力が軸を倒す力を、同じ決まりで 90 度進める)⑥ 零試験(σ ∥ Ω̂)と否定の対照(90 度を逆に進めた d × σ)。
//   比べる列(〈今の式〉ではない): Ω̂ を L̂ に替えた時の、力の向きと歳差の回り(記録だけ)。
// ■ 決まり: 読みを合格の条件にしない —— ② の表・σ·Ω̂ と σ·L̂ の符号の揃い・比べる列は、数えの結果として記録するだけ(門にしない)。
//   門は、宣言した幅(①⑤)・零試験と否定の対照(⑥)・走らせる前に置いた角の印字(③④ —— 0.01° の桁)・入力の名の当て・走り直し(settle)だけ。
// ■ 言わないこと: 〈照合した〉〈示した〉〈確かめた〉と書かない。歳差の向きの観測の記録は無い(惑星ごとの歳差の向きは、照合の行ではない)。
//   銀河由来の回転軸の向き(今の式 −ĝ と、2026-12-13 の文)と、経路 A(起きる/倒れる・比率 ρ)と 90 度の文は、開いている問い —— どの読みも選ばない。式は変えていない。
// 標準の形(一行の型 —— tests/lib-w361f-unstablefix.mjs の LIST): 本体を第338便c の settleRun で包む。正本に書く値は St.value・門はその値から。
//   門が落ちたら、または尺度の走り直しで構造が変わる葉が在れば、終了コード 1。
// 第371便c(原仮定者の文「その観測結果が、太陽系の公転の向きと極である」(2026-12-13)・統括の検証項目 R583)—— 版 2: 本 📒 の galaxyAxial の向きが、太陽系の公転の極 +L̂
//   に成った(入力の正本の /nums/galMain —— 本の宣言と同じ値)。版 1 の行(rows —— Ω̂ = −ĝ・門 ①〜⑥)は、前の宣言の向きの列として、そのまま残す(公開の文書の前の節の表は、
//   この行の印字)。足した塊 book(Ω̂ = 本の宣言の向き): 16 体の行・9 行の数え・門 ⑦(本の向きと L̂ の差・L̂ に替えた列と 16 体で同じ)・⑧(9 行の角の印字)・⑨(経路の差と否定の対照)。
//   版 1 の門 ①〜⑥ の宣言は変えない。
//
// 使い方: node tests/exp-w370c-gyrodir.mjs   W370C_OUT=<json>(試走)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { settleRun } from './lib-w338c-recheck.mjs';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { galaxyDeclOf } from './lib-w368b-heatbudget.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w370c-gyrodir-2';
export const OUT_MAIN = 'tests/out/gyrodir-w370c.json';
export const IN_BODIES = 'tests/data-w318c-solar16-input.json';
export const IN_AXES = 'tests/out/heatbudget-w368b.json';
export const TARGET = IN_BODIES;
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

// 入力の並び(天体の名は、自転軸の出どころの字 /bodies/i/spinAxis/source の先頭で当てる)
export const ORDER = Object.freeze(['太陽', '水星', '金星', '地球', '月', '火星', '木星', 'イオ', 'エウロパ', 'ガニメデ', 'カリスト', '土星', 'タイタン', '天王星', '海王星', 'トリトン']);
export const NINE = Object.freeze(['太陽', '水星', '金星', '地球', '火星', '木星', '土星', '天王星', '海王星']);

/** 走らせる前に置いた宣言(幅と、角の印字 —— 0.01° の桁。印字は、同じ式・同じ入力で、走らせる前に数えた値) */
export const DECL = Object.freeze({
  tolPath: 1e-14,          // ① 16 体の差 |σ × d −(−Ω̂ × σ)| の上限
  tolTop: 1e-15,           // ⑤ こまの σ × d と z × σ の差の上限
  tolZero: 1e-15,          // ⑥ 零試験(σ ∥ Ω̂)の |d|・|σ × d|・|Ω̂ × σ| の上限
  tolNeg: 1e-14,           // ⑥ 否定の対照: | |d × σ −(−Ω̂ × σ)| − 2|d| | の上限
  topTilts: Object.freeze([10, 30, 60]),
  angOmL: '61.69', dotOmL: '+0.4742',   // ④ Ω̂ と L̂ の角(°・0.01 の桁)と内積(0.0001 の桁)
  // ③ 9 行の σ∠Ω̂・σ∠L̂(°・0.01 の桁)
  ang9: Object.freeze({ 太陽: ['67.23', '5.97'], 水星: ['65.53', '6.38'], 金星: ['118.74', '179.54'], 地球: ['62.87', '23.01'], 火星: ['86.73', '25.29'],
    木星: ['59.37', '3.45'], 土星: ['68.63', '27.34'], 天王星: ['104.54', '96.93'], 海王星: ['82.76', '27.70'] }),
  // ② 9 行の数え(記録 —— 門にしない。走らせる前に置いた値と並べるだけ)
  count9: Object.freeze({ raise: 7, lower: 2, lowerNames: Object.freeze(['金星', '天王星']), spinRev: 7, spinSame: 2, orbRev: 9 }),
});
/** 版 2 の塊 book の宣言(走らせる前に置いた —— 本の向き = +L̂。印字は、同じ式・同じ入力で、走らせる前に数えた値) */
export const DECL_BOOK = Object.freeze({
  tolDir: 1e-15,           // ⑦ |Ω̂_本 − L̂| の上限
  tolPath: 1e-14,          // ⑨ 16 体の差 |σ × d −(−Ω̂ × σ)| の上限(版 1 の ① と同じ幅)
  tolNeg: 1e-14,           // ⑨ 否定の対照: | |d × σ −(−Ω̂ × σ)| − 2|d| | の上限(版 1 の ⑥ と同じ幅)
  angOmL: '0.00', dotOmL: '+1.0000',
  ang9: Object.freeze({ 太陽: ['5.97', '5.97'], 水星: ['6.38', '6.38'], 金星: ['179.54', '179.54'], 地球: ['23.01', '23.01'], 火星: ['25.29', '25.29'],
    木星: ['3.45', '3.45'], 土星: ['27.34', '27.34'], 天王星: ['96.93', '96.93'], 海王星: ['27.70', '27.70'] }),
  count9: Object.freeze({ raise: 7, lower: 2, lowerNames: Object.freeze(['金星', '天王星']), spinRev: 7, spinSame: 2, orbRev: 9, differ16: Object.freeze(['トリトン']) }),
});
// 原仮定者の文(2026-12-13 —— 2 つ。言葉を変えずに —— 文書の鍵が、PHYSICS の節に逐語で在るかを見る)
export const ORIG_1213 = Object.freeze([
  '歳差運動の向きの説明を訂正する。軸引きずりは、本来は合成した回転になる。ただし、自転している天体は自転軸が変わらない為、自転軸を軸引きずりの回転軸に向ける力が加わる。自転軸に対して加えられた力は、ジャイロトルク効果で自転の90度回転して進んだ向きの力として現れる。銀河由来の軸引きずりの回転の向きは、太陽系の公転の向きと一致している。公転と自転が同じ向きの天体は、自転軸を起こす向きの力が加わり、ジャイロトルク効果で歳差は自転に対して逆回転、つまり公転に対して逆回転になる。公転と自転が逆向きの天体は、自転軸を倒す向きの力が加わり、ジャイロトルク効果で歳差は自転に対して順回転、つまり公転に対して逆回転になる。結果、天体の自転がどちら向きでも、歳差は公転に対して逆回転になる',
  '歳差運動に繋がるジャイロトルク効果について説明する。地球上で回転するコマは、軸が重力で倒れる力が、ジャイロトルクにより、自転に対して順回転の歳差運動になる。この一般的なジャイロトルクを、DFMではジャイロトルク効果として天体にも適用可能にし、歳差運動を説明する']);
export const NOT_CLAIM = Object.freeze([
  '〈照合した〉〈示した〉〈確かめた〉とは書かない —— 2026-12-13 の文の向きの行と、今の式の歳差の経路の行を、同じ入力で並べて数えただけ',
  '惑星ごとの歳差の向きの観測の記録は無い(照合の行ではない)',
  '銀河由来の回転軸の向き(版 1 の行 rows は、前の宣言の向き —— 銀河の極の逆向き・公転の極から約 62°)。版 2 の本の宣言は太陽系の公転の極 +L̂(2026-12-13 の文「その観測結果が、太陽系の公転の向きと極である」—— 塊 book)',
  '経路 A(起きる/倒れる・比率 ρ —— 2026-12-07 の文)と、2026-12-13 の文(90 度進んだ向きの力)の関係は、開いている問い(どの読みも選ばない)',
  'Ω̂ を L̂ に替えた列は比べる列(今の式ではない)',
  '式・エンジン・受理器・内蔵の本・在位の正本は変えていない']);
export const PLAN = Object.freeze({
  path: '① 16 体: σ × d と −Ω̂ × σ の差(幅 1e-14)',
  table9: '② 太陽と 8 惑星: 力の向き(起こす/倒す)・歳差の回り(自転に対して・公転に対して)—— 数えの結果(門にしない)',
  angles: '③ 9 行の σ∠Ω̂・σ∠L̂ と ④ Ω̂∠L̂ —— 走らせる前に置いた 0.01° の印字と同じ',
  top: '⑤ こま 3 例(傾き 10°・30°・60°): σ × d と z × σ の差(幅 1e-15)・回りは自転と同じ',
  zeroNeg: '⑥ 零試験(σ = ±Ω̂ で d = 0)と否定の対照(d × σ は経路 B と逆向き —— 差 = 2|d|)',
  compare: '比べる列: Ω̂ を L̂ に替えた力の向きと歳差の回り(記録だけ)',
  book: '版 2 の塊 book: Ω̂ = 本の宣言の向き(+L̂)の 16 体の行・9 行の数え(記録)・⑦ 本の向きと L̂(幅 1e-15・L̂ に替えた列と 16 体で同じ)・⑧ 9 行の角の印字・⑨ 経路の差と否定の対照(幅 1e-14)',
});

/* ───────── ベクトル ───────── */
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
const unit = (a) => mul(a, 1 / nrm(a));
const degBetween = (a, b) => Math.atan2(nrm(cross(a, b)), dot(a, b)) * 180 / Math.PI;
const fix2 = (x) => x.toFixed(2);

/** 自転軸の単位ベクトル ŝ(傾き t・方位 a —— 入力の座標のまま) */
export function axisOf(sa) {
  const t = sa.tiltDeg * Math.PI / 180, a = sa.azimuthDeg * Math.PI / 180;
  return [Math.sin(t) * Math.cos(a), Math.sin(t) * Math.sin(a), Math.cos(t)];
}
/** 1 体の行(σ・Ω̂・L̂ から) */
export function rowOf(sig, Om, Lh) {
  const cO = dot(sig, Om), cL = dot(sig, Lh);
  const d = sub(Om, mul(sig, cO));              // 〈自転軸を Ω̂ へ向ける力〉の向き
  const F90 = cross(sig, d);                     // d を自転の向きに 90 度進めた向き
  const B = mul(cross(Om, sig), -1);             // 今の式の歳差の経路(経路 B)の向き
  const back = cross(d, sig);                    // 否定の対照: 90 度を逆に進めた向き
  const angO = degBetween(sig, Om), angL = degBetween(sig, Lh);
  return { cO, cL, angO, angL, dMag: nrm(d), diff: nrm(sub(F90, B)), negDiff: nrm(sub(back, B)),
    force: angO < 90 ? '起こす' : '倒す', senseSpin: -cO < 0 ? '逆回り' : '同じ回り', senseOrb: -dot(Om, Lh) < 0 ? '逆回り' : '同じ回り',
    orbSpin: cL > 0 ? '同じ向き' : '逆向き', signSame: Math.sign(cO) === Math.sign(cL) };
}
/** 入力を読む(名の当て・道の形の確かめ —— 落ちたら throw) */
export function inputsOf(bodiesJson, axesJson) {
  const bod = bodiesJson && bodiesJson.bodies;
  if (!Array.isArray(bod) || bod.length !== ORDER.length) throw new Error('入力の天体が ' + ORDER.length + ' 体でない');
  const C = axesJson && axesJson.nums && axesJson.nums.C, g0 = C && C.g0, Lhat = axesJson && axesJson.nums && axesJson.nums.Lhat, gm = axesJson && axesJson.nums && axesJson.nums.galMain;
  const vec3 = (v) => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite);
  const book = gm ? [gm.wx, gm.wy, gm.wz] : null;
  if (!vec3(g0) || !vec3(Lhat) || !vec3(book)) throw new Error('入力の正本の道 /nums/C/g0・/nums/Lhat・/nums/galMain が無い・形が違う');
  const names = bod.map((b, i) => (b.spinAxis && typeof b.spinAxis.source === 'string' && b.spinAxis.source.startsWith(ORDER[i])) ? ORDER[i] : null);
  return { bod, g0, Lhat, book, names, nameHit: names.filter(Boolean).length };
}

/* ───────── 本体(settleRun が包む) ───────── */
export function runAll(I) {
  const gd = galaxyDeclOf({ g0: I.g0, OmRefTime: 1, Rref: 1, mRef: 1 }, { lambda: 1, sign: -1 });
  const Om = unit([gd.wx, gd.wy, gd.wz]), Lh = unit(I.Lhat);
  const rows = I.bod.map((b, i) => {
    const sg = b.spin >= 0 ? 1 : -1, sig = mul(axisOf(b.spinAxis), sg), r = rowOf(sig, Om, Lh), c = rowOf(sig, Lh, Lh);
    return { name: I.names[i] || ('#' + i), planet: NINE.includes(I.names[i]), tiltDeg: b.spinAxis.tiltDeg, spinSign: sg, ...r,
      cmpL: { force: c.force, senseSpin: c.senseSpin, senseOrb: c.senseOrb } };
  });
  const nine = NINE.map((nm) => rows.find((r) => r.name === nm)).filter(Boolean);
  const count9 = { raise: nine.filter((r) => r.force === '起こす').length, lower: nine.filter((r) => r.force === '倒す').length,
    lowerNames: nine.filter((r) => r.force === '倒す').map((r) => r.name), spinRev: nine.filter((r) => r.senseSpin === '逆回り').length,
    spinSame: nine.filter((r) => r.senseSpin === '同じ回り').length, orbRev: nine.filter((r) => r.senseOrb === '逆回り').length,
    signSameAll9: nine.every((r) => r.signSame), signSplit: rows.filter((r) => !r.signSame).map((r) => r.name),
    cmpL: { raise: nine.filter((r) => r.cmpL.force === '起こす').length, spinRev: nine.filter((r) => r.cmpL.senseSpin === '逆回り').length,
      orbRev: nine.filter((r) => r.cmpL.senseOrb === '逆回り').length, sameAsMain9: nine.every((r) => r.cmpL.force === r.force && r.cmpL.senseSpin === r.senseSpin),
      differ16: rows.filter((r) => r.cmpL.force !== r.force || r.cmpL.senseSpin !== r.senseSpin).map((r) => r.name) } };
  const omL = { angDeg: degBetween(Om, Lh), dot: dot(Om, Lh) };
  // こま: 鉛直 z・重力が軸を倒す力 d = −(z −(z·σ)σ)・90 度先 σ × d と z × σ(軸は +z のまわり —— 自転の z 成分の符号で、自転と同じ回り)
  const z = [0, 0, 1];
  const top = DECL.topTilts.map((tilt) => {
    const t = tilt * Math.PI / 180, sig = [Math.sin(t), 0, Math.cos(t)];
    const d = mul(sub(z, mul(sig, dot(sig, z))), -1), F = cross(sig, d), ref = cross(z, sig);
    return { tiltDeg: tilt, F, ref, diff: nrm(sub(F, ref)), spinZ: sig[2], sense: sig[2] > 0 ? '自転と同じ回り' : '自転と逆回り' };
  });
  // 零試験: σ = +Ω̂・−Ω̂ で d = 0 → σ × d と −Ω̂ × σ がどちらも 0
  const zero = [1, -1].map((s) => { const sig = mul(Om, s), d = sub(Om, mul(sig, dot(sig, Om)));
    return { sign: s, dMag: nrm(d), F90: nrm(cross(sig, d)), B: nrm(cross(Om, sig)) }; });
  const negWorst = Math.max(...rows.map((r) => Math.abs(r.negDiff - 2 * r.dMag)));
  // 版 2 の塊 book(Ω̂ = 本の宣言の向き)
  const OmB = unit(I.book);
  const bRows = I.bod.map((b, i) => { const sg = b.spin >= 0 ? 1 : -1, sig = mul(axisOf(b.spinAxis), sg), r = rowOf(sig, OmB, Lh), c = rowOf(sig, Lh, Lh);
    return { name: I.names[i] || ('#' + i), planet: NINE.includes(I.names[i]), tiltDeg: b.spinAxis.tiltDeg, spinSign: sg, ...r, cmpL: { force: c.force, senseSpin: c.senseSpin, senseOrb: c.senseOrb } }; });
  const bNine = NINE.map((nm) => bRows.find((r) => r.name === nm)).filter(Boolean);
  const book = { Om: OmB, omL: { angDeg: degBetween(OmB, Lh), dot: dot(OmB, Lh) }, dirDiff: nrm(sub(OmB, Lh)), rows: bRows,
    count9: { raise: bNine.filter((r) => r.force === '起こす').length, lower: bNine.filter((r) => r.force === '倒す').length, lowerNames: bNine.filter((r) => r.force === '倒す').map((r) => r.name),
      spinRev: bNine.filter((r) => r.senseSpin === '逆回り').length, spinSame: bNine.filter((r) => r.senseSpin === '同じ回り').length, orbRev: bNine.filter((r) => r.senseOrb === '逆回り').length,
      differ16: bRows.filter((r, k) => r.force !== rows[k].force || r.senseSpin !== rows[k].senseSpin).map((r) => r.name) },
    negWorst: Math.max(...bRows.map((r) => Math.abs(r.negDiff - 2 * r.dMag))), dMagMin: Math.min(...bRows.map((r) => r.dMag)),
    dMagMinName: bRows.reduce((a, r) => (r.dMag < a.d ? { d: r.dMag, n: r.name } : a), { d: Infinity, n: null }).n };
  return { Om, Lh, omL, rows, count9, top, zero, negWorst, nameHit: I.nameHit, book };
}
export function gatesOf(V) {
  const nine = NINE.map((nm) => V.rows.find((r) => r.name === nm));
  return {
    g0_names: V.nameHit === ORDER.length,
    g1_path: V.rows.every((r) => r.diff <= DECL.tolPath),
    g3_ang9: nine.every((r, k) => r && fix2(r.angO) === DECL.ang9[NINE[k]][0] && fix2(r.angL) === DECL.ang9[NINE[k]][1]),
    g4_omL: fix2(V.omL.angDeg) === DECL.angOmL && ((V.omL.dot >= 0 ? '+' : '') + V.omL.dot.toFixed(4)) === DECL.dotOmL,
    g5_top: V.top.every((t) => t.diff <= DECL.tolTop && t.sense === '自転と同じ回り'),
    g6_zero: V.zero.every((q) => q.dMag <= DECL.tolZero && q.F90 <= DECL.tolZero && q.B <= DECL.tolZero),
    g6_neg: V.negWorst <= DECL.tolNeg && V.rows.every((r) => r.dMag > 0.01),
    // 版 2 の塊 book(本の向き = +L̂)
    g7_bookDir: !!V.book && V.book.dirDiff <= DECL_BOOK.tolDir && fix2(V.book.omL.angDeg) === DECL_BOOK.angOmL && ((V.book.omL.dot >= 0 ? '+' : '') + V.book.omL.dot.toFixed(4)) === DECL_BOOK.dotOmL
      && V.book.rows.every((r) => r.cmpL.force === r.force && r.cmpL.senseSpin === r.senseSpin && r.cmpL.senseOrb === r.senseOrb),
    g8_bookAng9: !!V.book && NINE.every((nm) => { const r = V.book.rows.find((q) => q.name === nm); return r && fix2(r.angO) === DECL_BOOK.ang9[nm][0] && fix2(r.angL) === DECL_BOOK.ang9[nm][1]; }),
    g9_bookPathNeg: !!V.book && V.book.rows.every((r) => r.diff <= DECL_BOOK.tolPath) && V.book.negWorst <= DECL_BOOK.tolNeg && V.book.rows.every((r) => r.dMag > 0),
  };
}
export const CODE = ['tests/exp-w370c-gyrodir.mjs', 'tests/lib-w368b-heatbudget.mjs', 'tests/lib-w338c-recheck.mjs', 'tests/lib-w272e-provenance.mjs'];
export async function main() {
  const OUT = process.env.W370C_OUT ? (path.isAbsolute(process.env.W370C_OUT) ? process.env.W370C_OUT : path.join(ROOT, process.env.W370C_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第370便c gyrodir(版 ' + HARNESS_VERSION + ')・1 プロセス・html を読まない');
  const I = inputsOf(JSON.parse(fs.readFileSync(path.join(ROOT, IN_BODIES), 'utf8')), JSON.parse(fs.readFileSync(path.join(ROOT, IN_AXES), 'utf8')));
  // 門の判定は、生の値(丸めの残りを 0 と書く前)で 1 回 —— 正本の値は St.value
  const gates = gatesOf(runAll(I));
  const St = settleRun(() => runAll(I));
  const V = St.value;
  const declCount = DECL.count9, c = V.count9;
  const countVsDecl = { raise: [declCount.raise, c.raise], lower: [declCount.lower, c.lower], spinRev: [declCount.spinRev, c.spinRev], spinSame: [declCount.spinSame, c.spinSame],
    orbRev: [declCount.orbRev, c.orbRev], lowerNames: [declCount.lowerNames, c.lowerNames] };
  const dB = DECL_BOOK.count9, cB = V.book.count9;   // 版 2: 塊 book の数え(記録 —— 門にしない)
  const bookCountVsDecl = { raise: [dB.raise, cB.raise], lower: [dB.lower, cB.lower], spinRev: [dB.spinRev, cB.spinRev], spinSame: [dB.spinSame, cB.spinSame], orbRev: [dB.orbRev, cB.orbRev],
    lowerNames: [dB.lowerNames, cB.lowerNames], differ16: [dB.differ16, cB.differ16] };
  const out = { version: HARNESS_VERSION, generator: 'tests/exp-w370c-gyrodir.mjs', target: TARGET, inputs: [IN_BODIES, IN_AXES],
    ruling: '原仮定者の文(2026-12-13)の確認事項 1・2・統括の検証項目 R577/版 2: 原仮定者の文「その観測結果が、太陽系の公転の向きと極である」(2026-12-13)—— 本の向き +L̂ の塊 book・統括の検証項目 R583', decl: DECL, declBook: DECL_BOOK, plan: PLAN, notClaim: NOT_CLAIM, gates, ...V, countVsDecl, bookCountVsDecl };
  out.ok = Object.values(gates).every(Boolean);
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第370便c', target: TARGET, code: CODE, inputs: [IN_BODIES, IN_AXES] }), {
    harnessVersion: HARNESS_VERSION, stage: 'gyrodir', engine: 'Node(html を読まない —— 純関数・入力は公開の木の 2 つのファイル)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta,
    settleScope: '本体(runAll —— 16 体の行・こま・零試験・否定の対照・版 2 の塊 book)の全部(settleRun)。門は生の値で 1 回' });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok || St.meta.unstable > 0) { console.error('門が落ちた(または尺度の走り直しで構造が変わる葉が在る)—— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) { try { await main(); } catch (e) { console.error(e); process.exitCode = 2; } }
