// 第367便d(統括の検証項目 R563・AI_SPEC §455): 道具の直し —— 夜の照合(.github/workflows/nightly.yml の job pages-collate)に、照合の前の
//   「配信の走行の終わりを待つ」段(道具 tools/nightly-wait-pages.sh)を足した所と、post-merge の塊の並びの検査(QA lint.nightlyWait367d・docs.nightlyWait367d)の本体。
// ① 道具の試し(runToolCases): 偽の gh(PATH の頭に置く小さい台本 —— GitHub へは出ない)で、すぐ終わっている・何回か走っている後に終わる・ずっと走っている
//    (最長で打ち切り)・走行が 0 件・gh が失敗・環境の変数が無い、の 6 通りを回す。どれも終了コード 0・最後の 1 行の型が場合ごとに違う(checkToolRows)。
// ② nightly.yml の字の照らし(checkNightly —— 純関数): 待つ段が照合の段の前・照合の 2 段と判定の段の字が基点と同じ(sha256)・job の権限が contents: read と
//    actions: read だけ・上の既定の権限はそのまま・GH_TOKEN は待つ段だけ・秘密の値と外の action を足していない・job の名と並び・schedule・照合の呼び出しの数。
// ③ post-merge の塊の並び(checkPostMergeTail・checkOrderRelations・checkWave352 —— 純関数): `WAVE_IDS=` の行の直前の塊が、いちばん新しい便の塊・
//    qa の中の、塊の前後を見る比べの全部が通る・第352便の塊を読む口が、塊を移す前と同じ鍵の集合を返す。いま残る古い便どうしの逆転は数えるだけ。
// ④ PHYSICS〔第367便d〕・AI_SPEC §455・post-merge の塊・書かない語(checkDocs)。
// この lib はネットへ取りに行かない。①だけが、一時のディレクトリに偽の gh を置いて、道具を bash で走らせる(子のプロセス)。

import { NOT_SAY, NG } from './lib-w359f-docfix.mjs';
import { waveIdsFromScript } from './lib-w324c-postmerge.mjs';
import { createHash } from 'node:crypto';

export const DOC_LIB_VERSION = 'w367d-nightlywait-lib-1';
export const TOOL = 'tools/nightly-wait-pages.sh';
export const NIGHTLY = '.github/workflows/nightly.yml';
const sha = (t) => createHash('sha256').update(String(t)).digest('hex');

