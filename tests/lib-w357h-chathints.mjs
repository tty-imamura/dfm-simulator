// 第357便h(統括の検証項目 R528・AI_SPEC §420): 対話の入口の、試しの後の直しの検査の lib(QA ai.chatHints357h の vm の部分)。
//   対象 html を tests/lib-w355h-aichat-validate.mjs の loadApp で vm に読み、アプリの本文の関数(aiPasteRun(false) ほか)をそのまま呼ぶ。
//   見るのは「出来た本の 1 行」の在り無し・字・geoPN の数が出来た本の値と同じこと・取り込む値が前の版と同じこと —— **数は決め打ちしない**(出来た本から読む)。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { loadApp, checkText } from './lib-w355h-aichat-validate.mjs';
import { i18nStrings } from './lib-w357c-chatbuttons.mjs';

export const LIB_VERSION = 'w357h-chathints-lib-5';   // 4 → 5: 前の版との比べ(④)を同じ入力に(前の版の題の文を今の版にも読ませる —— 内蔵の本の宣言が版の間で違っても、取り込みの比べになる)・その変異 2 つ   // 統合の後の直し・枝 g 2: 3 → 4(観測レコードの道の 1 行の後ろに、形を選んだ理由の句 —— 自転の行の有無。題を 4 つに)   // 統合の後の直し 2: 2 → 3(検証・取り込みの後に状態の行と報告の先頭を見える所へ —— aiResultReveal)   // 統合の後の直し: 1 → 2(出来た本の行は報告の先頭・「ページを読めない」の 1 文は手順の段の外の短い段 aiChatUnread)
export const NOTE_JA = 'AIが「ページを読めない」と言ったら、下の「1回で生成するプロンプト」を使う(仕様を全部含むので、ページを読まなくてよい)。';
export const NOTE_EN = 'If the AI says it cannot read the pages, use "One-shot generation prompt" below (it contains the whole specification, so no page needs to be read).';
// 観測レコードの道の 1 行の後ろの句(形を選んだ理由 —— aiResBuiltWhy)。プリセットの道では句が付かない(行は前のまま 1 字も同じ)
export const WHY_G3_JA = ' —— 全部の天体に自転の行が在る';
export const whyG1Ja = (names) => ' —— 自転の行が無い天体: ' + names + ' —— 全部の天体に自転の行が在れば geoPN=3 の形になる';
export const KIND_JA = { records: '観測レコードから組み立てた実単位の本', real: 'プリセットをそのまま —— 実単位の宣言あり', preset: 'プリセットをそのまま —— 実単位ではありません' };

