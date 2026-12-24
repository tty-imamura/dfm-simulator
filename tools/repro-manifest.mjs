#!/usr/bin/env node
// 第373便c(検証項目 R594)— 計算の台本と記録(tests/repro/)の目録 tests/repro/MANIFEST.json を作る・照らす。
//
// ■ 何をするか
//   題ごとの part.json(tests/repro/p<論文>/<題>/part.json)を集め、置いてあるファイルの大きさと sha256 を入れて、1 つの目録にする。
//   part.json の形は 2 つ在る(どちらも読む): parts の並び(記録は records に名が並ぶ)と、files の並び(記録も 1 行)。
//
// ■ 使い方(公開の木の根から)
//   node tools/repro-manifest.mjs --write          目録を書く(欄の違反が在れば書かずに終了コード 1)
//   node tools/repro-manifest.mjs --check          目録と照らす(書かない)。違えば、違う所を並べて終了コード 1
//   後ろに --root <木の根> で、ほかの階の木を見る。
//
// ■ --check が見る物: ファイルの名(目録に無い・在るはずが無い・part.json のどの行にも無い)・大きさ・sha256・欄(要る欄・check と prior の字)。
// ■ 言わないこと: 目録が揃う事は、置いた物が書き換わっていない事だけで、数の正しさの裏づけではない。
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const REPRO_MANIFEST_VERSION = 'w373c-repro-manifest-1';
export const REPRO_DIR = 'tests/repro';
export const CHECKS = ['OK', 'OK-R'];
export const PRIORS = ['走らせる前に宣言した幅が在る', '合わせた数', 'もう見ていた数'];
export const NOTE = '仮定の計算の記録で、観測との一致の主張ではない。python と C は、CI では走らせていない。';
const FIELDS = ['run', 'sec', 'runtime', 'paperTag', 'prior', 'check', 'rerun'];
const TOP = new Set(['README.md', 'MANIFEST.json']);   // 目録に載せない 2 つ(目録そのものと、階の説明)
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

const walk = (dir, rel = '') => fs.readdirSync(path.join(dir, rel), { withFileTypes: true })
  .sort((a, b) => (a.name < b.name ? -1 : 1))
  .flatMap((e) => (e.isDirectory() ? walk(dir, rel + e.name + '/') : [rel + e.name]));

/** 木から目録を作る。返り: { manifest, bad } —— bad は欄と名の違反 */
export function buildManifest(root) {
  const base = path.join(root, REPRO_DIR), bad = [], topics = [];
  const all = walk(base).filter((f) => !TOP.has(f)), seen = new Set();
  const partFiles = all.filter((f) => /^p\d+\/[^/]+\/part\.json$/.test(f));
  for (const pf of partFiles) {
    const topic = path.posix.dirname(pf);
    seen.add(pf);
    let part;
    try { part = JSON.parse(fs.readFileSync(path.join(base, pf), 'utf8')); } catch (e) { bad.push(`${pf}: 読めない(${String(e.message).slice(0, 80)})`); continue; }
    const rows = Array.isArray(part.parts) ? part.parts : Array.isArray(part.files) ? part.files : null;
    if (!rows || !rows.length) { bad.push(`${pf}: parts も files も無い`); continue; }
    if (!part.title) bad.push(`${pf}: title が無い`);
    if (![topic, topic.split('/')[1]].includes(part.topic)) bad.push(`${pf}: topic〈${part.topic}〉が階の名と違う`);
    const out = [], add = (name, extra) => {
      const f = topic + '/' + name, p = path.join(base, f);
      if (seen.has(f)) { bad.push(`${f}: part.json に 2 度在る`); return; }
      seen.add(f);
      if (!fs.existsSync(p)) { bad.push(`${f}: part.json に在るが、ファイルが無い`); return; }
      const buf = fs.readFileSync(p);
      out.push({ path: f, bytes: buf.length, sha256: sha(buf), ...extra });
    };
    for (const r of rows) {
      const nm = `${topic}/${r.file}`;
      // 道具だけの行(数を出さない)は prior を空にして在る —— paperTag と rerun も空で良い
      const tool = r.prior === '';
      for (const k of FIELDS) if (r[k] === undefined || r[k] === null || (r[k] === '' && !(tool && (k === 'prior' || k === 'paperTag' || k === 'rerun')))) bad.push(`${nm}: 欄 ${k} が無い`);
      if (!CHECKS.includes(r.check)) bad.push(`${nm}: check〈${r.check}〉は ${CHECKS.join(' か ')} でない`);
      if (!tool && !PRIORS.includes(r.prior)) bad.push(`${nm}: prior〈${r.prior}〉が 3 つの字に無い`);
      const row = {}; for (const k of FIELDS) row[k] = r[k] ?? '';
      add(r.file, row);
      for (const rec of r.records || []) add(rec, { of: r.file });
    }
    const pb = fs.readFileSync(path.join(base, pf));
    topics.push({ topic, title: part.title || '', part: { path: pf, bytes: pb.length, sha256: sha(pb) }, files: out });
  }
  for (const f of all) if (!seen.has(f)) bad.push(`${f}: どの part.json の行にも無い`);
  const rows = topics.flatMap((t) => t.files), tally = (k, v) => rows.filter((r) => r[k] === v).length;
  const manifest = {
    schema: REPRO_MANIFEST_VERSION, note: NOTE, topics,
    tally: {
      topics: topics.length, files: rows.length + topics.length,
      bytes: rows.reduce((s, r) => s + r.bytes, 0) + topics.reduce((s, t) => s + t.part.bytes, 0),
      check: Object.fromEntries(CHECKS.map((c) => [c, tally('check', c)])),
      prior: Object.fromEntries(PRIORS.map((c) => [c, tally('prior', c)])),
    },
  };
  return { manifest, bad };
}

