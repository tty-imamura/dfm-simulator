// 第359便c(統括の検証項目 R531): **論文 3 の検証の表の器の純関数** —— すでに在る正本 4 つ(換算の多体・引きずりの 3 体と長い走り・「今の自転に合成する」・連星の検証の本)から、
//   論文の表に載せる行と列を決め、表の字(Markdown)を作り、正本の葉と同じ数であることを門にする。
//   (器 tests/exp-w359c-p3tables.mjs —— 正本 tests/out/p3tables-359c.json)。
//   **ファイルを読まない・状態を持たない・ほかの lib を import しない** —— 正本 4 つは器が読んで渡す。**新しい物理は数えない**(葉を写して丸めるだけ)。
//
// ■ 何をするか
//   ① 表の宣言(TABLES —— 表ごとに行 = 何・列 = 何・セルごとにどの正本のどの葉・有効桁)。
//   ② 葉の道(leafPath —— 'a.b[k=v,k2=v2].c[3]' の形 —— 配列は番号か、欄の値で選ぶ)で正本から葉を引き、宣言の桁で字にする(buildTables)。
//   ③ 門(checkTables): 表の字の数が正本の葉と同じ(丸めの桁の内 —— 字を読み直した数と葉の差が最後の桁の半分以下・同じ桁で作り直した字と同じ)・
//      行と列の数・「現行の近似」の列が在る(換算の多体の表)・正本の版の印(版の名の型・lib の版の名の型・便の印)。
//   ④ 変異(mutateLeaf): 正本の葉を 1 つずらした写しを作る —— 門が落ちることを器が見る。
//   ⑤ 表の字(markdownOf): 論文 1・論文 2 の材料の表と同じ作法の Markdown(見出しの行・区切りの行・本体の行)。
// ■ 言わないこと: どの列が正しいかを選ばない(主の候補・比べる列・「現行の近似」の列 —— 並べるだけ)。数は宣言した系の比・誇張した系の値で、
//   観測の値へ合わせたものではない。観測の数は載せない(載せるなら出典の列つき・無い数は「未照合」)。

export const LIB_VERSION = 'w359c-p3tables-lib-1';

/** 宣言(結果を見て変えない —— 変えたら版を上げて理由を書く) */
export const DECL = Object.freeze({
  /** 論文の 1 枚の表の目安 */
  maxRows: 12, maxCols: 7,
  /** 字を読み直した数と葉の差の床(最後の桁の半分 × (1 + relSlack)) */
  relSlack: 1e-9,
  /** 変異の倍(葉を 1 つずらす) */
  mutateFactor: 1.01,
});

/** 正本 4 つ(鍵・道・版の名の型・lib の版の名の型・便の印) */
export const SOURCES = Object.freeze({
  conv: Object.freeze({ path: 'tests/out/convbody-347b.json', version: /^w347b-convbody-\d+$/, lib: /^w347b-convbody-lib-\d+$/, wave: '第347便b' }),
  drag: Object.freeze({ path: 'tests/out/draglong-347d.json', version: /^w347d-draglong-\d+$/, lib: /^w347d-draglong-lib-\d+$/, wave: '第347便d' }),
  spin: Object.freeze({ path: 'tests/out/spintorque-347e.json', version: /^w347e-spintorque-\d+$/, lib: /^w347e-spintorque-lib-\d+$/, wave: '第347便e' }),
  bin: Object.freeze({ path: 'tests/out/binbooks-w322b.json', version: /^w322b-binbooks-\d+$/, lib: /^w322b-binbooks-lib-\d+$/, wave: '第322便b' }),
});