// 題: 内蔵の本の先頭(プリセット・実単位の宣言なし)・内蔵の 🟠 jupiterGalilean(プリセット・実単位の宣言あり)・仕様の例の観測レコード
export function hintCases(app, root) {
  const ev = app.H.evalExpr;
  const p0 = JSON.parse(ev('JSON.stringify(BUILTIN_PRESETS[0])'));
  const jg = JSON.parse(ev('JSON.stringify(BUILTIN_PRESETS.find((p)=>p.id==="jupiterGalilean")||null)'));
  const spec = fs.readFileSync(path.join(root, 'docs/AI_SPEC.md'), 'utf8');
  const i0 = spec.indexOf('## EXAMPLE'), i1 = spec.indexOf('# OUTPUT B', i0);
  const ex = (i0 >= 0 && i1 > i0) ? spec.slice(spec.indexOf('\n', i0) + 1, i1).trim() : '';
  const out = [{ id: 'h1-preset', want: 'preset', text: '```json\n' + JSON.stringify(p0, null, 1) + '\n```' }];
  if (jg) out.push({ id: 'h2-real-preset', want: 'real', text: JSON.stringify(jg) });
  if (ex) out.push({ id: 'h3-records', want: 'records', why: whyG1Ja('Jupiter・Io'), text: 'Here are the records:\n```json\n' + ex + '\n```' });
  if (ex) {   // 同じ例に、2 天体とも自転の行を足した題(自転の行が全部に在る —— geoPN=3 の形)
    const rr = JSON.parse(ex), P = rr.find((x) => x.quantity === 'orbital_period');
    for (const b of ['Jupiter', 'Io']) { const t = rr.find((x) => x.body === b); rr.push(Object.assign({}, t, { quantity: 'rotation_period', value: P.value, unit: 's', note: 'fixture: a rotation row added' })); }
    out.push({ id: 'h4-records-spin', want: 'records', why: WHY_G3_JA, text: '```json\n' + JSON.stringify(rr, null, 1) + '\n```' });
  }
  return out;
}
export function hintOne(app, c) {
  const res = checkText(app, c.text, { steps: 1 });
  let msg = null; try { msg = app.H.evalExpr('HP.aiResultMsgNow357c()'); } catch (e) { /* */ }
  return { id: c.id, want: c.want, whyWant: c.why || '', exit: res.exit, preset: res.preset, heads: res.screen.blocks.map((b) => b.head), msg };
}
// nowSame —— 前の版の題の文を今の版に読ませた結果(④ の版をまたぐ比べはこれと before で見る —— 同じ文を両方の版に読ませる)。既定は now。nDiff —— 版の間で文が違う題の数
export function judgeHints(now, before, html, nowSame = now, nDiff = null) {
  const why = [], cases = [];
  for (const r of now) {
    const g = r.preset && r.preset.physics ? r.preset.physics.geoPN : undefined;
    const line = '出来た本: geoPN=' + g + '(' + KIND_JA[r.want] + ')' + (r.want === 'records' ? r.whyWant : '');   // プリセットの道は句なし(前のまま)
    if (!(r.exit === 0 && g !== undefined)) { why.push('① ' + r.id + ' が受理されない'); continue; }
    const nShow = r.heads.filter((h) => h === line).length;
    if (nShow !== 1) why.push('① ' + r.id + ' の報告に「' + line + '」が 1 つでない(' + nShow + ')');
    else if (r.heads[0] !== line) why.push('① ' + r.id + ' の「' + line + '」が報告の先頭の段でない');
    if (!(r.msg && r.msg.split('\n')[1] === line)) why.push('② ' + r.id + ' の伝える文の 2 行目が「' + line + '」でない');
    cases.push(r.id + ' → ' + line);
  }
  const ja = i18nStrings(html, 'aiChatUnread'), nt = i18nStrings(html, 'aiChatNote');
  if (!(ja.length === 2 && ja[0] === NOTE_JA && ja[1] === NOTE_EN)) why.push('③ 短い段 aiChatUnread の「ページを読めない」の 1 文(ja/en)が無い');
  if (!(nt.length === 2 && nt[0].indexOf(NOTE_JA) < 0 && nt[1].indexOf(NOTE_EN) < 0)) why.push('③ 手順の段(aiChatNote)に「ページを読めない」の 1 文が残っている');
  const iL = String(html).indexOf('id="aiChatLink"'), iU = String(html).indexOf('<p class="note" id="aiChatUnread">' + NOTE_JA + '</p>'), iP = String(html).indexOf('id="aiPasteArea"', iL);
  if (!(iL >= 0 && iU > iL && iP > iU)) why.push('③ 短い段がリンクの後ろ・貼付欄の前に無い(html の ja の字のまま)');
  if ((String(html).match(/\n  aiResBuilt:/g) || []).length !== 2) why.push('③ I18N の aiResBuilt が ja/en の対でない');
  // 検証・取り込みの後に見える所へ運ぶ 1 行(静的 —— 関数の本文と、aiPasteRun の 3 つの終わり〔拒否・検証のみ・取り込む〕で呼ぶ)
  const H0 = String(html), fr = /\nfunction aiResultReveal\(\)\{[\s\S]*?\n\}\n/.exec(H0), pr = /\nfunction aiPasteRun\(save\)\{[\s\S]*?\n\}\n/.exec(H0);
  if (!(fr && /scrollIntoView\(\{block:"nearest"\}\)/.test(fr[0]) && /typeof tg\.scrollIntoView==="function"/.test(fr[0]))) why.push('④b 関数 aiResultReveal(block:"nearest"・無い所で落ちない形)が無い');
  if (!(pr && (pr[0].match(/aiResultReveal\(\);/g) || []).length === 3)) why.push('④b aiPasteRun の 3 つの終わりで aiResultReveal を呼んでいない');
  cases.push('④b 検証・取り込みの後に見える所へ(aiResultReveal・3 か所)');
  cases.push('③ 短い段 aiChatUnread の 1 文 ja/en(手順の段には無い・リンクの後ろ・貼付欄の前)・aiResBuilt の対・出来た本の行は報告の先頭');
  if (before) {
    // 観測レコードの題は、組み立ての形を変える枝(第357便g)が在るので比べない —— プリセットの題だけ(この枝は取り込む値を変えない)
    const pr = nowSame.filter((r) => r.want !== 'records');
    for (const r of pr) { const b = before.find((x) => x.id === r.id); if (!(b && JSON.stringify(b.preset) === JSON.stringify(r.preset))) why.push('④ ' + r.id + ' の取り込む値が前の版と違う'); }
    cases.push('④ 取り込む値: プリセットの ' + pr.length + ' 題は前の版と同じ(観測レコードの題は組み立ての形を変える枝が在るので比べない)—— 同じ入力で比べる(前の版の題の文を今の版にも読ませる' + (nDiff === null ? '' : '・版の間で文が違う題 ' + nDiff) + ')');
  } else cases.push('④ 前の版の html が無い所では、取り込む値の比べは省く');
  return { why, cases };
}
export function runChatHints(root, target, base, opts = {}) {
  const why = [], cases = [];
  const app = loadApp(target);
  if (app.missing.length) return { why: ['アプリの関数が無い: ' + app.missing.join(',')], cases };
  const H = fs.readFileSync(target, 'utf8');
  const cs = hintCases(app, root);
  const now = cs.map((c) => hintOne(app, c));
  let before = null, bcs = null, nowSame = now, nDiff = null;
  if (base && fs.existsSync(base)) { const bapp = loadApp(base); if (!bapp.missing.length) { bcs = hintCases(bapp, root); before = bcs.map((c) => hintOne(bapp, c)); } }
  // 同じ入力: 前の版の題の文を今の版に読ませる(文が今の版の同じ題と 1 字も同じなら、今の版の結果をそのまま使う)。観測レコードの題は ④ で比べないので走らせない
  const sameRun = (a, own, ownRes, ref) => ref.map((c) => {
    const o = own.find((x) => x.id === c.id), r = ownRes.find((x) => x.id === c.id);
    if (o && o.text === c.text && r) return r;
    return c.want === 'records' ? (r || hintOne(a, c)) : hintOne(a, c);
  });
  const nDiffOf = (own, ref) => ref.filter((c) => { const o = own.find((x) => x.id === c.id); return !(o && o.text === c.text); }).length;
  if (before) { nowSame = sameRun(app, cs, now, bcs); nDiff = nDiffOf(cs, bcs); }
  if (now.length !== 4) why.push('題が 4 つでない(' + now.length + ')');
  const J = judgeHints(now, before, H, nowSame, nDiff); why.push(...J.why); cases.push(...J.cases);
  if (opts.mutate !== false) {
    const MUT = [
      ['報告の 1 行を外す', H.replace('  if(r.ok && r.preset) obsReportBlock(aiBuiltLineOf(r), []);', '  void 0;'), /^①/],
      ['伝える文の 1 行を外す', H.replace(' rows.push(aiBuiltLineOf(r)); }', ' }'), /^②/],
      ['形を選んだ理由の句を外す', H.replace('    line+=T("aiResBuiltWhy")(', '    void T("aiResBuiltWhy")('), /^①/],
      ['理由の句をプリセットの道にも付ける', H.replace('  if(r.kind==="records" && r.meta && r.meta.form){', '  if(r.meta && r.meta.form || r.kind!=="records"){ if(!r.meta) r.meta={form:"g3k1"};'), /^①/],
      ['種類の読みを逆に', H.replace('const kd=(r.kind==="records")?', 'const kd=(r.kind!=="records")?'), /^①/],
      ['短い段の 1 文を外す', H.replace('  aiChatUnread:"' + NOTE_JA + '",', '  aiChatUnread:"",'), /^③/],
      ['見える所へ運ぶ 1 行を外す', H.replace('  aiResultReveal();\n  return r;', '  return r;'), /^④b/],
      ['行を報告の最後へ戻す', H.replace('  if(r.ok && r.preset) obsReportBlock(aiBuiltLineOf(r), []);\n', '').replace('  } else setAiStatus(T("pasteKindPreset"),"ok");\n', '  } else setAiStatus(T("pasteKindPreset"),"ok");\n  obsReportBlock(aiBuiltLineOf(r), []);\n'), /^①/],
    ];
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'w357h-mut-')), sc = [];
    try {
      for (const [nm, Hm, re] of MUT) {
        if (Hm === H) { why.push('⑤ 変異「' + nm + '」の種が無い'); sc.push(nm + ' 空振り'); continue; }
        const f = path.join(tmp, 'm.html'); fs.writeFileSync(f, Hm);
        const ma = loadApp(f);
        const hit = judgeHints(hintCases(ma, root).map((c) => hintOne(ma, c)), null, Hm).why.some((w) => re.test(w));
        if (!hit) why.push('⑤ 変異「' + nm + '」で落ちない');
        sc.push(nm + ' → ' + (hit ? '落ちる' : '落ちない'));
      }
    } finally { try { fs.rmSync(tmp, { recursive: true, force: true }); } catch (e) { /* */ } }
    cases.push('⑤ 変異 ' + MUT.length + ': ' + sc.join(' / '));
    // ⑥ 変異: 前の版との比べ(④)が同じ入力で効くこと(前の版の html が在る所だけ —— 走らせるのはプリセットの題だけ)
    //   (a) 取り込みが同じ文の値を変える(stabilizePreset の中でカメラの縮尺を +1)⇒ ④ が落ちる
    //   (b) 内蔵の本の先頭の宣言だけが違う(geoPN の 0 と 1 を入れ替える)⇒ 同じ入力の ④ は通る(版ごとの文で比べると落ちる —— 題が空でないこと)
    if (before) {
      const sc6 = [], tmp6 = fs.mkdtempSync(path.join(os.tmpdir(), 'w357h-mut6-'));
      const pre = (a, list) => list.map((c) => (c.want === 'records' ? now.find((x) => x.id === c.id) : hintOne(a, c)));
      try {
        const HA = H.replace('  const v1=validatePreset(p, XK_INTAKE_OPTS);   // 第327便d(AN545)', '  p.camera.scale+=1; const v1=validatePreset(p, XK_INTAKE_OPTS);   // 第327便d(AN545)');
        if (HA === H) { why.push('⑥ 変異「取り込みが値を変える」の種が無い'); sc6.push('(a) 空振り'); }
        else {
          const f = path.join(tmp6, 'a.html'); fs.writeFileSync(f, HA);
          const ma = loadApp(f), mSame = pre(ma, bcs);
          const hit = judgeHints(now, before, HA, mSame).why.some((w) => /^④ h1-preset の取り込む値が前の版と違う$/.test(w));
          if (!hit) why.push('⑥ 変異「取り込みが値を変える」で ④ が落ちない');
          sc6.push('(a) 取り込みが値を変える → ' + (hit ? '落ちる' : '落ちない'));
        }
        const i0 = H.indexOf('{ id:"gclock",'), mB = i0 >= 0 ? /geoPN:([01]),/.exec(H.slice(i0)) : null;
        const HB = mB ? H.slice(0, i0) + H.slice(i0).replace(mB[0], 'geoPN:' + (1 - Number(mB[1])) + ',') : H;
        if (HB === H) { why.push('⑥ 変異「内蔵の本の先頭の宣言だけが違う」の種が無い'); sc6.push('(b) 空振り'); }
        else {
          // 今の版を「前の版」に、宣言だけを変えた html を「今の版」に置く
          const f = path.join(tmp6, 'b.html'); fs.writeFileSync(f, HB);
          const mb = loadApp(f), mcs = hintCases(mb, root), mOwn = pre(mb, mcs), mSame = sameRun(mb, mcs, mOwn, cs);
          const nd = nDiffOf(mcs, cs), reX = /^④ .*前の版と違う$/;
          const passSame = !judgeHints(mOwn, now, HB, mSame).why.some((w) => reX.test(w));
          const failOwn = judgeHints(mOwn, now, HB).why.some((w) => reX.test(w));
          if (!passSame) why.push('⑥ 変異「内蔵の本の先頭の宣言だけが違う」で、同じ入力の ④ が落ちる');
          if (!(nd > 0 && failOwn)) why.push('⑥ 変異「内蔵の本の先頭の宣言だけが違う」が題の文を変えない(試しが空)');
          sc6.push(`(b) 内蔵の本の先頭の宣言だけが違う(文が違う題 ${nd})→ 同じ入力 ${passSame ? '通る' : '落ちる'}・版ごとの文 ${failOwn ? '落ちる' : '通る'}`);
        }
      } finally { try { fs.rmSync(tmp6, { recursive: true, force: true }); } catch (e) { /* */ } }
      cases.push('⑥ 前の版との比べの変異: ' + sc6.join(' / '));
    }
  }
  return { why, cases };
}
