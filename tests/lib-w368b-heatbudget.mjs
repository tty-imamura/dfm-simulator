// 第368便b(原仮定者の文(2026-12-07)「内部熱は未解決とする」「軸引きずりの捻れは、ジャイロトルク効果やパワーボール効果などを介した、歳差運動や内部熱の発生経路。
//   内部熱は未解決なので、エネルギーの収支が合えば良い」・2026-12-07 のお答え(背景の主の列)・統括の検証項目 R567): **内部熱の収支の本 📒 internalHeatBudget3d の lib**
//   (本の宣言の作り方・札の定数 2 つ・帳簿の読み・門の判定 —— 器 tests/exp-w368b-heatbudget.mjs と QA behavior.heatBudget368b・docs.heatBudget368b が読む)。
// ■ 何をするか
//   ① 本の宣言: 🗺️ solarSystem16Inertial3d から 5 体(太陽・金星・地球・木星・イオ)を写し、5 体の重心と共通速度を引く。新則 K1 + bevel + axisHold(maintain・reaction/balance
//      "background"・compose "source"・heatTiming {tauHold: h₀}・receivers [1,2,3,4])+ galaxyAxial(向き −ĝ・大きさ = 金星で太陽の項と等大)+ イオの明示潮汐(宣言の値・未照合)。
//   ② 背景の列: 主(金星で等大・本の向き)/対照 (ア)〈銀河の外から見た大きさ〉(銀河の公転の角速度の 1 倍・本の向き)/〈向き〉の比べる列(太陽系の基準軸 +L̂・大きさは主)。
//      対照 (イ)〈銀河の中心部を、遠くの 1 つの源として足した分〉は数え直さない(前の計算の数 —— 公開の文書〔第350便e〕の ⑥ の (G1) を指す)。
//   ③ 札の定数 2 つ: BG_LABEL368B(背景の主と対照の札 —— 門 ⑪)と HEAT_STATUS368B(札〈未解決 —— エネルギーの収支が合えば良い〉—— 原文の 2 文を字のまま持つ・門 ⑫)。
//      本の宣言の札・カードの字・表の見出し・PHYSICS の 1 行は textsOf() で、この 2 つから作る(QA が html と文書の字を、ここから作った字と照らす)。
// ■ 言わないこと: 内部熱を〈解いた〉〈解決した〉〈観測に合った〉〈説明した〉〈再現した〉と書かない(帳簿が閉じた事を〈解決〉と書かない —— 札は〈未解決〉)。金星で等大は宣言の置き方
//   (合わせた値ではない)。τ_hold = h₀ は規約。観測の熱流は文献の値・未照合(並べるだけ)。〈捻れ〉の式・量・列を作らない。
export const LIB_VERSION = 'w368b-heatbudget-lib-1';
export const BOOK_ID = 'internalHeatBudget3d';
export const SRC_ID = 'solarSystem16Inertial3d';
export const PICK = Object.freeze([0, 2, 3, 6, 7]);   // 🗺️ の 0=太陽 2=金星 3=地球 6=木星 7=イオ
export const NAMES = Object.freeze(['太陽', '金星', '地球', '木星', 'イオ']);
export const NAMES_EN = Object.freeze(['Sun', 'Venus', 'Earth', 'Jupiter', 'Io']);
export const IO = 4, VENUS = 1, EARTH = 2;
/** 門 ④ の裁定の後(刻みを細かくする —— 幅 1e-6 と見る行は変えない): 本の刻み = h₀ / H_DIV(h₀ = 🗺️ の stepDt = 1 イオ公転 / 1440)。
 *  受け手 4 体の全部が |熱(h/2) ÷ 熱(h) − 1| ≤ 1e-6 に入る、いちばん粗い基の刻み(h₀・h₀/2・h₀/4・h₀/8 の走査で h₀/4)。
 *  τ_hold は刻みとは別に、元の h₀ の値のまま(熱の大きさの決まりを変えない)。 */