/** 目録 2 つ(書いてある物・木から作り直した物)の違いを並べる */
export function diffManifest(have, want) {
  const bad = [], flat = (m) => new Map((m?.topics || []).flatMap((t) => [t.part, ...(t.files || [])]).filter(Boolean).map((r) => [r.path, r]));
  if (have?.schema !== want.schema) bad.push(`schema〈${have?.schema}〉≠〈${want.schema}〉`);
  const a = flat(have), b = flat(want);
  for (const [p, w] of b) {
    const h = a.get(p);
    if (!h) { bad.push(`${p}: 目録に無い`); continue; }
    for (const k of new Set([...Object.keys(w), ...Object.keys(h)])) if (JSON.stringify(h[k]) !== JSON.stringify(w[k])) bad.push(`${p}: ${k} が違う`);
  }
  for (const p of a.keys()) if (!b.has(p)) bad.push(`${p}: 目録に在るが、木に無い`);
  if (!bad.length && JSON.stringify(have) !== JSON.stringify(want)) bad.push('並び・題・数の合計の、どれかが違う');
  return bad;
}

export const manifestText = (m) => JSON.stringify(m, null, 1) + '\n';

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const av = process.argv.slice(2), at = av.indexOf('--root');
  const root = at >= 0 ? path.resolve(av[at + 1]) : path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const mode = av.includes('--write') ? 'write' : av.includes('--check') ? 'check' : null;
  if (!mode) { console.error('使い方: node tools/repro-manifest.mjs --write | --check [--root <木の根>]'); process.exit(2); }
  const file = path.join(root, REPRO_DIR, 'MANIFEST.json'), { manifest, bad } = buildManifest(root), t = manifest.tally;
  if (mode === 'check') {
    let have = null;
    try { have = JSON.parse(fs.readFileSync(file, 'utf8')); } catch (e) { bad.push('MANIFEST.json が読めない: ' + String(e.message).slice(0, 80)); }
    if (have) bad.push(...diffManifest(have, manifest));
  } else if (!bad.length) fs.writeFileSync(file, manifestText(manifest));
  for (const b of bad) console.error('違反: ' + b);
  console.log(`${mode === 'write' ? (bad.length ? '書いていない' : '書いた') : '照らした'}: 題 ${t.topics}・ファイル ${t.files}・${t.bytes} バイト・違反 ${bad.length} 件`);
  process.exit(bad.length ? 1 : 0);
}
