// 第359便c(統括の検証項目 R531): 論文 3 のジャイロトルクの採否の材料の文書の lib。
//   原文・表・数の文・表 4a を、正本 tests/out/gyroadopt-359c.json から作る(import しない・ファイルを読まない)。採否は選ばない(材料の表を並べるだけ)。
export const DOC_VERSION = 'w359c-gyroadoptdoc-1';

/** 原文(言葉を変えずに引く —— 公開の文書 docs/PHYSICS.md・docs/PAPER_PLAN.md に在る字から写した。回答の番号は外した) */
export const ORIGINAL = Object.freeze([
  Object.freeze(['原仮定者の回答(2026-11-22)', 'Bで進める。論文3のジャイロトルクは、検証を進めて、採否を含めて判断する']),
  Object.freeze(['原仮定者の指示(2026-11-22)', '引きずられる側の自転軸に直交する回転成分を、ジャイロトルクの計算に使用する。「トルク=慣性モーメント*自転速度*直交する回転成分」が、自転方向に90度ズレた力で現れる。結果的に自転軸を軸引きずりの回転軸に向けて起こす力になる。継続した自転軸を起こす力が歳差運動になる']),
  Object.freeze(['原仮定者の回答(2026-11-25)', '「こまの式」と同じで、自転軸を回転軸に向けようとすると、逆回転で歳差運動する']),
  Object.freeze(['原仮定者の文(2026-11-21)', '慣性決定力、引きずり、ジャイロトルクを採用']),
]);
export const READINGS = Object.freeze([
  '選択肢の B = 診断の式のまま本文で使い、本は診断を見せる形。採否はまだ選んでいない —— 本節は、採否を判断するための材料の表を並べる',
  'トルクの大きさ = I × abs(ω_T) × abs(Ω⊥)(〔第350便c〕の大きさの式)。向きの読みは〔第347便h〕の (g2−)・(g2+)・(g3) を並べる',
  '主の読みは (g2−)(合成の軸のまわりで自転と逆に回る)。(g2+) は比べる列',
  '論文 3 の採る要素の当時の文。採否を含めて判断する、の後の文と並べて残す(当時の文は消さない)',
]);
export function originalTable() {
  return ['| 出どころ | 原文 | 読み |', '|---|---|---|'].concat(ORIGINAL.map(([s, o], k) => `| ${s} | 「${o}」 | ${READINGS[k]} |`)).join('\n');
}

const fin = (x) => typeof x === 'number' && Number.isFinite(x);
const f = (n) => (x) => (fin(x) ? x.toFixed(n) : '—');
const f2 = f(2), f3 = f(3), f6 = f(6);
const e2 = (x) => (fin(x) ? x.toExponential(2) : '—');
const e1 = (x) => (fin(x) ? x.toExponential(1) : '—');
const fl = (x, fl0 = 1e-9) => (fin(x) ? (Math.abs(x) < fl0 ? '< ' + fl0.toExponential(0) : x.toExponential(1)) : '—');
const s3 = (x) => (fin(x) ? (x === 0 ? '0' : Math.abs(x) >= 1e-3 && Math.abs(x) < 1e4 ? String(Number(x.toPrecision(3))) : x.toExponential(2)) : '—');
const rng = (v, g) => { if (!v) return '—'; const a = g(v[0]), b = g(v[1]); return a === b ? a : a + '〜' + b; };
export const BODY = Object.freeze({ Earth: '地球–太陽', Venus: '金星–太陽', Io: 'イオ–木星', Pluto: '冥王星–カロン' });
export const SUM = Object.freeze({ W1: '(W1)', W1P: '(W1)+母天体' });
export const READ = Object.freeze({ g2m: '(g2−) 主の読み(こまの式)', g2p: '(g2+) 比べる列', g3a: '(g3) k_g 0・k_d 1', g3b: '(g3) k_g 1・k_d 0.1' });
export const REACT = Object.freeze({ bg: '背景へ', orb: '軌道へ' });
/** ± の定義(表の注) */
export const PM = '本節の表に ± は無い(比は 1 本の積分 ÷ 診断の数。刻み h と h/2 の差は「刻みの差」の列か注に別に書く)';