/* ───────── 葉の道 ───────── */
/** 'a.b[k=v,k2=v2].c[3]' を段に分ける */
export function parsePath(p) {
  if (typeof p !== 'string' || !p) throw new Error('葉の道が無い');
  const out = [], re = /([^.[\]]+)|\[([^\]]+)\]/g;
  let m;
  while ((m = re.exec(p))) {
    if (m[1] !== undefined) out.push({ key: m[1] });
    else if (/^\d+$/.test(m[2])) out.push({ index: Number(m[2]) });
    else out.push({ match: m[2].split(',').map((kv) => { const i = kv.indexOf('='); if (i <= 0) throw new Error('選び方の字が違う: ' + kv); return [kv.slice(0, i), kv.slice(i + 1)]; }) });
  }
  return out;
}
/** 1 段進む(無ければ例外 —— 欄の値で選ぶときは、ちょうど 1 つに当たること) */
function stepInto(cur, s, p) {
  if (cur === null || cur === undefined) throw new Error('葉が無い: ' + p);
  if (s.key !== undefined) { if (!(s.key in Object(cur))) throw new Error('葉が無い: ' + p + '(' + s.key + ')'); return cur[s.key]; }
  if (s.index !== undefined) { if (!Array.isArray(cur) || s.index >= cur.length) throw new Error('葉が無い: ' + p); return cur[s.index]; }
  if (!Array.isArray(cur)) throw new Error('配列ではない: ' + p);
  const hit = cur.filter((r) => s.match.every(([k, v]) => String(r[k]) === v));
  if (hit.length !== 1) throw new Error('選び方が ' + hit.length + ' 行に当たる: ' + p);
  return hit[0];
}
/** 葉を引く */
export function leafAt(obj, p) {
  let cur = obj;
  for (const s of parsePath(p)) cur = stepInto(cur, s, p);
  return cur;
}
/** 葉が在るか(例外を真偽に) */
export function hasLeaf(obj, p) { try { leafAt(obj, p); return true; } catch (e) { return false; } }

/* ───────── 桁 ───────── */
/** 桁の宣言: ['p', n] 有効桁 n(toPrecision)・['e', n] 指数の形で有効桁 n・['f', n] 小数 n 桁 */
export function fmtNum(x, d) {
  if (typeof x !== 'number' || !Number.isFinite(x)) throw new Error('数ではない葉: ' + x);
  const [k, n] = d;
  if (x === 0) return '0';
  if (k === 'p') { const s = x.toPrecision(n); return /e/.test(s) ? Number(s).toExponential(n - 1) : s; }
  if (k === 'e') return x.toExponential(n - 1);
  if (k === 'f') return x.toFixed(n);
  throw new Error('桁の宣言が違う: ' + k);
}
/** 字の最後の桁の半分(字を読み直した数と葉の差の許す幅) */
export function halfUlpOf(text) {
  const t = String(text).trim(), m = /^-?(\d+)(?:\.(\d+))?(?:e([+-]?\d+))?$/.exec(t);
  if (!m) throw new Error('数の字ではない: ' + text);
  const dec = m[2] ? m[2].length : 0, ex = m[3] ? Number(m[3]) : 0;
  return 0.5 * Math.pow(10, ex - dec);
}
/** 字が葉を丸めた字か(読み直した数の差が最後の桁の半分の内) */
export function withinRound(text, raw, slack = DECL.relSlack) {
  const v = Number(text);
  return Number.isFinite(v) && Math.abs(v - raw) <= halfUlpOf(text) * (1 + slack) + Math.abs(raw) * 1e-15;
}

/** 字の写し(判定の葉 —— 'up'/'down'/ほか) */
export const JUDGE_JA = Object.freeze({ up: '増す', down: '減る', unresolved: '未解決' });
export const BOOL_JA = Object.freeze({ true: '重なる', false: '重ならない' });

/* ───────── 表の宣言 ───────── */
// セル: { lit: '字' }(宣言の字)・{ src, path, d }(数の葉)・{ src, path, pm: path2, d, d2 }(値 ± 幅)・{ src, path, map }(字の葉)・
//       { absent: { src, path, why } }(正本に無いことを門で見る —— 字は why)
const N = (src, path, d) => ({ src, path, d });
const NF = (src, path, d, floor) => ({ src, path, d, floor });
const PM = (src, path, pm, d, d2) => ({ src, path, pm, d, d2: d2 || d });
const L = (lit) => ({ lit });
const J = (src, path) => ({ src, path, map: 'judge' });

