// 第359便c(統括の検証項目 R531): **論文 3 の検証の表の器** —— すでに在る正本 4 つから、論文の表に載せる行と列を決め、表の字(Markdown)を作り、正本の葉と同じ数であることを門にする。
//   表 5 枚: 換算の多体(V3-2)・引きずりの 3 体と長い走り(V3-3)・「今の自転に合成する」の向きと届く時間(V3-6)・同 熱の窓(V3-6)・質量比ごとの 2 体の入口(V3-1 の写し)。
//   (正本 tests/out/p3tables-359c.json・lib tests/lib-w359c-p3tables.mjs)。
//   **新しい物理は数えない** —— 入力の正本は読むだけ(tests/out/convbody-347b.json・draglong-347d.json・spintorque-347e.json・binbooks-w322b.json)。
//
// Node だけ・**html を読まない**(来歴の対象は純関数 tests/lib-w359c-p3tables.mjs)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。
//
// ■ 門: 表の数が正本の葉と同じ(丸めの桁の内)・行と列の数(1 枚 12 行・7 列の内)・「現行の近似」の列(換算の多体の表)・正本の版の印。
//   変異: 正本の葉を 1 つずらす(数・字の葉・正本に無い葉・版の名)と門が落ちる。
// ■ 言わないこと: どの列が正しいかを選ばない(主の候補・比べる列・「現行の近似」の列を並べるだけ)。数は宣言した系の比 —— 観測の値へ合わせたものではない。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { provenanceMeta } from './lib-w272e-provenance.mjs';
import { settleRun } from './lib-w338c-recheck.mjs';
import * as L from './lib-w359c-p3tables.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const HARNESS_VERSION = 'w359c-p3tables-1';
export const OUT_MAIN = 'tests/out/p3tables-359c.json';
export const TARGET = 'tests/lib-w359c-p3tables.mjs';
export const INPUTS = Object.freeze(Object.values(L.SOURCES).map((s) => s.path));
export const AMEND = Object.freeze([]);
const IS_MAIN = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
export const NOT_CLAIM = Object.freeze([
  'どの列が正しいかを選ばない —— (α) は主の候補・(β) は比べる列・(0) は「現行の近似」の列、D0 は主・D1〜D3 は比べる列、(C2) は主の候補(並べるだけ)',
  '新しい物理は数えない —— 正本の葉を写して、宣言の桁で丸めるだけ',
  '数は宣言した系の比・誇張した系の値 —— 観測の値へ合わせたものではない・観測と同じ/違うとは書かない',
  '観測の数は載せない(正本の固定の比べる列は表の外)—— 入力の惑星の要素と質量は文献の値・未照合',
  'アプリ・既存の lib・既存の正本は変えない']);
export const PLAN = Object.freeze({
  tables: '表 5 枚(換算の多体 V3-2・引きずりの 3 体と長い走り V3-3・合成の向きと届く時間 V3-6・熱の窓 V3-6・質量比ごとの 2 体の入口 V3-1)',
  gates: '葉の照合(同じ桁で作り直した字と同じ・字を読み直した数が最後の桁の半分の内)・形(12 行 × 7 列の内)・「現行の近似」の列・版の印',
  mutate: '表ごとに 1 葉(数)+ 字の葉 1 つ + 正本に無い葉 1 つ + 版の名 1 つをずらし、門が落ちることを見る',
  pure: '零試験 8(葉の道・拒否 5・桁・数でない葉の拒否 4・丸めの幅・変異・Markdown・字の写し)',
});

/** 変異の一覧(どれも門が落ちること) */
export const MUTATIONS = Object.freeze([
  { key: 'conv', path: 't1.realCoef[kind=0,frame=abs].dVarpi.c1', what: '換算の多体の (0) の月の近地点の係数' },
  { key: 'conv', path: 't1.realCoef[kind=alpha,frame=abs].dOm.spread', what: '換算の多体の (α) の月の交点の幅' },
  { key: 'drag', path: 't1.sem.rows[drag=D1].xp', what: '引きずりの D1 の重心の漂い' },
  { key: 'drag', path: 't1.mj.rows[drag=D0].dLmax', what: '床で書いた葉(角運動量の残り —— 床を越えるまでずらす)', factor: 1e5 },
  { key: 'spin', path: 't2[id=Earth,src=Sun].reachS1', what: '地球の (S1) の届く時間' },
  { key: 'spin', path: 't1[id=Venus,src=Sun,mag=m1].lat.judge', what: '金星の緯度の向き(字の葉)' },
  { key: 'spin', path: 'win[mag=m2,scale=S2,arg=ax].open', what: '熱の窓の重なり(真偽の葉)' },
  { key: 'bin', path: 'T.rows[id=siriusABInertial3d].byQty.rate.ratioOverF', what: 'シリウスの比 / (1 + (4/3)η)' },
]);