const pick = (J, o) => J.compare.find((r) => Object.entries(o).every(([k, v]) => r[k] === v));
const ORDER = [['Earth', 'W1'], ['Venus', 'W1'], ['Io', 'W1P'], ['Io', 'W1'], ['Pluto', 'W1P'], ['Pluto', 'W1']];

/** 表(正本 J から) */
export function tablesOf(J) {
  const T = {}, z = J.pure.scenes, G = J.pure.gates;
  T.pure = ['| 零試験 | 見るもの | 数 | 真偽 |', '|---|---|---|---|',
    `| zeroTorque | 場 0(トルク 0)で何も動かない | 軸の動き ${s3(z.zero.sMoved)}°・自転の増し分 ${s3(z.zero.dW)}・熱 ${s3(z.zero.Q)} | ${G.zeroTorque} |`,
    `| perpZero | 自転軸が場に平行(直交成分 0)でジャイロの分が 0 | 4 つの読みの最大 ${s3(z.perpZero)} | ${G.perpZero} |`,
    `| same350c | 〔第350便c〕の天体の表と同じ入力で同じ数(率・周期・角・トルク) | 相対差の最大 ${s3(z.vs350)} | ${G.same350c} |`,
    `| sameStep350c | 〔第350便c〕の步(中点・(S1)・Ω 一定)と同じ軌跡 | 4 つの読みの軸の差の最大 ${s3(Math.max(...z.vsStep.map((r) => r.sDiff)))} | ${G.sameStep350c} |`,
    `| eq23 | EQ-23 の Ω_prec = L × τ ÷ abs(L)² と Θ = ŝ × τ ÷ L が同じ | 相対差の最大 ${s3(z.eq23)} | ${G.eq23} |`,
    `| closedOrder | (g3) k_g 0・k_d 1 の閉じた形 tan(θ/2) = tan(θ₀/2) e^(−k_d abs(Ω) t) と刻みの次数 | 次数 ${f2(z.closed.order[0])}・${f2(z.closed.order[1])} | ${G.closedOrder} |`,
    `| ledgerL | 軌道へ返す列の角運動量の帳簿(符号を逆にする変異で落ちる) | 残り ${e1(z.ledger.lOk)}・変異 ${f2(z.ledger.lMut)} | ${G.ledgerL} |`,
    `| ledgerE | 行き先のエネルギーの帳簿(2 度数える変異で落ちる) | 残り ${e1(z.ledger.eOk)}・変異 ${f2(z.ledger.eMut)} | ${G.ledgerE} |`,
    `| sense | (g2−) と (g2+) の回る向きが逆で大きさが同じ | ${f6(z.sense.m)}・${f6(z.sense.p)} | ${G.sense} |`,
    `| rejects | 入力の拒否 5 | ${z.rejects.filter(Boolean).length}/${z.rejects.length} | ${G.rejects} |`].join('\n');
  const rowsG2 = ORDER.map(([id, sum]) => {
    const h = (react) => pick(J, { id, sum, cand: 'W', read: 'g2m', dest: 'heat', react }), w = pick(J, { id, sum, cand: 'W', read: 'g2m', dest: 'inertial', react: 'bg' }), b = h('bg'), o = h('orb');
    return `| ${BODY[id]} | ${SUM[sum]} | ${e2(b.Tyr)} | ${s3(b.thetaDeg)} | ${s3(b.diag.precAsYr)} | ${f6(b.ratio.prec)} | ${f6(o.ratio.prec)} | ${f6(b.ratio.Q)}・${f6(o.ratio.Q)} | ${e2(w.diag.dWrel)} | ${e2(w.integ.dWrel)} | ${fl(o.integ.nMovedDeg)} | ${fl(o.integ.lResidRel)} | ${e2(b.LspinOverLorb)} |`;
  });
  T.g2 = ['| 組 | 合成 | 窓 [年] | 自転軸と Ω の角 [°] | 診断の歳差の率 [″/年] | 率の比: 背景へ | 率の比: 軌道へ | 熱の比(背景へ・軌道へ) | 1 周の自転の増し分 Δω/ω(診断) | 同(積分・背景へ) | 軌道へ: 軌道の法線の動き [°] | 軌道へ: 角運動量の残り(相対) | 自転 ÷ 軌道の角運動量 |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|---|'].concat(rowsG2).join('\n');
  const rowsG3 = [];
  for (const rd of ['g3a', 'g3b']) for (const [id, sum] of ORDER) {
    const b = pick(J, { id, sum, cand: 'W', read: rd, dest: 'heat', react: 'bg' }), o = pick(J, { id, sum, cand: 'W', read: rd, dest: 'heat', react: 'orb' });
    rowsG3.push(`| ${BODY[id]} | ${SUM[sum]} | ${READ[rd]} | ${s3(b.diag.dThDeg)} → ${s3(b.integ.dThDeg)} | ${s3(b.ratio.Q)}・${s3(o.ratio.Q)} | ${b.ratio.prec === null ? '—(歳差なし)' : f6(b.ratio.prec) + '・' + f6(o.ratio.prec)} | ${fl(o.integ.nMovedDeg)} |`);
  }
  T.g3 = ['| 組 | 合成 | 読み | 角の変化 [°](診断 → 積分・背景へ) | 熱の比 = 自転の増し分の比(背景へ・軌道へ) | 歳差の率の比(背景へ・軌道へ) | 軌道へ: 法線の動き [°] |', '|---|---|---|---|---|---|---|'].concat(rowsG3).join('\n');
  const near1 = (v) => (v && Math.max(Math.abs(v[0] - 1), Math.abs(v[1] - 1)) < 5e-2);
  const g = (v) => (near1(v) ? rng(v, f6) : rng(v, s3));
  T.sum = ['| 向きの読み | 反作用 | 行 | 歳差の率の比 | 熱の比 | 自転の増し分の比 | 傾きの変化の比 | 軌道の法線の動きの最大 [°] |', '|---|---|---|---|---|---|---|---|']
    .concat(J.summary.map((s) => `| ${READ[s.read]} | ${REACT[s.react]} | ${s.n} | ${g(s.precRatio)} | ${g(s.qRatio)} | ${g(s.dWRatio)} | ${g(s.dThRatio)} | ${fl(s.nMovedDegMax)} |`)).join('\n');
  return T;
}