/** 換算の多体(V3-2)—— 行 = 題材と量・列 = (0)・(α)・(β)(どれも絶対の枠) */
function convRows() {
  const coef = (q, lab, unit) => [L('太陽–地球–月の型(実の比)'), L(lab + ' ' + unit),
    PM('conv', `t1.realCoef[kind=0,frame=abs].${q}.c1`, `t1.realCoef[kind=0,frame=abs].${q}.spread`, ['p', 4], ['p', 3]),
    PM('conv', `t1.realCoef[kind=alpha,frame=abs].${q}.c1`, `t1.realCoef[kind=alpha,frame=abs].${q}.spread`, ['p', 4], ['p', 3]),
    PM('conv', `t1.realCoef[kind=beta,frame=abs].${q}.c1`, `t1.realCoef[kind=beta,frame=abs].${q}.spread`, ['p', 4], ['p', 3]),
    L(`\`t1.realCoef[…].${q}.c1\`・\`.spread\``)];
  const val = (q, lab, unit, d) => [L('太陽–地球–月の型(実の比・ε そのもの)'), L(lab + ' ' + unit),
    N('conv', `t1.realValues[kind=0,frame=abs].${q}`, d), N('conv', `t1.realValues[kind=alpha,frame=abs].${q}`, d), N('conv', `t1.realValues[kind=beta,frame=abs].${q}`, d),
    L(`\`t1.realValues[…].${q}\``)];
  const two = (e, lab) => [L(lab), L('近点の進み ÷ 1PN(ε 1e-5)'),
    N('conv', `t2.rows[e=${e},kind=0].overPN`, ['f', 6]), N('conv', `t2.rows[e=${e},kind=alpha].overPN`, ['f', 6]), N('conv', `t2.rows[e=${e},kind=beta].overPN`, ['f', 6]),
    L('`t2.rows[…].overPN`')];
  const pert = (e, lab) => [L(lab), L('(型 − ニュートン)÷ 1PN'),
    N('conv', `t2.pert[e=${e},kind=0,frame=abs].overPN`, ['f', 6]), N('conv', `t2.pert[e=${e},kind=alpha,frame=abs].overPN`, ['f', 6]), N('conv', `t2.pert[e=${e},kind=beta,frame=abs].overPN`, ['f', 6]),
    L('`t2.pert[…].overPN`')];
  return [
    coef('dVarpi', '月の近地点の率', '[rad / 月の 1 公転 ÷ ε]'),
    coef('dOm', '月の交点の率', '[rad / 月の 1 公転 ÷ ε]'),
    coef('dLon', '月の恒星の黄経の率', '[rad / 月の 1 公転 ÷ ε]'),
    val('dVarpiAsYr', '月の近地点', '[″/年]', ['e', 3]),
    val('dOmAsYr', '月の交点', '[″/年]', ['e', 3]),
    val('synodicS', '朔望の周期の差', '[秒]', ['p', 4]),
    two('0.20563593', '水星の型(2 体・太陽も動く)'),
    two('0.0068', '金星の型(2 体・太陽も動く)'),
    pert('0.20563593', '水星の型 + 外の摂動の天体'),
    pert('0.0068', '金星の型 + 外の摂動の天体'),
    [L('水星の本の背景(時計にだけ —— 今のアプリと同じ不揃い)'), L('近点の一次 ÷ 1PN の、背景なしとの差'),
      // 正本の t3 の (α) の行は kind の欄を持たない(既定の型)—— 'kind=undefined' で選ぶ
      N('conv', 't3.rows[combo=app,kind=0].dFirst', ['e', 3]), N('conv', 't3.rows[combo=app,kind=undefined].dFirst', ['e', 3]), N('conv', 't3.rows[combo=app,kind=beta].dFirst', ['e', 3]),
      L('`t3.rows[…].dFirst`')],
  ];
}
/** 引きずりの 3 体と長い走り(V3-3)—— 行 = 題材と量・列 = D0(主)・D1〜D3(比べる列) */
function dragRows() {
  const t1 = (sys, lab, q, qlab, d, floor) => [L(lab), L(qlab), ...['D0', 'D1', 'D2', 'D3'].map((g) => (floor === undefined ? N : (a, b, c) => NF(a, b, c, floor))('drag', `t1.${sys}.rows[drag=${g}].${q}`, d)), L(`\`t1.${sys}.rows[…].${q}\``)];
  const win = (hi, steps, lab) => [L('2 体(質量 0.01・0.005・e 0.3)'), L(lab + '(1 周 ' + steps + ' 刻み)'),
    ...['D0', 'D1', 'D2', 'D3'].map((g) => N('drag', `t2long.rows[drag=${g},steps=${steps}].windows[hi=${hi}].maxR`, ['e', 3])), L(`\`t2long.rows[…].windows[hi=${hi}].maxR\``)];
  const absent = (g) => ({ absent: { src: 'drag', path: `t2long.longest[drag=${g},steps=160]`, why: '測っていない' } });
  return [
    t1('sem', '太陽–地球–月の型', 'periRate', '月の近点の率 [rad / 1 周]', ['e', 3]),
    t1('sem', '太陽–地球–月の型', 'nodeRate', '月の交点の率 [rad / 1 周]', ['e', 3]),
    t1('sem', '太陽–地球–月の型', 'xp', '重心の漂い(外の 10 周)', ['e', 3]),
    t1('sem', '太陽–地球–月の型', 'dLmax', '角運動量の残りの最大(相対)', ['e', 3], 1e-10),
    t1('mj', '水星の型 + 木星の型', 'periRate', '水星の型の近点の率 [rad / 1 周]', ['e', 3]),
    t1('mj', '水星の型 + 木星の型', 'nodeRate', '水星の型の交点の率 [rad / 1 周]', ['e', 3]),
    t1('mj', '水星の型 + 木星の型', 'xp', '重心の漂い(外の 4 周)', ['e', 3]),
    t1('mj', '水星の型 + 木星の型', 'dLmax', '角運動量の残りの最大(相対)', ['e', 3], 1e-10),
    win(1000, 256, '帳簿の残りの最大 ÷ abs(E₀)、〜1e3 周の窓'),
    win(10000, 256, '帳簿の残りの最大 ÷ abs(E₀)、〜1e4 周の窓'),
    [L('2 体(質量 0.01・0.005・e 0.3)'), L('帳簿の残りの最大 ÷ abs(E₀)、〜1e5 周の窓(1 周 160 刻み)'),
      ...['D0', 'D1'].map((g) => N('drag', `t2long.longest[drag=${g},steps=160].windows[hi=100000].maxR`, ['e', 3])), absent('D2'), absent('D3'),
      L('`t2long.longest[…].windows[hi=100000].maxR`')],
  ];
}
/** 「今の自転に合成する」(V3-6)—— 行 = 天体と源・列 = C2(主の候補)の向き 2 つの引数・1% まで届く時間の尺度 3 つ(読み m1・b 0.1) */
export const SPIN_PAIRS = Object.freeze([['Mercury', 'Sun', '水星', '太陽'], ['Venus', 'Sun', '金星', '太陽'], ['Earth', 'Sun', '地球', '太陽'], ['Mars', 'Sun', '火星', '太陽'],
  ['Jupiter', 'Sun', '木星', '太陽'], ['Saturn', 'Sun', '土星', '太陽'], ['Uranus', 'Sun', '天王星', '太陽'], ['Neptune', 'Sun', '海王星', '太陽'],
  ['Moon', 'EarthHi', '月', '地球(傾きの最大の交点)'], ['Moon', 'Sun', '月', '太陽'], ['Io', 'Jupiter', 'イオ', '木星'], ['Pluto', 'Charon', '冥王星', 'カロン']]);
