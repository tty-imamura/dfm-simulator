// 第362便b(統括の検証項目 R549 —— 原仮定者の文(2026-11-30)): 現行の記号の表(計算式の一覧 docs/EQUATIONS.md の §1 の表 1 と EQ-03)から、
//   これまで κ_D と書いた量の行を外し、X_k の行に「論文 1 の実効レンズ係数 2G/c² は、X_k の 2 倍(2X_k)」と書いた —— その文書の検査の純関数(docs.symbolTable362b が読む)。
//   ファイルは読まない(写しを引数に受ける —— 変異の自己試験も同じ関数)。tests/ は走査しない。
//   見る所:
//     ① 計算式の一覧 §1: 表 1 に κ_D の行が 0・X_k の行に「実効レンズ係数」と「2X_k」・r_s の行は r_s = 2X_k m・対応の 1 行(2026-11-30)
//     ② EQ-03(題から次の項まで): κ_D が無い・題と §3 の一覧に「実効レンズ係数 2X_k」・数式版に r_s = 2X_k m・プログラム版 2 が stDerivedOf の正の戻りの行
//     ③ 置き直す前と同じ字の行: §1 の κ_epi の行(DFM の外の慣用の量 —— 字を変えない)・PHYSICS〔第333便e〕の表 1(当時の表 —— κ_D の行を持つまま。17 行の sha-256)
//     ④ PHYSICS〔第362便b〕: 原仮定者の文 2 本(字の中のカッパはコードの書式で包む)・対応の 1 行・3 つの組の表・必須の語・コードの書式の外の裸のカッパ 0
//     ⑤ AI_SPEC §441(§440 の後・必須の語)・post-merge の塊(第362便a の塊の後)
import crypto from 'node:crypto';

export const SYMDOC_362B_VERSION = 'w362b-symdoc-1';
// 置き直す前(基点の木)の字 —— 変えないことを見る
export const KEPI_ROW_362B = '| κ_epi | 周転円の振動数(銀河の円盤 —— κ_D と別の量) | tests の `kappaEpi` | — |';
export const P333E_KD_ROW_362B = '| κ_D | 決定力定数 2G₀/c₀² = 2X_k | `stDerivedOf` の `kappaD` | — |';
export const P333E_T1_SHA_362B = '47e82864106dc94b76c810316d5104159aa658068a0a050ec5a12505cd90b0e3';   // 〔第333便e〕の表 1(見出しの行から m の行まで 17 行)
export const P333E_T1_ROWS_362B = 17;
export const EQ03_RET_362B = 'return {version:ST_DERIVED_VERSION, ok:true, Xk:fin(x)? x : null, Yk:invSqKappa0(G,c), XkDerived:pc.tgt, clamped:pc.clamped, state, reason:j.reason};';
export const MAP_PREFIX_362B = '**対応の 1 行(2026-11-30)**';
export const Q1_362B = '原仮定者の文(2026-11-30)`「決定力定数κ_Dの名称は、実効レンズ係数2*G/c^2=2*X_kに戻す。理由は、使用頻度が低い為。これにより、DFMでは「κ」を使用しなくなる」`';
export const Q3_362B = '原仮定者の文(2026-11-30)`「DFM以外の「κ」は許容する」`';