/** 数(文の中の数 —— 正本から) */
function numsOf(J) {
  const S = (rd, re) => J.summary.find((s) => s.read === rd && s.react === re), d = (v) => Math.max(Math.abs(v[0] - 1), Math.abs(v[1] - 1));
  const e = pick(J, { id: 'Earth', sum: 'W1', cand: 'W', read: 'g2m', dest: 'heat', react: 'bg' }), v = pick(J, { id: 'Venus', sum: 'W1', cand: 'W', read: 'g2m', dest: 'heat', react: 'bg' });
  const W = J.compare.filter((r) => r.cand === 'W'), P = J.compare.filter((r) => r.cand === 'P2');
  let wp = 0; for (const r of W) { const q = P.find((x) => x.id === r.id && x.sum === r.sum && x.read === r.read && x.dest === r.dest && x.react === r.react); for (const k of ['prec', 'Q', 'dW', 'dTh']) if (fin(r.ratio[k]) && fin(q.ratio[k])) wp = Math.max(wp, Math.abs(r.ratio[k] / q.ratio[k] - 1)); }
  const stepMax = Math.max(...J.compare.filter((r) => r.read === 'g2m' || r.read === 'g2p').flatMap((r) => [Math.abs(r.step.prec), Math.abs(r.step.Q)]));
  const eMax = Math.max(...J.compare.map((r) => Math.abs(r.integ.eResidRel))), lMax = Math.max(...J.compare.filter((r) => r.react === 'orb').map((r) => r.integ.lResidRel));
  const orbOther = Math.max(...J.compare.filter((r) => (r.read === 'g2m' || r.read === 'g2p') && r.react === 'orb' && r.id !== 'Pluto').map((r) => Math.abs(r.ratio.prec - 1)));
  return { bgDev: Math.max(d(S('g2m', 'bg').precRatio), d(S('g2m', 'bg').qRatio), d(S('g2p', 'bg').precRatio), d(S('g2p', 'bg').qRatio)), orbMax: S('g2m', 'orb').precRatio[1] - 1, orbOther,
    nMovedG2: S('g2m', 'orb').nMovedDegMax, g3aQ: S('g3a', 'bg').qRatio, g3bQ: S('g3b', 'bg').qRatio, g3aTh: S('g3a', 'bg').dThRatio, nMovedG3: Math.max(S('g3a', 'orb').nMovedDegMax, S('g3b', 'orb').nMovedDegMax),
    g3orbPrec: S('g3b', 'orb').precRatio[1] - 1, orbQ: Math.max(d(S('g2m', 'orb').qRatio), d(S('g2p', 'orb').qRatio)), eRatio: e.diag.precAsYr / J.lit.precArcsecPerYr.earth, vRatio: v.diag.precAsYr / J.lit.precArcsecPerYr.venus, ePrec: e.diag.precAsYr, vPrec: v.diag.precAsYr,
    litE: J.lit.precArcsecPerYr.earth, litV: J.lit.precArcsecPerYr.venus, wp, stepMax, eMax, lMax, nRows: J.compare.length, plutoL: pick(J, { id: 'Pluto', sum: 'W1', cand: 'W', read: 'g2m', dest: 'heat', react: 'bg' }).LspinOverLorb };
}
const pct = (x) => (x * 100).toFixed(2) + '%';