/** 載せない行(正本に在る —— 表の下に書く) */
export const SPIN_DROPPED = Object.freeze([['Moon', 'EarthLo', '月 —— 地球(傾きの最小の交点)'], ['Io', 'Sun', 'イオ —— 太陽'], ['Pluto', 'Sun', '冥王星 —— 太陽']]);
function spinRows() {
  return SPIN_PAIRS.map(([id, src, ja, sja]) => [L(ja), L(sja),
    J('spin', `t1[id=${id},src=${src},mag=m1].lat.judge`), J('spin', `t1[id=${id},src=${src},mag=m1].ax.judge`),
    N('spin', `t2[id=${id},src=${src}].reachS0`, ['e', 3]), N('spin', `t2[id=${id},src=${src}].reachS1`, ['e', 3]), N('spin', `t2[id=${id},src=${src}].reachS2`, ['e', 3])]);
}
/** 熱の窓(V3-6 の 2 枚目)—— 行 = 読み × 尺度 × 引数・列 = イオの上限・木星に要る下限・比・重なる */
const MAG_JA = Object.freeze({ m1: '(m1) 軸引きずりの率', m2: '(m2) 源の自転の速さ' });
const SCALE_JA = Object.freeze({ S0: '(S0) 今', S1: '(S1) 軸引きずりの率', S2: '(S2) トルク固定・天体のノブ' });
const ARG_JA = Object.freeze({ lat: '受け手の位置の緯度(主の候補)', ax: '軸どうしの角(比べる列)' });
function winRows() {
  const out = [];
  for (const m of ['m1', 'm2']) for (const s of ['S0', 'S1', 'S2']) for (const a of ['lat', 'ax']) {
    const p = `win[mag=${m},scale=${s},arg=${a}]`;
    out.push([L(MAG_JA[m]), L(SCALE_JA[s]), L(ARG_JA[a]), N('spin', p + '.capX', ['e', 3]), N('spin', p + '.needX', ['e', 3]), N('spin', p + '.needOverCap', ['p', 3]), { src: 'spin', path: p + '.open', map: 'bool' }]);
  }
  return out;
}
/** 質量比ごとの 2 体の入口(V3-1 の写し —— 連星の検証の本 4 本) */
export const BIN_BOOKS = Object.freeze([['binaryCheckEqualInertial3d', '♊ 等質量(検証の本)'], ['binaryCheckRatio3Inertial3d', '⚖️ 1:3(検証の本)'],
  ['siriusABInertial3d', '🌠 シリウス A・B'], ['alphaCenABInertial3d', '🔶 α Cen A・B']]);
