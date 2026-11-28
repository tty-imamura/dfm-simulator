// 第359便f(統括の検証項目 R534・AI_SPEC §426): 文書と道具の直し 5 つの守りの検査(QA docs.docfix359f・lint.readCache359f)の本体 —— 純関数。
// 原仮定者の指示(2026-11-28)を受けた、文書と道具の点検。呼び手(qa.mjs)がファイルの字と道具を渡す(この lib はファイルを読まない・ネットへ取りに行かない)。
// ① 英語の仕様 docs/AI_SPEC.md「## 2. The ObservationRecord path」の 2 文(共通の段が q_exact を 1 度数えて値域を見る・新しい 2 つの形はその値と D₀ を
//    計算に使わない)・前の 2 文が無い・§6.4.3 の q と D₀ の行の注・短いページ docs/AI_SPEC_CORE.md が道具の作る字と同じ・README の 1 行。
// ② README の事前検査の所要の字(CI の実測)③ ci.yml の仕事 preflight の上限 120 分と注 ④ nightly.yml に読まれない行が無い
// ⑤ PHYSICS〔第359便f〕の位置と必須の語・AI_SPEC §426・post-merge の塊・書かない語。
// 読みの共有(tests/qa.mjs の QA_READ_CACHE_358)の働きの試し readCacheProbe —— 呼び手が渡す「共有を作る関数」で、一時の場所を根にした小さい上限の写しを作って試す。
//   legacyReadCache358・legacyMaxChars358 は、前の版の動き(上限より大きい 1 本を持ち続ける・数でない上限で既定を使わない)の写し —— 試しが落ちることを見る変異の自己試験だけに使う。

export const DOC_LIB_VERSION = 'w359f-docfix-lib-1';

// ① 英語の仕様 §2 —— 新しい文(空白を 1 つに詰めて照らす)と、前の文
export const SPEC_NEW = [
  'derives the initial speeds and declares the physics — **the AI supplies transcribed observations only**.',
  'Before any form is chosen, the shared build step evaluates the qLock exponent `q_exact` once, at the innermost satellite\'s semi-major axis (it needs the central body\'s radius, so records without that radius are rejected), and rejects the input when the value (rounded to four decimals) lies outside the range of `q`.',
  'In both new forms that value and the shared correction D₀ are not used in the calculation, and neither form has a matched value; `q_exact` (rounded, as `q`) and D₀ are settings of the earlier form only (variant `kf1`)',
];
export const SPEC_OLD = ['evaluates the qLock exponent `q_exact` and reuses the shared correction D₀', 'Neither form evaluates `q_exact`', 'remain only in the earlier form'];
// §6.4.3 の表の q と D₀ の行に足した注
export const SPEC_ROW_NOTES = [
  ['| `q` |', '第359便f: この値は、形を選ぶ前の共通の段で 1 度だけ数え(中心の天体の半径が要る)、値域の外なら入力を断る —— 計算に使うのは前の形 `kf1` だけ(新しい 2 つの形 `g3k1`・`g1kf0` は `q:3` を宣言する)'],
  ['| `D₀` |', '第359便f: 前の形 `kf1` の設定 —— 新しい 2 つの形 `g3k1`・`g1kf0` は使わない(`D0:0.1` を宣言する)'],
];
// README の観測の表の 1 行
export const README_OBS_NEW = '(単位換算・スケール指数・配置と初速・qLock の q_exact の値域の確かめ + 周期 ±1% の自己診断 ——\n    q_exact と共有補正 D₀ を計算に使うのは前の形 `kf1` だけ)、';
export const README_OBS_OLD = 'qLock の q・共有補正 D₀ + 周期 ±1% の自己診断';
// ② README の事前検査の行
export const README_PF_HEAD = 'npm run test:preflight # ① 簡易チェックの一周(';
export const README_PF_NEW = '(Chromium なし・CI の実測〔2026-11-27〜28 の 4 走行〕で公開版の対象は 1 分ほど・beta の対象は 1 時間ほど)';
export const README_PF_OLD = '十数秒';
// ③ ci.yml の仕事 preflight
export const CI_PF_TIMEOUT = 120;
export const CI_NOTE = ['  # 第359便f(R534): 仕事 preflight の上限を 90 → 120 分に(時間の上限だけ —— 検査の数と判定は変えていない)。', '56.2・56.3・66.0・71.6 分(2026-11-27〜28 の 4 走行)'];
// ④ nightly.yml
export const NIGHTLY_NOTE = '# 第359便f(R534): 判定は root.json・beta.json を読む下の段がする';
export const NIGHTLY_KEEP = ['tests/ci-pages-collate.sh --path index.html --scan 20 | tee root.json\n', 'tests/ci-pages-collate.sh --path beta/index.html --scan 20 | tee beta.json\n',
  '判定(取得できた不一致だけを FAIL にする)', 'for f in root.json beta.json; do'];
