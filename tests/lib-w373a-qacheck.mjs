// 第373便a(検証項目 R593): QA の behavior.<名>373a の 5 本と docs.records373a が共に使う検査の本体(純関数 —— 呼び手がファイルの字と正本を渡す。html を読まない・ネットへ取りに行かない)。
export const LIB_VERSION = 'w373a-qacheck-lib-1';
export const NAMES = Object.freeze(['wholerot', 'pairk', 'planetk', 'ringhist', 'teleaberr']);
const js = (x) => JSON.stringify(x);
const cut = (o, p) => p.split('/').slice(1).reduce((a, k) => a[k], o);
/** 5 本に共通の検査。o = { name, X(器), J(正本), R338(走り直しの lib), src(器の字), run(作り直し —— { 部: 値 }), canon(正本の同じ部), mut: [道, 門の名][](正本の葉を 1 つずらして落ちる事を見る) } */
export function common({ name, X, J, R338, src, run, canon, imps, inputs = 0, mut }) {
  const bad = [], cases = [], parts = Object.keys(canon);
  // ① 版・来歴・宣言
  if (!(X.HARNESS_VERSION === J.version && new RegExp('^w373a-' + name + '-\\d+$').test(J.version) && J.meta && J.meta.harnessVersion === J.version && J.meta.stage === name && J.meta.recheck && J.meta.recheck.version === R338.LIB_VERSION && J.meta.recheck.unstable === 0 && J.target === X.TARGET && /^v\d+\./.test(J.node || ''))) bad.push('① 版・来歴・Node の版・尺度の走り直しで構造が変わる葉 0');
  for (const [k, v] of [['decl', X.DECL], ['input', X.INPUT], ['formula', X.FORMULA], ['prior', X.PRIOR], ['notClaim', X.NOT_CLAIM]]) if (js(J[k]) !== js(v)) bad.push('① 正本の ' + k + ' が器と違う(器を走らせ直す)');
  cases.push(`① 器 ${X.HARNESS_VERSION}・入力・式の字・幅・元の幅の欄が正本と同じ`);
  // ② 走らせ直し(量ごとの尺度)
  const RC = R338.recheckRun(run, canon, parts), bp = parts.filter((k) => RC.diffs[k].n > 0);
  if (bp.length) bad.push('② 作り直しが正本と違う(' + bp.map((k) => k + ' ' + RC.diffs[k].n + ' 葉・' + RC.diffs[k].first).join('・') + ')');
  if (RC.unstable.length) bad.push('② 尺度の走り直しで構造が変わる葉 ' + RC.unstable.length);
  cases.push(`② 走らせ直して正本と同じ(葉 ${RC.nLeaves}・部 ${parts.join('・')})`);
  // ③ 門と、前の記録との差
  const g = X.gatesOf(J); if (!(js(g) === js(J.gates) && Object.values(g).length > 0 && Object.values(g).every((v) => v === true) && J.ok === true)) bad.push('③ 門(作り直して同じ・全部真): ' + Object.entries(g).filter(([, v]) => !v).map(([k]) => k).join('・'));
  if (!(J.vsPrev && J.vsPrev.nOver === 0 && J.vsPrev.n > 0 && J.mutation && J.mutation.falls !== false)) bad.push('③ 前の記録との差・器の中の変異');
  cases.push(`③ 門 ${Object.keys(g).length} が全部真(前の記録との差が幅の内・器の中の変異が落ちる)`);
  // ④ 呼ぶだけ
  const im = [...src.matchAll(/from '\.\/([^']+)'/g)].map((m) => m[1]).sort();
  if (!(js(im) === js([...imps, 'lib-w272e-provenance.mjs', 'lib-w338c-recheck.mjs', 'lib-w373a-records.mjs', `lib-w373a-${name}prev.mjs`].sort()) && !/loadHtml|index\.html|Math\.random|\bfetch\(|child_process/.test(src) && J.meta.inputs.length === inputs && (inputs > 0 || !/readFileSync/.test(src)))) bad.push('④ 呼ぶだけ(import・html を読まない・乱数なし・入力のファイル ' + inputs + ')');
  cases.push('④ import ' + im.length + ' 本・html を読まない・入力のファイル ' + inputs);
  // ⑤ 変異(正本の葉を 1 つずらす → 作り直しの照らしで落ちる・門の名が在れば門でも落ちる)
  const sc = []; for (const [p, d, gate] of mut) {
    const K = JSON.parse(js(J)), ks = p.split('/').slice(1), o = ks.slice(0, -1).reduce((a, k) => a[k], K); o[ks.at(-1)] = typeof d === 'function' ? d(o[ks.at(-1)]) : o[ks.at(-1)] * (1 + d);
    const hit = gate ? X.gatesOf(K)[gate] === false : R338.recheckTree(cut(RC.base, p), cut(RC.sigma, p), cut(K, p)).n > 0; if (!hit) bad.push('⑤ 変異 ' + p + ' で落ちない'); sc.push(p + ' → ' + (hit ? '落ちる' : '落ちない'));
  }
  cases.push('⑤ 変異 ' + mut.length + ' 種: ' + sc.join(' / ')); return { bad, cases, RC };
}
export const report = (title, r) => `**${title}**(第373便a・R593 —— html を読まない・診断だけ): ${r.cases.join(' / ')}` + (r.bad.length ? ` / **違反 ${r.bad.length} 件**: ${r.bad.slice(0, 8).join(' , ')}` : '');

/** 文書と配線の検査。F = { ph, rt, gi, pm, ul }(PHYSICS・段の表・.gitignore・post-merge・終了コードの一覧の字)・J = { 名: 正本 } */
export function docsCheck(F, J, { NOT_SAY, NG }) {
  const bad = [], cases = [], i0 = F.ph.indexOf('\n〔第373便a — '), iT = F.ph.indexOf('\n〔第372便 — '), i7 = F.ph.indexOf('\n## 7. 論文 ↔ シミュレータ 対応表〔第146便〕');
  if (!(i0 >= 0 && iT >= 0 && iT < i0 && i7 > i0)) bad.push('① PHYSICS〔第373便a〕が無いか、〔第372便〕の束ねの節の前か、「## 7. 論文 ↔」の後ろ');
  const rest = i0 >= 0 ? F.ph.slice(i0 + 1) : '', e = /\n〔第\d+便[a-z0-9]* — |\n## /.exec(rest), sec = e ? rest.slice(0, e.index) : rest, f = (x, d) => x.toFixed(d).replace('-', '−');
  const t = (n) => J.planetk.table.find((r) => r.name === n), M = J.ringhist.m.MG1925, T = J.teleaberr, W = [
    ...NAMES.flatMap((n) => ['`tests/exp-w373a-' + n + '.mjs`', '`tests/out/' + n + '-w373a.json`', '`' + n + '-373a`', '`behavior.' + n + '373a`']), '`docs.records373a`', 'R593', '4000 配置', J.wholerot.residues.inst['p2 自転も回す'].split(' / ')[0].replace(/e-(\d+)$/, (_, d) => '×10⁻' + [...d].map((c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).join('')),
    f(J.pairk.table.equalSym4, 4), f(J.pairk.table.equalRecv, 4), f(J.pairk.table.pulsarShapeRecv, 4), f(t('水星').kNow, 4), f(t('水星').kPN, 4), f(t('水星').daKm, 4), f(t('木星').dk, 4), f(t('木星').daKm, 4),
    f(M.N_emit, 4), f(M.N_held, 4), '0.230 ± 0.005', f(M.q_grid['0'][2], 1), f(M.q_grid['0'][3], 1), f(M.q_held, 3), f(T.first['irr|2'].image.K[0], 4), f(T.first['mean|2'].image.K[0], 4), f(T.first['mean|3'].image.K[0], 4), '速さの一次の形', '1 回で切り替わる置き方', 'もう見ていた数', '文献の値・原典は未照合', '独立の裏づけではない', '開いている問い'];
  if (i0 >= 0) for (const w of W) if (!sec.includes(w)) bad.push('① PHYSICS〔第373便a〕に「' + w + '」が無い');
  cases.push('① 節の位置・正本の数の印字と必須の語 ' + W.length);
  const block = (tx, a, b, prev) => { const p = tx.indexOf(a), q = tx.indexOf(b); return p >= 0 && q > p && tx.indexOf(prev) >= 0 && tx.indexOf(prev) < p ? tx.slice(p, q) : ''; };
  const rt = block(F.rt, '// ==== 第373便a の塊(ここから)====', '// ==== 第373便a の塊(ここまで)====', '// ==== 第370便f の塊(ここまで)===='), gi = block(F.gi, '# ==== 第373便a の塊(ここから)====', '# ==== 第373便a の塊(ここまで)====', '# ==== 第370便f の塊(ここまで)===='), pm = block(F.pm, '# ==== 第373便a の塊(ここから)====', '# ==== 第373便a の塊(ここまで)====', '# ==== 第372便h の塊(ここまで)====');
  for (const n of NAMES) { if (!rt.includes(`S('${n}-373a', 'node tests/exp-w373a-${n}.mjs', ['tests/out/${n}-w373a.json']`)) bad.push('② 段の行 ' + n); if (!gi.includes(`\n!tests/out/${n}-w373a.json\n`)) bad.push('② .gitignore の例外 ' + n); if (!pm.includes(`behavior.${n}373a`)) bad.push('② post-merge ' + n); if (!F.ul.includes(`'exp-w373a-${n}.mjs': 'one'`)) bad.push('② 終了コードの一覧 ' + n); }
  if (!pm.includes('docs.records373a')) bad.push('② post-merge docs.records373a');
  cases.push('② 段の行・.gitignore の例外・post-merge・終了コードの一覧(5 本ずつ)');
  const tx = sec.replace(/「[^」]*」/g, ''); for (const w of NOT_SAY.concat(NG)) if (tx.includes(w)) bad.push('③ 節に書かない語(' + w.length + ' 字)');
  if (new RegExp('第\\d+' + String.fromCharCode(0x5831) + '|\\bAN\\d+|\\bBL-\\d+|' + String.fromCharCode(0x88c1, 0x5b9a) + ' ?\\d+|\\bKC-\\d+|/(?:home|tmp)/').test(tx)) bad.push('③ 節に内側の番号か道');
  cases.push('③ 書かない語・内側の番号と道'); return { bad, cases, sec };
}