// ───── ① 道具の試し ─────
export const PAGES_NAME = 'pages build and deployment';
export const PAGES_PATH = 'dynamic/pages/pages-build-deployment';
const REPO = 'example-owner/example-repo', HEAD = '0123456789abcdef0123456789abcdef01234567';
const run = (id, name, path, status, conclusion) => ({ id, name, path, status, conclusion: conclusion === undefined ? null : conclusion, head_sha: HEAD });
const ci = (st) => run(11, 'CI', '.github/workflows/ci.yml', st);
const pg = (st, c, byPath) => run(22, byPath ? 'pages-build-deployment' : PAGES_NAME, byPath ? PAGES_PATH : 'pages', st, c);
const body = (...runs) => JSON.stringify({ total_count: runs.length, workflow_runs: runs });
/** 場合の表。resp = 問いの順の応答(尽きたら最後を繰り返す)・fail = 偽の gh が終了コード 1・env = 道具に渡す環境の変数。 */
export const CASES = Object.freeze([
  Object.freeze({ id: 'now', ja: 'すぐ completed(名で見分ける)', want: 'done-now', resp: [body(ci('in_progress'), pg('completed', 'success'))], env: { NIGHTLY_WAIT_INTERVAL: '1', NIGHTLY_WAIT_MAX: '5' }, polls: 1 }),
  Object.freeze({ id: 'after', ja: '2 回 in_progress の後に completed(path で見分ける)', want: 'done-after', resp: [body(pg('queued', null, true)), body(pg('in_progress', null, true)), body(pg('completed', 'success', true))], env: { NIGHTLY_WAIT_INTERVAL: '1', NIGHTLY_WAIT_MAX: '5' }, polls: 3 }),
  Object.freeze({ id: 'timeout', ja: 'ずっと in_progress(最長で打ち切り)', want: 'timeout', resp: [body(pg('in_progress'))], env: { NIGHTLY_WAIT_INTERVAL: '1', NIGHTLY_WAIT_MAX: '1' }, polls: 2 }),
  Object.freeze({ id: 'none', ja: '配信の走行が 0 件(ほかの走行だけ)', want: 'no-run', resp: [body(ci('completed'))], env: { NIGHTLY_WAIT_INTERVAL: '1', NIGHTLY_WAIT_MAX: '5' }, polls: 1 }),
  Object.freeze({ id: 'ghfail', ja: 'gh が失敗(終了コード 1)', want: 'gh-error', resp: [body()], fail: true, env: { NIGHTLY_WAIT_INTERVAL: '1', NIGHTLY_WAIT_MAX: '5' }, polls: 1 }),
  Object.freeze({ id: 'noenv', ja: 'GITHUB_SHA が無い', want: 'no-env', resp: [body()], env: { NIGHTLY_WAIT_INTERVAL: '1', NIGHTLY_WAIT_MAX: '5' }, noSha: true, polls: 0 }),
]);
export const FAKE_GH = [
  '#!/usr/bin/env bash',
  '# 偽の gh(手元の試しだけ —— GitHub へは出ない)。問いの回数を数えて、r<回>.json か最後の応答を返す。',
  'd="$FAKE_GH_DIR"; n=$(cat "$d/n" 2>/dev/null || echo 0); n=$((n + 1)); echo "$n" > "$d/n"',
  'printf "%s\\n" "$*" >> "$d/args"',
  '[ -f "$d/fail" ] && { echo "fake gh: HTTP 500" >&2; exit 1; }',
  'f="$d/r$n.json"; [ -f "$f" ] || f="$d/last.json"',
  'cat "$f"',
  ''].join('\n');
export const LINE_RE = /^nightly-wait-pages: wait=([a-z-]+) .+ —— 判定は変えない。いまと同じ 1 回の照合へ進む$/;

