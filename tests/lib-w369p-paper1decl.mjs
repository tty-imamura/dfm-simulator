// 第369便p: **論文1 の主役の本 6 本の宣言(geoPN=1 —— 1PN 準拠)と照合の表の純関数**
//   (器 tests/exp-w369p-paper1decl.mjs が呼ぶ —— html を読まない・ファイルを読まない・状態を持たない。qa.mjs の behavior.paper1decl369p・docs.paper1decl369p も呼ぶ)。
//
// ■ 何を持つか
//   DECL        走らせる本と量・步の数・刻み・宣言の geoPN(1)と比べる写しの geoPN(0)・走る法則の名
//   PRINTED     照合の表の印字(入力の表の字から作り直した値 —— 地上の時計の自転を含む欄)と、印字の最後の桁の半分(照合の幅 —— 走らせる前に置く)
//   PREV        地上の時計を止めた前の欄の印字(+38.5・−7.2・1.7512″)—— 検査の列として並べる(±1% の窓)
//   IAU_NOMINAL 国際天文学連合の名目の値の組(太陽の GM と半径)—— 偏向 1.7512″ の由来を数える(入力の組は替えない —— 注の 1 行のため)
//   MS_EN・MS_JA 今の原稿の照合の表と要旨の字(TeX の字のまま —— 改行は空白 1 つに)
//   表を作る関数 —— 公開の節に逐語で写す
// ■ 言わないこと: 1PN 準拠の宣言で観測の値に届いた・論文の主張が確かめられた、とは書かない(宣言の量と、宣言を 0 にした写しの量と、式の値と印字を並べるだけ)。
export const LIB_VERSION = 'w369p-paper1decl-lib-1';

/** 宣言(走行の前に置く —— 結果を見て変えない) */
export const DECL = Object.freeze({
  /** 宣言の geoPN(主役の本 6 本)と、比べる写しの geoPN */
  geoPNDecl: 1, geoPNCopy: 0,
  lawDecl: 'eih-kf0', lawCopy: 'newton',
  books: Object.freeze([
    Object.freeze({ id: 'gclock', key: '(時計の本)', steps: 1000, dt: 0.016, what: '4 つの時計の τ/t' }),
    Object.freeze({ id: 'grcal', key: 'grcal.clocks・grcal.rays', steps: 1000, dt: 0.016, what: '地上の時計と周回の衛星の τ/t・解析の式との相対の差' }),
    Object.freeze({ id: 'grcalGps', key: 'behavior.grcal3', steps: 3200, dt: 0.01, what: '3 つの時計の τ/t・重力項 ÷ 運動項' }),
    Object.freeze({ id: 'grcalLight', key: 'behavior.grcal3', steps: 6000, dt: 0.01, what: 'まっすぐ狙った光子の偏向 ÷ 4GM/(c₀²b)' }),
    Object.freeze({ id: 'grcalShapiro', key: 'behavior.grcal3', steps: 6000, dt: 0.01, what: 'x = 300 を通る時刻の X_k 有無の差 ÷ 有限の幾何のシャピロ形' }),
    Object.freeze({ id: 'blens', key: 'behavior.blens', steps: 600, dt: 0.016, what: '光線 36 本の終端と向き(y0 = −350〜350・20 刻み)・上下の 2 本の向き・600 步の後の天体の位置' }),
  ]),
  /** 〈同じ〉の床(相対の差): 第338便c の走り直しの照合の相対 1e-9 と同じ —— 打ち消しで小さく成った量(例: 時計 ÷ 式 − 1 の大きさ)は、
   *  Math の ±1〜2 ulp の走り直しで 1e-11 の桁が動く(1e-12 の床では〈同じ/変わる〉の読みが走り直しで割れる) */
  FLOOR: 1e-9,
  shapiroX: 300,
  /** 🔭 の光線(behavior.blens と同じ: camScale 300・dl = 300/110・箱 |x|,|y| < 660・2400 步) */
  blens: Object.freeze({ camScale: 300, maxSteps: 2400, y0s: Object.freeze(Array.from({ length: 36 }, (_, k) => -350 + 20 * k)), pair: Object.freeze([200, -200]) }),
  /** 🕰️ の画面の比(behavior.grcal3 ④)は、地上を止めた欄の比と比べる(画面の地上の時計は静止)—— 窓 ±3% */
  ratioWin: 0.03,
  /** 説明文の数と式の値の窓(behavior.grcal3 ②③ と同じ)と、前の欄の記録の窓 */
  relWin: 0.01,
});