/** 数の文(節に逐語で載せる) */
export function factsOf(J) {
  const N = numsOf(J);
  return {
    same: `主の読み (g2−) と比べる列 (g2+) で、反作用を背景へ返す列では、天体 4 組 × 候補 2 × 合成のどれでも、歳差の率・熱・自転の増し分の比が 1 から ${e1(N.bgDev)} の内(刻みの残り —— 刻み h と h/2 の差の最大 ${e1(N.stepMax)})。`,
    orb: `反作用を軌道へ返す列では、歳差の率の比が冥王星–カロンで 1 + ${pct(N.orbMax)} まで動き(自転 ÷ 軌道の角運動量 ${e2(N.plutoL)} の組)、ほかの組は 1 から ${e1(N.orbOther)} の内。軌道の法線の動きは (g2±) で ${s3(N.nMovedG2)}° まで・(g3) で ${s3(N.nMovedG3)}° まで。`,
    g3: `軸を起こす項を持つ読み (g3) では、時間を進めると直交成分が変わるので、1 周の熱(= 自転の増し分)の比が k_g 0・k_d 1 で ${rng(N.g3aQ, s3)} 倍・k_g 1・k_d 0.1 で ${rng(N.g3bQ, s3)} 倍、傾きの変化の比が k_g 0・k_d 1 で ${rng(N.g3aTh, s3)} 倍。`,
    lit: `診断の歳差の率は、地球 (W) で ${s3(N.ePrec)}″/年(与えられた値(文献の値・未照合)${N.litE}″/年の ${e2(Math.abs(N.eRatio))} 倍)・金星 (W) で ${s3(N.vPrec)}″/年(同 ${N.litV}″/年の ${e2(Math.abs(N.vRatio))} 倍)—— 積分に入れても、この桁は変わらない。`,
    ledger: `帳簿: エネルギーの残り(供給 = 回転のエネルギーの増し分 + 熱)は全 ${N.nRows} 行で ${fl(N.eMax, 1e-12)}・軌道へ返す列の角運動量の残りは ${e1(N.lMax)} 以下。候補 (P2) の行の比は (W) の行と相対 ${e1(N.wp)} の内で同じ(Ω の大きさが違い、向きは同じ)。`,
  };
}