/** 道具を、偽の gh で場合ごとに回す。o = { fs, path, os, spawnSync, root, tool? }。返り値 rows[]。 */
export function runToolCases(o) {
  const { fs, path, os, spawnSync, root } = o;
  const toolPath = o.tool || path.join(root, TOOL);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'w367d-'));
  const rows = [];
  try {
    const bin = path.join(tmp, 'bin'); fs.mkdirSync(bin);
    fs.writeFileSync(path.join(bin, 'gh'), FAKE_GH); fs.chmodSync(path.join(bin, 'gh'), 0o755);
    for (const c of CASES) {
      const d = path.join(tmp, c.id); fs.mkdirSync(d);
      c.resp.forEach((r, i) => fs.writeFileSync(path.join(d, 'r' + (i + 1) + '.json'), r));
      fs.writeFileSync(path.join(d, 'last.json'), c.resp[c.resp.length - 1]);
      if (c.fail) fs.writeFileSync(path.join(d, 'fail'), '1');
      const env = Object.assign({}, { PATH: bin + path.delimiter + (process.env.PATH || ''), HOME: tmp, FAKE_GH_DIR: d, GITHUB_REPOSITORY: REPO, GITHUB_SHA: HEAD }, c.env);
      if (c.noSha) delete env.GITHUB_SHA;
      const t0 = Date.now();
      const r = spawnSync('bash', [toolPath], { env, encoding: 'utf8', timeout: 60000 });
      const out = String(r.stdout || '').split('\n').filter(Boolean);
      const last = out.length ? out[out.length - 1] : '';
      const m = LINE_RE.exec(last);
      let polls = 0; try { polls = Number(fs.readFileSync(path.join(d, 'n'), 'utf8').trim()) || 0; } catch (e) { polls = 0; }
      let args = ''; try { args = fs.readFileSync(path.join(d, 'args'), 'utf8'); } catch (e) { args = ''; }
      rows.push({ id: c.id, ja: c.ja, want: c.want, code: m ? m[1] : null, exit: r.status, signal: r.signal || null, last, lines: out.length, polls, wantPolls: c.polls, args, ms: Date.now() - t0 });
    }
  } finally { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* 一時のディレクトリ */ } }
  return rows;
}
/** 試しの行の照らし。 */
export function checkToolRows(rows) {
  const bad = [], cases = [];
  if (!Array.isArray(rows) || rows.length !== CASES.length) { bad.push('① 道具の試しの行の数が ' + CASES.length + ' でない'); return { bad, cases }; }
  const q = 'repos/' + REPO + '/actions/runs?head_sha=' + HEAD + '&per_page=100';
  for (const r of rows) {
    if (r.exit !== 0) bad.push('① 道具の試し「' + r.ja + '」の終了コードが 0 でない: ' + r.exit + (r.signal ? '・' + r.signal : ''));
    if (r.code !== r.want) bad.push('① 道具の試し「' + r.ja + '」の最後の 1 行の型が ' + r.want + ' でない: ' + (r.code || r.last.slice(0, 80)));
    if (r.polls !== r.wantPolls) bad.push('① 道具の試し「' + r.ja + '」の問いの回数が ' + r.wantPolls + ' でない: ' + r.polls);
    if (r.polls > 0 && !r.args.split('\n').filter(Boolean).every((a) => a === 'api ' + q)) bad.push('① 道具の試し「' + r.ja + '」の gh の引数が「api ' + q + '」でない');
  }
  const codes = rows.map((r) => r.code);
  if (new Set(codes).size !== rows.length) bad.push('① 最後の 1 行の型が、場合ごとに違わない: ' + codes.join('・'));
  cases.push('① 道具の試し ' + rows.length + ' 通り(偽の gh): ' + rows.map((r) => r.ja + ' → 終了コード ' + r.exit + '・wait=' + r.code + '・問い ' + r.polls).join(' / '));
  return { bad, cases };
}
/** 道具の字の照らし(既定の間隔 30 秒・最長 900 秒・短くする向きだけ・終了コードは 0 だけ)。 */
export function checkToolText(t) {
  const bad = [], s = String(t || '');
  if (!/^D_INTERVAL=30$/m.test(s)) bad.push('① 道具の既定の間隔が 30 秒でない');
  if (!/^D_MAX=900$/m.test(s)) bad.push('① 道具の既定の最長が 900 秒(15 分)でない');
  if (s.indexOf('if [ "$1" -ge 1 ] && [ "$1" -le "$2" ]; then echo "$1"; else echo "$2"; fi') < 0) bad.push('① 道具の環境の変数が、短くする向きだけでない');
  const ex = [...s.matchAll(/\bexit\s+([^\s;)]+)/g)].map((m) => m[1]);
  if (!(ex.length > 0 && ex.every((x) => x === '0'))) bad.push('① 道具に終了コード 0 でない exit が在る: ' + ex.join('・'));
  if (/^\s*set\s+-[a-z]*e/m.test(s)) bad.push('① 道具が set -e(途中の失敗で 0 でない終了に成る)');
  if (s.indexOf("select(.name == $n or .path == $p)") < 0 || s.indexOf("PAGES_NAME='" + PAGES_NAME + "'") < 0 || s.indexOf("PAGES_PATH='" + PAGES_PATH + "'") < 0) bad.push('① 道具の見分け方(名か path)の字が無い');
  if (/ci-pages-collate/.test(s)) bad.push('① 道具が照合を呼んでいる(照合は workflow の段だけ)');
  return { bad, cases: ['① 道具の字: 既定 30 秒・900 秒・短くする向きだけ・exit は 0 だけ(' + ex.length + ' か所)・名か path で見分ける'] };
}