/** 照合の表の印字(地上の時計を自転で動かした欄 —— 入力の表の字から作り直した値)。half = 印字の最後の桁の半分(照合の幅) */
export const PRINTED = Object.freeze({
  gpsNetWithGround: Object.freeze({ v: 38.6, half: 0.05, unit: 'μs/日', label: 'GPS の正味の時計の進み(衛星 − 地上・地上の時計の自転を含む)' }),
  gpsGravity: Object.freeze({ v: 45.7, half: 0.05, unit: 'μs/日', label: 'GPS の重力項' }),
  gpsMotionWithGround: Object.freeze({ v: -7.1, half: 0.05, unit: 'μs/日', label: 'GPS の運動項(衛星の運動 + 地上の時計の自転)' }),
  deflectionArcsec: Object.freeze({ v: 1.7510, half: 0.00005, unit: '″', label: '太陽縁の光の偏向' }),
  shapiroMicros: Object.freeze({ v: 281, half: 0.5, unit: 'μs', label: 'シャピロ遅延(往復・カッシーニの上合の幾何の理想化)' }),
});
/** 前の欄(地上の時計を止める)の印字 —— 検査の列(±1% の窓で記録)と、印字の最後の桁の半分の内かの印(門にしない) */
export const PREV = Object.freeze({
  gpsNet: Object.freeze({ v: 38.5, half: 0.05, unit: 'μs/日', label: 'GPS の正味(地上の時計を止める)' }),
  gpsMotion: Object.freeze({ v: -7.2, half: 0.05, unit: 'μs/日', label: 'GPS の運動項(衛星だけ)' }),
  deflectionArcsec: Object.freeze({ v: 1.7512, half: 0.00005, unit: '″', label: '太陽縁の光の偏向(前の印字)' }),
});
/** 国際天文学連合の名目の値の組(太陽の GM〔m³/s²〕と名目の半径〔m〕—— 文献の値・未照合)。偏向 4GM/(c²R) を秒角で */
export const IAU_NOMINAL = Object.freeze({ GM: 1.3271244e20, R: 6.957e8, c: 299792458, status: '文献の値・未照合' });
export function iauDeflection(n = IAU_NOMINAL) { return 4 * n.GM / (n.c * n.c * n.R) * (180 / Math.PI) * 3600; }
/** 説明文に置く注の字(🌟 の入力の行・SI の表の注 —— 出典の名を書かない) */
export const IAU_NOTE_JA = '国際天文学連合の名目の値の組では、偏向 1.7512″';
export const IAU_NOTE_EN = 'with the nominal value set of the International Astronomical Union the deflection is 1.7512″';

/** 今の原稿(paper/dfm-paper.tex)の照合の表と要旨の字(TeX の字のまま —— 改行は空白 1 つに) */
export const MS_EN = Object.freeze([
  'formulas for the GPS clock offset ($+38.6\\ \\mu$s/day), the solar-limb light deflection ($1.7510\'\'$) and the Shapiro delay',
  '$+38.6\\ \\mu$s/day (gravity $+45.7$, motion $-7.1$; inputs in Table~\\ref{tab:inputs})',
  '$4GM_\\odot/(c^2R_\\odot) = 1.7510\'\'$ (no additional parameter)',
  '$\\approx +38.6\\ \\mu$s/day (GPS system design value~\\cite{Ashby2003})',
]);
/** 今の原稿(paper/dfm-paper-ja.tex)の照合の表と要旨の字 */
export const MS_JA = Object.freeze([
  'GPS 時計オフセット($+38.6\\ \\mu$s/日)・太陽縁での光の偏向($1.7510\'\'$)・',
  '$+38.6\\ \\mu$s/日(重力 $+45.7$,運動 $-7.1$;入力は 表\\ref{tab:inputs})',
  '$4GM_\\odot/(c^2R_\\odot) = 1.7510\'\'$(追加パラメータなし)',
  '$\\approx +38.6\\ \\mu$s/日(GPS システム設計値~\\cite{Ashby2003})',
]);
/** 原稿の照合の表に、前の印字が残っていない事を見る字(地上を止めた前の欄の字) */
export const MS_PREV_EN = Object.freeze(['$+38.5\\ \\mu$s/day', 'motion $-7.2$', "1.7512''"]);
export const MS_PREV_JA = Object.freeze(['$+38.5\\ \\mu$s/日', '運動 $-7.2$', "1.7512''"]);
/** 原稿の字の照らし(字を空白 1 つに畳んでから —— 在る字・無い字) */
export function msCheck(texEn, texJa) {
  const sq = (t) => String(t || '').replace(/\s+/g, ' ');
  const en = sq(texEn), ja = sq(texJa);
  const missEn = MS_EN.filter((s) => en.indexOf(sq(s)) < 0), missJa = MS_JA.filter((s) => ja.indexOf(sq(s)) < 0);
  const prevEn = MS_PREV_EN.filter((s) => en.indexOf(s) >= 0), prevJa = MS_PREV_JA.filter((s) => ja.indexOf(s) >= 0);
  return { ok: missEn.length === 0 && missJa.length === 0 && prevEn.length === 0 && prevJa.length === 0, missEn, missJa, prevEn, prevJa, n: MS_EN.length + MS_JA.length };
}

