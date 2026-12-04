// 第367便a(統括の検証項目 R560・AI_SPEC §452): 道具の直し —— tests/qa.mjs の CHANGELOG の行の検査(「行が在る時だけ中身を見る」型)に、
// 「節の見出しが公開版(.0)なら、行が無ければ FAIL」の守りを足す道具(tools/qa-clrow-guard.mjs)と、検査(QA lint.changelogRowGuard367a・docs.changelogRowGuard367a)の本体 —— 純関数。
// この lib はファイルを読まない(呼び手が字を渡す)・ネットへ取りに行かない。
// ① scanClrow367a(src): 型の所(if (<名> >= 0 && !( … —— <名> が「CHANGELOG の節を探す式 → 節の字 → 行の並び → findIndex」の鎖で決まる所)を、変数の名に依らずに見付ける。
//    守りの有る所・無い所・鎖が読めない所(型の外)・型の字だが CHANGELOG の行でない所(対象外)に分ける。
// ② applyClrow367a(src): 守りの無い所の `if (` の直後に、守りの字 guardPrefix367a(<名>, <並び>) を足す(1 行の中だけ —— 行の数は変わらない・冪等)。
//    守りの形: `if ((<名> < 0 && /^## v\d+\.\d+\.0[((]/.test(<並び>[0] || '')) || <名> >= 0 && !( …` —— <並び>[0] は節の見出しの行。
//    行が無い(<名> < 0)時は、元の条件の式を評価しない(短絡 —— cls[kz] が undefined でも例外に成らない)。開発中(-bN)の節・節が無い時は、いまの形のまま。
// ③ scanHeadRe367a(src): CHANGELOG の見出しを探す式のうち、版の部分が固定の数字でない物(`v\d+\.\d+`・`v1\.4\d` の様に、数字を \d や字の組で受ける式)を数える。
// ④ evalSites367a(src, changelog, secUntil): 型の所のうち、節を探す式の行から if の文までを切り出して、与えた CHANGELOG の字で評価する(bad に積まれた数)。
export const CLROW_LIB_VERSION = 'w367a-clrow-1';

// 公開版の節の見出し(「## v<数>.<数>.0(」・括弧は全角と半角)を見分ける式の字(守りの字の中に、そのまま入る)
export const REL_HEAD_SRC367A = '/^## v\\d+\\.\\d+\\.0[((]/';
export const REL_HEAD_RE367A = /^## v\d+\.\d+\.0[((]/;
export const DEV_HEAD_RE367A = /^## v(\d+\.\d+)-b\d+[(\uFF08]/;   // 開発中の節の見出し(統合の後に足された所は、昇格の前は、この形の節に在る)
export const guardPrefix367a = (v, arr) => '(' + v + ' < 0 && ' + REL_HEAD_SRC367A + '.test(' + arr + "[0] || '')) || ";
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

// 型の頭: `if (` + (守り)? + `<名> >= 0 && !(`
const SITE_RE = new RegExp('if \\((\\((\\w+) < 0 && ' + esc(REL_HEAD_SRC367A) + "\\.test\\((\\w+)\\[0\\] \\|\\| ''\\)\\) \\|\\| )?(\\w+) >= 0 && !\\(", 'g');
const BACK = 14;   // 定義を探しに戻る行の数