// ───── ② nightly.yml ─────
export const ADDED_PERM = [
  '    # 第367便d(R563): 下の待つ段が、同じコミットの走行の一覧を読むために actions: read だけを足した(contents: read は、上の既定と同じ)。',
  '    permissions:',
  '      contents: read',
  '      actions: read',
  ''].join('\n');
export const ADDED_STEP = [
  '      # 第367便d(R563): 照合の前に、同じコミットの配信の走行(pages build and deployment)が終わるまで待つ(最長 15 分)。',
  '      #   走行が見付からない・待ち切れない・gh が失敗のどれでも、1 行出して終了コード 0 —— 下の照合の 2 段と判定の段は変えていない(待ちは判定に関わらない・読み直しの段は置かない)。',
  '      - name: 配信の走行の終わりを待つ(最長 15 分 —— 判定には関わらない)',
  '        run: bash tools/nightly-wait-pages.sh',
  '        env:',
  '          GH_TOKEN: ${{ github.token }}',
  '        timeout-minutes: 16',
  '        continue-on-error: true',
  ''].join('\n');
/** 基点(0bab3ebd)の job pages-collate の本文の sha256 と、照合の 2 段 + 文書の記録の段 + 判定の段の字の sha256。 */
export const BASE_JOB_SHA = '5af0481f21ea99fdba0553c168c57cda8993520a6c48745bc4729ecc8ea2cc26';
export const BASE_KEEP_SHA = 'a5474974e4885841a017bda24bc7d71cea870676b9d6f1e7feb1d6e144b0176c';
export const KEEP_FROM = '      - name: root(index.html)の配信物を照合\n';
export const KEEP_TO = '          exit $fail\n';
export const WORKFLOW_PERM = '\npermissions:\n  contents: read\n\njobs:\n';
export const JOBS = Object.freeze(['pages-collate', 'frozen-baseline', 'paper2-figures']);