/** 差と相対の差(相対の差の分母は写しの値〔宣言 0〕の大きさ —— 0 のときは差そのもの) */
export function relDiff(aCopy, aDecl) {
  if (typeof aCopy !== 'number' || typeof aDecl !== 'number' || !Number.isFinite(aCopy) || !Number.isFinite(aDecl)) return { diff: null, rel: null };
  const diff = aDecl - aCopy, rel = aCopy === 0 ? Math.abs(diff) : Math.abs(diff) / Math.abs(aCopy);
  return { diff, rel };
}
export function relText(rel) {
  if (rel === null || rel === undefined) return '——';
  if (rel === 0) return '0';
  if (rel < DECL.FLOOR) return '< 1e-9';
  return rel.toExponential(2);
}
export const v6 = (x) => (x === null || x === undefined ? '——' : (typeof x === 'boolean' ? (x ? 'はい' : 'いいえ') : (Number.isInteger(x) ? String(x) : x.toPrecision(6))));
export function sameOf(rel) { return rel === null ? null : rel < DECL.FLOOR; }

/** 照合の表(式の値 si と、説明文の正典 canon〔🛰️ の説明文から拾った数 —— 器が渡す〕から) */
export function t2Of(si, canon) {
  const rows = Object.entries(PRINTED).map(([q, p]) => {
    const model = si[q], c = canon ? canon[q] : null;
    const dPrinted = typeof model === 'number' ? Math.abs(model - p.v) : null;
    return { q, label: p.label, unit: p.unit, model, printed: p.v, half: p.half, dPrinted, within: dPrinted !== null && dPrinted <= p.half,
      canon: typeof c === 'number' ? c : null, relCanon: typeof c === 'number' && typeof model === 'number' ? Math.abs(Math.abs(model) - Math.abs(c)) / Math.abs(c) : null };
  });
  const prev = Object.entries(PREV).map(([q, p]) => {
    const model = si[q], d = typeof model === 'number' ? Math.abs(model - p.v) : null;
    return { q, label: p.label, unit: p.unit, model, printed: p.v, half: p.half, dPrinted: d, within: d !== null && d <= p.half, rel: d === null ? null : d / Math.abs(p.v) };
  });
  const iau = iauDeflection();
  return { rows, prev, iau: { arcsec: iau, round4: Number(iau.toFixed(4)), status: IAU_NOMINAL.status },
    groundRot: si.gpsGroundRotation, sumCheck: { net: si.gpsNetWithGround - (si.gpsGravity + si.gpsMotionWithGround), motion: si.gpsMotionWithGround - (si.gpsMotion + si.gpsGroundRotation) } };
}