export const H_DIV = 4;
export const STEPS_H0 = 1440;                         // 1 イオ公転(🗺️ の stepsPerOrbit・元の刻み h₀)
export const STEPS = STEPS_H0 * H_DIV;                // 1 イオ公転(本の刻み h₀/4 —— 5760 步)
/** イオの明示潮汐の宣言の値(試し・未照合 —— 潮汐は帳簿の 2 行目。エンジンは変えない) */
export const IO_TIDE = Object.freeze({ k2: 0.015, lagPerN: 1 });
/**
 * 背景の大きさの倍率 λ(銀河の公転の角速度 Ω_ref に対する比)。主の列 = 金星で太陽の項と等大(最後の步の abs(ω) の比 1 —— 器が毎回確かめる・門 ⑧ の幅 1e-6)。
 * 値は器の λ = 1 の走り(本と同じ刻み h₀/4・5760 步)の最後の步の比 abs(ω_太陽→金星) ÷ abs(ω_銀河→金星)。宣言の置き方(合わせた値ではない)。
 */
export const LAMBDA_BAL = 4.553319910754148e-12;
export const LAMBDA_EXT = 1;                          // 対照 (ア)〈銀河の外から見た大きさ〉
/** 対照 (イ) —— 数え直さない(前の計算の数)。所在は公開の文書の節〔第350便e〕の ⑥ の (G1) の表の地球の行 */
export const CTRL_B = Object.freeze({ earthRatioToSun: 2.73e-7, where: '〔第350便e — 背景軸引きずりと、釣り合う軸の向き・歳差 …〕⑥ 比べる列 (G1)(地球・太陽の行の abs(G1) ÷ abs(Ω_S))', note: '本の数ではない —— 前の計算の数' });