/** jobs: の下の job の本文(2 字下げの見出しから次の見出しの前まで)。 */
export function jobsOf(ny) {
  const t = String(ny || ''), k = t.indexOf('\njobs:\n');
  if (k < 0) return null;
  const rest = t.slice(k + 7), J = {}, order = [];
  const heads = [...rest.matchAll(/^ {2}([A-Za-z0-9_-]+):\s*$/gm)];
  heads.forEach((m, i) => { const a = m.index, b = i + 1 < heads.length ? heads[i + 1].index : rest.length; J[m[1]] = rest.slice(a, b); order.push(m[1]); });
  return { J, order };
}
export function keepOf(job) {
  const s = String(job || ''), a = s.indexOf(KEEP_FROM), b = a >= 0 ? s.indexOf(KEEP_TO, a) : -1;
  return a >= 0 && b > a ? s.slice(a, b + KEEP_TO.length) : '';
}
/** 足した字を外して、基点の job の本文に戻す(戻らなければ null)。 */
export function stripAdded(job) {
  const s = String(job || '');
  if (s.split(ADDED_PERM).length !== 2 || s.split(ADDED_STEP).length !== 2) return null;
  const t = s.replace(ADDED_PERM, '').replace(ADDED_STEP, '');
  if ((t.match(/^ {4}timeout-minutes: 25$/gm) || []).length !== 1) return null;
  return t.replace(/^ {4}timeout-minutes: 25$/m, '    timeout-minutes: 10');
}
export function checkNightly(ny) {
  const bad = [], cases = [], s = String(ny || '');
  const JO = jobsOf(s);
  if (!JO) { bad.push('② nightly.yml に jobs: が無い'); return { bad, cases }; }
  if (JO.order.join('|') !== JOBS.join('|')) bad.push('② nightly.yml の job の並びが ' + JOBS.join('・') + ' でない: ' + JO.order.join('・'));
  const job = JO.J['pages-collate'] || '';
  // 待つ段が、照合の段の前(checkout の後)
  const iW = job.indexOf('run: bash tools/nightly-wait-pages.sh'), iC = job.indexOf('uses: actions/checkout@'), iR = job.indexOf(KEEP_FROM), iJ = job.indexOf('判定(取得できた不一致だけを FAIL にする)');
  if (!(iC >= 0 && iW > iC && iR > iW && iJ > iR)) bad.push('② 待つ段が、checkout の後・照合の段の前に無い');
  if ((s.match(/nightly-wait-pages\.sh/g) || []).length !== 1) bad.push('② 待つ段の呼び出しが、ちょうど 1 回でない');
  // 照合の 2 段と判定の段の字
  const keep = keepOf(job);
  if (!keep) bad.push('② 照合の 2 段と判定の段が切り出せない');
  else if (sha(keep) !== BASE_KEEP_SHA) bad.push('② 照合の 2 段と判定の段の字が、基点と同じでない(sha256 ' + sha(keep).slice(0, 12) + ')');
  if ((s.match(/tests\/ci-pages-collate\.sh --path /g) || []).length !== BASE_COLLATE_COUNT) bad.push('② 照合の呼び出しの数が、基点と同じ ' + BASE_COLLATE_COUNT + ' でない(読み直しの段を置かない)');
  // 足した字を外すと、基点の job の本文
  const back = stripAdded(job);
  if (back === null) bad.push('② job pages-collate の足した字(権限・待つ段・時間の上限 25)が、決まりの字で 1 回ずつでない');
  else if (sha(back) !== BASE_JOB_SHA) bad.push('② job pages-collate から足した字を外すと、基点の job の本文と同じでない(sha256 ' + sha(back).slice(0, 12) + ')');
  // 権限
  if (s.indexOf(WORKFLOW_PERM) < 0) bad.push('② 上の既定の権限が「contents: read」だけのままでない');
  const permLines = [...job.matchAll(/^ {4}permissions:\s*\n((?: {6}\S[^\n]*\n)*)/gm)].map((m) => m[1].trim().split('\n').map((x) => x.trim()));
  if (!(permLines.length === 1 && permLines[0].join('|') === 'contents: read|actions: read')) bad.push('② job pages-collate の権限が「contents: read・actions: read」だけでない: ' + JSON.stringify(permLines));
  for (const j of JOBS.slice(1)) if (/^\s+permissions:/m.test(JO.J[j] || '')) bad.push('② job ' + j + ' に権限の行が在る(ほかの job は変えない)');
  // GH_TOKEN・秘密の値・外の action
  const tok = [...s.matchAll(/GH_TOKEN:\s*(.*)$/gm)].map((m) => m[1].trim());
  if (!(tok.length === 1 && tok[0] === '${{ github.token }}')) bad.push('② GH_TOKEN が、待つ段の 1 か所・${{ github.token }} でない: ' + tok.join('・'));
  if (/secrets\./.test(s)) bad.push('② nightly.yml に秘密の値(secrets.)が在る');
  const uses = [...s.matchAll(/uses:\s*(\S+)/g)].map((m) => m[1]).sort();
  if (uses.join('|') !== BASE_USES.slice().sort().join('|')) bad.push('② nightly.yml の外の action が基点と同じでない: ' + uses.join('・'));
  const sched = [...s.matchAll(/cron:\s*'([^']*)'/g)].map((m) => m[1]);
  if (sched.join('|') !== '0 18 * * *') bad.push('② schedule が基点(0 18 * * *)と同じでない');
  if (/GITHUB_OUTPUT/.test(job)) bad.push('② job pages-collate に段の出力へ書く行');
  const tm = job.match(/^ {4}timeout-minutes:\s*(\d+)\s*$/m);
  cases.push('② nightly.yml: 待つ段は checkout の後・照合の段の前・照合の 2 段と判定の段の字は基点と同じ(sha256 ' + (keep ? sha(keep).slice(0, 12) : '?') + ')・権限 contents: read + actions: read・時間の上限 ' + (tm ? tm[1] : '?') + ' 分・GH_TOKEN は待つ段だけ・秘密の値 0・外の action ' + uses.length + '(基点と同じ)・job ' + JO.order.length);
  return { bad, cases };
}
export const BASE_COLLATE_COUNT = 2;
export const BASE_USES = Object.freeze(['actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803', 'actions/upload-artifact@b7c566a772e6b6bfb58ed0dc250532a479d7789f',
  'actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803', 'actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38', 'actions/upload-artifact@b7c566a772e6b6bfb58ed0dc250532a479d7789f',
  'actions/checkout@d23441a48e516b6c34aea4fa41551a30e30af803', 'actions/setup-node@249970729cb0ef3589644e2896645e5dc5ba9c38', 'actions/upload-artifact@b7c566a772e6b6bfb58ed0dc250532a479d7789f']);