function binRows() {
  return BIN_BOOKS.map(([id, ja]) => [L(ja + ' `' + id + '`'), N('bin', `T.rows[id=${id}].eta`, ['f', 5]), N('bin', `T.rows[id=${id}].f`, ['f', 5]),
    N('bin', `T.rows[id=${id}].byQty.rate.ratio[2]`, ['f', 4]), N('bin', `T.rows[id=${id}].byQty.rate.ratioOverF`, ['f', 4]), N('bin', `T.rows[id=${id}].byQty.rateB.ratioOverF`, ['f', 4]),
    N('bin', `T.rows[id=${id}].byQty.rate.band`, ['e', 3])]);
}

export const TABLES = Object.freeze([
  Object.freeze({ key: 'conv', item: 'V3-2', src: 'conv', title: '当事者時間の換算の多体 —— (0)「現行の近似」・(α) 主の候補・(β) 比べる列(絶対の枠)',
    head: ['題材', '量', '(0) 現行の近似(絶対時間・指数 2)', '(α) 主の候補(速度の増し分を当事者時間で・指数 1)', '(β) 比べる列(位置の 2 階の量を当事者時間で・指数 1)', '正本の葉'],
    currentCol: 2, rows: convRows,
    notes: [
      '月の型の率は、型 − ニュートンの率 ÷ ε の一次の係数 c₁(ε と 10 ε の 2 点から外挿)± 幅(刻みを倍・窓を 6 年 → 12 年にしたときの動きの最大)。ε = GM_sun ÷(c₀² × 天文単位)。実の比の系の入力は文献の値・未照合。',
      '「ε そのもの」の行は 1 本の走り(刻み 200/月・窓 6 年)の 型 − ニュートン。周期は固定の係数のまま(合わせない)。',
      '2 体の行は惑星の質量 1e-12・近点 4 回の差。外の摂動の天体は質量 0.001・軌道 2.5・e 0.05。',
      '背景の行は水星の本(`mercurySunInertial3d`)の背景 ψ₀ = X_k D₀ を時計にだけ入れた組(今のアプリと同じ)。',
      '今の点の時計の枠・主星の枠の列と、無次元の系の表は正本の同じ欄に在る(本表は絶対の枠だけ —— 枠は列に足さない)。どの列が正しいかは選ばない。' ] }),
  Object.freeze({ key: 'drag', item: 'V3-3', src: 'drag', title: '引きずりの 3 体と長い走り —— D0(当事者時間の因子を掛けない・主)・D1〜D3(掛ける型・比べる列)',
    head: ['題材', '量', 'D0 掛けない(主 —— 今のアプリの步)', 'D1 移送の増し分に受け手の q', 'D2 枠の速度を源の q で読む', 'D3 移送の重みに受け手の q', '正本の葉'],
    currentCol: 2, rows: dragRows,
    notes: [
      '重力はニュートン・引きずりは K1 の一次の移送(重み 10 m_j/r_ij・solve)。3 体の系は質量を誇張した系(太陽–地球–月の型 = 1e-3・1e-5・1e-7、水星の型 + 木星の型 = 1e-4・1e-10・1e-7)—— 観測の値へ合わせたものではない。',
      '帳簿は E_mod = E − m₁m₂K/(2r²)(D0 の 2 体で式の上で保たれる量)。D0 の残りは積分の誤差(刻みを倍にすると約 1/33・時間に比例)。D1〜D3 は 1.3e-3〜1.8e-3 の振れが 1e4 周まで有界(1 周 256 刻み)。',
      '1e5 周は D0・D1 だけを走らせた(D2・D3 は測っていない)。1e5 周では積分の誤差が振れを上回る。',
      '引きずりなしの列(参考)は正本の同じ欄に在る(`t1.*.rows[drag=none]`)。' ] }),
  Object.freeze({ key: 'spin', item: 'V3-6', src: 'spin', title: '「今の自転に合成する」—— 続けて足すトルク (C2)(主の候補)の向きと、1% まで届く時間(読み m1・b 0.1)',
    head: ['天体', '源', '(C2) 定常の自転の速さの向き —— 受け手の位置の緯度(主の候補)', '同 —— 軸どうしの角(比べる列)', '1% まで届く時間 [年] —— (S0) 今', '同 —— (S1) 軸引きずりの率', '同 —— (S2) トルク固定・天体のノブ'],
    currentCol: 4, rows: spinRows,
    notes: [
      '積分の時間は絶対時間(現行の近似 —— 当事者時間の換算は当てていない)。尺度 (S0) は今の置き方。向きは 3 値の判定(係数 4 —— 尺度は丸めの桁)。',
      '極の向き・公転の要素は文献の値・未照合。観測の自転の変化の率(地球・火星)は正本の `obs` に固定の比べる列として在る(本表には載せない)。',
      '載せない行(正本に在る): ' + SPIN_DROPPED.map((r) => r[2]).join('・') + '。',
      '向き・届く時間・熱の窓は、この型・この引数・この尺度では、の表 —— 天体の自転や熱の予測ではない。' ] }),
  Object.freeze({ key: 'win', item: 'V3-6', src: 'spin', title: '「今の自転に合成する」の散逸の項の熱の窓 —— イオの熱 ≤ 観測・木星の熱 ≥ 物差しの 0.1 倍',
    head: ['目標の回転の大きさの読み', '尺度', '2 倍角の則の角の引数', 'イオの上限 X', '木星に要る下限 X', '下限 ÷ 上限', '窓'],
    currentCol: 1, rows: winRows,
    notes: [
      'X × Σ_j c_j abs(ΔΩ_j)²(b = 1 を単位に・潮汐の熱を足す —— 銀河の項の位置の緯度は 0 の宣言)。尺度 (S0) は今の置き方(現行の近似の行)。',
      'イオの観測の熱・木星の物差しは正本の宣言の値(文献の値・未照合)。' ] }),
  Object.freeze({ key: 'bin', item: 'V3-1', src: 'bin', title: '質量比ごとの 2 体の入口 —— OFF を差し引いた近点の移動の比と 1 + (4/3)η(連星の検証の本 4 本・c₀ = 30)',
    head: ['本', 'η', '1 + (4/3)η', '比 (この本 − OFF)/(geo1 − OFF)(h/4・回帰)', '比 / (1 + (4/3)η)(h/4・回帰)', '同(検出器 B)', '刻みの帯(回帰)'],
    currentCol: null, rows: binRows,
    notes: [
      'q_1PN = 6πGM/(c²a(1−e²)) は二体の 1PN の式(観測ではない)。geo1 は同じ入力の二次元の geoPN=1(測地線 1PN)。窓 8 公転。',
      '(1 + (4/3)η) は K1 と G_loc の規則の有限質量比の既知の寄与として表示するだけで、補正の係数は入れない。',
      '「現行の近似」の列は、この表の題(本の積分そのもの)には無い —— 本の積分は今のアプリの步。' ] }),
]);

