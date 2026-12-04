#!/usr/bin/env node
// 第367便a(統括の検証項目 R560・AI_SPEC §452): tests/qa.mjs の CHANGELOG の行の検査(「行が在る時だけ中身を見る」型 —— if (<名> >= 0 && !( …)に、
// 「節の見出しが公開版(.0)なら、行が無ければ FAIL」の守りを足す道具(Node だけ・ファイルの外へは出ない)。本体は tests/lib-w367a-clrow.mjs。
//   node tools/qa-clrow-guard.mjs --check   … 読むだけ。守りの無い所と、鎖が読めない所(型の外)の数と場所を出す。どちらかが 0 でなければ終了コード 1。
//   node tools/qa-clrow-guard.mjs --apply   … 守りの無い所に守りを足す(1 行の中だけ・行の数は変わらない・冪等 —— 2 回当てても同じ)。型の外の所は書き換えない(数と場所を出して終了コード 1)。
//   --file <道>   … tests/qa.mjs の代わりに読む(試し用)。 --changelog <道> … --check で、各所の節の見出しと行の有る無しを、その CHANGELOG で数える(既定 CHANGELOG.md)。
//   --json        … 結果を JSON で出す。
// 変数の名(kz・k<便>・ci ほか)に依らずに、「<名> = <並び>.findIndex(」「<並び> = <節>.split('\n')」「<節> = <位置> >= 0 ? secUntilNext329c(<字>, <位置>, …(か <字>.slice(<位置>, …)」
// 「<位置> = <字>.search(/…## v…/m)」の鎖で見付ける。
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { scanClrow367a, applyClrow367a, rowState367a, secUntil367a, CLROW_LIB_VERSION } from '../tests/lib-w367a-clrow.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const opt = (k) => { const i = argv.indexOf(k); return i >= 0 ? argv[i + 1] : null; };
const mode = argv.includes('--apply') ? 'apply' : argv.includes('--check') ? 'check' : null;
if (!mode) { console.error('使い方: node tools/qa-clrow-guard.mjs --check|--apply [--file <道>] [--changelog <道>] [--json]'); process.exit(2); }
const file = path.resolve(ROOT, opt('--file') || 'tests/qa.mjs');
const src = fs.readFileSync(file, 'utf8');
const out = { version: CLROW_LIB_VERSION, mode, file: path.relative(ROOT, file) };
let rc = 0;
if (mode === 'apply') {
  const r = applyClrow367a(src);
  if (r.changed.length) fs.writeFileSync(file, r.text);
  const after = scanClrow367a(r.text);
  Object.assign(out, { sites: after.sites.length, changed: r.changed.length, changedLines: r.changed.map((c) => c.line), guarded: after.guarded.length, unguarded: after.unguarded.length,
    outside: after.outside, nonTarget: after.nonTarget.length, linesBefore: src.split('\n').length, linesAfter: r.text.split('\n').length });
  if (after.unguarded.length || after.outside.length) rc = 1;
} else {
  const S = scanClrow367a(src);
  const clPath = path.resolve(ROOT, opt('--changelog') || 'CHANGELOG.md');
  let rows = null;
  try { const CL = fs.readFileSync(clPath, 'utf8'); rows = rowState367a(CL, secUntil367a, S.sites); } catch (e) { rows = null; }
  Object.assign(out, { sites: S.sites.length, guarded: S.guarded.length, unguarded: S.unguarded.length, unguardedLines: S.unguarded.map((s) => s.line), outside: S.outside, nonTarget: S.nonTarget.length,
    changelog: rows ? { file: path.relative(ROOT, clPath), byHead: rows.reduce((a, r) => (a[r.head] = (a[r.head] || 0) + 1, a), {}), rowMissing: rows.filter((r) => !r.row).map((r) => r.line), guardFails: rows.filter((r) => r.guardFails).map((r) => r.line) } : null });
  if (S.unguarded.length || S.outside.length) rc = 1;
}
if (argv.includes('--json')) console.log(JSON.stringify(out, null, 1));
else {
  console.log(`# qa-clrow-guard ${out.version} --${mode} ${out.file}: 型の所 ${out.sites}・守りあり ${out.guarded}・守りなし ${out.unguarded}・型の外 ${out.outside.length}・対象外(型の字だが CHANGELOG の行でない)${out.nonTarget}`
    + (mode === 'apply' ? `・書き換えた行 ${out.changed}(行の数 ${out.linesBefore} → ${out.linesAfter})` : ''));
  if (mode === 'check' && out.unguarded) console.log('  守りなしの行: ' + out.unguardedLines.join(' '));
  for (const o of out.outside) console.log(`  型の外: 行 ${o.line}(${o.v} —— ${o.why})`);
  if (mode === 'check' && out.changelog) console.log(`  ${out.changelog.file}: 節の内訳 ${JSON.stringify(out.changelog.byHead)}・行なし ${out.changelog.rowMissing.length}(${out.changelog.rowMissing.join(' ')})・守りで落ちる所 ${out.changelog.guardFails.length}(${out.changelog.guardFails.join(' ')})`);
}
process.exit(rc);