/** 門 ⑪ —— 背景の主と対照の札(器の定数 1 つ —— 本の宣言の札・カードの字・表の見出しはここから)。札は〈主〉で確定(2026-12-07 のお答え) */
export const BG_LABEL368B = Object.freeze({
  main: '主', mainName: '連鎖的な引きずりに由来する分(金星で、太陽由来の分と等大)',
  ctrl: '対照', ctrlA: '(ア)銀河の外から見た大きさ', ctrlB: '(イ)銀河の中心部を、遠くの 1 つの源として足した分',
  dir: '〈向き〉の比べる列(太陽系の基準軸の向き・大きさは主と同じ)',
  en: Object.freeze({ main: 'main', mainName: 'the part from the chained drag (equal to the Sun-origin part at Venus)', ctrl: 'control', ctrlA: '(A) the size seen from outside the Galaxy', ctrlB: '(B) the Galactic centre added as one distant source', dir: 'direction column (the solar-system reference axis; size as main)' }),
});
/** 門 ⑫ —— 札〈未解決 —— エネルギーの収支が合えば良い〉の定数(原文の 2 文を字のまま持つ —— 札は、この 2 文から切り出して作る) */
export const HEAT_STATUS368B = Object.freeze({
  src1: '内部熱は未解決とする',
  src2: '軸引きずりの捻れは、ジャイロトルク効果やパワーボール効果などを介した、歳差運動や内部熱の発生経路。内部熱は未解決なので、エネルギーの収支が合えば良い',
  date: '2026-12-07',
  cut1: '未解決', cut2: 'エネルギーの収支が合えば良い',
  en: 'The internal heat is left unresolved; the sample checks only that the energy budget closes.',
});
/** 札の切り出し(切れ 1 = src1 の中の字・切れ 2 = src2 の末の句 —— どちらも原文の部分の字でなければ投げる) */
export function statusLabelOf(c = HEAT_STATUS368B) {
  if (!c.src1.includes(c.cut1)) throw new Error('札の切れ 1 が原文 1 の部分の字でない');
  if (!c.src2.endsWith(c.cut2)) throw new Error('札の切れ 2 が原文 2 の末の句でない');
  return c.cut1 + ' —— ' + c.cut2;
}
/** 本の宣言・カード・表の見出し・PHYSICS の 1 行の字(2 つの定数から作る) */
export function textsOf(st = HEAT_STATUS368B, bg = BG_LABEL368B) {
  const label = statusLabelOf(st), quote = '「' + st.src1 + '」「' + st.src2 + '」(' + st.date + ')';
  return {
    label, quote,
    status: '札〈' + label + '〉—— 原仮定者の文(' + st.date + '):' + '「' + st.src1 + '」「' + st.src2 + '」',
    statusEn: 'Status: 〈' + label + '〉 —— the original author\'s words (' + st.date + '), kept in Japanese: ' + quote + ' Summary (not a translation): ' + st.en,
    bgHead: bg.main + ' = ' + bg.mainName + '/' + bg.ctrl + ' ' + bg.ctrlA + '・' + bg.ctrlB + '/' + bg.dir,
    bgHeadEn: bg.en.main + ' = ' + bg.en.mainName + ' / ' + bg.en.ctrl + ' ' + bg.en.ctrlA + ', ' + bg.en.ctrlB + ' / ' + bg.en.dir,
    physicsLine: '札〈' + label + '〉(器の定数 HEAT_STATUS368B から作った字 —— 横に原文の 2 文:' + quote + ')',
  };
}
/** 2026-12-07 のお答え(項の番号と 1 字を除いた 3 文 —— 公開の字) */
export const ANSWER_1207 = '主の列を「金星で等大の大きさ」とする。ただし、連鎖的な引きずりに由来する軸引きずりとは別途、中心部に直接由来する軸引きずりも対照に残す。理由は、原始太陽系の時代は、銀河の様相も異なっていた可能性が有る為';
/** 観測の熱流(公開の文書に在る文献の値・未照合 —— 並べるだけ) */
export const OBS_HEAT = Object.freeze({
  金星: Object.freeze({ lo: 9.205e12, mid: 2.058e13, hi: 4.602e13, where: 'docs/PHYSICS.md「金星の熱流の宣言」の行(宣言の区間 —— 測られた値ではない)' }),
  地球: Object.freeze({ mid: 4.7e13, where: 'docs/PHYSICS.md 押しの帳簿の表 3 の行(第330便a の lib の文献の値)' }),
  木星: Object.freeze({ mid: 3.35e17, where: 'docs/PHYSICS.md 押しの帳簿の表 3 の行(第330便a の lib の文献の値)' }),
  イオ: Object.freeze({ mid: 1.00e14, where: 'docs/PHYSICS.md 判定の物差しの行(全球の物差し 1.00e14 W)' }),
});

const clone = (x) => JSON.parse(JSON.stringify(x));
const nrm = (a) => Math.hypot(a[0], a[1], a[2]);
export const unit = (a) => { const n = nrm(a); return [a[0] / n, a[1] / n, a[2] / n]; };
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** 5 体の写し(重心と共通速度を引く)—— 🗺️ の bodies から */
export function bodiesOf(src) {
  const bodies = PICK.map((k) => clone(src.bodies[k]));
  let M = 0; const P = [0, 0, 0, 0, 0, 0], K = ['x', 'y', 'z', 'vx', 'vy', 'vz'];
  for (const q of bodies) { M += q.m; K.forEach((k, a) => { P[a] += q.m * q[k]; }); }
  for (const q of bodies) K.forEach((k, a) => { q[k] -= P[a] / M; });
  return bodies;
}
/** 太陽系の基準軸 +L̂(🗺️ の 16 体の、重心まわりの公転の角運動量の和の向き —— 宣言の数から) */
export function refAxisOf(src) {
  let M = 0; const c = [0, 0, 0, 0, 0, 0];
  for (const q of src.bodies) { M += q.m; c[0] += q.m * q.x; c[1] += q.m * q.y; c[2] += q.m * (q.z || 0); c[3] += q.m * q.vx; c[4] += q.m * q.vy; c[5] += q.m * (q.vz || 0); }
  const L = [0, 0, 0];
  for (const q of src.bodies) { const r = [q.x - c[0] / M, q.y - c[1] / M, (q.z || 0) - c[2] / M], v = [q.vx - c[3] / M, q.vy - c[4] / M, (q.vz || 0) - c[5] / M], h = cross(r, v); for (let a = 0; a < 3; a++) L[a] += q.m * h[a]; }
  return unit(L);
}
/**
 * galaxyAxial の宣言(第319便a/第320便a の型 —— ω_G = sign·λ·Ω_ref·ĝ・rdPow 1・refRadius = 太陽の R_d・massPow −1・refMass = 太陽のエンジンの質量)。
 * g0: 単位ベクトル(ĝ)・OmRefTime: Ω_ref × 時間の単位・dirVec: 向きの比べる列の単位ベクトル(与えれば ĝ の代わり)
 */
