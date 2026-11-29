// 第359便b(統括の検証項目 R530): **論文 5 の気体の圧力 —— 仮説の側の形(近づけない距離を、スピンの速さ ÷ 近づく速さで決める候補)と、否定の結果の列の器**
//   候補の形(近づく速さは対の全エネルギーで測る・スピンのエネルギーは温度に比例・置く数 2 つ)の、押しの外れ ÷ 密度と粘性を、2 つの粒の式で数え直す
//   (探索の lib tests/lib-w358aq-enc.mjs・tests/lib-w358ar-pairE.mjs・tests/lib-w358as-spinT.mjs の口を、tests/lib-w359b-gasrule.mjs から呼ぶ —— 探索の lib は 1 字も変えない)。
//   零試験 10(時を逆にする試験と、否定の結果の列 —— 重心の速さで測る形は戻らない —— を含む)/表 fit(置く数 2 つを、その場で解く)/表 B(押しの外れ ÷ 密度 —— 2 つの気体 ×
//   基準の温度の 0.3〜3 倍と 100・300・500 K・主の列との差・束ねられた対の分)/表 ab(T_B の 0.5〜3 倍で当てた a・b と比)/表 s(指数の表 —— 候補の表)/門
//   (段 gasrule-359b —— 正本 tests/out/gasrule-359b.json・lib tests/lib-w359b-gasrule.mjs)。
//   **診断だけ** —— アプリ・エンジン・内蔵の本・受理器・既存の lib の本文は変えない。physics の鍵を足さない。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w359b-gasrule.mjs —— 領域の宣言なし)。入力のファイルなし。1 プロセス。
//   正本は第338便c の settleRun で書く(零試験と表 fit は、Math の関数をずらさない走行で 1 回 —— finish)。仮の値の lib は閉包に入らない。乱数は探索の lib の、定めた種の線形合同のまま。
//   箱の長い走行でしか出ない数は、この器では数えない(探索の走行の記録 tests/data-w359b-gasrulerec.json —— 器は読まない。文書の lib が表にするだけ)。
//
// ■ 言わないこと: 候補の形は、原仮定者の文を式にした候補(仮説の式から導いた形ではない)。どの形も候補 —— 差の数で書く。指数の表は、見る所に合わせて指数を選ばない。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w359b-gasrule.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w359b-gasrule-1';
export const OUT_MAIN = 'tests/out/gasrule-359b.json';
export const TARGET = 'tests/lib-w359b-gasrule.mjs';
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  '候補の形は、原仮定者の文を式にした候補 —— 仮説の式から導いた形ではない',
  'スピンのエネルギーが温度に比例の形では、近づけない距離が u ÷ g だけで決まり、温度の物差しを替えても同じ形 —— 物理化学の「大きさを定めた球」と同じ表に成る所が在る(仮説に固有の温度への依り方は、この形では出ない)',
  '合わせに使った 2 つの数で、基準の温度の 1 点が合うのは当たり前 —— 使っていない数の行を分けて書く',
  '指数の表は候補の表 —— 見る所(与えられた値・未照合)に合わせて指数を選ばない。主の形は 1/2 のまま。指数の物理の訳は書かない',
  '与えられた a・b・300 K の値・粘性の値は文献の値・未照合(外の資料は見ていない)',
  '箱の数は探索の走行の記録(作り直しの段を持たない)—— この器が数え直した数ではない',
  'アプリの積分・受理の門・内蔵の本へは入れない']);
export const PLAN = Object.freeze({
  pure: '零試験 10(指数 1/2 の口 = 探索の lib の口〔bit〕・基準の温度ではどの指数も同じ σ・指数 1/2 では σ が u ÷ g だけで決まる・時を逆にする試験〔対の全エネルギーで測る形は戻る〕・否定の結果の列〔重心の速さで測る形は、水素を含む対で戻らない〕・硬い球の粘性の線・近づけない距離が定数なら配置の積分・粘性の求積・ヘリウムの箱で 2 つの形が bit で同じ・置く数の口)',
  fit: '表 fit: 置く数 2 つ(κ・ρ)を、各気体の基準の温度の 1 点で、その場で解く(探索と同じ標本の数・同じ種)・残りの外れ・別の種の標本での確かめ',
  B: '表 B: 押しの外れ ÷ 密度(2 つの粒の式 —— 候補は主の列 + 同じ標本の差)× 2 つの気体 × 基準の温度の 0.3・0.4・0.5・0.75・1・1.5・2・3 倍と 100・300・500 K —— 主の列と差・束ねられた対の分',
  ab: '表 ab: 基準の温度の 0.5〜3 倍の 6 点で 1/T の直線に当てた a・b と、2 つの気体の比(候補と主の列 —— 2 つの粒の式の段)',
  s: '表 s: 指数の表(粘性の温度への依り方〔100〜500 K の 4 点〕・粘性 300 K・押しの外れ ÷ 密度 300 K)—— ヘリウムは 7 つ・水素は 3 つ(1/2・0.35・1/4)・主の列・与えられた値',
});

/** 本体(同期 —— settleRun が Math の関数をずらして走らせ直す) */
export function runAll() { return L.tablesAll(); }
/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w359b-gasrule.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W359B_OUT ? (path.isAbsolute(process.env.W359B_OUT) ? process.env.W359B_OUT : path.join(ROOT, process.env.W359B_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第359便b gasrule(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const St = settleRun(() => { const R = runAll(); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const tF = Date.now();
  L.finish(St.value);
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w359b-gasrule.mjs', target: TARGET,
    ruling: '原仮定者の文(2026-11-27)・原仮定者の回答(2026-11-27)・統括の検証項目 R530', decl: L.DECL, given: L.GIVEN, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...St.value, timing: Object.assign({}, tm, { finish: { wallSec: (Date.now() - tF) / 1000 } }) };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第359便b', target: TARGET, code: codeClosure(), inputs: [] }), {
    harnessVersion: HARNESS_VERSION, stage: 'gasrule', engine: 'Node(html を読まない —— 純関数の lib の 2 つの粒の式)・1 プロセス', notClaim: NOT_CLAIM, recheck: St.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gates), '0 と書いた葉 ' + St.meta.zeroed + '・不安定 ' + St.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (St.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