// ⑤ PHYSICS〔第359便f〕の必須の語
export const SEC_HEAD = '\n〔第359便f — ';
export const SEC_WANT = ['R534', '原仮定者の指示(2026-11-28)を受けた、文書と道具の点検', '**① 何を直したか。**', '**② 変えていないもの。**', '**③ 守りの検査。**', '**④ 言わないこと。**',
  '`docs/AI_SPEC.md`', '`docs/AI_SPEC_CORE.md`', '`tools/aispec-core.mjs --write`', '`QA_READ_CACHE_358`', '`.github/workflows/nightly.yml`', '`README.md`', '`.github/workflows/ci.yml`',
  '`timeout-minutes: 120`', '56.2・56.3・66.0・71.6 分', '9,600 万字', '`--max-old-space-size=6144`', '`docs.docfix359f`', '`lint.readCache359f`', '`docs.chatHints357h`', '`lint.ciSplit356f`', '`lint.qaHeapRelease310`'];

const rv = (t) => t.split('').reverse().join('');
const cp = (a) => String.fromCodePoint(...a);
// 書かない語(言い切りの語は逆さの字で持つ・禁句と製品の名は符号で持つ —— この lib の字が他の検査の走査に当たらないように)
export const NOT_SAY = ['ためか確', 'たし認確', 'たし示', 'たっ合', 'たっま決', 'るま決', 'たけ導', 'たきで明説', 'たし現再', 'たし致一', 'たっ直', 'たし決解', '束収'].map(rv);
export const NG = [cp([0x6dfb, 0x4ed8]), cp([0x5be9, 0x67fb]), cp([0x79c1, 0x4fe1]), cp([0x5916, 0x90e8, 0x306e, 0x6307, 0x6458]), cp([0x30ec, 0x30d3, 0x30e5, 0x30fc]), cp([0x898b, 0x5f35, 0x308a]),
  cp([0x30d5, 0x30a3, 0x30c3, 0x30c8]), cp([0x8f03, 0x6b63]), cp([0x53f0, 0x5e33]), cp([0x30d6, 0x30ea, 0x30fc, 0x30d5])]
  .concat(['TPGtahC', 'korG', 'inimeG', 'edualC', '-TPG', 'supO', 'tennoS', 'ukiaH', 'elbaF', 'ciporhtnA', 'IAnepO', 'tolipoC', 'ytixelpreP', 'kees'].map(rv));