/* ───────── 表を作る ───────── */
function cellOf(spec, src) {
  if (spec.lit !== undefined) return { kind: 'lit', text: spec.lit };
  if (spec.absent) { const a = spec.absent; return { kind: 'absent', src: a.src, path: a.path, text: a.why, present: hasLeaf(src[a.src], a.path) }; }
  const S = src[spec.src];
  if (!S) throw new Error('正本が無い: ' + spec.src);
  const raw = leafAt(S, spec.path);
  if (spec.map) {
    const M = spec.map === 'judge' ? JUDGE_JA : BOOL_JA, t = M[String(raw)];
    if (t === undefined) throw new Error('字の葉が写せない: ' + spec.path + ' = ' + raw);
    return { kind: 'map', map: spec.map, src: spec.src, path: spec.path, raw, text: t };
  }
  if (spec.floor !== undefined && typeof raw === 'number' && Math.abs(raw) < spec.floor) {
    return { kind: 'floor', src: spec.src, path: spec.path, raw, floor: spec.floor, d: spec.d, text: '< ' + fmtNum(spec.floor, ['e', 1]) };
  }
  const t1 = fmtNum(raw, spec.d);
  if (!spec.pm) return { kind: 'num', src: spec.src, path: spec.path, raw, d: spec.d, parts: [t1], text: t1 };
  const raw2 = leafAt(S, spec.pm), t2 = fmtNum(raw2, spec.d2);
  return { kind: 'pm', src: spec.src, path: spec.path, path2: spec.pm, raw, raw2, d: spec.d, d2: spec.d2, parts: [t1, t2], text: t1 + ' ± ' + t2 };
}
/** 版の印(正本ごと) */
export function stampOf(key, S) {
  const D = SOURCES[key];
  return { key, path: D.path, version: S.version, libVersion: S.libVersion === undefined ? null : S.libVersion,
    wave: S.meta && S.meta.wave !== undefined ? S.meta.wave : null, generatedAt: S.meta ? S.meta.generatedAt : null, codeSha256: S.meta ? S.meta.codeSha256 : null, ok: S.ok === true };
}
/** 正本 4 つ { conv, drag, spin, bin } から表を作る */
export function buildTables(src) {
  if (!src || typeof src !== 'object') throw new Error('正本が無い');
  for (const k of Object.keys(SOURCES)) if (!src[k]) throw new Error('正本が無い: ' + k);
  const tables = TABLES.map((T) => {
    const rows = T.rows().map((r) => r.map((c) => cellOf(c, src)));
    return { key: T.key, item: T.item, src: T.src, title: T.title, head: [...T.head], currentCol: T.currentCol, notes: [...T.notes], rows,
      nRows: rows.length, nCols: T.head.length };
  });
  const stamps = Object.fromEntries(Object.keys(SOURCES).map((k) => [k, stampOf(k, src[k])]));
  return { tables, stamps };
}

