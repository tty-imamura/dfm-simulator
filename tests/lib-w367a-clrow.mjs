// 第367便a(統括の検証項目 R560・AI_SPEC §452): 道具の直し —— tests/qa.mjs の CHANGELOG の行の検査(「行が在る時だけ中身を見る」型)に、
// 「節の見出しが公開版(.0)なら、行が無ければ FAIL」の守りを足す道具(tools/qa-clrow-guard.mjs)と、検査(QA lint.changelogRowGuard367a・docs.changelogRowGuard367a)の本体 —— 純関数。
// この lib はファイルを読まない(呼び手が字を渡す)・ネットへ取りに行かない。
// ① scanClrow367a(src): 型の所(if (<名> >= 0 && !( … —— <名> が「CHANGELOG の節を探す式 → 節の字 → 行の並び → findIndex」の鎖で決まる所)を、変数の名に依らずに見付ける。
//    守りの有る所・無い所・鎖が読めない所(型の外)・型の字だが CHANGELOG の行でない所(対象外)に分ける。
// ② applyClrow367a(src): 守りの無い所の `if (` の直後に、守りの字 guardPrefix367a(<名>, <並び>) を足す(1 行の中だけ —— 行の数は変わらない・冪等)。
//    守りの形: `if ((<名> < 0 && /^## v\d+\.\d+\.0[((]/.test(<並び>[0] || '')) || <名> >= 0 && !( …` —— <並び>[0] は節の見出しの行。
//    行が無い(<名> < 0)時は、元の条件の式を評価しない(短絡 —— cls[kz] が undefined でも例外に成らない)。開発中(-bN)の節・節が無い時は、いまの形のまま。
// ③ scanHeadRe367a(src): CHANGELOG の見出しを探す式のうち、版の部分が決まった数字でない物(`v\d+\.\d+`・`v1\.4\d` の様に、数字を \d や字の組で受ける式)を数える。
// ④ evalSites367a(src, changelog, secUntil): 型の所のうち、節を探す式の行から if の文までを切り出して、与えた CHANGELOG の字で評価する(bad に積まれた数)。
export const CLROW_LIB_VERSION = 'w367a-clrow-1';

// 公開版の節の見出し(「## v<数>.<数>.0(」・括弧は全角と半角)を見分ける式の字(守りの字の中に、そのまま入る)
export const REL_HEAD_SRC367A = '/^## v\\d+\\.\\d+\\.0[((]/';
export const REL_HEAD_RE367A = /^## v\d+\.\d+\.0[((]/;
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

/** CHANGELOG の見出しを探す式のうち、版の部分が決まった数字でない所。exempt = [[頭の字, 尻の字], …] の間の行は数えない(式の読み手そのものの塊)。 */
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
export function evalSites367a(src, changelog, secUntil, sites) {
  const L = String(src).split('\n');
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