/** src の型の所を全部返す。 */
export function scanClrow367a(src) {
  const L = String(src).split('\n');
  const sites = [], outside = [], nonTarget = [];
  L.forEach((ln, i) => {
    SITE_RE.lastIndex = 0; let m;
    while ((m = SITE_RE.exec(ln))) {
      const v = m[4], guarded = !!m[1];
      // <名> = <並び>.findIndex(
      let arr = null, defLine = -1, sec = null, secLine = -1, cb = null, text = null, re = null, cbLine = -1;
      for (let j = i; j >= 0 && j >= i - BACK && !arr; j--) {
        const d = L[j].match(new RegExp('(?:const |let |, )' + esc(v) + ' = (\\w+)\\.findIndex\\('));
        if (d) { arr = d[1]; defLine = j; }
      }
      if (!arr) { nonTarget.push({ line: i + 1, v, why: '名が findIndex で決まっていない' }); continue; }
      for (let j = defLine; j >= 0 && j >= defLine - BACK && !sec; j--) {
        const d = L[j].match(new RegExp('(?:const |let |, )' + esc(arr) + " = (\\w+)\\.split\\('\\\\n'\\)"));
        if (d) { sec = d[1]; secLine = j; }
      }
      if (sec) for (let j = secLine; j >= 0 && j >= secLine - BACK && !cb; j--) {
        // 節の字は、見出しの位置から(secUntilNext329c(<字>, <位置>, … か <字>.slice(<位置>, … —— どちらも並びの 0 番が見出しの行)
        const d = L[j].match(new RegExp('(?:const |let |, )' + esc(sec) + ' = (\\w+) >= 0 \\? (?:secUntilNext329c\\((\\w+), \\1, |(\\w+)\\.slice\\(\\1, )'));
        if (d) { cb = d[1]; text = d[2] || d[3]; }
      }
      if (cb) for (let j = secLine; j >= 0 && j >= secLine - BACK && !re; j--) {
        const d = L[j].match(new RegExp('(?:const |let |, )' + esc(cb) + ' = ' + esc(text) + '\\.search\\((/[^\\n]*?/m?)\\)'));
        if (d) { re = d[1]; cbLine = j; }
      }
      const row = (L[defLine].match(new RegExp(esc(v) + " = \\w+\\.findIndex\\(\\((\\w+)\\) => \\1\\.indexOf\\('([^']+)'\\) >= 0\\)")) || [])[2] || null;
      const isCl = (re && /## v/.test(re)) || (row && /^\*\*第\d+便/.test(row));
      if (!(re && /## v/.test(re) && row)) {
        if (isCl || /cl|CL/i.test(arr)) outside.push({ line: i + 1, v, arr, why: !sec ? '並びが split で決まっていない' : !cb ? '節が見出しの位置から切られていない' : !re ? '節を探す式が読めない' : '行を探す字が読めない' });
        else nonTarget.push({ line: i + 1, v, why: 'CHANGELOG の行でない' });
        continue;
      }
      if (guarded && !(m[2] === v && m[3] === arr)) { outside.push({ line: i + 1, v, arr, why: '守りの字の名が型の名と違う' }); continue; }
      sites.push({ line: i + 1, v, arr, re, row, guarded, cbLine: cbLine + 1, defLine: defLine + 1, col: m.index });
    }
  });
  return { sites, guarded: sites.filter((s) => s.guarded), unguarded: sites.filter((s) => !s.guarded), outside, nonTarget };
}

/** 守りの無い所に守りを足す(1 行の中だけ)。冪等。 */
export function applyClrow367a(src) {
  const L = String(src).split('\n'), S = scanClrow367a(src), changed = [];
  const byLine = new Map();
  for (const s of S.unguarded) { if (!byLine.has(s.line)) byLine.set(s.line, []); byLine.get(s.line).push(s); }
  for (const [ln, ss] of byLine) {
    let t = L[ln - 1];
    for (const s of ss.sort((a, b) => b.col - a.col)) t = t.slice(0, s.col + 4) + guardPrefix367a(s.v, s.arr) + t.slice(s.col + 4);
    changed.push({ line: ln, before: L[ln - 1], after: t }); L[ln - 1] = t;
  }
  return { text: L.join('\n'), changed, before: S };
}

/** CHANGELOG の見出しを探す式のうち、版の部分が固定の数字でない所。exempt = [[頭の字, 尻の字], …] の間の行は数えない(式の読み手そのものの塊)。 */
export function scanHeadRe367a(src, exempt = []) {
  const L = String(src).split('\n'), ng = [], fixed = [];
  const skip = new Array(L.length).fill(false);
  for (const [a, b] of exempt) {
    const i0 = L.findIndex((l) => l.indexOf(a) >= 0); if (i0 < 0) continue;
    let i1 = -1; for (let k = i0 + 1; k < L.length; k++) if (L[k].indexOf(b) >= 0) { i1 = k; break; }
    if (i1 < 0) continue;
    for (let k = i0; k <= i1; k++) skip[k] = true;
  }
  const VER = /## v((?:\d|\\{1,2}[.d]|\[[^\]\n]*\]|[+*?]|\.)+)/g;
  const GUARD = new RegExp(esc(REL_HEAD_SRC367A), 'g');
  L.forEach((ln0, n) => {
    if (skip[n]) return;
    const ln = ln0.replace(GUARD, '');
    VER.lastIndex = 0; let m;
    while ((m = VER.exec(ln))) {
      const ver = m[1];
      if (/\\{1,2}d|\[/.test(ver)) ng.push({ line: n + 1, text: ln.slice(m.index, m.index + 40) });
      else if (/^\d+\\{1,2}\.\d+/.test(ver)) fixed.push(n + 1);
    }
  });
  return { ng, fixed };
}

/** 型の所を、与えた CHANGELOG で評価する(節を探す行から if の文まで —— 間の行が別の名を読んで例外に成る所は err)。 */
let memoSrc = null, memoL = null;   // 同じ字を何度も行に割らない(lint の変異は、同じ qa.mjs の字で 200 回あまり呼ぶ)
export function evalSites367a(src, changelog, secUntil, sites) {
  if (memoSrc !== src) { memoSrc = src; memoL = String(src).split('\n'); }
  const L = memoL;
  const S = sites || scanClrow367a(src).sites;
  return S.map((s) => {
    const body = [];
    for (let k = s.cbLine - 1; k < s.line; k++) body.push(L[k]);
    // if の文の続き(bad.push の行)まで
    let k = s.line; if (!/\.push\(/.test(L[s.line - 1].slice(s.col))) { while (k < L.length && !/\.push\(/.test(L[k])) body.push(L[k++]); if (k < L.length) body.push(L[k]); }
    const code = body.join('\n');
    try {
      const bad = [];
      const f = new Function('CLx', 'CL', 'secUntilNext329c', 'bad', 'B', 'why', 'cases', code);
      f(changelog, changelog, secUntil, bad, bad, bad, []);
      return { line: s.line, v: s.v, row: s.row, bad: bad.length };
    } catch (e) { return { line: s.line, v: s.v, row: s.row, err: String(e && e.message || e).slice(0, 80) }; }
  });
}

/** 与えた CHANGELOG の、各所の節の見出しと、行の有る無し(守りが落とすのは、見出しが公開版・行なし)。 */
export function rowState367a(changelog, secUntil, sites) {
  return sites.map((s) => {
    let rx; try { rx = (0, eval)(s.re); } catch (e) { return { line: s.line, err: 're' }; }
    const cb = changelog.search(rx), sec = cb >= 0 ? secUntil(changelog, cb, '\n## ') : '', ls = sec.split('\n');
    const k = ls.findIndex((l) => l.indexOf(s.row) >= 0);
    return { line: s.line, head: ls[0].slice(0, 24), rel: REL_HEAD_RE367A.test(ls[0] || ''), row: k >= 0, guardFails: k < 0 && REL_HEAD_RE367A.test(ls[0] || '') };
  });
}

/** 節の字(qa.mjs の secUntilNext329c と同じ読み —— 自己試験と道具の --check 用)。 */
export function secUntil367a(text, i, seps) {
  if (typeof text !== 'string' || !(i >= 0) || i >= text.length) return '';
  let end = text.length;
  for (const s of (Array.isArray(seps) ? seps : [seps])) {
    let e = -1;
    if (s instanceof RegExp) { const re = new RegExp(s.source, 'g'); re.lastIndex = i + 1; const m = re.exec(text); e = m ? m.index : -1; } else e = text.indexOf(s, i + 1);
    if (e >= 0 && e < end) end = e;
  }
  return text.slice(i, end);
}

// ───── 検査(QA lint.changelogRowGuard367a)の本体 ─────
// 見出しを探す式の読み手から外す塊(式の読み手そのものの塊 —— 自分の式に当たる字を持つ)
export const HEAD_EXEMPT367A = Object.freeze([
  Object.freeze(['// ==== 第351便i の塊(ここから', '// ==== 第351便i の塊(ここまで)====']),
  Object.freeze(['// ==== 第367便a の塊(ここから', '// ==== 第367便a の塊(ここまで)====']),
]);
export const MIN_SITES367A = 111;   // この便の基点の木で数えた型の所の数(統合で、ほかの塊の所が足されて増える —— 減ったら読み手が拾えていない)

// 直す前と後の表(PHYSICS〔第367便a〕に、この字のまま載せる —— 「後」の列は、lint が、いまの木で当てた結果と照らす)
export const OPS367A = Object.freeze([
  Object.freeze({ id: 'now', op: 'いまの CHANGELOG(先頭の公開版の節は v1.49.0)', before: '全部の所で通る(第350便e・g の 2 か所は、行なしの枝 —— 中身を見ていない)', after: '全部の所で通る(行なし 0・守りで落ちる所 0)' }),
  Object.freeze({ id: 'r350', op: '第350便e・g の行から、R の番号の字を消した写し', before: '通る(2 か所とも)', after: '落ちる(2 か所とも)' }),
  Object.freeze({ id: 'delRel', op: '公開版の節から、その所の行を消した写し(所ごとに 1 本)', before: '全部の所で通る', after: '全部の所で落ちる' }),
  Object.freeze({ id: 'delDev', op: '節の見出しを開発中の形(-b999)に替えて、その所の行を消した写し(所ごとに 1 本)', before: '全部の所で通る', after: '全部の所で通る(いまの形のまま)' }),
  Object.freeze({ id: 'reLoose', op: 'tests/qa.mjs の、第350便e の節を探す式を `v1\\.4\\d` に戻した写し', before: '(lint なし)', after: 'lint が落ちる(版が固定の数字でない式 1)' }),
  Object.freeze({ id: 'unguard', op: 'tests/qa.mjs の守りを 1 か所外した写し', before: '(lint なし)', after: 'lint が落ちる(守りの無い所 1)' }),
  Object.freeze({ id: 'outside', op: '節の字を見出しの位置から切らない書き方の所を 1 つ足した写し', before: '(lint なし)', after: 'lint が落ちる(型の外 1)' }),
  Object.freeze({ id: 'apply2', op: '`node tools/qa-clrow-guard.mjs --apply` を 2 回', before: '(道具なし)', after: '2 回目の書き換え 0(冪等)・守りを外した写しに当てると、いまの字に戻る' }),
]);
export const opsTable367a = () => ['| 入力や操作 | 直す前 | 直した後 |', '|---|---|---|'].concat(OPS367A.map((o) => '| ' + o.op + ' | ' + o.before + ' | ' + o.after + ' |')).join('\n');

/** lint の本体。QA = tests/qa.mjs の字・CL = CHANGELOG.md の字。返す res[id] = 表の「後」の列に当たる結果(真なら期待どおり)。 */
export function checkLint367a(QA, CL) {
  const bad = [], cases = [], res = {};
  const S = scanClrow367a(QA), H = scanHeadRe367a(QA, HEAD_EXEMPT367A);
  // (i) 見出しを探す式の版
  for (const z of H.ng) bad.push('(i) 行 ' + z.line + ' の CHANGELOG の見出しを探す式の版が、固定の数字でない(' + z.text.slice(0, 32) + ')');
  if (H.fixed.length < 100) bad.push('(i) 版が固定の式が ' + H.fixed.length + ' か所(読み手が式を拾えていない)');
  cases.push(`(i) 見出しを探す式: 版が固定の数字でない式 ${H.ng.length}・決まった式 ${H.fixed.length} か所`);
  // (ii) 守り
  for (const s of S.unguarded) bad.push('(ii) 行 ' + s.line + ' の CHANGELOG の行の検査(' + s.v + ')に、公開版の節での守りが無い');
  for (const o of S.outside) bad.push('(ii) 行 ' + o.line + ' は型の外(' + o.v + ' —— ' + o.why + ')');
  if (S.sites.length < MIN_SITES367A) bad.push('(ii) 型の所が ' + S.sites.length + '(' + MIN_SITES367A + ' より少ない —— 読み手が拾えていない)');
  const vk = { kz: 0, 'k<便>': 0, ci: 0, other: 0 }; for (const s of S.sites) vk[s.v === 'kz' ? 'kz' : s.v === 'ci' ? 'ci' : /^k\d+[a-z]*$/.test(s.v) ? 'k<便>' : 'other']++;
  cases.push(`(ii) 型の所 ${S.sites.length}(kz ${vk.kz}・k<便> ${vk['k<便>']}・ci ${vk.ci}・ほか ${vk.other})・守りあり ${S.guarded.length}・守りなし ${S.unguarded.length}・型の外 ${S.outside.length}・対象外 ${S.nonTarget.length}`);
  // (iii) いまの CHANGELOG と変異(qa.mjs の所の、節を探す行から if の文までを、写しの CHANGELOG で評価する)
  const rows = rowState367a(CL, secUntil367a, S.sites), now = evalSites367a(QA, CL, secUntil367a, S.sites);
  const nErr = now.filter((e) => e.err).length, nBad = now.filter((e) => e.bad > 0).length, gf = rows.filter((r) => r.guardFails).length, rm = rows.filter((r) => !r.row).length;
  res.now = nErr === 0 && nBad === 0 && gf === 0 && rm === 0;
  if (nErr) bad.push('(iii) いまの CHANGELOG で評価できない所 ' + nErr + '(' + now.filter((e) => e.err).slice(0, 2).map((e) => e.line + ' ' + e.err).join(' , ') + ')');
  if (nBad || gf) bad.push('(iii) いまの CHANGELOG で落ちる所 ' + nBad + '・守りで落ちる所 ' + gf);
  cases.push(`(iii) いまの CHANGELOG: 評価 ${now.length} 所・落ちる所 ${nBad}・行なし ${rm}・守りで落ちる所 ${gf}`);
  let delRel = 0, delDev = 0, eE = 0, nDev = 0;
  for (const s of S.sites) {
    const st = rows.find((r) => r.line === s.line); if (!st) { eE++; continue; }
    // 所の節が、いま開発中の形の時(その便の中で足された所 —— 昇格の前)は、見出しを公開版の形(.0)に替えた写しから、行を消す
    const dev = st.rel ? null : ((String(st.head).match(DEV_HEAD_RE367A) || [])[1] || null);
    if (!st.rel && !dev) { eE++; continue; }
    if (dev) nDev++;
    const CLd0 = CL.split('\n').filter((l) => l.indexOf(s.row) < 0).join('\n');
    const CLd = dev ? CLd0.replace(new RegExp('^## v' + esc(dev) + '-b\\d+(?=[(\\uFF08])', 'm'), '## v' + dev + '.0') : CLd0;
    if (dev && CLd === CLd0) { eE++; continue; }
    const a = evalSites367a(QA, CLd, secUntil367a, [s])[0]; if (a.err) eE++; else if (a.bad > 0) delRel++;
    const ver = dev || (st.head.match(/^## v(\d+\.\d+)\.0/) || [])[1];
    const b = ver ? evalSites367a(QA, CLd.replace('## v' + ver + '.0(', '## v' + ver + '-b999(').replace('## v' + ver + '.0(', '## v' + ver + '-b999('), secUntil367a, [s])[0] : { err: 'ver' };
    if (b.err) eE++; else if (b.bad === 0) delDev++;
  }
  res.delRel = delRel === S.sites.length && eE === 0; res.delDev = delDev === S.sites.length && eE === 0;
  if (!res.delRel) bad.push('(iii) 公開版の節から行を消した写しで落ちる所 ' + delRel + '/' + S.sites.length + '(評価できない ' + eE + ')');
  if (!res.delDev) bad.push('(iii) 開発中の節で行が無い写しで通る所 ' + delDev + '/' + S.sites.length);
  const s350 = S.sites.filter((s) => /^\*\*第350便[eg]\*\*$/.test(s.row));
  const CLr = CL.replace(/(\*\*第350便e\*\*[^\n]*?)R422/, '$1R4xx').replace(/(\*\*第350便g\*\*[^\n]*?)R424/, '$1R4xx');
  const r350 = evalSites367a(QA, CLr, secUntil367a, s350);
  res.r350 = s350.length === 2 && CLr !== CL && r350.every((e) => e.bad > 0);
  if (!res.r350) bad.push('(iii) 第350便e・g の行の R の字を消した写しで、2 か所が落ちない(所 ' + s350.length + '・落ちる ' + r350.filter((e) => e.bad > 0).length + ')');
  // lint そのものの変異
  const L = QA.split('\n');
  const s350e = s350.find((s) => s.row === '**第350便e**');
  const QL = s350e ? (() => { const M = L.slice(); M[s350e.cbLine - 1] = M[s350e.cbLine - 1].replace('v1\\.48(', 'v1\\.4\\d('); return M[s350e.cbLine - 1] === L[s350e.cbLine - 1] ? null : M.join('\n'); })() : null;
  res.reLoose = !!QL && scanHeadRe367a(QL, HEAD_EXEMPT367A).ng.length === H.ng.length + 1 && rowState367a(CL, secUntil367a, scanClrow367a(QL).sites).filter((r) => r.guardFails).length === 1;
  const g0 = S.guarded[0];
  const QU = g0 ? (() => { const M = L.slice(); M[g0.line - 1] = M[g0.line - 1].replace(guardPrefix367a(g0.v, g0.arr), ''); return M.join('\n'); })() : null;
  const SU = QU ? scanClrow367a(QU) : null;
  res.unguard = !!SU && SU.unguarded.length === S.unguarded.length + 1;
  const AP = QU ? applyClrow367a(QU) : null, AP2 = applyClrow367a(QA);
  res.apply2 = !!AP && AP.text === QA && AP.changed.length === 1 && AP2.changed.length === 0 && AP2.text === QA;
  const SNIP = ['    const cb = CLx.search(/^## v1\\.48(?:-b\\d+|\\.0)[((]/m), clg = cb >= 0 ? CLx.slice(0) : \'\', cls = clg.split(\'\\n\');',
    "    const kz = cls.findIndex((l) => l.indexOf('**第999便z**') >= 0), clz = kz >= 0 ? cls[kz] : '';",
    "    if (kz >= 0 && !(kz > 0 && clz.indexOf('R999') >= 0)) bad.push('x');"].join('\n');
  const SO = scanClrow367a(QA + '\n' + SNIP);
  res.outside = SO.outside.length === S.outside.length + 1;
  const sc = [['reLoose', '式を v1\\.4\\d に戻す'], ['unguard', '守りを 1 か所外す'], ['outside', '型の外の書き方を 1 つ足す'], ['apply2', '--apply を 2 回・外した写しに当てる'],
    ['delRel', '公開版の節から行を消す(所ごと)'], ['delDev', '開発中の節で行が無い(所ごと)'], ['r350', '第350便e・g の行の R の字を消す'], ['now', 'いまの CHANGELOG']];
  for (const [id, nm] of sc) if (!res[id] && !['delRel', 'delDev', 'r350', 'now'].includes(id)) bad.push('(iii) 変異「' + nm + '」が期待どおりでない');
  cases.push('(iii) 変異の自己試験 ' + sc.length + ' 種: ' + sc.map(([id, nm]) => nm + ' → ' + (res[id] ? '期待どおり' : 'NG')).join(' / ') + `(行を消した写し: 落ちる ${delRel}/${S.sites.length}・開発中の形で通る ${delDev}/${S.sites.length}・節がいま開発中の形の所 ${nDev})`);
  return { bad, cases, res, sites: S.sites.length };
}

// ───── 文書(QA docs.changelogRowGuard367a)の本体 ─────
const rv = (x) => x.split('').reverse().join(''), cp = (a) => String.fromCodePoint(...a);
export const NOT_SAY367A = ['ためか確', 'たし認確', 'たし示', 'たっ合', 'たっま決', 'るま決', 'たけ導', 'たきで明説', 'たし現再', 'たし致一', 'たっ直', 'たし決解', '束収'].map(rv);
export const NG367A = [cp([0x6dfb, 0x4ed8]), cp([0x5be9, 0x67fb]), cp([0x79c1, 0x4fe1]), cp([0x30ec, 0x30d3, 0x30e5, 0x30fc]), cp([0x53f0, 0x5e33]), cp([0x30d6, 0x30ea, 0x30fc, 0x30d5]), cp([0x4e0b, 0x898b]),
  cp([0x96fb, 0x8377]), cp([0x30af, 0x30fc, 0x30ed, 0x30f3])].concat(['TPGtahC', 'korG', 'inimeG', 'edualC', 'supO', 'tennoS', 'ukiaH', 'elbaF', 'ciporhtnA', 'IAnepO', '-LB'].map(rv));
export const SEC_HEAD367A = '\n〔第367便a — ';
export const SEC_WANT367A = Object.freeze(['R560', '**① 何が抜けていたか。**', '**② 空回りしていた 2 か所。**', '**③ 足した守り。**', '**④ 直す前と後。**', '**⑤ いまの CHANGELOG。**', '**⑥ 道具。**', '**⑦ 戻り止め。**', '**⑧ 変えていないもの。**',
  '111', 'kz', '64', '44', 'ci', '`tools/qa-clrow-guard.mjs`', '`tests/lib-w367a-clrow.mjs`', '`node tools/qa-clrow-guard.mjs --check`', '`node tools/qa-clrow-guard.mjs --apply`', '`lint.changelogRowGuard367a`', '`docs.changelogRowGuard367a`', '`lint.changelogHeadRe351i`',
  '第350便e', '第350便g', '`v1\\.4\\d`', '`v1\\.48`', '守りで落ちる所は 0', '正本の数の葉は、前と同じ']);
export const A452_WANT367A = Object.freeze(['R560', 'SYSTEM_PROMPT には載せない', 'lint.changelogRowGuard367a', 'docs.changelogRowGuard367a', 'tools/qa-clrow-guard.mjs', 'tests/lib-w367a-clrow.mjs', '111']);
export function secOf367a(ph) {
  const t = String(ph || ''), i = t.indexOf(SEC_HEAD367A); if (i < 0) return '';
  const re = /\n〔第\d+便[a-z]* — |\n〔第\d+便 — |\n## /g; re.lastIndex = i + 2; const z = re.exec(t);
  return t.slice(i + 1, z ? z.index : t.length);
}
export function a452Of(spec) { const t = String(spec || ''), i = t.indexOf('\n## 452. 第367便a'); if (i < 0) return ''; const j = t.indexOf('\n## ', i + 5); return t.slice(i + 1, j > i ? j : undefined); }
/** F = { physics, spec, postmerge }・res = checkLint367a の res(表の「後」の列を照らす —— 無ければ見ない)。 */
export function checkDocs367a(F, res = null) {
  const bad = [], cases = [];
  const ph = String(F.physics || ''), sec = secOf367a(ph), iS = ph.indexOf(SEC_HEAD367A), iP = ph.indexOf('\n〔第365便d — '), iT = ph.indexOf('\n〔第328便 — 統括');
  if (!(iS >= 0 && iP >= 0 && iP < iS && iT > iS)) bad.push('④ PHYSICS〔第367便a〕の位置(〔第365便d〕の後・〔第328便 — 統括〕の前)');
  if (iS >= 0 && !(ph.slice(iS - 1, iS + 1) === '\n\n' && ph[iS - 2] !== '\n')) bad.push('④ 節の前の空行が 1 つでない');
  for (const w of SEC_WANT367A) if (sec.indexOf(w) < 0) bad.push('④ PHYSICS〔第367便a〕に「' + w.slice(0, 28) + '」が無い');
  if (sec && sec.indexOf(opsTable367a()) < 0) bad.push('④ PHYSICS〔第367便a〕の直す前と後の表が lib の表と違う');
  if (res) for (const o of OPS367A) if (res[o.id] === false) bad.push('④ 表の行「' + o.op.slice(0, 24) + '」の「後」の列が、いまの木で当てた結果と違う');
  const A = a452Of(F.spec), s = String(F.spec || ''), a451 = s.indexOf('\n## 451. 第365便d'), a452 = s.indexOf('\n## 452. 第367便a');
  if (!(A && a451 >= 0 && a452 > a451)) bad.push('④ AI_SPEC §452(§451 の後)');
  for (const w of A452_WANT367A) if (A.indexOf(w) < 0) bad.push('④ AI_SPEC §452 に「' + w.slice(0, 24) + '」が無い');
  const pm = String(F.postmerge || ''), p0 = pm.indexOf('# ==== 第367便a の塊(ここから)===='), p1 = pm.indexOf('# ==== 第367便a の塊(ここまで)===='), pd = pm.indexOf('# ==== 第365便d の塊(ここまで)===='), pw = pm.indexOf('WAVE_IDS="${POST_MERGE_WAVE_IDS-');
  if (!(pd >= 0 && p0 > pd && p1 > p0 && pw > p1 && /DEFAULT_WAVE_IDS="\$DEFAULT_WAVE_IDS lint\.changelogRowGuard367a docs\.changelogRowGuard367a"/.test(pm.slice(p0, p1)))) bad.push('④ post-merge に第367便a の塊(第365便d の塊の後・WAVE_IDS の行の前・2 鍵)');
  const texts = [['PHYSICS〔第367便a〕', sec.replace(/「[^」]*」/g, '')], ['AI_SPEC §452', A.replace(/「[^」]*」/g, '')]];
  for (const [nm, tx] of texts) {
    for (const w of NOT_SAY367A.concat(NG367A)) if (tx.indexOf(w) >= 0) bad.push('④ ' + nm + ' に書かない語か禁句(' + w.length + ' 字)');
    if (/第\d+報|\bAN\d+|BL-\d+/.test(tx)) bad.push('④ ' + nm + ' に報・回答・宿題の番号');
  }
  cases.push('④ PHYSICS〔第367便a〕(〔第365便d〕の後・〔第328便 — 統括〕の前・空行 1・必須の語 ' + SEC_WANT367A.length + '・直す前と後の表 ' + OPS367A.length + ' 行' + (res ? '(「後」の列をいまの木で照らす)' : '') + ')・AI_SPEC §452(必須の語 ' + A452_WANT367A.length + ')・post-merge の塊・書かない語と禁句と番号');
  return { bad, cases };
}