/* ───────── 門 ───────── */
/** 表の門(作り直した表と、渡した正本で見る —— 正本をずらすと落ちる) */
export function checkTables(B, src) {
  const per = {};
  for (const T of B.tables) {
    let cells = 0, num = 0, bad = [];
    for (let i = 0; i < T.rows.length; i++) for (let j = 0; j < T.rows[i].length; j++) {
      const c = T.rows[i][j]; cells++;
      const where = T.key + '[' + i + '][' + j + ']';
      try {
        if (c.kind === 'num' || c.kind === 'pm') {
          num++;
          const raw = leafAt(src[c.src], c.path);
          if (!(raw === c.raw && c.parts[0] === fmtNum(raw, c.d) && withinRound(c.parts[0], raw))) bad.push(where);
          if (c.kind === 'pm') { const r2 = leafAt(src[c.src], c.path2); if (!(r2 === c.raw2 && c.parts[1] === fmtNum(r2, c.d2) && withinRound(c.parts[1], r2))) bad.push(where + '±'); }
        } else if (c.kind === 'floor') {
          num++;
          const raw = leafAt(src[c.src], c.path);
          if (!(raw === c.raw && Math.abs(raw) < c.floor && c.text === '< ' + fmtNum(c.floor, ['e', 1]))) bad.push(where);
        } else if (c.kind === 'map') {
          num++;
          const raw = leafAt(src[c.src], c.path), M = c.map === 'judge' ? JUDGE_JA : BOOL_JA;
          if (!(raw === c.raw && M[String(raw)] === c.text)) bad.push(where);
        } else if (c.kind === 'absent') {
          if (hasLeaf(src[c.src], c.path) || c.present !== false) bad.push(where + '(在る)');
        }
      } catch (e) { bad.push(where + '(' + e.message + ')'); }
    }
    const widthSame = T.rows.every((r) => r.length === T.nCols);
    const shape = T.nRows === T.rows.length && T.nCols === T.head.length && widthSame && T.nRows >= 1 && T.nRows <= DECL.maxRows && T.nCols <= DECL.maxCols;
    const CUR = /現行の近似|主 —— 今のアプリの步|\(S0\) 今/;
    const current = T.currentCol === null ? true : (CUR.test(T.head[T.currentCol]) || T.rows.some((r) => CUR.test(r[T.currentCol].text)));
    per[T.key] = { cells, num, bad, shape, current, leaves: bad.length === 0 && num > 0 };
  }
  const stamps = {};
  for (const [k, D] of Object.entries(SOURCES)) {
    const S = src[k], st = B.stamps[k];
    stamps[k] = !!S && D.version.test(S.version) && (D.lib === null || D.lib.test(S.libVersion)) && (D.wave === null || (S.meta && S.meta.wave === D.wave))
      && S.ok === true && st.version === S.version && st.libVersion === (S.libVersion === undefined ? null : S.libVersion);
  }
  const keys = TABLES.map((t) => t.key);
  const g = {
    leaves: keys.every((k) => per[k].leaves),
    shape: keys.every((k) => per[k].shape),
    convCurrent: per.conv.current && /「現行の近似」|現行の近似/.test(B.tables.find((t) => t.key === 'conv').head[2]),
    current: keys.every((k) => per[k].current),
    stamps: Object.values(stamps).every(Boolean),
    count: B.tables.length === TABLES.length,
  };
  return { per, stamps, gates: g, ok: Object.values(g).every(Boolean) };
}