const squash = (t) => String(t || '').replace(/\s+/g, ' ');
const lineOf = (t, w) => { const s = String(t || ''), i = s.indexOf(w); if (i < 0) return ''; const a = s.lastIndexOf('\n', i) + 1, b = s.indexOf('\n', i); return s.slice(a, b < 0 ? s.length : b); };
// 仕様の英語の §2(「## 2. The ObservationRecord path」から次の「## 」の前まで)
export function specSec2(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 2. The ObservationRecord path');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i, j > i ? j : undefined);
}
// PHYSICS の本節(見出しの行から、次の行頭の「〔第」の前まで)
export function secOf(physics) {
  const t = String(physics || ''), i = t.indexOf(SEC_HEAD);
  if (i < 0) return '';
  const j = t.indexOf('\n〔第', i + 2);
  return t.slice(i + 1, j > i ? j : undefined);
}
// AI_SPEC §426
export function a426Of(spec) {
  const t = String(spec || ''), i = t.indexOf('\n## 426. 第359便f');
  if (i < 0) return '';
  const j = t.indexOf('\n## ', i + 5);
  return t.slice(i + 1, j > i ? j : undefined);
}
// ci.yml の仕事 preflight の行(2 字下げの「preflight:」から次の 2 字下げの名の前まで)と、その直前の注の行
export function ciJob(ci, name) {
  const L = String(ci || '').split('\n'), k = L.findIndex((x) => x === '  ' + name + ':');
  if (k < 0) return { body: '', note: '' };
  let e = k + 1; while (e < L.length && !/^ {2}[A-Za-z0-9_-]+:\s*$/.test(L[e]) && !/^\S/.test(L[e])) e++;
  let s = k - 1; while (s >= 0 && /^ {2}#/.test(L[s])) s--;
  return { body: L.slice(k, e).join('\n'), note: L.slice(s + 1, k).join('\n') };
}

/**
 * 文書の直しの検査。F = { spec, core, coreBuilt, readme, ci, nightly, physics, postmerge }(coreBuilt = 道具 tools/aispec-core.mjs の buildCore(spec))。
 * @returns {{bad:string[], cases:string[]}}
 */
export function checkDocfix(F) {
  const bad = [], cases = [];
  // ① 英語の仕様
  const S2 = specSec2(F.spec), q2 = squash(S2);
  if (!S2) bad.push('① AI_SPEC の英語の §2 が無い');
  for (const w of SPEC_NEW) if (q2.indexOf(squash(w)) < 0) bad.push('① AI_SPEC の英語の §2 に新しい文が無い: ' + w.slice(0, 40));
  for (const w of SPEC_OLD) if (q2.indexOf(squash(w)) >= 0) bad.push('① AI_SPEC の英語の §2 に前の文が残る: ' + w.slice(0, 40));
  for (const [h, n] of SPEC_ROW_NOTES) { const l = lineOf(F.spec, '\n' + h) || lineOf(F.spec, h); if (!(l.startsWith(h) && l.indexOf(n) >= 0)) bad.push('① AI_SPEC §6.4.3 の ' + h + ' の行に第359便f の注が無い'); }
  if (!(typeof F.coreBuilt === 'string' && F.coreBuilt === F.core)) bad.push('① AI_SPEC_CORE.md が道具の作る字と違う(node tools/aispec-core.mjs --write)');
  { const qc = squash(specSec2(F.core)); if (!SPEC_NEW.every((w) => qc.indexOf(squash(w)) >= 0) || SPEC_OLD.some((w) => qc.indexOf(squash(w)) >= 0)) bad.push('① AI_SPEC_CORE.md の §2 が新しい文でない'); }
  if (String(F.readme).indexOf(README_OBS_NEW) < 0 || String(F.readme).indexOf(README_OBS_OLD) >= 0) bad.push('① README の観測の表の行が新しい字でない');
  cases.push(`① 英語の仕様 §2 の新しい文 ${SPEC_NEW.length}・前の文 ${SPEC_OLD.length} が無い・§6.4.3 の注 ${SPEC_ROW_NOTES.length}・短いページ = 道具の字・README の観測の表の行`);
  // ② README の事前検査の行
  { const l = lineOf(F.readme, README_PF_HEAD);
    if (!l) bad.push('② README に事前検査の行が無い');
    else { if (l.indexOf(README_PF_NEW) < 0) bad.push('② README の事前検査の行に CI の実測の字が無い'); if (l.indexOf(README_PF_OLD) >= 0) bad.push('② README の事前検査の行に前の所要の字が残る'); }
    cases.push('② README の事前検査の行(CI の実測 —— 公開版 1 分ほど・beta 1 時間ほど)'); }
  // ③ ci.yml
  { const P = ciJob(F.ci, 'preflight'), tm = /^ {4}timeout-minutes:\s*(\d+)\s*$/m.exec(P.body);
    if (!tm || +tm[1] !== CI_PF_TIMEOUT) bad.push('③ ci.yml の仕事 preflight の timeout-minutes が ' + CI_PF_TIMEOUT + ' でない: ' + (tm ? tm[1] : 'なし'));
    if (!CI_NOTE.every((w) => P.note.indexOf(w) >= 0)) bad.push('③ ci.yml の仕事 preflight の前に第359便f の注(実測の 4 つの数・検査の数と判定は変えていない)が無い');
    const Q = ciJob(F.ci, 'qa'), tq = /^ {4}timeout-minutes:\s*(\d+)\s*$/m.exec(Q.body);
    if (!tq || tq[1] !== '240') bad.push('③ ci.yml の仕事 qa の上限が 240 分でない(本枝は変えない)');
    cases.push(`③ ci.yml: preflight の上限 ${tm ? tm[1] : '?'} 分・注・qa の上限 ${tq ? tq[1] : '?'} 分のまま`); }
  // ④ nightly.yml
  { const ny = String(F.nightly || '');
    if (/echo "exit=\$\?"/.test(ny) || /GITHUB_OUTPUT/.test(ny)) bad.push('④ nightly.yml に読まれない行(終了コードを段の出力へ書く行)が在る');
    if (/outputs\.exit/.test(ny)) bad.push('④ nightly.yml に outputs.exit を読む所が在る(行を外した前提と違う)');
    if (ny.indexOf(NIGHTLY_NOTE) < 0) bad.push('④ nightly.yml に第359便f の注が無い');
    for (const w of NIGHTLY_KEEP) if (ny.indexOf(w) < 0) bad.push('④ nightly.yml の照合と判定の段の字が無い: ' + w.slice(0, 30));
    cases.push('④ nightly.yml: 読まれない行 0・注・照合の 2 段と判定の段はそのまま'); }
  // ⑤ 節・§426・post-merge・書かない語
  { const ph = String(F.physics || ''), sec = secOf(ph), iS = ph.indexOf(SEC_HEAD), iE = ph.indexOf('\n〔第357便e — '), iT = ph.indexOf('\n〔第328便 — 統括');
    if (!(iS >= 0 && iE >= 0 && iE < iS && iT > iS)) bad.push('⑤ PHYSICS〔第359便f〕の位置(〔第357便e〕の後・〔第328便 — 統括〕の前)');
    if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('⑤ 節の前の空行が 1 つでない');
    for (const w of SEC_WANT) if (sec.indexOf(w) < 0) bad.push('⑤ PHYSICS〔第359便f〕に「' + w.slice(0, 24) + '」が無い');
    const A = a426Of(F.spec), a420 = String(F.spec || '').indexOf('\n## 420. 第357便h'), a426 = String(F.spec || '').indexOf('\n## 426. 第359便f');
    if (!(A && a420 >= 0 && a426 > a420 && ['R534', 'docs.docfix359f', 'lint.readCache359f', 'q_exact', 'SYSTEM_PROMPT'].every((w) => A.indexOf(w) >= 0))) bad.push('⑤ AI_SPEC §426(§420 の後・必須の語)');
    const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第359便f の塊(ここから)===='), p1 = pm.indexOf('# ==== 第359便f の塊(ここまで)===='), pe = pm.indexOf('# ==== 第357便e の塊(ここまで)====');
    if (!(p0 > pe && pe >= 0 && p1 > p0 && /docs\.docfix359f lint\.readCache359f/.test(pm.slice(p0, p1)))) bad.push('⑤ post-merge に第359便f の塊(第357便e の塊の後・2 鍵)');
    const texts = [['PHYSICS〔第359便f〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §426', A.replace(/「[^」]*」/g, '')], ['ci.yml の注', ciJob(F.ci, 'preflight').note], ['nightly.yml の注', lineOf(F.nightly, NIGHTLY_NOTE)]];
    for (const [nm, tx] of texts) {
      for (const w of NOT_SAY.concat(NG)) if (tx.indexOf(w) >= 0) bad.push('⑤ ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
      if (/第\d+報|\bAN\d+/.test(tx)) bad.push('⑤ ' + nm + ' に報の番号か回答の番号');
    }
    cases.push('⑤ PHYSICS〔第359便f〕(〔第357便e〕の後・空行 1・必須の語 ' + SEC_WANT.length + ')・AI_SPEC §426・post-merge の塊・書かない語と禁句と番号(節・§426・2 つの注)'); }
  return { bad, cases };
}

// 前の版の動きの写し(変異の自己試験だけに使う —— 上限より大きい 1 本を持ち続ける・数でない上限で既定を使わない)
export function legacyMaxChars358(v) { return Number(v || 96e6); }
export function legacyReadCache358(o) {
  const { fs, path } = o, orig = o.orig, cache = new Map(), st = { hit: 0, miss: 0, pass: 0, chars: 0, evict: 0, over: 0 };
  const MAX_CHARS = o.maxChars, rootPrefix = o.root.endsWith(path.sep) ? o.root : o.root + path.sep;
  function read(p, opt) {
    const abs = path.resolve(p);
    if (!(opt === 'utf8' && abs.startsWith(rootPrefix))) { st.pass++; return orig.apply(fs, arguments); }
    const s = fs.statSync(abs, { bigint: true }), key = s.ino + ':' + s.size + ':' + s.mtimeNs + ':' + s.ctimeNs, c = cache.get(abs);
    if (c && c.key === key) { st.hit++; cache.delete(abs); cache.set(abs, c); return c.text; }
    const text = orig.call(fs, abs, 'utf8');
    if (c) { st.chars -= c.text.length; cache.delete(abs); }
    cache.set(abs, { key, text }); st.chars += text.length; st.miss++;
    for (const [k, v] of cache) { if (st.chars <= MAX_CHARS || k === abs) break; cache.delete(k); st.chars -= v.text.length; st.evict++; }
    return text;
  }
  return { read, stats: st, files: () => cache.size, maxChars: MAX_CHARS };
}

/**
 * 読みの共有の上限まわりの試し。E = { make, maxCharsOf, orig, fs, path, dir }(dir = 一時の場所 —— 写しの根。ファイルは呼び手が消す)。
 *   make(o) は { orig, maxChars, root, fs, path } を受けて { read, stats, files, maxChars } を返す(qa.mjs の makeReadCache358 —— fs と path は使わなくてよい)。
 * @returns {{bad:string[], cases:string[]}}
 */
export function readCacheProbe(E) {
  const bad = [], cases = [], { fs, path, dir } = E, MAX = 150000;
  const f = (n, ch, len) => { const p = path.join(dir, n); fs.writeFileSync(p, ch.repeat(len)); return p; };
  const A = f('a.txt', 'a', 70000), B = f('b.txt', 'b', 70001), C = f('c.txt', 'c', 80000), BIG = f('big.txt', 'd', 200000);
  const R = E.make({ orig: E.orig, maxChars: MAX, root: dir, fs, path });
  const inv = [];
  const rd = (p, tag) => { const t = R.read(p, 'utf8'), t0 = E.orig.call(fs, p, 'utf8'); if (t !== t0) bad.push('返す字が元の読みと違う(' + tag + ')'); if (!(R.stats.chars <= MAX)) inv.push(tag + ' の後 ' + R.stats.chars); return t; };
  rd(A, 'a'); rd(A, 'a 2 度目');
  if (!(R.stats.hit === 1 && R.files() === 1 && R.stats.chars === 70000)) bad.push('上限の内の 1 本が共有に入らないか、2 度目が当たらない');
  rd(BIG, '上限を越える 1 本'); rd(BIG, '上限を越える 1 本の 2 度目');
  if (!(R.files() === 1 && R.stats.hit === 1 && R.stats.chars === 70000)) bad.push('上限を越える 1 本を共有に持つ(持つ本 ' + R.files() + '・字 ' + R.stats.chars + ')');
  rd(B, 'b');
  if (!(R.files() === 2 && R.stats.chars === 140001)) bad.push('上限の内の 2 本目が共有に入らない');
  rd(C, 'c');
  if (!(R.files() === 1 && R.stats.chars === 80000 && R.stats.evict === 2)) bad.push('古い順の手放しが前の版と違う(持つ本 ' + R.files() + '・手放し ' + R.stats.evict + ')');
  { const h = R.stats.hit; rd(C, 'c 2 度目'); rd(A, 'a 手放した後'); if (!(R.stats.hit === h + 1)) bad.push('手放しの後の当たりの数が違う'); }
  fs.writeFileSync(C, 'e'.repeat(200000));
  { const t = rd(C, 'c を上限より大きく書き換えた後'); if (!(t.length === 200000 && t[0] === 'e')) bad.push('書き換えた 1 本を読み直さない'); }
  if (!(R.files() === 1)) bad.push('上限より大きく書き換えた 1 本の前の写しを手放さない(持つ本 ' + R.files() + ')');
  if (inv.length) bad.push('持つ字数が上限を越えた: ' + inv.slice(0, 3).join(' / '));
  cases.push(`小さい上限 ${MAX} 字の写し: 当たり ${R.stats.hit}・読み ${R.stats.miss}・手放し ${R.stats.evict}・持つ本 ${R.files()}・どの読みの後も持つ字数 ≤ 上限`);
  // 上限 0: 何も持たない
  { const Z = E.make({ orig: E.orig, maxChars: 0, root: dir, fs, path }); Z.read(A, 'utf8'); Z.read(A, 'utf8'); if (!(Z.files() === 0 && Z.stats.hit === 0 && Z.stats.chars === 0)) bad.push('上限 0 の写しが持つ'); }
  // 既定の大きさの上限: 全部持つ(手放し 0)—— 前の版と同じ動き
  { const D = E.make({ orig: E.orig, maxChars: 96e6, root: dir, fs, path }); for (const p of [A, B, C, BIG, A]) D.read(p, 'utf8');
    if (!(D.files() === 4 && D.stats.hit === 1 && D.stats.evict === 0 && D.stats.chars === 70000 + 70001 + 200000 + 200000)) bad.push('既定の上限の写しの動きが前の版と違う'); }
  cases.push('上限 0 の写しは持たない・既定の上限の写しは 4 本とも持つ(手放し 0)');
  // 上限の指定の読み
  const want = [[undefined, 96e6], ['', 96e6], ['abc', 96e6], ['-1', 96e6], ['NaN', 96e6], ['0', 0], ['150000', 150000], ['1e6', 1e6], ['96000000', 96e6]];
  const got = want.map(([v, w]) => { const g = E.maxCharsOf(v); return [v, w, g]; }), wr = got.filter(([, w, g]) => g !== w);
  if (wr.length) bad.push('上限の指定が 0 以上の数でないとき既定にならないか、数の指定を読まない: ' + wr.map(([v, w, g]) => JSON.stringify(v) + '→' + g + '(期待 ' + w + ')').join(' / '));
  cases.push('上限の指定の読み ' + want.length + ' 例(数でない・負・空 → 既定 9,600 万字)');
  return { bad, cases };
}