/* ───────── 門(正本 J から —— 純) ───────── */
export function gatesOf(J) {
  const b = J.t1.books, rows = J.t1.rows, bl = rows.filter((r) => r.book === 'blens');
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === 8,
    books: b.length === DECL.books.length && b.every((x) => x.decl === DECL.geoPNDecl && x.kFrameDecl === 0 && x.okDecl && x.okCopy && x.warnDecl === 'なし' && x.warnCopy === 'なし'
      && x.lawDecl === DECL.lawDecl && x.lawCopy === DECL.lawCopy && x.geoPNRunDecl === 1 && x.geoPNRunCopy === 0),
    noNaN: rows.filter((r) => r.q === 'NaN').every((r) => r.vDecl === false && r.vCopy === false),
    base: (() => { const g = (id, q) => { const r = rows.find((x) => x.book === id && x.q === q); return r ? r.vDecl : undefined; };
      return g('grcal', '地上の時計 ÷ e^(−ψ) − 1 の大きさ') < 2e-3 && g('grcal', '衛星の時計 ÷ √(N² − A²v²/c₀²) − 1 の大きさ') < 2e-3 && g('grcal', '衛星が地上より速く進む') === true
        && g('grcalGps', '順 地上 < 衛星 < 参照') === true && g('grcalLight', '偏向 ÷ 弱場一次') > 0.9 && g('grcalLight', '偏向 ÷ 弱場一次') < 1.1
        && g('grcalShapiro', '遅れ ÷ シャピロ形') > 0.9 && g('grcalShapiro', '遅れ ÷ シャピロ形') < 1.25 && Math.abs(J.t1.ratioOverSI - 1) <= DECL.ratioWin; })(),
    blensSame: bl.length > 0 && bl.filter((r) => r.q.startsWith('光線') || r.q.startsWith('上下')).every((r) => r.same === true),
    printed: J.t2.rows.length === 5 && J.t2.rows.every((r) => r.within === true),
    canon: J.t2.rows.every((r) => r.relCanon !== null && r.relCanon <= DECL.relWin),
    prev: J.t2.prev.length === 3 && J.t2.prev.every((r) => r.rel !== null && r.rel <= DECL.relWin),
    iau: J.t2.iau.round4 === PREV.deflectionArcsec.v,
    sums: Math.abs(J.t2.sumCheck.net) < 1e-12 && Math.abs(J.t2.sumCheck.motion) < 1e-12,
    settle: J.settleUnstable === 0,
  };
}
export function finish(J, unstable = 0) {
  J.settleUnstable = unstable;
  J.gates = gatesOf(J); J.ok = Object.values(J.gates).every(Boolean);
  return J;
}

/* ───────── 零試験 ───────── */
export function pureScenes() {
  const S = {};
  const a = relDiff(2, 2), b = relDiff(0.5, 0.5000001), c = relDiff(0, 1e-3), d = relDiff(1, NaN);
  S.rel = a.diff === 0 && a.rel === 0 && Math.abs(b.rel - 2e-7) < 1e-15 && c.rel === 1e-3 && d.diff === null;
  S.floor = relText(1e-11) === '< 1e-9' && relText(0) === '0' && relText(2.5e-5) === '2.50e-5' && sameOf(2e-11) === true && sameOf(1e-6) === false;
  // 照合の幅: 印字の最後の桁の半分の内・外(入力の表の値で 1 つずつ —— 手で置いた値)
  const toy = t2Of({ gpsNetWithGround: 38.609088, gpsGravity: 45.718009, gpsMotionWithGround: -7.1089214, deflectionArcsec: 1.750955, shapiroMicros: 281.01038,
    gpsNet: 38.505156, gpsMotion: -7.2128532, gpsGroundRotation: 0.10393175 }, { gpsNetWithGround: 38.6, gpsGravity: 45.7, gpsMotionWithGround: 7.1, deflectionArcsec: 1.7510, shapiroMicros: 281 });
  S.within = toy.rows.every((r) => r.within) && toy.prev.find((r) => r.q === 'deflectionArcsec').within === false && toy.prev.find((r) => r.q === 'gpsNet').within === true;
  const off = t2Of({ gpsNetWithGround: 38.66, gpsGravity: 45.7, gpsMotionWithGround: -7.1, deflectionArcsec: 1.75106, shapiroMicros: 281 }, null);
  S.outside = off.rows.find((r) => r.q === 'gpsNetWithGround').within === false && off.rows.find((r) => r.q === 'deflectionArcsec').within === false && off.rows.every((r) => r.relCanon === null);
  S.canon = toy.rows.every((r) => r.relCanon < 1.3e-3) && toy.prev.every((r) => r.rel < 2e-3);
  S.iau = Math.abs(iauDeflection() - 1.75119) < 1e-5 && Number(iauDeflection().toFixed(4)) === 1.7512;
  const enOk = MS_EN.join(' ') + ' x', jaOk = MS_JA.join('\n');
  S.ms = msCheck(enOk, jaOk).ok === true && msCheck(enOk.replace('1.7510', '1.7512'), jaOk).ok === false && msCheck(enOk + " 1.7512''", jaOk).ok === false;
  S.decl = DECL.books.length === 6 && DECL.blens.y0s.length === 36 && DECL.blens.y0s[0] === -350 && DECL.blens.y0s[35] === 350;
  return S;
}
export function pureGates(S = pureScenes()) {
  const G = {};
  for (const k of ['rel', 'floor', 'within', 'outside', 'canon', 'iau', 'ms', 'decl']) G[k] = S[k] === true;
  return G;
}