/** 変異: 正本の写しの葉を 1 つずらす(元は変えない) */
export function mutateLeaf(src, key, p, factor = DECL.mutateFactor) {
  const copy = JSON.parse(JSON.stringify(src));
  const segs = parsePath(p), last = segs.pop();
  if (last.match) throw new Error('ずらせない葉(最後の段が選び方): ' + p);
  let parent = copy[key];
  for (const s of segs) parent = stepInto(parent, s, p);
  const k = last.key !== undefined ? last.key : last.index;
  if (!(k in Object(parent))) throw new Error('葉が無い: ' + p);
  if (typeof parent[k] === 'number') parent[k] = parent[k] === 0 ? 1e-30 : parent[k] * factor;
  else if (typeof parent[k] === 'string') parent[k] = parent[k] === 'up' ? 'down' : 'up';
  else if (typeof parent[k] === 'boolean') parent[k] = !parent[k];
  else throw new Error('ずらせない葉: ' + p);
  return copy;
}

/* ───────── 表の字(Markdown)───────── */
const esc = (s) => String(s).replace(/\|/g, '/');
export function markdownOf(T) {
  return ['| ' + T.head.map(esc).join(' | ') + ' |', '|' + T.head.map(() => '---').join('|') + '|',
    ...T.rows.map((r) => '| ' + r.map((c) => esc(c.text)).join(' | ') + ' |')].join('\n');
}
/** 表の見出しの行・本体・下の注(「表 3x」は仮の番号 —— 番号は文書の側で決める) */
export function blockOf(T, label = '表 3x') {
  return ['**' + label + ' ' + T.title + '(' + T.item + ')。**', '', markdownOf(T), '', ...T.notes.map((n) => '- ' + n)].join('\n');
}
/** 出どころの葉の一覧(表ごと) */
export function leafListOf(T) {
  const out = [];
  T.rows.forEach((r, i) => r.forEach((c, j) => { if (c.path) out.push({ row: i, col: j, src: c.src, path: c.path, path2: c.path2 || null, d: c.d || null, d2: c.d2 || null, text: c.text }); }));
  return out;
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const S = {};
  const toy = { a: { b: [{ k: 'x', v: 1.23456 }, { k: 'y', v: -0.000123456 }] }, c: [7, 8] };
  S.leaf = leafAt(toy, 'a.b[k=x].v') === 1.23456 && leafAt(toy, 'c[1]') === 8 && leafAt(toy, 'a.b[1].v') === -0.000123456;
  let n = 0;
  for (const p of ['a.q', 'a.b[k=z].v', 'c[5]', '', 'a.b[k].v']) { try { leafAt(toy, p); } catch (e) { n++; } }
  S.reject = n;
  S.fmt = fmtNum(-0.53225155, ['p', 4]) === '-0.5323' && fmtNum(0.0203988, ['p', 3]) === '0.0204' && fmtNum(-0.014506, ['e', 3]) === '-1.45e-2'
    && fmtNum(-0.6666179, ['f', 6]) === '-0.666618' && fmtNum(1.97e7, ['p', 3]) === '1.97e+7';
  let nf = 0;
  for (const x of [NaN, Infinity, null, 'a']) { try { fmtNum(x, ['p', 3]); } catch (e) { nf++; } }
  S.fmtReject = nf;
  S.round = withinRound('-0.5323', -0.53225155) && !withinRound('-0.5322', -0.53225155) && withinRound('-1.45e-2', -0.014506) && !withinRound('-1.46e-2', -0.014506)
    && Math.abs(halfUlpOf('1.97e+7') - 50000) < 1e-9 && Math.abs(halfUlpOf('0.0204') - 0.00005) < 1e-18 && fmtNum(0, ['e', 3]) === '0' && withinRound('0', 0);
  const mut = mutateLeaf({ t: toy }, 't', 'a.b[k=y].v');
  S.mutate = mut.t.a.b[1].v === -0.000123456 * DECL.mutateFactor && toy.a.b[1].v === -0.000123456;
  S.md = markdownOf({ head: ['a', 'b|c'], rows: [[{ text: '1' }, { text: '2' }]] }) === '| a | b/c |\n|---|---|\n| 1 | 2 |';
  S.judge = JUDGE_JA.up === '増す' && JUDGE_JA.down === '減る';
  return S;
}
export function pureGates(S) {
  return { leaf: S.leaf === true, reject: S.reject === 5, fmt: S.fmt === true, fmtReject: S.fmtReject === 4, round: S.round === true, mutate: S.mutate === true, md: S.md === true, judge: S.judge === true };
}