/** 表 (i): いまの器で足りるか(問い × 既存の節 —— 正本の葉の名は書かず、節で指す) */
export function enoughTable() {
  return ['| 問い | 答えている既存の節(診断として) | 足りる/足りない | 足りない分(本節の器で数えた所) |', '|---|---|---|---|',
    '| (a) 向き —— 向きの読みと歳差の回る向き | 〔第350便c〕〔第347便h〕〔第352便d〕〔第352便j〕 | 足りる(診断として) | 積分に入れても回る向きが変わらないか → 零試験 sense と表 (ii) |',
    '| (b) 大きさ —— 歳差の周期が比べる数の何倍か | 〔第350便c〕〔第351便b〕〔第350便e〕〔第352便j〕 | 足りる(診断として) | 積分に入れたとき周期が診断の 2π ÷ abs(Ω) から動くか → 表 (ii) |',
    '| (c) 熱の帳簿 4 段 —— 熱の大きさが比べる窓の内か | 〔第341便f〕〔第350便d〕〔第351便g〕 | 足りる(診断として) | 時間を進めたときの熱の和 → 表 (ii)・表 (iii) |',
    '| (d) 自転の変化 —— 自転速度を増す経路 | 〔第343便e〕〔第344便e〕〔第347便e〕〔第350便d〕 | 一部足りない | 時間を進めた自転の増し分 → 表 (ii) |',
    '| (e) 積分に入れたら何が変わるか —— 動く本の数 | なし | 足りない | **本節では数えていない**(内蔵の本の宣言を数えるには html を読む —— 本節の器は html を読まない形に保った) |',
    '| (f) 保存の量 —— 反作用の行き先 | 〔第350便c〕〔第344便e〕〔第343便e〕〔第351便g〕 | 足りない(受け手の側だけ) | 反作用を軌道へ返したときの角運動量の残りと軌道の法線の動き → 表 (ii) |'].join('\n');
}

/** 表 (iii): 採否の判断の材料の表(行を並べるだけ —— 選ばない) */
export function adoptTable(J) {
  const N = numsOf(J);
  return ['| 問い | 採る(積分に入れる) | 採らない(論文 3 から外す) | 診断のまま載せる(積分には入れない) |', '|---|---|---|---|',
    `| (a) 向き | 器の数: 積分しても回る向きは変わらない(率の比 1 から ${e1(N.bgDev)} の内)。得るもの: 本の中で自転軸が回る。失うもの: 向きの読みを 1 つ(主 (g2−))に置いて步へ書く —— (g2+) の比べる列を残すには鍵の値が要る | 得るもの: 向きの節を論文から外せる。失うもの: 〔第352便d〕〔第352便j〕の向きの表と、原仮定者の「こまの式」の文の置き場 | 器の数: 同上(診断の表のまま)。得るもの: 読み 2 列を並べたまま書ける。失うもの: 画面では回らない(診断を見せる本を 1 本足せば見せられる) |`,
    `| (b) 大きさ | 器の数: 背景へ返すなら率は変わらない・軌道へ返すなら冥王星–カロンで 1 + ${pct(N.orbMax)}。得るもの: 比べる数の 1e-3 の桁は積分に依らない(増えない)。失うもの: 周期は 3.7e5〜2.5e11 年の桁 —— 本の走る時間では軸の動きがほぼ見えない | 失うもの: 「局所の項だけでは比べる数の 1e-3 の桁」の表(論文 3 の歳差の節の数) | 器の数: 同上。得るもの: 比べる数の何倍かを、作り・候補・合成を添えた診断の表のまま書ける |`,
    `| (c) 熱 | 器の数: (g2±) は診断と同じ熱・(g3) は ${rng(N.g3aQ, s3)} 倍(k_g 0・k_d 1)。得るもの: 傾きが変わる読みでは熱の時間の変化が出る。失うもの: 行き先(熱・慣性回転・割合)のノブを步へ入れる設計が要る | 失うもの: 熱の帳簿 4 段(〔第341便f〕)の論文の置き場 | 器の数: (g2±) は診断の P × 時間がそのまま 1 周の熱。(g3) では診断の P × 時間は上限でも下限でもない —— 「(g3) は積分の列で」と注を添える |`,
    `| (d) 自転の変化 | 器の数: (c) と同じ比(全部を慣性回転へ回す列)。得るもの: 慣性回転が積分で増える。失うもの: 同上 | 失うもの: 自転速度を増す経路(〔第343便e〕〔第344便e〕〔第347便e〕)の論文の置き場 | 器の数: 同上(率の表) |`,
    '| (e) 本 | 動く本の数は本節では数えていない。鍵を足して宣言した本だけで効く形なら、既存の本の宣言は変わらない(本の数え直しは、入れる形を決める便で)。要る便: アプリを変える便 1(鍵・步・受理器・本 1 本)+ 本の確かめ | 本 0・便 0 | 新しい本 1 本(診断を見せる本 —— 既存の本は不変・本の作成の便の内) |',
    `| (f) 保存 | 器の数: 背景へ —— 宣言で閉じる/軌道へ —— 角運動量の残り ${e1(N.lMax)} 以下・軌道の法線 ${s3(N.nMovedG3)}° まで。失うもの: アプリの軌道は力で進むので、軌道へ返すにはトルクを力の対に直す設計が要る(背景へなら要らない) | — | 器の数: 背景へ・軌道へ の 2 列の表のまま書ける |`].join('\n');
}