export function galaxyDeclOf({ g0, OmRefTime, Rref, mRef }, { lambda = LAMBDA_BAL, sign = -1, dirVec = null } = {}) {
  const d = dirVec || g0.map((q) => sign * q);
  return { wx: d[0] * OmRefTime * lambda, wy: d[1] * OmRefTime * lambda, wz: d[2] * OmRefTime * lambda, rdPow: 1, refRadius: Rref, massPow: -1, refMass: mRef };
}
/** 本の physics の relativeDrag と潮汐(src: 🗺️ の宣言・gal: galaxyAxial の宣言 or null・o: 写しの差し替え) */
export function physicsOf(src, gal, o = {}) {
  const h0 = src.physics.stepDt;
  const hold = { mode: 'maintain', reaction: 'background', balance: 'background', compose: 'source', heatTiming: { tauHold: h0 * (o.tauMul || 1) }, receivers: o.receivers || [1, 2, 3, 4] };
  const rd = { law: 'inertial', invSq: { kernel: 'k1', rdRule: 'kappaM' }, pairs: 'all', history: 'positions', initMotion: 'observed', spinDrag: { rot: 'off', axial: 'on', axialModel: 'bevel', axisHold: hold } };
  if (gal) rd.galaxyAxial = gal;
  const ph = Object.assign(clone(src.physics), { relativeDrag: rd });
  ph.stepDt = h0 / H_DIV * (o.hScale || 1);   // 本の刻み(τ_hold は上の h₀ のまま)
  if (!o.noTide) ph.tide = { maxN: 8, heat: { model: 'linear', tau: src.timeRef.pRef } };
  return ph;
}
/** 器の写し(本の宣言と同じ物理を、器の差し替えで作る)。builtin: html の内蔵の本(無ければ src から作る) */
export function bookOf(src, gal, o = {}) {
  const b = clone(src);
  b.id = BOOK_ID + (o.suffix || ''); delete b.abBody; delete b.fitRecord;
  b.bodies = o.bodies ? clone(o.bodies) : bodiesOf(src);
  b.orbitObs = { center: 3, orbiter: 4, ghostAmp: 20 };
  b.timeRef = Object.assign({}, src.timeRef, { pair: [3, 4], stepsPerOrbit: src.timeRef.stepsPerOrbit * H_DIV,
    note: '刻みは 1 公転 ' + (src.timeRef.stepsPerOrbit * H_DIV) + ' 步(h₀/' + H_DIV + ' —— 刻みを半分にした熱の比が受け手 4 体の全部で 1e-6 の内に入る、いちばん粗い刻み)。τ_hold は刻みとは別に、元の h₀(1 公転 ' + src.timeRef.stepsPerOrbit + ' 步の刻み)の値' });
  b.physics = physicsOf(src, gal, o);
  if (!o.noTide && b.bodies[IO]) { const n = 2 * Math.PI / src.timeRef.pRef; b.bodies[IO].tide = { k2: IO_TIDE.k2, lag: IO_TIDE.lagPerN / n }; }
  return b;
}
/** 門の幅(走らせる前に宣言 —— 頼み書きの ①〜⑫) */
export const GATE_TOL = Object.freeze({ close: 1e-12, tauScale: 1e-12, halfStep: 1e-6, flipDigits: 4, venusRatio: 1e-6 });
/** 走らせる前に宣言した比べる数(測りの報告の数 —— 目安。器は作業の木で数え直し、並べるだけ) */
export const DECLARED = Object.freeze({ venusOverEarthMain: 5.406e-3, axisCostVenusOverEarth: 0.701, galShare: Object.freeze({ 金星: 0.325, 地球: 0.552, 木星: 0.994 }), closeMax: 6.2e-14, venusOverEarthExt: 3.182e-3 });
/** 公開の文書〔第368便b〕の、〈捻れ〉の机の測りを検証の経過として残す 1 段落(字を削らない —— QA docs.heatBudget368b が PHYSICS の節に 1 字も違わずに在る事を見る) */
export const TWIST_PARA = "内部熱の並びについて、原仮定者は 2026-12-07 に「内部熱: 金星と木星は、太陽由来の軸引きずりの影響が強いので、内部熱が高いとしていた。しかし、太陽系で火山活動が活発なのはイオと地球であり、過去には火星で活発だった。すなわち、イオと地球は、軸引きずりの捻れにより、内部熱がさらに高いとする」と書き、同じ日に、〈捻れ〉の意味を「軸引きずりの捻れ: 軸引きずりに対して、潮汐力や他の軸引きずりなどにより、逆らう動きで生じる捻れ。イオは銀河由来の軸引きずりと、木星や太陽の潮汐力や軸引きずり。地球は銀河由来の軸引きずりと、月や太陽由来の潮汐力や軸引きずり」と書いた。〈捻れ〉の大きさの式は文に無いので、銀河由来の軸引きずりを土台に、近くの天体の潮汐力と軸引きずりを逆らう側に置いた形を 6 つ起こし、机の上で数えた(どれも置いた形で、この模型の式ではない)。逆らう潮汐力を、自転を止めようとするブレーキとして数える形と、天体の向きを保つ力として数える形では、大きさは、観測の熱流(文献の値・未照合)より 19〜24 桁小さい。弱い所は 3 つ —— 今は火山活動の無い月と水星が上の方に来る/木星に衛星の潮汐を足すと、木星が地球の上に来る/地球と金星の順が、2 つの形で逆に成る。潮汐のトルクの式は、比べる為に借りた式で、潮汐の応答の係数は照合していない。火星については、原仮定者の「火星は、大きな衛星が有った可能性も推測」(2026-12-07)を、仮の衛星を置く条件として机で調べた(月と地球の質量の比の衛星を、火星の半径の 60 倍に置いた点では、火星は金星と木星の上に来ない)。それより前に、潮汐力を入れずに起こした形 2 つも数えた(大きさは 34〜47 桁小さい)。その後、原仮定者は「内部熱は未解決とする」「軸引きずりの捻れは、ジャイロトルク効果やパワーボール効果などを介した、歳差運動や内部熱の発生経路。内部熱は未解決なので、エネルギーの収支が合えば良い」(2026-12-07)と書いた。これを受けて、〈捻れ〉は、大きさの式ではなく、歳差運動と内部熱に至る経路として書き、式は決めていない。内部熱のサンプルが確かめるのは、エネルギーの収支(帳簿が閉じる事)だけで、6 つの形は、サンプルにも、その数の表にも入れていない。";
/** PHYSICS の節の見出しの頭(QA が節を切り出す) */
export const PHYSICS_HEAD = '〔第368便b — 内部熱の収支の本';
/** 公開の字に書かない言い回し(鉤括弧の外 —— 内部熱を解けたと読める字) */
export const NOT_WORDS = Object.freeze(['内部熱を解いた', '内部熱を解決した', '内部熱が解決', '観測に合った', '熱を説明した', '〈捻れ〉の式を決めた', '〈捻れ〉の量を計算した', '火星に大きな衛星が有った']);