// ───── ③ post-merge の塊の並び ─────
export const WAVE_IDS_LINE = '\nWAVE_IDS="${POST_MERGE_WAVE_IDS-$DEFAULT_WAVE_IDS}"\n';
const BLOCK_RE = /^# ==== 第(\d+)便([a-z]*) の塊[((]?ここから/gm;
const cmpBlock = (a, b) => a.n - b.n || a.s.length - b.s.length || (a.s < b.s ? -1 : a.s > b.s ? 1 : 0);
/** `WAVE_IDS=` の行の前の塊の並び。 */
export function blocksBeforeWaveIds(pm) {
  const t = String(pm || ''), w = t.indexOf(WAVE_IDS_LINE);
  if (w < 0) return null;
  return [...t.slice(0, w).matchAll(BLOCK_RE)].map((m) => ({ n: Number(m[1]), s: m[2], id: m[1] + m[2], label: '第' + m[1] + '便' + m[2] }));
}
/** 新しい検査: `WAVE_IDS=` の行の直前の塊が、いちばん新しい便の塊(便の番号、同じ便なら枝の字で、いちばん後)。逆転は数えるだけ。 */
export function checkPostMergeTail(pm) {
  const bad = [], cases = [];
  const B = blocksBeforeWaveIds(pm);
  if (!B || !B.length) { bad.push('③ post-merge に `WAVE_IDS=` の行か、その前の塊が無い'); return { bad, cases, inv: null }; }
  const last = B[B.length - 1], top = B.reduce((a, b) => (cmpBlock(b, a) > 0 ? b : a));
  if (cmpBlock(last, top) !== 0) bad.push('③ `WAVE_IDS=` の行の直前の塊(第' + last.n + '便' + last.s + ')が、いちばん新しい便の塊(第' + top.n + '便' + top.s + ')でない');
  // 末尾の塊の終わりの印の直後が `WAVE_IDS=` の行
  const t = String(pm), w = t.indexOf(WAVE_IDS_LINE), endMark = '# ==== ' + last.label + ' の塊(ここまで)====';
  if (t.lastIndexOf(endMark, w) < 0 || t.slice(t.lastIndexOf(endMark, w) + endMark.length, w) !== '') bad.push('③ `WAVE_IDS=` の行の直前が、末尾の塊の終わりの印でない');
  const inv = [];
  for (let i = 1; i < B.length; i++) if (B[i].n < B[i - 1].n) inv.push(B[i - 1].label + ' → ' + B[i].label);
  cases.push('③ post-merge の `WAVE_IDS=` の行の前の塊 ' + B.length + '・直前の塊 第' + last.n + '便' + last.s + '(いちばん新しい)・いま残る隣どうしの便の番号の逆転 ' + inv.length + '(数えるだけ: ' + inv.join('・') + ')');
  return { bad, cases, inv };
}
/** qa の中の、塊の前後を見る比べ(PM.indexOf('# ==== A') > PM.indexOf('# ==== B') の形)を全部引いて、post-merge に当てる。 */
export function orderRelations(qaText) {
  const rel = [...String(qaText || '').matchAll(/\b(?:PM|pm|PMx|PM0)\.indexOf\('(# ==== [^']+)'\) > (?:PM|pm|PMx|PM0)\.indexOf\('(# ==== [^']+)'\)/g)].map((m) => [m[1], m[2]]);
  return [...new Map(rel.map((r) => [r.join('|'), r])).values()];
}
export function checkOrderRelations(qaText, pm) {
  const bad = [], cases = [], R = orderRelations(qaText), t = String(pm || '');
  const fail = R.filter(([a, b]) => !(t.indexOf(a) > t.indexOf(b) && t.indexOf(b) >= 0));
  if (R.length < 100) bad.push('③ qa の中の、塊の前後を見る比べが引けない(' + R.length + ')');
  if (fail.length) bad.push('③ 塊の前後を見る比べのうち、通らないもの ' + fail.length + ': ' + fail.slice(0, 3).map((x) => x.join(' > ')).join(' ; '));
  cases.push('③ qa の中の、塊の前後を見る比べ ' + R.length + '・通らないもの ' + fail.length);
  return { bad, cases, n: R.length, fail: fail.length };
}
/** 第352便の塊を読む口(lib-w324c の waveIdsFromScript)の、移す前の木(0bab3ebd の 1 つ前)の値: 鍵の数・並べた鍵の sha256・第352便m の鍵。 */
export const W352 = Object.freeze({ count: 58, sortedSha: 'e9960bb555e031ca430c7ccbf146c4e02f3e370bc74ca487a6d3cc9ab30ebee3', m: Object.freeze(['docs.equations352m', 'docs.equations351h', 'docs.equations350h', 'lint.eqReader350h', 'docs.equations348g', 'docs.equations347f']) });
export function checkWave352(pm) {
  const bad = [], cases = [];
  const r = waveIdsFromScript(pm, 352);
  const sorted = r.ids.slice().sort().join(' ');
  if (r.ids.length !== W352.count) bad.push('③ 第352便の塊を読む口の鍵の数が ' + W352.count + ' でない: ' + r.ids.length);
  if (sha(sorted) !== W352.sortedSha) bad.push('③ 第352便の塊を読む口の鍵の集合が、移す前と同じでない(sha256 ' + sha(sorted).slice(0, 12) + ')');
  if (!W352.m.every((k) => r.ids.includes(k))) bad.push('③ 第352便m の鍵が、塊を読む口に全部は無い');
  const il = r.blocks.indexOf('352l'), im = r.blocks.indexOf('352m'), inn = r.blocks.indexOf('352n');
  if (!(il >= 0 && im === il + 1 && inn === im + 1)) bad.push('③ 第352便m の塊が、第352便l と n の間に無い: ' + r.blocks.join('・'));
  cases.push('③ 第352便の塊を読む口: 塊 ' + r.blocks.length + '(l・m・n の順)・鍵 ' + r.ids.length + '・集合は移す前と同じ(sha256 ' + sha(sorted).slice(0, 12) + ')・第352便m の鍵 ' + W352.m.length);
  return { bad, cases };
}

// ───── ④ 文書 ─────
export const SEC_HEAD = '\n〔第367便d — ';
export const SEC_WANT = ['R563', '原仮定者の指示(2026-12-04)', '**① 何が起きる型か。**', '**② 足した段。**', '**③ 判定は変えていない。**', '**④ 待ち切れない時の動き。**', '**⑤ 手元の試し。**',
  '**⑥ この段は、PR のゲートでは走らない。**', '**⑦ post-merge の塊の並び。**', '**⑧ 守りの検査。**', '**⑨ 言わないこと。**',
  '`tools/nightly-wait-pages.sh`', '`.github/workflows/nightly.yml`', '`actions: read`', '`timeout-minutes: 25`', '`pages build and deployment`', '`dynamic/pages/pages-build-deployment`',
  'workflow_dispatch', '`lint.nightlyWait367d`', '`docs.nightlyWait367d`', '`tests/lib-w367d-nightlywait.mjs`', '読み直しの段は置いていない', '終了コード 0'];
export const NOT_SAY_EXTRA = ['直した', '確かめた', '確認した', '示した'];
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
export function a455Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 455. 第367便d');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}
export const PM_BLOCK_RE = /# ==== 第367便d の塊\(ここから\)====\n[\s\S]*?\nDEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.nightlyWait367d docs\.nightlyWait367d"\n# ==== 第367便d の塊\(ここまで\)====\n/;
/** F = { physics, spec, postmerge }。rows = 道具の試しの行(節の表と照らす —— 無ければ表の照らしは飛ばさずに落とす)。 */
export function checkDocs(F, rows) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iP = ph.indexOf('\n〔第365便d — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iP >= 0 && iP < iS && iT > iS)) bad.push('④ PHYSICS〔第367便d〕の位置(〔第365便d〕の後・〔第328便 — 統括〕の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('④ 節の前の空行が 1 つでない');
  for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('④ PHYSICS〔第367便d〕に「' + w.slice(0, 24) + '」が無い');
  // 手元の試しの表: 場合ごとに 1 行・最後の 1 行の型と終了コード 0
  if (!Array.isArray(rows) || !rows.length) bad.push('④ 手元の試しの行が無い(表と照らせない)');
  else for (const r of rows) if (sec.indexOf('| ' + r.ja + ' | 0 | `wait=' + r.code + '` |') < 0) bad.push('④ PHYSICS〔第367便d〕の試しの表に「' + r.ja + '」の行(終了コード 0・wait=' + r.code + ')が無い');
  const A = a455Of(F.spec), a451 = String(F.spec || '').indexOf('\n## 451. 第365便d'), a455 = String(F.spec || '').indexOf('\n## 455. 第367便d');
  if (!(A && a451 >= 0 && a455 > a451)) bad.push('④ AI_SPEC §455(§451 の後)が無い');
  for (const w of ['R563', 'lint.nightlyWait367d', 'docs.nightlyWait367d', 'tools/nightly-wait-pages.sh', 'actions: read', '判定', 'SYSTEM_PROMPT']) if (A.indexOf(w) < 0) bad.push('④ AI_SPEC §455 に「' + w + '」が無い');
  const pm = String(F.postmerge || '');
  if (!PM_BLOCK_RE.test(pm)) bad.push('④ post-merge に第367便d の塊(2 鍵)が無い');
  else { const p0 = pm.indexOf('# ==== 第367便d の塊(ここから)===='), pe = pm.indexOf('# ==== 第365便d の塊(ここまで)===='); if (!(pe >= 0 && p0 > pe)) bad.push('④ post-merge の第367便d の塊が、第365便d の塊の後でない'); }
  const texts = [['PHYSICS〔第367便d〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §455', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY.concat(NG, NOT_SAY_EXTRA)) if (tx.indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+|BL-\d+/.test(tx)) bad.push('④ ' + nm + ' に報の番号・回答の番号・宿題の番号');
  }
  cases.push('④ PHYSICS〔第367便d〕(〔第365便d〕の後・空行 1・必須の語 ' + SEC_WANT.length + '・試しの表 ' + (rows ? rows.length : 0) + ' 行)・AI_SPEC §455・post-merge の塊・書かない語と禁句と番号');
  return { bad, cases };
}

export default { DOC_LIB_VERSION, TOOL, NIGHTLY, CASES, FAKE_GH, runToolCases, checkToolRows, checkToolText, ADDED_PERM, ADDED_STEP, jobsOf, keepOf, stripAdded, checkNightly,
  blocksBeforeWaveIds, checkPostMergeTail, orderRelations, checkOrderRelations, W352, checkWave352, secOf, a455Of, checkDocs };