/* ───────── 表(公開の節に逐語で写す) ───────── */
const fe = (x) => (x === null ? '——' : x.toExponential(2));
export function t1Books(t1) {
  const head = ['| 本 | 宣言の geoPN | 受理の警告(宣言・写し) | 走る法則(宣言 / geoPN=0 の写し) | kFrame | 步 × 刻み |', '|---|---|---|---|---|---|'];
  return head.concat(t1.books.map((b) => `| ${b.id} | ${b.decl} | ${b.warnDecl}・${b.warnCopy} | ${b.lawDecl} / ${b.lawCopy} | ${b.kFrameDecl} | ${b.steps} × ${b.dt} |`)).join('\n');
}
export function t1Table(t1) {
  const head = ['| 本 | 量 | 宣言(geoPN=1) | 写し(geoPN=0) | 差 | 相対の差 | 1 と 0 で |', '|---|---|---|---|---|---|---|'];
  const rows = t1.rows.filter((r) => !(r.book === 'blens' && /^光線 y0/.test(r.q))).map((r) => `| ${r.book} | ${r.q} | ${v6(r.vDecl)} | ${v6(r.vCopy)} | ${r.diff === null ? (r.vDecl === r.vCopy ? '同じ値' : '——') : (r.diff === 0 ? '0' : fe(r.diff))} | ${relText(r.rel)} | ${r.same === true ? '同じ' : (r.same === false ? '変わる' : '——')} |`);
  return head.concat(rows).join('\n');
}
export function t2Table(t2) {
  const head = ['| 量 | 式の値(地上の時計の自転を含む欄) | 印字 | 差 | 印字の最後の桁の半分の内 | 🛰️ の説明文の数との相対の差 |', '|---|---|---|---|---|---|'];
  return head.concat(t2.rows.map((r) => `| ${r.label} | ${v6(r.model)} ${r.unit} | ${r.printed} | ${fe(r.dPrinted)} | ${r.within ? 'はい' : 'いいえ'} | ${fe(r.relCanon)} |`)).join('\n');
}
export function t2Prev(t2) {
  const head = ['| 量(地上の時計を止めた前の欄 —— 検査の列) | 式の値 | 前の印字 | 相対の差 | 印字の最後の桁の半分の内 |', '|---|---|---|---|---|'];
  return head.concat(t2.prev.map((r) => `| ${r.label} | ${v6(r.model)} ${r.unit} | ${r.printed} | ${fe(r.rel)} | ${r.within ? 'はい' : 'いいえ'} |`)).join('\n');
}
export function tablesOf(J) { return { books: t1Books(J.t1), t1: t1Table(J.t1), t2: t2Table(J.t2), prev: t2Prev(J.t2) }; }
/** 数の文(正本から) */
export function factsOf(J) {
  const t1 = J.t1, ch = t1.rows.filter((r) => r.same === false && r.q !== 'NaN');
  return {
    t1: `本 ${t1.books.length} つ・量 ${t1.nRows} 行のうち、宣言(geoPN=1)と geoPN=0 の写しで同じ値は ${t1.nSame} 行・変わるのは ${ch.length} 行(`
      + ch.map((r) => `${r.book} の${r.q}(相対 ${fe(r.rel)})`).join('・') + `)。走る法則は、宣言で ${DECL.lawDecl}・写しで ${DECL.lawCopy}。`
      + `🕰️ の画面の重力項 ÷ 運動項は ${t1.ratioDecl.toPrecision(6)}(地上を止めた欄の式の比 ${t1.siRatio.toPrecision(8)} との比 ${t1.ratioOverSI.toPrecision(6)})。`,
    t2: `地上の時計の自転の分は +${J.t2.groundRot.toPrecision(8)} μs/日。偏向は、国際天文学連合の名目の値の組では ${J.t2.iau.arcsec.toPrecision(6)}″(4 桁で ${J.t2.iau.round4}″ —— 文献の値・未照合)。`,
  };
}