function mutationRuns(src, B) {
  const out = MUTATIONS.map((m) => {
    const S2 = L.mutateLeaf(src, m.key, m.path, m.factor);
    const C = L.checkTables(B, S2);
    return { key: m.key, path: m.path, what: m.what, leaves: C.gates.leaves, ok: C.ok, caught: C.ok === false };
  });
  // 正本に無い葉が現れる(D2 の 1e5 周)
  const d2 = JSON.parse(JSON.stringify(src.drag));
  d2.t2long.longest.push(Object.assign({}, d2.t2long.longest[0], { drag: 'D2', steps: 160 }));
  const Ca = L.checkTables(B, Object.assign({}, src, { drag: d2 }));
  out.push({ key: 'drag', path: 't2long.longest[drag=D2,steps=160]', what: '「測っていない」の行が正本に現れる', leaves: Ca.gates.leaves, ok: Ca.ok, caught: Ca.ok === false });
  // 版の名
  const cv = Object.assign({}, src.conv, { version: 'w347b-convbody-x' });
  const Cv = L.checkTables(B, Object.assign({}, src, { conv: cv }));
  out.push({ key: 'conv', path: 'version', what: '正本の版の名の型', leaves: Cv.gates.leaves, ok: Cv.ok, caught: Cv.ok === false });
  return out;
}

export function runAll(read) {
  const t0 = Date.now(), tm = {}, mark = (k) => { tm[k] = { wallSec: (Date.now() - t0) / 1000 }; };
  const PS = L.pureScenes(), pure = { scenes: PS, gates: L.pureGates(PS) }; mark('pure');
  const src = Object.fromEntries(Object.entries(L.SOURCES).map(([k, d]) => [k, read(d.path)]));
  const B = L.buildTables(src); mark('build');
  const C = L.checkTables(B, src); mark('check');
  const mut = mutationRuns(src, B); mark('mutate');
  const tables = B.tables.map((T) => ({ key: T.key, item: T.item, title: T.title, head: T.head, nRows: T.nRows, nCols: T.nCols, currentCol: T.currentCol,
    rows: T.rows.map((r) => r.map((c) => c.text)), leaves: L.leafListOf(T), notes: T.notes, markdown: L.markdownOf(T), block: L.blockOf(T) }));
  const J = { pure, stamps: B.stamps, tables, check: { per: C.per, stamps: C.stamps, gates: C.gates }, mutations: mut, timing: tm };
  J.gatesOk = gatesOf(J); J.ok = Object.values(J.gatesOk).every(Boolean);
  return J;
}
export function gatesOf(J) {
  return {
    pure: Object.values(J.pure.gates).every(Boolean) && Object.keys(J.pure.gates).length === 8,
    leaves: J.check.gates.leaves === true,
    shape: J.check.gates.shape === true && J.tables.length === 5 && J.tables.every((t) => t.nRows <= L.DECL.maxRows && t.nCols <= L.DECL.maxCols),
    current: J.check.gates.convCurrent === true && J.check.gates.current === true,
    stamps: J.check.gates.stamps === true,
    mutate: J.mutations.length === MUTATIONS.length + 2 && J.mutations.every((m) => m.caught === true),
  };
}

/** import の閉包(来歴の code の一覧 —— 器から相対の import を辿る。静的な import と、口の中の動的な import の両方) */
export function codeClosure() {
  const seen = new Set(), stack = ['tests/exp-w359c-p3tables.mjs'];
  while (stack.length) { const f = stack.pop(); if (seen.has(f)) continue; seen.add(f); const t = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const m of t.matchAll(/(?:from |import\()'\.\/([^']+)'/g)) stack.push('tests/' + m[1]); }
  return [...seen].sort();
}
export function readRepo(rel) { return JSON.parse(fs.readFileSync(path.join(ROOT, rel), 'utf8')); }

/* ───────── 走らせる ───────── */
export async function main() {
  const OUT = process.env.W359C_OUT ? (path.isAbsolute(process.env.W359C_OUT) ? process.env.W359C_OUT : path.join(ROOT, process.env.W359C_OUT)) : path.join(ROOT, OUT_MAIN);
  const t0 = Date.now();
  console.log('第359便c p3tables(版 ' + HARNESS_VERSION + ')');
  let tm = null;
  const S = settleRun(() => { const R = runAll(readRepo); if (tm === null) tm = R.timing; delete R.timing; return R; });
  const out = { version: HARNESS_VERSION, libVersion: L.LIB_VERSION, generator: 'tests/exp-w359c-p3tables.mjs', target: TARGET,
    ruling: '構成案 論文3 の ⑧ の V3-2・V3-3・V3-6(と V3-1 の入口の表の写し)—— 正本を論文の表の形に写す器',
    decl: L.DECL, plan: PLAN, amend: AMEND, notClaim: NOT_CLAIM, ...S.value, timing: tm };
  out.elapsedS = (Date.now() - t0) / 1000;
  out.meta = Object.assign(provenanceMeta({ root: ROOT, wave: '第359便c', target: TARGET, code: codeClosure(), inputs: [...INPUTS] }), {
    harnessVersion: HARNESS_VERSION, stage: 'p3tables', engine: 'Node(html を読まない —— 純関数の lib・既存の正本 4 つを読むだけ)・1 プロセス', notClaim: NOT_CLAIM, recheck: S.meta });
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('→', path.relative(ROOT, OUT), 'ok=' + out.ok, JSON.stringify(out.gatesOk), '0 と書いた葉 ' + S.meta.zeroed + '・不安定 ' + S.meta.unstable, out.elapsedS + ' s');
  if (!out.ok) process.exitCode = 1;
  if (S.meta.unstable > 0) { console.error('尺度の走り直しで構造が変わる葉が在る —— 終了コード 1'); process.exitCode = 1; }
}
if (IS_MAIN) await main();