const until = (t, i, heads) => {   // i から、次の見出しの直前まで
  if (i < 0) return '';
  let j = t.length;
  for (const h of heads) { const k = typeof h === 'string' ? t.indexOf(h, i + 1) : (() => { const re = new RegExp(h.source, 'g'); re.lastIndex = i + 1; const m = re.exec(t); return m ? m.index : -1; })(); if (k >= 0 && k < j) j = k; }
  return t.slice(i, j);
};
const sha = (t) => crypto.createHash('sha256').update(t).digest('hex');
const bareKappa = (t) => /(^|[^_A-Za-z`])κ(?!_D)/.test(t.replace(/`[^`\n]*`/g, ''));

export function eqSec1(eq) { return until(eq, eq.indexOf('\n## 1. 記号と単位'), ['\n## ']); }
export function eqItem(eq, id) { return until(eq, eq.indexOf('\n### ' + id + ' '), ['\n### ', '\n## ']); }
export function p333eTable1(ph) {
  const i = ph.indexOf('\n〔第333便e — ');
  if (i < 0) return '';
  const s = until(ph, i, [/\n〔第\d+便[a-z0-9]* — /, '\n## ']);
  const j = s.indexOf('\n| 説明の記号 | 意味 | コードの名前 | 旧い記号 |\n');
  if (j < 0) return '';
  const k = s.indexOf('\n\n', j + 1);
  return s.slice(j + 1, k > j ? k : undefined);
}
export function sec362b(ph) {
  const i = ph.indexOf('\n〔第362便b — ');
  return i < 0 ? '' : until(ph, i, [/\n〔第\d+便[a-z0-9]* — /, /\n〔第\d+便 — /, '\n## ']).replace(/^\n/, '');
}

// 写し { eq, ph, ai, pm } を受けて、違反の一覧と数を返す
export function judgeSymDoc362b({ eq, ph, ai, pm }) {
  const why = [], fx = {};
  // ① §1
  const s1 = eqSec1(eq);
  if (!s1) why.push('① 計算式の一覧に §1 が無い');
  const rows = s1.split('\n').filter((l) => /^\| /.test(l) && !/^\|---/.test(l)).slice(1).map((l) => l.split('|').slice(1, -1).map((z) => z.trim()));
  const row = (k) => rows.find((r) => r[0] === k);
  fx.kdRows = rows.filter((r) => r[0] === 'κ_D').length;
  if (fx.kdRows) why.push('① §1 の表 1 に κ_D の行が ' + fx.kdRows);
  const xk = row('X_k');
  if (!(xk && xk[1].indexOf('論文 1 の実効レンズ係数 2G/c² は、X_k の 2 倍') >= 0 && xk[1].indexOf('2X_k') >= 0)) why.push('① §1 の X_k の行に「論文 1 の実効レンズ係数 2G/c² は、X_k の 2 倍」と「2X_k」が無い');
  const rs = row('r_s');
  if (!(rs && rs[1].indexOf('r_s = 2X_k m') >= 0 && rs[1].indexOf('κ_D') < 0)) why.push('① §1 の r_s の行が r_s = 2X_k m でない');
  const map = s1.split('\n').filter((l) => l.startsWith(MAP_PREFIX_362B));
  if (!(map.length === 1 && ['論文 1 の、いまの版', 'PHYSICS の 2026-10-25 から 2026-11-30 までの節', 'κ_D', '2X_k'].every((w) => map[0].indexOf(w) >= 0))) why.push('① §1 に対応の 1 行(論文 1・PHYSICS の 2026-10-25 から 2026-11-30 までの節・κ_D・2X_k)がちょうど 1 つ無い');
  // ② EQ-03
  const e3 = eqItem(eq, 'EQ-03');
  fx.eq03 = e3.length;
  if (!e3) why.push('② EQ-03 が無い');
  if (e3.indexOf('κ_D') >= 0) why.push('② EQ-03 に κ_D(対応の 1 行の外)');
  if (!/^\n### EQ-03 時空の係数 X_k・実効レンズ係数 2X_k・r_s/.test(e3)) why.push('② EQ-03 の題に「実効レンズ係数 2X_k」が無い');
  if (eq.indexOf('\n| EQ-03 | 時空の係数 X_k・実効レンズ係数 2X_k・r_s(物理対応ロック) |') < 0) why.push('② §3 の一覧の EQ-03 の行');
  const fm = e3.split('\n').find((l) => l.startsWith('- **数式版**')) || '';
  if (!(fm.indexOf('実効レンズ係数 2X_k = 2G₀/c₀²') >= 0 && fm.indexOf('r_s = 2X_k m') >= 0)) why.push('② EQ-03 の数式版に「実効レンズ係数 2X_k = 2G₀/c₀²」と「r_s = 2X_k m」が無い');
  const p2 = until(e3, e3.indexOf('- **プログラム版 2**(`beta/index.html` · `stDerivedOf`)'), ['- **プログラム版 3**', '- **PHYSICS の節**']);
  if (p2.indexOf('```js\n' + EQ03_RET_362B + '\n```') < 0) why.push('② EQ-03 のプログラム版 2 が stDerivedOf の正の戻りの行でない');
  if (/kappaD/.test(e3)) why.push('② EQ-03 に kappaD');
  // ③ 置き直す前と同じ字
  const nK = s1.split('\n').filter((l) => l === KEPI_ROW_362B).length;
  if (nK !== 1) why.push('③ §1 の κ_epi の行が置き直す前と同じ字でない(' + nK + ')');
  const t1 = p333eTable1(ph);
  fx.t1Rows = t1 ? t1.split('\n').length : 0;
  if (!(t1 && fx.t1Rows === P333E_T1_ROWS_362B && sha(t1) === P333E_T1_SHA_362B && t1.split('\n').includes(P333E_KD_ROW_362B))) why.push('③ PHYSICS〔第333便e〕の表 1 が置き直す前と同じ字でない(当時の表 —— κ_D の行を持つまま)');
  // ④ PHYSICS〔第362便b〕
  const s = sec362b(ph);
  fx.secLines = s ? s.split('\n').length : 0;
  const i0 = ph.indexOf('\n〔第362便b — '), ia = ph.indexOf('\n〔第362便a — '), iu = ph.indexOf('\n〔第328便 — 統括'), i7 = ph.indexOf('\n## 7. 論文');
  if (!(i0 >= 0 && ia >= 0 && ia < i0 && iu > i0 && (i7 < 0 || i0 < i7) && ph.slice(0, i0 + 1).endsWith('\n\n') && !ph.slice(0, i0 + 1).endsWith('\n\n\n'))) why.push('④ PHYSICS〔第362便b〕の位置(〔第362便a〕の後・第328便の統括の節と「## 7.」の前・前の空行 1 つ)');
  if (s.indexOf(Q1_362B) < 0) why.push('④ PHYSICS〔第362便b〕に原仮定者の文(κ_D の名 —— 字を変えずにコードの書式で)が無い');
  if (s.indexOf(Q3_362B) < 0) why.push('④ PHYSICS〔第362便b〕に原仮定者の文(DFM 以外 —— 字を変えずにコードの書式で)が無い');
  if (s.indexOf('κ_D(2026-10-25 から 2026-11-30 までの名)= 論文 1 の実効レンズ係数 2G/c² = 2X_k') < 0) why.push('④ PHYSICS〔第362便b〕に対応の 1 行が無い');
  const g = { a: 0, i: 0, u: 0 };
  for (const l of s.split('\n')) { if (l.startsWith('| (ア)')) g.a++; else if (l.startsWith('| (イ)')) g.i++; else if (l.startsWith('| (ウ)')) g.u++; }
  fx.groups = g;
  if (!(g.a >= 1 && g.i >= 1 && g.u >= 1)) why.push('④ PHYSICS〔第362便b〕の 3 つの組の表((ア)(イ)(ウ))が揃わない');
  for (const w of ['R549', '| 組 | 種類 | 画面に出る行(在位の本・表) |', 'DFM の中の量(次の便で、画面の字を替える)', 'DFM の外の慣用の量(残す)', '迷う行', '周転円の振動数', '案 K の結合の係数', '形状トイの中心の係数',
    'r_s = 2X_k m', '`physLockDesc`', '`stDerivedOf`', '論文の原稿(`paper/` の全部', 'v2 にする便', '〔第333便e〕の表 1 は、当時の表として κ_D の行を持つまま', '過去の節', '`docs.symbolTable362b`', '`docs.symbols333e`', '`docs.equations331d`', '`lint.noLensRow362a`'])
    if (s.indexOf(w) < 0) why.push('④ PHYSICS〔第362便b〕に「' + w + '」が無い');
  // ⑤ AI_SPEC §441・post-merge
  const a0 = ai.indexOf('\n## 441. 第362便b'), a9 = ai.indexOf('\n## 440. 第362便a');
  const a = a0 >= 0 ? until(ai, a0, ['\n## ']).replace(/^\n/, '') : '';
  fx.ai = a.length;
  if (!(a0 >= 0 && a9 >= 0 && a9 < a0)) why.push('⑤ AI_SPEC §441 が無いか §440 の後でない');
  for (const w of [Q1_362B, Q3_362B, 'R549', '2X_k', 'SYSTEM_PROMPT は変えない', '`docs.symbolTable362b`']) if (a.indexOf(w) < 0) why.push('⑤ AI_SPEC §441 に「' + w.slice(0, 24) + '」が無い');
  if (!(pm.indexOf('# ==== 第362便b の塊(ここから)====') > pm.indexOf('# ==== 第362便a の塊(ここまで)====') && pm.indexOf('# ==== 第362便a の塊(ここまで)====') >= 0 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS docs\.symbolTable362b /.test(pm))) why.push('⑤ post-merge に第362便b の塊(第362便a の塊の後)');
  // ⑥ 書かない語・報の番号・カッパ
  const rv = (t) => t.split('').reverse().join('');
  const W = ['たし認確', 'たし示', 'たっ合', 'たっま決', 'たけ導', 'たきで明説', 'たし現再', 'ためか確', 'たし明説'].map(rv);
  for (const [nm, t] of [['PHYSICS〔第362便b〕', s], ['AI_SPEC §441', a]]) {
    for (const w of W) if (t.indexOf(w) >= 0) why.push('⑥ ' + nm + ' に言い切りの文(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+|dfm-simulator-private|roadmap_handoff|DECISIONS_OPEN|ブリーフ|台帳|下見|添付/.test(t)) why.push('⑥ ' + nm + ' に報の番号・回答の番号か private の字');
    if (bareKappa(t)) why.push('⑥ ' + nm + ' にコードの書式でない裸のカッパ');
  }
  return { why, fx };
}