/** ノブの表(6 列) */
export function knobTable() {
  return ['| ノブの名 | 何を満たすために足したか | 既定と振った範囲 | 効いた量 | 効かなかった量 | 状態 |', '|---|---|---|---|---|---|',
    '| 向きの読みと k_g・k_d | 診断の式の列と、積分に入れた列の数の違いを読み別に | (g2−) 主・(g2+)・(g3) (0, 1)・(1, 0.1) | 傾きの変化・熱・自転の増し分の比((g3)) | 歳差の率と向き((g2±)) | 候補 |',
    '| 反作用の行き先 | 積分に入れたときの角運動量の帳簿の閉じ方 | 背景へ(主の候補)・軌道へ(Ω は軌道の面と一緒に回る読み) | 歳差の率(冥王星–カロン)・軌道の法線 | 熱・自転の増し分・地球と金星の率 | 候補 |',
    '| 動かなかった分の行き先 | 積分の列で熱と自転の増し分を分けて数える | 全部熱・全部を慣性回転へ(動いた割合 f 0) | 熱の和・自転の増し分 | 歳差の率と向き・傾き | 候補 |',
    '| 窓と刻み | 1 周の比べと刻みの依り方 | 診断の歳差の周期の 1 周・刻み 2000 と 4000 | 刻みの差(2 次) | 比の数(刻みの差より 3 桁以上大きい所) | 対照 |'].join('\n');
}

/** 表 4a(PAPER_PLAN の論文 3 の ⑨ に逐語) */
export function table4a(J) {
  const N = numsOf(J);
  return ['| 量 | (g2±)・背景へ | (g2±)・軌道へ | (g3)・背景へ | (g3)・軌道へ |', '|---|---|---|---|---|',
    `| 歳差の率と向き | 診断と同じ(1 から ${e1(N.bgDev)} の内) | 冥王星–カロンで 1 + ${pct(N.orbMax)}・ほかは 1 から ${e1(N.orbOther)} の内 | (k_g の分)診断と同じ | 1 + ${pct(N.g3orbPrec)} まで |`,
    `| 傾きの変化 | 0 のまま(刻みの残り) | 同左 | 違う(診断の ${rng(N.g3aTh, s3)} 倍 —— k_g 0・k_d 1) | 同左 |`,
    `| 熱・自転の増し分 | 診断と同じ | 診断と同じ(1 から ${e1(N.orbQ)} の内) | 違う(${rng(N.g3aQ, s3)} 倍 —— k_g 0・k_d 1) | 同左 |`,
    `| 角運動量の帳簿 | 宣言で閉じる(背景が受け取る) | 閉じる(残り ${e1(N.lMax)} 以下) | 宣言で閉じる | 閉じる |`,
    `| 軌道の法線 | 動かない | ${s3(N.nMovedG2)}° まで | 動かない | ${s3(N.nMovedG3)}° まで |`,
    `| 比べる数の何倍か(地球 (W)) | ${e2(Math.abs(N.eRatio))}(積分に依らない) | 同左 | — | — |`].join('\n');
}
