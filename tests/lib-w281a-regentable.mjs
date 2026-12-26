// 第281便a(原仮定者の裁定(第71報)・AN16 採用・統括の検証項目 R71)— **正本の再生成表**(chain の段と正本の対応)。
//
// ■ 何を持つか
//   統括の chain(正本を作り直す一連の走行)の**段**ごとに:
//     key(段の名前)・cmd(実行する器と引数)・env(器が要る環境変数)・outs(書く正本)・
//     sec(**実測の所要秒** —— secSource が出所)・alwaysRun(毎回走らせる常時群)・
//     role('current' | 'history')・after(meta.inputs[] に出ない読み込み —— 例: charon が calaudit を読む)
//   を 1 行に持つ。`tools/regen-plan.mjs` がこの表と正本の meta(inputs[]・code[]・scope)から
//   「再生成 / 再利用(領域一致)/ 履歴 / 常時」を判定し、依存順の実行計画を出す。
//   `lint.regenScope` が「lint.provenanceMeta の CANON がすべてこの表の outs に載っている」「alwaysRun の段は
//   計画で省略されない」「履歴の正本はどの現行の段の入力にもなっていない」を照合する。
//
// ■ 所要秒の出所(**予想ではなく実測**)
//   'w280-chain' … 第280便の統括 chain(4 本並列・同じ容器)の各段の開始〜終了の差(scratch の chain ログ)。
//   'w281a-chain' … 第281便a の再生成(Chromium 1 本 + node 1 本)の各段の差。
//   'w272b-wallSec' … 正本 charon-w272b.json の列ごとの `wallSec`(実測)を、新しい既定列の集合で足した値。
//   'w282a-branch' … 第282便a の枝で器を 1 回走らせた実測(fmigration は正本の meta.wallSec の前後の和)。
//   'w282c-run' … 第282便c の器の単独走行(正本の elapsedS —— Node だけ・Chromium なし)。
//   'w283a-branch' … 第283便a の枝で器を 1 回走らせた実測(正本の elapsedS —— Node だけ・他の枝と同じ容器で並走)。
//   'w283c-run' … 第283便c の器の単独走行(正本の elapsedSec —— Node の vm + 判定器の --tp-copy〔Chromium〕)。
//   'w284a-branch' … 第284便a の枝で器を走らせた実測(正本の elapsedS —— 1 回目 3808.5・2 回目 3067.7 を採る。Node だけ・子プロセス 3 本・他の枝と同じ容器で並走〔負荷平均 12〜34〕)。
//   'w284e-branch' … 第284便e の枝で器を 1 回走らせた実測(正本の elapsedS —— tpsign は正本が基点の世代で判定器を --only で走らせた値)。
//   'w285a-branch' … 第285便a の枝で器を走らせた実測(正本の elapsedS —— contact285 は判定器なし・clusterScan は子プロセス 2 本・他の枝と同じ容器で並走)。
//   'w285b-branch' … 第285便b の枝で器を 1 回走らせた実測(正本の elapsedS 681.6 —— Node だけ・他の枝と同じ容器で並走〔負荷平均 30 前後〕)。
//   'w285d-branch' … 第285便d の枝で器を走らせた実測(正本の elapsedS —— Chromium 1 本・1 步も走らせない生成器)。
//   'w286a-branch' … 第286便a の枝で器を走らせた実測(正本の elapsedS —— jeans286 は Node だけ・clusterScan286 は子プロセス 2 本・他の 5 枝と同じ容器で並走)。
//   'w287a-branch' … 第287便a の枝で器を走らせた実測(正本の elapsedS 157.9 —— Node だけ・子プロセス 2 本・負荷平均 1 未満の容器。他の 5 枝と並走した 1 回目は 559.1)。
//   'w287c-branch' … 第287便c の枝で器を走らせた実測(正本の elapsedS 71.5〜109.2 —— Node だけ・geo3 の再走〔Chromium〕と同じ容器で並走)。
//   'w288d-branch' … 第288便d の枝で器を走らせた実測(正本の elapsedS 0.5〜1 —— Node だけ・1 步もエンジンを走らせない・他の 5 枝と同じ容器で並走)。
//   'w289d-branch' … 第289便d の枝で器を走らせた実測(正本の elapsedS 0.4 —— Node だけ・1 步もエンジンを積分しない・他の 5 枝と同じ容器で並走)。
//   'w289a-branch' … 第289便a の枝で器を走らせた実測(正本の elapsedS 1.3〜1.6 —— Node だけ・エンジンは固定した 3 体で 1 步と光線 2 本だけ・他の 5 枝と同じ容器で並走)。
//   'w289c-branch' … 第289便c の枝で器を走らせた実測(正本の elapsedS —— reldrag289 は Node の純関数だけ〔0.3 秒〕・nearfar289 は Node の headless〔1.1 秒〕・他の枝と同じ容器で並走)。
//   'w289b-branch' … 第289便b の枝で器を走らせた実測(正本の elapsedS 9.1 —— Node だけ・他の 5 枝と同じ容器で並走)。
//   'w290c-branch' … 第290便c の枝で器を走らせた実測(正本の elapsedS 4.2 —— Node の headless だけ・Chromium なし・他の枝と同じ容器で並走)。
//   'w290e-branch' … 第290便e の枝で器を 1 回走らせた実測(正本の elapsedS 170.6 —— Node の headless 1 本・他の枝と同じ容器で並走)。
//   'w291d-branch' … 第291便d の枝で器を走らせた実測(正本の elapsedS 2.5〜2.7 —— Node の headless 1 本・Chromium なし・他の枝と同じ容器で並走)。
//   'w292a-branch' … 第292便a の枝で器を走らせた実測(正本の elapsedS 1.5 —— Node だけ・正本を読むだけ・1 步も走らせない・他の枝と同じ容器で並走)。
//   'w292c-branch' … 第292便c の枝で器を走らせた実測(正本の elapsedS 952.5 —— Node の headless・子プロセス 3 本・Chromium なし・他の枝と同じ容器で並走〔負荷平均 1〜3。負荷平均 6〜9 の 1 回目は 1482.7〕)。
//   'w292d-branch' … 第292便d の枝で器を走らせた実測(正本の elapsedS 約 85 —— Node の headless 1 本・Chromium なし・他の 3 枝と同じ容器で並走)。
//   'w293c-branch' … 第293便c の枝で器を走らせた実測(正本の elapsedS 60.7〜106.0 —— Node の headless 1 本・Chromium なし・他の枝と同じ容器で並走)。
//   'w295b-branch' … 第295便b の枝で器を走らせた実測(正本の elapsedS —— Node の headless 1 本・Chromium なし・他の枝と同じ容器で並走)。
//   'w296b-branch' … 第296便b の枝で器を走らせた実測(正本の elapsedS —— Node の headless・子プロセス 3 本・Chromium なし・他の枝と同じ容器で並走)。
//   'w297a-branch' … 第297便a の枝で器を段ごとに走らせた実測の和(Node の headless 1 本ずつ・Chromium なし・他の 3 枝と同じ容器で並走 —— 段 galaxy が最長)。
//   'w297b-branch' … 第297便b の枝で器を走らせた実測(正本の elapsedS —— Node の headless・子プロセス 3 本・Chromium なし・他の枝と同じ容器で並走)。
//   'w298b-branch' … 第298便b の枝で器を段ごとに走らせた実測の和(Node の headless 1 本ずつ・段 3 つを並走・Chromium なし・他の枝と同じ容器で並走 —— 段 fit が最長)。
//   'w298e-branch' … 第298便e の枝で器(版 w298b-refit-2)を段ごとに走らせた実測の和(Node の headless 4 本 —— scan / fitaps / scanwide+qprobe / limit+fitmonth を並走・Chromium なし・他の枝と同じ容器で並走)。
//   'w299a-branch' … 第299便a の枝で器(timestd の版 w299a-timestd-2)を 1 回走らせた実測(正本の meta.wallSec 347.3 —— Node の headless 1 本・Chromium なし・他の枝の器と同じ容器で並走〔負荷平均 3 超〕)。
//   'w299b-branch' … 第299便b の枝で器(版 w299b-synodic-1)を段ごとに走らせた実測の和(Node の headless 3 本 —— long / longh2 / scan+sun3d+fit+aps を並走・Chromium なし・他の 3 枝と同じ容器で並走〔負荷平均 6〜14〕—— 段 long が最長 4793 s。単独なら約 1/4〜1/5 —— 推定)。
//
// ■ 第282便e(原仮定者の裁定(第72報)・統括の検証項目 R82)
//   ・段ごとに `volatilePaths`({正本: [JSON Pointer…]})—— 安定 hash で除く欄(**実行時刻・壁時計の所要だけ**)。
//     宣言の無い正本は**除外なし**。表の外で作られる JSON 入力は `EXTERNAL_VOLATILE` に置く。
//   ・計画の各段に `cause`(どの入力・式・受理規則で無効化されたか)を 1 列足す。領域の不一致の内訳は、
//     刻印時の html(`meta.targetSha256` と sha が同じ基点 html —— `--base`)があるときだけ引ける。
//   ・領域 hash と安定 hash は**刻印の版で**照合する(旧版の刻印は旧版で引き直す)。
//
// ■ 第283便e(原仮定者の裁定(第73報)AN29・統括の検証項目 R88)—— **非物理 meta の除外・随伴ファイル・鎖の機械生成**
//   ・calaudit の除外 Pointer に**非物理の同一性 meta**(`V_CALAUDIT_META` —— 対象 html の名前と sha の写し 4 か所・
//     引用した ❄️ 正本の sha・分割先 diag の sha とバイト数・分割前後のバイト数)を足した。実パスは 53aaa64 → 8b05232 の
//     calaudit の実際の再走(既存 140 本 1 bit 不変の便)で**変わった欄の全部**から、実行時刻・所要と同一性 meta だけを取った
//     (物理欄は 1 つも除いていない —— `lint.stableHashPaths` ②)。
//   ・分割先 `calaudit-w249-diag.json` は sha を除いた代わりに**随伴ファイル**(`STABLE_COMPANIONS`)として別の行で
//     安定 hash を刻む(除く Pointer は `/when`・`/carriedOverFrom` だけ —— 中身〔移した診断〕は残る)。
//   ・段が**書く**ファイルを `merges`(`--merge` で正本へ書き戻す段: dt3・kf0 → calaudit の 2 ファイル)まで含めて持つ
//     (`writesOf`)。読む段は**書く段のすべて**の後に置く(`tableDeps`)。第282便の統合で起きた順序の型(d0audit・bgbudget を
//     入力より先・kf0ledger を nslockledger の再走の後に走らせない)は `tableDepsAudit`(表の after の推移閉包が正本の入力の
//     書き手を覆うか)と `checkOrder`(実際に走った列の照合)で検出する。
//   ・`buildChain` / `chainShell`: 計画(regen/always/recheck)と依存の閉包から、依存順の波と並列レーンのシェルを出す
//     (済み印で再開・rc≠0 で止まる・ログ名 `<波>-<段>.log`)。閉包で入った後段は**上流が走った後に自分の判定を引き直す**
//     (`--gate` —— 自分の対象・コード・入力〔安定 hash〕が一致すれば再利用)。`tools/regen-chain.mjs` が CLI。
//
// ■ 第284便f(原仮定者の裁定(第74報)⑥「まだ時間が長いので改善する・並列実行を検討する」・統括の検証項目 R94)—— **並列化の規約**
//   ・**ready queue**: 鎖のランナー(`chainShell`)は波全体の完了を待たない。依存(鎖の中)が済んだ段から、優先度(自分から下流の端までの
//     実測秒の最長路 —— `chainPriority`)の順に空きレーンへ入れる。波の番号はログ名 `<波>-<段>.log` と表示にだけ残す。
//   ・**書込排他**: 書くファイル(`writesOf` = outs + merges)が重なる段は同時に走らせない(ランナーは排他の鍵・表は after の全順序 ——
//     `tableDepsAudit` ②・模擬 `simulateReadyQueue`・実走の時系列 `checkTimeline`)。outs の外を書く段は `touches` に書き、
//     ほぼ全段が読むファイル(beta/index.html —— samplestatus)を書く段は `exclusive:true`(レーンを全部取る = 単独で走る)。
//   ・**共有 worker 予算**: 段の `workers`(既定 1)ぶんのレーンを取る。段の中で並列に走る器(較正走行の分割 tools/calaudit-split.mjs は
//     分割数)は workers に分割数を書く —— 再生成のレーン × 段の中の並列 × QA を重ねない(QA は鎖の外・鎖の後に 1 本)。
//   ・**済み印の契約**(`chainContracts`・版 CHAIN_CONTRACT_VERSION): policy(表の版・段・mode・cmd・env の名前・書くファイル・workers)・
//     code(cmd の器と正本の meta.code[] の現行 sha)・input(計画の対象 html の sha と鎖の中の上流の契約)の sha256。**同じ契約の
//     済み印だけ**を再開で済みと見なす(違う印は .stale へ退けて走らせ直す)。便をまたぐ済み印は契約が違うので自動で無効になる。
//   ・**刻印の Pointer ≠ 今の宣言 → regen**(AN43 —— `planRegen` の入力の照合。`--gate` も同じ判定を引く)。
//   ・**較正走行の分割**: `--shard-*`(tests/exp-w249b-calaudit.mjs)と tools/calaudit-split.mjs。分割した正本が直列と**ビット同一**
//     (安定 hash 一致・除外 Pointer の外の差 0 —— tests/exp-w284f-splitcheck.mjs)であることを実測した段だけ cmd を分割にする
//     (同一でなければ採らない)。cmd には器の名前(`--harness tests/exp-w249b-calaudit.mjs`)を残す(samplestatus・families が cmd の
//     器の名前で段を引く)。
//
// ■ しないこと: 走らせない・判定しない(表と、表を読む計画の純関数だけ)。
import fs from 'node:fs';
import crypto from 'node:crypto';
import { scopeHash, stableMatches, stableInputOk, STABLE_VERSION, stableJsonSha, stableValueSha, canonJson, parseTopLevel, closureOf, SCOPE_STOP, normalizeScope, stopSetOf,
  SCOPE_TOOLING, toolStampOnly, DATA_REGISTRIES, textRegistriesOf } from './lib-w281a-scope.mjs';   // 第318便a(AN427 ⑤): 道具の照合・刻印の版の登録簿
import { HTML_STAGE_ORDER, HTML_STAGE_VERSION } from './lib-w288f-htmlstage.mjs';   // 第288便f(AN90): 集約段の断片の順序
// ==== 第325便a の塊(ここから)====
import { htmlPhysCheck as w325aHtmlPhysCheck, readLedger as w325aReadLedger } from './lib-w325a-htmlphys.mjs';   // 第325便a(R284): html の物理の部分(最上位では呼ばない —— 循環 import)
// ==== 第325便a の塊(ここまで)====
// ==== 第327便c の塊(ここから)====
import { scopeMigrate327c as w327cScopeMigrate, SCOPE_MIGRATE_VERSION_327C as W327C_MIGRATE_VERSION, SCOPE_VERSION as W327C_SCOPE_VERSION } from './lib-w281a-scope.mjs';   // 第327便c(R297): 領域の版の移行(一回きり)
// ==== 第327便c の塊(ここまで)====
// ==== 第330便c の塊(ここから)====
import { toolStampRecheck as w330cToolRecheck, TOOL_CHECK_VERSION_330C as W330C_TOOLCHECK_VERSION } from './lib-w281a-scope.mjs';   // 第330便c(R309): 道具の照合は lint と同じ関数(対象が html でない刻印の領域も引き直す)
import { physKeysGuard330c as w330cPhysKeysGuard, PHYSKEYS_GUARD_VERSION_330C as W330C_PHYSKEYS_VERSION } from './lib-w330c-toolguard.mjs';   // 第330便c(AN584): physics の鍵の集合の守り(最上位では呼ばない —— 循環 import)
import { pathsInputCheck337f as w337fPathsCheck, JSONREAD_VERSION_337F as W337F_JSONREAD_VERSION } from './lib-w337f-jsonread.mjs';   // 第337便f(AN702・R342): 入力の指紋を読む部分(JSON の経路)に絞る
// ==== 第330便c の塊(ここまで)====

// ■ 第284便c(原仮定者の裁定(第74報)⑥・AN33・AN43・統括の検証項目 R93)
//   ・常時の dt3 段を `--h4-exceptions --merge`(h/4 は例外の登録簿の本だけ)・kf0 段を `--kf0-h4-exceptions`(h/4 は登録簿の kf0 の本だけ)へ。
//     所要秒は第284便c の枝の実測(一時ファイルへ走らせた同じ段 —— secSource 'w284c-run')。
//   ・**AN43**: 計画(`planRegen` —— 鎖の `--gate` も同じ関数)は、入力の**刻印の安定 hash の Pointer 宣言・方式の版が今の宣言と違えば**
//     (入力のバイト sha が刻印と同じでも)その段を regen にする。随伴ファイルの行も同じ(`stampedDeclDrift`)。
//     第283便e の `lint.stableHashPaths` ⑤ は「旧宣言 ⊊ 今の宣言」を**照合の上では**通す(刻印の Pointer で照合するので除きすぎにならない)が、
//     再生成の計画では「今の宣言で刻み直す」ために走らせ直す(`an43Probe` —— QA `lint.regenChain` (g))。
// ■ 第285便f(原仮定者の裁定(第75報)AN52・AN53・統括の検証項目〔較正走行の窓〕)
//   ・**AN53**: html 全体を刻む段(正本の meta.target が beta/index.html で、完全な領域の宣言が無い段)に `after:['samplestatus']` を足した
//     (`W285F_AFTER_SAMPLESTATUS`)。samplestatus は beta/index.html の生成領域を**書く**ので、その前に html 全体を刻んだ段は
//     samplestatus の後で必ず刻印が古くなる。**足さないもの**: samplestatus の上流(after の閉包 —— calaudit・dt3・kf0・charonwin)と、
//     samplestatus が読む正本の書き手(循環を作らない: 物理入力 → 測定 → 状態表 → html 全体)。`tableDepsAudit` に
//     「samplestatus より先に走りうる html 全体の段」の検出(`beforeSamplestatus`)を足した(`--audit`・自己試験 (n))。
//   ・**AN52**: calaudit の `budgetHit` を `wallNearBudget`(壁時計近接の診断)へ改名し、壁時計・時刻の欄(wallNearBudget・diag の
//     h2Store/h4Store の generatedAt・carriedFrom・wallSec・rateStepsPerSec)を除外 Pointer に**版つきで**足した(`VOLATILE_DECL` ——
//     宣言の版と Pointer の指紋。宣言の語彙の方式の版は tests/lib-w281a-scope.mjs の `STABLE_DECL_VERSION`)。
//     `complete`・`resourceExceeded`・`stoppedBy`・窓充足は**除外しない**(停止状態は物理の記録)。
// ■ 第286便f(統括の検証項目〔再生成表の after 検査〕): 第285便の統合で「obscompare の after に pn1」の注記が取りこぼされ、check-order が順序違反を出した。
//   `tableDepsAudit` に **「器が読む正本の書き手が after の推移閉包に無い」を静的に検査する項**(`missingAfter`)を足した: 各段の cmd が名指しする
//   器(tests/*.mjs・tools/*.mjs)と、その器が `from './x.mjs'` で読む同じ木の module(推移 —— 再生成表そのもの lib-w281a-regentable.mjs は除く)の本文から
//   `tests/out/*.json` の名指しを拾い(注釈は除く)、その正本を書く現行の段が after の閉包に無ければ欠落とする。同じ器を使う段の出力・import した器の自分の
//   出力は「書き」とみなす。前回の世代を読む循環の読み・文言の中の言及は `STATIC_READ_DECL` に**理由つきで宣言**する(宣言が実態に合わなくなったら `staleReadDecl`)。
//   現行の表で出た欠落 1 件(galaxydiag ← sparc)は after に足した。自己試験 (o)・QA `lint.regenChain` (o)。
// ■ 第287便f(原仮定者の裁定(第77報)AN69・統括の検証項目 R112): **済み印の契約を入力の安定 hash へ・html を書く段の宣言と検査**
//   ・済み印の契約(版 w287f-chaincontract-2)= 静的な部分(policy・code)+ 段を入れる直前に引く**入力の安定 hash**(`chainInputSpecs`・`inputDigest`・
//     `tools/regen-chain.mjs --digest`)。上流の意味的出力が同じなら読み手の印は生きる(第286便の鎖 7〜8 の空回りの再現と解消 —— 自己試験 (p))。
//   ・html を書く段に `htmlRegions`(生成領域の名 —— obscompare・assessed〔htmlWriteMode:'check'〕・samplestatus)を宣言し、書く段を
//     obscompare → assessed → samplestatus の全順序に並べた。`tableDepsAudit` の `html`(`htmlTailAudit`)が宣言と器の本文・領域の印・
//     書く段の順序・after 欠落・領域の閉包の重なり・依存の循環を検査する(自己試験 (q))。検査で見つけた欠落 2 型を表で直した:
//     families の領域が SAMPLE_STATUS を読む → after に samplestatus / meta を刻まない d68three・confirm4 が html の本文を読む → obscompare の after に。
//     順序で直せない読み(pn1 の領域の閉包が OBS_COMPARE_* に掛かる —— obscompare が pn1 を読む)は `HTML_REGION_READ_DECL` に理由つきで宣言。
//   ・families の `touches`(docs/FAMILIES.md)を足した(outs の外に書くファイル —— 入力の並びから除く)。
// ■ 第288便f(原仮定者の裁定(第78報)AN90・統括の検証項目 R118): **一時出力の集約**(版 w288f-regentable-9)
//   ・html を書く段(obscompare → samplestatus)は鎖の中(REGEN_HTML_STAGE —— chainShell が $REGEN_LOG/html を入れる)で html を直に書かず、
//     領域 1 つぶんの断片を置く(tests/lib-w288f-htmlstage.mjs)。集約段 'htmlagg'(tools/regen-html-aggregate.mjs —— 常時群・単独)が
//     samplestatus の後で**1 回だけ** beta/index.html を置き換える(断片が合わなければ何も書かずに rc 1)。中断した鎖の半分だけ新しい html を
//     完成扱いしない。変数が無いとき(手で器を回すとき)は従来どおり直に書く。
//   ・samplestatus の後に置いていた段(after に samplestatus —— AN53 の html 全体を刻む 27 段・families 等)は集約段の後へ(after に htmlagg)。
//     集約段が書く段と読む段の間に入るので、27 段の刻印の方式(html 全体の sha)は変えずに「書いた後の html を読む」順序が保てる。
//   ・`htmlTailAudit` に ⑦ 書く段の直書き(鎖で書く段は writeHtmlStaged を使う)・⑧ 集約段(1 段・常時群・全ての書く段の下流・html 全体を読む
//     下流の段の上流・断片の順序 = 書く段の全順序)を足した。自己試験 (r) が「中断 → 再開で html が 1 回だけ書かれる」を stub の鎖で確かめる。
//   ・chainShell は冒頭で $REGEN_LOG/env.json に Node と Chromium の版を記録する(AN90 —— 1 ulp の切り分け用・版は固定しない)。
//   ・`HTML_REGION_READ_DECL` から pn1 → obs-compare を外した(AN90 —— 読込依存が無いことを lint.pn1RegionDecl・自己試験 (q6)(q6b) で機械検査してから)。
// ■ 第310便c(統括の検証項目 R224・運用の正本 追記 28 ⑤): **同じ md を書く 2 段の順**(版 w310c-regentable-10)
//   ・段 kf0ledger-old(tests/exp-w274a-kf0ledger.mjs)と kf0ledger(tests/exp-w275a-kf0ledger.mjs)は、どちらも outs の外の
//     docs/KF0_LEDGER.md を書く(正本 JSON は別)。表に順が無く、第309便の鎖で同じ時刻に始まって旧の生成器が後に終わり、
//     旧の版の md が残った(前便までは順が偶然よかった)。md を読む QA は今の版(kf0ledger-w275a.json)と照合する。
//   ・処置(**依存 —— 新を後**): kf0ledger の after に 'kf0ledger-old' を足し、2 段の `touches` に md を宣言した。器は変えない
//     (器の code の sha が動かない —— 正本の再生成を呼ばない)。
//   ・`tableDepsAudit` に **touches を含めた書き手の全順序**(`touchUnordered` —— outs・merges・touches のどれかで同じファイルを書く
//     現行の段どうしが after の推移閉包で全順序か)を足した(②は outs + merges だけを見ていた —— touches の重なりは見えなかった)。
//     書込排他の鍵(`writesOf` = outs + merges —— 済み印の契約の policy の writes)は変えない(順で排他する)。自己試験 (s)。
// ■ 第311便c(統括の検証項目 R228 —— 第112報 P1): **予約つきの ready queue・実測の見積り・レーンの見直し**(版 w311c-regentable-11)
//   ・ready queue に予約(EASY backfill —— `readyPick`・規則の版 READY_QUEUE_RULE)を入れた。模擬 `simulateReadyQueue`(既定 rule 'easy')と
//     `chainShell` の bash(EST = 見積り〔ms〕・T0 = 入れた時刻・REGEN_RESERVE=0 で旧の規則)が同じ規則。自己試験 `readyQueueProbe311`(QA lint.readyQueue311)。
//   ・見積り `sec` を前回の鎖の実測で上書きするファイル tests/data-w311c-regensec.json(`tools/regen-chain.mjs --calibrate`)—— 表の本文は書き換えない。
//   ・obscompare・samplestatus の exclusive を外した(鎖の中では一時出力だけを書き html を置き換えない —— `laneReview311`)。htmlagg は exclusive のまま。
export const REGEN_TABLE_VERSION = 'w311c-regentable-11';

// ---- 第282便e: 安定 hash の除外 Pointer(実パスは 8b05232 の正本で確かめた —— `lint.stableHashPaths` が毎回照合)
const META_RUN = ['/meta/generatedAt', '/meta/inputs/*/mtime', '/meta/code/*/mtime'];
// 第312便c(AN400・R232): h/4 の影の記録(正本の h4Carry —— tests/lib-w311c-h4carry.mjs の SHADOW_VOLATILE と同じ並び。QA lint.h4Carry311 が照合)の
//   前の正本の時刻と sha(走らせるたびに変わる —— 比べた相手の同一性 meta)。転記を当てた 4 器の正本の volatilePaths に足す
export const V_H4_SHADOW = ['/h4Carry/prev/generatedAt', '/h4Carry/prev/targetSha256', '/h4Carry/prev/fileSha256'];
const V_CALAUDIT = ['/meta/when', '/fourValues/current/when', '/diagnosticsSplit/carriedOverFrom',
  '/presets/*/run/wallSec', '/presets/*/run/timeBudget/*/wallSec', '/presets/*/run/timeBudget/*/rateStepsPerSec',
  '/presets/*/run/stopRule/wallSec', '/presets/*/run/stopRule/rateStepsPerSec',
  '/presets/*/run/stopRuleStages/*/wallSec', '/presets/*/run/stopRuleStages/*/rateStepsPerSec',
  // 第285便f(AN52): 旧 budgetHit の改名(wallSec ≥ 0.9×budgetSec —— 壁時計近接の診断。停止状態は stopRule.stoppedBy・complete に残す)
  '/presets/*/run/timeBudget/*/wallNearBudget',
  // 第283便c で dt/8 を常時から外した(明示診断だけ)ので、常時の正本に dtEighth は無い —— Pointer は宣言から外す(統合時)
  // 第324便c(R281・第323便d の見つけたこと): **h/2 の転記の来歴**(V_CALAUDIT_H2P —— 下の宣言)
  ];
// ==== 第324便c の塊(ここから)====
// 第324便c(統括の検証項目 R281 —— 第323便の統括の手順で決めたこと「h/2 の転記の来歴を calaudit の揮発の欄へ(読み手 12 段・3830 s を転記に)」):
//   鎖の dt3 は同じ鎖の ① が置いた h/2 を転記する(H2_REUSE_RULE —— 同一便)ので、転記した本の **来歴**(転記の元の走行の時刻 generatedAt・
//   html の sha targetSha256・元の壁時計 wallSec —— presets[].run の h2Reuse・dtHalf と段の並び timeBudget[]・stopRuleStages[] の reusedFrom)と
//   集計の **転記の秒の和** /h2Reuse/reusedSec が**鎖を回すたびに変わる**(物理の値は 1 bit も動かなくても判定器の安定 hash が動き、読み手 12 段が regen)。
//   **来歴だけを除く** —— h/2 の実測値・刻み・停止の判定・転記の可否(reused・reason・diff・contractSha・hSig・stable)・skippedBy は残す。
//   段の並び(timeBudget・stopRuleStages)の `*` は h/4 の段の同じ形の来歴(時刻・html の sha)にも当たる(来歴だけ —— 値は残す)。
//   語彙の拡張は**この正本の宣言だけ**(VOLATILE_DECL の runtimeKeys〔reusedSec —— 壁時計の秒の和〕・provenanceParents〔reusedFrom —— 物理の欄の下でも
//   転記の元の同一性 meta の写しなら非物理 meta の鍵を許す〕・optional〔転記の無い走行〔--no-h2-reuse の明示診断〕では当たらない Pointer〕)——
//   tests/lib-w281a-scope.mjs の語彙(STABLE_DECL_VERSION)は変えない(他の正本の宣言と指紋〔tests/lib-w323b-quick.mjs の physSha〕を動かさない)。
export const V_CALAUDIT_H2P = ['/presets/*/run/h2Reuse/reusedFrom', '/presets/*/run/dtHalf/reusedFrom', '/presets/*/run/timeBudget/*/reusedFrom', '/presets/*/run/stopRuleStages/*/reusedFrom']
  .flatMap((b) => ['generatedAt', 'targetSha256', 'wallSec'].map((k) => b + '/' + k)).concat(['/h2Reuse/reusedSec']);
V_CALAUDIT.push(...V_CALAUDIT_H2P);
// ==== 第324便c の塊(ここまで)====
/**
 * 第283便e(AN29): calaudit の**非物理の同一性 meta**(`STABLE_META_KEYS` の鍵だけ —— 値の型は QA が照合)。
 * html を 1 字変えて calaudit を走らせ直すと、物理が 1 bit も動かなくても次が変わる(53aaa64 → 8b05232 の実測):
 * 対象 html の sha の写し 4 か所・引用した ❄️ 正本〔charon-w272b〕のファイル sha・分割先 diag の sha(diag の `when` が
 * 変わるため)・分割前後のバイト数(壁時計の桁数で変わる)。`/meta/target` は値が変わらないが、対象の名前は同一性の
 * meta なので同じ群に置く。分割先の中身は随伴ファイルの行で見る(`STABLE_COMPANIONS`)。
 */
export const V_CALAUDIT_META = ['/meta/target', '/meta/targetSha256', '/mergeKey/targetSha256', '/fourValues/current/targetSha256',
  '/kf0Runs/charonCitation/citedTargetSha256', '/kf0Runs/charonCitation/fileSha256',
  '/diagnosticsSplit/sha256', '/diagnosticsSplit/bytes', '/diagnosticsSplit/bytesBeforeSplit', '/diagnosticsSplit/bytesAfterSplit'];
/** 第283便e: 分割先 diag の意味 hash(除くのは生成時刻と持ち越し時刻だけ —— 53aaa64 → 8b05232 の再走で変わった欄の全部)。 */
// 第285便f(AN52): dt/2・dt/4 の転記元(h2Store/h4Store)の壁時計・時刻(新しく走らせた段の記録と、前回の diag の時刻の写し)。
//   h の生の走行の署名 hSig・契約・run の物理欄・stopRule の complete/stoppedBy/resourceExceeded・窓充足は**除かない**
const V_STORE_WALL = ['h2Store', 'h4Store'].flatMap((k) => ['/' + k + '/carriedFrom', '/' + k + '/entries/*/generatedAt',
  '/' + k + '/entries/*/run/wallSec', '/' + k + '/entries/*/run/rateStepsPerSec',
  '/' + k + '/entries/*/run/timeBudget/wallSec', '/' + k + '/entries/*/run/timeBudget/rateStepsPerSec', '/' + k + '/entries/*/run/timeBudget/wallNearBudget',
  '/' + k + '/entries/*/run/stopRule/wallSec', '/' + k + '/entries/*/run/stopRule/rateStepsPerSec']);
// 第324便c(R281): 置き場の行の **html の sha**(h2Store・h4Store の entries[].targetSha256 —— その行を測った走行の html の写し・来歴)。新しい便の鎖の ① が測った行は
//   その便の html の sha を持つので、物理が同じでも随伴 diag の安定 hash が便ごとに動いた(第323便の正本と枝の 1 回目の走行の差は 21 行のこの欄だけ)。
//   転記の可否の判定(同一便 —— H2_REUSE_RULE)は器が生のファイルで読む(安定 hash の除外は読み手の照合だけに効く)
export const V_CALAUDIT_DIAG_STOREP = ['/h2Store/entries/*/targetSha256', '/h4Store/entries/*/targetSha256'];
const V_CALAUDIT_DIAG = ['/when', '/carriedOverFrom'].concat(V_STORE_WALL, V_CALAUDIT_DIAG_STOREP);
// ==== 第340便c の塊(ここから)====
// 第340便c(統括の検証項目 R358・決断事項 AN770・BL-091 —— 鎖 2・鎖 3 が毎回 52 分かかる元): **常時群の転記の来歴の欄を安定 hash の除外へ**。
//   第339便の鎖 1(9e1aebc)・鎖 2(b5e5064)・鎖 3(0f1a201)と第337便の鎖 1・2(c0e0e40・c416a9c)の calaudit と diag を、今の宣言(w324c-vcal-3・w324c-vdiag-3)で
//   除いた後に葉ごとに比べた。違ったのは**転記の来歴の欄だけ**(h/2・h/4 を今回走らせたか前回の置き場から転記したか —— 物理の値の葉の差は 0):
//   頂の h2Reuse/h4Reuse の fresh・reused・refused(本の ID の並び)/ presets[].run の h2Reuse・h4Reuse の reused・reason・diff・reusedFrom /
//   dtHalf・dtQuarter・stopRuleStages[]・timeBudget[] の reusedFrom・skippedBy(timeBudget は reused も)/ diag の h2Store の freshThisRun・reusedThisRun。
//   **除外は具体の Pointer の許可の一覧**で宣言する(統括の裁定 —— 「最後の鍵の名前の語彙」を広げない: 同じ名前〔reused・reason・diff〕の物理の欄まで除かない)。
//   `*` は配列と決まった容器(presets・timeBudget・stopRuleStages)だけ。値の型は Pointer ごとの種類(PROV_KINDS_340C)で `lint.stableHashPaths` ② が照合する。
//   **残すもの**: h/2・h/4 の実測値(dtHalf・dtQuarter の数の欄)・契約(contractSha)・h の署名(hSig)・安定の部(stable)・停止の判定・置き場の行(entries)の中身。
//   転記の可否の判定そのもの(同一便・契約)は器が生のファイルで読む —— 安定 hash の除外は読み手の照合(門と済み印の契約)だけに効く。
//   第324便c の宣言(V_CALAUDIT_H2P —— reusedFrom の 3 つの葉)は残す(reusedFrom の丸ごとの Pointer が包むので hash は同じ —— 世代の記録として)。
export const PROV_VERSION_340C = 'w340c-prov-1';
/** 来歴の欄の値の種類(lint.stableHashPaths ② の型の照合 —— 種類ごとに 1 行)。 */
export const PROV_KINDS_340C = Object.freeze({
  idList: '本の ID(文字列)の並び',
  refusedList: '{ id, reason, diff? } の並び(転記しなかった本と理由)',
  bool: '真偽値(転記したか)',
  reasonOrNull: '文字列か null(転記しなかった理由の名)',
  strList: '文字列の並び(契約の違った鍵の名)',
  refOrNull: 'null か 転記の元の同一性の写し(generatedAt・targetSha256・contractSha・wallSec の部分集合)',
  skippedBy: "'reuse' で始まる文字列(転記で走らせなかった印)",
  count: '非負の整数(今回走らせた本・転記した本の数)',
});
const PROV_REF_KEYS_340C = ['generatedAt', 'targetSha256', 'contractSha', 'wallSec'];
/** 種類 kind の値として正しいか。 */
export function provenanceValueOk340c(kind, v) {
  const str = (x) => typeof x === 'string' && x.length > 0;
  switch (kind) {
    case 'idList': return Array.isArray(v) && v.every(str);
    case 'refusedList': return Array.isArray(v) && v.every((z) => z && typeof z === 'object' && !Array.isArray(z) && str(z.id) && str(z.reason) && (z.diff === undefined || (Array.isArray(z.diff) && z.diff.every(str))));
    case 'bool': return typeof v === 'boolean';
    case 'reasonOrNull': return v === null || str(v);
    case 'strList': return Array.isArray(v) && v.every(str);
    case 'refOrNull': return v === null || (!!v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).length > 0 && Object.keys(v).every((k) => PROV_REF_KEYS_340C.includes(k)));
    case 'skippedBy': return typeof v === 'string' && /^reuse/.test(v);
    case 'count': return Number.isInteger(v) && v >= 0;
    default: return false;
  }
}
const PR340 = (ptr, kind) => Object.freeze({ ptr, kind });
/** calaudit の来歴の Pointer(実物の差に出た欄だけ —— 第339便の鎖 1〜3・第337便の鎖 1〜2)。 */
export const V_CALAUDIT_PROV340C = Object.freeze([
  ...['h2Reuse', 'h4Reuse'].flatMap((k) => [PR340('/' + k + '/fresh', 'idList'), PR340('/' + k + '/reused', 'idList'), PR340('/' + k + '/refused', 'refusedList')]),
  ...['h2Reuse', 'h4Reuse'].flatMap((k) => [PR340('/presets/*/run/' + k + '/reused', 'bool'), PR340('/presets/*/run/' + k + '/reason', 'reasonOrNull'),
    PR340('/presets/*/run/' + k + '/diff', 'strList'), PR340('/presets/*/run/' + k + '/reusedFrom', 'refOrNull')]),
  ...['dtHalf', 'dtQuarter'].flatMap((k) => [PR340('/presets/*/run/' + k + '/reusedFrom', 'refOrNull'), PR340('/presets/*/run/' + k + '/skippedBy', 'skippedBy')]),
  PR340('/presets/*/run/stopRuleStages/*/reusedFrom', 'refOrNull'), PR340('/presets/*/run/stopRuleStages/*/skippedBy', 'skippedBy'),
  PR340('/presets/*/run/timeBudget/*/reused', 'bool'), PR340('/presets/*/run/timeBudget/*/reusedFrom', 'refOrNull'), PR340('/presets/*/run/timeBudget/*/skippedBy', 'skippedBy'),
]);
/** diag の来歴の Pointer(h2Store の今回の数 —— h4Store は実物の差に出ていない)。 */
export const V_CALAUDIT_DIAG_PROV340C = Object.freeze([PR340('/h2Store/freshThisRun', 'count'), PR340('/h2Store/reusedThisRun', 'count')]);
/** `*` を当ててよい容器(配列と決まった容器 —— 正本ごと)。lint.provenanceExclude340c が今の正本で配列か照合する。 */
export const PROV_STAR_CONTAINERS_340C = Object.freeze({ 'tests/out/calaudit-w249.json': ['presets', 'timeBudget', 'stopRuleStages'], 'tests/out/calaudit-w249-diag.json': [] });
V_CALAUDIT.push(...V_CALAUDIT_PROV340C.map((z) => z.ptr));
V_CALAUDIT_DIAG.push(...V_CALAUDIT_DIAG_PROV340C.map((z) => z.ptr));
/** 正本 file の来歴の Pointer の許可の一覧(Pointer → 種類)。無ければ空。 */
export function provenancePathsOf340c(file) {
  const L = file === 'tests/out/calaudit-w249.json' ? V_CALAUDIT_PROV340C : file === 'tests/out/calaudit-w249-diag.json' ? V_CALAUDIT_DIAG_PROV340C : [];
  return Object.fromEntries(L.map((z) => [z.ptr, z.kind]));
}
// ==== 第340便c の塊(ここまで)====
/**
 * 第285便f(原仮定者の裁定(第75報)AN52): **除外 Pointer の宣言の版**(正本ごと)。`fp` は宣言した Pointer の並び(sort)の sha256 の先頭 16 桁 ——
 * Pointer を足し引きしたら版と fp を上げる(`lint.stableHashPaths` ⑦ が照合)。`renamed` は改名した欄(新 → 旧)で、改名前の世代の正本
 * (鎖で再生成する前)では旧名の位置に当たることを ② が許す。履歴は `history`。
 */
export const VOLATILE_DECL = {
  // 第324便c(R281): w285f-vcal-2 → w324c-vcal-3(h/2 の転記の来歴 V_CALAUDIT_H2P —— 語彙の拡張はこの正本だけ: runtimeKeys・provenanceParents・optional)
  // 第340便c(R358・AN770): w324c-vcal-3 → w340c-vcal-4(転記の来歴の欄 V_CALAUDIT_PROV340C —— 具体の Pointer の許可の一覧 provenancePaths・世代で当たらない走行があるので optional)
  'tests/out/calaudit-w249.json': { version: 'w340c-vcal-4', since: '第340便c(R358・AN770)', fp: '870255262afcad86',
    added: V_CALAUDIT_PROV340C.map((z) => z.ptr), renamed: { wallNearBudget: 'budgetHit' },
    runtimeKeys: ['reusedSec'], provenanceParents: ['reusedFrom'],
    provenancePaths: provenancePathsOf340c('tests/out/calaudit-w249.json'),
    optional: V_CALAUDIT_H2P.concat(V_CALAUDIT_PROV340C.map((z) => z.ptr)),
    history: [{ version: 'w283e-vcal-1', since: '第282便e・第283便e(AN29)', note: '実行時刻・壁時計・非物理の同一性 meta(budgetHit は未宣言 —— 第284便f の分割照合で見つかった)' },
      { version: 'w285f-vcal-2', since: '第285便f(AN52)', fp: 'afc6f3285acdc4bf', note: '壁時計近接の診断 wallNearBudget(旧 budgetHit)を足した' },
      { version: 'w324c-vcal-3', since: '第324便c(R281)', fp: '53a87bd8d16a3e37', added: V_CALAUDIT_H2P.slice(), note: 'h/2 の転記の来歴(reusedFrom の generatedAt・targetSha256・wallSec と /h2Reuse/reusedSec)を足した' }] },
  // 第324便c(R281): w285f-vdiag-2 → w324c-vdiag-3(置き場の行の html の sha V_CALAUDIT_DIAG_STOREP)
  // 第340便c(R358・AN770): w324c-vdiag-3 → w340c-vdiag-4(h2Store の今回の数 freshThisRun・reusedThisRun —— 具体の Pointer の許可の一覧)
  'tests/out/calaudit-w249-diag.json': { version: 'w340c-vdiag-4', since: '第340便c(R358・AN770)', fp: '3b58b6e2c3fdf89b',
    added: V_CALAUDIT_DIAG_PROV340C.map((z) => z.ptr), renamed: { wallNearBudget: 'budgetHit' },
    provenancePaths: provenancePathsOf340c('tests/out/calaudit-w249-diag.json'),
    optional: V_CALAUDIT_DIAG_PROV340C.map((z) => z.ptr),
    history: [{ version: 'w283e-vdiag-1', since: '第283便e', note: '/when・/carriedOverFrom だけ(h2Store/h4Store の壁時計と時刻は未宣言)' },
      { version: 'w285f-vdiag-2', since: '第285便f(AN52)', fp: '2461f5b121a2fc1c', note: 'h2Store/h4Store の壁時計と時刻(V_STORE_WALL)を足した' },
      { version: 'w324c-vdiag-3', since: '第324便c(R281)', fp: 'a1a6237c37d2e7ed', added: V_CALAUDIT_DIAG_STOREP.slice(), note: '置き場の行の html の sha(V_CALAUDIT_DIAG_STOREP)を足した' }] },
};
/** 第340便c: 宣言の版 v の Pointer の指紋(今の版なら fp・過去の版なら history の fp —— 世代つきの照合)。無ければ null。 */
export function volatileDeclFpOf340c(file, v) {
  const d = VOLATILE_DECL[file];
  if (!d) return null;
  if (d.version === v) return d.fp;
  const h = (d.history || []).find((z) => z.version === v);
  return h && h.fp ? h.fp : null;
}
/** 宣言した Pointer の並びの指紋(sort して改行で連ねた sha256 の先頭 16 桁)。 */
export function volatileDeclFp(file) {
  return crypto.createHash('sha256').update(volatilePathsOf(file).slice().sort().join('\n')).digest('hex').slice(0, 16);
}

/**
 * 第283便e: **随伴ファイル**(ある正本の安定 hash がその sha を除いているとき、中身の変化を別の行で見るファイル)。
 * `stableInputs` が入力の行の次に随伴ファイルの行を足す。
 */
export const STABLE_COMPANIONS = { 'tests/out/calaudit-w249.json': ['tests/out/calaudit-w249-diag.json'] };
export function companionsOf(file) { return (STABLE_COMPANIONS[file] || []).slice(); }

const S = (key, cmd, outs, sec, o) => Object.assign({ key, cmd, outs, sec, secSource: 'w280-chain',
  alwaysRun: false, role: 'current', after: [], env: {}, volatilePaths: {} }, o || {});
// 第283便b: 表の外にあった履歴の器(退役 7 本を名指しする —— 再生成しない・実測の所要なし)
const RH = (key, cmd, outs) => S('h283b-' + key, cmd, outs, 0, { role: 'history', secSource: '履歴(第283便b で登録 —— 走らせない)',
  note: '第283便b(第73報④・R84): 退役の本を名指しする過去の器。**再生成しない**(計画は常に「履歴」)' });

/** 段の表(並びは第280便の chain の順 —— 計画は依存で並べ直す)。 */
export const REGEN_STEPS = [
  S('obsintake', 'node tests/exp-w263c-obsintake.mjs', ['tests/out/obsintake-w263c.json'], 0, { after: ['calaudit', 'solarsigma'] }),
  S('recordid', 'node tests/exp-w270b-recordid.mjs', ['tests/out/recordid-w270b.json'], 1),
  S('corrections', 'node tests/exp-w272e-corrections.mjs', ['tests/out/corrections-w272e.json'], 0),
  S('bh90', 'node tests/exp-w269c-bh90.mjs', ['tests/out/bh90-w269c.json'], 20),
  // 第286便f(原仮定者の裁定(第76報)AN57): 🩺 psrJ1946DFM を f=1 へ移した —— この器は第270便c(AD9)の採用レコードを**旧則(f≈2)の 🩺 🪀 🩹**で
  //   4 段(h/1〜h/8・20 近点窓)と共同根の探索で測る記録で、f=1 の 🩺(同方向1周が観測の約 33 倍)には当たらない。**履歴**(再生成しない —— 正本は第285便の鎖の走行のまま)
  S('j1946adopt', 'node tests/exp-w270c-j1946adopt.mjs', ['tests/out/j1946adopt-w270c.json'], 149, { secSource: 'w281a-chain', role: 'history',
    note: '第286便f(AN57): 🩺 の f=1 で旧則(f≈2)の採用記録は履歴 —— **再生成しない**(計画は常に「履歴」)。旧 🩺 の宣言は tests/fixtures/retired-w286f.json の superseded' }),
  S('nslock', 'node tests/exp-w272c-nslock.mjs', ['tests/out/nslock-w272c.json'], 688, { secSource: 'w281a-chain' }),
  S('plutostates', 'node tests/exp-w277a-plutostates.mjs', ['tests/out/plutostates-w277a.json'], 1),
  // ---- 常時群(calaudit 系と署名の後段): 領域が一致しても**毎回走らせる**
  // 第284便f(R94): ① 通常走行は**プリセット分割**(2 分割 —— 重い 4 本は 2 本ずつ別の分割へ)。分割した ①・dt3・kf0 の鎖で作った正本が
  //   直列の鎖の正本(2a4af53)と、物理欄を含めて一致することを第284便f で実測(除外 Pointer・測定コードの sha・壁時計から作る未宣言の欄
  //   〔budgetHit・diag の h4Store の壁時計と時刻〕の外の差 0 —— tests/data-w284f-calsplit.json)。静かな容器で ① 1411 s(各本の壁時計の和 2629 s)。
  //   重い本は 1 段 500〜830 s・壁時計の資源上限 900 s —— **容器が他の走行で混んでいるときは分割しても資源上限に当たりうる**(workers = 分割数)
  S('calaudit', 'node tools/calaudit-split.mjs --k 2 --harness tests/exp-w249b-calaudit.mjs --', ['tests/out/calaudit-w249.json', 'tests/out/calaudit-w249-diag.json'], 3724, { alwaysRun: true, workers: 2,
    volatilePaths: { 'tests/out/calaudit-w249.json': V_CALAUDIT.concat(V_CALAUDIT_META), 'tests/out/calaudit-w249-diag.json': V_CALAUDIT_DIAG } }),
  // 第283便c(原仮定者の裁定(第73報)⑤・統括の検証項目 R86 (ii)(iii)): 常時の dt3 段から `--dt8-registry` を外した(h/8 は明示診断の
  //   入口だけ —— `--dt8-registry` 単独)。dt/4 は前回の正本の同じ契約の h4 を転記する(`--no-h4-reuse` で切る)。
  //   **sec は旧値(第280便の chain の実測 —— dt/8 込み)のまま**:再測定するまで書き換えない(dt/8 の段の和は第282便の正本で 544 s)
  // 第283便e: dt3・kf0 は --merge で calaudit の 2 ファイルを書き戻す(merges —— 読む段はこの 2 段の後に置く)
  // 第284便f(R94): dt3・kf0 は**プリセット分割**(2 分割・tools/calaudit-split.mjs)。直列と分割の正本の同一性は第284便f で実測(dt3 472→313 s・kf0 89→60 s・安定 hash 一致・除外 Pointer の外の差 0)。統合時に第284便c の旗(--h4-exceptions / --kf0-h4-exceptions)と合成した
  // 第284便c(原仮定者の裁定(第74報)⑥・AN33・R93): **dt/4 を常時から外した** —— 3 段は例外の登録簿(tests/lib-w283c-calstages.mjs の
  //   H4_EXCEPTIONS)の main の本だけ(`--h4-exceptions`)。登録表の全本の 3 段は明示診断(`--dt4-registry --merge` 単独 —— 鎖に入れない)。
  //   dt/2 は同一便の再走で転記(H2_REUSE_RULE —— ① 通常走行が直前に同じ html で h/2 を置くので、この段の h/2 は転記になる)。
  //   sec は第284便c の枝の実測(一時ファイルへの同じ段 —— 4 コアを他の枝と共有した容器): dt3 112 s(例外 3 本・h/2 は直前の ① から転記・
  //   h/4 は新規〔契約の版を上げたので初回は再取得〕)/ kf0 171 s(5 本の h・h/2 と ❄️ の h/4 をすべて新規 —— --no-h2-reuse --no-h4-reuse。
  //   同一便の再走で h/2 を転記した走行は 139 s)
  S('dt3', 'node tools/calaudit-split.mjs --k 2 --harness tests/exp-w249b-calaudit.mjs -- --h4-exceptions --merge', [], 112, { alwaysRun: true, after: ['calaudit'], secSource: 'w284c-run',
    merges: ['tests/out/calaudit-w249.json', 'tests/out/calaudit-w249-diag.json'], workers: 2,   // 第284便f: プリセット 2 分割(統合時に c の旗と合成)
    note: '第284便c: h/4 は例外の登録簿の本だけ(--h4-exceptions)・同一契約の h4 は転記・h/2 は同一便の再走で転記。旧 --dt3-registry(登録表の全本)は明示診断 --dt4-registry' }),
  S('kf0', 'node tools/calaudit-split.mjs --k 2 --harness tests/exp-w249b-calaudit.mjs -- --kf0-runs --kf0-only --kf0-h4-exceptions --only jupiterGalilean,venusReal,marsMoonsReal,plutoCharonReal,neptuneReal --merge', ['tests/out/kf0-w259d.json'], 171, { alwaysRun: true, after: ['dt3'], secSource: 'w284c-run',
    merges: ['tests/out/calaudit-w249.json', 'tests/out/calaudit-w249-diag.json'], workers: 2,   // 第284便f: プリセット 2 分割(統合時に c の旗と合成)
    note: '第284便c: kF0 の診断コピーの h/4 は例外の登録簿の kf0 の本(plutoCharonReal)だけ(--kf0-h4-exceptions)。5 本すべての h/4 は明示診断 --kf0-dt3。'
      + '第290便b: ❄️ は退役して母集団の外 —— `--only` に名前が残っても job にならない(引数は分割の同一性の実測記録 tests/data-w284f-calsplit.json と同じに保つ)' }),
  S('solarsigma', 'node tests/exp-w262d-solarsigma.mjs', ['tests/out/solarsigma-w262d.json'], 0, { alwaysRun: true, after: ['kf0'] }),
  // 第286便 統合(統括): 📡 D68 の 3 段(第268便a・h/h2/h4・T=10698.816)。QA docs.threeStageD68 ⑥ / docs.d68Decomp が calaudit の門の値・
  //   d68-w280e の再現とビットで突き合わせる正本なのに表に無く、cLight 真値化(第286便b)で 1e-9 動いた値が古いまま残った → 常時群に
  //   (meta を刻まない旧形式の器 —— 計画は毎回 regen。所要は実測で埋める)
  S('d68three', 'node tests/exp-w268a-d68.mjs', ['tests/out/d68-w268a.json'], 900, { secSource: 'w286-estimate', alwaysRun: true, after: ['kf0'],
    note: '第268便a の 3 段(旧形式・meta なし)。docs.threeStageD68 ⑥ と docs.d68Decomp の再現の照合先' }),
  S('stoprule', 'node tests/exp-w270a-stoprule.mjs', ['tests/out/stoprule-w270a.json'], 0, { alwaysRun: true, after: ['kf0'] }),
  S('issues', 'node tests/exp-w272a-issues.mjs', ['tests/out/issues-w272a.json'], 0, { alwaysRun: true, after: ['kf0', 'solarsigma', 'charon-h', 'charon-h2', 'charon-h4', 'nslock'] }),
  // 第287便f(AN69): 器は --check が無いと beta/index.html の生成領域 assessed-table を書く(鎖では --check —— html を読むだけ)。
  //   html を書きうる段として領域を宣言し(htmlWriteMode:'check')、html を書く段の列 obscompare → assessed → samplestatus に並べる
  S('assessed', 'node tests/exp-w273c-assessedtable.mjs --check', ['tests/out/assessed-w273c.json'], 1, { alwaysRun: true, after: ['kf0', 'obscompare'],
    htmlRegions: ['assessed-table'], htmlWriteMode: 'check' }),
  // 第283便e: calaudit-w249.json を読む(meta.inputs)—— 書く段(calaudit・dt3・kf0)の最後の kf0 の後
  S('d0audit', 'node tests/exp-w275b-d0audit.mjs', ['tests/out/d0audit-w275b.json'], 21, { after: ['kf0'] }),
  // ---- ❄️ 対照系列(第281便a: 現行列 C0/C1/C3/C5/C6/S・h4 は C0/C1/C6 だけ・履歴列 C2/C4/C7 は再生成しない)
  S('charon-h', 'node tests/exp-w272b-charon.mjs --stage h', ['tests/out/charon-w272b.json'], 677, { secSource: 'w281a-chain', after: ['kf0'], group: 'charon' }),
  S('charon-h2', 'node tests/exp-w272b-charon.mjs --stage h2', ['tests/out/charon-w272b.json'], 1407, { secSource: 'w272b-wallSec', after: ['charon-h'], group: 'charon' }),
  S('charon-h4', 'node tests/exp-w272b-charon.mjs --stage h4', ['tests/out/charon-w272b.json'], 700, { secSource: 'w272b-wallSec', after: ['charon-h2'], group: 'charon' }),
  S('charon-history', 'node tests/exp-w281a-charonsplit.mjs --rev 53aaa64', ['tests/out/charon-history-w272b.json'], 0, { role: 'history', secSource: 'w281a-chain',
    note: '履歴列は 1 度だけ転記した。**再生成しない**(計画は常に「履歴」)' }),
  // ❄️ D₀ 系列は履歴へ(D₀ の規則が変わるときだけ再走 —— 計画は「履歴」)
  S('charond0', 'node tests/exp-w272b-charon.mjs --stage h --D0 rule && node tests/exp-w272b-charon.mjs --stage h2 --D0 rule && node tests/exp-w272b-charon.mjs --stage h4 --D0 rule',
    ['tests/out/charond0-w275b.json'], 1402, { role: 'history', after: ['kf0'],
      note: 'D₀ の規則(tests/lib-w275b-dsplit.mjs)が変わるときだけ再走する(第281便a)' }),
  S('charonk', 'node tests/exp-w273b-charonk.mjs', ['tests/out/charonk-w273b.json'], 979, { secSource: 'w281a-chain', after: ['kf0'] }),
  // ε 系列は h 段だけ(h2/h4 は領域が同じなら「転記」で残る —— 器の併合規則)
  S('charoneps-h', 'node tests/exp-w272b-charon.mjs --stage h --eps rule', ['tests/out/charoneps-w276b.json'], 212, { secSource: 'w281a-chain', after: ['kf0'],
    volatilePaths: { 'tests/out/charoneps-w276b.json': META_RUN.concat(['/columns/*/h/wallSec', '/columns/*/h2/wallSec', '/columns/*/h4/wallSec']) },
    note: '第281便a: 既定は h 段だけ。領域が変わったときは h2/h4 も走らせる(計画が charoneps-h2/h4 を足す)' }),
  S('charoneps-h2', 'node tests/exp-w272b-charon.mjs --stage h2 --eps rule', ['tests/out/charoneps-w276b.json'], 430, { secSource: 'w272b-wallSec', after: ['charoneps-h'], onlyIfScopeChanged: true }),
  S('charoneps-h4', 'node tests/exp-w272b-charon.mjs --stage h4 --eps rule', ['tests/out/charoneps-w276b.json'], 847, { secSource: 'w272b-wallSec', after: ['charoneps-h2'], onlyIfScopeChanged: true }),
  S('charonfactors', 'node tests/exp-w276b-charonfactors.mjs', ['tests/out/charonfactors-w276b.json'], 308, { secSource: 'w281a-chain', after: ['charoneps-h', 'charoneps-h2', 'charoneps-h4'] }),
  S('charondfm', 'node tests/exp-w277b-charondfm.mjs', ['tests/out/charondfm-w277b.json'], 76, { secSource: 'w281a-chain' }),
  S('charonwin', 'node tests/exp-w278b-charonwin.mjs', ['tests/out/charonwin-w278b.json'], 87, { secSource: 'w281a-chain' }),
  // ---- 第280便の chain2
  S('sparc', 'node tests/exp-w269c-sparc.mjs', ['tests/out/sparc-w269c.json'], 192, { secSource: 'w281a-chain' }),
  S('cluster', 'node tests/exp-w269d-cluster.mjs', ['tests/out/cluster-w269d.json'], 84, { secSource: 'w281a-chain' }),
  // 第286便f(再生成表の after 検査): galaxydiag は sparc-w269c.json の帯を読んで一致を確かめる(`missingAfter` が検出)—— after に sparc
  S('galaxydiag', 'node tests/exp-w271d-galaxydiag.mjs', ['tests/out/galaxydiag-w271d.json'], 352, { secSource: 'w281a-chain', after: ['sparc'] }),
  S('qsplit', 'node tests/exp-w271c-qsplit.mjs', ['tests/out/qsplit-w271c.json'], 1),
  S('twobody', 'node tests/exp-w272c-twobody.mjs', ['tests/out/twobody-w272c.json'], 8),
  S('rpar', 'node tests/exp-w272c-rpar.mjs', ['tests/out/rpar-w272c.json'], 1),
  S('nslockledger', 'node tests/exp-w273c-nslockledger.mjs', ['tests/out/nslockledger-w273c.json'], 1, { after: ['nslock'] }),
  S('intakeB', 'node tests/exp-w266a-intakeB.mjs', ['tests/out/intakeB-w266a.json'], 0),
  S('confirm2', 'node tests/exp-w267a-confirm2.mjs', ['tests/out/confirm2-w267a.json'], 1, { after: ['kf0', 'solarsigma'] }),
  S('confirm3', 'node tests/exp-w269b-confirm3.mjs', ['tests/out/confirm3-w269b.json'], 0, { after: ['kf0', 'solarsigma'] }),
  S('confirm4', 'node tests/exp-w270b-confirm4.mjs', ['tests/out/confirm4-w270b.json'], 0, { after: ['kf0', 'solarsigma'] }),
  S('declmatch', 'node tests/exp-w271b-declmatch.mjs', [], 0),
  S('solutionid', 'node tests/exp-w271b-solutionid.mjs', [], 0),
  S('derived', 'node tests/exp-w271b-derived.mjs', [], 0),
  S('bhcore', 'node tests/exp-w274e-bhcore.mjs', ['tests/out/bhcore-w274e.json'], 1),
  S('armbar', 'node tests/exp-w274e-armbar.mjs', ['tests/out/armbar-w274e.json'], 0),
  S('sync', 'node tests/exp-w274b-sync.mjs', ['tests/out/sync-w274b.json'], 25),
  S('shapetoy', 'node tests/exp-w274d-shapetoy.mjs', ['tests/out/shapetoy-w274d.json'], 265, { secSource: 'w281a-chain' }),
  S('galaxylite', 'node tests/exp-w274c-galaxylite.mjs', ['tests/out/galaxylite-w274c.json'], 53),
  S('galaxyprof2', 'node tests/exp-w275c-galaxyprof2.mjs', ['tests/out/galaxyprof2-w275c.json'], 22),
  S('meshnod0', 'node tests/exp-w275b-meshnod0.mjs', ['tests/out/meshnod0-w275b.json'], 2),
  S('shapecrit', 'node tests/exp-w275d-shapecrit.mjs', ['tests/out/shapecrit-w275d.json'], 106, { secSource: 'w281a-chain' }),
  S('dyncenter', 'node tests/exp-w275d-dyncenter.mjs', ['tests/out/dyncenter-w275d.json'], 5),
  S('powerball', 'node tests/exp-w275e-powerball.mjs', ['tests/out/powerball-w275e.json'], 3),
  // 第293便a(原仮定者の裁定(第83報)・統括の検証項目 R141): 分数 kFrame の案A(拒否)/案B(寄せる)のモード切替を撤去した —— この器は 2 案を同じ html で
  //   切り替えて測る第275便a の記録で、現行の html では 2 案が同じ挙動(値を保持して警告)になり記録の意味を持たない。**履歴**(再生成しない —— 正本は第275便a の走行のまま)
  S('kfgate', 'node tests/exp-w275a-kfgate.mjs', ['tests/out/kfgate-w275a.json'], 1, { role: 'history', secSource: '履歴(第293便a で登録 —— 走らせない)',
    note: '第293便a(第83報・R141): 分数 kFrame の 2 案の切替を撤去した後の html では測れない第275便a の記録。**再生成しない**(計画は常に「履歴」)' }),
  S('presetaxes', 'node tests/exp-w275a-presetaxes.mjs', ['tests/out/presetaxes-w275a.json'], 1),
  S('bgfield', 'node tests/exp-w276a-bgfield.mjs', ['tests/out/bgfield-w276a.json'], 1),
  S('d0audit2', 'node tests/exp-w276a-d0audit2.mjs', ['tests/out/d0sites-w276a.json'], 2),
  S('bgpredict', 'node tests/exp-w276a-bgpredict.mjs', ['tests/out/bgpredict-w276a.json'], 1,
    { volatilePaths: { 'tests/out/bgpredict-w276a.json': META_RUN } }),
  S('powerball2', 'node tests/exp-w276c-powerball2.mjs', ['tests/out/powerball2-w276c.json'], 11),
  S('corefield', 'node tests/exp-w276d-corefield.mjs', ['tests/out/corefield-w276d.json'], 187, { secSource: 'w281a-chain' }),
  S('galaxyproto', 'node tests/exp-w276e-galaxyproto.mjs', ['tests/out/galaxyproto-w276e.json'], 467),
  S('nsgrid', 'node tests/exp-w277c-nsgrid.mjs', ['tests/out/nsgrid-w277c.json'], 955),
  S('selfinertia', 'node tests/exp-w277d-selfinertia.mjs', ['tests/out/selfinertia-w277d.json'], 1),
  S('slipaudit', 'node tests/exp-w278c-slipaudit.mjs', ['tests/out/slipaudit-w278c.json'], 0),
  S('nsmode', 'node tests/exp-w278c-nsmode.mjs', ['tests/out/nsmode-w278c.json'], 117, { after: ['nsgrid'] }),   // 第283便e: nsgrid-w277c.json を読む
  S('bgequiv', 'node tests/exp-w278d-bgequiv.mjs', ['tests/out/bgequiv-w278d.json'], 96, { secSource: 'w281a-chain', after: ['bgpredict'],   // 第283便e: bgpredict を読む
    volatilePaths: { 'tests/out/bgequiv-w278d.json': META_RUN.concat(['/elapsedS']) } }),
  S('bgbudget', 'node tests/exp-w277d-bgbudget.mjs', ['tests/out/bgbudget-w277d.json'], 29, { secSource: 'w281a-chain', after: ['bgpredict', 'bgequiv'] }),   // 第283便e
  S('bgcompose', 'node tests/exp-w279c-bgcompose.mjs', ['tests/out/bgcompose-w279c.json'], 2),
  S('bgbudget2', 'node tests/exp-w279c-bgbudget2.mjs', ['tests/out/bgbudget2-w279c.json'], 77, { secSource: 'w281a-chain', after: ['bgpredict', 'bgequiv'],   // 第283便e
    volatilePaths: { 'tests/out/bgbudget2-w279c.json': META_RUN.concat(['/elapsedS']) } }),
  S('sphereKernel', 'node tests/exp-w280b-sphereKernel.mjs', ['tests/out/spherekernel-w280b.json'], 2),
  S('galaxyprof', 'node tests/exp-w274c-galaxyprof.mjs $BASE_HTML beta/index.html', ['tests/out/galaxyprof-w274c.json'], 25, { env: { BASE_HTML: '基点 html(引数)' } }),
  S('needmesh', 'node tests/exp-w274c-needmesh.mjs $BASE_HTML beta/index.html', ['tests/out/needmesh-w274c.json'], 2, { env: { BASE_HTML: '基点 html(引数)' } }),
  S('d68', 'node tests/exp-w280e-d68.mjs', ['tests/out/d68-w280e.json'], 153, { secSource: 'w281a-chain', after: ['d68three'],
    note: '第286便 統合: 第268便a の 3 段(d68-w268a.json)をビット再現の照合先に読む → d68three の後' }),
  // QA の確認順・並列化の実測(統括がフル QA の後に --record —— chain の外。所要は QA 本体に含まれる)
  // 第318便(統括の統合 —— 転記照合 lint.provenanceMeta で見つけた): 第279便b の QA の所要の実測の記録は、当時の前後のフル QA の結果 JSON(作業領域 —— リポジトリに無い)が
  //   無いと作り直せない。第318便a が tests/qa-preflight.mjs の冒頭の注記(所要)を実測へ直して刻印の code が違った → **履歴**(再生成しない —— 正本は第279便b の走行のまま)
  S('qaorder', 'node tests/exp-w279b-qaorder.mjs --record', ['tests/out/qaorder-w279b.json'], 0, { role: 'history', secSource: '履歴(第318便 統括で登録 —— 走らせない)',
    note: '第318便(統括): 第279便b の前後のフル QA の結果 JSON が無いと作り直せない記録。**再生成しない**(計画は常に「履歴」)' }),
  // 第283便e: cmd は 1 行のシェルでない(部分走行 4 本 + --merge)—— 鎖は「手動の段」として止まる(済み印を置けば進む)
  S('emgrid', 'node tests/exp-w280b-emgrid.mjs(4 部分 + --merge —— 第280便の chain2c と同じ分割)', ['tests/out/emgrid-w280b.json'], 2295, { secSource: 'w281a-chain', node: true, manual: true }),
  // ---- 後段(calaudit と署名の後 —— 読む正本が揃ってから)
  // 第310便c(R224): 2 段とも docs/KF0_LEDGER.md を書く(touches)—— 今の版(kf0ledger)を後に(after に kf0ledger-old)。
  S('kf0ledger-old', 'node tests/exp-w274a-kf0ledger.mjs', ['tests/out/kf0ledger-w274a.json'], 0, { alwaysRun: true, after: ['kf0', 'charon-h', 'charon-h2', 'charon-h4', 'nslockledger', 'galaxydiag', 'calcontract'],
    touches: ['docs/KF0_LEDGER.md'] }),
  S('kf0ledger', 'node tests/exp-w275a-kf0ledger.mjs', ['tests/out/kf0ledger-w275a.json'], 0, { alwaysRun: true, after: ['kf0', 'charon-h', 'charon-h2', 'charon-h4', 'nslockledger', 'galaxydiag', 'presetaxes', 'calcontract', 'kf0ledger-old'],
    touches: ['docs/KF0_LEDGER.md'] }),
  S('charonInput', 'node tests/exp-w280d-charonInput.mjs', ['tests/out/charoninput-w280d.json'], 603, { secSource: 'w281a-chain', after: ['kf0'] }),
  S('geo3', 'node tests/exp-w280c-geo3.mjs', ['tests/out/geo3-w280c.json'], 1016, { secSource: 'w281a-chain', after: ['kf0', 'bgbudget2'],
    env: { W280_BASE: 'beta/_w280_base.html(第280便の基点 d0286cf の beta/index.html —— 項目 g・h の対照)' } }),
  // ---- 第281便 b/c/d の新しい正本(統括が統合時に追記 —— 所要は第281便の統合 chain3 の実測)
  S('galaxychain', 'node tests/exp-w281b-galaxychain.mjs', ['tests/out/galaxychain-w281b.json', 'tests/out/chainledger-w281b.json'], 73, { secSource: 'w281-chain3', node: true,
    volatilePaths: { 'tests/out/galaxychain-w281b.json': META_RUN },   // 第282便 統合: analogy(枝 d)が安定 hash で読む —— 実行時刻だけを除く
    note: '第281便b: 場の契約の一覧・🎋 の連鎖・交換模型の帳簿(chainledger は lib 自身が target —— 同じ器が書く)' }),
  S('rotorledger', 'node tests/exp-w281c-rotorledger.mjs', ['tests/out/rotorledger-w281c.json'], 1, { secSource: 'w281-chain3', node: true,
    note: '第281便c: 条件付き質量台帳・η 対照(html だけを読む・他の正本を読まない)' }),
  // ---- 第282便d(原仮定者の裁定(第72報)⑥・R81): アナロジー便の正本(**galaxychain-w281b.json を読む** —— after に置く。
  //   所要は第282便d の枝の実測 148 秒〔Node 1 本・同じ容器で他の枝と並走〕)
  S('analogy', 'node tests/exp-w282d-analogy.mjs', ['tests/out/analogy-w282d.json'], 148, { secSource: 'w282d-branch', node: true, after: ['galaxychain'],
    note: '第282便d: 場の契約の読み手の再現・中心 spin の応答・🌚 の台帳と回転曲線・🛞 の f=1 台帳(inputs に galaxychain-w281b.json)' }),
  S('strain', 'node tests/exp-w281d-strain.mjs', ['tests/out/strain-w281d.json'], 26, { secSource: 'w281-chain3', node: true, after: ['galaxyproto', 'corefield'],
    note: '第281便d: 2D の渦伸長 0・ひずみ率の診断(inputs に galaxyproto-w276e・corefield-w276d)' }),
  // ---- 第282便a(原仮定者の裁定(第72報)・R77/R78): 較正契約の 3 系統と f=1 の棚卸し(calaudit の後 —— 旧 4 値の区分・門・残差を読む)/
  //   恒星連星 2 本の f=1 移行の前後記録(**履歴** —— 移行は 1 度きり。判定器を --only で 2 回・一時ファイルへ)
  S('calcontract', 'node tests/exp-w282a-calcontract.mjs', ['tests/out/calcontract-w282a.json'], 2, { secSource: 'w282a-branch', after: ['calaudit', 'kf0'],
    note: '第282便a: html の CAL_CONTRACT と内蔵 140 本の宣言・calaudit の旧 4 値の区分を読む(判定は変えない)。kf0ledger 旧/新がこの正本の fEffective を読む' }),
  S('fmigration', 'node tests/exp-w282a-fmigration.mjs', ['tests/out/fmigration-w282a.json'], 391, { role: 'history', secSource: 'w282a-branch', env: { W282A_BASE_REV: '基点(既定 8b05232 —— git show で一時ファイルを作り終了後に削除)' },
    note: '第282便a: ✴️💫 の f=1 移行の前後(基点 8b05232 と移行後の html に判定器を --only --dt3 で 2 回)。**再生成しない**(計画は常に「履歴」)' }),
  // 第284便f: samplestatus は beta/index.html の生成領域と docs/SAMPLE_STATUS を**書く**(outs の外)。html はほぼ全段が読むので、
  //   鎖の中では**単独**で走らせる(exclusive —— ready queue はレーンを全部取り、走行中の段が無いときだけ入れる)
  // 第285便d(原仮定者の裁定(第75報)⑦・統括の検証項目 R100): 観測対実行のグラフの行(beta/index.html の生成領域 obs-compare)を calaudit の
  //   量ごとの行から書く(1 步も走らせない —— Chromium で照合するだけ)。calaudit を書く段(calaudit・dt3・kf0)の最後の kf0 の後・html を書くので
  //   単独(exclusive)・samplestatus(html 全体の後段 —— AN53)の前。領域に時刻・sha を入れない(正本の値が変わったときだけ html が動く)。
  //   常時群には入れない(入力 calaudit の安定 hash と領域 hash で判定 —— 常時群の契約〔lint.regenScope ③〕は変えない)。
  //   所要は第285便d の枝の実測(器の elapsedS 2.0〜2.9 s —— Chromium 1 本・領域 hash の headless 読み込みを含む)
  // 第287便f(AN69): meta を刻まない旧形式の段で html の本文を読む d68three・confirm4 は、html を書く段と順序が無かった(html を書く段の検査 ④ の
  //   after 欠落)。刻印が無い(古くならない)ので**書く段の上流**に置く(末尾の型 —— 書く段が後)。d68three は kf0 の後の 900 s で charon の系列と並走する
  // 第311便c(R228): obscompare・samplestatus は鎖の中では一時出力(REGEN_HTML_STAGE の断片)だけを書き、html を置き換えない(置き換えは集約段 htmlagg
  //   だけ —— htmlTailAudit ⑦)ので、レーンを全部取る(exclusive)のをやめて workers 1 に(`laneReview311` —— 順序の無い html 読みが居ても html が
  //   変わらない)。htmlagg は html を置き換え、順序の無い html 読みの段(領域を刻む段)があるので exclusive のまま(予約で救う)
  S('obscompare', 'node tests/exp-w285d-obscompare.mjs && node tests/exp-w285d-obscompare.mjs --check', ['tests/out/obscompare-w285d.json'], 3, { after: ['kf0', 'pn1', 'd68three', 'confirm4'],
    secSource: 'w285d-branch', touches: ['beta/index.html'], htmlRegions: ['obs-compare'],
    volatilePaths: { 'tests/out/obscompare-w285d.json': META_RUN.concat(['/elapsedS']) },
    note: '第285便d: 正本の量ごとの行の転記(判定しない)。枝 b の診断正本 tests/out/pn1-w285b.json があれば obsCompareRows を λ_PN=0 の対照として足す(統合で b の段 pn1 を after に入れた —— 第285便の鎖 2 で pn1 の前に走り check-order が順序違反を出した)' }),
  S('samplestatus', 'node tests/exp-w279a-samplestatus.mjs && node tests/exp-w279a-samplestatus.mjs --check', ['tests/out/samplestatus-w279a.json'], 2, { alwaysRun: true, after: ['kf0', 'charonwin', 'obscompare', 'assessed'],
    touches: ['beta/index.html', 'docs/SAMPLE_STATUS.md'], htmlRegions: ['sample-status'] }),
  // 第288便f(原仮定者の裁定(第78報)AN90・R118): **集約段**。書く段(obscompare → samplestatus)が $REGEN_HTML_STAGE に置いた断片を順に当て、
  //   beta/index.html を 1 回だけ置き換える(断片が合わなければ書かずに rc 1)。常時群(断片が無ければ何もしない —— 所要 1 s 未満)。
  //   html を書くので単独(exclusive)。html 全体を読む下流の段(after に samplestatus を持っていた段)は、この段の後に置く
  S('htmlagg', 'node tools/regen-html-aggregate.mjs', [], 1, { alwaysRun: true, after: ['samplestatus'], secSource: 'w288f-branch',
    exclusive: true, touches: ['beta/index.html'], htmlAggregate: true, htmlInput: 'whole',
    note: '第288便f: 一時出力(領域の断片)の集約 —— 書く段の後・読む段の前で 1 回だけ html を書く' }),
  S('mercury', 'node tests/exp-w280a-mercury.mjs', ['tests/out/mercury-w280a.json'], 284, { secSource: 'w281a-chain', alwaysRun: true, after: ['kf0'] }),
  // ---- 第282便c の新しい正本(html だけを読む・他の正本を読まない —— 所要は器の elapsedS の実測)
  S('dragprofile', 'node tests/exp-w282c-dragprofile.mjs', ['tests/out/dragprofile-w282c.json'], 2, { secSource: 'w282c-run', node: true,
    note: '第282便c: kF0 不感の実測(128 歩 × 2 本)・引きずりプロファイルの純関数の単体試験・診断表(html だけを読む・環境変数なし)' }),
  // ---- 第282便b(第72報 ⑤・R79): geoPN=1 の契約の穴と比較表(水星の正式値を calaudit-w249.json から読む —— calaudit の後)
  // ---- 第283便f(原仮定者の裁定(第72報)⑥・第73報 AN27/AN37・R81): 球状星団アナロジー(💮)の形状の門と対照 5 走行・rayHeavy の lens 除外の
  //   光線の比較(基点 html と今の html —— 内蔵の全本)。他の正本を読まない(galaxychain → analogy の後段に置く)。所要は枝の実測
  S('clusterAnalogy', 'W283F_BASE=beta/_w283_base.html node tests/exp-w283f-cluster.mjs', ['tests/out/cluster-w283f.json'], 658, { secSource: 'w283f-branch', node: true,
    after: ['galaxychain', 'analogy'],
    env: { W283F_BASE: '基点 html(第283便の基点 de9e39b の beta/index.html —— git show で一時ファイルを作り終了後に削除。光線の基点比較 (D)。無ければ (D) を SKIP)' },
    volatilePaths: { 'tests/out/cluster-w283f.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec', '/runs/*/rateStepsPerSec']) },
    note: '第283便f: 💮 の走行(基準・中心 spin 0・DR なし・N_rep 80/160)と門の判定・台帳・軸比の標本の床・光線(🌚 だけが変わる)・47 Tuc の参照行。'
      + '第284便a から 💮 は凍結写し tests/fixtures/cluster-w283f-preset.json を読む(第283便f の宣言の記録)' }),
  // ---- 第284便a(原仮定者の裁定(第74報)④・R89/R90): 球状星団安定化(💮 の新しい宣言 —— 接触ばね 0・代表粒子の半径・平衡初速・台帳の nTrue/radii)。
  //   門は第283便f のまま(器 exp-w283f の GATES を読む)・代表数 40/80/160 × 個数比 20/10 × 乱数種 3 と対照。前後の「前」に cluster-w283f.json を読む
  //   (clusterAnalogy の後)。子プロセスの並列(W284A_WORKERS・既定 3 —— 結果は並列数に依らない)。所要は枝の実測
  S('clusterStable', 'node tests/exp-w284a-cluster.mjs', ['tests/out/cluster-w284a.json'], 3068, { secSource: 'w284a-branch', node: true,
    after: ['clusterAnalogy'],
    volatilePaths: { 'tests/out/cluster-w284a.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec', '/runs/*/rateStepsPerSec']) },
    note: '第284便a: 💮 の宣言の照合・E9 の不発火(300 步のビット一致と検出力)・平衡初速の t=0 の量・門の走行 27 本(行列 18・対照 9)・D_A(中心の引きずり支配の目標)・軸比の床' }),
  // 第283便a(原仮定者の裁定(第73報)AN23): geoPN=1 が 1PN の反作用を返すようになり、本器の「本体 = 反作用を返さない旧則」の
  //   前提が消えた —— 正本は旧則の記録として**履歴**へ(再生成しない・計画は常に「履歴」)。新しい契約の実測は geomode(下)
  S('geo1', 'node tests/exp-w282b-geo1.mjs', ['tests/out/geo1-w282b.json'], 1033, { role: 'history', secSource: 'w282b-run', after: ['calaudit', 'kf0'],
    env: { PLAYWRIGHT_CORE_DIR: 'Chromium の Playwright(水星の表と比較表 —— W282B_ENGINE=node なら不要・約 6 倍遅い)' },
    note: '第282便b: 1 歩の表・束縛二体・ブースト・固定源・質量比の走査は Node の vm(本体 + 反作用返しの器の中のコピー)。'
      + '第283便a で**履歴**(geoPN=1 の旧則〔反作用を返さない〕の記録 —— 再生成しない)' }),
  // ---- 第283便a(原仮定者の裁定(2026-09-26 追加)・AN23・R83): geoPN の 2 フラグの導出表・共通化の前後(基点 html と 141 本 × 1/128 歩)・
  //   kF0 走行 37 本の geoPN=1 対 geoPN=2∧kFrame=0・⭐ の前後(html と calaudit のページ側ヘルパだけを読む —— Node だけ・他の正本は読まない)
  // 第285便b(原仮定者の裁定(第75報)⑦・統括の検証項目 R97): kF0 の 1PN が EIH 型(有限質量比の N 体 1PN)になり、本器の (d)
  //   「geoPN=1 は試験粒子形 + 対反作用(Σm·vx=0・近点移動比 1−10ν/3)」と (b) の前後の差(⭐ だけ)の前提が消えた —— 正本は第283便a の
  //   記録として**履歴**へ(再生成しない・計画は常に「履歴」)。新しい kF0 の 1PN の実測は pn1(下)
  S('geomode', 'node tests/exp-w283a-geomode.mjs', ['tests/out/geomode-w283a.json'], 1608, { role: 'history', secSource: 'w283a-branch', node: true,
    env: { W283A_BASE_REV: '基点(既定 de9e39b —— git show で一時ファイルを作り終了後に削除)' },
    volatilePaths: { 'tests/out/geomode-w283a.json': META_RUN.concat(['/elapsedS', '/headless/*/wallSec']) },
    note: '第283便a: 導出表(141 本)・受理器の契約・基点との 1/128 歩のビット比較と署名・kF0 走行 37 本 + 診断コピー 7 本・⭐ の前後'
      + '(1 歩の Σm·vx・束縛二体の近点移動比・本体 6000 步)・☿ と V18。第285便b で**履歴**(kF0 の 1PN が EIH 型へ —— 再生成しない)' }),
  // ---- 第285便b(原仮定者の裁定(第75報)⑦・R97/R98): kF0 1PN 対照便の正本(制御二体の近点移動比・加速度の照合・ラグランジアン・保存量・
  //   kF0 主系列の λ=0/1 対照・水星の ε/dt の分解・geoPN 1/2 の本の前後)。**calaudit-w249.json を読む**(観測の近点移動)—— 書く段の
  //   calaudit・dt3・kf0 の後。所要は第285便b の枝の実測(Node 1 本・他の枝と同じ容器で並走)
  S('pn1', 'node tests/exp-w285b-pn1.mjs', ['tests/out/pn1-w285b.json'], 682, { secSource: 'w285b-branch', node: true, after: ['calaudit', 'dt3', 'kf0'],
    env: { W285B_BASE_REV: '基点(既定 b92ffa1 —— git show で一時ファイルを作り終了後に削除)' },
    volatilePaths: { 'tests/out/pn1-w285b.json': META_RUN.concat(['/elapsedS', '/headless/*/wallSec']) },
    note: '第285便b: kF0 の 1PN(EIH 型)—— 制御二体(R97)・html の Δ と参照実装の照合・Euler–Lagrange・保存量・kF0 主系列の λ=0/1・☄️ の ε/dt・前後' }),
  // ---- 第286便b(原仮定者の裁定(第76報)AN54・AN59・統括の検証項目 R104): kF0 較正の正式判定便の正本(✴️💫✨🌟 の伴星の pnSource の前後・
  //   制御二体の両方源/主星だけ源・☄️ の cLight 真値化と較正専用 ε の要因分解・cLight の従属値の一覧 tests/data-w286b-clight.json と html の照合・
  //   内蔵全本の 1/32 歩のビット比較と署名)。**calaudit-w249.json(観測の近点移動)と pn1-w285b.json(第285便b の比の記録)を読む** —— 書く段の
  //   calaudit・dt3・kf0 と pn1 の後。判定はしない(正式判定は鎖の calaudit)。所要は第286便b の枝の実測(Node 1 本・他の枝と同じ容器で並走)
  S('pnsource286', 'node tests/exp-w286b-pnsource.mjs', ['tests/out/pnsource-w286b.json'], 1249, { secSource: 'w286b-branch', node: true, after: ['calaudit', 'dt3', 'kf0', 'pn1'],
    env: { W286B_BASE_REV: '基点(既定 7822768 —— git show で一時ファイルを作り終了後に削除)' },
    volatilePaths: { 'tests/out/pnsource-w286b.json': META_RUN.concat(['/elapsedS', '/headless/*/wallSec']) },
    note: '第286便b: 伴星の pnSource(✴️💫✨🌟 —— 基点・c 真値で伴星外し・現行の 3 本立て)・制御二体・☄️ の c/ε/dt の要因・cLight の従属値と html・前後' }),
  // ---- 第287便b(原仮定者の裁定(第77報)⑤・AN61・AN75・統括の検証項目 R110): kF0 写しの診断 1 行の正本(制御二体 q=1/10⁻⁴ で、現行の kF0 の EIH と
  //   DFM 経路 geoPN=2・kFrame=κ→0⁺ の極限〔試験粒子形 + 対反作用〕の近点移動の λ 増分 —— 等質量の倍率)と、DFM 版へ EIH を足すときの手順(実装しない)。
  //   **pn1-w285b.json を読む**(第285便b の基点の旧 kF0 則の比 —— 書く段 pn1 の後)。html だけを読む(Node 1 本)。所要は第287便b の枝の実測
  S('eihdiag287', 'node tests/exp-w287b-eihdiag.mjs', ['tests/out/eihdiag-w287b.json'], 20, { secSource: 'w287b-branch', node: true, after: ['pn1'],
    volatilePaths: { 'tests/out/eihdiag-w287b.json': META_RUN.concat(['/elapsedS', '/headless/wallSec']) },
    note: '第287便b: kF0 写しの診断(EIH / 対反作用だけ の近点移動の λ 増分 —— 等質量で約 6 倍・試験粒子の極限で一致)・DFM 版へ EIH を足さない理由と足すときの手順(診断コピーの受入条件 6 つ)' }),
  // ---- 第283便b(原仮定者の裁定(第73報)④・統括の検証項目 R85): 同一天体の家族の差分表と統廃合の候補(html・calaudit の較正母集団・
  //   凍結の写し tests/fixtures/retired-w283b.json を読む —— 1 步も走らせない。所要は第283便b の枝の実測〔Node 1 本・壁時計〕)
  // 第287便f(AN69): families の領域(REGEN_SCOPE の roots)は SAMPLE_STATUS(生成領域 sample-status —— samplestatus が書く)を読む ——
  //   html を書く段の検査 ⑤ が見つけた after 欠落。samplestatus の後に置く(samplestatus は families を読まない —— 循環なし)
  S('families', 'node tests/exp-w283b-families.mjs', ['tests/out/families-w283b.json'], 8, { secSource: 'w283b-branch', node: true, after: ['calaudit', 'dt3', 'kf0', 'samplestatus'],
    touches: ['docs/FAMILIES.md'],
    volatilePaths: { 'tests/out/families-w283b.json': META_RUN.concat(['/elapsedS']) },
    note: '第283便b: 家族 21・鍵ごとの差・推定の列・候補(畳まない)・退役 7 本の棚卸し。一覧 docs/FAMILIES.md も同じ器が書く(QA docs.families が照合)' }),
  // ---- 第283便b(第73報④・R84): 退役 7 本を名指しする**表の外の器**のうち tests/out に出力が残るもの —— **履歴**として登録する
  //   (再生成しない。退役の本を走らせ直す段を現行の計画に入れない)。退役後も走る器(rotorledger・analogy)は凍結の写しを読む。
  //   凍結の写しそのもの(tests/fixtures/retired-w283b.json —— 器 tests/exp-w283b-retiredfx.mjs が基点 de9e39b から 1 度だけ作る)は
  //   正本ではないので表に載せない(現行の正本の入力なので履歴にもしない)。
  RH('exp-4-67', 'node tests/exp-4-67.mjs', ['tests/out/exp-4-67.json']),
  RH('exp-4-72', 'node tests/exp-4-72.mjs', ['tests/out/exp-4-72.json']),
  RH('exp-4-73', 'node tests/exp-4-73.mjs', ['tests/out/exp-4-73.json']),
  RH('exp-4-75', 'node tests/exp-4-75.mjs', ['tests/out/exp-4-75.json']),
  RH('exp-4-88', 'node tests/exp-4-88.mjs', ['tests/out/exp-4-88.json']),
  RH('exp-coreshell', 'node tests/exp-coreshell.mjs', ['tests/out/coreshell-results.json']),
  RH('exp-coreshell2', 'node tests/exp-coreshell2.mjs', ['tests/out/coreshell2-results.json']),
  RH('exp-coreshell3', 'node tests/exp-coreshell3.mjs', ['tests/out/coreshell3-results.json']),
  RH('exp-coreshell4', 'node tests/exp-coreshell4.mjs', ['tests/out/coreshell4-results.json']),
  RH('exp-coreshell5', 'node tests/exp-coreshell5.mjs', ['tests/out/coreshell5-results.json']),
  RH('exp-coreshell6', 'node tests/exp-coreshell6.mjs', ['tests/out/coreshell6-results.json']),
  RH('exp-coreshell7', 'node tests/exp-coreshell7.mjs', ['tests/out/coreshell7-results.json']),
  RH('exp-coreshell8', 'node tests/exp-coreshell8.mjs', ['tests/out/coreshell8-results.json']),
  RH('exp-coreshell9', 'node tests/exp-coreshell9.mjs', ['tests/out/coreshell9-results.json']),
  RH('exp-coreshell-theory', 'node tests/exp-coreshell-theory.mjs', ['tests/out/coreshell-theory-results.json']),
  RH('exp-darkness', 'node tests/exp-darkness.mjs', ['tests/out/darkness-results.json']),
  RH('exp-darkrotor', 'node tests/exp-darkrotor.mjs', ['tests/out/darkrotor-results.json']),
  RH('exp-factors', 'node tests/exp-factors.mjs', ['tests/out/factors-results.json']),
  RH('exp-ureq', 'node tests/exp-ureq.mjs', ['tests/out/ureq-results.json']),
  RH('seeds', 'node tests/seeds.mjs', ['tests/out/seeds-results.json']),
  RH('exp-w262b-migrate', 'node tests/exp-w262b-migrate.mjs', ['tests/out/w262b-migrate.json']),
  RH('exp-w265d-lfbot', 'node tests/exp-w265d-lfbot.mjs', ['tests/out/lfbot-w265d.json']),
  // ---- 第283便c(第73報 ⑤・R86 (iv)): 重い較正 4 本の粒子数・ms/步・試験粒子契約の検査と判定量の前後(calaudit の後 —— 正本の段別の
  //   壁時計と判定量を読み、判定器を --tp-copy で写しに掛ける —— 一時ファイル)
  // 第284便e(原仮定者の裁定(第74報)AN34): 4 本に試験粒子契約を**宣言して署名**したので、本器の前提(「4 本の宣言は群が相互作用粒子」
  //   —— 写しと並べる (B)(D)・内蔵に宣言 0 本の (C④))が消えた —— 正本は署名前の記録として**履歴**へ(再生成しない・計画は常に「履歴」)。
  //   署名の前後の実測は tpsign(下)
  S('heavy', 'node tests/exp-w283c-heavy.mjs', ['tests/out/heavy-w283c.json'], 368, { role: 'history', secSource: 'w283c-run', after: ['calaudit', 'dt3', 'kf0'],
    env: { PLAYWRIGHT_CORE_DIR: 'Chromium の Playwright(判定器を試験粒子の写しに掛ける (D) —— 残りは Node の vm)' },
    volatilePaths: { 'tests/out/heavy-w283c.json': META_RUN },
    note: '第283便c: 重い 4 本の粒子数・対・質量の内訳・ms/步(全粒子/主要天体だけ/試験粒子の写し)・試験粒子契約の機械検査・判定量の前後。'
      + '第284便e で**履歴**(4 本の署名の前の記録 —— 再生成しない)' }),
  // ---- 第284便e(原仮定者の裁定(第74報)AN34・④・統括の検証項目 R91): 試験粒子契約の署名の前後(基点の calaudit 正本〔git show〕と
  //   いまの calaudit 正本の 4 本 54 量 —— 正本がいまの html の世代でなければ判定器を --only で一時ファイルへ走らせる)/
  //   背景複素決定力 W₀・A₀ の算出表と接続の実測(html だけを読む —— Node だけ・他の正本は読まない)
  S('tpsign', 'node tests/exp-w284e-tpsign.mjs', ['tests/out/tpsign-w284e.json'], 153, { secSource: 'w284e-branch', after: ['calaudit', 'dt3', 'kf0'],
    env: { W284E_BASE_REV: '基点(既定 2a4af53 —— git show で基点の calaudit 正本を一時読み)',
      PLAYWRIGHT_CORE_DIR: 'Chromium の Playwright(正本 calaudit がいまの html の世代でないときだけ —— 判定器を --only で一時ファイルへ。鎖の中では読むだけ)' },
    volatilePaths: { 'tests/out/tpsign-w284e.json': META_RUN.concat(['/elapsedS', '/after/when', '/after/wallSec',
      '/table/presets/*/run/before/wallSec', '/table/presets/*/run/after/wallSec']) },
    note: '第284便e: 🌞💠💍💿 の群を testParticle に署名した前後(量ごとの値・絶対/相対差・区分・門・近点数・壁時計〔機種依存 —— 文書に写さない〕)と '
      + '4 値の差し替え集計。sec は枝の実測(正本が基点の世代で判定器を走らせた —— 鎖の中では正本を読むだけで数秒)' }),
  // 統括(第284便 統合): 段の鍵は表で一意でなければならない —— e の段が第276便a の `bgfield`(bgfield-w276a.json)と同じ鍵で、
  //   ready queue の表(連想配列)で先の段が消え bgfield-w276a.json が刻み直されなかった(ゲート 2 で検出)。`bgfield284` に改名し、--audit に重複の検査を足した
  S('bgfield284', 'node tests/exp-w284e-bgfield.mjs', ['tests/out/bgfield-w284e.json'], 6, { secSource: 'w284e-branch', node: true,
    volatilePaths: { 'tests/out/bgfield-w284e.json': META_RUN.concat(['/elapsedS']) },
    note: '第284便e: p=2 の台帳からの W₀・A₀・∇・∂ₜ の算出(html の dfmComplexMomentsOf と照合)・検算 3 件・4 区分の表・'
      + '💮🌚(share 経路)の未接続と 🔁🌒(meshVelocity)の適用中の実測' }),
  // ---- 第285便a(原仮定者の裁定(第75報)④⑤・統括の検証項目 R95/R96)
  //   contact285: 多粒子の契約 contactMode の単体試験(4 経路・ばねエネルギー・受理)・内蔵 142 本の 1 步(基点 html と —— git show の一時ファイル)・
  //     拘束の反作用の記帳・適用表の前後(基点の宣言をいまのエンジンで)・💍💿 の量ごとの前後(calaudit の正本がいまの html の世代なら読むだけ ——
  //     そうでなければ判定器を --only で一時ファイルへ走らせる〔Chromium〕)。所要は枝の実測(判定器を走らせない場合)
  //   clusterScan: 💮 の宣言の照合(particleRadius・長さ単位・表示半径)・E9 の不発火・第284便a の宣言との力学のビット一致・
  //     走査 36 構成(N_rep 40)と検証(上位 2 + 宣言 × N_rep 320 × 乱数種 3)。子プロセスの並列(W285A_WORKERS・既定 2 —— 結果は並列数に依らない)
  S('contact285', 'node tests/exp-w285a-contact.mjs', ['tests/out/contact-w285a.json'], 282, { secSource: 'w285a-branch', after: ['calaudit', 'dt3', 'kf0'],
    env: { W285A_BASE_REV: '基点(既定 b92ffa1 —— git show で基点 html と基点の calaudit 正本を一時読み)',
      PLAYWRIGHT_CORE_DIR: 'Chromium の Playwright(正本 calaudit がいまの html の世代でないときだけ —— 💍💿 の判定器を --only で一時ファイルへ。鎖の中では読むだけ)' },
    volatilePaths: { 'tests/out/contact-w285a.json': META_RUN.concat(['/elapsedS']) },
    note: '第285便a: contactMode:"none" は E9 の 4 経路を止める(単体試験)・未指定 ≡ normal・fusion/phaseChange 併用の拒否・particleRadius・'
      + '1 步の比較(違う本 ⊆ 宣言した本)・pinned の反作用の記帳・適用表 16 本の前後と normal のまま残す本・💍💿 の量ごとの前後' }),
  // 第286便a(原仮定者の裁定(第76報)⑤・R101〜R103): 💮 を星団スケールへ書き換えたので、第285便a の走査の正本は**履歴**(走らせない ——
  //   器は凍結写し tests/fixtures/cluster-w285a-preset.json を読むように直した・正本は第285便a の宣言の記録)
  S('clusterScan', 'node tests/exp-w285a-cluster.mjs', ['tests/out/cluster-w285a.json'], 4645, { role: 'history', secSource: 'w285a-branch(第286便a から履歴 —— 走らせない)', node: true,
    volatilePaths: { 'tests/out/cluster-w285a.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec']) },
    note: '第285便a: 💮 の半径の分離(DR 惑星級・恒星は表示比較の仮定・dispMag)・E9 の不発火と検出力・第284便a の宣言との力学のビット一致・'
      + '走査 (a) 半径 bin の診断 → (b) 実効ポテンシャル Φ_eff=Φ̄_E4−½⟨|ū|²⟩ の初期分布 → (c) N_rep 320 × 乱数種 3 の門(門は第283便f のまま)' }),
  // ---- 第286便a(原仮定者の裁定(第76報)⑤・統括の検証項目 R101〜R103・AN60)
  //   jeans286: 動径 Jeans の初期分布の純関数の検算・負の σ² の拒否・html と純関数のビット一致・💮 の t=0・受理器(Node だけ・他の正本を読まない)
  //   clusterScan286: 💮 の星団スケールの宣言の照合(単位の一組・同じ代表率・4 半径の分離)・測定不確かさの床・走査 8 構成(宣言の構成 × 乱数種 3 +
  //     1 因子ずつ)。子プロセスの並列(W286A_WORKERS・既定 2 —— 結果は並列数に依らない)。所要は枝の実測(他の枝と同じ容器で並走)
  S('jeans286', 'node tests/exp-w286a-jeans.mjs', ['tests/out/jeans-w286a.json'], 27, { secSource: 'w286a-branch', node: true,
    volatilePaths: { 'tests/out/jeans-w286a.json': META_RUN.concat(['/elapsedS']) },
    note: '第286便a: σ²=a²{ω_g²−(Ω−ω)²}(35.64)の検算・平衡解なしの拒否・html の jeansSigma2Profile と純関数のビット一致・💮 の Jeans の反復と ∂ₜū の大きさ・受理器の拒否 5 種' }),
  // 第287便a(統括の検証項目 R107・統括が設定した検証仮説「本体半径の漏れの正体」): 走査器 exp-w286a-cluster に**同じ初期状態のコピーから条件を変える**
  //   関数(sameInitCopy・sameInitSeparation)を足したので、第286便a の走査の正本は**履歴**(走らせない —— 第286便a の宣言と別 build の走査の記録)。
  //   同一初期状態の比較の数は段 growth287 の正本(growth-w287a.json の sameInit286)に入る
  S('clusterScan286', 'node tests/exp-w286a-cluster.mjs', ['tests/out/cluster-w286a.json'], 8895, { role: 'history', secSource: 'w286a-branch(第287便a から履歴 —— 走らせない)', node: true, workers: 2,
    volatilePaths: { 'tests/out/cluster-w286a.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec']) },
    note: '第286便a: 💮 の星団スケール(L16/T12/M35 の単位の一組・同じ代表率・4 半径の分離・vMode jeans)の宣言の照合と走査 8 構成(門は第283便f のまま・D_A と η_mesh)。'
      + '第287便a から**履歴**(走査器に同一初期状態の関数を足した —— 第286便a の走行は別 build で半径を変えていた記録)' }),
  // ---- 第287便a(原仮定者の裁定(第77報)④・統括の検証項目 R107・AN63/AN74): 成長経路の原理コピー 🌰 の走行(順行・逆行・真正面 × 乱数種 3 +
  //   半径の対照)・捕獲の帳簿・門(合体が止んだ後の窓)・D_g と符号つき η_mesh・F_r・摂動後の復元・負の対照(捕獲関数の直接呼び出し)・
  //   💮 の同一初期状態の比較・対照の最小模型の単体試験(Node だけ・html だけを読む —— 他の正本は読まない。子プロセスの並列 W287A_WORKERS・既定 2)
  S('growth287', 'node tests/exp-w287a-growth.mjs', ['tests/out/growth-w287a.json'], 158, { secSource: 'w287a-branch', node: true, workers: 2,
    env: { W287A_WORKERS: '子プロセスの並列数(既定 2 —— 結果は並列数に依らない)' },
    volatilePaths: { 'tests/out/growth-w287a.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec', '/runs/*/spentSec', '/radiusRun/wallSec', '/radiusRun/spentSec',
      '/speed/growth/*/wallSec', '/speed/growthTotal/wallSec']) },
    note: '第287便a: 🌰 clusterGrowthCopy(自由な中心・中心とだけの捕獲 centerCapture)の門(💮 の閾値・合体が止んだ後の窓)・捕獲の帳簿・D_g/η_mesh/F_r・'
      + '摂動後の復元・負の対照 6 事例・半径の対照(同じ初期状態)・💮 の走査器の同一初期状態の比較・最小模型の単体試験' }),
  // ---- 第288便a(原仮定者の裁定(第78報)⑤・統括の検証項目 R113・AN76/AN77/AN78): 固定中心の合体・離散の原理コピー 🥜 の走行(順行・逆行・真正面 ×
  //   乱数種 3 + R_I=0.01 の対照)・帳簿(M・E の格納残差・J_pin/P_pin の別口座・配分器 lib-w288a-fixcap での作り直し)・門(🌰 と同じ閾値・合体が止んだ後の窓)・
  //   D_g と符号つき η_mesh・摂動後の復元・トイの補償値 E_mesh・負の対照・離散の往復・受理器の事例・半径対照(同じ捕獲列)。🌰 の正本 growth-w287a.json を
  //   **読むだけ**(同じ鍵の走行と並べる —— after growth287)。Node だけ・子プロセスの並列 W288A_WORKERS・既定 2
  S('fixcap288', 'node tests/exp-w288a-fixcap.mjs', ['tests/out/fixcap-w288a.json'], 175, { secSource: 'w288a-branch(W288A_WORKERS=3 で 129 s —— 既定 2 の見積り)', node: true, workers: 2,
    after: ['growth287'],
    env: { W288A_WORKERS: '子プロセスの並列数(既定 2 —— 結果は並列数に依らない)' },
    volatilePaths: { 'tests/out/fixcap-w288a.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec', '/runs/*/spentSec', '/radiusRun/wallSec', '/radiusRun/spentSec']) },
    note: '第288便a: 🥜 fixedCaptureCopy(🌰 と同じ初期状態・中心 pinned・fixedCapture w288a-fixcap-1)の門(🌰 の閾値・合体が止んだ後の窓)・帳簿(E の格納残差・J_pin・P_pin・'
      + '配分器での作り直し)・D_g/η_mesh/F_r・摂動後の復元・E_mesh・負の対照 9 事例 + 超過からの放出・離散の往復(h=0)・受理器 14 事例・半径対照・🌰 の正本と並べる' }),
  // ---- 第285便c(原仮定者の裁定(第75報)⑥・統括の検証項目 R99): 背景場の微分の算出可否と宣言の型 bgModel(html の純関数と受理器だけを読む ——
  //   Node だけ・1 步も走らせない・他の正本は読まない)
  S('bgderiv', 'node tests/exp-w285c-bgderiv.mjs', ['tests/out/bgderiv-w285c.json'], 1, { secSource: 'w285c-branch', node: true,
    volatilePaths: { 'tests/out/bgderiv-w285c.json': META_RUN.concat(['/elapsedS']) },
    note: '第285便c: 同じ (W₀,A₀) で微分が違う反例・一様凍結の宣言(微分は宣言による 0)・背景源の台帳からの全項・遠方 1 源の閉じた式の一致・'
      + '単位の指数・無限一様の発散・判定表・受理器の事例' }),
  // ---- 第286便c(原仮定者の裁定(第76報)・第76報で閉じた AN7′/AN47/AN56): 背景場の解析微分と中心差分の照合・背景の法則版(share-p1/complex-p2)の
  //   受理と接続の診断コピー(Node だけ・html だけを読む —— 他の正本は読まない)
  S('bgdiff286', 'node tests/exp-w286c-bgdiff.mjs', ['tests/out/bgdiff-w286c.json'], 3, { secSource: 'w286c-branch', node: true,
    volatilePaths: { 'tests/out/bgdiff-w286c.json': META_RUN.concat(['/elapsedS']) },
    note: '第286便c: ∇W・∇A・∂ₜW・∂ₜA と合成 u の ∇u・∂ₜu を中心差分 h・h/2・h/4 で照合(次数 2)・並進基準系・W→0・W=0 の未定義・'
      + '法則版の受理器・share-p1(💮 の縮小写し 3 つ)と complex-p2(🔁 の写し)の接続と帳簿・geoPN=1 と geoPN=2∧kFrame=0 の 400 步' }),
  // ---- 第287便c(原仮定者の裁定(第77報)⑤・統括の検証項目 R109): 背景場の時間発展の契約(timeContract)—— 反例の再現・時間差分と返却 ∂ₜu の照合・
  //   🌒 の前後(周期 2 周目・kF0 の写し・taylor の採らない形)・share-p1 の基準コピー(🪁 と 600 步のビット一致)。Node だけ・html だけを読む(他の正本は読まない)
  S('bgtime287', 'node tests/exp-w287c-bgtime.mjs', ['tests/out/bgtime-w287c.json'], 110, { secSource: 'w287c-branch', node: true,
    volatilePaths: { 'tests/out/bgtime-w287c.json': META_RUN.concat(['/elapsedS']) },
    note: '第287便c: 状態を固定して評価時刻だけ進めたとき u と ∂ₜu が一致するか(旧い契約の反例と新しい契約)・時間差分 h・h/2・h/4(次数 2・器の丸め床)・'
      + 'RHS の coordAccel・範囲の外の再展開・受理器・🌒 の周期の前後と η_bg・share-p1 の基準コピー' }),
  // ---- 第288便c(原仮定者の裁定(第78報)⑧・第78報で閉じた AN84/AN86・統括の検証項目 R115): 背景場と総当たり便
  //   (Node だけ・html だけを読む —— 他の正本は読まない。基点 html〔W288C_BASE〕は任意の照合 —— 無ければ宣言値)
  S('bgrange288', 'node tests/exp-w288c-bgrange.mjs', ['tests/out/bgrange-w288c.json'], 12, { secSource: 'w288c-branch', node: true,
    volatilePaths: { 'tests/out/bgrange-w288c.json': META_RUN.concat(['/elapsedS']) },
    note: '第288便c: taylor の契約の再展開の out 旗(反例 3 件 widthT+1・−widthT−1・空間と時間の両超過 —— 基点 0/3 → 3/3・対照 2 件)・'
      + '🌒 の sources 経路の前後のビット同一・有効幅を超えた步の数と観測比較の旗「契約範囲外」(再展開しない)・棚卸し' }),
  S('compose288', 'node tests/exp-w288c-compose.mjs', ['tests/out/compose-w288c.json'], 5, { secSource: 'w288c-branch', node: true,
    volatilePaths: { 'tests/out/compose-w288c.json': META_RUN.concat(['/elapsedS']) },
    note: '第288便c: 診断コピー 🧩 と 🌚 のビット同一・共通評価器(中心 1 回・静止した中心だけなら u=0・A_spin の inline は場の契約とビット一致/'
      + 'separate は丸めの差・単位 p=1/p=2)・回転核の候補(解析勾配の次数 2・面内の J と r で z だけ・双極子の力とトルク・比較器 —— 足さない)' }),
  S('pairfuse288', 'node tests/exp-w288c-pairfuse.mjs', ['tests/out/pairfuse-w288c.json'], 300, { secSource: 'w288c-branch', node: true,
    volatilePaths: { 'tests/out/pairfuse-w288c.json': META_RUN.concat(['/elapsedS',   // 統合(第288便): 壁時計は off/on の下の数の葉 wallSec(lint.stableHashPaths ② —— 最後の鍵は語彙・値は有限の数)
      '/short/rows/*/off/wallSec', '/short/rows/*/on/wallSec', '/growth/rows/*/off/wallSec', '/growth/rows/*/on/wallSec', '/growth/off/wallSec', '/growth/on/wallSec',
      '/speed/growth/off/wallSec', '/speed/growth/on/wallSec', '/speed/jeans/off/wallSec', '/speed/jeans/on/wallSec',
      '/jeans/rows/*/off/wallSec', '/jeans/rows/*/on/wallSec', '/jeans/off/wallSec', '/jeans/on/wallSec']) },
    note: '第288便c: pair 巡回の融合(非順序対の s・1/√s・s^{−p/2} を 1 回だけ作り両巡回で再利用・加速度確定後の第 2 巡回は残す)の受入 ——'
      + ' 🌚💮🌰(融合)と 🪁(対照)の OFF/ON と基点のビット同一・🌰 の門の走行 3 本の OFF/ON の結果一致と壁時計・💮 の Jeans 走行 3 本は宣言値(W288C_FULL=1 で測り直す)' }),
  // ---- 第288便d(原仮定者の裁定(第78報)⑥・統括の検証項目 R116): スピン・歳差・熱の口座(node 模型・**エンジン未接続**)——
  //   上限の連鎖の時系列と閉形式・旗の負の対照・剛体対照(lib-w275e-powerball・lib-w276c-axiswork)・周波数ロックの正逆と γ=0 の非収束。
  //   html は dfmCoreAxisStep・coreAxisState のソースと 🪩 bhCoreTilt の宣言を文字列で読むだけ(領域 3 名 + 1 本)。他の正本は読まない
  S('spinprec288', 'node tests/exp-w288d-spinprec.mjs', ['tests/out/spinprec-w288d.json'], 1, { secSource: 'w288d-branch', node: true,
    volatilePaths: { 'tests/out/spinprec-w288d.json': META_RUN.concat(['/elapsedS']) },
    note: '第288便d: 口座 E_spin/E_axis/E_prec/Q の恒等式・上限の連鎖(スピン → 傾き → 歳差 → スピン → 旗)・W_drive<0・θ=90° の分離・剛体対照・'
      + '熱 = ミクロのスピン・ロックの小模型(正逆・独立な初期位相・γ=0・K=0)・dfmCoreAxisStep が φ(t) を外から指定すること' }),
  // ---- 第288便e(原仮定者の裁定(第78報)⑦・統括の検証項目 R117・AN79): 軸傾きと 90° BH —— 🛸(🌚 の軸を 90° に倒した原理コピー)の現行法則の実測
  //   (J_z・符号つき η_mesh・🌚 の spin 0 とのビット一致)・歳差が担う面内の引きずりの候補(立体核・層数・Ω_p・換算式 —— 純関数)・比較器・
  //   点粒子の自転軸の表示専用の宣言 spinAxis(受理・署名・📻 の状態のビット一致)。Node だけ・html だけを読む(他の正本は読まない)。
  //   所要は第288便e の枝の実測 256 秒(Node 1 本・同じ容器で他の枝と並走)
  S('tilt90288', 'node tests/exp-w288e-tilt90.mjs', ['tests/out/tilt90-w288e.json'], 256, { secSource: 'w288e-branch', node: true,
    volatilePaths: { 'tests/out/tilt90-w288e.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec']) },
    note: '第288便e: 🛸 galaxyAnalogyBHTilt90 の宣言の照合・7 走行(T=48)の J_z/η_mesh/軸の状態/拘束の帳簿/状態の指紋・中心の自転の寄与(t=0 の η 差)・'
      + '立体核の候補(1 層の対照・上下の打ち消し・z 微分・層数 1→32・Ω_p 0/宣言/2 倍・J_z,eff と s_eff)・場の契約の読み手との比較器・spinAxis の受理と署名' }),
  // ---- 第289便d(原仮定者の裁定(第79報)で閉じた AN95/AN96/AN97・統括の検証項目 R122): 離散の後の慣性半径の状態引き継ぎ(再現・2 回連続の離散・
  //   離散の後の捕獲・超過からの離散・⏮)・第288便a の正本の離散の行の引き直し・ΔE_self の口座の意味・異方的剛体の E_rot(lib-w288d の純関数 ——
  //   エンジン未接続)。🥜 の正本 fixcap-w288a.json を**読むだけ**(after fixcap288)。Node だけ・1 步もエンジンを積分しない。
  //   基点 html(W289D_BASE)は任意の照合 —— 無ければ宣言値 BEFORE_AE29
  S('ejectstate289', 'node tests/exp-w289d-ejectstate.mjs', ['tests/out/ejectstate-w289d.json'], 1, { secSource: 'w289d-branch', node: true,
    after: ['fixcap288'],
    volatilePaths: { 'tests/out/ejectstate-w289d.json': META_RUN.concat(['/elapsedS']) },
    note: '第289便d: dfmFixedEject の成功後に S.fixcap.rInertia を R_a へ引き継ぐ修正の前後(状態から読む I′・E′ = イベントの値・イベントをまたぐ連続・'
      + '捕獲が新しい R_I を読む・⏮ で宣言へ)・fixcap の正本の離散の行(往復・超過・負の対照)のビット同一・ΔE_self = ΣU_pair の口座・rotEnergyAniso の単一軸/対称こま/三軸' }),
  // ---- 第290便d(原仮定者の裁定(第80報)②・統括の検証項目 R128): チェックポイントの保存/復元が固定中心の状態 S.fixcap を運ぶ修正の回帰
  //   (再現・超過の捕獲 + 離散の保存/復元/再走・宣言した歩の離散の時刻・2 回連続の離散の後の I′/E′・A/B の写しの不変と B 側の保存/復元)と
  //   再開保存(保存 JSON → loadSave)の棚卸し(表だけ —— 実装しない)。Node だけ・html だけを読む(他の正本は読まない)。
  //   第289便d の離散の器の後に並べる(同じ 🥜 の写しの宣言を使う —— 読む正本は無い)。基点 html(W290D_BASE)は任意の照合 —— 無ければ宣言値 BEFORE_F03
  // ---- 第291便b(原仮定者の裁定(第81報)⑤・統括の検証項目 R133): kF0 の 1PN の源集合(全質量源)の器 —— 内蔵全本の源の表と基点 cf2da0a との
  //   前後(ビット・署名)・html の Δ + 試験粒子形と参照 EIH の照合・半径だけを変えた回帰・🥶 の残差の分解(閉じた式と 1PN の桁)・表示条件の集計。
  //   html と lib だけを読む(正本は読まない —— Node 1 本・基点は git show の一時ファイル)。所要は第291便b の枝の実測
  S('pnsources291', 'node tests/exp-w291b-pnsources.mjs', ['tests/out/pnsources-w291b.json'], 208, { secSource: 'w291b-branch', node: true,
    env: { W291B_BASE_REV: '基点(既定 cf2da0a —— git show で一時ファイルを作り終了後に削除)' },
    volatilePaths: { 'tests/out/pnsources-w291b.json': META_RUN.concat(['/elapsedS', '/headless/*/wallSec']) },
    note: '第291便b: kF0 の 1PN 源 = 全質量源(半径門は光線描画の省略基準)—— 源が増えた本の列挙・前後の差は源が増えた本だけ・参照 EIH と 1e−12・半径回帰・🥶 の閉じた式 +7.2168 s と 1PN の桁' }),
  S('ckfixcap290', 'node tests/exp-w290d-ckfixcap.mjs', ['tests/out/ckfixcap-w290d.json'], 2, { secSource: 'w290d-branch', node: true,
    after: ['ejectstate289'],
    volatilePaths: { 'tests/out/ckfixcap-w290d.json': META_RUN.concat(['/elapsedS']) },
    note: '第290便d: ckSnapOne/ckRestoreOne が S.fixcap(R_I・stepN・回数・口座・ログ)を深い写しで保存/復元する修正の前後(基点 f03bf5a の宣言値)・'
      + '超過の捕獲 + 離散の再走のビット一致(系譜 id は別に数える)・atStep の時刻・A/B の写しの不変・保存 JSON/チェックポイント/A/B 複製/build の棚卸し' }),
  // ---- 第289便a(原仮定者の裁定(第79報)⑤・統括の検証項目 R119): 理論照合便 —— 時計・光の弱場係数(現行 E7R/E8R・文字どおりの反比例・第 3 案〔実装しない〕)の
  //   一次係数・相対移動 r⁻³ 核の限定模型(Δϖ の解析と RK4・r 依存)・現行実装の実測(gclock の写しで tauUpdate と traceRay を 1 回ずつ)・
  //   式の綴りの読み・枠の重みの棚卸し(全プリセット —— presets "all")・🛰 の式レベル出力 HP.grSI の引用。Node だけ・html だけを読む(他の正本は読まない)。
  //   所要は第289便a の枝の実測(正本の elapsedS 1.3〜1.6 秒 —— Node 1 本・同じ容器で他の枝と並走)
  S('weakfield289', 'node tests/exp-w289a-weakfield.mjs', ['tests/out/weakfield-w289a.json'], 2, { secSource: 'w289a-branch', node: true,
    volatilePaths: { 'tests/out/weakfield-w289a.json': META_RUN.concat(['/elapsedS', '/engine/rays/*/wallSec']) },
    note: '第289便a: 弱場の一次係数(静止時計の率・光偏向〔直線経路の求積と光線方程式の RK4〕・シャピロ)を 3 案で解析と相対 1e-6・'
      + 'r⁻³ 核の近点移動の解析 2π(√((1+a)/(1−2a))−1) と RK4・GR との r 依存の比・現行 tauUpdate/traceRay の実測(Float32 の 2 ulp・相対 1e-4)・式の綴り・枠の重みの棚卸し' }),
  // ---- 第289便c(原仮定者の裁定(第79報)⑤・第79報で閉じた AN98/AN99・統括の検証項目 R121): 複素核便 —— 純関数と比較器だけ(**エンジン未接続**)。
  //   reldrag289 は html を読まない(target = 純関数 tests/lib-w289c-reldrag.mjs —— 領域の宣言なし)。nearfar289 は html を読み(領域 REGEN_SCOPE)、
  //   第288便c の正本 compose-w288c.json の r=20 の 2 値を再現の照合に読む(inputs に載る —— compose288 の後)
  S('reldrag289', 'node tests/exp-w289c-reldrag.mjs', ['tests/out/reldrag-w289c.json'], 1, { secSource: 'w289c-branch', node: true,
    volatilePaths: { 'tests/out/reldrag-w289c.json': META_RUN.concat(['/elapsedS']) },
    note: '第289便c: 相対移動 r⁻³ 核(前ステップ参照)の不変性 6 項と一致点の拒否・2 体の漸化式(a=0.2/0.5/0.8 の収束・振動・発散)と dt を半分にした対照・'
      + '対策 3 案(実装しない)・3 環の連鎖の対照(全結合/媒介を切る/直接を切る)・環数 3→6・代表粒子の数' }),
  S('nearfar289', 'node tests/exp-w289c-nearfar.mjs', ['tests/out/nearfar-w289c.json'], 2, { secSource: 'w289c-branch', node: true, after: ['compose288'],
    volatilePaths: { 'tests/out/nearfar-w289c.json': META_RUN.concat(['/elapsedS']) },
    note: '第289便c: 有限サイズ回転源の手前/反対の核(d≤R の拒否・遠方の冪 −4 と rotlet 型 −2)・🧩 の r=20 で第288便c の 3.43/0.725 を再現してから並べる・'
      + '門(🧩 の 0/150/300 步の全自由粒子で C=0 なら既存の u とビット同一・C≠0 で動く・状態不変)' }),
  // ---- 第289便b(原仮定者の裁定(第79報)③で閉じた AN100・統括の検証項目 R120): **契約範囲外の評価器**を内蔵の走行に掛ける ——
  //   🌒 の 2 周(宣言の widthT —— 範囲内)・有効幅を縮めた器の中の写し(契約範囲外 → 保留)・geoPN=3 の 🔁🩻 の 2 周(範囲外の步 0 —— 宣言なし)・
  //   timeContract の棚卸し。Node だけ・html だけを読む(他の正本は読まない —— calaudit の後に置かない)。判定器の行の属性 contractRange は calaudit の段が書く
  S('contractrange289', 'node tests/exp-w289b-contractrange.mjs', ['tests/out/contractrange-w289b.json'], 10, { secSource: 'w289b-branch', node: true,
    volatilePaths: { 'tests/out/contractrange-w289b.json': META_RUN.concat(['/elapsedS']) },
    note: '第289便b: 背景の時間の契約の範囲外の步(S.meshVelTimeOutSteps)を評価器(lib-w289b-contractrange —— calaudit と同じ 1 本)に通す:'
      + ' 🌒 の 2 周は範囲内・有効幅 3000 の写しは契約範囲外で保留(軌道はビット同一)・🔁🩻 は 2 周で範囲外の步 0(宣言なし)・timeContract の宣言は 🌒 だけ' }),
  // ---- 第289便e(原仮定者の裁定(第79報)AN105/AN106・統括の検証項目 R123): 親子コア便 —— 🪆(🛸 の中心を親子コアの層に置き直した診断コピー)の
  //   宣言の照合(🛸 の写し・HP.coreV2ToLayers と同じ層)・11 走行(T=48)の步ごとの指紋の照合(層の軸の対照 6 本・層の差分 S._layerForce を器の中だけで
  //   外した対照)・最初の層の近傍キックの步・変換の往復(JSON 形と実行状態形)・層の軸の宣言欄の受理。Node だけ・html だけを読む(他の正本は読まない)。
  //   🛸 の実測の段 tilt90288 の後に置く(同じ 🛸🌚 を読む —— 並べて読む表の順)。所要は第289便e の枝の実測 135 秒(Node 1 本・同じ容器で他の枝と並走)
  S('tilt90layers289', 'node tests/exp-w289e-tilt90layers.mjs', ['tests/out/tilt90layers-w289e.json'], 135, { secSource: 'w289e-branch', node: true, after: ['tilt90288'],
    volatilePaths: { 'tests/out/tilt90layers-w289e.json': META_RUN.concat(['/elapsedS', '/runs/*/wallSec']) },
    note: '第289便e: 🪆 の宣言の照合・11 走行の步ごとの指紋(層の軸 0/90°・方位・歳差 0/2 倍・層の J の有無は全步一致/🛸 とは最初の層の近傍キックの步から食い違い・'
      + '差分を外すと 🛸 と全步一致)・変換の往復(t=0/24)・融合の合算規約・層の軸の宣言欄の受理' }),
  // ---- 第290便c(原仮定者の裁定(第80報)⑥・統括の検証項目 R127): 慣性引きずり便 —— 法則版 physics.relativeDrag.law:"inertial"(宣言した本だけの別経路)の
  //   門 b〜f(gain:0 と宣言なしの全標本ビット同一・固定配置で第289便c の純関数とビット同一・Δt 不変性・2 体の前ステップ参照の収束/振動/発散と上界・
  //   自己項/共通並進/1 体/一致点/チェックポイントの復元と複製)と診断本 🐌 の Δϖ(gain 3 点・限定模型)・上界・帳簿・dt 半分。
  //   Node の headless(html だけを読む —— 他の正本は読まない)。純関数 tests/lib-w289c-reldrag.mjs を code[] に持つので reldrag289 の後に置く(並べて読む表の順)
  S('inertial290', 'node tests/exp-w290c-inertial.mjs', ['tests/out/inertial-w290c.json'], 4, { secSource: 'w290c-branch', node: true, after: ['reldrag289'],
    volatilePaths: { 'tests/out/inertial-w290c.json': META_RUN.concat(['/elapsedS']) },
    note: '第290便c: 法則版 inertial の門(gain:0 のビット同一 4 本・固定配置で relDragAt とビット同一・Δt 不変・2 体 a=0.2/0.5/0.8 の収束/振動/発散と上界 ≥1 の步・'
      + '自己項 0・並進不変・1 体・一致点の拒否・復元/複製)と 🐌 の近点移動(gain 0.4/0.8/1.6・限定模型 ẋ=v/(1+a) の RK4)・帳簿(外部支持の仕事)・dt 半分' }),
  // ---- 第290便e(原仮定者の裁定(第80報)⑤・統括の検証項目 R129): 渦巻の参照模型 2 本(🍭 shapeToySpiral・🎢 shapeToySpiralCore)の門 ①〜⑦ ——
  //   成分の割り当て・単独の本(🥏🧵📀🧹)の同じ窓の値との比・ピッチ角の直交回帰・N/2N/4N/seed/刻み・Ω_p=0・G/中心スピンの不変性・往復と所要。
  //   Node だけ・html だけを読む(他の正本は読まない)。形状トイ(shapetoy)と Core 力学(corefield)の段の後に置く(同じ 🥏🧵📀🧹 を並べて読む表の順)。
  //   所要は第290便e の枝の実測 171 秒(Node 1 本・同じ容器で他の枝と並走)
  S('spiral290', 'node tests/exp-w290e-spiral.mjs', ['tests/out/spiral-w290e.json'], 171, { secSource: 'w290e-branch', node: true, after: ['shapetoy', 'corefield'],
    volatilePaths: { 'tests/out/spiral-w290e.json': META_RUN.concat(['/elapsedS', '/gate7/timing/rows/*/wallSec', '/gate7/timing/rows/*/rateStepsPerSec']) },
    note: '第290便e: 🍭🎢 の宣言(shape:"spiral")・成分の数/質量/重複所属・軸比/横断/厚さを 🥏🧵📀🧹 と比べる・ピッチ角(φ−Ω_p t と ln r の直交回帰)・'
      + 'N/2N/4N・seed・刻み・Ω_p=0・G と中心スピンに対する腕成分の不変性・宣言の往復・⏮・チェックポイント・A/B・1 步の所要' }),
  // ---- 第291便d(原仮定者の裁定(第81報)⑥・統括の検証項目 R135): 背景の精査 —— 新しい慣性決定力の核が D₀・Wbg・backgroundComplex・spaceMesh.D0・q・自転を
  //   読まないこと(固定配置で 1 步の u がビット同一)・共通並進/一様加速度は消え回転/潮汐は残ること・旧正規化 u=A/W 型の場では Wbg が分母に残ること・
  //   走行中の 🐌 と 🌚🌒 の診断コピーで標本の V に共通の c を足しても u が丸め床以内・核と wbgStateOf の静的な参照。
  //   Node の headless(html だけを読む —— 他の正本は読まない)。核の器 inertial290 の後に置く(同じ 🐌 を並べて読む表の順)。所要は第291便d の枝の実測 2.7 秒
  S('bgaudit291', 'node tests/exp-w291d-bgaudit.mjs', ['tests/out/bgaudit-w291d.json'], 3, { secSource: 'w291d-branch', node: true, after: ['inertial290'],
    volatilePaths: { 'tests/out/bgaudit-w291d.json': META_RUN.concat(['/elapsedS']) },
    note: '第291便d: 背景の精査表(D₀・Wbg・backgroundComplex・共通並進・一様加速度・回転・潮汐)—— 新核は背景を読まない(固定配置で u がビット同一 8 宣言)・'
      + '2 進の配置で共通並進がビット同一・走行中の 🐌🌚🌒 で丸め床以内・旧正規化の場の Wbg 依存と ∇D の不変・核と wbgStateOf の静的な参照' }),
  // ---- 第292便a(原仮定者の裁定(第82報)④・統括の検証項目 R137): 現実較正 20 本の**判定行ごとの主因分類**(1PN の桁と残差・規則表で付けた分類・
  //   合へ進みうる量と合にできない量)。正本を読むだけ(Node だけ・エンジンを 1 步も走らせない・html の本文を実行しない)。読む正本の書き手
  //   (calaudit・dt3・kf0 —— calaudit の 2 ファイル / solarsigma / charonInput / mercury / pnsources291)の後に置く。所要は第292便a の枝の実測 1.5 秒
  S('calcause292', 'node tests/exp-w292a-calcause.mjs && node tests/exp-w292a-calcause.mjs --check', ['tests/out/calcause-w292a.json'], 2, { secSource: 'w292a-branch', node: true,
    after: ['calaudit', 'dt3', 'kf0', 'solarsigma', 'charonInput', 'mercury', 'pnsources291'],
    volatilePaths: { 'tests/out/calcause-w292a.json': META_RUN.concat(['/elapsedS']) },
    note: '第292便a: 較正母集団 20 本の判定行(gate.key ごと)—— 1PN の見積り(近点 6πGM/(c²a(1−e²))・周期/離心率 O(GM/(c²a)))と残差・1PN の是正で動く桁か・'
      + '主因の分類(pn1/third-body/oblateness/mapping/numerics/sigma-unconnected/strong-field/pinned —— 規則表 RULES・根拠の欄つき)・合へ進みうる量(C1〜C3)' }),
  // ---- 第292便c(原仮定者の裁定(第82報)⑤⑥・統括の検証項目 R139): 慣性決定力の構造核(天体の宣言 dragCore —— 近似コアの質量と半径の体積積分)の門
  //   (純関数の極限・エンジン≡純関数のビット同一・核の u・表の補間誤差)と 🌛 earthMoonInertial の 8.85 年への gain の 1 次元フィット(推定 —— 較正の合ではない)・
  //   点源の対照のフィット・感度 3×3・118 公転・dt/2。Node の headless(子プロセス 3 本 —— workers 3)。html だけを読む(他の正本は読まない —— 🌘 の参照は
  //   較正窓の宣言値 +0.05308)。核の器 inertial290 の後に置く(同じ核を並べて読む表の順)。所要は第292便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('dragcore292', 'node tests/exp-w292c-dragcore.mjs', ['tests/out/dragcore-w292c.json'], 953, { secSource: 'w292c-branch', node: true, workers: 3, after: ['inertial290'],
    volatilePaths: { 'tests/out/dragcore-w292c.json': META_RUN.concat(['/elapsedS', '/long/wallSec', '/fit/core/first/summary/wallSec', '/fit/point/first/summary/wallSec']) },
    note: '第292便c: 構造核 dragCore の門(点源極限・遠方〔単極子への収束は ⟨ρ²⟩/r²〕・線形・求積の収束・エンジン≡純関数・核の u・表の補間誤差)と 🌛 の gain の 1 次元フィット'
      + '(27 公転窓の近点周期 = 8.85 年 —— 推定)・点源の対照・感度(f 3 × R_c 3)・118 公転の定常・恒星月・dt/2' }),
  // ---- 第292便d(原仮定者の裁定(第82報)⑦・統括の検証項目 R140): 明示潮汐(physics.tide と天体の tide —— 定時間遅延 CTL)の門 b〜g と診断本 🌜 の
  //   1 恒星月(dt 0.016・0.008)と、引きずり(relativeDrag.law:"inertial" —— 点源)との交差項(器の中の一時プリセット 11 走行)。
  //   Node の headless(html だけを読む —— 他の正本は読まない)。慣性引きずりの器 inertial290 の後に置く(同じ inertial の経路を読む表の順)。
  //   所要は第292便d の枝の実測(約 85 秒 —— 交差項の 11 走行が 70 秒)
  S('tide292', 'node tests/exp-w292d-tide.mjs', ['tests/out/tide-w292d.json'], 85, { secSource: 'w292d-branch', node: true, after: ['inertial290'],
    volatilePaths: { 'tests/out/tide-w292d.json': META_RUN.concat(['/elapsedS', '/diag/run/wallSec', '/diag/half/wallSec', '/cross/runs/*/wallSec']) },
    note: '第292便d: 明示潮汐の門(純関数 6 項・エンジンの 1 回の評価が純関数とビット同一・J の更新と取り直し・サブステップ・足さない本 4 本の未宣言とのビット同一と maxN の上書き・'
      + '復元・xdot/split/lag 0/inertia)と 🌜 の 1 恒星月(ΔJ・ΔΩ・熱・交換の残差・解析式との比・素朴な更新との比較・dt 半分)・引きずりとの交差項(4 条件 × v/xdot × gain 3 点)' }),
  // ---- 第293便c(原仮定者の裁定(第83報)「どの処理で何ができるのかを整理し、統合先を見定める」「有効に働いていないサンプルでは撤去を検討」・統括の検証項目 R143):
  //   引きずりとコア構造の棚卸し(内蔵 152 本の宣言数 —— コア V2・layers・dragCore・coreField・relativeDrag の law・spinAxis・コア軸の鍵・明示潮汐)と、
  //   在位でコア V2 を宣言した本のコアなし対照(2000 步・8 量の最大差・融合/放出の件数・観測層)・分類 A〜D・撤去の可否・層の本と 🌛 の参考の対照。
  //   Node の headless(html だけを読む —— 他の正本は読まない・1 プロセス)。所要は第293便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('corecensus293', 'node tests/exp-w293c-corecensus.mjs', ['tests/out/corecensus-w293c.json'], 106, { secSource: 'w293c-branch', node: true,
    volatilePaths: { 'tests/out/corecensus-w293c.json': META_RUN.concat(['/elapsedS', '/control/rows/*/wallSec', '/layerBooks/rows/*/wallSec', '/dragCoreRef/rows/*/wallSec']) },
    note: '第293便c: 4 経路の棚卸し(body の宣言数・変換可能/置換可の数)とコアなし対照 2000 步(x/y/vx/vy/spin/m/mEff/R の最大差・粒子数・融合/放出・最初の差の步・'
      + 'T_obs/Q/lSw)・分類 A〜D と撤去の可否(本便の適用 0)・層の本は layers を外した対照・🌛 は dragCore を外した対照' }),
  // ---- 第293便d(原仮定者の裁定(第83報)ブランコ・統括の検証項目 R144): 月の 8.85 年の**摂動停止診断**(診断だけ —— 新しい力は足さない・C_d は再フィットしない)。
  //   器の中の一時プリセット(🔆 の bodies + 🌛 の physics を 🔆 の単位へ換算)で太陽あり/なし × 慣性引きずりあり/なしの 118 公転(5 条件 + 対照 2)と、
  //   太陽を途中で消す枝 12 本(瞬時・3 公転で滑らか × 近点/遠点 × 3 法則)× dt 0.016/0.008・再起動の対照・換算の橋(dt 3 段)。Node の headless(子プロセス 3 本 —— workers 3)。
  //   🌛 の 27 公転窓の近点周期を正本 dragcore-w292c.json から読む(換算の橋の比較だけ)ので dragcore292 の後に置く。所要は第293便d の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('swing293', 'node tests/exp-w293d-swing.mjs', ['tests/out/swing-w293d.json'], 249, { secSource: 'w293d-branch', node: true, workers: 3, after: ['dragcore292'],
    volatilePaths: { 'tests/out/swing-w293d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第293便d: 一時プリセット(🔆 の bodies + 🌛 の physics —— 内蔵にしない)の 5 条件(太陽=重力だけ/重力と対和・太陽なし・gain 0)の近点率と周期変動・離心率・恒星月/近点月・u・帳簿と、'
      + '太陽を途中で消す枝(停止の跳び 0・停止後の率と離心率・減衰の尾・再起動の対照との差・h/h2)・換算の橋(🌛 の 8.85 年との差)・二体 1PN の桁' }),
  // ---- 第293便e(原仮定者の裁定(第83報)「同じ方向の複数の引きずりが単純に足されることは無い」・統括の検証項目 R145): 引きずりの合成則
  //   (relativeDrag.compose:"sum"|"solve" —— opt-in・既定は現行の加算)の純関数 8 項・宣言の受理・エンジン≡純関数のビット同一(🐌/🌛/規定源つき 3 体/
  //   粒子 70 の Gauss–Seidel)・非相反性と、🐌・🌛 の sum/solve(history・velocity)27 公転の比較・🌛 の solve 版 C_d の 8.85 年への別のフィット
  //   (採用値にしない)。Node の headless(子プロセス 3 本)・html だけを読む。構造核の器 dragcore292 の後に置く(同じ核と同じ検出器を読む表の順)。
  //   所要は第293便e の枝の実測(正本の elapsedS)
  S('compose293', 'node tests/exp-w293e-compose.mjs', ['tests/out/compose-w293e.json'], 907, { secSource: 'w293e-branch', node: true, workers: 3, after: ['dragcore292'],
    volatilePaths: { 'tests/out/compose-w293e.json': META_RUN.concat(['/elapsedS', '/snail/rows/*/wallSec', '/em/rows/*/wallSec', '/fit/H/first/wallSec', '/fit/V/first/wallSec']) },
    note: '第293便e: 合成則 compose の門(純関数 8 項〔2 源の代数例・共通並進・共動・弱結合 O(a²)・順序・分割/併合・有界性・帳簿〕と履歴則の不動点・宣言の受理・'
      + 'エンジン≡純関数〔u・a_ij・残差・移送の帳簿〕・非相反性)と 🐌/🌛 の sum・solve(history)・solve(velocity)の 27 公転・🌛 の solve 版 C_d の別フィット(採用値にしない)' }),
  // ---- 第294便a(原仮定者の裁定(第84報)「慣性決定力版の earthMoonInertial が良好なので、パラメータで有効化を可能にする。その有効化を geoPN=3 のプリセットと
  //   する想定。引きずりを単純加算しない様に注意しつつ、処理の整理を進める」・統括の検証項目 R148): geoPN=3 を慣性決定力の有効化の印にする便の門 ——
  //   解決と走行の一致(geoModeOf・geoEffectiveMode・geoLawOfSim・kF0)・🌛 の geoPN 0 と 3 の 2000 步のビット同一・27/8 公転窓の近点周期の同値・
  //   未宣言の 3(現行どおり測地線 ON)・パラメータでの宣言(geo3InertialDeclare —— gain 0 は慣性なしとビット同一・gain は JSON の宣言とビット同一)。
  //   Node の headless(1 プロセス)・html だけを読む(他の正本は読まない)。検出器の器 dragcore292 の後に置く(同じ runEM・windowFit を読む表の順)。
  //   所要は第294便a の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('geo3-294a', 'node tests/exp-w294a-geo3.mjs', ['tests/out/geo3-w294a.json'], 451, { secSource: 'w294a-branch', node: true, after: ['dragcore292'],
    volatilePaths: { 'tests/out/geo3-w294a.json': META_RUN.concat(['/elapsedS', '/window/rows/*/wallSec']) },
    note: '第294便a: geoPN=3 ∧ 慣性宣言の解決と走行(law inertial-drag・測地線 OFF・実効番号 0・kF0 でない)・🌛 の geoPN 0⇔3 の 2000 步ビット同一(状態・PN 旗・u)・'
      + '27/8 公転窓の近点周期の同値・未宣言の 3 は測地線 ON(geoPN=1 と同一)・パラメータでの宣言(gain 0 ≡ 慣性なし・gain ≡ JSON の宣言)' }),
  // ---- 第295便b(原仮定者の裁定(第85報)「geoPN=3 と銀河などを分けた方が良い場合は、新たに geoPN=4 の組み合わせを検討する」・統括の検証項目 R154):
  //   geoPN=4「空間メッシュ」(旧法則版 spaceMesh.lawVersion の置き場 —— 新しい物理ではない)への移住の門 —— 在位 9 本(🪁🌚🧩🛸🪆💮🔁🌒🩻)それぞれの
  //   geoPN 3 と 4 の写しの 2000 步ビット同一(步ごとの状態・PN 旗・u・旗の指紋と最終の全配列・解決)・4 の逸脱(旧法則版なし・kFrame=1)・退役 3 本と 🌛 は 3 のまま。
  //   Node の headless(1 プロセス・HP.loadPreset で読む)・html だけを読む(他の正本は読まない —— after なし)。所要は第295便b の枝の実測(正本の elapsedS ——
  //   他の枝と同じ容器で並走)
  S('geo4-295b', 'node tests/exp-w295b-geo4.mjs', ['tests/out/geo4-w295b.json'], 217, { secSource: 'w295b-branch', node: true,
    volatilePaths: { 'tests/out/geo4-w295b.json': META_RUN.concat(['/elapsedS', '/rows/*/geo3/wallSec', '/rows/*/geo4/wallSec', '/off/noLawVersion/wallSec', '/off/kFrame1/wallSec']) },
    note: '第295便b: 在位 9 本の geoPN 3⇔4 の 2000 步ビット同一(状態・PN 旗・u・旗・最終の全配列・解決 —— 同一の本だけ 4 へ移住)・4 の逸脱(旧法則版なし/kFrame=1 → 測地線 ON・geo4NoMesh/geo4KFrame)・'
      + '退役 3 本と 🌛 は 3 のまま・桶 0〜4 の本数' }),
  // ---- 第295便c(原仮定者の裁定(第85報)「慣性決定力版サンプルを追加する。対象は、地球と月と太陽、水星と太陽、冥王星とカロン」・統括の検証項目 R155):
  //   慣性決定力版サンプル 3 本(🌤️ earthMoonSunInertial・🟤 mercurySunInertial・🟣 plutoCharonInertial)の宣言の門(gain の換算・親の写し・eps・pairs・
  //   受理・解決と実効番号・2000 步)と測定(🌤️ は第293便d の器の childTask を再利用して A1/A2/gain 0 × 118 公転 × dt 0.016/0.008・🟤🟣 は gain 0/移送 × 8 公転 × h/h2 ——
  //   runRow と同じ検出器 B)。Node の headless(子プロセス 3 本 —— workers 3)。html と swing-w293d.json(照合だけ)を読むので swing293・geo3-294a の後に置く。
  //   所要は第295便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('inertial3-295c', 'node tests/exp-w295c-inertial3.mjs', ['tests/out/inertial3-w295c.json'], 120, { secSource: 'w295c-branch', node: true, workers: 3, after: ['swing293', 'geo3-294a'],
    volatilePaths: { 'tests/out/inertial3-w295c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第295便c: 慣性決定力版サンプル 3 本の宣言の門(gain = 🌛 の係数の SI 移送・親の bodies の写し・eps = 軟化・pairs・受理の警告 0・inertial-drag・実効 0)と'
      + '測定(🌤️ A1/A2/gain 0 の 27/118 公転窓の近点周期・恒星月・離心率・fit 残差 / 🟤🟣 gain 0 と移送の 8 公転の周期・近点率・振幅・eProxy・|u|/|v|)—— 値だけ・合否なし' }),
  // ---- 第296便b(原仮定者の裁定(第86報)「geoPN=3 のサンプルは、観測値に合うように dragCore をフィットさせる。gain の妥当性も確認する」・統括の検証項目 R158):
  //   geoPN=3 のフィット生成器 —— 段 0 規約の固定(親 🌤️🟤🟣 の署名・法則・単位・観測量の出典)・段 1 速度の規約(🟣 の逆写像 v=(I+L)W の対照)・段 2 dragCore の感度 43 通り・
  //   段 3 探索(gain の対数格子で根を挟む → Illinois → 7 桁の値を h・h/2 で測り直す・f の掃引)・段 4 派生本の照合・段 5 fitRecord の受理・段 6 gain の SI 表。
  //   抽出器は第295便c の器の childTask をそのまま呼ぶ(Node の headless・子プロセス 3 本 —— workers 3)。html と観測表 paper/data/solar-observations.csv を読む
  //  (他の正本は読まない —— 器のコードの依存として inertial3-295c の後に置く)。所要は第296便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  // 第297便b(原仮定者の裁定(第87報)・統括の検証項目 R162): 後継の器 tests/exp-w297b-fit.mjs(段 fit-297b)へ移った —— この段は**履歴**(再生成しない。
  //   記録の版が w297b-1 に上がり、派生本の記録は第296便b の器の照合〔w296b-1〕と一致しなくなるため。正本は第296便b の走行のまま —— QA docs.fitContract296 が PHYSICS〔第296便b〕と照合する)
  S('fit-296b', 'node tests/exp-w296b-fit.mjs', ['tests/out/fit-w296b.json'], 460, { secSource: 'w296b-branch', node: true, workers: 3, after: ['inertial3-295c'], role: 'history',
    volatilePaths: { 'tests/out/fit-w296b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第296便b: geoPN=3 のフィット生成器 —— 🟤 近点率(gain 0 の対照との差 43.0″/世紀)・🟣 公転周期(6.3872273 日)・🌤️ 近点周期(8.85 年)へ gain を合わせる(挟めなければ unreachable-in-bounds)・'
      + '残差と h/2 の数値誤差・dragCore の感度 43 通りと f の掃引(同定の可否)・逆写像の対照・派生本と fitRecord の照合・gain の SI 表。**第297便b で履歴**(後継の段 fit-297b —— 再生成しない)' }),
  // ---- 第297便b(原仮定者の裁定(第87報)「『再現しない』という主張はしない。『再現する努力』を常に優先度の高い目標に掲げる」「geoPN=2・3・4 のサンプルは全て λ_PN=0。
  //   修正したサンプルは再フィットする」・統括の検証項目 R162): フィット生成器の後継 —— 段 0〜6(第296便b を引き継ぎ・親と派生本に λ_PN=0 を当てる・λ の不活性の指紋)・
  //   記録 w297b-1(条件の署名 fitCondSig・観測側の許容)・段 7 🌤️ の再現作業(規約・初期配置の点検・抽出器 3 方式 × 窓 × 刻み・平均要素への初期配置の 2 元 Newton・
  //   器の中だけの 3 次元の参照積分器・直した初期配置での gain の探索・速度の規約の対照・🌥️ の照合)。Node の headless(子プロセス 3 本 —— workers 3)。
  //   html と観測表 paper/data/solar-observations.csv を読む(他の正本は読まない —— 器のコードの依存として inertial3-295c の後・html の生成領域〔obs-compare・sample-status〕を書く段の後)。所要は第297便b の枝の実測(正本の elapsedS ——
  //   他の枝と同じ容器で並走)
  S('fit-297b', 'node tests/exp-w297b-fit.mjs', ['tests/out/fit-w297b.json'], 445, { secSource: 'w297b-branch', node: true, workers: 3, after: ['inertial3-295c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/fit-w297b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/ems/ref3d/rows/*/wallSec']) },
    note: '第297便b: フィット生成器の後継 —— 🟫🟪 の再フィット(λ_PN=0・記録 w297b-1 —— 条件の署名と許容の門)・🌤️ の再現作業(平均要素に直した初期配置・抽出器 3 方式・'
      + '3 次元の参照積分器・gain の探索 —— この探索範囲では未達を記録)・🌥️ earthMoonSunInertialFit の照合' }),
  // ---- 第296便c(原仮定者の裁定(第86報)「geoPN=4 のサンプルは、多粒子での、磁石に付いたパチンコ玉のように連鎖する引きずりを実装する」・統括の検証項目 R159):
  //   geoPN=4 = 多粒子の連鎖引きずり —— 連鎖の解法(solver:"network-pcg-v1" —— 質量で対称化した対角前処理の共役勾配法)と自転する源の表裏核
  //   (spinSource:"surfaceFlip")の零試験(① 3 粒子・② 65 粒子の鎖・③ 4 層×16 点の環・④ 自転源)と ⑤ 試作本 🔗 chainDiskToy の 2000 步(h/2・連鎖を切った対照)。
  //   Node の headless(1 プロセス・HP.loadPreset で読む)・html だけを読む(他の正本は読まない —— after なし)。所要は第296便c の枝の実測(正本の elapsedS ——
  //   他の枝と同じ容器で並走)
  S('chain-296c', 'node tests/exp-w296c-chain.mjs', ['tests/out/chain-w296c.json'], 25, { secSource: 'w296c-branch', node: true,
    volatilePaths: { 'tests/out/chain-w296c.json': META_RUN.concat(['/elapsedS', '/part5/run/wallSec', '/part5/half/wallSec', '/part5/chainCut/wallSec']) },
    note: '第296便c: geoPN=4 の慣性の連鎖 —— PCG と直接法の一致(3 粒子・固定・質量差・反復上限 1 は採用しない・重複辺の拒否)・65 粒子の鎖の GS 8 回と PCG の残差・'
      + '4 層×16 点の環の層ごとの接線速度(層 2–3 を切ると外側 0)・剛体回転の残差(残す)・自転源の表裏核(2 次元求積・第280便b の sphere2D と同じ組み方・点の受け手の u)・'
      + 'スピン 0 のビット同一・🔗 の 2000 步(NaN・残差の門・未収束 0・反復・Σm u・h/2・連鎖を切った対照の角変位)—— 値だけ・合否なし' }),
  // ---- 第297便a(原仮定者の裁定(第87報)「光学と力学を分ける。λ_PN は力学の作用なので、geoPN=2 の引きずり減衰 q・geoPN=3 の慣性決定力の引きずり gain(geoPN=4 も)と
  //   重ねない。geoPN=2・3・4 のサンプルは全て λ_PN=0。修正したサンプルは再フィットする」・統括の検証項目 R161): λ_PN=0 にした本の再測定と再フィット ——
  //   段 em(🌘 の λ 前後・h/2)・emfit(🌘 を既存のノブ D0pull・初速の係数で恒星月と 8 公転窓の近点回転へ —— 本の値が既に満たせば反復しない)・qlock(📶📐 の Δϖ_drag)・
  //   galaxy(💫 の外縁の増強 —— claim の手続き)・geotoy(🔁🌒 の零試験)・retired(退役 geoPN=2 の二体 14 本の λ 前後)。対象は宣言から列挙(geoPN≥2 の内蔵)。
  //   Node の headless(1 プロセス)・html だけを読む(他の正本は読まない —— after なし)。所要は第297便a の枝の実測(段ごとの和 —— 他の枝と同じ容器で並走)
  S('refit-297a', 'node tests/exp-w297a-refit.mjs', ['tests/out/refit-w297a.json'], 7032, { secSource: 'w297a-branch', node: true,
    volatilePaths: { 'tests/out/refit-w297a.json': META_RUN.concat(['/elapsedS', '/timing/wallSec', '/parts/*/wallSec', '/parts/em/rows/*/wallSec', '/parts/emfit/evals/*/wallSec',
      '/parts/qlock/books/*/rows/*/wallSec', '/parts/galaxy/rows/*/wallSec', '/parts/geotoy/*/rows/*/wallSec', '/parts/retired/*/rows/*/wallSec']) },
    note: '第297便a: geoPN=2・3・4 の λ_PN=0 —— 🌘 の再フィット(D0pull・初速の係数 f → 恒星月 27.3217 日・8 公転窓の近点回転 8.85 年・h と h/2・fitRecord)と、'
      + '💫 の外縁の増強・📶📐 の Δϖ_drag・🔁🌒 の零試験・退役 geoPN=2 の近点移動と周期の λ 前後(値だけ —— 届かない本は次の見直しへ)' }),
  // ---- 第298便b(原仮定者の裁定(第88報)「earthMoonRealKF1 は f=1 で可能な範囲でフィット」・統括の検証項目 R166): 🌘 の f=1 再フィット ——
  //   段 scan(f=1 で D0pull の格子 6 点)・fit(近点回転の周期へ D0pull の根を Illinois → h と h/2 → 記録 w298b-1)・qprobe(qLock を外した q の感度)。
  //   Node の headless(1 プロセスずつ)・html だけを読む(🌘 と 🌙 —— 他の正本は読まない・after なし)。所要は第298便b の枝の実測(段の和 —— 段は並走)
  // 第298便e(原仮定者の追加指示(第88報の追補)「earthMoonRealKF1 は、公転周期を優先して合わせる」・統括の検証項目 R166′): 器を版 w298b-refit-2 へ(周期優先)——
  //   段 scanwide(D0pull の格子を上へ 5 点)・limit(探索範囲の外の参照と kFrame=0 の床)・fitmonth(恒星月へ —— 根を挟めなければ範囲の端・h と h/2・記録 w298b-1 の標的 1 件)を足し、
  //   第298便b の段 fit は fitaps(履歴)へ。所要は第298便e の枝の実測(段の和 —— 4 プロセスで並走)
  S('refit-298b', 'node tests/exp-w298b-refit.mjs', ['tests/out/refit-w298b.json'], 2891, { secSource: 'w298e-branch', node: true,
    volatilePaths: { 'tests/out/refit-w298b.json': META_RUN.concat(['/elapsedS', '/timing/wallSec', '/parts/*/wallSec', '/parts/scan/rows/*/wallSec', '/parts/scanwide/rows/*/wallSec',
      '/parts/limit/rows/*/wallSec', '/parts/limit/kFrame0/h/wallSec', '/parts/limit/kFrame0/half/wallSec', '/parts/fitmonth/evals/*/wallSec', '/parts/fitaps/evals/*/wallSec', '/parts/qprobe/rows/*/wallSec']) },
    note: '第298便b・第298便e: 🌘 の f=1 再フィット —— 周期優先(恒星月が第一の標的・近点回転は照合だけ・ノブは D0pull だけ・探索範囲 [1e-5, 1e-3] —— 根を挟めなければ範囲の端・h と h/2・fitRecord w298b-1 の標的 1 件)・'
      + 'D0pull の格子(scan・scanwide)・範囲の外の参照(limit)・第298便b の近点回転優先(fitaps —— 履歴)・q の感度(値だけ —— 届かない量は次の見直しへ)' }),
  // ---- 第299便b(原仮定者の裁定(第89報)①「geoPN=2 は近似であり、近似として扱いやすい基準を探す。earthMoonRealKF1 で合わせる『公転周期』は、『恒星月』の代わりに『朔望月』を検証する」・
  //   統括の検証項目 R170): **🌘 の朔望月**の器 —— html の朔望月の時計(HP.synodic・版 w299b-syn-1)で、段 scan(D0pull の格子と kFrame=0 の床 —— 仮想の太陽 36 位相の 8 間隔と一様換算)・
  //   long(採用値の長い走行 —— 窓 8・118・354 と位相・始点の格子)・longh2(h/2 と床)・sun3d(🌦️ の実際の太陽の方向)・fit(一様換算の朔望月へ D0pull —— 根を挟めなければ範囲の端・h と h/2・
  //   fitRecord w298b-1 の標的 1 件)・aps(近点回転優先の D0pull が門に入るか)。Node の headless・html だけを読む(🌘・🌙・🌦️ —— 他の正本は読まない・after なし)。所要は第299便b の枝の実測(段の和)
  // ==== 第323便c の塊(ここから —— 段の行 synodic-299b の workers と見積りの秒)====
  // 第323便c(決断事項 AN480・統括の検証項目 R277): 器は既定で段を子プロセス最大 3 本に分ける(W299B_WORKERS —— 3 本と 1 本の正本は時刻・所要の外で同じ)。workers 3(鎖の 4 レーンのうち 3)・
  //   見積りの秒は枝の実測 3223 s(子プロセス 3 本の親の壁時計 —— **並走の秒**: 4 枝の並走・負荷平均 6〜9 の箱。段 long 3217 s が床)。'w323c-branch' … 第323便c の枝で器を 1 回走らせた実測
  S('synodic-299b', 'node tests/exp-w299b-synodic.mjs', ['tests/out/synodic-w299b.json'], 3223, { secSource: 'w323c-branch', node: true, workers: 3,
    volatilePaths: { 'tests/out/synodic-w299b.json': META_RUN.concat(['/elapsedS', '/timing/wallSec', '/parts/*/wallSec', '/parts/scan/rows/*/wallSec', '/parts/long/*/wallSec', '/parts/longh2/*/wallSec']) },
    note: '第299便b: 🌘 の朔望月 —— 標的は恒星月の 8 公転窓を恒星年で一様換算した朔望月(許容 0.005 日の宣言・ノブは D0pull だけ・探索範囲 [1e-5, 1e-3] —— 根を挟めなければ範囲の端・h と h/2・fitRecord w298b-1 の標的 1 件)・'
      + '仮想の太陽の時計の合(36 位相・窓 8/118/354 —— 照合)・床(kFrame=0)・🌦️ の実際の太陽の方向・近点回転優先の D0pull(値だけ)' }),
  // ==== 第323便c の塊(ここまで)====
  // ---- 第300便b(原仮定者の裁定(第90報)③「🌦️ earthMoonSunInertial3d を地球の三次元版として採用。🌦️ の値で地球と月だけの対照を用意」・統括の検証項目 R176):
  //   **地球と月だけの三次元の対照 🌔 earthMoonOnly3d** の器 —— 段 decl(写しの規則 emOnlyBodies と本の照合・重心 0・全運動量 0)・run(🌔 の h と h/2・gain 0・🌦️ の h を
  //   同じ抽出器〔第298便c の runEmx3 と同じ式〕で 118/354 公転窓 —— 恒星月・朔望月の一様換算・近点周期・離心率・傾斜・重心の移動)。Node の headless 1 プロセス。
  //   🌦️ の照合に第298便c の正本 moon3d-w298c.json・参照値に第299便b の正本 synodic-w299b.json(段 sun3d)を読む(after)。所要は第300便b の枝の実測(段の和)
  S('emonly-300b', 'node tests/exp-w300b-emonly.mjs', ['tests/out/emonly-w300b.json'], 39, { secSource: 'w300b-branch', node: true, after: ['moon3d-298c', 'synodic-299b'],
    volatilePaths: { 'tests/out/emonly-w300b.json': META_RUN.concat(['/elapsedS', '/timing/wallSec', '/parts/*/wallSec', '/parts/run/runs/*/wallSec']) },
    note: '第300便b: 地球と月だけの三次元の対照 —— 写しの規則(相対ベクトルを質量比で分け重心 0・重心速度 0)・恒星月・朔望月の一様換算・近点周期(118/354 公転窓・h と h/2・gain 0)・🌦️ との差(値だけ —— gain は移送)' }),
  // ---- 第297便c(原仮定者の裁定(第87報)「時間経過倍率 1 倍で、1 公転 360 ステップ程度を標準として、時間スケールを見直す」・統括の検証項目 R163): **時間の標準の移行表と安定性**。
  //   内蔵の全本の宣言(timeRef・physics.stepDt・timeScale)を読み、在位の公転の本は画面の刻みで 8 公転と刻み 1/2 の参照(対の a・e の差・エネルギー/角運動量のずれ・
  //   最接近・環の保持・周期の残差〔正規化しない〕)、観察の本は 600 步(刻みを変えた本だけ 1/2 の参照)。Node の headless(1 プロセス)・html だけを読む(after なし)。
  //   所要は第297便c の枝の実測(正本の meta.wallSec —— 他の枝と同じ容器で並走)
  //   第299便a(R169): 器の版 w299a-timestd-2(三次元の本を三次元で数える —— 二次元の行は旧版とビット同一)。所要は第299便a の枝の実測(正本の meta.wallSec 347.3 s ——
  //   他の枝の器と同じ容器で並走〔負荷平均 3〜9〕。並走の少ない試走は 259.6 s)
  S('timestd-297c', 'node tests/exp-w297c-timestd.mjs', ['tests/out/timestd-w297c.json'], 347, { secSource: 'w299a-branch', node: true,
    volatilePaths: { 'tests/out/timestd-w297c.json': META_RUN.concat(['/meta/wallSec', '/rows/*/wallSec']) },
    note: '第297便c: 時間の標準 —— 在位の公転の本の 8 公転(画面の刻み stepDt と 1/2)・観察の本の 600 步・退役は記録だけ —— 刻みの妥当性の物差し(物理の合否ではない)' }),
  // ---- 第298便a(原仮定者の裁定(第88報)「三次元座標化する。右手系。サンプルごとの選択。二次元の設定に Z の位置・速度が入っていたら警告。
  //   三次元では自転軸の傾きを粒子ごとに有効化・歳差にも対応」・統括の検証項目 R165): **三次元座標の土台**の零試験(三次元の z=0 の走行と二次元の本の
  //   全状態のビット一致 —— 二体 semi/leapfrog・接触 γn・慣性決定力の並進 n=2/3/PCG・stateCarry double)・共変(任意の回転)・保存(P・L 3 成分・E)・
  //   未対応の拒否と走行中の停止・二次元の Z の警告(coord2dZ)・軸と歳差(規定運動)・保存往復/A/B の複製/チェックポイント・新本 🌐🎲 の実測。
  //   Node の headless(1 プロセス)・html だけを読む(他の正本は読まない —— after なし)。所要は第298便a の枝の実測(正本の elapsedS)
  S('coord3d-298a', 'node tests/exp-w298a-coord3d.mjs', ['tests/out/coord3d-w298a.json'], 5, { secSource: 'w298a-branch', node: true,
    volatilePaths: { 'tests/out/coord3d-w298a.json': META_RUN.concat(['/elapsedS']) },
    note: '第298便a: 三次元座標の土台 —— 零試験(二次元とビット同一)・共変・保存・未対応の拒否・二次元の Z の警告・軸と歳差・保存往復・🌐🎲 の実測(値だけ —— 三次元の慣性決定力 3 成分は第 2 段)' }),
  // ---- 第298便c(原仮定者の裁定(第88報)「三次元の慣性決定力: 回転引きずりは赤道面で最大・自転軸方向でゼロ/軸引きずり —— 自転軸方向で最大・赤道面でゼロ」
  //   「geoPN=4 は慣性決定力の多粒子版・三次元が既定・表示の空間メッシュで渦状の引きずりが見えるよう物理と表示の両面で精度を上げる」・統括の検証項目 R167):
  //   (1) 三次元の慣性決定力 3 成分の零試験 6 つ・有限球の収束・受動プローブ(門・表示 ON/OFF の指紋・格子の収束・循環)・🔩🪛 の 2000 步・受理の開閉
  //   (Node の headless 1 プロセス・html だけ)/(2) 🌥️ の三次元の写し(月の軌道傾斜)の初期配置の 3 元 Newton・抽出器・gain の探索(子プロセス 3 本 —— 結果は並列数に依らない)。
  //   所要は第298便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('drag3d-298c', 'node tests/exp-w298c-drag3d.mjs', ['tests/out/drag3d-w298c.json'], 15, { secSource: 'w298c-branch', node: true,
    volatilePaths: { 'tests/out/drag3d-w298c.json': META_RUN.concat(['/elapsedS', '/part4/chain3d/wallSec', '/part4/chain3dTilt/wallSec']) },
    note: '第298便c: 三次元の慣性決定力 3 成分(並進・回転引きずり・軸引きずり)の零試験・有限球の収束・受動プローブ・🔩🪛 の実測(値だけ —— 軸引きずりの係数は未較正)' }),
  S('moon3d-298c', 'node tests/exp-w298c-moon3d.mjs', ['tests/out/moon3d-w298c.json'], 300, { secSource: 'w298c-branch', node: true,
    volatilePaths: { 'tests/out/moon3d-w298c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/ref/flat/wallSec', '/ref/incl/wallSec']) },
    note: '第298便c: 🌥️ の三次元の写し —— 月の軌道傾斜 5.145° の初期配置(3 元 Newton)・軌道面の中の近点経度・gain の探索(挟めたら fitRecord w298b-1 の 3 標的)' }),
  // ---- 第299便c(原仮定者の裁定(第89報)②「太陽系の各惑星の geoPN=3 版を、それぞれ三次元で用意する」・統括の検証項目 R171): **惑星の geoPN=3 三次元の本 7 本**
  //   (太陽+水星〜海王星の二体)の初期状態(JPL SSD の近似要素の種・IAU WGCCRE 2009 の極)・gain 0 の測定(h と h/2・8 と 64 公転)・水星の gain の探索
  //   (近点率の差 43.0″/世紀 —— fitRecord w298b-1 の 2 標的)・移送の診断。html だけを読む(after なし・子プロセス 2 本 —— 結果は並列数に依らない)。
  //   所要は第299便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('planets3d-299c', 'node tests/exp-w299c-planets3d.mjs', ['tests/out/planets3d-w299c.json'], 195, { secSource: 'w299c-branch', node: true,
    volatilePaths: { 'tests/out/planets3d-w299c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第299便c: 惑星の geoPN=3 三次元の本 7 本 —— 近似要素の種の初期状態・gain 0 の恒星周期と近点率(h と h/2)・水星の gain の探索(fitRecord w298b-1)・移送の診断(宣言しない)' }),
  // ---- 第299便d(原仮定者の裁定(第89報)③「geoPN=4 の検証が安定したら、physics.spaceMesh サンプルの移行を進める。現状の chainDiskToy 系は、初期配置が集まりすぎている」・
  //   統括の検証項目 R173): **geoPN=4 の安定の条件**(先に宣言した 8 項目 —— 配置・連鎖解・停止と再開・三次元の収支・刻み・粒子数・散布の種・表示)を広げた円盤 🍥 で測り、
  //   全部満たしたときだけ旧 spaceMesh の 🔁 を 🔂 へ移した記録(移行の条件 4 項目・何を変えたら何が動いたか)。Node 1 プロセス・html だけを読む(after なし)。
  //   所要は第299便d の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('geo4stable-299d', 'node tests/exp-w299d-geo4stable.mjs', ['tests/out/geo4stable-w299d.json'], 90, { secSource: 'w299d-branch', node: true,
    volatilePaths: { 'tests/out/geo4stable-w299d.json': META_RUN.concat(['/elapsedS', '/stable/runs/A/wallSec', '/stable/runs/B/wallSec', '/stable/conditions/count/value/rows/*/timing/*/wallSec']) },
    note: '第299便d: geoPN=4 の安定の条件(宣言 8 項目)・広げた円盤 🍥 の帯の診断・旧 spaceMesh 🔁 → 🔂 の移行の記録(値だけ —— gain は 🟫 から移した宣言値)' }),
  // ---- 第299便e(原仮定者の裁定(第89報)④「参照模型サンプルを三次元化する」・DECISIONS v58 §1 の AN286・統括の検証項目 R174): **参照模型の三次元化**
  //   (在位の 8 本 🔮🥏🧵🍭🎱📀🧹🎢 —— xy が凍結の二次元の写し〔+stateCarry:"double"〕とビット同一・z の厚みと v_z の分散・G に対する不感と Core 系の門・
  //   Core 力学の三次元の共変・三次元の P/L/E の収支・チェックポイントと複製・保存往復・受理と走行の門・feedback と成長の写し)。
  //   Node の headless(1 プロセス)・html と凍結の写し tests/data-w299e-ref2d.json を読む(他の正本は読まない —— after なし)。所要は第299便e の枝の実測(正本の elapsedS —— 他の枝と並走)
  S('ref3d-299e', 'node tests/exp-w299e-ref3d.mjs', ['tests/out/ref3d-w299e.json'], 80, { secSource: 'w299e-branch', node: true,
    volatilePaths: { 'tests/out/ref3d-w299e.json': META_RUN.concat(['/elapsedS']) },
    note: '第299便e: 参照模型 8 本の三次元化 —— xy のビット同一(凍結の二次元の写し)・z の厚み・G の不感・共変・三次元の収支・チェックポイント/複製・保存往復(値だけ —— 扁平は宣言)' }),
  // ---- 第300便c(原仮定者の裁定(第90報)⑥「土星の輪の geoPN=3 版の三次元サンプルを作成する」・統括の検証項目 R177): **🍩 土星の輪の三次元**
  //   (💍 の幾何を 🟡 の土星の極の赤道面へ回した本 —— 面の保持・粒子の損失・刻み依存 h/h2・帯の粒の質量〔本の 1.25×10⁻⁸ / 💍 の 10⁻⁵ の写し〕と二次元の 💍〔試験粒子〕の粒ごとの差・
  //   環と衛星の重心・回転引きずりの受動プローブ〔gain 0 と移送の側〕)。html だけを読む(after なし・子プロセス 2 本 —— 結果は並列数に依らない)。
  //   所要は第300便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('saturnring3d-300c', 'node tests/exp-w300c-saturnring3d.mjs', ['tests/out/saturnring3d-w300c.json'], 165, { secSource: 'w300c-branch', node: true,
    volatilePaths: { 'tests/out/saturnring3d-w300c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/runs/*/wallSec']) },
    note: '第300便c: 土星の輪の geoPN=3 三次元 —— 赤道面へ回した配置・面の保持と損失・h/h2・帯の粒の質量と試験粒子の差・重心・回転引きずりの受動プローブ(値だけ —— gain 0 の基準)' }),
  // ---- 第301便a(原仮定者の裁定(第91報)⑤「引きずりの強さは慣性決定力の総和〔背景を含む〕で割る」・統括の検証項目 R179): **引きずりの強さの正規化**
  //   (零試験 z1〜z8 —— 既定の solve が W_bg = 1/gain の正規化した法則そのものであること・3 成分に同じ分母・PCG / 境目の表〔慣性決定力の引きずりを宣言した本ごとの Σw/W_bg〕/
  //   🟫🟪 の新旧 / 候補 (iii) 宇宙の平均密度の背景 / 🔗 の 18000 步)。html を読む(器のコードの依存として inertial3-295c〔検出器 B の runPair〕の後・html の生成領域〔obs-compare・
  //   sample-status〕の後 —— fit-297b と同じ)・1 プロセス。所要は第301便a の枝の実測(正本の elapsedS)
  S('dragnorm-301a', 'node tests/exp-w301a-dragnorm.mjs', ['tests/out/dragnorm-w301a.json'], 191, { secSource: 'w301a-branch', node: true, after: ['inertial3-295c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/dragnorm-w301a.json': META_RUN.concat(['/elapsedS']) },
    note: '第301便a: 引きずりの強さの正規化 —— 零試験・境目の表(Σw/W_bg)・🟫🟪 の新旧・宇宙の平均密度の背景の候補・🔗 の 18000 步(値だけ)' }),
  // ---- 第301便b(原仮定者の裁定(第91報)①③「近似多粒子のサンプルでは支配天体は固定する。近似多粒子同士は接触判定を切る。塵は重力も引きずりも無し・天体は自転を設定して
  //   重力も引きずりも有り」「chainSpreadToy3d を近似多粒子のフォーマットに合わせる」・統括の検証項目 R180): **近似多粒子の契約 physics.approxMany**
  //   (受理と拒否の例・対のマスクの零試験〔重力・ポテンシャル・慣性決定力の辺と deg・受動プローブ・回転源・接触・天体だけの宣言のビット同一〕・🍩 の塵のマスクの効き・
  //   🍥 の塵型の対照〔診断〕・測り直しの記録〔🍥 の 8 条件と 🍩 の門 —— 正本 geo4stable-w299d.json・saturnring3d-w300c.json を読む〕・宣言から数えた監査)。
  //   Node 1 プロセス。2 つの正本を読むので after に 2 段。所要は第301便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('approxmany-301b', 'node tests/exp-w301b-approxmany.mjs', ['tests/out/approxmany-w301b.json'], 10, { secSource: 'w301b-branch', node: true, after: ['geo4stable-299d', 'saturnring3d-300c'],
    volatilePaths: { 'tests/out/approxmany-w301b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/effect/spreadDust/A/wallSec']) },
    note: '第301便b: 近似多粒子の契約(塵どうしは重力・引きずり・接触なし・天体どうしは接触なし・支配天体は固定)—— 受理・零試験・🍩 の塵のマスクの効き・🍥🍩 の測り直しの記録・監査(値だけ)' }),
  // ---- 第301便f(DECISIONS v58 の AN288 ③④・統括の検証項目 R184): **複製とチェックポイントの全本の同一・build の機能ごとの初期化** —— 在位の全本(二次元・三次元)で
  //   N 步 → 複製/保存 → M 步の全欄の指紋(複製・復帰・持ち越し・作業配列を塗っても同じ)と逆順の開き直し。Node の headless 1 プロセス・html だけを読む(html を書く段 obscompare・samplestatus の後)。
  //   所要は第301便f の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('clone-301f', 'node tests/exp-w301f-clone.mjs', ['tests/out/clone-w301f.json'], 719, { secSource: 'w301f-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/clone-w301f.json': META_RUN.concat(['/elapsedS', '/rows/*/wallSec']) },
    note: '第301便f: 複製(cloneSimState)・チェックポイント(保存→復帰)・本の切り替え(build の機能ごとの初期化)の全本の同一 —— 状態の契約 CK_ARRS/CK_SC/CK_DEEP と作業配列 SIM_STEP_SCRATCH の確かめ' }),
  // ---- 第302便e(原仮定者の裁定(第92報)・統括の検証項目 R189 の細目 AN298 ①⑤): **源の軸と Ω の符号の正準化** —— 7 方向の対照((â,Ω) と (−â,−Ω) のベクトルとスカラー)・
  //   🪛 の 2000 步の帳簿と指紋・源を反転した 🪛 の対照・受動プローブの点の色(正準化した Σw)と核の一致。html を読む(html の生成領域〔obs-compare・sample-status〕の後)・1 プロセス。
  //   所要は第302便e の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('axialsign-302e', 'node tests/exp-w302e-axialsign.mjs', ['tests/out/axialsign-w302e.json'], 61, { secSource: 'w302e-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/axialsign-w302e.json': META_RUN.concat(['/elapsedS']) },
    note: '第302便e: 源の軸と Ω の符号の正準化(傾きの無い受け手のスカラー Σw —— 上半球へ正規化・赤道は y → x)—— 7 方向の対照・🪛 の帳簿・反転の対照・受動プローブの点の色(値だけ)' }),
  // ---- 第302便e(DECISIONS v60 AN305 ②⑧・統括の検証項目 R189): **状態の契約の lint** —— 在位の全本を順に開き、步で変わる鍵が登録(CK_ARRS・CK_SC・CK_DEEP・
  //   SIM_STEP_SCRATCH・SIM_BUILD_RESET・機能ごとの写し)か派生の表 SIM_STATE_DERIVED にあるか・開いた直後に前の本の鍵が残らないか。html だけを読む(html を書く段の後)・1 プロセス
  S('statecontract-302e', 'node tests/exp-w302e-statecontract.mjs', ['tests/out/statecontract-w302e.json'], 19, { secSource: 'w302e-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/statecontract-w302e.json': META_RUN.concat(['/elapsedS']) },
    note: '第302便e: 状態の契約の lint —— 步で変わる鍵の登録漏れ・前の本の持ち越し(在位の全本・宣言から読む登録の集合)' }),
  // ---- 第301便g(原仮定者の裁定 AN300「背景慣性決定力がサンプル毎に異なるのは問題無い。法則性の探索を行う」・統括の検証項目 R185): **W_bg の法則性の探索**
  //   (データの表〔宣言から選んだフィットの本・退役の記録・移送・未フィットの本 —— 系の量と局所の重み Σw̄・要る効果 δ〕/ 候補の当てはめ〔1〜2 パラメータ・LOO〕/
  //   LOO の標的の走行 / 応答 κ の検算 / 未フィットの本への予測の記録)。html を読む(器のコードの依存として inertial3-295c〔runPair〕・moon3d-298c〔runEmx3〕・
  //   planets3d-299c〔runPl3〕・dragnorm-301a〔cosmicBackground〕の後・html の生成領域〔obs-compare・sample-status〕の後)・1 プロセス。所要は第301便g の枝の実測(正本の elapsedS)
  S('wbglaw-301g', 'node tests/exp-w301g-wbglaw.mjs', ['tests/out/wbglaw-w301g.json'], 278, { secSource: 'w301g-branch', node: true,
    after: ['inertial3-295c', 'moon3d-298c', 'planets3d-299c', 'dragnorm-301a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/wbglaw-w301g.json': META_RUN.concat(['/elapsedS', '/table/*/base/wallSec', '/table/*/run/wallSec', '/loo/*/wallSec', '/predictions/planets/*/preds/*/wallSec', '/predictions/rings/*/preds/*/wallSec', '/predictions/rings/*/gain0/wallSec']) },
    note: '第301便g: 背景慣性決定力 W_bg の法則性の探索 —— データの表・候補の当てはめと leave-one-out・応答 κ の検算・未フィットの本への予測(値だけ —— 本の宣言は変えない)' }),
  // ---- 第301便d(原仮定者の裁定(第91報)④「chainDiskToy 系が 14000 歩付近で爆発するのが興味深い。超新星爆発サンプルへの応用の可能性を探る」・統括の検証項目 R182):
  //   **連鎖円盤の飛びの器**(🔗🔩 の再現と新旧の法則・本体の帳簿の分離〔重力の段のキック/ドリフトと移送〕・結合積分の独立な器 tests/lib-w301d-coupled.mjs〔rk4/rk2/split/semic〕との
  //   刻みの比較・対照〔gain・自転・種・粒子数〕・t = 480 の長い窓)。html を読む(html の生成領域〔obs-compare・sample-status〕の後・子プロセス 2 本 —— 結果は並列数に依らない)。所要は第301便d の枝の実測(正本の elapsedS)
  S('chainburst-301d', 'node tests/exp-w301d-chainburst.mjs', ['tests/out/chainburst-w301d.json'], 900, { secSource: 'w301d-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/chainburst-w301d.json': META_RUN.concat(['/elapsedS', '/results/*/wallSec'], V_H4_SHADOW) },
    note: '第301便d: 連鎖円盤の 14000 步付近の飛び —— 本体の分割の数値の飛び(rk4 は刻みで収束し円盤の大半は飛ばない)・帳簿の分離・対照(値だけ —— 探索の写しは作らない)' }),
  // ---- 第302便b(原仮定者の裁定(第92報)AN304 ①・補足・統括の検証項目 R187): **局所重力 G_loc の族の実測**(零試験〔n=0 と未宣言のビット同一・κ→0・c₀ の走査・
  //   symmetric の運動量・二次元の拒否〕/ 人工二体〔固定中心・自由な二体・自由な軽い二体 —— A・B〔n=2,−2,−3,1,−1・receiver/symmetric〕・E〔二次元の EIH〕・h/h2/h4〕/
  //   実単位の惑星の本〔🌡️ A・B・C・D と 🌞 の EIH の対照・🌋🔴 A・B〕)。html だけを読む(html の生成領域〔obs-compare・sample-status〕の後)・1 プロセス。
  //   所要は第302便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('gloc-302b', 'node tests/exp-w302b-gloc.mjs', ['tests/out/gloc-w302b.json'], 23, { secSource: 'w302b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/gloc-w302b.json': META_RUN.concat(['/elapsedS', '/toy/rows/*/runs/*/wallSec', '/planets/*/rows/*/runs/*/wallSec', '/planets/*/E/runsE/*/wallSec', '/planets/*/E/runsA/*/wallSec', '/planets/*/dragNeed/*/wallSec']) },
    note: '第302便b: 局所重力 G_loc = G·(c_loc/c₀)^n の族 —— 零試験・人工二体の近点と周期(解析と実測)・🌡️🌋🔴 の近点の ″/世紀と 🌞 の EIH の対照(値だけ —— どの本にもオンにしない)' }),
  // ---- 第302便d(決断事項 AN303 ①②⑤・統括の検証項目 R188): **本体の積分器 semic を既定にした影響の器**(門: 閉形式の評価点・器 lib-w301d-coupled の semic と本体の一致・
  //   明示の split が基点とビット同一〔基点の html が無い世代は前の正本からの推移〕・R_E の読み口 / 目的の量: フィットの 4 本と 🌔🐌 の split と semic /
  //   連鎖の 5 本: 既存の器〔chain-296c・drag3d-298c・inertial-290c・geo4stable-299d・chainburst-301d の A.base・F.engine.8〕を前置き tests/lib-w302d-orderpre.mjs の split と既定の semic で 2 回)。
  //   html を読む(器のコードの依存として inertial3-295c〔runPair〕・planets3d-299c〔runPl3〕・emonly-300b〔runEm3〕の後・html の生成領域の後)・子プロセスを順に。所要は第302便d の枝の実測(正本の elapsedS)
  S('semic-302d', 'node tests/exp-w302d-semic.mjs', ['tests/out/semic-w302d.json'], 1500, { secSource: 'w302d-branch', node: true,
    after: ['planets3d-299c', 'emonly-300b', 'chainburst-301d', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/semic-w302d.json': META_RUN.concat(['/elapsedS', '/gates/wallSec', '/fit/wallSec', '/chain/wallSec', '/chain/*/split/wallSec', '/chain/*/semic/wallSec']) },
    note: '第302便d: 本体の積分器 semic(引きずりの u をドリフトの前の位置で解く)を既定にした影響 —— 器の門・目的の量の split と semic の差(再フィットしない)・連鎖の 5 本の門の反転' }),
  // ---- 第302便c(第 2 段 —— 原仮定者の裁定(第92報)AN304 ①③・統括の検証項目 R190): **G_loc の n の移送の予言・惑星の本の記録・W_bg の推定・推定で固定した dragCore の探索・帳簿の継ぎ目**
  //   (段 N〔4 案 × 🌡️ の割線 + 🌋🔴 の移送・1PN の写し〕・P〔G_loc を宣言した 7 本〕・G〔🌦️🌔 の G_loc の効果〕・E〔推定の表〕・C〔dragCore の格子と感度〕・L〔帳簿〕)。
  //   html だけを読む(器のコードの依存として planets3d-299c〔runPl3〕・emonly-300b〔runEm3〕・gloc-302b〔toyPreset・runCase〕・semic-302d〔run2〕・dragnorm-301a〔cosmicBackground〕の後・html の生成領域の後)・1 プロセス。
  //   所要は第302便c の枝の実測(正本の elapsedS)
  S('wbgest-302c', 'node tests/exp-w302c-wbgest.mjs', ['tests/out/wbgest-w302c.json'], 560, { secSource: 'w302c-branch', node: true,
    after: ['planets3d-299c', 'emonly-300b', 'gloc-302b', 'semic-302d', 'dragnorm-301a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/wbgest-w302c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第302便c: G_loc の n(1 つの W_bg の移送の予言)・在位の惑星の本の G_loc と 🌡️ の W_bg の合わせ直しの記録・W_bg の推定 W_cos + W_gal + W_sys・推定で固定した dragCore の探索・帳簿の継ぎ目' }),
  // 第303便a(原仮定者の裁定(第93報)①②・統括の検証項目 R191): 在位の惑星の本から G_loc(n=−3)を外した世代の、フィットの本 4 本(🌡️🟫🟪🌦️)の semic の再フィットの記録
  //   (段 R〔🌡️ 割線・🟫🟪 割線と dragCore の f の掃引・🌦️ 4 元の Newton〕・T〔🌔 の移送〕・G〔本の宣言 = 正本の値と記録〕・D〔分割の世代との前後表〕)。
  //   html だけを読む(器のコードの依存として wbgest-302c〔fitMercury〕・planets3d-299c〔runPl3〕・inertial3-295c〔runPair〕・moon3d-298c〔runEmx3〕・emonly-300b〔runEm3〕の後・
  //   html の生成領域の後)・1 プロセス。所要は第303便a の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('refit-303a', 'node tests/exp-w303a-refit.mjs', ['tests/out/refit-w303a.json'], 543, { secSource: 'w303a-branch', node: true,
    after: ['wbgest-302c', 'planets3d-299c', 'inertial3-295c', 'moon3d-298c', 'emonly-300b', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/refit-w303a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第303便a: 在位の惑星の本の G_loc を外した世代のフィットの本 4 本の semic の再フィット(W_bg・🌦️ は初期配置も)・🌔 の移送・分割の世代との前後表' }),
  // ---- 第303便b(原仮定者の裁定(第93報)④⑤・統括の検証項目 R192): **源の慣性決定力 r⁻² を引きずりの分母へ**(宣言 relativeDrag.inertialR2 —— 省略時オフ)
  //   (段 Z〔零試験・閉形式・解法・cRatio・単位の別欄・人工二体の近点〕・M〔🌡️ の写しで変種 A・B・Bs・Br の λ を 43.0″/世紀へ〕・T〔6 本への移送の予言と標的の差〕・
  //   N〔G_loc の候補 n の表〕・E〔🌦️🟪 の読みの予言と許容・🌔 の月の ξ〕)。html を読む(器のコードの依存として planets3d-299c〔runPl3〕・gloc-302b〔toyPreset・runCase〕・
  //   emonly-300b〔runEm3 —— synodic-299b・moon3d-298c の正本を読む〕・inertial3-295c〔runPair —— swing293・dragcore292 の正本を読む〕の後・
  //   html の生成領域〔obs-compare・sample-status〕の後)・1 プロセス。所要は第303便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('inertialr2-303b', 'node tests/exp-w303b-inertialr2.mjs', ['tests/out/inertialr2-w303b.json'], 1300, { secSource: 'w303b-branch', node: true,
    after: ['planets3d-299c', 'gloc-302b', 'emonly-300b', 'inertial3-295c', 'synodic-299b', 'moon3d-298c', 'swing293', 'dragcore292', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/inertialr2-w303b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec'], V_H4_SHADOW) },
    note: '第303便b: 源の慣性決定力 r⁻² を引きずりの分母へ —— 零試験と閉形式・水星で変種ごとの λ・6 本への移送の予言(σ と数値の誤差)・G_loc の候補の表・地球–月と冥王星–カロンの λ の逆算(値だけ —— どの本にもオンにしない)' }),
  // ---- 第304便a(原仮定者の裁定(第94報)「引きずり核球面近似係数」・統括の検証項目 R195): **引きずり核の球面**(宣言 dragCore:{shellRatio}・relativeDrag.shellSelf・
  //   inertialR2.self:"shell" —— 省略時オフ)の零試験(② η→0・③ 孤立した 1 体・④ 二体の閉形式・⑤ 解法・⑥ 共変・⑦ 総速度・⑧ 殻の核の閉形式と数値積分)と
  //   🌡️ の写しで η ∈ {1, 0.5, 0.1} の近点率の差(引きずり OFF の対照との差 —— 解析の見込み 1/(W_bg + m/R_d³) との照合)・参考の行(W_bg = W_cos と η*)。
  //   html を読む(器のコードの依存として planets3d-299c〔runPl3〕の後・html の生成領域の後)・1 プロセス。所要は第304便a の枝の実測(正本の elapsedS)
  S('shell-304a', 'node tests/exp-w304a-shell.mjs', ['tests/out/shell-w304a.json'], 40, { secSource: 'w304a-branch', node: true,
    after: ['planets3d-299c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/shell-w304a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第304便a: 引きずり核の球面(殻の形・自己の項 S3/S2・総速度の読み口)の零試験と 🌡️ の写しの η の近点率の差(値だけ —— どの本にもオンにしない)' }),
  // ---- 第303便c(原仮定者の裁定(第93報)③「密度が高く距離が近い地球と月の関係では、質点とはみなせず天体半径の影響が大きい」・統括の検証項目 R193):
  //   **地球–月の基線の監査と天体半径の効き方の目録**(段 audit〔🌦️ の写しの引きずり OFF の窓と抽出器・器の中の参照積分で軟化・平均の要素・e′・J₂・惑星・潮汐の切り分け〕・
  //   radius〔源の有限球の格子・受け手の有限球〔表の差し替え〕・自己の慣性決定力〔行の分母 —— 器の中で inertialDragNormApply を包む〕〕・sunbg〔太陽が背景側の r⁻² の読み〕・
  //   ident〔3 量で dragCore と受け手の球の特異値・解の広がり〕)。本の宣言は基点 9f92262 の写しに器の中で固定(後の再フィットで値が動かない)。
  //   html だけを読む(他の正本は読まない —— html の生成領域の後)・1 プロセス。W303C_PARTS で段を分けられる。所要は第303便c の枝の実測(正本の elapsedS)
  S('earthmoon-303c', 'node tests/exp-w303c-earthmoon.mjs', ['tests/out/earthmoon-w303c.json'], 1100, { secSource: 'w303c-branch', node: true,
    after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/earthmoon-w303c.json': META_RUN.concat(['/elapsedS', '/audit/wallSec', '/audit/engine/off/wallSec', '/audit/engine/decl/wallSec', '/audit/engineMean01/wallSec',
      '/radius/wallSec', '/radius/rows/*/wallSec', '/radius/h2/decl/wallSec', '/radius/h2/point/wallSec', '/sunbg/wallSec', '/sunbg/rows/*/wallSec', '/ident/wallSec']) },
    note: '第303便c: 地球–月の基線の監査(窓と抽出器・軟化・平均の要素・e′・J₂・惑星・潮汐)と天体半径の効き方の目録(源・受け手の有限球・自己の慣性決定力)・太陽が背景側の W_bg・3 量の同定(値だけ —— 本の宣言は変えない)' }),
  // ---- 第304便b(原仮定者の裁定(第94報)「引きずり核球面近似係数」・統括の検証項目 R196): **引きずり核の球面近似を器の中の写しで測る**
  //   (段 Z〔殻の核の閉形式・自己項を包んだ 1 步の閉形式と直接法・総速度の式・包みの素通り・源の殻の補正〕・M〔水星で η・λ・k の根 —— M1 S3 だけ/M2 B+S3/M3 Br+S3/
  //   M4 B+S2/M4r Br+S2・s の走査〕・T〔6 本への移送と惑星ごとに要る η〕・E〔🌦️・🟪〕・K〔多体の読み口〕・P〔対ごとの正規化の対照〕・A〔解析の表〕)。
  //   自己項はエンジンの inertialDragNormApply を器の process の中で包んで行の分母に足す(html は変えない)。本の宣言は基点 945f2a4 の写し
  //   (tests/data-w304b-decl945.json)に器の中で固定。html だけを読む・1 プロセス。W304B_PARTS で段を分けられる。所要は第304便b の枝の実測(正本の elapsedS)
  S('shell-304b', 'node tests/exp-w304b-shell.mjs', ['tests/out/shell-w304b.json'], 4800, { secSource: 'w304b-branch', node: true,
    after: ['inertialr2-303b', 'planets3d-299c', 'gloc-302b', 'emonly-300b', 'inertial3-295c', 'synodic-299b', 'moon3d-298c', 'swing293', 'dragcore292', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/shell-w304b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec'], V_H4_SHADOW) },
    note: '第304便b: 引きずり核の球面近似(自己の項 S3 m/R_d³・S2 q/R_d² を行の分母へ —— 器の中の写し)—— 水星で η と λ/k・6 本への移送と惑星ごとの η・地球–月と冥王星–カロン・多体・対ごとの正規化の対照・解析の表(値だけ —— どの本にもオンにしない)' }),
  // ---- 第305便b(第95報・AN332 の裁定〔n = 2 を先・n = +1 は次点・n = 0 は対照〕・決断事項 AN331・AN330・統括の検証項目 R200): **惑星の G_loc の n の族 × λ ∝ m の写し**
  //   (段 Z〔写しの記録・新しい抽出器の自己試験・G_loc だけの近点と一次の解析〕・M〔水星の k —— n = 2/+1/0 × 照合規約 43.0 と参考の標的・h/2 の根〕・
  //   T〔6 本への移送 —— 低離心率は新しい抽出器 lib-w304e-apsis を主・検出器 B を併記〕・P〔恒星周期・近点周期・離心率の変化の表〕・S〔太陽の小さい η☉〕・
  //   D〔🟫 の扱い —— 器の中の G_loc のキックで二次元の写し・三次元の写しで検証・S._core の予算〕)。本の宣言は基点 bdb7ae5 の写し
  //   (tests/data-w305b-declbdb.json)に器の中で固定。html だけを読む・1 プロセス。W305B_PARTS で段を分けられる。所要は第305便b の枝の実測(正本の elapsedS)
  S('gfamily-305b', 'node tests/exp-w305b-gfamily.mjs', ['tests/out/gfamily-w305b.json'], 1200, { secSource: 'w305b-branch', node: true,
    after: ['shell-304b', 'inertialr2-303b', 'planets3d-299c', 'inertial3-295c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/gfamily-w305b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第305便b: 惑星の G_loc の n の族(n = 2/+1/0)× λ ∝ m の写し —— 水星の k・6 本への移送(新しい抽出器 + 検出器 B)・周期の表・太陽の小さい η☉・🟫(二次元)の扱いの得失(値だけ —— どの本にもオンにしない)' }),
  // ---- 第306便b(DECISIONS v64 AN336 ③・AN333・AN335 ③・第95報・AN332 の裁定・原仮定者の裁定(第97報)AN336・統括の検証項目 R205): **周期による G_loc の n の識別の器**
  //   (段 Z〔平均経度の抽出器 lib-w306b-meanlon の自己試験・写しの指紋・対 = 行・エンジンの対照のケプラー〕・P〔7 本 × n = 2/+1/0 × h/h2/h4 の平均経度の周期の表 —— 同じ初期状態〕・
  //   R〔1 本ずつの合わせ直し —— 初速の大きさ/太陽の質量〕・G〔共通の太陽の GM で残る P²/a³ の型〕・T〔時刻系の対応の記録 —— 換算は適用しない〕・
  //   E〔🌦️ の恒星月の n の欄 —— pairnorm-305a の正本の転記と J₂ ありの基線での 1 行の取り直し〕)。本の宣言は 02ca93b の写し(tests/data-w305b-declbdb.json〔惑星 —— 02ca93b と同一〕・
  //   tests/data-w306b-decl305.json〔🌦️〕)に器の中で固定。k は gfamily-305b の正本の参考の行(生きている 🌡️ の宣言に n = 2 の k があればその値)。html だけを読む・1 プロセス。
  //   W306B_PARTS で段を分けられる。所要は第306便b の枝の実測(正本の elapsedS)
  S('periodn-306b', 'node tests/exp-w306b-periodn.mjs', ['tests/out/periodn-w306b.json'], 1800, { secSource: 'w306b-branch', node: true,
    after: ['gfamily-305b', 'pairnorm-305a', 'inertialr2-303b', 'planets3d-299c', 'earthmoon-303c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/periodn-w306b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/moon/remeasured/wallSec']) },
    note: '第306便b: 周期による G_loc の n の識別の器 —— 平均経度の周期の抽出器・n ごとの周期の表(同じ初期状態)・1 本ずつの合わせ直し・共通の太陽の GM で残る P²/a³ の型・時刻系の対応の記録・🌦️ の恒星月の n の欄(値だけ —— どの本にもオンにしない・換算は適用しない)' }),
  // ---- 第304便c(原仮定者の裁定(第94報)—— AN316 ①〜④ の提案に同意・統括の検証項目 R197): **🌦️🌔 の基線の見直し**(段 solve〔第303便の宣言の写し DECL303 から
  //   軟化 ε 0.0005・e′ 0.0167086・引きずり OFF で長窓 1062 公転の平均の要素へ —— 参照積分 → エンジン・丸めて本の宣言と同じかの門〕・measure〔本の宣言の 🌦️ の引きずり OFF/ON・
  //   窓 118/354/708/1062 とずらした 118 窓・M1/M4/M4a・h/h2/h4・参照積分 ε と ε 0・起点の位相 180°〕・record〔fitRecord を測った数から作り本の記録と同じか〕・emo〔🌔 の写しの規則と走り〕)。
  //   html と凍結の写し tests/data-w304c-decl303.json を読む(器のコードの依存として emonly-300b〔runEm3 —— moon3d-298c・synodic-299b の正本を読む〕の後・html の生成領域の後)・1 プロセス。W304C_PARTS で段を分けられる。所要は第304便c の枝の実測(正本の elapsedS)
  S('baseline-304c', 'node tests/exp-w304c-baseline.mjs', ['tests/out/baseline-w304c.json'], 900, { secSource: 'w304c-branch', node: true,
    after: ['moon3d-298c', 'synodic-299b', 'emonly-300b', 'obscompare', 'samplestatus'],   // 器の依存として exp-w300b-emonly(runEm3・declCheck —— moon3d-298c・synodic-299b の正本を読む)の後
    volatilePaths: { 'tests/out/baseline-w304c.json': META_RUN.concat(['/elapsedS', '/solve/wallSec', '/measure/wallSec', '/measure/off/h/wallSec', '/measure/off/h2/wallSec', '/measure/off/h4/wallSec',
      '/measure/on/h/wallSec', '/emo/wallSec', '/emo/runs/h/wallSec', '/emo/runs/h2/wallSec', '/emo/runs/on/wallSec']) },
    note: '第304便c: 🌦️🌔 の基線の見直し(軟化 0.0005・e′・長窓の平均の要素・M4 と長窓の標的)と引きずり OFF の測定 —— 本の宣言の初期配置の解き直し・fitRecord の生成・🌔 の写し' }),
  // ---- 第305便a(原仮定者の裁定(第96報)・決断事項 AN326・統括の検証項目 R199): **対ごとの正規化**(エンジンの宣言 relativeDrag.inertialR2.denom:"pair" —— 省略時オフ)の
  //   零試験(段 Z: 二体で行とビット同一・孤立と並進で u = 0・粒子分割・1 步の u と器の直接法・n = 80 の Gauss–Seidel・PCG の拒否)・多体の読み口(段 K)・
  //   🌦️ の写しの三体(段 M: λ ∝ m × G_loc n ∈ {2, 1, 0} × {行, 対} の長窓 M4 —— h と h/2・対照)。本の宣言は基点 bdb7ae5 の写し(tests/data-w305a-decl304.json)に器の中で固定。
  //   html と baseline-w304c(OFF の照合)を読む(器のコードの依存として inertialr2-303b〔wExtOf〕・earthmoon-303c〔runEngine・windowsOf〕の後)・1 プロセス。W305A_PARTS で段を分けられる。所要は第305便a の枝の実測(正本の elapsedS)
  S('pairnorm-305a', 'node tests/exp-w305a-pairnorm.mjs', ['tests/out/pairnorm-w305a.json'], 2400, { secSource: 'w305a-branch', node: true,
    after: ['baseline-304c', 'inertialr2-303b', 'earthmoon-303c', 'planets3d-299c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/pairnorm-w305a.json': META_RUN.concat(['/elapsedS', '/zero/wallSec', '/manyBody/wallSec', '/threeBody/wallSec', '/threeBody/rows/*/h/wallSec', '/threeBody/rows/*/h2/wallSec']) },
    note: '第305便a: 対ごとの正規化(β_ij = D_ij/(W_bg + 自己 + I_ij)・全体の solve を保つ)の零試験・多体の読み口・🌦️ の写しの三体の λ ∝ m × n × 行/対(値だけ —— どの在位の本にもオンにしない)' }),
  // ---- 第305便c(DECISIONS v63 AN327 ③⑤・v64 §0 AN327・統括の検証項目 R201): **三次元の J₂**(段 unit〔零試験・軸の経路・保存・受理〕・analytic〔試験粒子の交点と
  //   近点の引数の歳差を解析の一次の永年の式と比べる〕・em〔🌦️ の写しの J₂ なし/あり・長窓 [0,1062] の M4・恒星月・交点・h/2・方位の感度・参照積分〕・emo〔🌔 の写し〕・
  //   record〔J₂ ありの 🌦️ の fitRecord を測った数から作り本の記録と同じか〕)。html と凍結の写し tests/data-w305c-decl304.json を読む(器のコードの依存として
  //   emonly-300b〔runEm3・declCheck〕と earthmoon-303c〔runEngine・refRun・windowsOf〕の後・html の生成領域の後)・1 プロセス。W305C_PARTS で段を分けられる。所要は第305便c の枝の実測
  S('j2-305c', 'node tests/exp-w305c-j2.mjs', ['tests/out/j2-w305c.json'], 900, { secSource: 'w305c-branch', node: true,
    after: ['moon3d-298c', 'synodic-299b', 'emonly-300b', 'earthmoon-303c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/j2-w305c.json': META_RUN.concat(['/elapsedS', '/unit/wallSec', '/analytic/wallSec', '/em/wallSec', '/emo/wallSec', '/emo/runs/j2/wallSec', '/emo/runs/j2h2/wallSec', '/emo/runs/noJ2/wallSec']) },
    note: '第305便c: 三次元の J₂(bodies[i].j2)の零試験・保存・解析の歳差との一致と、🌦️🌔 の地球の J₂ の交点・近地点・恒星月(長窓 M4)—— fitRecord(交点の標的)の生成' }),
  // ---- 第306便c(DECISIONS v64 AN337 ③④⑤・v65 §0 AN337・AN335 ①・統括の検証項目 R206): **🌦️ の J₂ ありの初期配置の解き直し**(段 solve〔第305便の宣言の写し DECL305 から
  //   J₂ ありの参照積分 → エンジン〔同じ Jacobian〕で長窓 1062 公転の平均の要素へ・丸めて本の宣言と同じかの門〕・measure〔前後の長窓の 4 量・J₂ あり/なし・h/2・方位 0°・参照積分・採否の門〕・
  //   phase〔起点の位相 × J₂ あり/なし〕・attrib〔交点の残りの目録〕・ledger〔J₂ × 引きずり ON の仕事の帳簿 —— 定義と数だけ〕・emo〔🌔 の写しの規則〕・record〔fitRecord の生成〕)。
  //   html と凍結の写し tests/data-w306c-decl305.json を読む(器のコードの依存として emonly-300b〔runEm3・declCheck〕・earthmoon-303c〔runEngine・refRun・windowsOf〕・
  //   baseline-304c〔declFrom303〕・j2-305c〔EARTH_J2・twoBodyOf〕の後・html の生成領域の後)・1 プロセス。W306C_PARTS で段を分けられる。所要は第306便c の枝の実測(正本の elapsedS)
  S('emresolve-306c', 'node tests/exp-w306c-emresolve.mjs', ['tests/out/emresolve-w306c.json'], 1500, { secSource: 'w306c-branch', node: true,
    after: ['moon3d-298c', 'synodic-299b', 'emonly-300b', 'earthmoon-303c', 'baseline-304c', 'j2-305c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/emresolve-w306c.json': META_RUN.concat(['/elapsedS', '/solve/wallSec', '/measure/wallSec', '/measure/runs/*/wallSec', '/phase/wallSec', '/attrib/wallSec', '/ledger/wallSec',
      '/emo/wallSec']) },
    note: '第306便c: 🌦️ の初期配置を J₂ ありで解き直す(恒星月 B1・平均傾斜 5.145°・J₂ の値は動かさない)—— 前後の 4 量・採否の門・起点の位相・交点の残りの目録・J₂ × 引きずり ON の仕事の帳簿・fitRecord の生成・🌔 の写し' }),
  // ---- 第305便d(原仮定者の裁定(第96報)後半「回転引きずりは、移動と回転の両方に効く座標変換」「軸引きずりは、引きずり元による様々な軸の回転」「多粒子の平均と熱力学との類似」・
  //   統括の検証項目 R202): **回転引きずり・軸引きずりと多粒子の平均の診断の器**(段 P〔包みの素通り〕・C〔契約: 慣性自転の不変・自己の分子 0・源 = 慣性自転・毎步の作り直し・
  //   二重計上の写し〕・X〔回転引きずりの座標の分解と h/2・有限回転の順序〕・M〔本の写しの平均と二次モーメント・恒等式・逆回転の集団・合成の集団の平均場と正確な対の和・
  //   平均の自転速度の読み・斥力の候補・粒子間距離〕)。spinDrag を宣言した本 5 本の写し(本の宣言は変えない —— 器の中で組む)。html だけを読む・1 プロセス
  //   (html の関数を器の process の中で包む —— 素通りは段 P)。所要は第305便d の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('spinavg-305d', 'node tests/exp-w305d-spinavg.mjs', ['tests/out/spinavg-w305d.json'], 577, { secSource: 'w305d-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/spinavg-w305d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/books/*/wallSec', '/scan/rows/*/wallSec']) },
    note: '第305便d: 回転引きずり・軸引きずりと多粒子の平均の診断(契約の步ごとの確かめ・座標変換の分解・有限回転の順序・平均と二次モーメント・平均場と正確な対の和・平均の自転速度と斥力の候補の読み口 —— 値だけ・力として足さない)' }),
  // ==== 第306便d の塊(ここから)====
  // ---- 第306便d(原仮定者の裁定(第96報)後半「回転引きずりは、移動と回転の両方に効く座標変換」・決断事項 AN338 ①③④・統括の検証項目 R207): **回転引きずりを座標変換として
  //   器の写しで測る器**(段 P〔包みの素通り〕・G〔大域の一つの R —— 不変量・回転引きずりの項と走行の共変・時間に依る枠の読み替えの恒等式〕・L〔受け手ごとの R_i の選択肢の
  //   写し(位置だけ/位置 + 姿勢/v ← R_i v のキック/一つの R̄ の対照)の帳簿と h・h/2・h/4〕・O〔源の並び〕・F〔揺らぎの仕事〕・D〔🍩 の步の順序の遅れと直し方の候補〕)。
  //   spinDrag の rot を宣言した本 4 本の写し(本の宣言は変えない —— 器の中で組む)。html だけを読む・1 プロセス(html の関数を器の process の中で包む —— 素通りは段 P)。
  //   所要は第306便d の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('rotframe-306d', 'node tests/exp-w306d-rotframe.mjs', ['tests/out/rotframe-w306d.json'], 1767, { secSource: 'w306d-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/rotframe-w306d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/books/*/runs/*/*/wallSec', '/books/*/retro/*/wallSec']) },
    note: '第306便d: 回転引きずりの座標変換の定義の帳簿(大域の R と受け手ごとの R_i・位置/姿勢/速度の選択肢・読み替えとキック・揺らぎの仕事・🍩 の步の順序の遅れの候補 —— 値だけ・エンジンと宣言は変えない)' }),
  // ==== 第306便d の塊(ここまで)====
  // ==== 第307便a の塊(ここから)====
  // ---- 第307便a(原仮定者の裁定(第100報)・決断事項 AN345 ①②・AN343 ①・統括の検証項目 R209): **軸引きずりの球面の核の参照の器**(段 Q〔求積と M1〕・Z〔零と奇〕・
  //   A〔分母の 3 つの型 × 源の球・球面の角度分布と距離則〕・L〔エンジンの閉じた式 ½∇×u と参照の求積の一致〕・F〔有限の受け手の補正〕・C〔求積の収束〕・
  //   E〔🔩🪛🍥🍩 の写しに axialModel:"sphere" を宣言した走行・極の受け手の写し・省略のビット同一〕・R〔rotStep:"rigid" の環・🍩 の写し〕)。
  //   本の宣言は変えない(写しは器の中で組む)。html だけを読む・1 プロセス。他の枝の段・宣言に依存しない。所要は第307便a の枝の実測(正本の elapsedS)
  S('sphereaxial-307a', 'node tests/exp-w307a-sphereaxial.mjs', ['tests/out/sphereaxial-w307a.json'], 90, { secSource: 'w307a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/sphereaxial-w307a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第307便a: 軸引きずりの球面の核(受け手の球面の剛体回転 ½∇×u —— 赤道で逆・軸で同じ向き・角度分布は分母の距離則に依る)の参照の求積とエンジンの opt-in の一致・回転の位置の剛体の步(rotStep:"rigid")' }),
  // ==== 第307便a の塊(ここまで)====
  // ==== 第307便b の塊(ここから)====
  // ---- 第307便b(原仮定者の裁定(第100報)・決断事項 AN345 ③⑤・統括の検証項目 R210): **三次元の明示潮汐(CTL のベクトル形)と内部熱・放射の器**(段 P〔純関数〕・E〔エンジンの 1 回の
  //   評価 = 純関数〕・Z〔二次元の極限のビット同一〕・L〔非共面の帳簿・角運動量〕・C〔回転の共変〕・K〔チェックポイント〕・H〔内部熱〕・S〔同期へ向かう時間発展と平均した式〕・
  //   R〔🌋🏀 と木星–イオの規格化した率 —— k₂ = 1・Δt = 1 s〕・X〔velocity:"xdot" の三次元〕)。写しは器の中で組む(在位の本の宣言は変えない)。html だけを読む・1 プロセス。
  //   所要は第307便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('tide3d-307b', 'node tests/exp-w307b-tide3d.mjs', ['tests/out/tide3d-w307b.json'], 30, { secSource: 'w307b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/tide3d-w307b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第307便b: 三次元の明示潮汐(CTL のベクトル形 —— z の力・3 成分のトルク・慣性自転とその軸へのブレーキ・反作用・帳簿)と天体の内部熱・放射(線形の緩和)—— 二次元の極限・恒等式・共変・状態の契約・同期への時間発展・規格化した率' }),
  // ==== 第307便b の塊(ここまで)====
  // ==== 第308便b の塊(ここから)====
  // ---- 第308便b(原仮定者の裁定(第101報)AN348 → (C)・(第102報)①・決断事項 AN348・AN349・AN355・統括の検証項目 R215): **元の自転軸の維持と慣性自転への駆動の器**
  //   (段 P〔純関数 —— 維持の仕事 0・P_pair・二重計上の恒等式・接点の散逸の結合〕・A〔受理〕・E〔エンジンの 1 步 = 参照〕・L〔3 体の帳簿〕・K〔チェックポイント〕・
  //   D〔二重計上の型 (a)/(b)/(c) —— 双子と非対称の二体〕・V〔🌋🏀 の写しの時間発展 —— 規格化した潮汐・β の走査〕)。写しは器の中で組む(在位の本の宣言は変えない)。
  //   html だけを読む・1 プロセス。所要は第308便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)。他の枝の段の出力・宣言には依存しない
  S('hold-308b', 'node tests/exp-w308b-hold.mjs', ['tests/out/hold-w308b.json'], 30, { secSource: 'w308b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/hold-w308b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第308便b: 元の自転軸の維持(垂直な分 —— 維持のトルクを帳簿へ・仕事 0)と慣性自転への駆動(平行な分 —— 候補の応答則)・源への反作用・供給項・別に要るエネルギーの帳簿と、相互の引きずりと反作用の二重計上の型・金星と木星の写しの時間発展' }),
  // ==== 第308便b の塊(ここまで)====
  // ==== 第309便b の塊(ここから)====
  // ---- 第309便b(原仮定者の裁定(第103報)AN356・AN358・(第104報)AN362・統括の検証項目 R219): **維持の型・背景の口座・内部熱の器**
  //   (段 P〔純関数 —— 例の値・桁落ちの対照・復元の力積の和・実際の仕事 0・口座の和・赤道の歯車・熱の時間の型〕・A〔受理〕・E〔エンジンの 1 步 = 参照〕・
  //   L〔維持の門・表示の門・口座〕・T〔dt の走査 —— 1 步の型は 1/h・τ_hold の型は不変〕・K〔チェックポイント〕・S〔状態の契約〕・D〔τ_C の駆動の型との比較〕・
  //   V〔🌋🏀 の写し —— sphere・bevel・dt の走査・潮汐の内部熱へ〕)。写しは器の中で組む(在位の本の宣言は変えない)。html だけを読む・1 プロセス。
  //   所要は第309便b の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)。他の枝の段の出力・宣言には依存しない
  S('maintain-309b', 'node tests/exp-w309b-maintain.mjs', ['tests/out/maintain-w309b.json'], 10, { secSource: 'w309b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/maintain-w309b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第309便b: 維持の型(軸も慣性自転の速さも引きずりで変えない)・1 步の量(軸のコストと実際の仕事 0・符号つきの速さの差・復元の力積)・背景の口座(流入と流出)・内部熱(潮汐の E_i へ / 帳簿だけ)・熱の時間の型("step" は 1/h・{tauHold} は刻みに依らない)の器と金星・木星の写し' }),
  // ==== 第309便b の塊(ここまで)====
  // ==== 第310便b の塊(ここから)====
  // ---- 第310便b(決断事項 AN370・AN373・AN365・AN371・統括の検証項目 R223): **対の熱の相反の測定と帳簿の欄の器**
  //   (段 P〔純関数〕・R〔維持の型の写しで対ごとの 1 次 E⁽¹⁾_{i←j} —— 新則 invsq・旧則 sphere・bevel × 太陽–惑星・木星–イオ・第三体あり〕・T〔非対称の 2 球〕・
  //   F〔帳簿の流れ —— 受け手ごとの局所の記帳か〕・U〔AN373 の表 —— 新則の写しの abs(u(0))/abs(V_obs,i − V_obs,k)・第309便c の正本の参照を並べる〕・
  //   H〔帳簿の欄 —— 間隔が未宣言・{tauHold} の基準・実際の内部熱/帳簿の維持のコスト/背景からの供給〕)。写しは器の中で組む(在位の本の宣言は変えない)。
  //   html と第309便c の正本 recheck-w309c.json を読む・1 プロセス。所要は第310便b の枝の実測(正本の elapsedS)
  S('pairheat-310b', 'node tests/exp-w310b-pairheat.mjs', ['tests/out/pairheat-w310b.json'], 5, { secSource: 'w310b-branch', node: true, after: ['recheck-309c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/pairheat-w310b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第310便b: 維持の型の E_speed の 1 次の対の両側(相反の関係 I_i c_ij = I_j c_ji の破れ —— 新則・旧則・第三体・非対称の 2 球)・帳簿の流れ(受け手ごとの局所の記帳)・AN373 の移動の指標の表・帳簿の欄(間隔が未宣言・内部熱/維持のコスト/供給)の器' }),
  // ==== 第310便b の塊(ここまで)====
  // ==== 第307便c の塊(ここから)====
  // ---- 第307便c(原仮定者の裁定(第100報)「観測の自転を慣性軸回転と引きずり軸回転に分解する」「観測の自転が安定なら、引きずり軸回転と潮汐のブレーキが釣り合う」・
  //   決断事項 AN345 ④・統括の検証項目 R211): **金星・木星の観測の自転の分解の器と「釣り合い」の式**(段 K〔純関数の確かめ〕・D〔4 構成の瞬間の分解 × 求積 8/12/16〕・
  //   R〔源の半径・受け手の自己・宣言の ε・分母を受け手の中心で固定〕・P〔対と行の分母〕・A〔係数の走査〕・T〔瞬間の潮汐の率〕・E〔釣り合いの仮説 A/B/C の時間発展〕)。
  //   html は本の宣言を読むだけ(🌋・🏀・木星系の二次元の本 —— 宣言から探す)。軸引きずりの球面の核・三次元の CTL・内部熱は器の参照の純関数(エンジンの式ではない —— 他の枝の段・宣言に依存しない)。
  //   所要は第307便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('spindecomp-307c', 'node tests/exp-w307c-spindecomp.mjs', ['tests/out/spindecomp-w307c.json'], 12, { secSource: 'w307c-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/spindecomp-w307c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第307便c: 金星・木星の観測の自転の分解(太陽–金星・太陽–木星・木星–イオ・太陽–木星–イオ —— 球面の回転引きずりの場の受け手の球面の剛体回転成分)・係数の走査・対と行の分母・「釣り合い」の仮説 A/B/C の時間発展(三次元の CTL と内部熱の参照の純関数 —— 値だけ・エンジンと宣言は変えない)' }),
  // ==== 第307便c の塊(ここまで)====
  // ==== 第308便a の塊(ここから)====
  // ---- 第308便a(原仮定者の裁定(第101報)・決断事項 AN346・AN347・AN354・統括の検証項目 R214): **軸引きずりの鏡映の核の参照の器**(段 G〔幾何・共変・鏡映〕・
  //   K〔分母の 3 つの型で bevel と "sphere" の比較〕・L〔エンジンの inertialDrag3AxialBevelAt と参照の求積 + 数値の微分〕・S〔遠方の M1 の外部の級数と求積〕・
  //   V〔受け手の体積平均と中心〕・E〔🔩🪛🍥🍩 の写しに axialModel:"bevel" を宣言した走行・極の受け手の写し〕・P〔第307便c の 4 構成で ω_D/ω_obs・対ごとの分母〕)。
  //   本の宣言は変えない(写しは器の中で組む)。html だけを読む・1 プロセス。第307便a・c の器の関数を import する(宣言から探す —— 他の段の出力は読まない)。
  //   所要は第308便a の枝の実測(正本の elapsedS)
  S('bevel-308a', 'node tests/exp-w308a-bevel.mjs', ['tests/out/bevel-w308a.json'], 20, { secSource: 'w308a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/bevel-w308a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第308便a: 軸引きずりの鏡映の核(源の自転を受け手への向きについて鏡映した軸 —— 角度差の 2 倍で傾く・赤道で逆・45° で 90°・軸へ sinθ で弱まる)の参照とエンジンの opt-in の一致・遠方の M1 の外部の級数・体積平均・本の写し・金星/木星/イオの ω_D/ω_obs' }),
  // ==== 第308便a の塊(ここまで)====
  // ==== 第308便c の塊(ここから)====
  // ---- 第308便c(原仮定者の裁定(第102報)②「太陽の観測値の自転と要求される慣性自転の乖離・銀河の慣性自転に由来する引きずり軸回転の比率」・①「相互の引きずりに反作用を
  //   返すと二重計上にならないか」・原仮定者の裁定(第101報)・決断事項 AN355・AN348・統括の検証項目 R216): **要求される太陽の慣性自転と銀河を源とする引きずり軸回転の見積もりの器**
  //   (段 K〔純関数の確かめ〕・S〔在位の惑星 7 本と木星 → イオの R1/R2 の限界・向きの整合・7 本の共通部分〕・G〔銀河の幾何と源の宣言の走査・分解の候補・在位の銀河の本の記録〕・
  //   M〔相互の駆動の方式 (a)(b)(c1)(c2)〕・C〔収縮の診断〕)。html は本の宣言を読むだけ(宣言から探す —— 惑星 7・木星系・銀河 3)。鏡映の核・curl の核・三次元の CTL は
  //   器の参照の純関数(同じ便の他の枝のエンジン・段・宣言に依存しない)。所要は第308便c の枝の実測(正本の elapsedS)
  S('sunspin-308c', 'node tests/exp-w308c-sunspin.mjs', ['tests/out/sunspin-w308c.json'], 5, { secSource: 'w308c-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/sunspin-w308c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第308便c: 要求される太陽の慣性自転(R1 = 等しく反対のトルクで P_pair ≤ 0・R2 = 散逸の結合の鏡映の核 A = 1)と銀河を源とする引きずり軸回転の見積もり(幾何・源の宣言の走査・分解の候補)・相互の引きずりの二重計上の参照・収縮の診断(値だけ・エンジンと宣言は変えない)' }),
  // ==== 第308便c の塊(ここまで)====
  // ==== 第309便a の塊(ここから)====
  // ---- 第309便a(原仮定者の裁定(第103報)「正確な引きずり(修正版)」・第104報 AN363・決断事項 AN359・AN363・統括の検証項目 R218): **新しい引きずり則と dragCore の既定の参照の器**
  //   (段 Q〔K2・M2 と導関数 —— 閉じた式と源の球の直接の 3 次元の求積〕・P〔点のエンジンと lib〕・A〔比の平均と平均の比・次数の収束〕・E〔配置の走査と本の写しの 1 步〕・
  //   T〔2 体と 3 体〕・B〔天体の写し —— 旧則の値は第308便a の正本 bevel-w308a.json から読む〕・D〔dragCore の既定の在位の数え上げと旧則の写しの走行〕・G〔受理・enabled:false・
  //   チェックポイント〕)。本の宣言は変えない(写しは器の中で組む)。html と第308便a の正本を読む・1 プロセス。所要は第309便a の枝の実測(正本の elapsedS)
  S('invsq-309a', 'node tests/exp-w309a-invsq.mjs', ['tests/out/invsq-w309a.json'], 8, { secSource: 'w309a-branch', node: true, after: ['bevel-308a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/invsq-w309a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第309便a: 新しい引きずり則(分子は源の一様球の逆二乗の体積平均 m/r²・分母はトータル〔W_bg′ + 自己の体積平均 + 他の源〕・受け手の体積の比の平均・回転は M2・軸は鏡映 × sinθ × 受け手の近遠の差分)の opt-in relativeDrag.invSq と dragCore の既定 dragCoreDefault:"cap6500km" の参照の器(独立な求積・エンジンとの一致・天体の写し・在位の数え上げ)' }),
  // ==== 第309便a の塊(ここまで)====
  // ==== 第310便a の塊(ここから)====
  // ---- 第310便a(原仮定者の裁定(第107報)・(第109報)AN380・決断事項 AN378・AN384・AN385・AN386・AN382・DECISIONS v69 §0b ②・§2・統括の検証項目 R222):
  //   **新則の受理と核の直しの器**(段 A〔Wbg2 は 0 だけの受理・outerShell・内部状態の参照の比較〕・C〔中心 r = 0 の向き〕・N〔節点の t の範囲・内蔵の宣言・在位の写しの 1 步〕・
  //   S〔外殻の核 —— 球の差・薄い殻・動径と 3 次元の求積〕・E〔外殻の受け手と源のエンジンと lib・m_d = M のビット同一・チェックポイント〕・M〔太陽–水星の写しの m_d 3 点〕・
  //   P〔自己の場の前計算と今の経路 —— 全節点・端から端の β と ω・速さ〔揮発〕〕・Z〔AN382 の今の挙動〕)。本の宣言は変えない(写しは器の中で組む)。html だけを読む・1 プロセス。
  //   所要は第310便a の枝の実測(正本の elapsedS)
  S('invsq-310a', 'node tests/exp-w310a-invsq.mjs', ['tests/out/invsq-w310a.json'], 14, { secSource: 'w310a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/invsq-w310a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/P/speed/*/table/wallSec', '/P/speed/*/direct/wallSec']) },
    note: '第310便a: 新則の受理(invSq.Wbg2 は 0 だけ —— 版 w310a-invsq-wbg0-1)・中心 r = 0 の向き・外殻の源 invSq.outerShell(一様の厚い殻と薄い殻 —— 源と受け手でそれぞれ計算・質量で重み)・自己の場の前計算(今の経路との照合と速さ)・太陽–水星の写しの m_d 3 点・AN382 の自己の無い受け手の今の挙動' }),
  // ==== 第310便a の塊(ここまで)====
  // ==== 第311便a の塊(ここから)====
  // ---- 第311便a(原仮定者の裁定(第110報)AN387 ④・(第113報)・DECISIONS v70 §0c ①・§1 AN397・決断事項 AN384・統括の検証項目 R226):
  //   **dragCore の自転と軸(新則の本だけの opt-in —— 宣言の一定のベクトル)と極薄の厚い殻の受理の防御の器**(段 T〔極薄の殻の再現と防御〕・K〔鍵の受理〕・
  //   B〔未宣言・宣言の値 = 天体のビット同一と分け方・Ω_c = 0・線形〕・R〔玩具の配置のエンジンと lib〕・M〔太陽–水星 —— 第310便d の写しの作り方〕・C〔状態の契約〕・P〔速さ —— 揮発〕)。
  //   本の宣言は変えない(写しは器の中で組む)。html と凍結の写し tests/data-w306a-decl305.json を読む・1 プロセス。所要は第311便a の枝の実測(正本の elapsedS)
  S('corespin-311a', 'node tests/exp-w311a-corespin.mjs', ['tests/out/corespin-w311a.json'], 8, { secSource: 'w311a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/corespin-w311a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/P/rows/*/evalSec/wallSec']) },
    note: '第311便a: dragCore の自転と軸 dragCore:{spin?, spinAxis?}(新則の本だけ —— 版 w311a-corespin-1・宣言の一定のベクトル・核と外殻を別に合成)と極薄の一様の厚い殻の受理の防御(求積の節点が内部に表現できるか —— AN384)・太陽–水星の写しの核の自転の表' }),
  // ==== 第311便a の塊(ここまで)====
  // ==== 第312便a の塊(ここから)====
  // ---- 第312便a(原仮定者の裁定(第114報)AN398・決断事項 AN398・統括の検証項目 R230): **減衰の比較の器**(段 K〔K_α・M_α〔α = 1, 2〕の閉じた式と独立の求積・
  //   エンジンの K1 の族の核・係数 C_α〕・P〔近点の一次の式の自己試験 —— 並進 n = 1, 2・回転の枠 k = 3, 4〕・S〔スクリーニング —— 🌡️🌋🔴 の第306便a の世代の写しの t = 0 の
  //   配置で列ごとに要る R_d・並び・木星/地球/月への外挿・第311便d の正本の t_D と見積りを読む〕・E〔一貫した K1 の opt-in のエンジン —— 受理・玩具の配置の lib との照合・
  //   遠方の次数・受け手の尺度・☿ の写しのミリメートルの R_d・核の自転のビット同一・K2 の読み口の不変〕)。本の宣言は変えない(写しは器の中で組む)。
  //   html・凍結の写し tests/data-w306a-decl305.json・第311便d の正本 tests/out/planet3-w311d.json を読む・1 プロセス。所要は第312便a の枝の実測(正本の elapsedS)
  S('decay-312a', 'node tests/exp-w312a-decay.mjs', ['tests/out/decay-w312a.json'], 8, { secSource: 'w312a-branch', node: true, after: ['planet3-311d', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/decay-w312a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第312便a: 減衰の比較(AN398 —— 成分を 1 つずつ変えた列のスクリーニング: 基準 K2・一貫した K1・回転だけ r⁻²・軸だけ・自己の場の質量の次数 γ = 0 —— 3 惑星の一次の近点の式が要る R_d と並び・外挿)と一貫した K1 の重みの opt-in invSq.kernel:"k1"(版 w312a-invsq-k1-1)の照合' }),
  // ==== 第312便a の塊(ここまで)====
  // ==== 第313便a の塊(ここから)====
  // ---- 第313便a(原仮定者の裁定(第115報)AN399・AN402・決断事項 AN403・AN404・統括の検証項目 R234): **K1 の規則の鍵 invSq.rdRule:"kappaM" と外殻の受け手 invSq.shellRecv の器**
  //   (段 A〔受理の表〕・R〔太陽・水星・金星・地球・月・火星・木星の R_d = κ₀m と閉じた式・r_s との比・規則と器の写しの明示の dragCore のビット同一〕・B〔外殻の受け手 —— ☿ の写しの
  //   m_d/M × outerShell × shellRecv の β・回転・軸と近距離の場〕・E〔3 惑星・木星・太陽と地球と月の写しの K1 + 規則の受理・分解・步・質量の下限の記録〕)。本の宣言は変えない
  //   (写しは器の中で組む)。html と凍結の写し tests/data-w306a-decl305.json を読む・1 プロセス。所要は第313便a の枝の実測(正本の elapsedS)
  S('kappam-313a', 'node tests/exp-w313a-kappam.mjs', ['tests/out/kappam-w313a.json'], 8, { secSource: 'w313a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/kappam-w313a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第313便a: K1 の規則の鍵 invSq.rdRule:"kappaM"(全天体 R_d = κ₀m_d —— κ₀ = 10G/(C₁c²) の一次の値・cap を見ない・エンジンが使う質量 —— 版 w313a-invsq-k1-kappam-1)と外殻の受け手 invSq.shellRecv:"core"(版 w313a-shellrecv-1)の受理・規則の表・外殻の受け手の表(AN403 の材料)・写しの步' }),
  // ==== 第313便a の塊(ここまで)====
  // ==== 第309便c の塊(ここから)====
  // ---- 第309便c(原仮定者の裁定(第103報)AN355・AN357・(第104報)AN362・AN363・(第105報)AN364・統括の検証項目 R220): **観測の自転と移動の初期値の分解の門と AN357 の再確認の器**
  //   (段 K〔参照の純関数の確かめ〕・E〔エンジンの門 —— G = 0 の写し 3 体: 不動点・最初の步の Δx/h と rotA・firstStep:"zero"・チェックポイント・分解し直し・非収束・受理〕・
  //   P〔在位の惑星 7 本の写し —— 今のエンジンの法則で ω_D∥/Ω・|u(0)|/|V|・第296便b の逆写像との差・最初の步〕・R〔修正版の引きずりの参照: 惑星 7 本・木星 → イオ・太陽 –木星 –イオ・
  //   太陽 + 惑星 7 の ω_D(0)・ω_I(0)・v(0)・熱の率・背景の口座〕)。html は本の宣言を読み(宣言から探す —— 惑星 7・木星系・銀河 3)、エンジンの build・step・読み口を呼ぶ。
  //   同じ便の他の枝の正本に依存しない(修正版の引きずりは器の参照の純関数 —— 第309便a のエンジンとは統合の後に照合)。所要は第309便c の枝の実測(正本の elapsedS)
  S('recheck-309c', 'node tests/exp-w309c-recheck.mjs', ['tests/out/recheck-w309c.json'], 6, { secSource: 'w309c-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/recheck-w309c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第309便c: 観測の自転と移動の初期値の分解(spinDrag.initSpin・relativeDrag.initMotion —— 不動点と逆写像の照合・最初の步の u(0)・チェックポイントで分解し直さない)の門と、修正版の引きずり(m/r² の球の体積平均・トータルの分母・比の平均・M₂・鏡映 × sinθ × 近遠の差分・R_d = min(R, 6.5e6 m))での AN357 の再確認の表' }),
  // ==== 第309便c の塊(ここまで)====
  // ==== 第310便d の塊(ここから)====
  // ---- 第310便d(原仮定者の裁定(第109報)AN380・決断事項 AN384〜AN386・AN336・統括の検証項目 R225): **太陽の m_d の掃引の器**(段 K〔外殻の核 —— 厚い殻・薄い殻と
  //   独立の 3 次元の求積〕・P〔近点の一次の式の自己試験〕・E〔エンジンと参照の t = 0 の照合〕・S〔m_d の対数の格子の表と近点への寄与の見積り〕・R〔エンジンの近点 ——
  //   🌡️ の第306便a の世代の写しを新則に置き換えた E1・dragCore の球 R_obs の E2・対照 C0/C1 × h/h2〕・Z〔標的 1PN + A1 と届くか〕)。在位の本の宣言は変えない
  //   (写しは器の中で組む)。html・凍結の写し tests/data-w306a-decl305.json・第306便a の正本(在位の値の列)・観測の記録 CSV 2 本を読む。1 プロセス。
  //   所要は第310便d の枝の実測(正本の elapsedS)。外殻の鍵の掃引(--md)は統合の後の 2 段目(正本は別名 —— 鎖では走らせない)
  S('mdsweep-310d', 'node tests/exp-w310d-mdsweep.mjs', ['tests/out/mdsweep-w310d.json'], 800, { secSource: 'w310d-branch', node: true, after: ['an336-306a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/mdsweep-w310d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/R/rows/*/*/wallSec']) },
    note: '第310便d: 太陽の m_d の掃引の材料(外殻〔一様の厚い殻・比較に薄い殻〕の参照の核と独立の求積・m_d の表・近点への寄与の一次の見積り・エンジンの近点 E1〔m_d = M☉〕と E2〔m_d → 0⁺ の代理〕・標的 1PN + A1 に届くか —— フィットの値を在位へ入れない)' }),
  // ==== 第310便d の塊(ここまで)====
  // ==== 第311便b の塊(ここから)====
  // ---- 第311便b(原仮定者の裁定(第110報)・(第113報)・決断事項 AN389・AN382・AN390・AN395・統括の検証項目 R227): **銀河の一様軸引きずりと新則の受け手の制限・分解の拒否の器**
  //   (段 A〔galaxyAxial の受理・受け手の制限〔宣言の質量 m > 0〕・分母の下限の分解の拒否〕・B〔同じ状態の build のビット同一・孤立の 1 体・二体・明示の 0・実行時の質量 0・
  //   非有限の行・分母の小さい行〕・G〔銀河の角運動量の向きと尺度 V₀/R₀〕・D〔新則の太陽系の写し —— 太陽 + 水星・金星・地球・火星・木星 × ω_G の格子 f = 0〜10 ×
  //   水星の 2 公転: 軸の向き・軌道法線との角・天体どうしの角・維持の型のコスト・initSpin〕)。本の宣言は変えない(写しは器の中で組む)。html だけを読む・1 プロセス。
  //   所要は第311便b の枝の実測(正本の elapsedS)
  S('galaxial-311b', 'node tests/exp-w311b-galaxial.mjs', ['tests/out/galaxial-w311b.json'], 300, { secSource: 'w311b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/galaxial-w311b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第311便b: 銀河の一様軸引きずり relativeDrag.galaxyAxial(新則の本だけ・opt-in・受け手の軸の ω に同じ ω_G を足す —— 分母・β・並進は不変)の受理とビット同一の確かめ・新則の受け手は宣言の質量 m > 0(受理で拒否)・観測の移動の分解の分母の下限 1 − Σβ ≥ 1e-2(motionDenomSmall)・非有限の行の帳簿・ω_G の格子(尺度 V₀/R₀ —— 大きさは未定 AN395)の診断' }),
  // ==== 第311便b の塊(ここまで)====
  // ==== 第312便b の塊(ここから)====
  // ---- 第312便b(原仮定者の裁定(第114報)・決断事項 AN395・統括の検証項目 R231): **銀河の一様軸引きずりの受け手の R_d の応答(galaxyAxial.rdPow・refRadius)と
  //   今の軸の核(bevel)の自然な応答の次数の診断の器**(段 A〔rdPow・refRadius の受理・物理の単位〕・B〔省略のビット同一・同じ状態の build・孤立の比・位置の不変・
  //   同じ R_d の双子・R_ref の既定〕・N〔二体の写しで受け手の R_d・質量・外殻を変えた軸の ω の次数 × 距離 0.0387〜387 au —— 一様の極限〕・X〔第311便b の太陽系の写し ×
  //   rdPow 0・1・2 × ω_G = f Ω_ref〔f = 10⁻²・1〕× 水星の 2 公転: 軸の向き・軌道法線との角・同じ R_d の対と違う R_d の対の軸の角・維持の型〕)。本の宣言は変えない
  //   (写しは器の中で組む)。html だけを読む・1 プロセス。所要は第312便b の枝の実測(正本の elapsedS)
  S('galaxialrd-312b', 'node tests/exp-w312b-galaxialrd.mjs', ['tests/out/galaxialrd-w312b.json'], 600, { secSource: 'w312b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/galaxialrd-w312b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第312便b: 銀河の一様軸引きずりの受け手の R_d の応答 galaxyAxial.rdPow・refRadius(opt-in —— ω_G × (R_d/R_ref)^q・位置に依らない・省略は第311便b とビット同一・β と並進は不変)の受理とビット同一の確かめ・今の軸の核の自然な応答の次数(R_d・質量・外殻・距離)・同じ R_d の対と違う R_d の対の軸の角・ω_G の格子(尺度 V₀/R₀ —— 大きさと q は未定 AN395)' }),
  // ==== 第312便b の塊(ここまで)====
  // ==== 第311便d の塊(ここから)====
  // ---- 第311便d(原仮定者の裁定(第110報)AN387・(第111報)AN391・決断事項 AN392・AN386・AN396・AN336・統括の検証項目 R229): **3 惑星(水星・金星・火星)の dragCore の探索の器**
  //   (段 T〔標的 1PN + A1 と G_loc の分 —— q00・q10 × h/h2〕・S〔一次の見積り —— t = 0 の写しの β の R_d の表・rd_est・m_d の床・太陽の m_d の効き〕・E〔各惑星の q11(θ₀)・
  //   水星の R_d の格子 3 点・代表の点の q01 —— h と h/2〕・R〔根の区間・割線・3 惑星の R_d/R の表〕・G〔数値の門 —— 観測の 3σ ではない〕)。在位の本の宣言は変えない
  //   (写しは器の中で組む)。html・凍結の写し tests/data-w306a-decl305.json・第306便a の正本(標的の照合)・観測の記録 CSV 2 本を読む。走行は子プロセス 2 本(workers 2)。
  //   所要は第311便d の枝の実測(正本の elapsedS 2992 s —— 他の枝と同じ容器で並走・負荷 8〜13。空いた容器では約 1600 s の見込み)。重い掃引(3 惑星の格子・細分・m_d・太陽の m_d・h/4)は統合の後の 2 段目(正本は別名 —— 鎖では走らせない)
  S('planet3-311d', 'node tests/exp-w311d-planet3.mjs', ['tests/out/planet3-w311d.json'], 3000, { secSource: 'w311d-branch', node: true, workers: 2, after: ['an336-306a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/planet3-w311d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/stats/wallByKind/*/wallSec']) },
    note: '第311便d: 3 惑星の dragCore の探索の材料(4 つの走行 q00/q10/q01/q11・G_loc の宣言を固定して差し引く・惑星の R_d の格子と根の区間・数値の門 abs(r) ≤ max(3 × 帯, 0.01″/世紀)・R_d/R が 3 惑星でそろうかの表 —— 探索の値を在位へ入れない)' }),
  // ==== 第311便d の塊(ここまで)====
  // ==== 第312便d の塊(ここから)====
  // ---- 第312便d(原仮定者の裁定(第114報)・決断事項 AN398・AN396・AN336・統括の検証項目 R233): **確認の器**(🏀 jupiterSunInertial3d と 🌦️ earthMoonSunInertial3d の三体 ——
  //   3 惑星の探索の正本 planet3-w311d.json から決めた規則〔既定は R_d²/(m p) の平均〕で R_d を置いて残差を測る。合わせない・1 つの天体に 1 つの宣言・太陽は固定・
  //   G_loc の分は各系で・地球は 1PN の式の値だけの参照・月は 118 公転の emx4 の窓)。段 E〔🏀 の 4 つの走行 × h/h2・🌦️ の q00/q10 × h/h2 と q11 × h〕・T〔標的と G_loc の分〕・
  //   C〔規則の表・受理の目安・t = 0 の β・残差と数値の門・月の診断・所要と 2 段目の費用〕。在位の本の宣言は変えない(写しは器の中で組む)。html・凍結の写し 2 つ
  //   (tests/data-w306a-decl305.json と器の中の 🌦️ の写し)・planet3 の正本・第306便a の正本・観測の記録 CSV 2 本を読む。走行は子プロセス 2 本(workers 2)。
  //   所要は第312便d の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)。K1 の確認の系(2 段目)は統合の後に統括(正本は別名 —— 鎖では走らせない)。
  //   同じ便で段 planet3-311d の器を v2 に(版 w312d-planet3-2 —— AN396 の採用の欄・門の直し・C₂ の実測。命令・出力・所要は同じ・段 T・S・E・R の値は v1 とビット同一)
  S('confirm-312d', 'node tests/exp-w312d-confirm.mjs', ['tests/out/confirm-w312d.json'], 1225, { secSource: 'w312d-branch', node: true, workers: 2, after: ['planet3-311d', 'an336-306a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/confirm-w312d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/C/cost/rows/*/wallSec', '/C/cost/rate/*/rateStepsPerSec', '/C/cost/stage2/*/*/spentSec']) },
    note: '第312便d: 確認の器(3 惑星の規則で 🏀 木星と 🌦️ 太陽と地球と月に R_d を置き、4 つの走行 q00/q10/q01/q11 で残差 r = q11 − q00 − q⋆ を測る —— 合わせない・1 つの天体に 1 つの宣言・月の p は地球のまわりと太陽のまわりで定まらない〔表〕・在位へ入れない)' }),
  // ==== 第312便d の塊(ここまで)====
  // ==== 第313便b の塊(ここから)====
  // ---- 第313便b(原仮定者の裁定(第115報)・決断事項 AN395・AN399・AN402・統括の検証項目 R235): **一様軸引きずりの受け手の質量の次数(galaxyAxial.massPow・refMass ——
  //   K1・rdPow 1 と一緒にだけ)と K1 の核の自然な応答を規則の値(ミリメートル)の R_d で測る器**(段 A〔massPow・refMass の受理・K1 と rdPow 1 の条件・物理の単位〕・
  //   B〔rdPow だけの読み口・同じ状態の build・孤立の比〔R_d 2 倍 → 2 倍・質量 10 倍 → 0.1 倍〕・位置の不変・R_d/m が同じ双子・R_ref の既定・下限で持ち上げた質量〕・
  //   N〔二体の写し —— 受け手 R_d = κ₀m・源 R_d = κ₀M☉ —— の軸の ω の次数 × 距離 0.387〜38.7 au × 求積の次数 8・16 × 原点・同じ R_d/m の対照〕・
  //   X〔太陽系の写し —— 全天体 R_d = κ₀m・K1 —— × ω_G = f Ω_ref〔f = 10⁻²・1〕× 水星の 2 公転: 共通の係数・1 天体だけ規則から外した写し・q = 0 と rdPow 1 だけの比較・
  //   観測の初期自転の分解〕)。本の宣言は変えない(写しは器の中で組む)。html だけを読む・1 プロセス。所要は第313便b の枝の実測(正本の elapsedS)
  S('galaxialrdm-313b', 'node tests/exp-w313b-galaxialrdm.mjs', ['tests/out/galaxialrdm-w313b.json'], 300, { secSource: 'w313b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/galaxialrdm-w313b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第313便b: 一様軸引きずりの受け手の質量の次数 galaxyAxial.massPow −1・refMass(K1・rdPow 1 と一緒にだけ —— ω_G (R_d,i/R_ref)(m_ref/m_i)・位置に依らない・省略と rdPow だけの宣言は第312便b とビット同一・β と並進は不変)の受理とビット同一の確かめ・K1 の核の自然な応答 R_d¹·m⁻¹·r⁻³ を規則の値(ミリメートル)の R_d で(丸めの尺度 ε r/R_d と同じ R_d/m の対照)・全天体 κ₀m で共通の係数と天体どうしの軸の角・1 天体だけ規則から外した写し・ω_G の格子(尺度 V₀/R₀ —— 大きさは未定 AN395)' }),
  // ==== 第313便b の塊(ここまで)====
  // ==== 第313便d の塊(ここから)====
  // ---- 第313便d(原仮定者の裁定(第115報)AN399・AN402・決断事項 AN401・AN405・AN396′・AN336・統括の検証項目 R237): **K1 の確認の系の正本(h/4 まで)と小さい係数の分解の表**
  //   (段 P〔t = 0 の写しの宣言の印字 —— 全天体 κ₀m・κ₀ の閉じた式〕・T〔標的の列 —— q_1PN・A1 の暦表ごとの列・η・有限質量比の予測・G の値〕・E〔3 惑星 q00/q10/q11(κ₀)× h・h/2・h/4 と
  //   h/4 の κ の割線の細分〔ε_fit まで〕・🏀 q00/q10/q01/q11 × h・h/2・h/4・🌦️ q00/q10/q11 × h・h/2〕・K〔κ₀ の残差の表〕・R〔根の κ_i/κ₀ と採用の欄〕・D〔分解の表と候補の感度の並び〕・
  //   M〔月の診断・所要と 2 段目の費用〕)。在位の本の宣言は変えない(写しは器の中で組む)。html・凍結の写し tests/data-w306a-decl305.json・第306便a の正本(標的の照合)・
  //   観測の記録 CSV 2 本を読む(planet3 と confirm の正本は読まない —— κ₀ は閉じた式で固定)。走行は子プロセス 2 本(workers 2)。所要は第313便d の枝の実測(正本の elapsedS 7248 s ——
  //   他の枝と同じ容器で並走・QA_FAST の枠の間は子プロセスの 1 本を止めた〔約 51 分〕。空いた容器では約 3500 s の見込み)。🌦️ の h/4 と月の長い窓は統合の後の 2 段目(正本の外 —— 費用の見積りは段 M)
  S('k1confirm-313d', 'node tests/exp-w313d-k1confirm.mjs', ['tests/out/k1confirm-w313d.json'], 7250, { secSource: 'w313d-branch', node: true, workers: 2, after: ['an336-306a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/k1confirm-w313d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/M/cost/rows/*/wallSec', '/M/cost/rate/*/rateStepsPerSec', '/M/cost/stage2/*/*/spentSec', '/M/planetCost/*/wallSec']) },
    note: '第313便d: K1 の確認の系の正本(太陽を含む全天体に R_d = κ₀m —— κ₀ = 10G/(C₁c²) 固定・合わせない。3 惑星・🏀 木星は h/4 まで・🌦️ は h/2 まで。r_1PN と暦表ごとの r_{1PN+A1}・有限質量比の予測 (4/3)η q_1PN・G の値の列・3 惑星の根の κ_i/κ₀〔h/4 の割線・ε_fit まで〕・小さい係数の分解の表 —— 在位へ入れない)' }),
  // ==== 第313便d の塊(ここまで)====
  // ==== 第314便a の塊(ここから)====
  // ---- 第314便a(原仮定者の裁定(第116報)AN404「R_d は観測半径を超えても受理する。超えた場合の表示も用意する」・AN403/AN409・決断事項 AN411 の推奨の型・統括の検証項目 R238):
  //   **R_d > 観測半径の受理と表示の器**(段 A〔受理の表 —— K1 × 規則/省略/明示 × 超過/内・K2 × massFrac 1/0.5・外殻 + 超過・点・正と有限・cap・旧則〕・W〔警告の文〕・
  //   N〔中性子星 1.4 M☉・R 12 km と試験粒子の写しの走行 —— R_d の和の 3・1.5・0.8 倍・読み口 radiusExcess・重なりは数える〕・S〔太陽系の写し —— 超過なし・警告 0〕)。
  //   本の宣言は変えない(写しは器の中で組む)。html と凍結の写し tests/data-w306a-decl305.json を読む・1 プロセス。所要は第314便a の枝の実測(正本の elapsedS)
  S('rdexcess-314a', 'node tests/exp-w314a-rdexcess.mjs', ['tests/out/rdexcess-w314a.json'], 3, { secSource: 'w314a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/rdexcess-w314a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第314便a: R_d > 観測半径の受理(新則 invSq の本 —— K1 は規則・省略・明示の 3 経路・K2 は massFrac = 1 だけ・外殻の組は拒否)と受理の警告・読み口 radiusExcess(版 w314a-rd-excess-1)・中性子星の写しの走行(重なりは今のまま数える)・太陽系の写しに超過が無いこと' }),
  // ==== 第314便a の塊(ここまで)====
  // ==== 第314便b の塊(ここから)====
  // ---- 第314便b(原仮定者の裁定(第116報)の補足「R_d = κm を重力半径 2κm へ置き換えて引きずりの式を合わせた場合を検討 —— κ の認識が違い複雑化する場合は採用せず解説」・
  //   統括の検証項目 R239): **R_d の倍率の器**(段 K〔式の整理 —— C₁・κ₀ = 10G/(C₁c²)・10/C₁・5/C₁・天体の表〕・S〔🌡️・🏀 の写しの受け手だけ・源だけ・両方の R_d を
  //   a ∈ {C₁/10, C₁/5, 1/2, 2} 倍 —— t = 0 の β・回転の係数・軸の ω の比と冪・戻す係数〕・R〔宣言の長さ ℓ = r_s・内部の R_eff = (5/C₁)ℓ の同値〕・P〔☿ の q00・q10・q11 × a ∈ {1, C₁/10,
  //   C₁/5, 2}・刻み h・2 公転 —— D_G の比〕・C〔結論 —— 採用しない〕)。本の宣言・エンジン・κ₀ は変えない(写しは器の中で組む)。html と凍結の写し tests/data-w306a-decl305.json を読む・
  //   1 プロセス。所要は第314便b の枝の実測(正本の elapsedS)
  S('rdscale-314b', 'node tests/exp-w314b-rdscale.mjs', ['tests/out/rdscale-w314b.json'], 120, { secSource: 'w314b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/rdscale-w314b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/P/runs/*/wallSec']) },
    note: '第314便b: R_d を重力半径へ置き換える場合の検討(R_d = κ₀m は Gm/c² の 10/C₁ 倍・r_s の 5/C₁ 倍・置き換えの倍率 a の t = 0 の冪〔受け手だけ 1・1・1・源だけ 0・2・2・両方 1・3・3〕・☿ の近点の D_G の比・宣言の長さだけの再パラメータ化の同値 —— 結論は採用しない。κ₀・規則の鍵は今のまま)' }),
  // ==== 第314便b の塊(ここまで)====
  // ==== 第314便c の塊(ここから)====
  // ---- 第314便c(原仮定者の裁定(第116報)の補足・決断事項 AN410〔推奨〕・AN405・AN401・AN396′・AN336・統括の検証項目 R240): **外惑星 3 本(🟡🔷💙)の K1 の確認**(段 k1outer-314c ——
  //   太陽を含む全天体に R_d = κ₀ × エンジンの質量〔規則の鍵 rdRule:"kappaM" とビット同一の型〕・q00/q10/q11 × h・h/2・h/4 × 16 公転の入れ子の窓 4・8・16・主の窓は実測・
  //   相対の門〔AN410 の推奨の型〕・小さい係数の分解の表の延長)と **🌦️ の h/4・月の 354 公転の正本化**(段 k1em-314c —— `--stage em`・K1 の確認の器の走行の関数をそのまま)。
  //   2 段は同じ器(tests/exp-w314c-k1outer.mjs)・別の正本。**k1confirm-313d の after に連ねない**(第313便d の正本は読まない —— 文書の表〔tests/lib-w314c-k1doc.mjs〕で並べる)。
  //   html・凍結の写し tests/data-w306a-decl305.json・第306便a の正本(標的の照合)・観測の記録 CSV 2 本を読む。走行は子プロセス 2 本(workers 2)。所要は第314便c の枝の実測
  //   (正本の elapsedS —— 他の枝と同じ容器で並走: k1outer 1965.5 s〔引きずりの走行の CPU 3708 s・引きずりなし 213 s を 2 本で〕・k1em 2613.7 s〔🌦️ q11 h/4 2584.4 s と q11 354 公転 1943.6 s を 2 本で —— 最長の 1 本が段の所要を決める〕)。
  S('k1outer-314c', 'node tests/exp-w314c-k1outer.mjs', ['tests/out/k1outer-w314c.json'], 1970, { secSource: 'w314c-branch', node: true, workers: 2, after: ['an336-306a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/k1outer-w314c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/cost/rows/*/wallSec', '/cost/rate/rateStepsPerSec']) },
    note: '第314便c: 外惑星 3 本(🟡 土星・🔷 天王星・💙 海王星 —— AN336 の在位の写し)の K1 の確認の正本(太陽を含む全天体 R_d = κ₀ × エンジンの質量・κ₀ 固定・合わせない。h・h/2・h/4 × 窓 4・8・16 公転〔同じ走行の入れ子〕・r_1PN と r/q_1PN・有限質量比の予測・外惑星の門〔絶対 ε_fit・相対 1e-2 q_1PN・数値の帯 —— AN410 の推奨の型〕・小さい係数の分解の表の延長 —— 在位へ入れない)' }),
  S('k1em-314c', 'node tests/exp-w314c-k1outer.mjs --stage em', ['tests/out/k1em-w314c.json'], 2620, { secSource: 'w314c-branch', node: true, workers: 2, after: ['an336-306a', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/k1em-w314c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/cost/rows/*/wallSec']) },
    note: '第314便c: 🌦️ 太陽と地球と月の K1 の確認の h/4(q00・q10・q11 —— 月 118 公転・地球 8 公転)と月の長い窓 354 公転(刻み h —— 引きずりの有無の差)の正本(第313便d の K1 の確認の器の写しと走行の関数のまま・統括の 2 段目の値とビットで照合 —— 在位へ入れない)' }),
  // ==== 第314便c の塊(ここまで)====
  // ==== 第314便d の塊(ここから)====
  // ---- 第314便d(原仮定者の裁定(第116報)の補足「まとめた三次元サンプルの対照に geoPN=1 と geoPN=3 の両方」・統括の検証項目 R241): **三次元の geoPN=1(EIH の 1PN の 3 成分)の器**
  //   (段 A〔受理の表・走行中の門・二次元→三次元の切り替え〕・P〔☄️ の写しの太陽–水星 —— 二次元と三次元の状態のビットの比較・近点の率 × h・h/2・q_1PN〕・R〔回転の共変 3 通り〕・
  //   N〔太陽・木星・土星の人工の円軌道 —— 1PN の有無の差・Σm·v と EIH の 1PN の運動量の収支・刻みの次数〕・X〔16 体の人工の配置 —— 受理・20 步の有限・詰め替え版・独立に書いた EIH との照合・
  //   加速度の回転の共変・所要〕)。本の宣言は変えない(写しは器の中で組む)。html だけを読む・1 プロセス。所要は第314便d の枝の実測(正本の elapsedS)
  S('pn1x3d-314d', 'node tests/exp-w314d-pn1x3d.mjs', ['tests/out/pn1x3d-w314d.json'], 10, { secSource: 'w314d-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/pn1x3d-w314d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/P/rows/*/wallSec', '/R/rows/*/wallSec', '/N/rows/*/wallSec', '/N/hScan/*/wallSec',
      '/X/rows/*/build/wallSec', '/X/rows/*/run20/wallSec', '/X/rows/*/cost/wallSec', '/X/rows/*/cost/rateStepsPerSec']) },
    note: '第314便d: 三次元の geoPN=1(EIH の 1PN の 3 成分 —— Δ₃ を核の前・試験粒子形₃ を核の中 —— 二次元と同じ相)の受理の表・平面の写しで二次元とビット同一・回転の共変・N 体の運動量の収支(刻みの一次)・16 体の人工の配置の受理と有限と所要(geoPN=0・3 と並べて)—— 在位へ入れない' }),
  // ==== 第314便d の塊(ここまで)====
  // ==== 第315便a の塊(ここから)====
  // ---- 第315便a(原仮定者の裁定(第117報)・決断事項 AN414・統括の推奨 AN417/AN419/AN420・統括の検証項目 R242): **記号の体系の器**(段 K〔html の C_1 と自動 ON の許容〕・
  //   F〔記号の表・旧記号との対応・式の 3 段と太陽の数〕・L〔物理対応ロックの読込時の自動 ON の受理の表 —— html の判定と器の独立の実装〕・P〔内蔵の全本の数え —— 領域 presets "all"〕)。
  //   本の宣言・鍵・エンジンの式は変えない(読むだけ)。html と凍結の写し tests/data-w306a-decl305.json を読む・1 プロセス。所要は第315便a の枝の実測(正本の elapsedS)
  S('symbols-315a', 'node tests/exp-w315a-symbols.mjs', ['tests/out/symbols-w315a.json'], 11, { secSource: 'w315a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/symbols-w315a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第315便a: 記号の体系(X_k・Y_k・κ_D・r_s・r_d・c_0・G_0)の式の 3 段と太陽の数・物理対応ロックの読込時の自動 ON(版 w315a-physlock-auto-1 —— 値を書き直さない)の受理の表と内蔵の全本の数え' }),
  // ==== 第315便a の塊(ここまで)====
  // ==== 第315便b の塊(ここから)====
  // ---- 第315便b(決断事項 AN415・原仮定者の裁定(第116報)の補足と訂正②・原仮定者の裁定(第117報)AN414 の記号・統括の検証項目 R243): **観測半径を超えたシュヴァルツシルト半径 r_s の
  //   表示の読み口と K1 の境界の 1 点の器**(段 P〔1.4 M☉ の星の写し —— R 12 km は円なし・R 3 km は円あり・SI の閉じた式〕・E〔等号の境界〕・F〔質量の割合で不変〕・V〔本の種類で不変〕・
  //   Z〔状態を書かない〕・B〔内蔵の全本の t = 0 —— r_s > R_obs の天体の一覧・太陽系の三次元の本〕・K〔K1 の境界の 1 点の受理の表〕)。本の宣言は変えない(写しは器の中で組む)。
  //   html だけを読む・1 プロセス(段 B が全本を読み込む —— 領域は presets:"all")。所要は第315便b の枝の実測(正本の elapsedS)
  S('rsexcess-315b', 'node tests/exp-w315b-rsexcess.mjs', ['tests/out/rsexcess-w315b.json'], 14, { secSource: 'w315b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/rsexcess-w315b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第315便b: 観測半径 R_obs を超えたシュヴァルツシルト半径 r_s = 2G_0m/c_0²(全質量・本の基準値 —— 表示専用・本の種類を限らない・DFM による地平面の判定ではない)の読み口 schwarzschildExcessOf(版 w315b-rs-excess-1)の写しの表・等号の境界・質量の割合と本の種類で不変・状態を書かない・内蔵の全本の一覧と K1 の境界の 1 点(外殻なしの r_d = R ∧ massFrac < 1 を受理)' }),
  // ==== 第315便b の塊(ここまで)====
  // ==== 第315便c の塊(ここから)====
  // ---- 第315便c(原仮定者の裁定(第117報)・決断事項 AN406・AN410・AN405・AN401・AN396′・統括の検証項目 R244): **在位の惑星 7 本の K1 への移行の継ぎ目**(段 inposk1-315c ——
  //   移行した在位の本そのもの〔K1 + rdRule:"kappaM"・太陽を含む全天体 r_d = Y_k m・合わせない〕を q00・q10・q11 × h・h/2〔外惑星は h/4 も〕× 8 公転で走らせ、r_1PN = q11 − q00 − q_1PN・
  //   刻みの帯・AN410 の一様の門・凍結の写し tests/data-w315c-legacy7.json に移行の変換を当てた本と移行した本のビット同一・K1 の確認の系の行〔k1confirm-313d・k1outer-314c の窓 8〕との比較)。
  //   html・凍結の写し・第313便d と第314便c の正本を読む(after に連ねる)。走行は子プロセス 3 本(workers 3)。所要は第315便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)。
  //   移行の前の宣言を研究対象にする器(42 本 —— 段 43)は凍結の写しへ世代切替(tests/lib-w315c-legacy7.mjs の pinDecl315c —— 正本の意味的出力は移行の前と同じ・meta だけが動く)
  S('inposk1-315c', 'node tests/exp-w315c-inposk1.mjs', ['tests/out/inposk1-w315c.json'], 2700, { secSource: 'w315c-branch', node: true, workers: 3, after: ['k1confirm-313d', 'k1outer-314c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/inposk1-w315c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/B/systems/*/wallSec']) },
    note: '第315便c: 在位の惑星 7 本(🌡️🌋🔴🏀🟡🔷💙)を K1 + rdRule:"kappaM" へ移した継ぎ目の正本(移行した本そのものの r_1PN・刻みの帯・AN410 の一様の門・凍結の写し + 変換とのビット同一・K1 の確認の系の行との比較 —— Y_k は合わせない)' }),
  // ==== 第315便c の塊(ここまで)====
  // ==== 第315便d の塊(ここから)====
  // ---- 第315便d(原仮定者の裁定(第117報)・決断事項 AN413・AN414〔新記号〕・統括の検証項目 R245): **衛星 6 本の K1 の検証の器**(段 satk1-315d —— イオ・エウロパ・ガニメデ・
  //   カリスト・タイタン・トリトン × 母惑星との二体・太陽 + 母惑星 + 衛星の三体 × q00・q10・q11〔全天体 r_d = Y_k m —— 規則の鍵 rdRule:"kappaM"〕× h・h/2・h/4 × 32 公転の
  //   入れ子の窓 8・16・32)。母惑星と太陽は凍結の写し tests/data-w306a-decl305.json・在位の本は jupiterGalilean・saturnRingReal の値だけを .find で読む(在位の 🏀🟡💙 の
  //   宣言は読まない)。走行は子プロセス 2 本(workers 2)。所要は第315便d の枝の実測(他の 3 枝と同じ 4 核の容器で並走 —— 全走行の 1 回目 828.7 s〔負荷平均 7〜10〕・
  //   軸の角を atan2 へ直した 2 回目 1114.4 s〔負荷平均 10 前後〕を採る。正本は 2 回目の走行の行を再開の写し W315D_CACHE から読んで純関数の段を作り直した —— resumed 108)
  S('satk1-315d', 'node tests/exp-w315d-satk1.mjs', ['tests/out/satk1-w315d.json'], 1115, { secSource: 'w315d-branch', node: true, workers: 2, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/satk1-w315d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/cost/rows/*/wallSec', '/cost/rate/*/rateStepsPerSec']) },
    note: '第315便d: 衛星 6 本の K1 の検証の正本(二体と三体 × 引きずりの有無の差 —— 恒星周期・近点・交点・軸。近似要素の種〔観測レコードではない〕・数値の帯の判定〔観測の 3σ を付けない〕—— 在位へ入れない)' }),
  // ==== 第315便d の塊(ここまで)====
  // ==== 第316便d の塊(ここから)====
  // ---- 第316便d(原仮定者の裁定(第118報)・決断事項 AN423・AN424・統括の検証項目 R249): **衛星 6 本の三体の診断の器**(段 sath-316d —— 第315便d の本の写しと抽出をそのまま使い、
  //   6 衛星 × 二体・三体 × q00・q10・q11 × h・h/2・h/4 を 64 公転の 1 本へ延ばす〔最初の 32 公転は第315便d の走行とビット同一 —— 門 prefixSame〕・入れ子の窓 8・16・32・64・
  //   太陽の位相の調和の回帰 L・H1・H2 の診断〔条件数・率の標準誤差の膨らみ・保留の窓の予測の残差〕・表の代表は二体〔三体は太陽の効きの記録〕・トリトンの近点は判定から外す・
  //   離心率ベクトルの差)。母惑星と太陽は凍結の写し tests/data-w306a-decl305.json・第315便d の正本 tests/out/satk1-w315d.json を読む(最初の 32 公転の照合 —— after に連ねる)。
  //   走行は子プロセス 2 本(workers 2)。所要は第316便d の枝の実測(他の 3 枝と同じ 4 核の容器で並走 —— 負荷平均 3〜9・正本の 1 回目の全走行 1212.8 s を採る。
  //   正本は再開の写し W316D_CACHE から読んで行を細くし作り直した —— resumed 108)
  S('sath-316d', 'node tests/exp-w316d-sath.mjs', ['tests/out/sath-w316d.json'], 1213, { secSource: 'w316d-branch', node: true, workers: 2, after: ['satk1-315d', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/sath-w316d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/cost/rows/*/wallSec', '/cost/rate/*/rateStepsPerSec']) },
    note: '第316便d: 衛星 6 本の三体の診断の正本(表の代表は二体の引きずりの効き・三体は太陽の効きの記録〔合否の数にしない〕・太陽の位相の調和の回帰で三体の永年の効きが帯の内で決まるか・トリトンの近点は判定から外し離心率ベクトルで記録 —— 在位へ入れない)' }),
  // ==== 第316便d の塊(ここまで)====
  // ==== 第317便a の塊(ここから)====
  // ---- 第317便a(原仮定者の裁定(第119報)・決断事項 AN431・統括の検証項目 R250): **衛星 6 本の測る量と予算の器**(段 satmeas-317a —— 第315便d の本の写しと抽出をそのまま使い〔n=2・K1・
  //   第316便d と同じ本・同じ步〕、6 衛星 × 二体・三体 × q10・q11 × h・h/2・h/4 × 64 公転〔步の数で止める〕+ 長い窓 128 公転〔三体のイオ・ガニメデ・カリスト〕+ 細かい步 h/8〔三体の
  //   エウロパ・タイタン〕。測る量は通過の窓・共通の座標時刻の窓 M0・要素の定義 E_I/E_C/E_X・差の直接の回帰・会合周期の窓 —— HARM_RULE の R1・R2)。母惑星と太陽は凍結の写し
  //   tests/data-w306a-decl305.json・第316便d の正本 tests/out/sath-w316d.json を読む(通過の窓 8〜64 のビット同一の照合 —— after に連ねる)。走行は子プロセス 2 本(workers 2)。
  //   所要は第317便a の枝の実測(他の枝と同じ 4 核の容器で並走 —— 負荷平均 6〜10・正本の 1 回目の全走行 2864.1 s を採る)
  S('satmeas-317a', 'node tests/exp-w317a-satmeas.mjs', ['tests/out/satmeas-w317a.json'], 2865, { secSource: 'w317a-branch', node: true, workers: 2, after: ['sath-316d', 'satk1-315d', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/satmeas-w317a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/E/rows/*/q10/wallSec', '/E/rows/*/q11/wallSec', '/cost/rows/*/wallSec', '/cost/rate/*/rateStepsPerSec']) },
    note: '第317便a: 衛星 6 本の測る量と予算の正本(三体の永年の効きのうち測り方〔窓の終端・要素の定義・差の直接の回帰・会合周期の窓〕と予算〔步 h/8・窓 128 公転〕の分を R1・R2 で切り分ける —— 物理の変種は足さない・在位へ入れない)' }),
  // ==== 第317便a の塊(ここまで)====
  // ==== 第317便b の塊(ここから)====
  // ---- 第317便b(原仮定者の決断事項 AN431・統括の検証項目 R251): **衛星の物理の軸の器**(段 satn-317b —— 第315便d の本の写しの G_loc・relativeDrag・dragCore だけを差し替え、
  //   G_loc の n = 2・1・0 × 核の行〔K1-rule・K1-Y(n)〔候補 Y_k(n) = (6+2n)G_0/(C_1c_0²)〕・K2(i)〜(iii)〕× q00・q10・q11 × h・h/2・h/4。① 二体 6 衛星 × 32 公転〔窓 8・16・32〕→
  //   ② 三体はイオだけ・二体で M0 が R1 ∧ R2 の組だけ × 64 公転〔窓 8・16・32・64〕。測る量 M0 = 共通の座標時刻 t₁ = N·P_seed の窓の L 模型の近点の率の差)。
  //   第316便d の正本 tests/out/sath-w316d.json を読む(n = 2 の K1-rule・q10・q00 の通過の窓のビット同一の照合 —— after に連ねる)。母惑星と太陽は凍結の写し。
  //   走行は子プロセス 2 本(workers 2)。所要は第317便b の枝の実測(他の 3 枝と同じ 4 核の容器で並走 —— 負荷平均 7〜9・正本の 1 回目の全走行 4730.5 s を採る。
  //   正本は器の main の引数〔段 ③ の組の絞り W317B_COMBOS3〕を足した後に再開の写し W317B_CACHE から読んで作り直した —— resumed 316・行は 1 回目とビット同一)
  // 第317便(統括の統合): 秒は統合の後に混まない箱(b と c の 2 本だけを並走・4 process)で器を走らせ直した実測 2981 s(枝の 4731 s は 4 枝並走の負荷 7〜9 の実測)—— 走らせ直した正本は枝の正本と値が同一(来歴の mtime と再開の印 resumed の欄だけ違う)
  S('satn-317b', 'node tests/exp-w317b-satn.mjs', ['tests/out/satn-w317b.json'], 2981, { secSource: 'w317b-branch', node: true, workers: 2, after: ['sath-316d', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/satn-w317b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E2/rows/*/wallSec', '/E3/rows/*/wallSec', '/cost/rows/*/wallSec', '/cost/rate/*/rateStepsPerSec']) },
    note: '第317便b: 衛星の物理の軸の正本(G_loc の n = 2・1・0 × 核 K1-rule・K1-Y(n)〔候補 —— 普遍則として採らない〕・K2 の半径の方針 3 つ・測る量 M0 と判定 R1 ∧ R2・二体で帯を外れた組を三体へ流さない —— 在位へ入れない)' }),
  // ==== 第317便b の塊(ここまで)====
  // ==== 第317便c の塊(ここから)====
  // ---- 第317便c(原仮定者の裁定(第119報)・同 補足 1・原仮定者の裁定(第119報 補足)AN435・決断事項 AN431・統括の検証項目 R252): **衛星の三体の切る変種の器**(段 satcut-317c ——
  //   n = 2・K1 のまま、第315便d の本の写しに変種を写しの外から足す〔V0 基線・V2 在位の 7 本の宣言の形・V6b 軸引きずりの分解 (b) f = 0.5・0・V1a 太陽の引きずりを切る〕×
  //   6 衛星 × 二体・三体 × q10・q11 × h・h/2・h/4 × 64 公転〔共通の座標時刻の終端〕・共通の測る量 M0 と判定 HARM_RULE の L 模型)。母惑星と太陽は凍結の写し
  //   tests/data-w306a-decl305.json・第316便d の正本 tests/out/sath-w316d.json を読む(V0 の通過の窓のビット同一の照合 —— after に連ねる)。走行は子プロセス 2 本(workers 2)。
  //   所要は第317便c の枝の実測(他の 3 枝と同じ 4 核の容器で並走 —— 負荷平均 7〜10・正本の 1 回目の全走行 4329.3 s〔走行 144 本・行ごとの壁時計の和 8846 s〕を採る。
  //   第316便d の同じ三体の q11 の h/4 は 128 s 前後・本便の並走では 188〜216 s —— 混まない容器なら 2700 s 前後の見込み。正本は再開の写し W317C_CACHE から読んで作り直した —— resumed 144)
  // 第317便(統括の統合): 秒は統合の後に混まない箱(b と c の 2 本だけを並走・4 process)で器を走らせ直した実測 2576 s(枝の 4329 s は 4 枝並走の負荷 7〜10 の実測)—— 走らせ直した正本は枝の正本と値が同一(来歴の mtime と再開の印 resumed の欄だけ違う)
  S('satcut-317c', 'node tests/exp-w317c-satcut.mjs', ['tests/out/satcut-w317c.json'], 2576, { secSource: 'w317c-branch', node: true, workers: 2, after: ['sath-316d', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/satcut-w317c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/runs/*/wallSec', '/cost/wallSec']) },
    note: '第317便c: 衛星の三体の切る変種の正本(宣言の形・軸引きずりの分解〔補足 1 —— (b) を主に〕・太陽の引きずりを切る・共通の測る量 M0 —— 決まらない変種は「この予算では永年項として決まらない」・在位へ入れない)' }),
  // ==== 第317便c の塊(ここまで)====
  // ==== 第317便d の塊(ここから)====
  // ---- 第317便d(原仮定者の裁定(第119報)・決断事項 AN431・AN432・統括の検証項目 R253): **二体の解析の一次の率の表とトリトンの離心率ベクトルの表の量の器**
  //   (段 satan-317d —— 6 衛星 × G_loc の n = 2・1・0 × 核 K1・K2 × 固定中心・試験粒子/二体の質量の因子の一次の率・候補 Y_k(n) = (6 + 2n) G_0/(C_1 c_0²) の検算・
  //   第316便d の二体〔n = 2・K1〕との対照・刻みの帯の次数の観察・トリトンの表の量〔大きさ・平行・垂直・刻みの帯・比較の時刻・種の離心率〕)。
  //   **走行しない・html を読まない**(来歴の対象は純関数 tests/lib-w317d-satan.mjs —— 第289便c の reldrag の型・領域の宣言なし)。第316便d・第315便d の正本と
  //   凍結の写し tests/data-w306a-decl305.json を読む(after に連ねる)。1 プロセス。所要は第317便d の枝の実測(正本の elapsedS 0.1 秒 —— 下限の 1 秒で置く)
  S('satan-317d', 'node tests/exp-w317d-satan.mjs', ['tests/out/satan-w317d.json'], 1, { secSource: 'w317d-branch', node: true, after: ['sath-316d', 'satk1-315d'],
    volatilePaths: { 'tests/out/satan-w317d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第317便d: 二体の解析の一次の率の表(G_loc の n = 2・1・0 × K1・K2 × 6 衛星)と候補 Y_k(n) の検算(そろうのは固定中心・試験粒子の q11 − q00 の一次の和 —— 普遍則として採らない)・'
      + 'トリトンの離心率ベクトルの表の量(AN432 —— 近点を確定したことにしない)。走行しない(純関数と既存の正本の読み)' }),
  // ==== 第317便d の塊(ここまで)====
  // ==== 第318便b の塊(ここから)====
  // ---- 第318便b(原仮定者の指示(第120報)・決断事項 AN436・AN437・AN439・AN440・AN442・統括の検証項目 R255): **衛星の次の正本の器**(段 satnext-318b ——
  //   q11 を在位の 7 本と同じ宣言の形へ〔AN439〕・三体の V1a〔主の列〕と V0〔残す列〕× ガニメデ・カリスト・タイタン × q10・q11 × h・h/2・h/4 × 1.5 P_母〔母惑星の公転周期 ——
  //   窓 W1 = (0, P_母]・W2 = (P_母/2, 3P_母/2]〕・模型 LS〔L + λ☉ の 1・2 倍の調和〕の M0 型の差・差の直接の回帰〔回る ê₁₀〕・判定 R1 ∧ R2〔HARM_RULE の型・閾値 1e-2〕・
  //   トリトンの V3V1a と V1a × 128 公転〔離心率ベクトルの差の表の量〕・1 ulp の診断の列)。母惑星と太陽は凍結の写し tests/data-w306a-decl305.json・
  //   第317便c の正本 tests/out/satcut-w317c.json を読む(64 公転の M0 のビット同一の照合と二体の参照 —— after に連ねる)。走行は子プロセス 2 本(workers 2)。
  //   所要は第318便b の枝の実測 —— **並走の秒**(他の 3 枝と同じ 4 核の容器で並走 —— 負荷平均 5〜9・正本の 1 回目の全走行 7429.7 s〔走行 29 本・行ごとの壁時計の和 14779 s〕を採る。
  //   混まない箱の 1 步の実測〔q11 0.47〜0.48 ms・q10 0.014 ms〕からの見積りは 2 worker で約 6300 s —— 統括が混まない箱で測り直す。正本は再開の写し W318B_CACHE から読んで作り直した —— resumed 29)
  S('satnext-318b', 'node tests/exp-w318b-satnext.mjs', ['tests/out/satnext-w318b.json'], 7430, { secSource: 'w318b-branch', node: true, workers: 2, after: ['satcut-317c', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/satnext-w318b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/runs/*/wallSec', '/E/runs/*/runs/q10/wallSec', '/E/runs/*/runs/q11/wallSec', '/cost/wallSec', '/cost/byJob/*/wallSec', '/cost/rateStepsPerSec']) },
    note: '第318便b: 衛星の次の正本(q11 を在位の宣言の形へ・V1a を主の列・V0 を残す列・V0 − V1a は反実仮想の差の記録・母惑星の公転周期の窓 W1/W2 と λ☉ の 1・2 倍の調和の模型を走行の前に宣言・'
      + 'トリトンは V3V1a〔ガリレイの変換〕の離心率ベクトルの差 —— 決まらない列は「この予算では永年項として決まらない」・在位へ入れない)' }),
  // ==== 第318便b の塊(ここまで)====
  // ==== 第318便c の塊(ここから)====
  // ---- 第318便c(原仮定者の指示(第120報)「支障がなければ、太陽系の１６体サンプルを作成する」・統括の検証項目 R256): **太陽系 16 体の内蔵の本の器**(段 solar16-318c ——
  //   入力 tests/data-w318c-solar16-input.json〔原仮定者から受け取った 16 体の本(第120報)〕の意味の検査・宣言の形〔長い形と短い形のビット同一〕・内蔵の本の宣言の照合・
  //   刻みの検査〔K1 の本と 1PN の対照の写し × イオ 1 公転 × P/360〜P/5760〕・K1 − 1PN の差〔イオ 1 公転と地球 1 年の窓 —— P/1440 と P/360〕・衛星の丸めの床・視点の投影)。
  //   html と入力・凍結の写し tests/data-w306a-decl305.json・tests/data-w300c-solar16-schema.json を読む。走行は子プロセス 2 本(workers 2 —— 地球 1 年の K1 の P/1440 が最長)。
  //   所要は第318便c の枝の実測(他の 3 枝と同じ 4 核の容器で並走 —— 負荷平均 4〜10・正本の 1 回目の全走行の elapsedS 4186.2 s を採る〔並走の秒 —— 統括が混まない箱で測り直す〕。
  //   最長は地球 1 年の K1 の P/1440〔296928 步・4180.6 s —— 子プロセスの CPU は 60% 前後〕・K1 の 1 步は混まない容器で 10 ms 前後の見込み)
  S('solar16-318c', 'node tests/exp-w318c-solar16.mjs', ['tests/out/solar16-w318c.json'], 4187, { secSource: 'w318c-branch', node: true, workers: 2, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/solar16-w318c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/runs/*/wallSec', '/cost/rate/*/rateStepsPerSec']) },
    note: '第318便c: 太陽系 16 体の内蔵の本(🗺️ solarSystem16Inertial3d —— 診断の本)の入力の検査・刻みの検査・K1 − 1PN の差(暦表との比較ではない)・衛星の丸めの床・視点 —— 1PN の対照は器の写し(内蔵にしない)' }),
  // ==== 第318便c の塊(ここまで)====
  // ==== 第318便d の塊(ここから)====
  // ---- 第318便d(原仮定者の指示(第120報)「引きずりについて」・決断事項 AN438・統括の検証項目 R257): **銀河と太陽の引きずりの見積りの器**(段 dragest-318d ——
  //   A 銀河の並進〔規約の大きさ〕・B ハロー〔NGC 3198 —— 見える質量の薄い円盤・要る移送・回転の項の源の粒度 4 つの最小二乗の値〕・C 銀河の軸・D 太陽の回転〔測る形の試し 4 走行〕・
  //   E 太陽の軸〔金星・木星 —— maintain の帳簿の式〕・F まとめ)。規則・在位の本・エンジンの式は変えない。html を読む(読み口 inertialDragIsqState・inertialDragGalaxyAxialState と
  //   最上位の inertialDragIsqRule・inertialDragIsqRuleK1・inertialDrag3MaintCell)・入力は tests/data-w318c-solar16-input.json と paper/data/cluster-galaxy-observations.csv
  //   (他の正本は読まない —— html の生成領域の後)。1 プロセス(子プロセスなし)。所要は第318便d の枝の実測 71 s(**並走の秒** —— 4 枝並走の容器・負荷平均 8 前後 ——
  //   統括が混まない箱で測り直す)
  S('dragest-318d', 'node tests/exp-w318d-dragest.mjs', ['tests/out/dragest-w318d.json'], 71, { secSource: 'w318d-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/dragest-w318d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/Drun/runs/*/wallSec']) },
    note: '第318便d: 銀河と太陽の引きずりの見積り(第120報の仮定を仮定として置き、要る大きさと今の K1 の大きさを同じ表に並べる —— 規則・在位の本・エンジンの式は変えない・新しい法則は足さない・合否と観測の 3σ を付けない)' }),
  // ==== 第318便d の塊(ここまで)====
  // ==== 第319便a の塊(ここから)====
  // ---- 第319便a(原仮定者の指示(第121報)「軸引きずりが内部熱になる経路は、遠方宇宙に対して自転軸方向を保持するトルク」・「観測値は釣り合い —— 背景宇宙からの影響で駆動し、
  //   背景宇宙への熱放射で収支」・「金星と木星は太陽の軸引きずりと銀河の逆回転の引きずりの拮抗で高い内部熱と仮定」・「120° の合成を軸引きずりの合成で考慮」・
  //   決断事項 AN447・AN468・AN469・統括の検証項目 R258): **軸を保つトルクの熱の経路の器**(段 axisheat-319a —— P 純関数の場面・A 受理・Q 同一〔compose の省略と "sum"・
  //   合成と源ごとの状態・合成の 1 回の熱〕・🌋🏀🗺️ の写し〔銀河の一様軸引きずり + 維持の型 compose:"source"・balance:"background"〕・TS 刻みの感度・F 写しの外の倍率と
  //   木星の内部熱の主列・代替の列に要る τ_hold)。在位の本の宣言は変えない(写しにだけ足す)。html だけを読む・1 プロセス。所要は第319便a の枝の実測 2.3〜3.6 s
  //   (**並走の秒** —— 4 枝並走の容器 —— 統括が混まない箱で測り直す)
  // 第320便a(AN475・R262): balance:"background" の版を上げて読み (b) に —— 第319便a の器の同一の門(源ごとの本の合成の熱 = balance を宣言しない本の熱)は今の html では
  //   成り立たない(第319便a の契約の記録)。**履歴**(再生成しない —— 正本は第319便の鎖の走行のまま)。新しい契約の実測は srcheat-320a(下)
  S('axisheat-319a', 'node tests/exp-w319a-axisheat.mjs', ['tests/out/axisheat-w319a.json'], 3, { secSource: 'w319a-branch(第320便a から履歴 —— 走らせない)', node: true, role: 'history', after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/axisheat-w319a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第319便a: 軸を保つトルクの熱の経路(維持の型の opt-in compose:"source"〔源ごとの維持 —— 銀河の項は 1 つの源〕・balance:"background"〔背景の駆動と放射の口座〕・合成の判定の記録)を在位の本の写しで測る(在位の本の宣言は変えない・内部熱を説明したとは書かない・要る τ_hold は要る大きさの記録)' }),
  // ==== 第319便a の塊(ここまで)====
  // ==== 第319便b の塊(ここから)====
  // ---- 第319便b(原仮定者の指示(第121報)「引きずり半径について」「検証時の天体別の役割の参考」・決断事項 AN445・AN446・AN449・統括の検証項目 R259): **引きずる側の半径 R_src の 3 案・
  //   分布した銀河の太陽系近傍・天体別の役割の表の器**(段 srcradius-319b —— K 核の照合・S 源の表〔器の中の源のモーメントだけを替えた写し 3 つ〕・G 分布した銀河〔格子 3 段〕・
  //   A 加法性〔32 要素の写し〕・R 6 天体の役割〔maintain の帳簿の式〕・C 120° の表・F まとめ)。html・エンジン・在位の本・受け手の R_d は変えない。html を読む(読み口
  //   inertialDragIsqState と最上位の inertialDragIsqRule・inertialDragIsqRuleK1・inertialDragIsqK2・inertialDragIsqM2・inertialDrag3MaintCell)・入力は tests/data-w318c-solar16-input.json
  //   (他の正本は読まない —— html の生成領域の後)。1 プロセス(子プロセスなし・步は進めない)。所要は第319便b の枝の実測 4.2〜4.8 s(**並走の秒** —— 4 枝並走の容器・負荷平均 7 前後 ——
  //   統括が混まない箱で測り直す)
  S('srcradius-319b', 'node tests/exp-w319b-srcradius.mjs', ['tests/out/srcradius-w319b.json'], 5, { secSource: 'w319b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/srcradius-w319b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第319便b: 引きずる側の半径 R_src の 3 案(源の回転と軸のモーメントだけ —— 受け手の R_d = Y_k m は不変)・分布した銀河の太陽系近傍(宣言の密度の模型と平均の流れ —— 格子 3 段)・天体別の役割の表(120° の合成の一般形・拮抗・要る大きさとの比)—— エンジン・在位の本は変えない・新しい法則は足さない' }),
  // ==== 第319便b の塊(ここまで)====
  // ==== 第320便a の塊(ここから)====
  // ---- 第320便a(原仮定者の回答(2026-10-30 —— AN475)「減速させる側の引きずりを背景宇宙が補う分も熱に数える」・原仮定者の裁定(第122報)AN471「案3(J)を確かめる。案2bは次点」・
  //   決断事項 AN471・AN474・AN475・統括の検証項目 R262): **読み (b) と源のモーメントの半径 R_src の器**(段 srcheat-320a —— P 純関数の場面・A 受理・Q 同一〔contract319 =
  //   balance を宣言しない写し・(b) の合成 = (b) の compose:"sum"・β と R_d が同じビット・回転の係数と軸の ω の比 = (R_src/R_d)²〕・🌋🏀🗺️ の写し × 源のモーメントの種類 × ±ĝ・
  //   R 🗺️ の 6 天体の役割の表と第319便b の数の照合・F 木星の 1 回の量と要る τ_hold〔受け手の慣性係数の 2 列〕・TS 刻みの感度)。在位の本の宣言は変えない(写しにだけ足す)。
  //   html と第319便b の正本(比較の照合の数)を読む・1 プロセス。所要は第320便a の枝の実測 5.3〜5.8 s(**並走の秒** —— 4 枝並走の容器 —— 統括が混まない箱で測り直す)
  S('srcheat-320a', 'node tests/exp-w320a-srcheat.mjs', ['tests/out/srcheat-w320a.json'], 6, { secSource: 'w320a-branch', node: true, after: ['obscompare', 'samplestatus', 'srcradius-319b'],
    volatilePaths: { 'tests/out/srcheat-w320a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第320便a: 読み (b)(balance:"background" の版 w320a-axishold-balance-2 —— 減速を補う分も熱・口座を一緒に・第319便a の契約は欄 contract319)と源のモーメントの半径 invSq.sourceMoment(J・obs・capObs —— 源の回転と軸のモーメントだけ・受け手の R_d と並進は不変)を在位の本の写しで測る(在位の本の宣言は変えない・内部熱・金星の逆転・公転面を引きずりで説明したとは書かない)' }),
  // ==== 第320便a の塊(ここまで)====
  // ==== 第320便b の塊(ここから)====
  // ---- 第320便b(原仮定者の裁定(第122報)「案3(J)を確かめる。案2bは次点。様々な可能性を探索する」・決断事項 AN471・統括の検証項目 R263): **源の角運動量 J の確かめ・案2b の混成の
  //   導き直し・候補を並べて数える探索の器**(段 jexplore-320b —— E エンジンとの照合〔源のモーメントだけを J の半径に替えた写し・1 つの源の写し〕・J 有限の一様球の内外〔格子 3 段・
  //   有限差分 h と h/2〕・P 分割の加法性・D 太陽の J の体積積分・B 案2b の導き直し・S 源の表・T 6 天体の表〔候補 17 行〕・候補の数の真偽)。html・エンジン・在位の本・受け手の R_d は
  //   変えない。html を読む(読み口 inertialDragIsqState と最上位の inertialDragIsqRule・inertialDragIsqRuleK1・inertialDragIsqK2・inertialDragIsqM2・inertialDrag3MaintCell —— 口と写しの本は
  //   第319便b の器のもの)・入力は tests/data-w318c-solar16-input.json(他の正本は読まない —— html の生成領域の後)。1 プロセス(子プロセスなし・步は進めない)。所要は第320便b の枝の実測
  //   2.5〜2.6 s(負荷平均 0.8 前後の箱 —— 4 枝の容器で他の枝が軽い時間に測った)
  S('jexplore-320b', 'node tests/exp-w320b-jexplore.mjs', ['tests/out/jexplore-w320b.json'], 3, { secSource: 'w320b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/jexplore-w320b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第320便b: 源の角運動量 J の確かめ(有限の一様球の内外・分割の加法性・太陽の J の体積積分)・案2b の混成の導き直し・候補を並べて自由な係数と新しい仮定を数える 6 天体の表(源の回転と軸のモーメントだけ —— 受け手の R_d = Y_k m と並進は不変・エンジン・在位の本は変えない・新しい法則は足さない)' }),
  // ==== 第320便b の塊(ここまで)====
  // ==== 第320便c の塊(ここから)====
  // ---- 第320便c(原仮定者の指示(第122報)・決断事項 AN472「中心１体の影響が大きいが、銀河の渦の中では半渦度は無視出来ない。太陽系近傍においては合成された影響になる」・
  //   AN473・統括の検証項目 R264): **太陽系近傍の銀河の軸の源の合成の器**(段 nbcompose-320c —— F 座標の補正〔共動系 → 銀河中心系〕・N 近傍のセルの積分〔環の積分の連続の値・
  //   格子 48/96/192/384 × 軟化の幅・局所の分割〕・P 中心と残余の重ならない分割〔R_cut・λ_c・κ_v の掃引〕・Shape 有限の分布の型・D 中心の宣言の型・B 演算の比べ・R 6 天体の拮抗)。
  //   html・エンジン・在位の本は変えない。html を読む(第319便b の器の 16 体の写し —— 6 天体の自転と太陽の項の軸の ω だけ・読み口 inertialDragIsqState と最上位の
  //   inertialDragIsqRule・inertialDragIsqRuleK1)・入力は tests/data-w318c-solar16-input.json(他の正本は読まない —— html の生成領域の後)。1 プロセス(子プロセスなし・步は進めない)。
  //   所要は第320便c の枝の実測 43.3〜46.0 s(**並走の秒** —— 4 枝並走の容器・負荷平均 0.5〜2・1 本で CPU 100% —— 統括が混まない箱で測り直す。最長は N の格子 384 × 軟化の幅 6 つ —— 約 37 s)
  S('nbcompose-320c', 'node tests/exp-w320c-nbcompose.mjs', ['tests/out/nbcompose-w320c.json'], 46, { secSource: 'w320c-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/nbcompose-w320c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第320便c: 太陽系近傍の銀河の軸の源の合成(中心 1 体と銀河の渦の中の半渦度 —— 重ならない成分のベクトル和・κ_v は宣言する対応)を第319便b の宣言の模型の写しで測る(源の半渦度の格子の感度と環の積分の連続の値・中心と残余の分割・6 天体の拮抗)—— エンジン・在位の本は変えない・半渦度を受け手の軸へ直結する項は足さない' }),
  // ==== 第320便c の塊(ここまで)====
  // ==== 第321便a の塊(ここから)====
  // ---- 第321便a(原仮定者の予定(第123報)「geoPN=2の予定: 3D対応する。現状、最も銀河を再現しているのがgalaxyGeo2であり、引きずり近似としての需要が有る」・統括の検証項目 R266):
  //   **geoPN=2(v−u 則)の 3D の S1 の器**(段 geo2v3-321a —— base〔galaxyGeo2 の 2D の基準の凍結 —— claim の手続き 12000 步と h/2〕・degen〔面への退化 —— 純関数の步と html の 2D の步の全状態〕・
  //   d3〔三次元の html の步(kFrame=0)と今の門〕・cov〔回転共変〕・field〔解析の場〕・hist〔初回の u の履歴〕・ledger〔運動量・角運動量・仕事の口座〕)。html・エンジン・在位の本は変えない
  //   (3 成分の純関数は tests/lib-w321a-geo2v3.mjs)。html を読む(本は galaxyGeo2 を .find で引く・ほかは器の中の小さい系の本を受理に通す)・他の正本は読まない(html の生成領域の後)。
  //   base の h/2 の行は子プロセス 1 本(W321A_WORKERS ≥ 2 —— 親は h の行)。所要は第321便a の枝の実測(**並走の秒** —— 4 枝並走の容器・負荷平均 6 前後 —— 統括が混まない箱で測り直す。
  //   最長は base の h/2 の行〔24000 步 × A と B〕)
  S('geo2v3-321a', 'node tests/exp-w321a-geo2v3.mjs', ['tests/out/geo2v3-w321a.json'], 330, { secSource: 'w321a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/geo2v3-w321a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/parts/base/rows/h/wallSec', '/parts/base/rows/h2/wallSec', '/parts/degen/rows/*/wallSec']) },
    note: '第321便a: geoPN=2(v−u 則)の輸送の 3 成分の純関数の面への退化(html の 2D の步と同じビット)・回転共変・解析の場・初回の履歴・口座と galaxyGeo2 の 2D の基準の凍結(3D の本は新しい ID —— 第322便〜)—— エンジン・在位の本は変えない' }),
  // ==== 第321便a の塊(ここまで)====
  // ==== 第321便b の塊(ここから)====
  // ---- 第321便b(原仮定者の予定(第123報)「geoPN=3の予定: 連星サンプル群のgeoPN=3版を用意する」・統括の検証項目 R267 —— 策定の段 S1): **連星の geoPN=3 版の S1 の器**
  //   (段 geo3bin-321b —— I 在位の連星の一覧〔受理した宣言から —— 宣言 → 実行の法則・S.spin と観測の自転のチャネル・三次元で拒否される鍵・較正母集団〕・A 受理の表
  //   〔兄弟の写し・J の列の宣言の可否・NS の三次元の写し〕・E 走行〔玩具 4・シリウス・α Cen × geo1 参照 ↔ geo3 慣性版の列 × h・h/2・h/4 × 8 公転 + 回転の共変 + α Cen の J〕・
  //   T 量ごとの差の表・口座・ビットの比較・X 既存の器の除外〔数え上げの述語の写し〕・N NS の観測の自転の経路の材料・F 第一陣の順の材料)。html・エンジン・在位の本は変えない
  //   (写しは器の中だけ —— 内蔵の本は足さない)。html を読む(他の正本・データは読まない(html の生成領域の後)。
  //   子プロセス 2 本(W321B_WORKERS)。所要は第321便b の枝の実測 77〜111 s(**並走の秒** —— 4 枝並走の容器・負荷平均 3〜6 —— 統括が混まない箱で測り直す)
  S('geo3bin-321b', 'node tests/exp-w321b-geo3bin.mjs', ['tests/out/geo3bin-w321b.json'], 80, { secSource: 'w321b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/geo3bin-w321b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/T/qty/*/wallSec', '/T/jTable/*/wallSec']) },
    note: '第321便b: 連星の geoPN=3 版の S1 —— 在位の連星の一覧(宣言と実行の法則・spin の経路)と、同じ入力の geo1 参照 ↔ geo3 慣性版(K1 + rdRule "kappaM"・kFrame 0・λ_PN 0・G_loc kappaC2)の兄弟の写しの量ごとの差の表(玩具 → シリウス無自転 → α Cen —— OFF/並進だけ/回転 ON・刻みの感度)・J の列の宣言の可否・NS の観測の自転の経路の材料(在位の本の宣言・エンジンは変えない・連星の観測と一致したとは書かない)' }),
  // ==== 第321便b の塊(ここまで)====
  // ==== 第321便c の塊(ここから)====
  // ---- 第321便c(原仮定者の予定(第123報)「geoPN=4の予定: 処理を一新する。銀河の軸引きずりの知見から、銀河の回転引きずりを推定して、銀河のサンプルを作成する」・原仮定者の回答
  //   (2026-10-31 —— AN489)・決断事項 AN486・AN487・AN488・AN496・AN497・AN498・統括の検証項目 R268): **geoPN=4 の一新の S1 の器**(段 galfield-321c —— G0 比較の基準の凍結〔在位の
  //   🔩🍥 と 🎡🍳🛞 を QA と同じ測り方で走らせて宣言の署名・窓・値・状態の指紋・所要〕・T 銀河の中の任意の位置の源の流れの場〔R × z の表・2 経路・面への退化・鏡の対称〕・P 中心と
  //   残余の重ならない分割〔R_cut × 任意の位置〕・N 点のセルの和〔格子の感度〕・V 半渦度 ↔ u_φ の対照〔境界つきの復元〕・H 太陽系の天体ごとの位置と 6 天体の拮抗の符号つきの表)。
  //   html・エンジン・在位の本は変えない。html を読む(G0 は在位の本を build して步を進める〔🎡🍳 は loadPreset と abStart の A/B —— QA と同じ〕・H は第320便a の器の 🗺️ の写し +
  //   源のモーメント J の初期の状態の読み口と純関数)。子プロセス 2 本(W321C_WORKERS)。所要は第321便c の枝の実測 199〜295 s(**並走の秒** —— 4 枝並走の容器・負荷平均 3〜6 —— 統括が混まない箱で測り直す。最長の部は T〔場の表 49 点 × 2 経路〕)
  //   第322便c(R272): lib 版 2(w321c-galfield-lib-2・契約 w321c-galfield-2 —— 代理 J の項の円筒の成分・proxy の所有の逆検査・代理の normalization の拒否)・器 版 2(P.proxy・門 pProxy)。
  //   代理でない値は版 1 の正本と同じビット(版の名・P.proxy・門・来歴だけが動いた)。第322便c の枝の実測 128 s(子プロセス 2 本・負荷平均 ~1.2 —— 並走の秒)
  S('galfield-321c', 'node tests/exp-w321c-galfield.mjs', ['tests/out/galfield-w321c.json'], 300, { secSource: 'w321c-branch', node: true, after: ['obscompare', 'samplestatus', 'srcradius-319b'],   // import する第320便a の器が第319便b の正本の名を持つ(この器は読まない —— 鎖の監査の型に合わせて順序だけ)
    volatilePaths: { 'tests/out/galfield-w321c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/G0/std/wallSec', '/G0/db/wallSec', '/G0/rest/*/wallSec']) },
    note: '第321便c(lib 版 2 —— 第322便c の代理 J の直し): geoPN=4 の一新の S1 —— 比較の基準の凍結(在位の geoPN=4 と銀河の本)・銀河の中の任意の位置の源の流れの場の純関数(u・∇u・半渦度・有効域・誤差 —— 中心と残余の重ならない分割・演算 B・環の積分を参照)・半渦度 ↔ u_φ の対照(境界つきの復元)・6 天体の拮抗の符号つきの表と衛星の列(エンジン・在位の本は変えない・半渦度を受け手の軸へ直結する項は足さない)' }),
  // ==== 第321便c の塊(ここまで)====
  // ==== 第322便a の塊(ここから)====
  // ---- 第322便a(原仮定者の予定(第123報)「geoPN=2の予定: 3D対応する …… 引きずり近似としての需要が有る」・原仮定者の回答(2026-11-01 —— AN499・AN500)・AN504・統括の検証項目 R270):
  //   **geoPN=2(v−u 則)の 3D の S2 の器**(段 geo2flat-322a —— gate〔平面の 3D 銀河の本 galaxyGeo2Flat3d の外縁の増強が二次元の 💫 の凍結の基準と同じビット —— claim の手続き 12000 步〕・
  //   degen〔三次元の html の步と二次元の html の步の全状態〕・pure〔非平面の小さい系で html の三次元の步と第321便a の純関数の全状態と口座〕・hist〔初回の履歴〕・ckpt〔保存と復帰・A/B の複製〕・
  //   ledger〔P・L の閉じ —— リザーバと拘束の口座〕・table〔受理と実行の門の表〕・trial〔傾き有りと有限厚の試走 12000 步・AN510 の 2 案の差〕)。html を読む(本は galaxyGeo2Flat3d と
  //   galaxyGeo2 を .find で引く・ほかは器の中の小さい系の本を受理に通す)・他の正本は読まない(html の生成領域の後)。gate と trial の 4 行は子プロセス 2 本(W322A_WORKERS)。
  //   所要は第322便a の枝の実測 228 s(子プロセス 2 本〔既定〕・重い 4 行〔gate・平面・傾き有り・有限厚 —— 各約 114 s〕—— **並走の秒**: 他の枝の器と同じ容器。
  //   W322A_WORKERS=1〔他の枝の QA_FAST と並走〕では 542 s —— 統括が混まない箱で測り直す)
  S('geo2flat-322a', 'node tests/exp-w322a-geo2flat.mjs', ['tests/out/geo2flat-w322a.json'], 230, { secSource: 'w322a-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/geo2flat-w322a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/parts/gate/row/wallSec', '/parts/trial/tilt/wallSec', '/parts/trial/thick/wallSec']) },
    note: '第322便a: geoPN=2(v−u 則)の輸送の 3 成分を三次元の步 dfmStep3 へ接続(dfmCore3G2)—— 平面の 3D 銀河の本の外縁の比が二次元の 💫 と同じビット・非平面で純関数と同じビット・受理と実行の門・保存と復帰・傾き有りと有限厚の試走' }),
  // ==== 第322便a の塊(ここまで)====
  // ==== 第322便b の塊(ここから)====
  // ---- 第322便b(原仮定者の回答(2026-11-01 —— AN499)「『連星サンプル群』は実在天体を指している。検証サンプルが必要であれば、先に用意する」・決断事項 AN505・
  //   統括の検証項目 R271 —— 策定の段 S2): **geoPN=3 の連星の内蔵の第一陣の器**(段 binbooks-322b —— A 受理の表〔内蔵の 4 本 ♊⚖️🌠🔶 と第321便b の兄弟の写しの
  //   presetSig・受理後の宣言・OFF の対照〕・E 走行〔本 × self・off・g1 × h・h/2・h/4 × 8 公転 + 写しの列 tr〕・T 量ごとの表〔η・1 + (4/3)η・OFF を差し引いた近点の移動の比〕)。
  //   html を読む(他の正本・データは読まない —— html の生成領域の後)。子プロセス 2 本(W322B_WORKERS)。所要は第322便b の枝の実測 12.8 s(子プロセス 2 本 —— 他の枝が軽いときの 1 回・4 枝並走の負荷の高いときは 46 s〔**並走の秒**〕—— 統括が混まない箱で測り直す)
  S('binbooks-322b', 'node tests/exp-w322b-binbooks.mjs', ['tests/out/binbooks-w322b.json'], 15, { secSource: 'w322b-branch', node: true, after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/binbooks-w322b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec']) },
    note: '第322便b: geoPN=3 の連星の内蔵の第一陣(検証サンプル ♊ 等質量・⚖️ 質量比 1:3 → 🌠 シリウス無自転 → 🔶 α Cen 並進だけ)の受理後の宣言と第321便b の兄弟の写しの同一・OFF を差し引いた近点の移動の比と系ごとの 1 + (4/3)η(表示だけ —— 補正の係数は入れない)—— エンジン・在位の本は変えない' }),
  // ==== 第322便b の塊(ここまで)====
  // ==== 第322便c の塊(ここから)====
  // ---- 第322便c(決断事項 AN501・AN503・AN506・AN511・AN512・統括の検証項目 R272 —— 策定の段 S2 の geoPN=4 の場の契約): **外部場の輸送の力学の契約の導出と散逸のグループの集計の器**
  //   (段 fieldcontract-322c —— 部 K〔零場・定常・一様流・剛体回転・せん断・非定常の 6 場面で、今の v−u 輸送〔第321便a の純関数 transportDelta3 を外部場で〕・その連続の極限・
  //   正準の型 H = ½|p|² + p·u + Φ〔p0 = v0 − u(x0) と p0 = v0〕・位置に u を足すだけの型の軌道と台帳 —— html を読まない〕・部 G〔6 天体の散逸のグループの 2 列 —— (A) 銀河 1 グループ・
  //   (B) 成分ごと —— と R_cut の不変のビット・html の 🗺️ の写しの初期の状態の読み口と純関数〕・AN503 の設計の宣言)。html・エンジン・在位の本は変えない。
  //   子プロセス 2 本(W322C_WORKERS)。所要は第322便c の枝の実測(**並走の秒** —— 統括が混まない箱で測り直す)
  S('fieldcontract-322c', 'node tests/exp-w322c-fieldcontract.mjs', ['tests/out/fieldcontract-w322c.json'], 90, { secSource: 'w322c-branch', node: true, after: ['obscompare', 'samplestatus', 'srcradius-319b'],   // import する第320便a の器が第319便b の正本の名を持つ(この器は読まない —— 鎖の監査の型に合わせて順序だけ)
    volatilePaths: { 'tests/out/fieldcontract-w322c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第322便c: geoPN=4 の場の契約 —— 外部場の輸送の力学の契約の導出(今の v−u 輸送は正準の型 H = ½|p|² + p·u + Φ を状態の v = ẋ = p + u で書いたもの —— 6 場面 × 5 型の軌道と台帳・k_F ≠ 1 の余りの力)・散逸のグループの 2 列(銀河 1 グループ/成分ごと —— R_cut の不変のビット)・AN503 の診断の写しの設計(エンジン・在位の本は変えない・外部場の輸送はエンジンに入れていない)' }),
  // ==== 第322便c の塊(ここまで)====
  // ==== 第324便a の塊(ここから)====
  // ---- 第324便a(原仮定者の回答(2026-11-01 —— AN500「3D銀河プリセットは、傾き無しと有りの両方を用意する」)・決断事項 AN513・AN510・統括の検証項目 R279):
  //   **geoPN=2(v−u 則)の 3D の S3 の器**(段 geo2thick-324a —— flat〔平面の写しの門: 🫓 の外縁の比が二次元の 💫 の凍結の基準と同じビット —— 第322便a の器の gateRow 12000 步〕・
  //   accept〔disk の有限厚の宣言 thickness の受理の表・乱数の系列の分離・h = 0 の旧署名と同じ build・再抽選の上限〕・an510〔零自転からの立ち上がり・符号反転・上限への到達で
  //   html の步と第321便a の純関数が同じビット・クランプが落とした角運動量〕・ckpt〔保存と復帰・A/B の複製〕・pair〔有限厚の対の本 🥞🧇 と厚み 0 の対の 12000 步 × A/B・h/2 の 24000 步・
  //   回転共変の程度〕)。html を読む(本は 🫓🥞🧇 と 💫 を .find で引く)・他の正本は読まない(html の生成領域の後)。flat と pair の 7 行は子プロセス 2 本(W324A_WORKERS)。
  //   長期の量(12000 步の外縁の比)を出す段なので quickVerify:'long'。所要は第324便a の枝の実測 1616 s(子プロセス 2 本〔既定〕—— **並走の秒**: 他の 3 枝の器・QA と同じ容器で負荷 8〜11・h/2 の 2 行が各約 760 s。混まない箱では短い見込み —— 統括が測り直す)
  S('geo2thick-324a', 'node tests/exp-w324a-geo2thick.mjs', ['tests/out/geo2thick-w324a.json'], 1620, { secSource: 'w324a-branch', node: true, quickVerify: 'long', quickVerifyWhy: '長期の量(12000 步の外縁の比・h/2 の刻みの感度・対の本の回転共変 —— 短い窓の完走では決まらない)', after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/geo2thick-w324a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/parts/flat/row/wallSec', '/parts/pair/rows/*/wallSec']) },
    note: '第324便a: geoPN=2 の 3D の S3 —— disk の有限厚の宣言 thickness(受理・正準形・署名・厚み用の別の乱数の系列・局所座標から同じ回転)と有限厚の対の本 🥞🧇(倍精度の状態)・平面の写しの門・AN510 の門・回転共変の程度と h/2' }),
  // ==== 第324便a の塊(ここまで)====
  // ==== 第324便b の塊(ここから)====
  // ---- 第324便b(決断事項 AN514・AN515・統括の検証項目 R280 —— geoPN=3 の S3): **天体ごとの観測の自転 obsSpin と源の角運動量 J の本の器**(段 obsspin-324b —— A 受理・拒否の
  //   32 の場合〔排他・必須の欄・単位・axis:null・二形式・0.4 を補わない・未知の鍵・二次元の本・S.spin へ写す宣言・源の経路 kind "obsSpin"〕・B 本の宣言〔📟 と第321便b の兄弟の写し・
  //   🔸 と 🔶〕・E 走行〔J0737 8 列・α Cen 5 列 × h・h/2・h/4 × 8 公転〕・L J の口座〔源の J が固定の貯蔵庫・状態の自転と軸が不変〕・T 列の差)。html を読む(他の正本・データは読まない)。
  //   子プロセス 2 本(W324B_WORKERS)。所要は第324便b の枝の実測 28.9 s(子プロセス 2 本 —— 4 枝並走の負荷平均約 5 の箱〔**並走の秒**〕—— 統括が混まない箱で測り直す)。
  //   長期の量(近点の率・周期 —— 8 公転の窓)を出すので quickVerify:'long'(步の関数か受理器が変わった便は簡易一致を使わない)
  //   第324便e(原仮定者の回答(2026-11-02 —— AN521)・統括の検証項目 R283): 器の版 w324e-obsspin-2(A に傾きの形の 26 の場合〔計 58〕・B に軸の宣言とノブ・E は J0737 15 列・
  //   α Cen 8 列〔欠測の写し・ノブを振った列・推定の上限の列・前の版の 🔸〕・K 軌道の面の向き)。所要は枝 e の実測 30.2〜31.9 s(子プロセス 2 本 —— 統括の post-merge と枝 d の長い窓と
  //   並走の箱〔**並走の秒**〕)。行の路・after・quickVerify は枝 b のまま
  S('obsspin-324b', 'node tests/exp-w324b-obsspin.mjs', ['tests/out/obsspin-w324b.json'], 32, { secSource: 'w324e-branch', node: true, after: ['obscompare', 'samplestatus'], quickVerify: 'long', quickVerifyWhy: '長期の量(連星の近点の率・軌道の面の向き —— 8 公転の窓・h〜h/4)',
    volatilePaths: { 'tests/out/obsspin-w324b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec']) },
    note: '第324便b・e: 天体ごとの観測の自転 obsSpin の受理(AN515 —— 排他・明示の fSrc と rObs・0.4 を補わない・axis:null は欠測で J の源に使わない・S.spin へ入れない・AN521 の傾きの形〔観測/推定/ノブ —— ノブは既定と範囲〕)と源の J の経路・📟 J0737 の geoPN=3 の本(推定の傾きとノブの軸 —— 源の J が入る)と欠測の写し・ノブを振った列・🔸 α Cen の J の本(AN514 —— 🔶 との差・軸はノブ)・J の口座・軌道の面の向き' }),
  // ==== 第324便b の塊(ここまで)====
  // ==== 第324便d の塊(ここから)====
  // ---- 第324便d(決断事項 AN480・AN452・統括の検証項目 R282): **長い段の再開の型**の門(段 resume-324d —— 正本 tests/out/resume-w324d.json)と**イオ・エウロパの長い窓**
  //   (段 satlong-324d —— 正本 tests/out/satlong-w324d.json —— 1.5 P_母 × h・h/2・h/4 × V1a・V0 —— 契約・窓・模型・判定は satnext-318b と同じ)。どちらも器 tests/exp-w318b-satnext.mjs の
  //   口(--resume-gate・--long)が lib tests/lib-w324d-satlong.mjs・tests/lib-w324d-resume.mjs を**動的 import**で読む(既定の段 satnext-318b の行・code[]・REGEN_SCOPE は不変)。
  //   **2 段とも履歴**(role:'history' —— 計画は常に「履歴」・毎便の鎖に入れない。長い窓は鎖の外で統括が走らせる —— 置き場 W324D_RESUME_DIR〔既定 tests/out/.satlong-w324d/〕に
  //   済みのジョブと途中の checkpoint を持ち、走らせ直すと済みは再利用・途中は続きから)・簡易一致は使わない(quickVerify:false)。子プロセス 2 本(workers 2)。
  //   所要: resume-324d は第324便d の枝の実測(**並走の秒** —— 4 枝並走の容器・nice 10)。satlong-324d は**見積り**(第322便の鎖 1 の satnext-318b の q11 の率 2553 步/秒 ×
  //   イオ 3672 公転・エウロパ 1830 公転 × 720 × (1+2+4) × 2 変種 ÷ 2 worker —— 混まない箱。枝では完走しない —— 統括が完走の elapsedS で直す)
  S('resume-324d', 'node tests/exp-w318b-satnext.mjs --resume-gate', ['tests/out/resume-w324d.json'], 140, { secSource: 'w324d-branch', node: true, workers: 2, role: 'history',
    quickVerify: false, quickVerifyWhy: '再開の型の門(連続と再開の同一・拒否・否定対照)—— 正本の値は門の真偽と照合の結果',
    volatilePaths: { 'tests/out/resume-w324d.json': META_RUN.concat(['/elapsedS', '/wallSec', '/jobs/*/wallSec']) },
    note: '第324便d: 長い段の再開の型の門(AN480 —— 既定の子の行 = 再開の型の連続 = 2 回止めて別の子プロセスで続けた行〔所要の欄の外の全欄が同じビット〕・sim の全欄の digest・否定対照 2・違う契約と書きかけの拒否・done の再利用・計画の門〔既定 = 再開の型 = 全ジョブ再利用の正本〕)。履歴(鎖に入れない)' }),
  S('satlong-324d', 'node tests/exp-w318b-satnext.mjs --long', ['tests/out/satlong-w324d.json'], 11300, { secSource: 'w324d-estimate(見積り —— 枝では完走しない・統括が完走の elapsedS で直す)', node: true, workers: 2, role: 'history',
    quickVerify: false, quickVerifyWhy: '長期の量(1.5 P_母 の近点の率の差 —— AN452・AN517/518 の簡易一致を使わない段)',
    // volatilePaths は置かない: 正本は鎖の外で完走した後にコミットする(lint.stableHashPaths ② はファイルの無い宣言を落とす)・読み手の段が無い(安定 hash の入力にならない)。
    //   完走して読み手を足すときは satnext-318b と同じ所要の欄(/elapsedS・/timing/*/wallSec・/E/runs/*/wallSec・/E/runs/*/runs/q10/wallSec・/E/runs/*/runs/q11/wallSec・
    //   /cost/wallSec・/cost/byJob/*/wallSec・/cost/rateStepsPerSec)と /resumeGate/wallSec
    note: '第324便d: イオ・エウロパの長い窓(AN452 —— 1.5 P_母 × h・h/2・h/4 × V1a・V0・satnext-318b と同じ契約・窓 W1/W2・模型 LS・判定 RULE)を再開の型で(門を先に回し、外れたら走らせない)。母惑星の公転周期の窓の外の量を引用しない・在位へ入れない。履歴(鎖の外で統括が走らせる)' }),
  // ==== 第324便d の塊(ここまで)====
  // ==== 第326便d の塊(ここから)====
  // ---- 第326便d(原仮定者の指示(第128報)「軸引きずりについて」「引きずり計算の補足」・統括の検証項目 R293): **軸引きずりの定常の釣り合いと由来ごとの熱の帳簿の器**
  //   (段 axialheat-326d —— 正本 tests/out/axialheat-w326d.json・lib tests/lib-w326d-axialheat.mjs —— 太陽–金星・太陽–木星–イオの軸の向きの釣り合い〔固定軸・歳差なし〕・
  //   銀河の局所の軸場〔向きは ĝ —— 大きさは太陽の式〕・今の K1 の核の源ごとの軸の ω〔読み口 inertialDragIsqState の perSource〕・潮汐の応答・Γ ≥ 0 の採否・凸包の判定・
  //   口ごとの熱と帳簿〔銀河の供給 + 軌道の仕事 = 熱 = 放射〕・否定対照・地球と土星の検査・引きずりの半径 R_d と R_src の独立の宣言)。**診断だけ**(エンジン・在位の本・受理器は変えない)。
  //   html を読む(本は 🗺️ を .find で引く 1 本・他の正本は読まない —— html の生成領域の後)。1 プロセス。t = 0 の読み口と純関数だけ(步を進めない)。
  //   所要は第326便d の枝の実測 2.7 s(nice 19 —— 4 枝並走の箱〔**並走の秒**〕)
  S('axialheat-326d', 'node tests/exp-w326d-axialheat.mjs', ['tests/out/axialheat-w326d.json'], 3, { secSource: 'w326d-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(步を進めない —— 窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/axialheat-w326d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第326便d: 軸引きずりの定常の釣り合いと由来ごとの熱の帳簿(診断 —— 銀河場を同定したと数えない・内部熱を観測の熱流に合わせていない・負の散逸の解は不採用)・R_d と R_src の独立の宣言の確かめ' }),
  // ==== 第326便d の塊(ここまで)====
  // ==== 第327便a の塊(ここから)====
  // ---- 第327便a(原仮定者の回答(2026-11-05 —— AN534・AN535・AN537)・統括の検証項目 R295): **軸引きずりの「角速度の和」の族 S と否定対照の族 E・金星の受け手の R_d の格子と根・
  //   天体ごとに自由な潮汐と法則の探索・予言の段・帳簿の器**(段 axialsum-327a —— 正本 tests/out/axialsum-w327a.json・lib tests/lib-w327a-axialsum.mjs —— 第326便d の器の写しと読み口を
  //   import して使う〔code の依存 —— 正本 axialheat-w326d は読まない〕)。**診断だけ**(エンジン・在位の本・受理器は変えない —— 金星の dragCore は写しで振る)。
  //   html を読む(本は 🗺️ を .find で引く 1 本・他の正本は読まない —— html の生成領域の後)。1 プロセス。t = 0 の読み口と純関数だけ(步を進めない —— 写しの build は約 160 回)。
  //   所要は第327便a の枝の実測 42 s(nice 10 —— 3 枝並走の箱〔**並走の秒**〕)
  S('axialsum-327a', 'node tests/exp-w327a-axialsum.mjs', ['tests/out/axialsum-w327a.json'], 42, { secSource: 'w327a-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(步を進めない —— 窓が無く、全部を走らせても 1 分の内)',
    volatilePaths: { 'tests/out/axialsum-w327a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第327便a: 角速度の和の族 S(受動の構成則 —— 配分 w は宣言)と族 E の対照・金星の受け手の R_d の格子と根(銀河の応答の規約ごと —— 評価域に非負の区間なし・重なりは評価域の外・格子の R_d は採らない)・天体ごとに自由な潮汐と法則・地球と土星の予言(合わせない)・帳簿' }),
  // ==== 第327便a の塊(ここまで)====
  // ==== 第327便b の塊(ここから)====
  // ---- 第327便b(原仮定者の回答(2026-11-05 —— AN536)・統括の検証項目 R296): **銀河の局所場の大きさの 2 つの経路と「場に対して逆回転」の読みの器**
  //   (段 galaxis-327b —— 正本 tests/out/galaxis-w327b.json・lib tests/lib-w327b-galaxis.mjs —— 経路 1: 第326便d の器の関数で太陽の式の A〔族 E・口が 1 つの和の式・源の反作用〕/
  //   経路 2: 第321便c の場の API〔sample・splitState・diskCellsAt を呼ぶだけ〕の太陽の位置の u・∇u・半渦度・u_φ/R・シア/伝達の候補 T_G ごとの比〔平均しない〕/
  //   点のセルの和の格子の符号/AN536 の相対の角速度の符号と要る大きさ/geoPN=4 の場の API への引き継ぎの形)。**診断だけ**(エンジン・在位の本・受理器・第321便c の lib の本文は変えない)。
  //   html を読む(本は 🗺️ を .find で引く 1 本 —— 領域の下限の他の本は import した lib の綴り・他の正本は読まない —— html の生成領域の後)。1 プロセス。t = 0 の読み口と純関数だけ(步を進めない)。
  //   所要は第327便b の枝の実測 8.7 s(nice 10 —— 3 枝並走の箱〔**並走の秒**〕)
  S('galaxis-327b', 'node tests/exp-w327b-galaxis.mjs', ['tests/out/galaxis-w327b.json'], 9, { secSource: 'w327b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と場の API の純関数だけ(步を進めない —— 窓が無く、全部を走らせても 10 秒ほど)',
    volatilePaths: { 'tests/out/galaxis-w327b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第327便b: 銀河の局所場の大きさの 2 つの経路(太陽の自転・場の API の模型 —— 別の列・平均しない)と「場に対して逆回転」の読み(場の軸は反転しない)の診断 —— 銀河場を同定したと数えない・腕より速い場は仮定' }),
  // ==== 第327便b の塊(ここまで)====
  // ==== 第327便e の塊(ここから)====
  // ---- 第327便e(原仮定者の指示(2026-11-05)「軸引きずりについて」・統括の検証項目 R299): **軸引きずりを「近い位置と遠い位置の差分」として読む器**(段 axialdiff-327e ——
  //   正本 tests/out/axialdiff-w327e.json・lib tests/lib-w327e-axialdiff.mjs —— 第326便d・第327便a の器の写しと読み口〔copyBook・stateOf・partI・buildAt〕を import して使う
  //   〔code の依存 —— 正本 axialheat-w326d・axialsum-w327a は読まない〕・エンジンの点の読み口 inertialDragIsqPointAt の rotC で近い位置と遠い位置の回転引きずりの場を読む)。
  //   **診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ を .find で引く 1 本・他の正本は読まない —— html の生成領域の後)。1 プロセス。
  //   t = 0 の読み口と純関数だけ(步を進めない —— 写しの build は 24 回)。所要は第327便e の枝の実測 9〜11 s(nice 10 —— 統括の鎖と並走の箱〔**並走の秒**〕)
  S('axialdiff-327e', 'node tests/exp-w327e-axialdiff.mjs', ['tests/out/axialdiff-w327e.json'], 11, { secSource: 'w327e-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(步を進めない —— 窓が無く、全部を走らせても 15 秒ほど)',
    volatilePaths: { 'tests/out/axialdiff-w327e.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第327便e: 軸引きずりの核の 2 つの型(勾配と有限の半径の差分)・頭打ちは比の型の性質・金星で銀河は K1・太陽は別の半径の零点(族 S 主・族 E 対照 —— 記録・採らない)・規則を固定した太陽–火星と太陽–地球–月の 3 体の帳簿(合わせない)' }),
  // ==== 第327便e の塊(ここまで)====
  // ==== 第327便f の塊(ここから)====
  // ---- 第327便f(原仮定者の指示(2026-11-05)「金星の逆行自転は、大気熱潮汐の影響と、地球との共鳴を採用する」「R_dはK1で固定し、観測の自転もトルクの釣り合いで進める」・
  //   統括の検証項目 R300): **金星のトルクの釣り合いに固体の重力潮汐・大気の熱潮汐・地球との共鳴の口を足す器**(段 venustide-327f —— 正本 tests/out/venustide-w327f.json・
  //   lib tests/lib-w327f-venustide.mjs —— 第327便e の器の入力と読み口〔partI・stateFor・gradT〕・第327便a の lib の evaluate・solve を import して使う〔code の依存 —— 正本
  //   axialdiff-w327e・axialsum-w327a・axialheat-w326d は読まない〕)。**診断だけ**(エンジン・在位の本・受理器は変えない —— R_d は K1 のまま)。html を読む(本は 🗺️ を .find で
  //   引く 1 本・他の正本は読まない —— html の生成領域の後)。1 プロセス。t = 0 の読み口と純関数だけ(步を進めない —— 写しの build は 3 回)。
  //   所要は第327便f の枝の実測 6.6〜8.3 s(nice 10 —— 統括の鎖と並走の箱〔**並走の秒**〕)
  S('venustide-327f', 'node tests/exp-w327f-venustide.mjs', ['tests/out/venustide-w327f.json'], 9, { secSource: 'w327f-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(步を進めない —— 窓が無く、全部を走らせても 10 秒ほど)',
    volatilePaths: { 'tests/out/venustide-w327f.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第327便f: 金星のトルクの釣り合い(族 E 主・R_d は K1)に固体の重力潮汐・大気の熱潮汐・地球との共鳴の口 —— 釣り合いの振幅と共鳴の割合・安定と解の枝・共鳴のトルクの大きさ(記録・採らない)・規則を固定した太陽–火星と太陽–地球–月(合わせない)' }),
  // ==== 第327便f の塊(ここまで)====
  // ==== 第328便a の塊(ここから)====
  // ---- 第328便a(原仮定者の回答(2026-11-05 —— AN551・AN552・AN553)・統括の検証項目 R301): **場の API の opt-in の契約と直接の滑りの宣言の型の器**
  //   (段 fieldcontract-328a —— 正本 tests/out/fieldcontract-w328a.json・lib tests/lib-w328a-fieldcontract.mjs —— 第321便c の場の API〔sample〕を opt-in の口で包む〔契約を求めない呼び出しは
  //   同じ関数・同じ引数〕・枠・定数の Ω_field の宣言の候補・収束の印〔u と curl を別に〕・由来・伝達の版と係数・帳簿の参照〔第326便d の lib の口座の名前〕/直接の滑り ν_G = g_T(Ω_arm − Ω_field)ĝ の
  //   太陽の式の検査/対照の列〔第327便b の器の関数 partPath1・partPath2・partGrid・partRel を呼んで同じ値〕/双対の帳簿の照合〔第326便d の器の solveAt と lib の evaluate〕/縮退〔ランク 1〕)。
  //   **診断と契約だけ**(エンジン・在位の本・受理器・第321便c の lib の本文は変えない)。html を読む(本は 🗺️ を .find で引く 1 本 —— 領域の下限の他の本は import した lib の綴り・
  //   他の正本は読まない —— html の生成領域の後)。1 プロセス。t = 0 の読み口と場の API の純関数だけ(步を進めない)。所要は第328便a の枝の実測 17 s(nice 10 —— 3 枝並走の箱〔**並走の秒**〕)
  S('fieldcontract-328a', 'node tests/exp-w328a-fieldcontract.mjs', ['tests/out/fieldcontract-w328a.json'], 17, { secSource: 'w328a-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と場の API の純関数だけ(步を進めない —— 窓が無く、全部を走らせても 20 秒ほど)',
    volatilePaths: { 'tests/out/fieldcontract-w328a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第328便a: 場の API の opt-in の契約(枠・定数の Ω_field・収束の印 —— 帳簿は第326便d の lib に残す)と直接の滑りの宣言の型(対照の列は第327便b と同じ値・双対の帳簿・縮退はランク 1)—— Ω_field は宣言の候補(同定の値ではない)' }),
  // ==== 第328便a の塊(ここまで)====
  // ==== 第328便b の塊(ここから)====
  // ---- 第328便b(原仮定者の回答(2026-11-05 —— AN559・AN561・AN562・AN563・AN550・AN566)・統括の検証項目 R302): **受け手の応答の演算の型ごとの指数の判定の器**(段 response-328b ——
  //   正本 tests/out/response-w328b.json・lib tests/lib-w328b-response.mjs —— 第327便e・第326便d の器の入力と読み口〔partI・stateFor・gradT・stencilAt・copyBook・stateOf〕・
  //   第327便a・第327便e・第327便f の lib・第321便c の場の API を import して使う〔code の依存 —— 正本 axialdiff-w327e・venustide-w327f・axialsum-w327a・axialheat-w326d・galaxis-w327b は読まない〕・
  //   エンジンの銀河の一様軸の読み口で既定の列の係数を照合)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ を .find で引く 1 本・他の正本は読まない ——
  //   html の生成領域の後)。1 プロセス。t = 0 の読み口と純関数だけ(步を進めない —— 写しの build は 9 回)。所要は第328便b の枝の実測 4.7〜8.9 s(nice 10 —— 他の枝と並走の箱〔**並走の秒**〕)
  S('response-328b', 'node tests/exp-w328b-response.mjs', ['tests/out/response-w328b.json'], 9, { secSource: 'w328b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(步を進めない —— 窓が無く、全部を走らせても 10 秒ほど)',
    volatilePaths: { 'tests/out/response-w328b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第328便b: 受け手の応答の演算の型ごとの指数の判定(R_d・m・I を独立に —— p の候補は一定の指数の型だけ・p は 1 つでない)・既定の列の照合と否定対照・空間の勾配(別の列)・源の自転を外部の口座に固定した列・金星の N_0 の記録し直し(観測の自転から解いた量)・火星と地球の局所の尺度' }),
  // ==== 第328便b の塊(ここまで)====
  // ==== 第329便a の塊(ここから)====
  // ---- 第329便a(原仮定者の方針(2026-11-07)・原仮定者の回答(2026-11-07 —— AN570・AN571・AN574・AN575)・統括の検証項目 R304): **金星・イオ・月・水星の比べる表と表裏の偏りのノブの器**
  //   (段 spinbias-329a —— 正本 tests/out/spinbias-w329a.json・lib tests/lib-w329a-spinbias.mjs —— 第326便d・第327便e の器の写しと読み口〔copyBook・stateOf・gradT・stateFor〕・
  //   第327便a・第327便f・第328便c の lib を import して使う〔code の依存 —— 他の正本は読まない〕)。**診断だけ**(エンジン・在位の本・受理器は変えない —— 偏りの口は宣言したノブ)。
  //   html を読む(本は 🗺️ を .find で引く 1 本 —— html の生成領域の後)。1 プロセス。t = 0 の読み口と純関数だけ(本の步を進めない —— 写しの build は約 40 回・位相の模型は lib の
  //   1 自由度の純関数)。所要は第329便a の枝の実測 4〜8 s(nice 10 —— 他の枝と並走の箱〔**並走の秒**〕)
  S('spinbias-329a', 'node tests/exp-w329a-spinbias.mjs', ['tests/out/spinbias-w329a.json'], 8, { secSource: 'w329a-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(本の步を進めない —— 窓が無く、全部を走らせても 10 秒ほど)',
    volatilePaths: { 'tests/out/spinbias-w329a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第329便a: 金星・イオ・月・水星の比べる表(観測の k と像の k を別の列)・受動の口の残差・s_d の作用箇所(受理器の読み口と守り)・表裏の偏りの 3 列(保存の口・熱 0)・金星とイオの式の形(残差)・有効な滑り A の範囲(ランク 1)・小さな位相の模型(h と h/2)—— 偏りの振幅は宣言したノブの記録' }),
  // ==== 第329便a の塊(ここまで)====
  // ==== 第329便b の塊(ここから)====
  // ---- 第329便b(原仮定者の方針(2026-11-07)「既存の銀河の回転の理論を利用して DFM を融合する」「寄与の度合いを調査する」・原仮定者の回答(2026-11-07 —— AN568・AN569・AN570)・
  //   統括の検証項目 R305): **銀河の既存の回転の理論のラベルと場の契約の版 2 と DFM の寄与の度合いの器**(段 galrot-329b —— 正本 tests/out/galrot-w329b.json・lib tests/lib-w329b-galrot.mjs と
  //   tests/lib-w329b-fieldcontract2.mjs —— 第321便c の場の API と第328便a の契約を包む〔版 1 の呼び出しは同じ関数・同じ引数〕/NGC 3198 の rotmod の写し〔fixture —— 出典・URL・sha256・第三者の写しの印〕の
  //   ラベルと基準列/🌃🛞 の診断の写しの DFM の OFF/ON〔同じ状態を注入した写しの 2 歩目 —— h/h2/h4〕と時間発展の後の差〔T = 40・h と h/2〕/η と M_eq)。**診断だけ**(エンジン・内蔵の本・受理器・
  //   第321便c・第327便b・第328便a の lib の本文は変えない)。html を読む(本は 🌃・🛞 を .find で引く 2 本)・fixture・観測の CSV・第328便a の正本(宣言の候補 Ω_field —— after に)を読む。
  //   **鎖の段はネットへ取りに行かない**(fixture だけ)。1 プロセス。所要は第329便b の枝の実測 45 s(nice 10 —— 他の枝と並走の箱〔**並走の秒**〕)
  S('galrot-329b', 'node tests/exp-w329b-galrot.mjs', ['tests/out/galrot-w329b.json'], 45, { secSource: 'w329b-branch', node: true, after: ['fieldcontract-328a', 'obscompare', 'samplestatus'],
    quickVerify: 'long', quickVerifyWhy: '時間発展の後の OFF/ON の差(T = 40 —— h と h/2)と t* = 10 の状態の探りを含む(短い窓の簡易一致を使わない)',
    volatilePaths: { 'tests/out/galrot-w329b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/contract/wallSec', '/dfm/wallSec', '/evolve/wallSec', '/dfm/*/*/rows/*/wallSec', '/dfm/nSens/rows/*/wallSec']) },
    note: '第329便b: 既存の回転の理論のラベル(κ_epi と κ_D を分ける)・場の契約の版 2(回転する枠 —— 版 1 の呼び出しはビット同一)・ラベルの口(宣言なしは null)・NGC 3198 の基準列と DFM の OFF/ON(内向きと接線を分ける)・η と M_eq(寄与の度合いの診断 —— ハローの置き換えは主張しない)' }),
  // ==== 第329便b の塊(ここまで)====
  // ==== 第330便a の塊(ここから)====
  // ---- 第330便a(原仮定者の整理(2026-11-08)・原仮定者の回答(2026-11-08 —— AN577・AN578・AN579)・統括の検証項目 R307): **自転の 3 分類と由来ごとのトルクと重みの表・地球と火星の対照・
  //   金星の符号の表・AN577 C の 2 列・内部熱の帳簿・水星の測地の歳差・歳差の窓の器**(段 spinclass-330a —— 正本 tests/out/spinclass-w330a.json・lib tests/lib-w330a-spinclass.mjs —— 第326便d・
  //   第327便e の器の写しと読み口〔copyBook・stateOf・stateFor・gradT〕・第327便a・第327便f・第328便b の lib と第329便a の器の部〔partI・partP・partB・partM〕を import して使う〔code の依存 ——
  //   他の正本は読まない〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ を .find で引く 1 本 —— 第328便b の lib が import する場の API の閉包で下限は 12 本)。
  //   1 プロセス。t = 0 の読み口と純関数だけ(本の步を進めない)。所要は第330便a の枝の実測 3〜5 s(nice 10 —— 他の枝と並走の箱〔**並走の秒**〕)
  S('spinclass-330a', 'node tests/exp-w330a-spinclass.mjs', ['tests/out/spinclass-w330a.json'], 5, { secSource: 'w330a-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: 't = 0 の読み口と純関数だけ(本の步を進めない —— 窓が無く、全部を走らせても 10 秒ほど)',
    volatilePaths: { 'tests/out/spinclass-w330a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第330便a: 自転の 3 分類(宣言の作業仮説 —— 由来ごとのトルクの大きさと Γ の重みの 2 つの判定・球の平均 p = 0 と慣性で配る型・τ_0 の 2 枝)・地球と火星の対照(1 つの A)・金星の符号の表・AN577 C の 2 列・内部熱の帳簿(宣言した範囲の収支と観測の熱流との比を別の欄)・測地の歳差・歳差の窓' }),
  // ==== 第330便a の塊(ここまで)====
  // ==== 第330便b の塊(ここから)====
  // ---- 第330便b(原仮定者の整理(2026-11-08)「引きずり = Σ(相対速度 × 重み)/Σ重み(自分を含む)・重み = 質量/距離²」「ジャイロ効果も DFM の範囲」「2 本の腕は密度波」・
  //   原仮定者の回答(2026-11-08 —— AN578・AN580)・統括の検証項目 R308): **第132報の重みの式と今のエンジンの経路の対応・連鎖と平坦な回転の低 N の試し・ジャイロと歳差の窓・
  //   密度波のラベルと共鳴の半径の器**(段 dragweight-330b —— 正本 tests/out/dragweight-w330b.json・lib tests/lib-w330b-dragweight.mjs —— 第309便a・第312便a の参照の lib と
  //   第329便b のラベルの lib を import して使う〔code の依存 —— 他の正本は読まない〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ を .find で引く 1 本 ——
  //   写しの受理と読み口 inertialDragIsqState だけ・步を進めない)・NGC 3198 の rotmod の写し(第329便b の fixture)を読む。1 プロセス。所要は第330便b の枝の実測 2〜3 s(nice 10)
  S('dragweight-330b', 'node tests/exp-w330b-dragweight.mjs', ['tests/out/dragweight-w330b.json'], 3, { secSource: 'w330b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '步を進めない読み口と純関数だけ(窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/dragweight-w330b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第330便b: 第132報の重みの式の純関数(自己の重みは有限の宣言・連鎖は一度だけ)・今のエンジンの経路との対応(3 体の写しの β と受理器の試し)・円盤の連鎖の低 N の試し(速度の形の表)・ジャイロと地球の歳差の照合と窓の角・密度波の共鳴の半径(棒は notClaim)' }),
  // ==== 第330便b の塊(ここまで)====
  // ==== 第331便a の塊(ここから)====
  // ---- 第331便a(原仮定者の決断(2026-11-09 —— AN586〜AN590)・原仮定者の回答(2026-11-09 —— AN591)・原仮定者の整理(2026-11-09)・統括の検証項目 R310): **座標変換の引きずり(並進 + 回転を 1 つ・
  //   重み m/r²)と今のエンジンの成分ごとの比べる表・回転の自転の口と潮汐の口(別の channel)・内部熱の 3 欄・lockTargets・地球と火星の比べる列の器**(段 coordtwist-331a —— 正本
  //   tests/out/coordtwist-w331a.json・lib tests/lib-w331a-coordtwist.mjs —— 第330便b の lib と第326便d の lib を import して呼ぶ)。**診断だけ**(エンジン・在位の本・受理器は変えない)。
  //   html を読む(本は 🗺️ を .find で引く 1 本 —— 写しの受理と読み口 inertialDragIsqState だけ・步を進めない)・第330便a の正本(16 体の観測の自転と軸・由来ごとの口の行・帳簿・金星の符号 —— after に)・
  //   第315便c の正本(在位の 7 本の近点の K1 の引きずりの分 —— after に)を読む。1 プロセス。所要は第331便a の枝の実測 1〜3 s(nice 10)
  S('coordtwist-331a', 'node tests/exp-w331a-coordtwist.mjs', ['tests/out/coordtwist-w331a.json'], 3, { secSource: 'w331a-branch', node: true, after: ['spinclass-330a', 'inposk1-315c', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '步を進めない読み口と純関数だけ(窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/coordtwist-w331a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第331便a: 座標則(V = v_j + Ω_j × (x_i − x_j)・重み m/r²・自己は有限の宣言)の純関数と今のエンジン K1・K2 の成分ごとの比べる表(2 体・3 体・16 体の写し)・在位の 7 本の近点と自転の一次の目安・回転の自転の口と潮汐の口の登録と 4 条件・内部熱の 3 欄・lockTargets(金星 = 太陽 + 地球・水星 = 3:2)・地球と火星の比べる列' }),
  // ==== 第331便a の塊(ここまで)====
  // ==== 第331便b の塊(ここから)====
  // ---- 第331便b(原仮定者の追記(2026-11-09)「回転引きずりで空間を引きずる事による大きな影響は、遠心力を弱める事で有る」・原仮定者の決断(2026-11-09 —— AN593 = B)・統括の検証項目 R311):
  //   **遠心力を弱める関係の表の器 —— NGC 3198 の要る枠の回転と m/r² の座標則の円盤の枠の固定点(AN593 B の格子 400 列)・太陽系と土星の環の面内の大きさ**(段 centrifugal-331b ——
  //   正本 tests/out/centrifugal-w331b.json・lib tests/lib-w331b-centrifugal.mjs —— 第330便b の重みの lib・第312便a の参照の lib・第329便b のラベルの lib を import して使う〔code の依存 —— 他の正本は読まない〕)。
  //   **診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ と 💍 を .find で引く 2 本 —— 宣言の値を読むだけ・步を進めない・core:false)・NGC 3198 の rotmod の写し
  //   (第329便b の fixture)を読む。1 プロセス。所要は第331便b の枝の実測 2〜4 s(nice 10)
  S('centrifugal-331b', 'node tests/exp-w331b-centrifugal.mjs', ['tests/out/centrifugal-w331b.json'], 4, { secSource: 'w331b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と純関数だけ(步を進めない —— 窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/centrifugal-w331b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第331便b: 遠心力を弱める関係の純関数(回る枠の中の円軌道の釣り合いの宣言の式・軸の型・枠の 2 つの読み・自己の重みの型・否定対照)・NGC 3198 の要る枠の回転・m/r² の座標則の円盤の枠の固定点の AN593 B の格子(速度の絶対値と残差・無引きずりの対照)・太陽系と土星の環の面内の大きさ' }),
  // ==== 第331便b の塊(ここまで)====
  // ==== 第331便c の塊(ここから)====
  // ---- 第331便c(原仮定者の整理(2026-11-09)「水星の近点移動は G_loc を採用」・原仮定者の追記(2026-11-09)「K1 の R_d を使った計算は『太陽–木星』のスケールで有効なのではないか」
  //   「『土星の環の厚み』との関連も調べる」・統括の検証項目 R312): **G_loc の基準表(全近点移動の出所)・K1 の R_d のスケールの読みの表・土星の環の厚みとの関連の候補の表の器**
  //   (段 k1scale-331c —— 正本 tests/out/k1scale-w331c.json・lib tests/lib-w331c-k1scale.mjs —— 第315便c の器の写しの関数〔BOOKS・刻み・抽出器〕と第330便b の lib の自己の重みを
  //   import して使う)。**診断だけ**(エンジン・在位の本・受理器・G_loc の符号・n・R_d の規則は変えない —— 写しの中だけで n と K1 の有無と惑星の質量を変える)。html と
  //   正本 tests/out/inposk1-w315c.json(段 R の分担の比・写しのビット同一の照合)と、原仮定者の補足(2026-11-09)の K1 の R_d の有効な例の一覧(段 V)が読む正本 6 本
  //   (k1confirm-w313d・k1outer-w314c・k1em-w314c・satk1-w315d・binbooks-w322b・rdexcess-w314a)を読む(after に連ねる —— 記録の値の出典 axialheat-w326d は lib が名を書くだけ〔順序だけ after に〕)。補足 1 の回転引きずりの型の表(段 X)と spinDrag の写し(段 W —— 1 公転 2 本)。
  //   走行は子プロセス 2 本(workers 2)。所要は第331便c の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走 —— 引きずりの走行〔🌡️🏀💙 × n 格子と η の写し〕が段の所要を決める)
  S('k1scale-331c', 'node tests/exp-w331c-k1scale.mjs', ['tests/out/k1scale-w331c.json'], 3100, { secSource: 'w331c-branch', node: true, workers: 2,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: 'long', quickVerifyWhy: '写しの段 E のエンジンの近点(8 公転 × h・h/2〔外惑星は h/4〕—— 窓を持たない)',
    volatilePaths: { 'tests/out/k1scale-w331c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/E/rows/*/wallSec', '/stats/spentSec']) },
    note: '第331便c: G_loc の基準表(n ∈ {2, 1, 0, −1, −2, −3}〔対称は −6 も〕× 受け手/対称 × K1 の有無 —— 一次の解析と在位の 7 本の写しの数値・全近点移動の出所・候補の表〔採るかは次の報の決断〕)・K1 の R_d のスケールの読み(分担の比・η・回る枠の座標回転・m/r² の座標則・1PN と K1 の大きさ —— 複数を並べる)・土星の環の厚みとの関連の候補の表(文献の値・R_d・J₂ の振動数と引きずりの項)・原仮定者の補足(2026-11-09)の回転引きずりの型の表(今の組を基準)と K1 の R_d の有効な例・有効でない例・まだ判定していない例の一覧' }),
  // ==== 第331便c の塊(ここまで)====
  // ==== 第332便a の塊(ここから)====
  // ---- 第332便a(原仮定者の補足(2026-11-10)「K1 の回転引きずりは、自転時に赤道面からの距離が κ_D·m 以下の範囲で強く働く力と仮定する」「R_d = κ_D·m は観測半径とは別の値」・
  //   統括の検証項目 R315): **新しい「回転引きずり」(帯の力 —— 宣言・未接続)の診断の器 —— 環の厚みと帯の厚み 2R_d(κ₀m と κ_D m)・帯の中の鉛直の振動・公転面の届く/届かない・
  //   揃える時間の目安・太陽–木星の物差し・今の K1 の球の核との違い**(段 eqband-332a —— 正本 tests/out/eqband-w332a.json・lib tests/lib-w332a-eqband.mjs —— 第330便b の重みの lib と
  //   第331便c の K1 のスケールの lib を import して呼ぶ)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ と 💍 を .find で引く 2 本 —— 宣言の値を読む・
  //   比べる列 K だけ 🗺️ の 2 体の写しの読み口 inertialDragIsqState・步を進めない)・他の正本は読まない(import する第331便c の lib が記録の値の出典の正本の名を書くだけ —— 順序だけ after に
  //   第331便c の段と同じ 8 段)。1 プロセス。所要は第332便a の枝の実測 1〜2 s
  S('eqband-332a', 'node tests/exp-w332a-eqband.mjs', ['tests/out/eqband-w332a.json'], 2, { secSource: 'w332a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と純関数と步を進めない読み口だけ(窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/eqband-w332a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第332便a: 新しい回転引きずり(自転する天体の赤道面からの距離 ≤ R_d の帯の力 —— 主は原仮定者の補足その3 の手前と奥の差分・形 6・尾 3・向き NF/NS/A/B/C・強さ 4・R_d の規則 κ₀m/κ_D m の宣言)の純関数・環の厚みと 2R_d の比・帯の中の鉛直の振動と収まる高さ・B の共に回る時間・公転面の届く/届かない(赤道面からの高さ ÷ R_d)・揃える時間の目安(宣言の型 × 組 —— 太陽系の年齢との比・公転の大きさの変わる時間との比・A は永年の変化 0)・太陽–木星の物差し 10・今の K1 の球の核の回転の項との違い(lib の読みの式とエンジンの読み口)・補足その3 の表(R_d = κ₀m・交点ごとの寄与・累積・原始太陽系の円盤・水平との違い・符号と累積)' }),
  // ==== 第332便a の塊(ここまで)====
  // ==== 第332便b の塊(ここから)====
  // ---- 第332便b(原仮定者の補足(2026-11-10)「座標変換版の「回転引きずり」は、天体の半径を見ないので、「並進引きずり」に統合する。銀河のスケールでの geoPN=2 の近似と比較する」・
  //   統括の検証項目 R316): **並進引きずり(座標変換の回転を統合 —— 半径を見ない・重み m/r²)と geoPN = 2 の u の場・v − u 輸送の同じ入力の比べる表の器**(段 transgeo2-332b —— 正本
  //   tests/out/transgeo2-w332b.json・lib tests/lib-w332b-transgeo2.mjs —— 第331便a・第331便b・第330便b・第329便b の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。
  //   **診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 💫 galaxyGeo2 を .find で引く 1 本 —— 写しを受理器に通して build・2 步の照らしと 600 步の窓 3 本)・
  //   NGC 3198 の rotmod の写し(第329便b の fixture)を読む。1 プロセス。所要は第332便b の枝の実測 13〜17 s(nice 10 —— 第331便のゲートと同じ箱・補足その4 の部 U を足した版 2 で 17 s)
  S('transgeo2-332b', 'node tests/exp-w332b-transgeo2.mjs', ['tests/out/transgeo2-w332b.json'], 17, { secSource: 'w332b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '全部を走らせても十数秒(写しの 2 步の照らしと 600 步の窓 3 本・純関数の表)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/transgeo2-w332b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/engine/windows/*/wallSec']) },
    note: '第332便b: 並進引きずり(座標変換の回転を統合 —— 半径を見ない・重み m/r²・自己は R_d の規則)と geoPN = 2 の u の場(E2・E3 —— m/r・源の自転の減衰・自己を分母から外す)の同じ入力の表(💫 の写しと NGC 3198)・エンジンとの照らし(u と勾配)・定常の輸送と円軌道の読み・違いの分解(核・源の回転・分母)・近似として読める範囲(走行の前の物差し)・原仮定者の補足その4(2026-11-10)の重み m/r の並進引きずりと m/r² の均一さの表(部 U)' }),
  // ==== 第332便b の塊(ここまで)====
  // ==== 第333便a の塊(ここから)====
  // ---- 第333便a(原仮定者の整理(2026-11-10)「回転引きずりは引きずり半径の手前と奥の差分 —— R_d を超えると急激に減衰する・ただし斜め方向も差分は有るので厳密には 0 ではない」
  //   「引きずり自転 s_d はノブ —— 角運動量を保存して半径を R_d に縮めた回転を係数付きで」・統括の検証項目 R317): **回転引きずりの三次元の差分の 3 列・引きずり自転 s_d と源のモーメントの
  //   J 案との等価・応答率の 2 列と公転面の揃いの表の器**(段 rotdiff-333a —— 正本 tests/out/rotdiff-w333a.json・lib tests/lib-w333a-rotdiff.mjs —— 第332便a の lib と器を import して呼ぶ
  //   〔code の依存 —— 他の正本は読まない。順序だけ after に第332便a の段と、第332便a の lib の閉包が名を書く第331便c の出典の段〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。
  //   html を読む(本は 🗺️ と 💍 —— 宣言の値を読む・照合 E だけ 🗺️ の 2 体の写しに源のモーメントの J 案を宣言して読み口・步を進めない)。1 プロセス。所要は第333便a の枝の実測 1〜3 s
  S('rotdiff-333a', 'node tests/exp-w333a-rotdiff.mjs', ['tests/out/rotdiff-w333a.json'], 3, { secSource: 'w333a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'eqband-332a', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と純関数と步を進めない読み口だけ(窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/rotdiff-w333a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第333便a: 回転引きずりの三次元の差分の 3 列(① 切り口・帯の外 0〔第332便a の主 —— 凍結の対照〕/② 源の全体〔対向 2 点・球・球殻・重み r^(−α)・α = 1, 1.5, 2, 3〕/③ 狭い帯 + 0 でない尾〔宣言の型 4 —— 走行の前の宣言〕)の表と急減と尾の判定・引きずり自転 s_d = λ_J (f_obs/f_d)(R_obs/R_d)² s の表(λ_J の格子)・既にある源のモーメントの J 案との等価(写しのエンジンの読み口)・応答率の 2 列(fixed・linked)と公転面の揃いの表の作り直し(符号・累積・一次外挿が壊れる印・帯の中と外の寄与)' }),
  // ==== 第333便a の塊(ここまで)====
  // ==== 第333便b の塊(ここから)====
  // ---- 第333便b(原仮定者の整理(2026-11-10)「軸引きずりは、回転を統合した並進引きずりに対する、手前と奥の差分とする」「順方向の公転に対しては遠心力を下げる。逆方向の公転に対しては
  //   遠心力を上げる」「引きずりの重みは、m/r^2 が有力だが、他の次数でも検証を行う」・統括の検証項目 R318): **軸引きずりの新しい定義(統合した並進の場の受け手の手前と奥の差分)の太陽系の表・
  //   今のエンジンの軸の口との並べ・有限の受け手・遠心の要求の順行と逆行・重みの次数と単位の器**(段 axialfield-333b —— 正本 tests/out/axialfield-w333b.json・lib tests/lib-w333b-axialfield.mjs ——
  //   第330便b・第331便b・第332便b の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🗺️ solarSystem16Inertial3d
  //   〔写しを受理器に通して build・読み口 inertialDragIsqState —— 步は進めない〕と 💍 saturnRingReal〔環の帯の半径の宣言だけ〕の 2 本を .find で引く)。1 プロセス。所要は第333便b の枝の実測 3〜6 s
  S('axialfield-333b', 'node tests/exp-w333b-axialfield.mjs', ['tests/out/axialfield-w333b.json'], 6, { secSource: 'w333b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '全部を走らせても数秒(写しの build と読み口・純関数の表)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axialfield-w333b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第333便b: 回転を統合した並進引きずりの場 U(p) の受け手の手前と奥の差分(ω_field = ½∇×U とひずみ —— 源の自転の直接・モーメントの勾配・並進の通過に分ける)の太陽系の表(配置 4 × 次数 4 × 自己の重み 3)・今の invSq の軸の口(写しの読み口)との並べ・有限の受け手(pair・ballL・ballCurl)・遠心の要求の順行と逆行(0 < Ω_f/Ω < 2 —— 惑星・衛星・土星の環)・重みの次数と単位(r_ref と W₀)' }),
  // ==== 第333便b の塊(ここまで)====
  // ==== 第333便c の塊(ここから)====
  // ---- 第333便c(原仮定者の整理(2026-11-10)「水星は絡む要素が多く難しい天体・軌道も公転面に対して斜め」「G_loc も次数を含めて選択肢のひとつ」「新しい解釈の引きずりも検証する」・
  //   原仮定者の回答(2026-11-10 —— AN597・AN598・AN600)・統括の検証項目 R319): **水星の三次元の対照の器 —— 今の組(G_loc n = 2 + K1)を凍結の基準に、G_loc の次数と対称・統合した並進引きずり・
  //   回転引きずりの差分(切り口の式と対向 2 点の三次元の差分)を効果ごとに単独で(近点引数・近点経度・交点・傾き —— 太陽の赤道面と黄道を分ける)・地球・火星・金星の対照・連星の対称 G_loc**
  //   (段 mercury3d-333c —— 正本 tests/out/mercury3d-w333c.json・lib tests/lib-w333c-mercury3d.mjs —— 第330便b・第331便c・第332便a の lib を import して呼ぶ)。**診断だけ**(エンジン・在位の本・
  //   受理器は変えない)。html を読む(本は 🌡️🌋🔴 を .find で引く 3 本 —— 宣言の値を読む・步を進めない)・正本 inposk1-w315c を読む(今の組の値 —— 他の正本は読まない。import する第331便c の lib が
  //   記録の値の出典の正本の名を書くだけ —— 順序だけ after に第331便c・第332便a の段と同じ 8 段)。1 プロセス。所要は第333便c の枝の実測 4〜6 s
  S('mercury3d-333c', 'node tests/exp-w333c-mercury3d.mjs', ['tests/out/mercury3d-w333c.json'], 6, { secSource: 'w333c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と一次の平均と純粋な積分器だけ(窓が無く、全部を走らせても数秒)',
    volatilePaths: { 'tests/out/mercury3d-w333c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第333便c: 水星の三次元の対照(太陽の赤道面・黄道・水星の公転面を分ける)—— 今の組(G_loc n = 2 + K1 —— 正本 inposk1-w315c の値と一次の分担)・G_loc の n ∈ {2, 1, 0, −1, −2, −3, −6} × 受け手/対称・統合した並進引きずり(α ∈ {1, 1.5, 2, 3} × 自己の半径〔Y_k m・観測の半径〕× 並進の分/回転の分)・回転引きずりの差分(第332便a の切り口の式・対向 2 点の三次元の差分 × α × s_d〔観測自転・λ_J の格子〕× 応答率〔固定・連動〕)の単独の一次の率(近点引数・近点経度・交点・傾き・軌道面の中の近点・ln a)・純粋な三次元の積分器の照合・金星・地球・火星の対照・連星の対称 G_loc(η の格子 × 型 —— 一次と純粋な積分器)' }),
  // ==== 第333便c の塊(ここまで)====
  // ==== 第333便d の塊(ここから)====
  // ---- 第333便d(原仮定者の整理(2026-11-10)「個々の星の軌道は同心円ではなく、楕円軌道の密度波で腕が形成される —— 同心円に近い前提の計算では合わせにくいのではないか」・
  //   原仮定者の回答(2026-11-10 —— AN608)・統括の検証項目 R320): **銀河の非円軌道と密度波の低 N の対照の器**(段 noncirc-333d —— 正本 tests/out/noncirc-w333d.json・
  //   lib tests/lib-w333d-noncirc.mjs —— 第332便b・第330便b・第329便b の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ・運動学の対照だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w333d-noncirc.mjs —— 第317便d の satan の型・領域の宣言なし)・NGC 3198 の rotmod の写し(第329便b の fixture)だけを読む。
  //   1 プロセス。所要は第333便d の枝の実測 4.5〜5 s(同じ箱で 5 枝が並走)
  S('noncirc-333d', 'node tests/exp-w333d-noncirc.mjs', ['tests/out/noncirc-w333d.json'], 5, { secSource: 'w333d-branch', node: true,
    quickVerify: false, quickVerifyWhy: '全部を走らせても数秒(純関数と fixture だけ —— html を読まない)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/noncirc-w333d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第333便d: 同じ方位平均の質量分布(案内中心の環の質量が同じ)で 円軌道・位相を乱した非円軌道(種 3)・パターンの枠で位相を揃えた非円軌道(運動学的な密度波 kin と一定の Ω_p の卵形 pattern)の NGC 3198 の低 N の円盤 × 統合した並進の場 U(α = 2・1 × 引きずり自転 none・sync × 場の読み・自己 R_d = Y_k m)の方位平均・m = 2・渦度・J の流れ・トルクと仕事の目安・∂U/∂t(解析と中心差分)・腕と分散の切り分け・離散化の依存・共鳴の半径' }),
  // ==== 第333便d の塊(ここまで)====
  // ==== 第334便a の塊(ここから)====
  // ---- 第334便a(原仮定者の整理(2026-11-11)「回転引きずりは、距離 r において、赤道面からの高さ z が十分に小さい場合は、z/r に比例する …… 源の重力が十分に支配的な範囲では、
  //   回転引きずりの速度が z に比例する区間がある」「扁平な天体は、赤道面方向の回転引きずりが強いと想定する —— 『赤道面方向の引きずり半径を扁平率で割る』などの検証を行う。次数も幾つか試す」・
  //   原仮定者の回答(2026-11-11 —— AN623・AN624)・統括の検証項目 R322): **回転引きずりの高さ則と扁平な源の器**(段 heightlaw-334a —— 正本 tests/out/heightlaw-w334a.json・
  //   lib tests/lib-w334a-heightlaw.mjs —— 第333便a・第332便a・第333便b・第331便c の lib と第333便d の器〔円盤の作り方〕を import して呼ぶ〔code の依存 —— 他の正本は読まない。順序だけ after に第333便c の段と同じ 8 段〕)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w334a-heightlaw.mjs —— 第333便d の型・領域の宣言なし)・NGC 3198 の rotmod の写し(第329便b の fixture)だけを読む。
  //   1 プロセス。所要は第334便a の枝の実測 2〜3 s
  S('heightlaw-334a', 'node tests/exp-w334a-heightlaw.mjs', ['tests/out/heightlaw-w334a.json'], 3, { secSource: 'w334a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する第331便c の lib が記録の値の出典の正本の名を書くだけ —— 正本は読まない・第333便c の段と同じ 8 段)
    quickVerify: false, quickVerifyWhy: '全部を走らせても数秒(純関数と fixture だけ —— html を読まない)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/heightlaw-w334a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第334便a: 回転引きずりの高さ則の読みの候補 T1(視線方向の捩れ s_d z)・T2(半渦度の動径の成分 × r —— 切り口と球)・T3(比較用のスカラー則)× 比べる列(第333便a の切り口・三次元の差分・帯と尾)× s_d(観測自転・J 案)の高さの分布(土星の主な環・木星の主環・天王星の ε 環・NGC 3198)・「源の重力が支配的な範囲」の 2 つの物差し(決定力 D の割合と β —— 自己の重みの 3 列 × W₀)・環の厚みへ繋ぐ対照(鉛直の速度の場の型と H ~ σ_z/ν_eff)・扁平な源(文字どおり R_d/f_flat^q と軸比 R_d/(1 − f_flat)^q × q・体積を保つ回転楕円体の求積 —— J 固定と半径だけ・天体の表と環の厚みとの比)' }),
  // ==== 第334便a の塊(ここまで)====
  // ==== 第334便b の塊(ここから)====
  // ---- 第334便b(原仮定者の整理(2026-11-11)「自分自身への並進引きずりが慣性」「軸引きずり = 受ける側の部位による差分 —— 潮汐力の引きずり版」「s_d は J 案が有望」・
  //   原仮定者の回答(2026-11-11 —— AN626・AN628・AN629・AN630)・統括の検証項目 R323): **仕事とトルクの帳簿の器**(段 ledger-334b —— 正本 tests/out/ledger-w334b.json・
  //   lib tests/lib-w334b-ledger.mjs —— 第333便a・第333便b・第332便a・第331便a・第330便a・第326便d の lib を import して呼ぶ)。**診断だけ**。**html を読まない**(来歴の対象は純関数
  //   tests/lib-w334b-ledger.mjs —— 第333便d の型・領域の宣言なし)・第333便b の正本 tests/out/axialfield-w333b.json を読む(本の時刻の ω_field の 3 部と今の軸の口の値 —— 並べるだけ ——
  //   順序だけ after に axialfield-333b と、import する第332便a の lib が呼ぶ第331便c の lib が記録の値の出典の正本の名を書く 8 段 —— 第333便a と同じ)。1 プロセス。所要は第334便b の枝の実測 34〜36 s(窓の RK4 が大半)
  S('ledger-334b', 'node tests/exp-w334b-ledger.mjs', ['tests/out/ledger-w334b.json'], 36, { secSource: 'w334b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'axialfield-333b'],
    quickVerify: false, quickVerifyWhy: '純関数と第333便b の正本の値と窓の RK4 だけ(html を読まない・全部を走らせても 40 秒の内)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ledger-w334b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第334便b: 回転引きずりの押し(NF)と滑り(NS)の円軌道の平均のトルクと仕事・源の自転の反作用・共役の角速度の 2 列(S 観測自転 s/D J 等価の s_d)の熱と比・観測の熱流との比・補助の帳簿(太陽–木星・地球–月・土星の環の粒子 3 半径・木星–イオ × 傾き 2 × 列 5 × 応答率 2)/軸引きずりの応答 N = Γ(ω_field − s_i)(経路ごとの口と相殺の否定対照・τ の格子 3・自己の重み 3・今の軸の口の値と並べる —— 本の時刻)/2 体 3 体の窓(太陽–水星–金星・地球–月・冥王星–カロン・木星–イオ —— 刻み h と h/2 の閉じ)/潮汐の勾配と引きずりの場の勾配の次数/自分自身への並進引きずりの割合(太陽系・連星・銀河の星)' }),
  // ==== 第334便b の塊(ここまで)====
  // ==== 第334便c の塊(ここから)====
  // ---- 第334便c(原仮定者の整理(2026-11-11)「水星の近点移動について: 斜め軌道の交点での並進の回転が有望」「引き続き、様々な組み合わせを調べる」・
  //   原仮定者の回答(2026-11-11 —— AN633〜AN636)・統括の検証項目 R324): **水星の斜め軌道の交点の窓の積分の器 —— 統合した並進引きずりの回転の分・並進の分・両方を交点の前後・離れた部分・全周に分けて
  //   L̂ と e のベクトルの変化で(2 つの速度の読み)・交点の非対称の仮説の検査・組み合わせ・文献の値(未照合)との比と係数の上限・金星・地球・火星の対照**(段 mercurynode-334c —— 正本
  //   tests/out/mercurynode-w334c.json・lib tests/lib-w334c-mercurynode.mjs —— 第333便c の器の readBooks・systemOf と第333便c・第330便b・第332便a・第309便a・第312便a の lib を import して呼ぶ)。
  //   **診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🌡️🌋🔴 を .find で引く 3 本 —— 宣言の値を読む・步を進めない)・他の正本は読まない(import する第333便c の器と
  //   第331便c の lib が正本の名を書くだけ —— 順序だけ after に第333便c の段と同じ段と mercury3d-333c)。1 プロセス。所要は第334便c の枝の実測 8〜10 s
  S('mercurynode-334c', 'node tests/exp-w334c-mercurynode.mjs', ['tests/out/mercurynode-w334c.json'], 10, { secSource: 'w334c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercury3d-333c'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と一次の窓の積分と純粋な積分器だけ(窓が無く、全部を走らせても十秒)',
    volatilePaths: { 'tests/out/mercurynode-w334c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第334便c: 水星の斜め軌道の交点の窓の積分 —— 統合した並進引きずりの回転の分・並進の分・両方と K1・G_loc・太陽の J₂・Lense–Thirring を、太陽の赤道面の交点 ±5°・±15°・±45°・黄道の交点 ±15°・高さの帯(R_d の 1・100 倍・太陽の半径の 1・3 倍)の昇交点の窓・降交点の窓・離れた部分と全周に分けて(L̂ の変化・e の面内の回転と面外・交点・傾き・近点引数・近点経度 —— 2 つの速度の読みと境界の項)・交点の非対称の仮説(e × 近点引数 × α の格子・二次の結合の純粋な積分器)・組み合わせ(G_loc の型 × K1・K1 の代わりの統合した並進 × α × 揃えた自己の形 × 自己の半径・源の自転 s と s_d)・文献の値(未照合)との比と係数の上限・金星・地球・火星の対照' }),
  // ==== 第334便c の塊(ここまで)====
  // ==== 第334便d の塊(ここから)====
  // ---- 第334便d(原仮定者の整理(2026-11-11)「連星について —— 新しい引きずりや、傾いた自転軸でのフィットなどを検証する」「冥王星とカロンが、連星のヒントになると想定」
  //   「合わなくても、合わない量に法則性が見付かれば、進展したとする」・原仮定者の回答(2026-11-11 —— AN637・AN634・AN624)・統括の検証項目 R325): **連星と冥王星–カロンの器 —— 同期の零試験と反例・
  //   二体の同時発展の格子と還元の和との差・残差の法則(走行の前に宣言した族と物差し・設計の系と検証の系)・傾いた自転軸・冥王星–カロンの位置づけ**(段 binarylaw-334d —— 正本
  //   tests/out/binarylaw-w334d.json・lib tests/lib-w334d-binarylaw.mjs —— 第331便a・第331便c・第333便c の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない。import する第331便c の lib が
  //   記録の値の出典の正本の名を書くだけ —— 順序だけ after に第333便c の段と同じ 10 段〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は連星と冥王星–カロンの 10 本を
  //   .find で引く —— 宣言の値を読む・步を進めない)。1 プロセス。所要は第334便d の枝の実測 47〜49 s
  S('binarylaw-334d', 'node tests/exp-w334d-binarylaw.mjs', ['tests/out/binarylaw-w334d.json'], 49, { secSource: 'w334d-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と純関数と二体の同時発展の積分器だけ(窓が無く、全部を走らせても 1 分の内)',
    volatilePaths: { 'tests/out/binarylaw-w334d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第334便d: 同期の零試験(質量比 5 × 位相 3 × 受け手 2 × 自己の重み 3 —— 座標変換の d と自転の滑りが 0)と反例(離心率・源の軸の傾き・非同期・源の角速度の混同 —— 次数)・二体の同時発展の格子(G_loc の型 5 × K1 の有無 × η 6 × e 4 × ε 3 —— 近点の率 ÷ 1PN・周期の相対差・e と面の漂い・E と L の帳簿・重心の自己加速・h/h/2/h/4)と還元の和(第333便c の binaryNumeric)との差と交差の項・残差の法則(族 F1〜F4 —— 設計の格子に当て検証の系 📟🧮🩺📿 で判定)・傾いた自転軸(並進引きずりの回転の分 —— 傾き 6 × 軸の組 4 × 自転 2)・系の表(本の η・e・ε・自転)・冥王星–カロンの位置づけ。残差の法則の判定は検証の系の本の全部で 1 つ(共有フィット —— 族の係数は格子に当て、本どうしで 1 つの判定 —— 本ごとに分けない)' }),
  // ==== 第334便d の塊(ここまで)====
  // ==== 第334便e の塊(ここから)====
  // ---- 第334便e(原仮定者の回答(2026-11-11 —— AN638 = A「先に離散化の依存を下げる」・AN640 = A)・原仮定者の整理(2026-11-11)「土星の環と銀河の円盤について」・統括の検証項目 R326):
  //   **銀河の離散化の床の器**(段 gridfloor-334e —— 正本 tests/out/gridfloor-w334e.json・lib tests/lib-w334e-gridfloor.mjs —— 第333便d の lib と器〔readFixture・ringsOf・partDisc〕・
  //   第332便b の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ・運動学の対照だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w334e-gridfloor.mjs ——
  //   第317便d の satan の型・領域の宣言なし)・NGC 3198 の rotmod の写し(第329便b の fixture)だけを読む。1 プロセス。所要は第334便e の枝の実測 21〜24 s
  //   (格子の受け手 168 点 × 離散化 9 組 × 族 15 × 位相 3 × 軟化 4 —— 最も細かい組は源 11233 点。間引かない: 受け手 × 源の 1 回の走査で軟化と組を同時に)
  S('gridfloor-334e', 'node tests/exp-w334e-gridfloor.mjs', ['tests/out/gridfloor-w334e.json'], 23, { secSource: 'w334e-branch', node: true,
    quickVerify: false, quickVerifyWhy: '純関数と fixture だけ(html を読まない)—— 全部を走らせても 30 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gridfloor-w334e.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第334便e: NGC 3198 の恒星の円盤(第333便d の 4 族)の統合した並進の場 U を星の点でない固定の受け手の格子(半径 7 × 方位 24・面内と高さ z の列)で読む —— 離散化 9 組(環の間隔 × 方位の数)・軟化 4・種 5・方位の位相 3 の誤差の幅(目標 1%)と分解・「腕あり − 円」の差 ÷ 幅(判定の比 3)・m = 2 の密度と U_φ の m = 2・星の点の受け手と第333便d の離散化の列の照らし・円盤の源の場の高さ z の偶奇と次数(薄い円盤と sech² の厚みの対照)' }),
  // ==== 第334便e の塊(ここまで)====
  // ==== 第335便b の塊(ここから)====
  // ---- 第335便b(原仮定者の決断(2026-11-12 —— AN654「v を分けた方がシンプル」・AN653「エネルギーは相殺しない」・AN650「座標変換の基準なので観測値」)・原仮定者の補足(2026-11-12)
  //   「太陽や惑星の自転は、銀河の軸引きずりから供給される」・原仮定者の回答(2026-11-12 —— AN646 = A・AN651 = A・AN652)・統括の検証項目 R329): **定義を揃える器**(段 carryledger-335b ——
  //   正本 tests/out/carryledger-w335b.json・lib tests/lib-w335b-carryledger.mjs —— 第334便b・第334便a・第333便b・第333便a・第330便a の lib を import して呼ぶ)。**診断だけ**。
  //   html を読む(🗺️ の写しの build で本の時刻の位置と速度 —— 第333便b の器の写しと同じ作り方・領域の宣言は deriveScope の下限)・正本 3 本を読む(第333便b・第334便b・第334便d —— 順序だけ after)。
  //   import する第332便a の lib が呼ぶ第331便c の lib が記録の値の出典の正本の名を書く 8 段も after(第334便b と同じ)。1 プロセス。所要は第335便b の枝の実測 1 s の桁
  S('carryledger-335b', 'node tests/exp-w335b-carryledger.mjs', ['tests/out/carryledger-w335b.json'], 2, { secSource: 'w335b-branch', node: true,
    after: ['obscompare', 'samplestatus', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'axialfield-333b', 'ledger-334b', 'binarylaw-334d'],
    quickVerify: false, quickVerifyWhy: '全部を走らせても数秒(写しの build・純関数の表・正本 3 本の値)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/carryledger-w335b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第335便b: 自己を運ぶ式(v を分けた形 —— 分子に自己を入れた平均との恒等・本の時刻の 16 体 × 自己の 3 列の d と ω′)/熱の口の 3 列(物理の源ごと〔主〕・数式の分解ごと〔比〕・相殺〔否定対照〕× 受け手の静止系と重心系 × τ 3)/供給のある開いた帳簿(銀河の軸引きずりの読み 5 × 銀河の源 2 の符号・第334便b の押しの損失を埋める要る Γ と熱・供給なしの減衰の時間)/T1 の部位の速度の則(捩れの率・Ω∥ × b⊥ —— 土星の環の粒子・ガリレオ衛星・水星)/冥王星–カロンの同期の 0(読むだけ)' }),
  // ==== 第335便b の塊(ここまで)====
  // ==== 第335便c の塊(ここから)====
  // ---- 第335便c(原仮定者の決断(2026-11-12)「回転の並進引きずりが近点移動に効くのではないか —— 斜め軌道なので位置で影響が変化する」「回転引きずり有りの組み合わせも検証する」・
  //   原仮定者の補足(2026-11-12)「距離の変化による並進引きずり」・原仮定者の回答(2026-11-12 —— AN646・AN650・AN655・AN657)・統括の検証項目 R330): **水星の組み合わせの器 —— 並進の分の動径/接線/法線の分解・
  //   回転引きずり有りの組み合わせ(R1〜R4 —— T1 の向き × 結合)・軌道の位置の区間と型の判定・二次の結合・文献の値(第335便c で訂正)との参考の比・金星・地球・火星の対照**(段 mercurycombo-335c ——
  //   正本 tests/out/mercurycombo-w335c.json・lib tests/lib-w335c-mercurycombo.mjs —— 第333便c の器の readBooks・systemOf と第333便c・第334便a・第334便c・第332便a の lib を import して呼ぶ)。
  //   **診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は 🌡️🌋🔴 を .find で引く 3 本 —— 宣言の値を読む・步を進めない)・他の正本は読まない(順序だけ after に mercurynode-334c と
  //   その前の段と同じ段)。1 プロセス。所要は第335便c の枝の実測 10〜12 s
  S('mercurycombo-335c', 'node tests/exp-w335c-mercurycombo.mjs', ['tests/out/mercurycombo-w335c.json'], 12, { secSource: 'w335c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercury3d-333c', 'mercurynode-334c'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と一次の区間の積分と純粋な積分器だけ(窓が無く、全部を走らせても十数秒)',
    volatilePaths: { 'tests/out/mercurycombo-w335c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第335便c: 水星の組み合わせ —— 並進の分(K1 の代わりの統合した並進)の動径(距離の変化)・面内の横・法線の分解と閉じ・二重の否定対照(今の組 + 動径)・α × 自己の形 × 自己の半径の格子/基準(G_loc 受け手 n = 2 + 統合した並進の並進の分)に R1 座標変換の回転の分・R2 旧い回転の差分(α 2 × 振幅 2)・R3 切り口・R4 T1(s z)の向き 4 × 結合 3 を単独と和で/真近点角の 36 区間の面内の近点の回転と e 4 × 近点引数 5 × 傾き 3 の格子・ω の 12 点の形の当てはめと型の判定/二次の結合(並進 × 回転・T1 —— h と h/2・窓 2 つ)/文献の値(第335便c で訂正・本環境では未照合)との参考の比/金星・地球・火星の対照' }),
  // ==== 第335便c の塊(ここまで)====
  // ==== 第335便d の塊(ここから)====
  // ---- 第335便d(原仮定者の補足(2026-11-12)「連星での自転軸の傾きの組み合わせは、ノブになる」「互いに潮汐ロックしている連星は、『距離の変化による並進引きずり』以外の、相互の引きずりが消える」・
  //   原仮定者の回答(2026-11-12 —— AN660・AN661・AN662・AN663・AN664・AN650)・統括の検証項目 R331): **連星の器 —— 同期の型(円・相互同期/離心・瞬間の同期/離心・平均の同期)と一周の平均の永年の効き(求積)・
  //   残差の族 G1〜G3(走行の前に宣言・近点の通過の角が主・窓の平均は補助)・自転軸の傾きの組み合わせの格子(天体 1 の軸 22 × 天体 2 の関係 4 × 自転 3)・重心と周期**(段 binarytilt-335d —— 正本
  //   tests/out/binarytilt-w335d.json・lib tests/lib-w335d-binarytilt.mjs —— 第334便d の lib と器〔syncCase・twoBody・sysOfBook〕と第333便c の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない。
  //   順序だけ after に binarylaw-334d と、その段と同じ 10 段〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(本は連星と冥王星–カロンの 11 本を .find で引く —— 宣言の値を読む・
  //   步を進めない)。1 プロセス。所要は第335便d の枝の実測 8〜11 s
  S('binarytilt-335d', 'node tests/exp-w335d-binarytilt.mjs', ['tests/out/binarytilt-w335d.json'], 11, { secSource: 'w335d-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'binarylaw-334d'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と純関数と求積と二体の同時発展の積分器だけ(窓が無く、全部を走らせても 15 秒の内)',
    volatilePaths: { 'tests/out/binarytilt-w335d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第335便d: 同期の型(e 6 × 位相 8 × 質量比 4 × 受け手 2 × 自己の重み 3 —— 残る d の動径・接線を閉じた式 −β ṙ・β r(Ω − ḟ) と照合)・一周の平均の永年の効き(求積 —— 動径・接線〔ḟ の分〕・接線〔Ω の分〕)・同期の型の同時発展(引きずりだけと今の型)・本の系の位置・残差の族 G1〜G3(設計 = 第334便d の格子の η・e × ε 3・検証 = 在位の本 6 本と設計に使っていない格子の 4 点 —— 物差し max(5%·|δ|, ε))・自転軸の傾きの組み合わせ(天体 1 の軸 22 × 天体 2 の関係 4 × 自転 3 —— 1 行に ρ・周期・面・e・重心・E と L)・重心と周期・刻みの感度。残差の族の判定は検証の系の本の全部で 1 つ(共有フィット —— 族の係数は格子に当て、本どうしで 1 つの判定 —— 本ごとに分けない)' }),
  // ==== 第335便d の塊(ここまで)====
  // ==== 第335便e の塊(ここから)====
  // ---- 第335便e(原仮定者の補足(2026-11-12)「月の近点移動の周期は太陽無しでは徐々に減衰するが、太陽有りだと安定する」・統括の検証項目 R332): **月の近点と太陽の有無の 4 列の器 ——
  //   太陽 無/有 × 引きずり 無/有(同じ初期状態)の長い窓 20 年・100 年・強さ 1 倍と拡大した対照 10³・10⁶ 倍・動径/接線の分解・e の強制と自由の成分・E と L の帳簿**(段 moonapsis-335e —— 正本
  //   tests/out/moonapsis-w335e.json・lib tests/lib-w335e-moonapsis.mjs —— 第331便c・第333便c の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない。import する第331便c の lib が
  //   記録の値の出典の正本の名を書くだけ —— 順序だけ after に第333便c の段と同じ 10 段〕)。**診断だけ**(エンジン・在位の本・受理器は変えない)。html を読む(🌦️・🌔 の 2 本を .find で引く ——
  //   宣言の値を読む・步を進めない)。1 プロセス。所要は第335便e の枝の実測 24〜27 s(点の質量 + 地球の J₂ + 多体の並進引きずりの RK4 —— 刻み 360/恒星月 × 100 年 × 22 本 + h/2 の 6 本。間引かない)
  S('moonapsis-335e', 'node tests/exp-w335e-moonapsis.mjs', ['tests/out/moonapsis-w335e.json'], 27, { secSource: 'w335e-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本の宣言の値と純関数と多体の積分器だけ(窓が無く、全部を走らせても 30 s の内)',
    volatilePaths: { 'tests/out/moonapsis-w335e.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第335便e: 月の近点と太陽の有無 —— 4 列(太陽なし・ありの引きずりなし〔🌔・🌦️ の宣言の値 —— どちらも在位は引きずり OFF〕・引きずりあり〔多体の並進引きずり —— 観測自転・α = 1・自己の半径 Y_k m・W₀ = 0〕)の長い窓 20 年・100 年の近点の通過の角の調和の回帰・接触の要素・交点・恒星月・e の強制の成分と自由の成分・同じ刻みの差の傾き(e・a・ϖ・交点・傾き・|h|・E・L_z・面内の近点のベクトル)・強さ 1・10³・10⁶ 倍(拡大した対照)・動径だけ/接線だけ(二体の閉じた式 −πb/p・+2πb/p と照らす)・地球の自転軸の感度・h/2 の帯・判定(版 2 —— 帯と窓の安定)・年ごとの標本・供給の読みとの対応(月の側の数だけ)' }),
  // ==== 第335便e の塊(ここまで)====
  // ==== 第335便f の塊(ここから)====
  // ---- 第335便f(原仮定者の補足(2026-11-12)「まずは、楕円銀河の再現を目指す」・原仮定者の回答(2026-11-12 —— AN665)・統括の検証項目 R333):
  //   **楕円銀河の型の模型の器**(段 elliptical-335f —— 正本 tests/out/elliptical-w335f.json・lib tests/lib-w335f-elliptical.mjs —— 第333便d の lib〔乱数〕・第334便e の lib〔受け手の場〕・
  //   第330便b の lib〔引きずり半径〕・第329便b の lib〔単位の定数〕を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数
  //   tests/lib-w335f-elliptical.mjs —— 第317便d の satan の型・領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第335便f の枝の実測 42〜45 s
  //   (直接の和 —— 52 本 × 500 步〔h/2 の 3 本は 1000 步〕・主の N 512。重い列 N 1024・2048 は器の任意の旗 --deep で正本の外へ)
  S('elliptical-335f', 'node tests/exp-w335f-elliptical.mjs', ['tests/out/elliptical-w335f.json'], 45, { secSource: 'w335f-branch', node: true,
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 60 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/elliptical-w335f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec', '/runs/*/wallSec'] },   // 入力のファイルが無い器(meta.inputs が空)—— META_RUN の /meta/inputs/*/mtime は当たらないので外す(第335便 統合)
    note: '第335便f: 分散で支える三次元の系(Plummer 球が主・Hernquist 球・扁平 0.7・回転の支え v_rot/σ 0.3 は対照)の重力だけの対照(N 256・512 × 軟化 0.02・0.05・0.1 × 種 3 —— 5 横断の時間)の量の推移と誤差の幅・平衡の記録・緩和の時間と窓の比・星どうしの並進引きずり(作用の型 速度の場/押し γ 0.01・0.1・1 ÷ t_cr × 重み α 2・1 × 自己の重み なし・R_d = Y_k m)を 1 つずつ足した差 ÷ 幅(判定の比 3)・引きずりの仕事と E の帳簿・h と h/2' }),
  // ==== 第335便f の塊(ここまで)====
  // ==== 第336便a の塊(ここから)====
  // ---- 第336便a(原仮定者の指示(2026-11-12 —— 第137報)「地球と月の 2 体だけでも、引きずりがあれば月の近点移動周期を 8.85 年にフィット出来る。ただし恒久ではない」
  //   「『初速を観測の値に戻し』が余計なので記録に戻す」・統括の検証項目 R335): **🌘 earthMoonRealKF1 の記録の測り直しと窓の表の器**(段 emrecord-336a —— 正本
  //   tests/out/emrecord-w336a.json・lib tests/lib-w336a-emrecord.mjs)。本の宣言(第297便a の記録へ戻した physics.D0pull と bodies の速度)を記録と同じ抽出器で h・h/2(9 周)・
  //   窓の表(8・20・27・40・118 公転 —— 刻み 0.4・0.2)・kFrame=0 の対照(刻み 0.4)と fitRecord(版 w298b-1 の標的 2 件 —— 本の記録の写し)。html だけを読む(🌘 の 1 本を .find —— 他の正本は読まない)。
  //   子プロセス最大 3 本(W336A_WORKERS)。所要は第336便a の枝の実測 92 s(60 s を超える理由: 記録の刻み 0.016 と h/2 の 0.008 は記録と同じ抽出器・同じ刻みで測るため間引かない)
  S('emrecord-336a', 'node tests/exp-w336a-emrecord.mjs', ['tests/out/emrecord-w336a.json'], 92, { secSource: 'w336a-branch', node: true, workers: 3,
    quickVerify: false, quickVerifyWhy: '記録の値と同じ抽出器・同じ刻みで測り直す段(窓を縮めると記録と比べられない)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/emrecord-w336a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec', '/remeasure/h/wallSec', '/remeasure/half/wallSec', '/table/h/wallSec', '/table/half/wallSec', '/table/k0/wallSec']) },
    note: '第336便a: 🌘 の記録(第297便a —— D0pull 3.14447e-5・初速の係数 0.998777511)の測り直し(恒星月 = 同方向 1〜9 周の 8 間隔・近点回転 = 最初の 8 公転の検出器 B —— h 0.016・h/2 0.008 —— 記録との差と第297便a の門)・'
      + '窓の表(最初の 8・20・27・40・118 公転の近点回転の周期と公転ごとの離心率の代理の最小〜最大 —— 刻み 0.4・0.2・定常の物差し 1%)・kFrame=0 の写しの対照・fitRecord(版 w298b-1 の標的 2 件 —— 本の記録の写し)' }),
  // ==== 第336便a の塊(ここまで)====
  // ==== 第337便a の塊(ここから)====
  // ---- 第337便a(原仮定者の指示(2026-11-14 —— 第138報)「釣り合う為には、正と負、供給と減衰の両方が必要である」「太陽系は逆向きに軸を60度傾けて回っている …… 傾きはノブになる」・
  //   統括の検証項目 R337): **外部からの供給と減衰の探索の器**(段 supply-337a —— 正本 tests/out/supply-337a.json・lib tests/lib-w337a-supply.mjs —— 第330便a の lib〔慣性係数〕・第333便b の lib〔EQ-31 の `integratedField` —— 比べる列〕・第335便b の lib〔銀河の源 `galaxySources`〕を import して呼ぶ)。
  //   **探索の候補の表だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w337a-supply.mjs —— 第317便d の satan の型・領域の宣言なし)・正本 1 本を読む(第335便b の carryledger-w335b.json
  //   —— 本の時刻の状態・銀河の座標軸・場の読みと供給の帳簿の対照の列 —— 順序だけ after)。1 プロセス。所要は第337便a の枝の実測 0.1 s の桁
  S('supply-337a', 'node tests/exp-w337a-supply.mjs', ['tests/out/supply-337a.json'], 1, { secSource: 'w337a-branch', node: true,
    after: ['carryledger-335b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・正本 1 本を読む)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/supply-337a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第337便a: 場の読みと向き(回転曲線 4 × 読み 5 —— 慣性系の渦度・共回転系のずれの渦度・周転円の回り・剛体の場 s_field に対する相対の渦度・銀河の公転の角速度〔第335便b の対照〕—— 黄道・不変面・自転軸への射影・s_field の格子と逆回転の条件・傾きのノブ θ)/'
      + '起源の角運動量の帳簿(一様な雲の合う半径と密度・収縮の比)/駆動 + 減衰の帳簿(閉じた式と RK4・供給 OFF の漸減・収支・熱の上限の Γ_d・τ の下限・年齢の窓・釣り合いの外れ・受動の型の対照)/'
      + '供給の則の探索(log10|s| のノブを 1 つずつ・1 つ抜きの照らし・水星と金星と衛星への持ち出し・熱の上限の Γ_d の則)/ずれの熱(収縮)/'
      + '軸引きずりの差分の読み(原仮定者の補足(2026-11-14 —— 第138報の補足)—— 近い面と遠い面の差分だけ・回転率の全部・混ぜ λ × α 1〜3・EQ-31 は比べる列・銀河の源 3 で太陽の位置・太陽 → 惑星 8 の向き・角 180°・120°)/'
      + '補う重み(原仮定者の補足(2026-11-14 —— 第138報の補足 2)—— 慣性系の背景宇宙の静止 W₀〔主〕・受け手自身・両方 × r_½ 8)の銀河 → 太陽・太陽 → 惑星・惑星 → 衛星と釣り合いの表(金星で釣り合う銀河の倍率)/背景軸引きずり(原仮定者の補足(2026-11-14 —— 第138報の補足 3)—— 銀河の系の R_½ × 源 3・金星で釣り合う W₀・衛星の釣り合う距離)' }),
  // ==== 第337便a の塊(ここまで)====
  // ==== 第337便b の塊(ここから)====
  // ---- 第337便b(原仮定者の指示(2026-11-14 —— 第138報)「赤道面に近付くにつれて、引きずりで回転量が順方向に増す」「並進引きずりと、回転引きずりの、それぞれの近点移動への影響を精査する」・
  //   探索の方針(第138報)・統括の検証項目 R338): **水星の赤道帯の器**(段 mercuryband-337b —— 正本 tests/out/mercuryband-337b.json・lib tests/lib-w337b-mercuryband.mjs —— 第333便c・第334便c・
  //   第335便c・第332便a の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w337b-mercuryband.mjs —— 第335便f の型・
  //   領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第337便b の枝の実測 3〜4 s(一次の率の格子 896 行と RK4 の 3 組 × 刻み 2 —— 間引かない)
  S('mercuryband-337b', 'node tests/exp-w337b-mercuryband.mjs', ['tests/out/mercuryband-337b.json'], 5, { secSource: 'w337b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],   // 順序だけ(import する第331便c の lib が出典の正本の名を書く —— 第335便e と同じ 10 段)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 5 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/mercuryband-337b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec', '/mercury/integ/rows/*/runs/*/wallSec'] },   // 入力のファイルが無い器(meta.inputs が空)—— /meta/inputs/*/mtime は外す
    note: '第337便b: 水星の赤道面を横切る幾何の表(4 天体)・寄与の分解(並進引きずりの動径/接線/和 = K1・源の回転・G_loc の次数 0〜2・第335便c の回転の列)と区間の効き・赤道帯の回転の候補のノブの格子'
      + '(型 3 × 向き 2 × H 7 × q 4 × p 4 × 速さ —— 896 行)と判定の物差し(暦表の幅の参考・置き換えの組 5・面・周期・離心率)・金星/地球/火星への持ち出し・代表の候補の RK4(刻み 2)と二次の結合' }),
  // ==== 第337便b の塊(ここまで)====
  // ==== 第337便c の塊(ここから)====
  // ---- 第337便c(原仮定者の指示(2026-11-14 —— 第138報)「潮汐ロックしている状態は、外部からの軸引きずりによる回転よりも、潮汐力が上回っている」
  //   「互いに潮汐ロックしていると、どちらかを基準にした座標系では、距離以外の引きずりが消え、遠方宇宙が回転している」「連星は、互いの潮汐力の反作用により、軸引きずりが連星同士の回転として現れる」・
  //   統括の検証項目 R339): **潮汐ロックと連星の探索の器**(段 tidelock-337c —— 正本 tests/out/tidelock-337c.json・lib tests/lib-w337c-tidelock.mjs —— 第335便b・第335便d・第334便d の lib を
  //   import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w337c-tidelock.mjs —— 第335便f の型・領域の宣言なし)・
  //   入力のファイルは無い。1 プロセス。所要は第337便c の枝の実測 23 s(T4 の秤動の周期の解の射撃 17 s —— 間引かない)
  S('tidelock-337c', 'node tests/exp-w337c-tidelock.mjs', ['tests/out/tidelock-337c.json'], 23, { secSource: 'w337c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],   // 統合で統括が足した(import する第335便b の lib が第331便c の lib 経由で出典の正本の名を書く —— 第337便d の段と同じ並び)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 60 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/tidelock-337c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器(meta.inputs が空)—— META_RUN の /meta/inputs/*/mtime は当たらないので外す
    note: '第337便c: 2 つの座標系の読み(型 3 × e × 位相 8 × 質量比 3 × 受け手 2 × 自己の重み 3 × 背景の重み 4 = 4032 配置・第335便d の同期の型との照らし・E′ = E − Ω·L)/ロックの条件の最小の型(円 42 行・時定数 9・受動の型 8・離心 16・水星の離心 6)と実在の天体 15 行(比 X = N_tide/N_ax の 1 本のしきい・k₂/Q と年齢と初期の自転)/潮汐の反作用の口を入れた角運動量の帳簿(σ 3 × K 3 × Γ_t 4・反作用なしの対照・離心 3)と層の模型(層 3 × 結合 3)/同期の 3 列と秤動(e 3 × K 6 × Γ_t 4 の周期の解と求積・端の列 ±5/3・通過の角の同時発展の照らし 3)' }),
  // ==== 第337便c の塊(ここまで)====
  // ==== 第337便d の塊(ここから)====
  // ---- 第337便d(原仮定者の指示(2026-11-14 —— 第138報)「慣性移動の、自分自身を除いた慣性決定力場に対する加減速は、加速の方がわずかに多くのエネルギーが必要と推測する」・
  //   統括の検証項目 R340): **慣性移動の加減速の差の候補の器 —— 型(線形の抵抗 L1・L2/加減速の非対称 S0・S0a・S0d/速さの依存 S1・S2 —— どれもノブ)の 1 周の損失と永年の変化
  //   (閉じた式・求積・RK4 の 2 刻み)・行き着く先・観測の目安からのノブの上限(5 系)・供給との釣り合いに要る仕事率・太陽–地球–月の 3 体の u**(段 accelloss-337d —— 正本
  //   tests/out/accelloss-337d.json・lib tests/lib-w337d-accelloss.mjs —— 第335便b の lib〔coordVelocity・carriedVelocity〕を import して呼ぶ〔code の依存 —— 他の正本は読まない。
  //   import する第335便b の lib が import する第331便c の lib が記録の値の出典の正本の名を書くだけ —— 順序だけ after に第335便e の段と同じ 10 段〕)。**診断だけ**。**html を読まない**
  //   (来歴の対象は純関数 tests/lib-w337d-accelloss.mjs —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第337便d の枝の実測 9 s
  S('accelloss-337d', 'node tests/exp-w337d-accelloss.mjs', ['tests/out/accelloss-337d.json'], 9, { secSource: 'w337d-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 10 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/accelloss-337d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第337便d: 応答の型 7 列(L1 A = 1・L2 A = |a₀|/c・S0 ε₊ = ε₋・S0a 加速だけ・S0d 減速だけ・S1 p = 1・S2 p = 2)× e 4 × 系 4(固定に近い源・動く源の受け手だけ/両方・自転する源)の 1 周の損失と ȧ・ė・ϖ̇(閉じた式・求積・RK4 1000/2000 步)・'
      + '帳簿(ΔE_mech + Q − W_f)・長い走行 12 本(行き着く先 —— 同期の半径・相互にロックした連星)・型 2 の (a, e) の道・5 系(水星・地球・月・PSR B1913+16・PSR J0737−3039)× 読み 4 のノブの上限と合わせた上限・上限での熱の仕事率・太陽–地球–月の 1 年の u と損失' }),
  // ==== 第337便d の塊(ここまで)====
  // ==== 第337便e の塊(ここから)====
  // ---- 第337便e(原仮定者の指示(2026-11-14 —— 第138報)「銀河を流体と見る」「『土星の環』と『太陽系の惑星』がヒント」・統括の検証項目 R341):
  //   **銀河を流体と見る探索の器**(段 fluid-337e —— 正本 tests/out/fluid-337e.json・lib tests/lib-w337e-fluid.mjs —— 第335便f の lib〔標本・力・測り・積分〕・第333便d の lib〔乱数〕・
  //   第333便b の lib〔統合した並進の場〕・第334便a の lib〔T1 の捩れ〕を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数
  //   tests/lib-w337e-fluid.mjs —— 第317便d の satan の型・領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第337便e の枝の実測 30 s
  //   (直接の和 —— 動的 36 本・環 26 本。重い列〔N 1024・2048・h/8・環 256 粒子 × 60 周〕は器の任意の旗 --heavy で正本の外へ)
  S('fluid-337e', 'node tests/exp-w337e-fluid.mjs', ['tests/out/fluid-337e.json'], 30, { secSource: 'w337e-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する第334便a の lib が呼ぶ第331便c の lib が記録の値の出典の正本の名を書くだけ —— 正本は読まない・段 heightlaw-334a と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 60 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/fluid-337e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec', '/runs/*/wallSec', '/rings/*/wallSec', '/cost/wallByPart/*/wallSec'] },   // 入力のファイルが無い器(meta.inputs が空)—— /meta/inputs/*/mtime は外す
    note: '第337便e: 流体の要素の自己の重み(B 体積の内の積分・A 軟化の半径・C 星 1 個の R_d)の解像度の試し(N 256・512 × 種 3 —— 自己の分け前・全体の重みと連続の場・引きずりの大きさ・線形の場の連続の引きずりとの差・N の依存の傾き・格子と乱数の並び)・'
      + '押しの列の構造の量への効きの N の依存・保存する引きずり(行ごと〔第335便f〕・共通の分母の全成分・中心方向・中心方向 + 要素の中の散らばり Π)の帳簿(運動量・角運動量・E・熱の口・内部のエネルギー)・'
      + '押しと速度の場(陽・陰の中点)の刻み h・h/2・h/4・場の読み(中心の点・内の和・局所)・環のヒント(並進・回転・環の要素どうしの引きずり × 単体と連星 —— e と傾きの散らばりの率)' }),
  // ==== 第337便e の塊(ここまで)====
  // ==== 第337便i の塊(ここから)====
  // ---- 第337便i(原仮定者の回答(2026-11-14 —— 第138報の回答)「回転引きずりは、源の引きずり半径が影響する。土星の環に影響する計算を求めてから、水星での影響を確認する」・
  //   統括の検証項目 R345): **回転引きずり(源の引きずり半径が効く型)の器 —— 型の棚卸し・高さの型 6 × 作用の型 5 × R_d の読み 4 × 速さ 2 の土星の環の粒子の一次の率と環の物差しによる絞り・
  //   同じ組の水星/金星/地球/火星・並進引きずりの分解と第337便b の赤道帯の候補との並べ・引きずり半径の効き・代表の時間積分**(段 rotring-337i —— 正本 tests/out/rotring-337i.json・
  //   lib tests/lib-w337i-rotring.mjs —— 第337便b・第333便a・第334便a・第332便a・第333便c の lib を import して呼ぶ〔code の依存 —— 他の正本は読まない。import する lib が呼ぶ
  //   第331便c の lib が記録の値の出典の正本の名を書くだけ —— 順序だけ after に段 accelloss-337d と同じ 10 段 + 第337便b の段〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数
  //   tests/lib-w337i-rotring.mjs —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第337便i の枝の実測 8 s(補足 4 の表を足した後)
  S('rotring-337i', 'node tests/exp-w337i-rotring.mjs', ['tests/out/rotring-337i.json'], 32, { secSource: 'w338c-branch',   // 第338便c: 正本へ書く形の尺度の走り直し 2 回を含む実測 31 s
  node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b'],   // 順序だけ(器が第337便b の正本の名を比べる行の出典として書く —— 正本は読まない)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 30 s の桁(第338便c の尺度の走り直し 2 回を含む)で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/rotring-337i.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第337便i: 回転引きずりの場の高さの型 6(切り口・帯 + 落ち方のべき 2・4・8・球の遠方・源のモーメント)× 作用の型 5(座標を運ぶ方位の場・方位の押し・鉛直へ寄せる場・相対の速度の全部・鉛直だけ)'
      + '× R_d の読み 4(Y_k m・軸比の R_eq・観測半径・R_src)× 速さ 2(s・s_d)の土星の環の粒子 15 点の一次の率と環の物差し・同じ組の水星/金星/地球/火星の一次の率と物差しの比・'
      + '並進引きずりの分解と第337便b の赤道帯の候補・引きずり半径 Y_k m × 10^k の効き・代表の時間積分(RK4 2000/4000 步)' }),
  // ==== 第337便i の塊(ここまで)====
  // ==== 第337便j の塊(ここから)====
  // ---- 第337便j(原仮定者の補足(2026-11-15 —— 第138報の補足 5)・統括の検証項目 R346): **軸引きずりの 2 つの読みを主星にロックしていない天体で比べる表・回転引きずりの方位の作用の型の
  //   公転の速さと半長軸の率(n/s の関数・剛体の場に対する相対の速度の型・強さ λ の 3 つの読み)・一様厚みの型の候補(帯の幅・源の取り分で重みを付けた T1・釣り合いの高さ)**
  //   (段 spinorbit-337j —— 正本 tests/out/spinorbit-337j.json・lib tests/lib-w337j-spinorbit.mjs —— 第337便a・第337便i・第334便a・第333便a・第333便c の lib を import して呼ぶ。
  //   入力の正本は第337便a の tests/out/supply-337a.json の 1 本 —— after に supply-337a。第337便i の lib が呼ぶ lib の出典の名と、器が第337便i の正本の値を写した名を書くので
  //   順序だけ after に段 rotring-337i と同じ 11 段 + rotring-337i)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w337j-spinorbit.mjs —— 領域の宣言なし)。
  //   1 プロセス。所要は第337便j の枝の実測 1 s
  S('spinorbit-337j', 'node tests/exp-w337j-spinorbit.mjs', ['tests/out/spinorbit-337j.json'], 3, { secSource: 'w338c-branch',   // 第338便c: 尺度の走り直し 2 回を含む実測 2.6 s
  node: true,
    after: ['supply-337a', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b', 'rotring-337i'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・正本 1 本を読む)—— 全部を走らせても 3 s の内(第338便c の尺度の走り直し 2 回を含む)で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spinorbit-337j.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第337便j: 軸引きずりの 2 つの読み(背景が静止・今の並進の式の形 —— W₀ は第337便a の金星で釣り合う解)を地球・火星・冥王星・コンパクト天体 4 行と比べる行で/'
      + '回転引きずりの方位の作用の型(座標を運ぶ・押し・相対の速度の全部・剛体の場に対する相対の速度 × χ × 落ち方 q × 受け手の大きさ p)の受け手 17 の半長軸の率と符号・強さ λ の 3 つの読み・時間積分/'
      + '一様厚みの型の候補(統括の参考の試作の表・帯の幅 2 R_d・源の取り分 β で重みを付けた T1・場と重力の鉛直の速さが等しい高さ)' }),
  // ==== 第337便j の塊(ここまで)====
  // ==== 第337便k の塊(ここから)====
  // ---- 第337便k(原仮定者の回答(2026-11-15 —— 第138報の回答 2)AN729・AN732・原仮定者の指示(2026-11-08 —— 第132報)・統括の検証項目 R347): **回転引きずり(剛体の場に対する相対の速度の型)の
  //   強さとノブを観測の公転の変化のある 4 天体で決める表・その組を土星の環へ持ち出した物差しの比と環の側の補正のノブ・ジャイロの直交の読み(交点の率を直交に回した傾きの率)・扁平率のべき**
  //   (段 gyrodrag-337k —— 正本 tests/out/gyrodrag-337k.json・lib tests/lib-w337k-gyrodrag.mjs —— 第337便j・第337便i・第337便b・第334便a・第333便a・第330便b の lib を import して呼ぶ。
  //   入力のファイルは無い〔第337便i の正本の値 2 つを lib の宣言に写した —— 出典の名を書くので順序だけ after に段 spinorbit-337j と同じ 13 段 + spinorbit-337j〕)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w337k-gyrodrag.mjs —— 領域の宣言なし)。1 プロセス。所要は第337便k の枝の実測 1 s
  S('gyrodrag-337k', 'node tests/exp-w337k-gyrodrag.mjs', ['tests/out/gyrodrag-337k.json'], 4, { secSource: 'w338c-branch',   // 第338便c: 尺度の走り直し 2 回を含む実測 3.1 s
  node: true,
    after: ['supply-337a', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b', 'rotring-337i', 'spinorbit-337j'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 4 s の内(第338便c の尺度の走り直し 2 回を含む)で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyrodrag-337k.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第337便k: 回転引きずり(剛体の場に対する相対の速度の型)の強さ λ・落ち方のべき q・受け手の大きさのべき p を 4 天体(フォボス・月・タイタン・トリトン)の対数の最小二乗で(χ 2 × 速さ 2 × 基準 2 × 大きさの読み 2)/'
      + 'その組の土星の D〜F 環の物差しの比と補正のノブ 4 つ(粒子の半径・集まりの係数・半長軸の率の打ち消し・帯の外の落ち方)/'
      + 'ジャイロの直交の読み(方位の作用の型 5 × 受け手 9 × 符号 2 × 列 2)/扁平率のべき k 0・1・2 の源 7 の表' }),
  // ==== 第337便k の塊(ここまで)====
  // ==== 第337便l の塊(ここから)====
  // ---- 第337便l(原仮定者の回答(2026-11-15 —— 第138報の回答 3)・原仮定者の指示(2026-10-18 —— 第101報・第103報)・統括の検証項目 R348): **軸引きずりの向き —— 2 倍角の則を並進引きずりに対する
  //   向きとして置く(回転の分と並進の分を並進引きずりが運ぶ速度 c の 1 つの式から)・強さの仰角の依存の候補・天体への当てはめの向きの表・金星の釣り合いの読み・合成の 60° の規則**
  //   (段 bevel-337l —— 正本 tests/out/bevel-337l.json・lib tests/lib-w337l-bevel.mjs —— 第337便a・第337便j・第333便b・第332便a・第335便b の lib を import して呼ぶ。
  //   入力のファイルは無い〔第337便a の正本の値 W₀・ω_bg・自転のベクトルを lib の宣言に写した —— 出どころを書くので順序だけ after に段 gyrodrag-337k と同じ一式 + gyrodrag-337k〕)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w337l-bevel.mjs —— 領域の宣言なし)。1 プロセス。所要は第337便l の枝の実測 0.1 s
  S('bevel-337l', 'node tests/exp-w337l-bevel.mjs', ['tests/out/bevel-337l.json'], 1, { secSource: 'w337l-branch', node: true,
    after: ['supply-337a', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b', 'rotring-337i', 'spinorbit-337j', 'gyrodrag-337k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bevel-337l.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第337便l: 2 倍角の則(半回転 2(s·r̂)r̂ − s)と差分の読みの閉じた形 f[(1 − α_e) s⊥ + α_e Ω_app] の向きと強さの候補(仰角 7 点 × 候補 7)/'
      + '並進の分(c の 1 つの式・第337便a の数値の差分との照合 6 配置・公転する受け手 n/s 7 点・ロックした連星・近づく/遠ざかる分・第333便b の通過)/'
      + '太陽 → 8 惑星・金星の釣り合い(向きの因子 4 × 振幅 2)・銀河 → 太陽系・衛星 7 と冥王星 – カロン・比べる天体 8/合成の 60° の規則' }),
  // ==== 第337便l の塊(ここまで)====
  // ==== 第338便b の塊(ここから)====
  // ---- 第338便b(原仮定者の回答(2026-11-15 —— 第138報の回答 5)・原仮定者の指示(2026-11-15 —— 第139報)・統括の検証項目 R350): **軸引きずりの向きの補正のノブ(捩れの型 ⑪ を
  //   2 倍角の則に対する補正として q で振る)・AN747 の 3 列・合成の規則の一般の比**(段 bevelknob-338b —— 正本 tests/out/bevelknob-338b.json・lib tests/lib-w338b-bevelknob.mjs ——
  //   第337便l〔版 2〕・第337便j・第337便i・第335便b の lib を import して呼ぶ。入力のファイルは無い —— 順序だけ after に段 bevel-337l)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w338b-bevelknob.mjs —— 領域の宣言なし)。1 プロセス。所要は第338便b の枝の実測 0.2 s
  S('bevelknob-338b', 'node tests/exp-w338b-bevelknob.mjs', ['tests/out/bevelknob-338b.json'], 1, { secSource: 'w338b-branch', node: true,
    after: ['bevel-337l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bevelknob-338b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第338便b: 補正のノブ q(0〜1・μ = 2^{q/2})と全体に掛ける型 p の向きと強さ(仰角 9 点)・2 つの置き方の比べ(差分の読みと回転引きずりの高さの型)・q を振ったときの天体の読み/'
      + 'AN747 の 3 列(列 A・列 B・列 B′)の天体の符号・金星の根と 3 成分の残り・赤道面の有限差分/合成の規則の一般の比の 3 列' }),
  // ==== 第338便b の塊(ここまで)====
  // ==== 第338便d の塊(ここから)====
  // ---- 第338便d(原仮定者の指示(2026-11-15 —— 第139報)・原仮定者の回答(2026-11-15 —— 第138報の回答 4)AN742・同 回答 3 AN736・AN737・統括の検証項目 R352): **回転引きずり: 土星の環を先に ——
  //   一様厚みの絶対値を同じ帳簿で・環の中のやり取りの収支(輪の列)・4 天体から潮汐の分を積んだ残り・5 つ目の天体・ジャイロの直交を高さ則 T1 に・扁平率のべき**
  //   (段 ringbook-338d —— 正本 tests/out/ringbook-338d.json・lib tests/lib-w338d-ringbook.mjs —— 第337便k・第337便j・第337便i・第292便d の lib を import して呼ぶ。
  //   入力のファイルは無い〔第337便k の 4 天体の強さの組は lib の t1Set を呼んで作り直す —— 順序だけ after に段 gyrodrag-337k と同じ一式 + gyrodrag-337k〕)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w338d-ringbook.mjs —— 領域の宣言なし)。1 プロセス。所要は第338便d の枝の実測 14 s(輪の列の時間の発展が大半)
  S('ringbook-338d', 'node tests/exp-w338d-ringbook.mjs', ['tests/out/ringbook-338d.json'], 14, { secSource: 'w338d-branch', node: true,
    after: ['supply-337a', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b', 'rotring-337i', 'spinorbit-337j', 'gyrodrag-337k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 15 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ringbook-338d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第338便d: 一様厚みの型 9 × D〜F 環の半径 74 点(帯の幅・等しい高さ・率だけ・鉛直の減衰と乱しの釣り合い 3・粒子の大きさの床 2・自己重力の床)/'
      + '輪の列 98 本 × 例 14 × 1e7 年の角運動量とエネルギーの帳簿(土星へ返る分・外へ出る分・熱)/4 天体の潮汐の分を積んだ残り/5 つ目の候補 13 の χ ½・1 の予測/'
      + 'ジャイロの直交を高さ則 T1 の捩れの率と第337便i の鉛直の場に・扁平率のべき k 0・1・2' }),
  // ==== 第338便d の塊(ここまで)====
  // ==== 第338便e の塊(ここから)====
  // ---- 第338便e(原仮定者の回答(2026-11-15 —— 第138報の回答 4)「⑩は、パルサー以外でどうなるか、パルサーは軸を傾けたらどうなるか、を検証してから判断」・原仮定者の回答(AN723 = A)・
  //   統括の検証項目 R353): **慣性移動の加減速の差 —— 源の自転を場の速度に入れる読み(⑩)の検証 2 つ(連星パルサー以外の系 25・パルサーの軸の角 0°〜180° と R_d の外で剛体でない場の型)と
  //   源の詰まり具合のべきのノブ(単独・⑩ と同時)**(段 spinfield-338e —— 正本 tests/out/spinfield-338e.json・lib tests/lib-w338e-spinfield.mjs —— 第337便d の lib と器
  //   〔器の t3Rows・jointOf を呼んで k = 0 を照らす —— 第337便d の正本は読まない〕・第330便b・第331便c・第332便a の lib を import して呼ぶ。順序だけ after に段 accelloss-337d と同じ 10 段)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w338e-spinfield.mjs —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第338便e の枝の実測 11 s
  S('spinfield-338e', 'node tests/exp-w338e-spinfield.mjs', ['tests/out/spinfield-338e.json'], 11, { secSource: 'w338e-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 11 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spinfield-338e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第338便e: ⑩ の場の型 5(なし・剛体・(R_d/r)¹・(R_d/r)²・K1 の球の核の回転の項)× 系 25(惑星 8・衛星 7・恒星の連星・白色矮星を含む連星 2・中性子星と白色矮星 2・二重中性子星 5)× 列 3 の求積/'
      + '二重中性子星 5 の軸の角 13 × 射影の向き 2/詰まり具合 (Ξ/Ξ_ref)^k の 9 点 × 列 3 の 5 系の上限・k* と帯/⑩ と k を同時に(場の型 4 × 列 2)' }),
  // ==== 第338便e の塊(ここまで)====
  // ==== 第338便f の塊(ここから)====
  // ---- 第338便f(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・原仮定者の指示(2026-11-15 —— 第139報)・統括の検証項目 R354): **熱と共鳴 —— イオの内部熱を熱の帳簿で読む・
  //   金星と地球の共鳴を潮汐力で読む(次点は地球磁場)**(段 heatlock-338f —— 正本 tests/out/heatlock-338f.json・lib tests/lib-w338f-heatlock.mjs —— 第337便c・第326便d・第337便d・第337便a・
  //   第335便b の lib と第337便d の器の t3Rows・jointOf を import して呼ぶ。入力のファイルは無い〔第337便d の合わせた上限と第337便c の比のしきいの帯は呼んで作り直す —— 順序だけ after に
  //   accelloss-337d・tidelock-337c・supply-337a・axialheat-326d〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w338f-heatlock.mjs —— 領域の宣言なし)。1 プロセス。所要は第338便f の枝の実測 1.4 s
  S('heatlock-338f', 'node tests/exp-w338f-heatlock.mjs', ['tests/out/heatlock-338f.json'], 2, { secSource: 'w338f-branch', node: true,
    after: ['accelloss-337d', 'tidelock-337c', 'supply-337a', 'axialheat-326d', 'bevel-337l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 2 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/heatlock-338f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第338便f: イオと 4 天体の熱の帳簿(離心軌道の潮汐・第337便c の秤動の分・軸引きずりの源ごとの熱と第337便a の熱の上限・第337便d の加減速の差)/'
      + '金星と地球の共鳴(共鳴の調和の成分・永久の変形の復元・正味の外部のトルクの残り ε・定常の解と捕まる範囲の 2 段・月の対照)/地球磁場(尾の届き方・誘導のトルクの上限の桁)/3 つの 1 表' }),
  // ==== 第338便f の塊(ここまで)====
  // ==== 第339便a の塊(ここから)====
  // ---- 第339便a(原仮定者の回答(2026-11-14 —— AN712)「2 つ以上の量を同じノブで満たした候補だけを、既定 OFF の設定と『探索用・未較正』の本として入れる」・統括の検証項目 R355):
  //   **回転引きずりの鉛直の型 physics.rotDragVert(既定 OFF・探索用・未較正)と本 🛟 saturnRotVertExplore3d の器**(段 rotvert-339a —— 正本 tests/out/rotvert-w339a.json・
  //   lib tests/lib-w339a-rotvert.mjs —— 第337便i の lib を import して呼ぶ)。html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま)・既定 OFF の照合で全本の physics の鍵を読む(presets "all")。
  //   他の正本は読まない(候補の要る λ は lib で測り直す —— 出典の名に第337便i の正本を書くので順序だけ after に rotring-337i)。1 プロセス。所要は第339便a の枝の実測 15 s
  S('rotvert-339a', 'node tests/exp-w339a-rotvert.mjs', ['tests/out/rotvert-w339a.json'], 15, { secSource: 'w339a-branch', node: true,
    after: ['rotring-337i'],   // 順序だけ(器が候補の出典として第337便i の正本の名を書く —— 正本は読まない)
    quickVerify: false, quickVerifyWhy: '鍵の受理・点の照合・1 步・3000 步の走行を全部走らせても 15 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/rotvert-w339a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第339便a: 候補 slice|focus|Req|obs の測り直し(要る λ・環の判定・4 惑星の尺度の内 —— 第337便i の lib)/鍵の既定 OFF と受理の表/'
      + 'html の点の場と lib の effectOfSpec の点ごとの照合(倍 2 × λ 2 × 軸 2)/1 步の照合/🛟 の ON と鍵 OFF の写しの 600・3000 步の傾きの比' }),
  // ==== 第339便a の塊(ここまで)====
  // ==== 第340便b の塊(ここから)====
  // ---- 第340便b(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R357): **軸引きずりの回転成分の二重計上の切り分け(軸方向で 0 になる候補の列)・赤道面の見え方(並進は順・軸は逆)・
  //   合成の規則の主の列・金星の 3 成分**(段 axialsplit-340b —— 正本 tests/out/axialsplit-340b.json・lib tests/lib-w340b-axialsplit.mjs —— 第338便b・第337便l・第330便a・第335便b の lib を
  //   import して呼ぶ。入力のファイルは無い —— 順序だけ after に段 bevelknob-338b)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w340b-axialsplit.mjs —— 領域の宣言なし)。
  //   正本へ書く形は第338便c の settleRun(3 回走らせる)。1 プロセス。所要は第340便b の枝の実測 0.3 s
  S('axialsplit-340b', 'node tests/exp-w340b-axialsplit.mjs', ['tests/out/axialsplit-340b.json'], 1, { secSource: 'w340b-branch', node: true,
    after: ['bevelknob-338b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axialsplit-340b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第340便b: 軸方向で 0 になる候補の列 4 本(q 0・q 1・場の勾配の第 2 項・有限の受け手)と比べる列・有限の受け手の寄り方・天体が 1 つの零試験/'
      + '赤道面の見え方(順の分・逆の分 2 つ・和 —— 距離の走査と天体 15)/合成の規則の主の列と 120° の列の差/金星の 3 成分(q 0・q 1 × 4 列)・歳差の読み・3 成分の定常の有無' }),
  // ==== 第340便b の塊(ここまで)====
  // ==== 第340便d の塊(ここから)====
  // ---- 第340便d(原仮定者の指示(2026-11-17 —— 第140報)の回転引きずり・ジャイロトルク・軸引きずりの文・統括の検証項目 R359): **回転引きずりの経路「軸引きずり + 公転 + ジャイロ」を
  //   受け手の部位ごとの力で数える・土星の環の帳簿に環の外の受け取り手(主の列)と方向別の係数(比べる列)**(段 gyropath-340d —— 正本 tests/out/gyropath-340d.json・
  //   lib tests/lib-w340d-gyropath.mjs —— 第338便b・第338便d・第339便a・第337便l・第337便i・第337便a の lib を import して呼ぶ。入力のファイルは無い〔4 天体の強さの組は第338便d の lib の
  //   k4Sets を呼んで作り直す —— 順序だけ after に段 ringbook-338d と同じ一式 + ringbook-338d・bevelknob-338b・rotvert-339a〕)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w340d-gyropath.mjs —— 領域の宣言なし)。1 プロセス。所要は第340便d の枝の実測 35〜39 s(第338便c の settleRun の 3 回の走行を含む —— 大半は T4 の扁平の源の部位の和 960 点)
  //   第342便d(統括の検証項目 R375): lib を lib-2 に(扁平の経路の比の分母を同じ物理の位置の球で作る —— 分母の部位の和が 300 個ふえる)。所要は第342便d の枝の実測 57.7〜58.3 s(60 s の内)
  S('gyropath-340d', 'node tests/exp-w340d-gyropath.mjs', ['tests/out/gyropath-340d.json'], 58, { secSource: 'w342d-branch', node: true,
    after: ['supply-337a', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b', 'rotring-337i', 'spinorbit-337j', 'gyrodrag-337k',
      'ringbook-338d', 'bevel-337l', 'bevelknob-338b', 'rotvert-339a'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 40 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyropath-340d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第340便d: 部位の和の作用の型 4(drag・corV・corS・drag90)× q 2 × p 5 × 体 2 × 仰角 9・対照 8・赤道面の上の軸の傾き 4・部位の大きさ 4・アプリの型(第339便a)との比べ/'
      + '土星の環: 4 天体の強さの組 2 × 中心 5 の要る口の幅・口(土星の自転・ミマス)の帳簿 12(第338便d の輪の列)・口の熱の符号・方向別の係数 16 組・第140報の赤道面の列 3/T4 扁平の源の部位の和(扁平率 6 × 距離 5 × 高さ 4 × 向きの型 3・経路の型 3)' }),
  // ==== 第340便d の塊(ここまで)====
  // ==== 第340便e の塊(ここから)====
  // ---- 第340便e(原仮定者の指示(2026-11-17 —— 第140報)「引きずりでの光速」・原仮定者の回答 AN756 = A・AN765・統括の検証項目 R360): **引きずりでの光速と受け手の重み —— 受け手の自己の重みを
  //   分母に入れた型の速さの表(25 系 × 速さの型 7)・⑩ の効き(5 系)・詰まり具合のべきと離心率の依存のノブ・共通の零試験(天体が 1 つ・離して静止させた 2 体・二重に足さない・次元)**
  //   (段 lightweight-340e —— 正本 tests/out/lightweight-340e.json・lib tests/lib-w340e-lightweight.mjs —— 第338便e・第337便d・第335便b・第326便d・第333便c・第335便e の lib を import して呼ぶ。
  //   他の正本は読まない —— 順序だけ after に段 spinfield-338e と同じ 10 段と spinfield-338e)。**診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第340便e の枝の実測 7 s
  S('lightweight-340e', 'node tests/exp-w340e-lightweight.mjs', ['tests/out/lightweight-340e.json'], 7, { secSource: 'w340e-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'spinfield-338e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 7 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/lightweight-340e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第340便e: 速さの型 7(剛体・(R_d/r)¹・(R_d/r)²・自己の重み R_d と R_obs・その両方 2)× 系 25 の速さの最大と取り分の平面/⑩ の効き(5 系 × 列 2 × 場の型 7)/'
      + '詰まり具合のべき × 離心率の依存の走査(列 2 × 場の型 2)/零試験(天体が 1 つ・静止と等速と円と離心の 2 体・二重に足さない・次元)' }),
  // ==== 第340便e の塊(ここまで)====
  // ==== 第340便f の塊(ここから)====
  // ---- 第340便f(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R361): **熱と共鳴(第2段)—— 源ごとの応答の係数(銀河の項と主星の項を分ける)で
  //   ロックの有無の分類とイオの熱を同じ平面で読む・金星と地球の共鳴の 2 つの読みを 1 つの表に**(段 heatsource-340f —— 正本 tests/out/heatsource-340f.json・lib tests/lib-w340f-heatsource.mjs ——
  //   第338便f・第337便c・第326便d・第338便b の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に heatlock-338f・tidelock-337c・bevelknob-338b〕)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 tests/lib-w340f-heatsource.mjs —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第340便f の枝の実測 0.2 s
  S('heatsource-340f', 'node tests/exp-w340f-heatsource.mjs', ['tests/out/heatsource-340f.json'], 1, { secSource: 'w340f-branch', node: true,
    after: ['heatlock-338f', 'tidelock-337c', 'bevelknob-338b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/heatsource-340f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第340便f: ρ = Γ_bg/Γ_host の平面で第337便c の分類・イオの熱・金星で釣り合う比の窓/遮りの係数 σ の試し/物差しの領域(全球・領域・総量)/'
      + '金星と地球の共鳴の読み B(先に)と読み A・保つ力と入る減衰・第338便b の 3 成分の残りと定常の解の表' }),
  // ==== 第340便f の塊(ここまで)====
  // ==== 第340便g の塊(ここから)====
  // ---- 第340便g(原仮定者の指示(2026-11-17 —— 第140報)・原仮定者の回答(2026-11-14 —— AN725 = A)・統括の検証項目 R362):
  //   **銀河を流体と見る探索の続きの器 —— 標本の並び(乱数・準一様・ガラス)と刻みの収束**(段 fluidconv-340g —— 正本 tests/out/fluidconv-340g.json・lib tests/lib-w340g-fluidconv.mjs ——
  //   第337便e の lib〔自己の重み・引きずり・積分〕・第335便f の lib〔標本・力〕・第333便d の lib〔乱数〕・第338便c の lib〔量ごとの尺度〕を import して呼ぶ〔code の依存 —— 他の正本は読まない〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w340g-fluidconv.mjs —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第340便g の枝の実測 24 s(尺度の走り直し 2 回を含む)
  S('fluidconv-340g', 'node tests/exp-w340g-fluidconv.mjs', ['tests/out/fluidconv-340g.json'], 24, { secSource: 'w340g-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する第337便e の lib が呼ぶ第334便a の lib が呼ぶ第331便c の lib が記録の値の出典の正本の名を書くだけ —— 正本は読まない・段 fluid-337e と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 24 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/fluidconv-340g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第340便g: 並び 3(乱数・準一様・ガラス)× N 64・128・256・512 × 種 3 × 速度の場 2 × 自己の重み none・B の静的な引きずり(大きさ・全体の重み・外縁の速さの比・角運動量の率)と補正の向きの揃いの割合/'
      + '並び 3 × N 256 の刻み h・h/2・h/4 × 作用 4(重力だけ・速度の場・慣性の項 τ 0.1・0.03 t_cr)の見かけの次数と外挿' }),
  // ==== 第340便g の塊(ここまで)====
  // ==== 第341便b の塊(ここから)====
  // ---- 第341便b(原仮定者の回答(2026-11-18 —— 第141報)AN790・統括の検証項目 R365): **軸引きずりの天体の特性の係数のノブ C_b・和の型を金星の釣り合い・8 惑星と主な衛星・冥王星とカロンへ・
  //   赤道面以外の仰角のずれの率**(段 bodycoef-341b —— 正本 tests/out/bodycoef-341b.json・lib tests/lib-w341b-bodycoef.mjs —— 第340便b・第338便b・第337便l・第337便c・第335便b・第330便a の lib を
  //   import して呼ぶ。入力のファイルは無い —— 順序だけ after に段 axialsplit-340b)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w341b-bodycoef.mjs —— 領域の宣言なし)。
  //   正本へ書く形は第338便c の settleRun(3 回走らせる)。1 プロセス。所要は第341便b の枝の実測 0.7 s
  S('bodycoef-341b', 'node tests/exp-w341b-bodycoef.mjs', ['tests/out/bodycoef-341b.json'], 1, { secSource: 'w341b-branch', node: true,
    after: ['axialsplit-340b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bodycoef-341b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第341便b: 係数 C_b × 仰角 × 取り分の和の向きと強さ・境目の閉じた形・零試験/金星の釣り合いの根と 3 成分(C_b 0〜2 × 和の型と差分だけ)/'
      + '天体 17 の要る C_b(釣り合い・速さの一致)と順位相関・候補の関数の形・相互ロックの部位差分/赤道面以外の仰角のずれの率と最小二乗の回転(R/r 0.01〜0.5・2 層の球)/赤道面の境' }),
  // ==== 第341便b の塊(ここまで)====
  // ==== 第341便d の塊(ここから)====
  // ---- 第341便d(原仮定者の回答(2026-11-17 —— 第140報の回答)の扁平の則の予想・原仮定者の指示(2026-11-12 —— 第135報)の回転引きずりの条件・原仮定者の補足(2026-11-18 —— 第141報)の熱の文・
  //   統括の検証項目 R367): **扁平の源の区切りを細かく・R_eq の内と外で落ち方を変える型・環の口の熱を補足 1 で読み直す**(段 oblatering-341d —— 正本 tests/out/oblatering-341d.json・
  //   lib tests/lib-w341d-oblatering.mjs —— 第340便d・第338便d・第338便b・第337便i の lib を import して呼ぶ。入力のファイルは無い〔4 天体の強さの組は第338便d の lib の k4Sets を呼んで作り直す ——
  //   順序だけ after に段 gyropath-340d と同じ一式 + gyropath-340d〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w341d-oblatering.mjs —— 領域の宣言なし)。1 プロセス。
  //   所要は第341便d の枝の実測 37〜38 s(第338便c の settleRun の 3 回の走行を含む —— 大半は T1 の源の求積 960〜61440 点)
  S('oblatering-341d', 'node tests/exp-w341d-oblatering.mjs', ['tests/out/oblatering-341d.json'], 40, { secSource: 'w341d-branch', node: true,
    after: ['supply-337a', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'obscompare', 'samplestatus', 'mercuryband-337b', 'rotring-337i', 'spinorbit-337j', 'gyrodrag-337k',
      'ringbook-338d', 'bevel-337l', 'bevelknob-338b', 'rotvert-339a', 'gyropath-340d'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 40 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/oblatering-341d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第341便d: 扁平の源の求積(並び 5 × 区切り 960・3840・15360・61440 × 扁平率 6 × 距離 ÷ 赤道半径 7 × 高さ 2)と第340便d の 960 点の起点・球の源 ÷ 点の源・扁平 ÷ 球の収束の表/'
      + 'R_eq の内と外で落ち方を変える型(slice・fall p 3 × m 3 × 経路の距離のべき 3)の一様厚み・帯・環の物差しと 4 惑星/環の口の熱の 20 行を座標変換・動いた分・動かなかった分に分ける' }),
  // ==== 第341便d の塊(ここまで)====
  // ==== 第341便e の塊(ここから)====
  // ---- 第341便e(原仮定者の補足(2026-11-18 —— 第141報)「質量ゼロの慣性移動が光の経路で有り … 質量の有る物体は、局所光速に近付くにつれて加速しにくくなる」・決断事項 AN806・統括の検証項目 R368):
  //   **局所光速に近付くと加速しにくくなる候補の型(型 4)—— 一様な場の一定の力・点の源の場の曲がり(質量 0 の極限と光の経路)・光の物差し・水星の近点(置き換えの型と足す型)・零試験**
  //   (段 lightmass-341e —— 正本 tests/out/lightmass-341e.json・lib tests/lib-w341e-lightmass.mjs —— 第333便c・第340便h の lib を import して呼ぶ。他の正本は読まない —— 順序だけ after に第333便c の lib の import の先が読む正本の書き手 8 段)。**診断だけ**。
  //   **html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第341便e の枝の実測 5 s
  S('lightmass-341e', 'node tests/exp-w341e-lightmass.mjs', ['tests/out/lightmass-341e.json'], 5, { secSource: 'w341e-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第333便c の lib が第331便c の lib を import —— その lib が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 5 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/lightmass-341e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第341便e: 型 4(今のアプリ・場の係数を共有する型・加速の効きが落ちる型 p 3・放射の抵抗の型 g 2 × ε 2 × 減速の列 2)× 一様な場の一定の力/衝突径数 3 × 粒子 19 の曲がり/'
      + '光の物差し(場の強さ 3)/水星の近点(型 8 行・誇張した場の比)/零試験(天体が 1 つ・静止の 2 体・低速の極限)' }),
  // ==== 第341便e の塊(ここまで)====
  // ==== 第341便f の塊(ここから)====
  // ---- 第341便f(原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R369): **熱の帳簿 —— 座標変換の分は熱 0・軸を傾ける力 → ジャイロ → 動かなかった分が熱**
  //   (段 gyroheat-341f —— 正本 tests/out/gyroheat-341f.json・lib tests/lib-w341f-gyroheat.mjs —— 第337便c・第338便f・第330便a・第335便b の lib を import して呼ぶ。入力のファイルは無い
  //   〔順序だけ after に tidelock-337c・heatlock-338f・heatsource-340f〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w341f-gyroheat.mjs —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第341便f の枝の実測 2.7 s(尺度の走り直し 2 回を含む)
  S('gyroheat-341f', 'node tests/exp-w341f-gyroheat.mjs', ['tests/out/gyroheat-341f.json'], 3, { secSource: 'w341f-branch', node: true,
    after: ['tidelock-337c', 'heatlock-338f', 'heatsource-340f'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 3 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyroheat-341f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第341便f: 零試験 5(駆動 0・ジャイロだけ・座標変換・一定のトルク・周期の駆動 + 散逸)/T2 自転 7 × 緩和の時間 3 × ジャイロの係数 2 + 一緒に回る行 6 の続く熱と止まる熱/'
      + 'T3 天体 10 の帳簿(潮汐・傾ける力・保つ仕事率・従来の型)と列 A・列 B × 型 α・β・γ の窓・傾ける力の結びつきの係数の試し/T4 源ごとと正味/T5 帯の入口' }),
  // ==== 第341便f の塊(ここまで)====
  // ==== 第341便g の塊(ここから)====
  // ---- 第341便g(原仮定者の補足(2026-11-18 —— 第141報)「冥王星とカロンは、引きずりの影響が少ない、理想的な連星」・統括の検証項目 R370): **冥王星とカロンを候補の型の対照の表に ——
  //   項ごとの大きさ(7 系)・斜め軌道で赤道面から離れる時間(9 天体)・対照の段 (1)〜(4)・天体の特性の係数の入口**(段 plutocontrol-341g —— 正本 tests/out/plutocontrol-341g.json・
  //   lib tests/lib-w341g-plutocontrol.mjs —— 第340便b・第334便d・第331便c・第340便e・第340便h・第337便l・第337便j・第337便c・第337便i の lib を import して呼ぶ。他の正本は読まない)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第341便g の枝の実測 1 s
  S('plutocontrol-341g', 'node tests/exp-w341g-plutocontrol.mjs', ['tests/out/plutocontrol-341g.json'], 1, { secSource: 'w341g-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'charonInput', 'supply-337a'],   // 順序だけ(lib が値の出典の正本の名を書く —— charoninput-w280d・supply-337a は読まない)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/plutocontrol-341g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第341便g: 7 系 × 項 6 の指数と順位(外の取り分・外の 2 体の間の差・相互の部位差分〔円・同期/系の離心率〕・外の源の部位差分・G_loc の型の残差)/'
      + '9 天体 × 帯の半幅 3 の赤道面から離れる時間と 🛟 の型の掛かる時間/冥王星–カロンの対照の段 (1)〜(4)・二体の RK4 の刻み 4/係数 1・0.5 の 4 点 × 系 2' }),
  // ==== 第341便g の塊(ここまで)====
  // ==== 第342便b の塊(ここから)====
  // ---- 第342便b(原仮定者の回答(2026-11-18 —— 第142報)AN806「…速度が局所光速に達した時に時間が止まる場合と、速度が無限になった時に時間が止まる場合を、比較する」・統括の検証項目 R373):
  //   **時計の止まり方の 2 つの場合(F・U1・U2・U3)と絶対時間から見た加速(駆動のべき 2)—— 到達の時間・同じ絶対時間の速さと粒子の時計・取り違えの零試験・第341便e の曲線との重なり・
  //   曲がり ÷ 光・水星の近点を動かす量**(段 clockstop-342b —— 正本 tests/out/clockstop-342b.json・lib tests/lib-w342b-clockstop.mjs —— 第341便e・第340便h の lib を import して呼ぶ。他の正本は読まない
  //   —— 順序だけ after に第341便e の段と同じ 8 段〔第333便c の lib の import の先が読む正本の書き手〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。
  //   1 プロセス。所要は第342便b の枝の実測 10 s
  S('clockstop-342b', 'node tests/exp-w342b-clockstop.mjs', ['tests/out/clockstop-342b.json'], 10, { secSource: 'w342b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第341便e の lib が import する第333便c の lib が第331便c の lib を import —— その lib が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 10 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/clockstop-342b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第342便b: 時計の型 4(F・U1・U2・U3)× x 8 の表と低速の展開/型 × 駆動のべき 2 の到達の時間(x 6)と同じ絶対時間の速さと粒子の時計(T 6)/取り違えの恒等式(x 6)/'
      + '第341便e の曲線 10 本との重なり/衝突径数 2 × 列 34 の曲がり ÷ 光/水星の近点(型 8 行・型の間の差 6 行 × 誇張した μ 3)' }),
  // ==== 第342便b の塊(ここまで)====
  // ==== 第342便c の塊(ここから)====
  // ---- 第342便c(原仮定者の回答(2026-11-18 —— 第142報)AN800「扁平率は、源の区切りを細かくしないで計算する近似を検証する。一番近い源の表面の接線方向から求められるのではないか」・
  //   統括の検証項目 R374): **扁平の源を区切らない近似の候補 —— 一番近い表面の接線・弦の向きの積分を、第341便d の 61440 点の表と並べる**(段 oblateapprox-342c —— 正本 tests/out/oblateapprox-342c.json・
  //   lib tests/lib-w342c-oblateapprox.mjs —— 第338便b・第340便h の lib を import して呼ぶ。入力のファイルは第341便d の正本 tests/out/oblatering-341d.json〔参照の 42 点 —— 読むだけ〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)。1 プロセス。所要は第342便c の枝の実測 0.3 s
  S('oblateapprox-342c', 'node tests/exp-w342c-oblateapprox.mjs', ['tests/out/oblateapprox-342c.json'], 1, { secSource: 'w342c-branch', node: true,
    after: ['oblatering-341d'],   // 入力の書き手(第341便d の正本を読む —— after の閉包に第341便d の after の一式が入る)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/oblateapprox-342c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第342便c: 一番近い表面の接線の列(K_t・1 + k (K_t − 1)・1 + k f (a/r)^n g〔g 4 × n 4 × 係数 2〕・参考の試作の実効の傾きの比)× 参照 42 点/'
      + '弦の向きの積分(向き 32・128・512)× 参照 42 点の軸の傾きの比と場の強さの比/1 点あたりの核の評価の回数' }),
  // ==== 第342便c の塊(ここまで)====
  // ==== 第342便e の塊(ここから)====
  // ---- 第342便e(原仮定者の回答(2026-11-18 —— 第141報の回答)AN803「…熱になるか、自転速度を増す。自転速度を増す経路が「パワーボール効果」」・統括の検証項目 R376):
  //   **動かなかった分の出口を 2 つ(熱・自転の速さの増加)に分ける帳簿と、向ける先の軸が複数(太陽・銀河)の場合**(段 powerball-342e —— 正本 tests/out/powerball-342e.json・
  //   lib tests/lib-w342e-powerball.mjs —— 第341便f・第341便b・第337便c・第330便a の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に gyroheat-341f・bodycoef-341b〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w342e-powerball.mjs —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第342便e の枝の実測 1 s
  S('powerball-342e', 'node tests/exp-w342e-powerball.mjs', ['tests/out/powerball-342e.json'], 1, { secSource: 'w342e-branch', node: true,
    after: ['gyroheat-341f', 'bodycoef-341b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/powerball-342e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第342便e: 零試験 7(駆動 0・理想のジャイロ・η = 0 で第341便f と同じ・帳簿の恒等式・sin の型の 2 つの軸の合成・入力の拒否・分け方の端)/T1 天体 7 × 分け方 13/'
      + 'T2 則 3 × C_b の読み 3 × 結びつきの係数 3/T3 天体 7 のエネルギーと角運動量の帳簿/窓 117 行/T4 木星・金星 × 符号 2 × 則 3 × 向ける先 3' }),
  // ==== 第342便e の塊(ここまで)====
  // ==== 第343便b の塊(ここから)====
  // ---- 第343便b(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN839「…加減速は、当事者時間で決まる。加減速のステップで進む時間を、当事者時間に合わせる。局所重力加速度との関係を確認する」・統括の検証項目 R379):
  //   **重力の加速の時間の 3 つの宣言 —— 近点の一次の項・2 度数えの組と釣り合い・多体の保存(対の力積と仕事)・局所重力加速度**(段 partytime-343b —— 正本 tests/out/partytime-343b.json・
  //   lib tests/lib-w343b-partytime.mjs —— 第342便b・第341便e の lib を import して呼ぶ。他の正本は読まない —— 順序だけ after に第342便b の段と同じ 8 段〔第333便c の lib の import の先が読む正本の書き手〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。正本は第338便c の settleRun で書く。所要は第343便b の枝の実測 23〜24 s
  S('partytime-343b', 'node tests/exp-w343b-partytime.mjs', ['tests/out/partytime-343b.json'], 24, { secSource: 'w343b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第341便e の lib が import する第333便c の lib が第331便c の lib を import —— その lib が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 24 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/partytime-343b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第343便b: 宣言 4(3 つ + 対照)× n_G 3 × 時計の型 4 × 刻み 2 の近点・対称の型 8・書き換えの零試験 4/n_G = ½ の恒等式・釣り合いの n_G 4・足した列 3/'
      + '2 体・3 体 × 対称と受け手 × n_G 2 × 宣言と型 5 の保存 40 行・零試験 4/局所重力加速度 18 行' }),
  // ==== 第343便b の塊(ここまで)====
  // ==== 第343便c の塊(ここから)====
  // ---- 第343便c(原仮定者の回答(2026-11-19 —— 第143報)AN853「Bに変更する」・原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN840・統括の検証項目 R380):
  //   **時計の因子の引数の 2 つの読み(B = 当事者時間で測った速さ・A = 絶対時間で見た速さ)× 形の族・シュバルツシルト半径の重力の時計との並び・光の経路 = 質量 0 で無限速度の場合・ミューオンの寿命・
  //   〔第342便b〕の連鎖律の項を入れた読み**(段 clockread-343c —— 正本 tests/out/clockread-343c.json・lib tests/lib-w343c-clockread.mjs —— 第342便b・第341便e の lib を import して呼ぶ。他の正本は読まない
  //   —— 順序だけ after に第342便b の段と同じ 8 段)。**診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第343便c の枝の実測 1 s
  S('clockread-343c', 'node tests/exp-w343c-clockread.mjs', ['tests/out/clockread-343c.json'], 1, { secSource: 'w343c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第342便b の段と同じ —— 第341便e の lib の import の先が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/clockread-343c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第343便c: 形の族 k 5 × B の読みの x(y)(y 6)と書き直した時計(x 3 × 2 枝)/r_s の静止の時計(ε 3 × ψ₀ 2)と形ごとの y = 1・x → 1 の値/'
      + '2 つの読み × k 5 × 駆動のべき 3 の極限と有限の列 4・数値の走り 16 本/ミューオンの見込み 10 行/連鎖律の項を入れた読み(型 4)' }),
  // ==== 第343便c の塊(ここまで)====
  // ==== 第343便d の塊(ここから)====
  // ---- 第343便d(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN841・AN842・原仮定者の回答(2026-11-18 —— 第142報)AN800・統括の検証項目 R381):
  //   **扁平の源の h1 の場を物理の表面にだけ点を置く求積(発散定理)で数え、弦の向きの積分と 61440 点の表と並べる・極の例外の直しの試験・適用の境目**(段 surfquad-343d —— 正本 tests/out/surfquad-343d.json・
  //   lib tests/lib-w343d-surfquad.mjs —— 第342便c・第341便d・第340便h の lib を import して呼ぶ。入力のファイルは第341便d の正本 tests/out/oblatering-341d.json と第342便c の正本 tests/out/oblateapprox-342c.json〔読むだけ〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)。1 プロセス。所要は第343便d の枝の実測 約 5 s
  S('surfquad-343d', 'node tests/exp-w343d-surfquad.mjs', ['tests/out/surfquad-343d.json'], 5, { secSource: 'w343d-branch', node: true,
    after: ['oblatering-341d', 'oblateapprox-342c'],   // 入力の書き手(第341便d の正本と第342便c の正本を読む)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 全部を走らせても 10 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/surfquad-343d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第343便d: 表面の求積(64 × 128・96 × 192)× 42 条件の軸の傾きの比(弦 128・512 と第341便d の表の best・区切りの最後の段との差)/'
      + '極の試験(扁平率 3 × 極の真上・真下・すぐ横 —— 弦と表面の場と体積)/42 条件の弦の列の不変/適用の境目(扁平率 3 × 距離 2 × 高さ 6)/外の試算の 2 つの数の表' }),
  // ==== 第343便d の塊(ここまで)====
  // ==== 第343便e の塊(ここから)====
  // ---- 第343便e(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN843「パワーボール効果は、軸引きずりで回転が伝わる経路として見る…」・AN844「…釣り合いが、太陽系の軸の120°」・統括の検証項目 R382):
  //   **目標と経路を分けた帳簿と保存の零試験・第342便e の残りの読み直し・釣り合いが 120° になる重みの比・宣言の極の三次元の角**(段 spintransfer-343e —— 正本 tests/out/spintransfer-343e.json・
  //   lib tests/lib-w343e-spintransfer.mjs —— 第342便e・第340便f・第341便g・第337便j・第337便c・第341便f の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に powerball-342e〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w343e-spintransfer.mjs —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第343便e の枝の実測 1 s
  S('spintransfer-343e', 'node tests/exp-w343e-spintransfer.mjs', ['tests/out/spintransfer-343e.json'], 1, { secSource: 'w343e-branch', node: true,
    after: ['powerball-342e', 'heatsource-340f', 'plutocontrol-341g'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spintransfer-343e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第343便e: 零試験 7(例・内部の軸の保存・h が自転の軸・向ける力の仕事率 0・散逸の熱・駆動 0・入力の拒否)/T1 目標と今の自転の差 68 行/経路の型 30 行/'
      + 'T2 第342便e の残りの読み直し 14 行/窓 4 行/T3 則 3 × 置き方 2 × 角 9/T4 極 2 × 置き方 2 × 則 3/T5 第342便e の角の入れ替え 5 行' }),
  // ==== 第343便e の塊(ここまで)====
  // ==== 第343便g の塊(ここから)====
  // ---- 第343便g(原仮定者の補足(2026-11-18 —— 第141報)「冥王星とカロンは、引きずりの影響が少ない、理想的な連星」・決断事項 AN807・AN822・統括の検証項目 R384):
  //   **冥王星–カロンを同じ解・同じ元期の状態へ繋ぐ —— csv の一覧・接触の要素(元期 2 × GM の出どころ 2)・自転の軸の入力の有無・第341便g の関数へ同じ解の入力・2 体のケプラーの差**
  //   (段 plutostate-343g —— 正本 tests/out/plutostate-343g.json・lib tests/lib-w343g-plutostate.mjs —— 第277便a・第341便g・第340便h・第337便j の lib を import して呼ぶ。他の正本は読まない)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは paper/data/pluto-system-states.csv。1 プロセス。所要は第343便g の枝の実測 1 s
  S('plutostate-343g', 'node tests/exp-w343g-plutostate.mjs', ['tests/out/plutostate-343g.json'], 1, { secSource: 'w343g-branch', node: true,
    after: ['plutostates', 'plutocontrol-341g'],   // 順序だけ(同じ csv を読む第277便a の段・呼ぶ lib の段 —— 正本は読まない)。入力の宣言は正本の meta.inputs(csv —— 第277便a の段と同じ型)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は csv 1 本)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/plutostate-343g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第343便g: csv の一覧(92 行・元期 2・解 1)/元期 2 × GM 2 の接触の要素・桁の幅の e と a の幅・往復・csv の要素の行の作り直し/冥王星の極と軌道の法線/'
      + '第341便g の 4 量 + 近日点の段 × 入力 5 列・定義の差の作り直し 5 列・残る差と候補の項の 1 表 17 行/2 体のケプラーで元期 A → B(GM 2)' }),
  // ==== 第343便g の塊(ここまで)====
  // ==== 第344便b の塊(ここから)====
  // ---- 第344便b(原仮定者の回答(2026-11-19 —— 第143報の回答 2・回答 3)AN876・AN877・統括の検証項目 R386):
  //   **当事者時間の換算の 3 つの型(速度の増し分・位置の 2 階・対照)と現行の近点・想定 X_k = G₀/c₀² = G_loc/c_loc² の零試験と背景の 3 つの組・二次の項・対の力積と仕事・対に共通の因子の対照**
  //   (段 partyconv-344b —— 正本 tests/out/partyconv-344b.json・lib tests/lib-w344b-partyconv.mjs —— 第343便b・第341便e の lib を import して呼ぶ。他の正本は読まない —— 順序だけ after に第343便b の段と同じ 8 段)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。正本は第338便c の settleRun で書く。所要は第344便b の枝の実測 29〜34 s
  S('partyconv-344b', 'node tests/exp-w344b-partyconv.mjs', ['tests/out/partyconv-344b.json'], 34, { secSource: 'w344b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第343便b の段と同じ —— 第341便e の lib が import する lib の先が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 34 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/partyconv-344b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第344便b: 型 4 × n_G 2 × 受け手と対称 × 離心率 3 × 刻み 2 の近点・連鎖律の第 2 項・第343便b の lib との照合 4・足した列 8/X_k の零試験 84 行・背景の 3 つの組の近点 45 行/'
      + 'μ 3 × 型 3 × n_G 2 の二次の係数/2 体・3 体 × n_G 2 × 型 6 の保存 24 行・対の力積の見込み・共通の因子の近点 12 行' }),
  // ==== 第344便b の塊(ここまで)====
  // ==== 第344便c の塊(ここから)====
  // ---- 第344便c(原仮定者の回答(2026-11-19 —— 第143報の回答 3)AN879「推奨で進める」・原仮定者の回答(2026-11-19 —— 第143報)AN853 = B・統括の検証項目 R387):
  //   **時計の形と中くらいの速さでの時計の測定(文献の値・未照合)との並び・h の立ち上がりの鋭さのノブ・光の経路(当事者時間で測った速さの読み)・atX1 の定義域**
  //   (段 clockmid-344c —— 正本 tests/out/clockmid-344c.json・lib tests/lib-w344c-clockmid.mjs —— 第343便c・第342便b・第341便e の lib を import して呼ぶ。他の正本は読まない
  //   —— 順序だけ after に第343便c の段と、その段と同じ 8 段)。**診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第344便c の枝の実測 4 s
  S('clockmid-344c', 'node tests/exp-w344c-clockmid.mjs', ['tests/out/clockmid-344c.json'], 4, { secSource: 'w344c-branch', node: true,
    after: ['clockread-343c', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(呼ぶ lib の段と、第343便c の段と同じ 8 段)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 10 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/clockmid-344c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第344便c: atX1 の定義域(範囲の外 5・内 3)/イオンの時計の測定の見込み(形 8 × 速さ 2)/h の立ち上がりの鋭さ(有理の型 14・対照 7・指数の立ち上がりの型 15・n の下限 2 × 2・速さ 0.5〜0.9 の 11 行)/'
      + '光の経路(形 3 × べき 2 × y 5 と極限・比べる列 2・数値の走り 2 本)/速さ 0.6・0.9 の見込み(形 8)' }),
  // ==== 第344便c の塊(ここまで)====
  // ==== 第344便d の塊(ここから)====
  // ---- 第344便d(原仮定者の回答(2026-11-19 —— 第143報の回答 2)「当事者時間については、相対的な時間に換算して重力加速度などの加減速を計算する」・同 回答 3 AN876・統括の検証項目 R388):
  //   **引きずりへの換算 —— 当事者時間の因子を引きずりの步のどこに掛けるかの宣言・零試験・近点の一次の項・2 体の移送の運動量と仕事・軸と回転の率の桁**(段 dragconv-344d —— 正本 tests/out/dragconv-344d.json・
  //   lib tests/lib-w344d-dragconv.mjs —— 第343便b・第342便b・第341便e・第331便c の lib を import して呼ぶ。他の正本は読まない —— 順序だけ after に第343便b の段と同じ 8 段〔第341便e の lib の import の先が読む正本の書き手〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。正本は第338便c の settleRun で書く。所要は第344便d の枝の実測 27 s
  S('dragconv-344d', 'node tests/exp-w344d-dragconv.mjs', ['tests/out/dragconv-344d.json'], 27, { secSource: 'w344d-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第343便b の段と同じ —— 第341便e の lib の import の先が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 27 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/dragconv-344d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第344便d: 純関数の場面 5/零試験 3 × 宣言 5/近点 重力 3 × 引きずり 6 × 型 2 × 刻み 2(34 行)・二次の読み 4 × μ 3・交差の項 4・足した列 5/'
      + '2 体 × 宣言 5 × 型 2 の移送の運動量と近点ごとの E/代表の天体 4 の q − 1' }),
  // ==== 第344便d の塊(ここまで)====
  // ==== 第344便e の塊(ここから)====
  // ---- 第344便e(原仮定者の回答(2026-11-19 —— 第143報の回答 3)AN880「「目標とする軸と回転」は、「今の自転に合成する目標とする軸と回転」に訂正」・統括の検証項目 R389):
  //   **今の自転に合成する型 5 つの零試験と天体の表・120° の釣り合いの三次元の残りを極の選び方と向ける先の写像で分けた表**(段 spincompose-344e —— 正本 tests/out/spincompose-344e.json・
  //   lib tests/lib-w344e-spincompose.mjs —— 第343便e・第342便e・第341便f・第337便c の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に spintransfer-343e〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 tests/lib-w344e-spincompose.mjs —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第344便e の枝の実測 1 s 未満
  S('spincompose-344e', 'node tests/exp-w344e-spincompose.mjs', ['tests/out/spincompose-344e.json'], 1, { secSource: 'w344e-branch', node: true,
    after: ['spintransfer-343e', 'powerball-342e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spincompose-344e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第344便e: 零試験 7(C1 の 3 値・毎步と率・C2 の保存・刻みと閉じた形・参考の試作の表・C4・入力の拒否)/T2 天体 5 × 源 × 読み 2 の 22 行(C1・C2 の 4 組・C3・C4a)/'
      + 'C4b 30 行/窓 2 行/T3 極 2 × 写像 3 × 3/合成の読みの釣り合い 4 行' }),
  // ==== 第344便e の塊(ここまで)====
  // ==== 第344便g の塊(ここから)====
  // ---- 第344便g(原仮定者の指示(2026-11-19 —— 第144報)「AN891: 中身を足して進める」・決断事項 AN807・AN822・AN885・統括の検証項目 R391):
  //   **冥王星–カロン: 重力定数の出どころの追加の列(個別の重力定数の和・系の全体の値 —— 文献の値・未照合)で接触の要素・平均の周期との並び・第341便g の 4 量・質量の比**
  //   (段 plutogm-344g —— 正本 tests/out/plutogm-344g.json・lib tests/lib-w344g-plutogm.mjs —— 第343便g・第341便g の lib を import して呼ぶ。他の正本は読まない)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは paper/data/pluto-system-states.csv。1 プロセス。所要は第344便g の枝の実測 1 s
  S('plutogm-344g', 'node tests/exp-w344g-plutogm.mjs', ['tests/out/plutogm-344g.json'], 1, { secSource: 'w344g-branch', node: true,
    after: ['plutostates', 'plutocontrol-341g', 'plutostate-343g'],   // 順序だけ(同じ csv を読む段・呼ぶ lib の段 —— 正本は読まない)。入力の宣言は正本の meta.inputs(csv)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は csv 1 本)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/plutogm-344g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第344便g: 元期 2 × 重力定数の出どころ 4 列の接触の要素・(3) の列と参考の試作の表/接触の周期と平均の周期の差 4 列/e と近点の引数 4 列/'
      + '第341便g の 4 量 + 近日点の段 × 9 列・定義の差の作り直し 9 列/質量の比・2 体のケプラーで元期 A → B(4 列)' }),
  // ==== 第344便g の塊(ここまで)====
  // ==== 第345便b の塊(ここから)====
  // ---- 第345便b(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R393): **鎖が走った箱の実行系の記録**(常時の段 engine-345b —— 正本 tests/out/engine-345b.json・
  //   lib tests/lib-w345-engine.mjs・道具 tools/engine-check.mjs・入力は宣言 tests/data-w345-engine.json)。今のブラウザを起こして数学関数の指紋を測り、宣言と違えば正本を書かずに rc 1
  //   (鎖が止まる —— 違う実行系ではブラウザで測る正本を作り直さない)。**常時群**(箱が変わったかは走らせないと分からない)。html を読まない(来歴の対象は lib —— 領域の宣言なし)。
  //   ブラウザで測る段をこの段の後に置く順序(after の辺)と、ブラウザで測る段の入力に宣言を足すのは第345便e。所要は第345便b の枝の実測 1 s 未満(ブラウザの起動を含む)
  S('engine-345b', 'node tests/exp-w345b-engine.mjs', ['tests/out/engine-345b.json'], 1, { secSource: 'w345b-branch', alwaysRun: true,
    quickVerify: false, quickVerifyWhy: '実行系の記録だけ(ブラウザを 1 回起こして探りを 1 回走らせる —— 1 s の内)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/engine-345b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS'] },
    note: '第345便b: ブラウザの版・V8・playwright・node・数学関数の指紋(25 関数)と宣言との同じさ・Node と違う関数(事実の列)' }),
  // ==== 第345便b の塊(ここまで)====
  // ==== 第346便a の塊(ここから)====
  // ---- 第346便a(原仮定者の回答(2026-11-21 —— 第145報の回答 2)「AN931: Bで進める」・統括の検証項目 R397): **最適化が止まる本の記録**(段 opttour-346a —— 正本 tests/out/opttour-346a.json・
  //   器 tests/exp-w346a-opttour.mjs・lib tests/lib-w346a-opttour.mjs)。代表の 7 本 × 使い方 2 つ(A/B〔kFrame 0〕・2 つの sim が同じ設定で両方進む形)を、1 回ごとにブラウザを
  //   起こし直して走らせ、ブラウザの出力(--trace-opt --trace-deopt)から最適化が止まった関数を数える。**ブラウザで測る段**(実行系の宣言が入力に入る —— 〔第345便e〕)。
  //   門(記録の V8 が 15.7 のとき、A/B で S._core が止まる本 = 0)を破ると rc 1。html 全体を読む(領域の宣言なし —— 最適化の出方は html のどこが変わっても動き得る)。
  //   所要は第346便a の枝の実測(157・番号札の中 —— 正本の elapsedS)
  S('opttour-346a', 'node tests/exp-w346a-opttour.mjs', ['tests/out/opttour-346a.json'], 138, { secSource: 'w346a-branch', after: ['obscompare', 'samplestatus'],   // html 全体を刻む段は html を書く段の後
    quickVerify: false, quickVerifyWhy: '時間の量を含む記録(1 步の ms)と、ブラウザの出力の数 —— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/opttour-346a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/runs/*/wallSec', '/runs/*/rateStepsPerSec'] },
    note: '第346便a: 7 本 × 2 つの使い方の、最適化が止まった関数と理由・S._core の最適化の状態の数・ブラウザの版・V8・指紋・門(V8 15.7 の A/B で S._core が止まる本 0)' }),
  // ==== 第346便a の塊(ここまで)====
  // ==== 第347便b の塊(ここから)====
  // ---- 第347便b(原仮定者の回答(2026-11-21 —— 第145報)AN902「推奨で進める。現状も近似として比較可能にする」・統括の検証項目 R401):
  //   **当事者時間の換算の多体 —— (0)「現行の近似」・(α) 主の候補・(β) 比べる列(太陽–地球–月の型の 3 体・金星と水星の型・時計に入れる背景・場の側の運動量の帳簿・8 惑星と月の型の表)**
  //   (段 convbody-347b —— 正本 tests/out/convbody-347b.json・lib tests/lib-w347b-convbody.mjs —— 第344便b・第343便b・第341便e・第299便c の lib を import して呼ぶ。他の正本は読まない —— 順序だけ after に第344便b の段)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。純関数の場面・T3・T5 は第338便c の settleRun。所要は第347便b の枝の実測 31 s
  S('convbody-347b', 'node tests/exp-w347b-convbody.mjs', ['tests/out/convbody-347b.json'], 31, { secSource: 'w347b-branch', node: true,
    after: ['partyconv-344b'],   // 順序だけ(第344便b の lib を呼ぶ —— 同じ lib の先が読む正本の書き手の後)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 31 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/convbody-347b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第347便b: 太陽–地球–月の型 2 系 × ε 2 点 + 刻みと窓の幅 × 型 (0)・(α) 枠 3・(β) 枠 3 の率の差/金星と水星の型の 2 体の照合 6 行と摂動の多体 10 行/'
      + '水星の本の背景の値の (α) の一次/2 体・3 体 × n_G 2 × 型 3 の帳簿 12 行/8 惑星の (0) − (α) の近点の二次と周期の比 + 月の型 3 行' }),
  // ==== 第347便b の塊(ここまで)====
  // ==== 第347便c の塊(ここから)====
  // ---- 第347便c(原仮定者の回答(2026-11-21 —— 第145報)AN904「探索のアプローチを変える」・統括の検証項目 R402):
  //   **自分自身の決定力で局所光速でもわずかに進む時計の読みの候補(型 S1〜S3)と対照 S0・「時間が進む半径」とシュバルツシルト半径・ガンマ線バーストの放出の時刻の幅**
  //   (段 selfclock-347c —— 正本 tests/out/selfclock-347c.json・lib tests/lib-w347c-selfclock.mjs —— 第344便c・第342便b の lib を import して呼ぶ。他の正本は読まない
  //   —— 順序だけ after に第344便c の段)。**診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。所要は第347便c の枝の実測 1 s 未満
  S('selfclock-347c', 'node tests/exp-w347c-selfclock.mjs', ['tests/out/selfclock-347c.json'], 2, { secSource: 'w347c-branch', node: true,
    after: ['clockmid-344c'],   // 順序だけ(呼ぶ lib の段)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/selfclock-347c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第347便c: 零試験 8/局所光速の時計(型 6 × 物 11 × 外 3)・速さの表(物 4 × 型 6 × 速さ 5)/イオンの測定の内のノブの範囲(1σ・2σ)/'
      + '「時間が進む半径」(定義 3 × 外 3 × しきい値 3)/ガンマ線バースト(噴き出す塊 5 × 10・落ち込む物質 9 × 8)' }),
  // ==== 第347便c の塊(ここまで)====
  // ==== 第347便d の塊(ここから)====
  // ---- 第347便d(原仮定者の回答(2026-11-21 —— 第145報)「AN909: 推奨で進める」・統括の検証項目 R403): **引きずりの 3 体と長い走り —— 宣言 D0(主)〜D3 の 3 体の近点と交点の率・重心の漂い・
  //   角運動量の残り/2 体を周期の 1e5 倍まで走らせた帳簿の残り/重力の換算 (α) と D0 の組**(段 draglong-347d —— 正本 tests/out/draglong-347d.json・lib tests/lib-w347d-draglong.mjs ——
  //   第344便d・第344便b〔照合だけ〕・第343便b・第341便e・第331便c の lib を import して呼ぶ。他の正本は読まない —— 順序だけ after に第344便d の段と同じ 8 段)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数 —— 領域の宣言なし)・入力のファイルは無い。1 プロセス。正本は第338便c の settleRun で書く(長い走りは 1 回)。所要は第347便d の枝の実測 39 s
  S('draglong-347d', 'node tests/exp-w347d-draglong.mjs', ['tests/out/draglong-347d.json'], 39, { secSource: 'w347d-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(第344便d の段と同じ —— 第341便e の lib の import の先が読む正本の書き手)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 39 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/draglong-347d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第347便d: 純関数の場面 6/3 体 2 系 × 引きずり 5 × 刻み 2 の近点と交点の率・重心の漂い・E と角運動量の残り・2 体の極限/'
      + '2 体の帳簿 × 宣言 4 × 刻み 2 × 1e3・1e4 周 + D0・D1 × 刻み 2 × 1e5 周/近点 重力の換算 2 × 引きずり 3 × 刻み 2・二次の読み μ 3' }),
  // ==== 第347便d の塊(ここまで)====
  // ==== 第347便e の塊(ここから)====
  // ---- 第347便e(原仮定者の回答(2026-11-21 —— 第145報)「AN910: 推奨で進める」「AN911: 推奨で進める」・推奨で進める項 AN912・AN913・統括の検証項目 R404):
  //   **続けて足すトルク(C2)を主の候補にした天体の表(2 倍角の則の引数 2 つ —— 受け手の位置の緯度を主の候補・軸どうしの角を比べる列)・尺度の置き方 3 列・熱の窓・120° の三次元の残りの候補 2 つ**
  //   (段 spintorque-347e —— 正本 tests/out/spintorque-347e.json・lib tests/lib-w347e-spintorque.mjs —— 第344便e・第343便e・第342便e・第341便f・第340便h・第337便j・第337便l・第337便c・第332便a・
  //   第330便a・第299便c の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に spincompose-344e〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第347便e の枝の実測 1 s 未満
  S('spintorque-347e', 'node tests/exp-w347e-spintorque.mjs', ['tests/out/spintorque-347e.json'], 1, { secSource: 'w347e-branch', node: true,
    after: ['spincompose-344e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spintorque-347e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第347便e: 零試験 7/T1 受け手と源 15 × 読み 2 × 引数 2(緯度・軸どうしの角)× 尺度 3 × (k, b) 4/T2 尺度の置き方 15 行と観測の自転の変化の率 2/窓 12 行/T4 極 2 × 銀河 2 × 太陽の項の読み 4' }),
  // ==== 第347便e の塊(ここまで)====
  // ==== 第347便h の塊(ここから)====
  // ---- 第347便h(原仮定者の指示(2026-11-22 —— 第145報の補足 1)・統括の検証項目 R407):
  //   **軸引きずりの回転の候補 5 つ(2 点の差分・3 軸 6 点の差分・中心の ½ ∇×u・勾配の分け方・球の中の重みつきの平均)と比べる列(2 倍角の則)・慣性回転と引きずり回転の帳簿・
  //   ジャイロトルクの向きの読み・エネルギーの行き先**(段 axisdiff-347h —— 正本 tests/out/axisdiff-347h.json・lib tests/lib-w347h-axisdiff.mjs —— 第347便e・第337便l・第337便c・第341便f・
  //   第342便e の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に spintorque-347e〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第347便h の枝の実測 7〜9 s
  S('axisdiff-347h', 'node tests/exp-w347h-axisdiff.mjs', ['tests/out/axisdiff-347h.json'], 9, { secSource: 'w347h-branch', node: true,
    after: ['spintorque-347e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 10 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axisdiff-347h.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第347便h: 零試験 12/(i) 自転する源 p 2 × q 2 × D₀ 3 × 距離 3 × 緯度 4 × 候補 5/(ii) 通過 p 2 × D₀ 3 × b 3 × v 2 × 質量 2/(iii) 公転 24/(iv) 天体 15 × q 2/帳簿・ジャイロの読み・エネルギー・熱' }),
  // ==== 第347便h の塊(ここまで)====
  // ==== 第347便i の塊(ここから)====
  // ---- 第347便i(原仮定者の回答(2026-11-22 —— 第145報の回答 8)・原仮定者の回答(2026-11-22 —— 第145報の回答 9)・統括の検証項目 R408):
  //   **軸引きずりのエネルギーの 2 つのケース(行き先「引きずり回転」の扱いの型 D1〜D3・「傾きにくくなり釣り合う」の型 Ta〜Td)・組合せ・天体の桁・熱の窓**
  //   (段 axisenergy-347i —— 正本 tests/out/axisenergy-347i.json・lib tests/lib-w347i-axisenergy.mjs —— 第347便h・第347便e・第344便e・第343便e・第342便e・第341便f の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に axisdiff-347h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第347便i の枝の実測 24 s(nice 15)
  S('axisenergy-347i', 'node tests/exp-w347i-axisenergy.mjs', ['tests/out/axisenergy-347i.json'], 25, { secSource: 'w347i-branch', node: true,
    after: ['axisdiff-347h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 30 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axisenergy-347i.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第347便i: 零試験 10/ケース 1 行き先の型 3 × 割合 5 × f 2(D3 は τ 2 × 戻る先 2)/(R1) の照合 9/ケース 2 釣り合いの型 9 × 行き先 2/Td 16/組合せ 18/天体 4 組 × q 2/熱の窓' }),
  // ==== 第347便i の塊(ここまで)====
  // ==== 第348便b の塊(ここから)====
  // ---- 第348便b(原仮定者の回答(2026-11-23 —— 第145報の回答 10)AN975・統括の検証項目 R410):
  //   **トルクの式の自転速度 = 前のステップの「慣性回転 + 引きずり回転」・引きずり回転は毎ステップリセット —— 步の形の型 S1・S2・S2′(対照 S2″)とリセットの後の行き先 E1・E2・E3**
  //   (段 spinreset-348b —— 正本 tests/out/spinreset-348b.json・lib tests/lib-w348b-spinreset.mjs —— 第347便i・第347便h・第347便e・第344便e・第343便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に axisenergy-347i〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第348便b の枝の実測 15 s(nice 15)
  S('spinreset-348b', 'node tests/exp-w348b-spinreset.mjs', ['tests/out/spinreset-348b.json'], 16, { secSource: 'w348b-branch', node: true,
    after: ['axisenergy-347i'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 20 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spinreset-348b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第348便b: 零試験 10/ケース 1 種 7 × 割合 5 × f 2/(D1)(D2)(D3) と同じ入力 10/ケース 2 種 4 × 行き先 2 × 釣り合いの型 9/Td 32/刻み 8 × 3/天体 4 組 × q 2' }),
  // ==== 第348便b の塊(ここまで)====
  // ==== 第348便c の塊(ここから)====
  // ---- 第348便c(原仮定者の回答(2026-11-23 —— 第145報の回答 10)の AN976・統括の検証項目 R411):
  //   **釣り合う向き = 銀河由来と太陽由来の軸引きずりの重みつきの合成(重みの型 3)・観測の自転軸とのなす角と歳差の率・「引きずられ半径 ÷ 観測半径」の係数 c_R のノブ・熱の窓**
  //   (段 axisbalance-348c —— 正本 tests/out/axisbalance-348c.json・lib tests/lib-w348c-axisbalance.mjs —— 第347便h・第347便e・第344便e・第343便e・第342便e・第341便f・第337便c・第330便a の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に axisenergy-347i〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第348便c の枝の実測 1 s(nice 15)
  S('axisbalance-348c', 'node tests/exp-w348c-axisbalance.mjs', ['tests/out/axisbalance-348c.json'], 2, { secSource: 'w348c-branch', node: true,
    after: ['axisenergy-347i'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axisbalance-348c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第348便c: 零試験 10/釣り合う向き 15 組 × 候補 2 × q 3 × D₀ 2 × 重みの型 3/120° の例 16/歳差 90/c_R(kP2 12・代表 33・組 48)/R_d 11/熱の窓 12' }),
  // ==== 第348便c の塊(ここまで)====
  // ==== 第348便d の塊(ここから)====
  // ---- 第348便d(原仮定者の指示(2026-11-22 —— 第145報の補足 1)・原仮定者の回答(2026-11-23 —— 第145報の回答 10)・統括の検証項目 R412):
  //   **軸引きずりの候補の、円盤引きずりの側の見え方 —— 候補の回転を第340便d の部位の力の場の口に入れた寄せる向き・向きが変わる高さ・経路の比・土星の環の物差し・通過の輪**
  //   (段 diskaxis-348d —— 正本 tests/out/diskaxis-348d.json・lib tests/lib-w348d-diskaxis.mjs —— 第347便h・第340便d・第338便d の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に axisdiff-347h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第348便d の枝の実測 30 s(nice 15)
  S('diskaxis-348d', 'node tests/exp-w348d-diskaxis.mjs', ['tests/out/diskaxis-348d.json'], 30, { secSource: 'w348d-branch', node: true,
    after: ['axisdiff-347h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 30 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/diskaxis-348d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第348便d: 零試験 9/(A) 輪の寄せる向き 列 7 × q 3 × D₀ 2 × 距離 2 × 作用 3/(B) 経路の比 扁平 2 × 距離 3 × 高さ 2/(C) 土星の環 区分 5/(D) 通過の輪 18' }),
  // ==== 第348便d の塊(ここまで)====
  // ==== 第348便e の塊(ここから)====
  // ---- 第348便e(原仮定者の回答(2026-11-21 —— 第145報)AN902「推奨で進める。現状も近似として比較可能にする」・推奨で進める項 AN954 → AN980・統括の検証項目 R413):
  //   **月の型の長い窓 —— (0)「現行の近似」・(α) 主の候補・(β) 比べる列の月の近地点の率・交点の率・恒星月・離心率の代理(窓 6〜186 年 × 刻み 200/月・400/月)・月の本の表・枠の依り方**
  //   (段 moonwindow-348e —— 正本 tests/out/moonwindow-348e.json・lib tests/lib-w348e-moonwindow.mjs —— 第347便b・第341便e の lib を import して呼ぶ。入力のファイルは〔第347便b〕の正本〔照合だけ —— after に convbody-347b〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。純関数の場面と短い部分は第338便c の sigmaOf と settle・長い走りは 1 回。所要は第348便e の枝の実測 161〜167 s(nice 15・同じ箱で 7 枝が並行)
  S('moonwindow-348e', 'node tests/exp-w348e-moonwindow.mjs', ['tests/out/moonwindow-348e.json'], 167, { secSource: 'w348e-branch', node: true,
    after: ['convbody-347b'],   // 〔第347便b〕の正本を照合に読む(書き手の後)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 長い走り(186 年 × 型 8 × 刻み 2)は 1 本で、簡易一致の窓を持たない(QA は短い部分を走らせ直す)',
    volatilePaths: { 'tests/out/moonwindow-348e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第348便e: 純関数の場面 6/短い部分(窓 6 年 × 型 7・刻みの次数 3)/長い走り 刻み 2 × 型 8 × 186 年(窓 6 × 読み A・窓 4 × 読み B・間引いた読み)/零試験のノブ 2・変異 4/'
      + '表(窓 4 量・動き 4 量・月の本 6 列・枠 2 量)' }),
  // ==== 第348便e の塊(ここまで)====
  // ==== 第348便h の塊(ここから)====
  // ---- 第348便h(原仮定者の指示(2026-11-23 —— 第145報の補足 2)・統括の検証項目 R416):
  //   **軸引きずりの候補の回転を geoPN=3(慣性決定力の引きずり)の場で数え直す —— 場の形の無次元の例・天体 15 組 × 場の組 4 × 候補 2 と〔第348便c〕の q 0・2・3 の列との並び・
  //   係数 c_R の入り方・背景 W₀ の効き・エネルギーの行き先「慣性回転」と「引きずり回転」の 2 列(〔第348便b〕の步の形の上)**
  //   (段 axisgeo3-348h —— 正本 tests/out/axisgeo3-348h.json・lib tests/lib-w348h-axisgeo3.mjs —— 第347便h・第348便b・第348便c・第347便i・第347便e・第312便a・第342便e・第341便f・第337便c の lib を
  //   import して呼ぶ。入力のファイルは無い〔順序だけ after に axisbalance-348c〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第348便h の枝の実測 5 s(nice 15)
  S('axisgeo3-348h', 'node tests/exp-w348h-axisgeo3.mjs', ['tests/out/axisgeo3-348h.json'], 5, { secSource: 'w348h-branch', node: true,
    after: ['axisbalance-348c'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axisgeo3-348h.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第348便h: 零試験 10/無次元の例 120/天体 15 組 × 場の組 4 × 候補 2/q の列との並び 60/c_R 8/W₀ 6/行き先の 2 列 24/天体 4 組' }),
  // ==== 第348便h の塊(ここまで)====
  // ==== 第348便i の塊(ここから)====
  // ---- 第348便i(原仮定者の指示(2026-11-23 —— 第145報の補足 2)・原仮定者の指示(2026-11-22 —— 第145報の補足 1)・統括の検証項目 R417):
  //   **円盤引きずりの側を geoPN=3(慣性決定力の引きずり)の形の場で数え直す —— 輪の寄せる向き・経路の比・土星の環の物差し・通過の輪を〔第348便d〕の列と並べる**
  //   (段 diskgeo3-348i —— 正本 tests/out/diskgeo3-348i.json・lib tests/lib-w348i-diskgeo3.mjs —— 第348便d・第347便h・第340便d・第338便d・第309便a の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に diskaxis-348d〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第348便i の枝の実測 24 s(nice 15)
  S('diskgeo3-348i', 'node tests/exp-w348i-diskgeo3.mjs', ['tests/out/diskgeo3-348i.json'], 24, { secSource: 'w348i-branch', node: true,
    after: ['diskaxis-348d'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 24 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/diskgeo3-348i.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第348便i: 零試験 9/(A) 輪の寄せる向き 源の回転の分 3 × (W₀, W_ii) 4 × 受け手の速度 2 × 候補 2 × 距離 2 × 作用 3/(B) 経路の比 (W₀, W_ii) 3 × 扁平 2 × 距離 3 × 高さ 2/(C) 土星の環 区分 5/(D) 通過の輪 60' }),
  // ==== 第348便i の塊(ここまで)====
  // ==== 第350便b の塊(ここから)====
  // ---- 第350便b(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R419):
  //   **「球体に換算して計算する」の 3 つの読み (C1)(C2)(C3) を geoPN=3 の場(在位の形)で並べる —— 読みの式と次数・回転の読みの試し(共通の点検の数)・回転する源の「源の回転の分」と
  //   「移動の分」・天体 15 組 × 読み 4 の由来ごとの回転と (W1) の釣り合う向きと歳差の率**
  //   (段 sphereconv-350b —— 正本 tests/out/sphereconv-350b.json・lib tests/lib-w350b-sphereconv.mjs —— 第348便h・第347便h・第348便c・第347便e・第312便a・第337便c の lib を
  //   import して呼ぶ。入力のファイルは無い〔順序だけ after に axisgeo3-348h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第350便b の枝の実測 2 s(混まない時)
  S('sphereconv-350b', 'node tests/exp-w350b-sphereconv.mjs', ['tests/out/sphereconv-350b.json'], 2, { secSource: 'w350b-branch', node: true,
    after: ['axisgeo3-348h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/sphereconv-350b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第350便b: 零試験 8/次数 5/球の照合 3/試し 8 × 読み 6/回転する源 緯度 3 × 距離 4 × 腕 3(適用の外 6)/天体 15 組 × 読み 4' }),
  // ==== 第350便b の塊(ここまで)====
  // ==== 第350便c の塊(ここから)====
  // ---- 第350便c(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R420):
  //   **軸引きずりの案の步の形と向き —— 3D の姿勢・平行 = 引きずり回転・直交 = ジャイロトルク・トルクの式の自転速度の読み (S1)・(S1e)・(S2)・(S2′)・向きの読み (g1)〜(g3)・
  //   閉じた形と刻みの依り方・仕事率・天体 4 組**(段 gyrostep-350c —— 正本 tests/out/gyrostep-350c.json・lib tests/lib-w350c-gyrostep.mjs —— 第348便h・第347便h・第348便b・第348便c・
  //   第347便e の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に axisgeo3-348h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第350便c の枝の実測 2 s(nice 15)
  S('gyrostep-350c', 'node tests/exp-w350c-gyrostep.mjs', ['tests/out/gyrostep-350c.json'], 2, { secSource: 'w350c-branch', node: true,
    after: ['axisgeo3-348h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyrostep-350c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第350便c: 零試験 12/自転速度の読みの例 24/向きの読み 5 × 変え方 5/閉じた形と刻み 10 × 4/仕事率 10/天体 4 組 12 行/共通の点検の数' }),
  // ==== 第350便c の塊(ここまで)====
  // ==== 第350便d の塊(ここから)====
  // ---- 第350便d(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R421):
  //   **軸引きずりの「軸が動かなかった分のエネルギー」の行き先と釣り合い —— 供給の則の列 (P1)・(P0)・行き先の主の 2 列(内部熱・慣性回転)と比べる列(引きずり回転 × (E1)(E2)(E3))・
  //   釣り合い方 (K1)・(K2)・天体 4 組の桁**(段 axisheat-350d —— 正本 tests/out/axisheat-350d.json・lib tests/lib-w350d-axisheat.mjs —— 第348便h・第348便b・第347便i・第347便e・第341便f の lib を
  //   import して呼ぶ。入力のファイルは無い〔順序だけ after に axisgeo3-348h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第350便d の枝の実測 3 s(nice 15)
  S('axisheat-350d', 'node tests/exp-w350d-axisheat.mjs', ['tests/out/axisheat-350d.json'], 3, { secSource: 'w350d-branch', node: true,
    after: ['axisgeo3-348h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/axisheat-350d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第350便d: 零試験 11/供給の則 5/行き先 16/釣り合い方 36/天体 4 組 × 候補 2' }),
  // ==== 第350便d の塊(ここまで)====
  // ==== 第350便e の塊(ここから)====
  // ---- 第350便e(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R422):
  //   **背景軸引きずり(恒久の定義の型 —— 主の列 (U) 一様な背景軸引きずり・「含まれる」の読み (B1)(B2)・比べる列 (G1)(G2)(G3))と、釣り合う軸の向き・歳差 —— 母天体あり/なし・分母の列 2 つ・天体 15 組**
  //   (段 bgaxial-350e —— 正本 tests/out/bgaxial-350e.json・lib tests/lib-w350e-bgaxial.mjs —— 第348便h・第348便c・第347便e・第342便e・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に axisgeo3-348h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第350便e の枝の実測 1 s(nice 15)
  S('bgaxial-350e', 'node tests/exp-w350e-bgaxial.mjs', ['tests/out/bgaxial-350e.json'], 1, { secSource: 'w350e-branch', node: true,
    after: ['axisgeo3-348h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bgaxial-350e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第350便e: 零試験 12(共通の点検の数・(U) の係数・(B1) の取り分を含む)/主の列 (U) 15 組 × 式の組 4 × 読み 2 × 向き 2 × ω_G 7・届く ω_G 16・「含まれる」の読み 20/比べる列 (G1) 15 組 × 読み 2/合成 15 組 × 分母 2 × 読み 2 × 母天体 2 × k_bg 2/格子 4 組 × 読み 2 × 向き 3 × k_bg 6/届く k_bg 24/分母の列 30' }),
  // ==== 第350便e の塊(ここまで)====
  // ==== 第350便f の塊(ここから)====
  // ---- 第350便f(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R423):
  //   **構造別の参考値と、個別の当てはめの診断 —— 係数 c_R の入り方 2 つと規則の半径の対照・比べる数の一覧・当てはめの診断 3 段(全体 → 構造の組 → 天体)・構造の組の参考値・予測の列**
  //   (段 structfit-350f —— 正本 tests/out/structfit-350f.json・lib tests/lib-w350f-structfit.mjs —— 第348便h・第348便c・第347便h・第347便e・第341便f・第312便a・第342便e・第337便c の lib を
  //   import して呼ぶ。入力のファイルは無い〔順序だけ after に axisgeo3-348h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第350便f の枝の実測 5 s(混まない時)
  S('structfit-350f', 'node tests/exp-w350f-structfit.mjs', ['tests/out/structfit-350f.json'], 5, { secSource: 'w350f-branch', node: true,
    after: ['axisgeo3-348h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/structfit-350f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第350便f: 零試験 8/入り方 11 天体 × 候補 2/比べる数 11/当てはめ 入り方 2 × 候補 2 × 背景 2 × (全 1 + 組 4 + 天体 11)/参考値 32/予測 44' }),
  // ==== 第350便f の塊(ここまで)====
  // ==== 第350便g の塊(ここから)====
  // ---- 第350便g(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R424):
  //   **円盤引きずりの側を geoPN=3 の在位の形の場で数える —— 通過の輪の傾きを 3 つの読みで・🛟 の傾きの比と並べる・受け手の速度で向きが入れ替わる行・粒子の輪・厚みの帳簿への口**
  //   (段 diskcheck-350g —— 正本 tests/out/diskcheck-350g.json・lib tests/lib-w350g-diskcheck.mjs —— 第348便h・第348便i・第348便d・第347便h・第340便d・第338便d の lib を import して呼ぶ。
  //   入力のファイルは 🛟 の正本 tests/out/rotvert-w339a.json〔読むだけ —— after に rotvert-339a〕・順序 after に diskgeo3-348i)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第350便g の枝の実測 6 s(nice 15)
  S('diskcheck-350g', 'node tests/exp-w350g-diskcheck.mjs', ['tests/out/diskcheck-350g.json'], 6, { secSource: 'w350g-branch', node: true,
    after: ['diskgeo3-348i', 'rotvert-339a'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は 🛟 の正本 1 本)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/diskcheck-350g.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第350便g: 零試験 8/通過の輪 24/🛟 の要点と区分 5/向きが入れ替わる行 60/粒子の輪 7/帳簿への口 30' }),
  // ==== 第350便g の塊(ここまで)====
  // ==== 第351便b の塊(ここから)====
  // ---- 第351便b(原仮定者の回答(2026-11-24 —— 第147報)AN1000・統括の検証項目 R428):
  //   **球体換算の主の列を (C2) に替えた表・換算の係数 k の掛け先(局所の項だけ)・k と構造の係数 c_R の縮退の診断・(C2) の定義の門・球の中の自分の重みの置き方 3 列**
  //   (段 c2main-351b —— 正本 tests/out/c2main-351b.json・lib tests/lib-w351b-c2main.mjs —— 第350便b・第348便h・第348便c・第350便e・第347便e・第347便h・第337便c の lib を
  //   import して呼ぶ。入力のファイルは無い〔順序だけ after に sphereconv-350b〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第351便b の枝の実測 1 s(混まない時)
  S('c2main-351b', 'node tests/exp-w351b-c2main.mjs', ['tests/out/c2main-351b.json'], 1, { secSource: 'w351b-branch', node: true,
    after: ['sphereconv-350b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/c2main-351b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便b: 零試験 10/主の列の切り替え 15 組 × 読み 4/k の掛け先 3 組 × 背景 2 × k 5/縮退 3 組 × q 8 × 列 3/自分の重みの置き方 15 組 × 3' }),
  // ==== 第351便b の塊(ここまで)====
  // ==== 第351便c の塊(ここから)====
  // ---- 第351便c(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R429):
  //   **源の成分の切り分け —— 源の由来の軸引きずりの回転を (M) 相対の公転の分・(S) 源の自転の分・(MS) 両方 に分けた符号・大きさ・起こす率の表(天体 16 組・読み (C2)(W)・一様な背景の向き 2)**
  //   (段 srcparts-351c —— 正本 tests/out/srcparts-351c.json・lib tests/lib-w351c-srcparts.mjs —— 第348便h・第350便b・第350便e・第347便h・第348便c・第347便e・第312便a・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に bgaxial-350e〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第351便c の枝の実測 1 s(nice 15)
  S('srcparts-351c', 'node tests/exp-w351c-srcparts.mjs', ['tests/out/srcparts-351c.json'], 1, { secSource: 'w351c-branch', node: true,
    after: ['bgaxial-350e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/srcparts-351c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便c: 零試験 14/無次元の例 6 + べき 3 + 8 惑星の比の閉じた形/16 組 × 由来 × 読み 2 × 成分 3 + 背景 2 向き/当たる行の数 24/起こす率の比 32/(M) の正体 8' }),
  // ==== 第351便c の塊(ここまで)====
  // ==== 第351便d の塊(ここから)====
  // ---- 第351便d(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R430):
  //   **(R3) の 2 経路の步 —— 経路 ①(寄る)・経路 ②(歳差)・比率のノブ f と置き方 (N1)(N2)(N3)・閉じた形・90° を越えた後の読み (α)(β)(γ)・2 つの源の合成の向きと安定・ω_T ÷ ω_L の因子**
  //   (段 r3step-351d —— 正本 tests/out/r3step-351d.json・lib tests/lib-w351d-r3step.mjs —— 第350便c・第350便e の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に gyrostep-350c〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第351便d の枝の実測 2 s(nice 15)
  S('r3step-351d', 'node tests/exp-w351d-r3step.mjs', ['tests/out/r3step-351d.json'], 2, { secSource: 'w351d-branch', node: true,
    after: ['gyrostep-350c'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/r3step-351d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便d: 零試験 13/原文の 4 句 2 点/90° の後の読み 15/比率のノブ 16/2 つの源 9 + 例 1/ω_T ÷ ω_L 8 + 地球の型/共通の点検の数' }),
  // ==== 第351便d の塊(ここまで)====
  // ==== 第351便e の塊(ここから)====
  // ---- 第351便e(原仮定者の回答(2026-11-24 —— 第147報)「AN1009: B2で進める」・統括の検証項目 R431):
  //   **背景軸引きずり (B2) を主に置いた全体の軸引きずりの回転 Ω = Ω_bg + Σ(局所の項 × k)—— 入り方と分母・合成の向きと率(16 組 × 成分 3 × 倍率 6 × 向き 2 × 読み 2)・「釣り合う」の 3 つの読み・向きの幾何・金星の条件の読み直し・(R3) の步の 2 例**
  //   (段 bgbalance-351e —— 正本 tests/out/bgbalance-351e.json・lib tests/lib-w351e-bgbalance.mjs —— 本便の枝 b・c・d と第350便e・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に srcparts-351c・r3step-351d〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第351便e の枝の実測 1 s(nice 15)
  S('bgbalance-351e', 'node tests/exp-w351e-bgbalance.mjs', ['tests/out/bgbalance-351e.json'], 1, { secSource: 'w351e-branch', node: true,
    after: ['srcparts-351c', 'r3step-351d'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bgbalance-351e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便e: 零試験 12/入り方と分母 21 + 16/合成 1152/3 つの読み 192 + 数 24/向きの幾何 48/金星の u を 16 組に 80/(R3) の步 27' }),
  // ==== 第351便e の塊(ここまで)====
  // ==== 第351便f の塊(ここから)====
  // ---- 第351便f(原仮定者の回答(2026-11-24 —— 第147報)AN1001・統括の検証項目 R432):
  //   **衛星 —— 衛星の組の由来(母天体由来・太陽由来の成分と一様な背景・列 A/B)・潮汐ロックの 3 列((ア)(イ)(ウ))・潮汐のトルクの桁と軸引きずりの直交成分のトルクの比・互いにロックした連星の (M)(S) を源の回転の形 2 つで**
  //   (段 satlock-351f —— 正本 tests/out/satlock-351f.json・lib tests/lib-w351f-satlock.mjs —— 第351便c・第351便d・第348便h・第350便b・第350便e・第347便h・第348便c・第347便e・第312便a・第337便c・第343便g の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に srcparts-351c・r3step-351d〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第351便f の枝の実測 1.3 s(nice 15)
  S('satlock-351f', 'node tests/exp-w351f-satlock.mjs', ['tests/out/satlock-351f.json'], 2, { secSource: 'w351f-branch', node: true,
    after: ['srcparts-351c', 'r3step-351d'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/satlock-351f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便f: 零試験 14/衛星 5 組の由来(読み 2)+ 組の作り 2/3 列 15/トルクの比 16/互いにロックした連星 18/比べる数の印 5' }),
  // ==== 第351便f の塊(ここまで)====
  // ==== 第351便g の塊(ここから)====
  // ---- 第351便g(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R433):
  //   **エネルギーの帳簿を (R3) の 2 経路の步の上で —— 帳簿の欄・m と f の関係の置き方 (m1)(m2)(m3)・釣り合い方 (K1)(K2)・潮汐ロックの 2 列・軸が起きる仕事の読み (A0)(A1)**
  //   (段 r3energy-351g —— 正本 tests/out/r3energy-351g.json・lib tests/lib-w351g-r3energy.mjs —— 第350便d・第351便d・第351便c・第347便e の lib を import して呼ぶ。入力のファイルは無い〔順序だけ after に axisheat-350d・r3step-351d・srcparts-351c〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第351便g の枝の実測 13 s(混む時)
  S('r3energy-351g', 'node tests/exp-w351g-r3energy.mjs', ['tests/out/r3energy-351g.json'], 13, { secSource: 'w351g-branch', node: true,
    after: ['axisheat-350d', 'r3step-351d', 'srcparts-351c'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 13 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/r3energy-351g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便g: 零試験 11/m と f 24 + 対照/釣り合い方 36/潮汐ロック 20/軸が起きる仕事 6/共通の点検の数' }),
  // ==== 第351便g の塊(ここまで)====
  // ==== 第351便j の塊(ここから)====
  // ---- 第351便j(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R436):
  //   **円盤引きずりの側 —— 粒子の輪の法線を (R3) の 2 経路の步に載せる・輪の 3 つの結果と 2 経路・向きが入れ替わる行を源の成分 (M)(S) で見る・🛟 の傾きの減りの率を経路 ① の寄る速さに換算・土星の環の物差し**
  //   (段 ringstep-351j —— 正本 tests/out/ringstep-351j.json・lib tests/lib-w351j-ringstep.mjs —— 第350便g・第351便d・第351便c・第348便d・第348便i・第338便d・第350便e・第312便a の lib を import して呼ぶ。
  //   入力のファイルは 🛟 の正本 tests/out/rotvert-w339a.json と〔第350便g〕の正本 tests/out/diskcheck-350g.json〔どちらも読むだけ —— after に diskcheck-350g〕・順序 after に r3step-351d)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第351便j の枝の実測 3 s
  S('ringstep-351j', 'node tests/exp-w351j-ringstep.mjs', ['tests/out/ringstep-351j.json'], 3, { secSource: 'w351j-branch', node: true,
    after: ['diskcheck-350g', 'r3step-351d'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は 🛟 と〔第350便g〕の正本 2 本)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ringstep-351j.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第351便j: 零試験 10/輪の率 12/輪の步 24 + 刻み半分/3 つの結果/向きが入れ替わる行 60 + 閉じた形 2/🛟 の要点 2 と区分 5/土星の環 20' }),
  // ==== 第351便j の塊(ここまで)====
  // ==== 第351便k の塊(ここから)====
  // ---- 第351便k(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R437):
  //   **係数の当てはめの診断 —— 換算の係数 k・構造の係数 c_R (ii)(i)・経路の比率 f・背景の倍率 u と観測量の対数の感度の行列と階数・分けられる組・当てはめの段の要る値・順位の相関**
  //   (段 knobrank-351k —— 正本 tests/out/knobrank-351k.json・lib tests/lib-w351k-knobrank.mjs —— 第351便c・第351便d・第351便b・第350便f・第350便e・第348便h の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に structfit-350f・srcparts-351c・r3step-351d・c2main-351b〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第351便k の枝の実測 10 s(nice 15)
  S('knobrank-351k', 'node tests/exp-w351k-knobrank.mjs', ['tests/out/knobrank-351k.json'], 10, { secSource: 'w351k-branch', node: true,
    after: ['structfit-350f', 'srcparts-351c', 'r3step-351d', 'c2main-351b'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 10 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/knobrank-351k.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第351便k: 零試験 10/感度 3 天体 × 成分 3 × 基準 2/(あ) 12/(い) 24 + 月 6/(う) 36/ノブの組 30/当てはめの段 112/順位の相関 16' }),
  // ==== 第351便k の塊(ここまで)====
  // ==== 第352便b の塊(ここから)====
  // ---- 第352便b(原仮定者の回答(2026-11-24 —— 第148報)AN1026・統括の検証項目 R439):
  //   **仮の値の器 —— 台帳 PROV(全部「仮・未照合」の印)・リポジトリの数との照合の列・経路の比率の感度の仮計算と、極が動く速さと主の列の合成の率の比**
  //   (段 provisional-352b —— 正本 tests/out/provisional-352b.json・lib tests/lib-w352b-provisional.mjs —— 第351便e・第350便e・第347便e・第337便c・第330便a の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に knobrank-351k〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便b の枝の実測 1 s
  S('provisional-352b', 'node tests/exp-w352b-provisional.mjs', ['tests/out/provisional-352b.json'], 1, { secSource: 'w352b-branch', node: true,
    after: ['knobrank-351k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/provisional-352b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便b: 零試験 10/台帳 20 件/照合の列 11/感度の仮計算 5 列 × 背景の向き 4' }),
  // ==== 第352便b の塊(ここまで)====
  // ==== 第352便c の塊(ここから)====
  // ---- 第352便c(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R440):
  //   **太陽系の基準軸の候補(等しい重み・角運動量の重み・黄道の極・中央値・部分集合)と、太陽の自転軸の円錐(読み (ア)(イ))・太陽の傾きの方位・背景の向きの候補 4 つと基準軸**
  //   (段 refaxis-352c —— 正本 tests/out/refaxis-352c.json・lib tests/lib-w352c-refaxis.mjs —— 第347便e・第348便c・第351便e・第350便e・第342便e・第341便g の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に knobrank-351k〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便c の枝の実測 1 s の桁(混まない時)
  S('refaxis-352c', 'node tests/exp-w352c-refaxis.mjs', ['tests/out/refaxis-352c.json'], 2, { secSource: 'w352c-branch', node: true,
    after: ['knobrank-351k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/refaxis-352c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便c: 零試験 10/候補 10/1 つ外し 8 × 2/読み 2/円錐 13 × 3/方位 3 × 7/背景 3 × 4' }),
  // ==== 第352便c の塊(ここまで)====
  // ==== 第352便d の塊(ここから)====
  // ---- 第352便d(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R441):
  //   **歳差の回る向きの表 —— 向きの読み (g2+)・(g2−) × 背景の向きの候補 (G−)(G+)(N+)(N−) × 基準の極の方位の率と傾きの率**
  //   (段 precsense-352d —— 正本 tests/out/precsense-352d.json・lib tests/lib-w352d-precsense.mjs —— 第351便d・第351便e・第351便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に knobrank-351k〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便d の枝の実測 1 s
  S('precsense-352d', 'node tests/exp-w352d-precsense.mjs', ['tests/out/precsense-352d.json'], 1, { secSource: 'w352d-branch', node: true,
    after: ['knobrank-351k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/precsense-352d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便d: 零試験 12/無次元の例 12/8 惑星と太陽 72/文に当たる数 96/(MS) 72/経路 ① 64' }),
  // ==== 第352便d の塊(ここまで)====
  // ==== 第352便e の塊(ここから)====
  // ---- 第352便e(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R442):
  //   **太陽を受け手に置いた診断 —— 惑星由来の局所の項 (M)(S)(MS)・背景の向き 4 × 成分 2 × 大きさ 2 の太陽の合成と円錐の半頂角・歳差の周期と時間の物差し・逆算の器・太陽の応答の係数**
  //   (段 sunrecv-352e —— 正本 tests/out/sunrecv-352e.json・lib tests/lib-w352e-sunrecv.mjs —— 第351便c・第351便e・第348便h・第350便b・第350便e・第347便h・第348便c・第347便e・第312便a・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に knobrank-351k・srcparts-351c・bgbalance-351e〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便e の枝の実測 2 s
  S('sunrecv-352e', 'node tests/exp-w352e-sunrecv.mjs', ['tests/out/sunrecv-352e.json'], 2, { secSource: 'w352e-branch', node: true,
    after: ['knobrank-351k', 'srcparts-351c', 'bgbalance-351e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/sunrecv-352e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便e: 零試験 13/局所の項 8 惑星 + 和/円錐 16/周期 20/逆算 5 + 要る率 15 + 步 3/応答の係数 10 + 診断 4' }),
  // ==== 第352便e の塊(ここまで)====
  // ==== 第352便f の塊(ここから)====
  // ---- 第352便f(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R443):
  //   **銀河の円盤の中の回転の差分 —— 速度の場の速さの差分と向きの変化の分・在位の形の場の円盤の模型の (M 型)・(源の運動だけ)・(S 型-点)・(S 型-体)・一様な背景と (uV) との比・上下の運動のトルク**
  //   (段 galdisk-352f —— 正本 tests/out/galdisk-352f.json・lib tests/lib-w352f-galdisk.mjs —— 第348便h・第350便b・第350便e・第351便e・第348便c・第347便h・第347便e・第312便a・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に knobrank-351k〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便f の枝の実測 16 s
  S('galdisk-352f', 'node tests/exp-w352f-galdisk.mjs', ['tests/out/galdisk-352f.json'], 16, { secSource: 'w352f-branch', node: true,
    after: ['knobrank-351k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 16 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/galdisk-352f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便f: 零試験 9/表 1 p 3/表 2 円盤の組 48 × 自分の重み 2 × 読み 2 + (S 型-体) 2/点の数 3/(C2) の求積 3/表 3 33 行 + (uV)/表 4 場 4' }),
  // ==== 第352便f の塊(ここまで)====
  // ==== 第352便h の塊(ここから)====
  // ---- 第352便h(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R445):
  //   **金星 —— 太陽由来の (S) と背景の打ち消し (ア)(イ)・残りを決める角・釣り合いの点(距離の関数と 8 惑星)・金星の位置のほかの源・地球との共鳴の算術(仮・未照合)・「逆回転」への道**
  //   (段 venusbal-352h —— 正本 tests/out/venusbal-352h.json・lib tests/lib-w352h-venusbal.mjs —— 第352便b・第352便c・第352便d・第352便e・第351便c・第351便e・第348便h・第350便b・第347便h・第312便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に galdisk-352f・provisional-352b・refaxis-352c・precsense-352d・sunrecv-352e〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   仮の値を使うので正本の最上位に provisional: true と使った鍵の一覧。1 プロセス。正本は第338便c の settleRun で書く。所要は第352便h の枝の実測 2 s
  S('venusbal-352h', 'node tests/exp-w352h-venusbal.mjs', ['tests/out/venusbal-352h.json'], 2, { secSource: 'w352h-branch', node: true,
    after: ['galdisk-352f', 'provisional-352b', 'refaxis-352c', 'precsense-352d', 'sunrecv-352e'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/venusbal-352h.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便h: 零試験 12/表 3 16 行/表 4 3 軸/表 5 33 行 + r* 3/表 6 8 惑星 × 4/表 7 源 3 × 成分 2/表 8 自転周期 5(仮・未照合)/表 9 3' }),
  // ==== 第352便h の塊(ここまで)====
  // ==== 第352便i の塊(ここから)====
  // ---- 第352便i(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R446):
  //   **「安定した歳差運動」の判定 —— 判定の量 3 つ(半頂角の 1 周あたりの変化・位相の 1 周あたりの進み・戻りの率)・一定の合成の軸の閉じた形・合成の軸が回るときの止まる向きと戻りの率**
  //   (段 stableprec-352i —— 正本 tests/out/stableprec-352i.json・lib tests/lib-w352i-stableprec.mjs —— 第351便d・第351便g・第352便d・第352便c・第347便e・第318便d・第330便a の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に galdisk-352f〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便i の枝の実測 2 s
  S('stableprec-352i', 'node tests/exp-w352i-stableprec.mjs', ['tests/out/stableprec-352i.json'], 2, { secSource: 'w352i-branch', node: true,
    after: ['galdisk-352f'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/stableprec-352i.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便i: 零試験 12/表 1 324 行/表 2 504 行/候補 288 行 + (a) 8/逆に解く 48 組/読み 3/逆行 12' }),
  // ==== 第352便i の塊(ここまで)====
  // ==== 第352便j の塊(ここから)====
  // ---- 第352便j(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R447):
  //   **主の表 —— 天体 16 組 + 太陽 × 背景の向き (N+)(G−) × 基準軸 L・eq × 歳差の向き (g2−)(g2+) × 背景の大きさ (uV)(uMin)・倍率 1・(仮) × 成分 (S)(MS) の格子・推奨と次点の差の表・仮の比べる数との並べ(仮・未照合)**
  //   (段 maintable-352j —— 正本 tests/out/maintable-352j.json・lib tests/lib-w352j-maintable.mjs —— 第352便b〜e・第351便c〜f・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に galdisk-352f〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便j の枝の実測 1.5 s
  S('maintable-352j', 'node tests/exp-w352j-maintable.mjs', ['tests/out/maintable-352j.json'], 2, { secSource: 'w352j-branch', node: true,
    after: ['galdisk-352f'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/maintable-352j.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便j: 零試験 12/格子 17 × 4 × 2 × 4 × 2/推奨の組と次点 4/差の表/仮の比べる数との並べ 192 行/8 惑星の傾き 16/衛星 20' }),
  // ==== 第352便j の塊(ここまで)====
  // ==== 第352便k の塊(ここから)====
  // ---- 第352便k(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R448):
  //   **太陽の自転の分 (S) の強さと符号のノブ —— 源の回転の形 × 源の半径の置き方の (S)・金星の条件が決める「背景の倍率 ÷ k」・そのときの率と時間・受け手の半径の置き方 c_R との入り方**
  //   (段 spinform-352k —— 正本 tests/out/spinform-352k.json・lib tests/lib-w352k-spinform.mjs —— 第348便h・第350便b・第350便e・第351便c・第352便b・第352便c・第352便d ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に galdisk-352f〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。仮の値(第352便b)を使う —— 正本の最上位に provisional と鍵の一覧。所要は第352便k の枝の実測 4 s
  S('spinform-352k', 'node tests/exp-w352k-spinform.mjs', ['tests/out/spinform-352k.json'], 4, { secSource: 'w352k-branch', node: true,
    after: ['galdisk-352f'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 4 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/spinform-352k.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便k: 零試験 10/表 1 8 惑星 × 形 9 × 源の半径 5/距離のべき 45/q の走査 5 × 45/表 2 45/表 3 135/表 4 20' }),
  // ==== 第352便k の塊(ここまで)====
  // ==== 第352便l の塊(ここから)====
  // ---- 第352便l(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R449):
  //   **太陽の自転軸の傾きを作る作用の候補 —— 2 つの軸の步・候補 (b) 輪と自転軸が別々に応える・(c) 銀河の円盤の模型・(d) 上下の運動で替わる分(仮の値)・向きとまとめ**
  //   (段 suntilt-352l —— 正本 tests/out/suntilt-352l.json・lib tests/lib-w352l-suntilt.mjs —— 第351便d・第351便j・第350便g・第352便b〜f・第348便h・第350便b・第348便c・第312便a・第347便e・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に galdisk-352f〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便l の枝の実測 2 s
  S('suntilt-352l', 'node tests/exp-w352l-suntilt.mjs', ['tests/out/suntilt-352l.json'], 2, { secSource: 'w352l-branch', node: true,
    after: ['galdisk-352f'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/suntilt-352l.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便l: 零試験 13/輪の平均 4/候補 (b) 36 + 今の角 24/候補 (c) 6/候補 (d) 16(仮の値)/向き 3/まとめ 16' }),
  // ==== 第352便l の塊(ここまで)====
  // ==== 第352便n の塊(ここから)====
  // ---- 第352便n(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R451):
  //   **金星 —— 打ち消しの残りの回転の下での (R3) の 2 経路の長い步(閉じた形)と行き先・倍率の振り・公転面の向きの一周・「安定した歳差」の判定の量**
  //   (段 venuslong-352n —— 正本 tests/out/venuslong-352n.json・lib tests/lib-w352n-venuslong.mjs —— 第352便c・第352便d・第352便e・第352便i・第351便c・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に suntilt-352l・refaxis-352c・precsense-352d・sunrecv-352e・stableprec-352i〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   仮の値は使わない。1 プロセス。正本は第338便c の settleRun で書く。所要は第352便n の枝の実測 3 s
  S('venuslong-352n', 'node tests/exp-w352n-venuslong.mjs', ['tests/out/venuslong-352n.json'], 3, { secSource: 'w352n-branch', node: true,
    after: ['suntilt-352l', 'refaxis-352c', 'precsense-352d', 'sunrecv-352e', 'stableprec-352i'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/venuslong-352n.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便n: 零試験 14/表 2 4 天体 × 背景 3 × f 4 × (g2±) × 読み 2/表 3 3/表 4 大きさ 2 × 背景 3 × 傾き 3 × f 4 × (g2±) × 読み 2/表 5 3 天体 × 背景 3 × 倍率 16/表 6 基準軸 2 × ψ 36/表 7 24 + 逆解き 12' }),
  // ==== 第352便n の塊(ここまで)====
  // ==== 第352便o の塊(ここから)====
  // ---- 第352便o(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R452):
  //   **(S) の源の半径を規則の半径と観測の半径の 2 列で(形 M1・q 1.2・q 0 と組にして)本便の主な表を数え直す —— 主の表・金星の 2 つの読み・倍率 1 の背景と要る k・太陽を受け手に・衛星**
  //   (段 obsradius-352o —— 正本 tests/out/obsradius-352o.json・lib tests/lib-w352o-obsradius.mjs —— 第352便k・第352便j・第352便d・第352便e・第351便e ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に suntilt-352l〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。仮の値(第352便b)を使う —— 正本の最上位に provisional と鍵の一覧。所要は第352便o の枝の実測 3 s
  S('obsradius-352o', 'node tests/exp-w352o-obsradius.mjs', ['tests/out/obsradius-352o.json'], 3, { secSource: 'w352o-branch', node: true,
    after: ['suntilt-352l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 3 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/obsradius-352o.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便o: 零試験 10/表 1 列 6 × 行 9 × 背景 2 × 基準軸 2 × 向き 2/差の表 36/表 2 18/表 3 24/表 4 6/表 5 30' }),
  // ==== 第352便o の塊(ここまで)====
  // ==== 第352便p の塊(ここから)====
  // ---- 第352便p(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R453):
  //   **公転面(輪の法線)と自転軸の共回り —— 係数の比の候補・(G−)(N+) の一緒に回る枠の止まる向き(読み A・B)・保つ作用と f の上限・輪の寄り(仮の値の列は印つき)**
  //   (段 coprec-352p —— 正本 tests/out/coprec-352p.json・lib tests/lib-w352p-coprec.mjs —— 第352便i・第352便l・第352便b〜e・第351便d・第347便e・第337便c・第330便a・第348便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に suntilt-352l〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便p の枝の実測 5 s
  S('coprec-352p', 'node tests/exp-w352p-coprec.mjs', ['tests/out/coprec-352p.json'], 5, { secSource: 'w352p-branch', node: true,
    after: ['suntilt-352l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/coprec-352p.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便p: 零試験 13/表 1 係数 18/表 2 (G−) 144/表 3 (N+) 144/表 4 保つ作用 36(仮 12)/表 5 輪の寄り 21(仮 7)' }),
  // ==== 第352便p の塊(ここまで)====
  // ==== 第352便q の塊(ここから)====
  // ---- 第352便q(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R454):
  //   **応答の係数と天体の構造 —— 要る応答の係数(比べる数 ÷ 単位の応答の率)・構造の量の式の候補 (ア)〜(エ) とべきの組の走査・背景を共通に置いたときの階数・太陽へ写した仮の列**
  //   (段 response-352q —— 正本 tests/out/response-352q.json・lib tests/lib-w352q-response.mjs —— 第352便k・第352便j・第352便d・第352便c・第352便b・第352便e・第351便k・第350便f ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に suntilt-352l〕)。**並びの診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。仮の値(第352便b)を使う —— 正本の最上位に provisional と鍵の一覧。所要は第352便q の枝の実測 2 s
  S('response-352q', 'node tests/exp-w352q-response.mjs', ['tests/out/response-352q.json'], 2, { secSource: 'w352q-branch', node: true,
    after: ['suntilt-352l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/response-352q.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便q: 零試験 10/表 3 80 行/表 4 112 行/表 5 10/表 7 32/表 9 40' }),
  // ==== 第352便q の塊(ここまで)====
  // ==== 第352便r の塊(ここから)====
  // ---- 第352便r(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R455): **背景の向きの項を 2 つ同時に置いた候補(比 b ÷ a の走査・同時の条件の範囲・作られる方位・揺れの窓 —— 仮の値)**
  //   (段 twobg-352r —— 正本 tests/out/twobg-352r.json・lib tests/lib-w352r-twobg.mjs —— 第352便b・c・d・e・j・k・l・第351便c・第348便c・第347便e・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に suntilt-352l〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便r の枝の実測 3 s
  S('twobg-352r', 'node tests/exp-w352r-twobg.mjs', ['tests/out/twobg-352r.json'], 3, { secSource: 'w352r-branch', node: true,
    after: ['suntilt-352l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/twobg-352r.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便r: 零試験 12/比の走査 48/同時の条件の範囲 4/作られる方位 64/揺れの窓 8(仮の値)/まとめ 12' }),
  // ==== 第352便r の塊(ここまで)====
  // ==== 第352便s の塊(ここから)====
  // ---- 第352便s(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R456):
  //   **衛星と輪を主の成分 (S) で数え直す —— 衛星の由来と潮汐ロックの 3 列・潮汐のトルクの比・イオの打ち消し・互いにロックした冥王星–カロン・土星の環と公転面の輪(源の半径 2 列)**
  //   (段 satring-352s —— 正本 tests/out/satring-352s.json・lib tests/lib-w352s-satring.mjs —— 第352便k・j・d・c・第351便f・c・d・j・第348便h・d・c・第350便b・第347便h・e・第338便d・第337便c・第312便a の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に suntilt-352l〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便s の枝の実測 2 s
  S('satring-352s', 'node tests/exp-w352s-satring.mjs', ['tests/out/satring-352s.json'], 2, { secSource: 'w352s-branch', node: true,
    after: ['suntilt-352l'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/satring-352s.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便s: 零試験 11/衛星 10 × 背景 4/トルク 8/打ち消し 48/互いの項 20 + 4/土星の環 10/公転面の輪 12' }),
  // ==== 第352便s の塊(ここまで)====
  // ==== 第352便t の塊(ここから)====
  // ---- 第352便t(原仮定者の指示(2026-11-21 —— 第145報)「論文の改訂案」・原仮定者の回答(2026-11-21 —— 第145報の回答 1)AN925・統括の検証項目 R457):
  //   **論文1 の本文の改訂の前に要る検証(docs/PAPER_PLAN.md §2 ⑧ の V1-1・V1-4・V1-3)—— geoPN だけを 1 にした写しの量・照合の表・水星の近点の一次の項の表の写し**
  //   (段 paper1prep-352t —— 正本 tests/out/paper1prep-352t.json・lib tests/lib-w352t-paper1prep.mjs)。**診断だけ**。html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま・
  //   本 5 本の宣言の写し)。入力のファイルは第344便b の正本と論文1 の日本語版の本文(読むだけ —— after に partyconv-344b)。1 プロセス。所要は第352便t の枝の実測 2 s
  // 第369便p: **履歴**(role:'history' —— 計画は常に「履歴」・走らせない)。主役の本の宣言を geoPN=1 にし、SI の G を 6.6743e-11 にした世代では、
  //   器は〈宣言 0 の本の、1 にした写し〉を作れない —— 正本は記録として凍結し、今の宣言の数は段 paper1decl-369p
  S('paper1prep-352t', 'node tests/exp-w352t-paper1prep.mjs', ['tests/out/paper1prep-352t.json'], 2, { secSource: 'w352t-branch(第369便p から履歴 —— 走らせない)', node: true, role: 'history',
    after: ['suntilt-352l', 'partyconv-344b'],
    quickVerify: false, quickVerifyWhy: '本 5 本 × geoPN 2 の走行と表の写しを全部走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/paper1prep-352t.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第352便t: 零試験 10/t1 本 5 × geoPN 0・1(受理・走る法則・既存の鍵の量)/t2 照合の表(式の出力・正典・換算の規約・リポジトリに在る観測の字句)/t3 第344便b の水星の近点の 4 列 × 6 行の写し' }),
  // ==== 第352便t の塊(ここまで)====
  // ==== 第352便u の塊(ここから)====
  // ---- 第352便u(原仮定者の整理(2026-11-11)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R458):
  //   **「潮汐力の引きずり版」の項 —— 場の勾配のテンソルの対称の部分(歪みの率)・扁平な受け手の式の候補 (T-a)(T-b)・比べる列 (T-g)・要る係数のそろい方・一様な背景の歪み**
  //   (段 tidaldrag-352u —— 正本 tests/out/tidaldrag-352u.json・lib tests/lib-w352u-tidaldrag.mjs —— 第352便q・d・c・b・第351便c・第348便h・c・第347便e・第330便a・第337便c・第312便a の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に satring-352s〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。仮の値(第352便b)を使う —— 正本の最上位に provisional と鍵の一覧。所要は第352便u の枝の実測 1 s
  S('tidaldrag-352u', 'node tests/exp-w352u-tidaldrag.mjs', ['tests/out/tidaldrag-352u.json'], 1, { secSource: 'w352u-branch', node: true,
    after: ['satring-352s'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/tidaldrag-352u.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便u: 零試験 10/歪み 33/歳差の率 30/そろい方 10 + 6/大きさ 5/背景 4' }),
  // ==== 第352便u の塊(ここまで)====
  // ==== 第352便v の塊(ここから)====
  // ---- 第352便v(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R459):
  //   **打ち消しの点の一覧 —— 受け手と源の全部の組の x(局所の (S) と背景が同じ大きさの倍率 ÷ 金星の条件の値)と残り・x の閉じた形・背景 1 つで読む合成・打ち消しの近くの判定の量と潮汐のトルクの比(源の半径 2 列)**
  //   (段 cancelmap-352v —— 正本 tests/out/cancelmap-352v.json・lib tests/lib-w352v-cancelmap.mjs —— 第352便k・d・c・e・i・第351便f・c・d・第347便e の lib を import して呼ぶ〔仮の値の lib に閉包で届かない〕。
  //   入力のファイルは無い〔順序だけ after に satring-352s〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便v の枝の実測 2 s
  S('cancelmap-352v', 'node tests/exp-w352v-cancelmap.mjs', ['tests/out/cancelmap-352v.json'], 2, { secSource: 'w352v-branch', node: true,
    after: ['satring-352s'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/cancelmap-352v.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便v: 零試験 10/打ち消しの点 136/閉じた形 34/背景 1 つ 34 × 4/打ち消しの近く 32' }),
  // ==== 第352便v の塊(ここまで)====
  // ==== 第352便w の塊(ここから)====
  // ---- 第352便w(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R460):
  //   **「初めの角が保たれている」の読みの制約 —— 傾きを保つ f の上限・公転面の側の f_輪 の下限・円錐の傾きの揺れ・位相ごとの步・金星の公転面が回るときの行き先**
  //   (段 keepcone-352w —— 正本 tests/out/keepcone-352w.json・lib tests/lib-w352w-keepcone.mjs —— 第352便p・o・n・k・i・d・c・b・第351便c・d・第348便h・第350便b・第347便h・e・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に satring-352s〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便w の枝の実測 41 s
  S('keepcone-352w', 'node tests/exp-w352w-keepcone.mjs', ['tests/out/keepcone-352w.json'], 41, { secSource: 'w352w-branch', node: true,
    after: ['satring-352s'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/keepcone-352w.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便w: 零試験 10/f の上限と f_輪 の下限 264 + 倍率の走査 12/円錐 192/位相ごとの步 288/金星の公転面 2 + 20(仮の値の列は印つき)' }),
  // ==== 第352便w の塊(ここまで)====
  // ==== 第352便x の塊(ここから)====
  // ---- 第352便x(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R461): **太陽の傾きを作る候補の続き(公転面も動く組で、いまの角といまの方位に同時に届く組の走査・係数の比の候補・8 惑星の公転面・まとめ・黄道の極の比べる列 —— 仮の値)**
  //   (段 sunorigin-352x —— 正本 tests/out/sunorigin-352x.json・lib tests/lib-w352x-sunorigin.mjs —— 第352便b・c・l・p・r・第351便d・第347便e・第337便c の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に satring-352s〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便x の枝の実測 43 s
  S('sunorigin-352x', 'node tests/exp-w352x-sunorigin.mjs', ['tests/out/sunorigin-352x.json'], 43, { secSource: 'w352x-branch', node: true,
    after: ['satring-352s'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/sunorigin-352x.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便x: 零試験 13/届く組の走査 280 行(f 11 点ずつ)/読み B の f の窓 24/係数の比の候補 9/公転面 36/まとめ 26/黄道の極 4(仮の値)' }),
  // ==== 第352便x の塊(ここまで)====
  // ==== 第352便y の塊(ここから)====
  // ---- 第352便y(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R462): **背景軸引きずりの大きさの窓(条件の一覧・前提の組ごとの窓・重力の側の列の入力の感度・離心率のある軌道の (M) の歪みの平均 —— 仮の値の行は印つき)**
  //   (段 bgwindow-352y —— 正本 tests/out/bgwindow-352y.json・lib tests/lib-w352y-bgwindow.mjs —— 第352便b・c・d・e・l・o・p・q・u・w・第351便d・第348便h・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sunorigin-352x〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便y の枝の実測 6 s
  S('bgwindow-352y', 'node tests/exp-w352y-bgwindow.mjs', ['tests/out/bgwindow-352y.json'], 6, { secSource: 'w352y-branch', node: true,
    after: ['sunorigin-352x'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bgwindow-352y.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便y: 零試験 13/条件 18/窓 48 + f の境 8/感度 3/離心率 8 × 5' }),
  // ==== 第352便y の塊(ここまで)====
  // ==== 第352便za の塊(ここから)====
  // ---- 第352便za(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R463): **主の成分を (S) に替えたときの帰結の一覧(内部熱と供給・慣性回転・題ごとのまとめ・k を金星の条件で置いたとき)**
  //   (段 sconseq-352za —— 正本 tests/out/sconseq-352za.json・lib tests/lib-w352za-sconseq.mjs —— 第352便k・s・d・c・e・第351便g・f・c・第350便d ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sunorigin-352x〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第352便za の枝の実測 1 s
  S('sconseq-352za', 'node tests/exp-w352za-sconseq.mjs', ['tests/out/sconseq-352za.json'], 2, { secSource: 'w352za-branch', node: true,
    after: ['sunorigin-352x'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/sconseq-352za.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第352便za: 零試験 14/内部熱と供給 84/慣性回転 63/題ごとのまとめ 162/k を金星の条件で置いたとき 81' }),
  // ==== 第352便za の塊(ここまで)====
  // ==== 第353便b の塊(ここから)====
  // ---- 第353便b(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R466): **主の列の表(8 惑星と太陽 × 背景の倍率の格子 —— 合成の向き・円錐・回る向き (g2−)・率)**
  //   (段 maincol-353b —— 正本 tests/out/maincol-353b.json・lib tests/lib-w353b-maincol.mjs —— 第352便k・d・c・e・w・j・b の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く(仮の値の印つき)。所要は第353便b の枝の実測 1 s
  S('maincol-353b', 'node tests/exp-w353b-maincol.mjs', ['tests/out/maincol-353b.json'], 2, { secSource: 'w353b-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/maincol-353b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便b: 零試験 13/主の表 54/回る向きのまとめ 9 + 仮の値の並べ 6/u への依存 9/cR への依存 8' }),
  // ==== 第353便b の塊(ここまで)====
  // ==== 第353便c の塊(ここから)====
  // ---- 第353便c(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R467): **受け手の半径 = 観測半径 × 構造の係数 —— 入れ方の候補 3 つ((P-場)・(P-応)・(P-平))と金星・イオの打ち消し・主の表への影響・応答の率の倍**
  //   (段 recvradius-353c —— 正本 tests/out/recvradius-353c.json・lib tests/lib-w353c-recvradius.mjs —— 第352便k・c・d・第351便k ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便c の枝の実測 17 s
  S('recvradius-353c', 'node tests/exp-w353c-recvradius.mjs', ['tests/out/recvradius-353c.json'], 18, { secSource: 'w353c-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/recvradius-353c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便c: 零試験 8/金星 42 + 帯 12/受け手 15 + イオ 29/主の表 120 + 動き始め 24/率の倍 11' }),
  // ==== 第353便c の塊(ここまで)====
  // ==== 第353便d の塊(ここから)====
  // ---- 第353便d(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R468): **源(引きずる側)の扁平率を (S) に入れる式の候補 (O0)〜(O3)(遠い場・近い場・金星とイオの打ち消し・四重極の項の半径)**
  //   (段 srcoblate-353d —— 正本 tests/out/srcoblate-353d.json・lib tests/lib-w353d-srcoblate.mjs —— 第352便k・s・c・d・第351便c・j・第348便h・c・d・第334便a・第330便a ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便d の枝の実測 3 s
  S('srcoblate-353d', 'node tests/exp-w353d-srcoblate.mjs', ['tests/out/srcoblate-353d.json'], 4, { secSource: 'w353d-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/srcoblate-353d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便d: 零試験 9/遠い場 8/近い場 12/打ち消し 9/範囲 301 点/半径 5' }),
  // ==== 第353便d の塊(ここまで)====
  // ==== 第353便e の塊(ここから)====
  // ---- 第353便e(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R469): **注目の列 u = 0.98(背景の向きは (N+) のまま大きさだけ 0.98 —— 傾きを保つ寄る割合の上限・向きと大きさを分ける表・金星の条件と 0.98 の副作用)**
  //   (段 focus098-353e —— 正本 tests/out/focus098-353e.json・lib tests/lib-w353e-focus098.mjs —— 第352便w・y・za・c・d・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便e の枝の実測 1 s
  S('focus098-353e', 'node tests/exp-w353e-focus098.mjs', ['tests/out/focus098-353e.json'], 2, { secSource: 'w353e-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/focus098-353e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便e: 零試験 11/0.98 を (N+) に置いた列 36 + 最小 4 + 上端 6/向きと大きさを分ける表 8 × 2 × 9/金星の条件と 0.98 18 + 18' }),
  // ==== 第353便e の塊(ここまで)====
  // ==== 第353便f の塊(ここから)====
  // ---- 第353便f(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R470): **歳差の率を符号つきで同じ極へ足す(重力の側の列〔比べる列〕+ 主の列の軸引きずり)・応答の係数の上限・極の取り方・予告**
  //   (段 ratesum-353f —— 正本 tests/out/ratesum-353f.json・lib tests/lib-w353f-ratesum.mjs —— 第352便u・y・q・d・c・k・b・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便f の枝の実測 1 s
  S('ratesum-353f', 'node tests/exp-w353f-ratesum.mjs', ['tests/out/ratesum-353f.json'], 2, { secSource: 'w353f-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ratesum-353f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便f: 零試験 11/符号つきの率 24/上限 24 + 比 24/極 15/予告 9' }),
  // ==== 第353便f の塊(ここまで)====
  // ==== 第353便g の塊(ここから)====
  // ---- 第353便g(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R471): **「金星の自転がロックした状態」の判定の量の候補と、地球の影響の大きさ**
  //   (段 venuslock-353g —— 正本 tests/out/venuslock-353g.json・lib tests/lib-w353g-venuslock.mjs —— 第352便k・c・d・h・u・b・第351便c・第337便c ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。仮の値の lib を使う(正本の最上位に印)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便g の枝の実測 16 s
  S('venuslock-353g', 'node tests/exp-w353g-venuslock.mjs', ['tests/out/venuslock-353g.json'], 16, { secSource: 'w353g-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/venuslock-353g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便g: 零試験 10/残りの列 6/大きさの比べ 11/共鳴の幅 3 + 捕まる範囲 18/釣り合いが外れたとき 2' }),
  // ==== 第353便g の塊(ここまで)====
  // ==== 第353便h の塊(ここから)====
  // ---- 第353便h(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R472): **土星の環を円盤引きずりの側で(環の区分 5 × 傾き 5 × 列 6 の率 ÷ 物差し・第352便za の題の切り分け)**
  //   (段 ringdisk-353h —— 正本 tests/out/ringdisk-353h.json・lib tests/lib-w353h-ringdisk.mjs —— 第352便s・k・c・za・第351便j・第350便g・第348便d・c・第338便d・第312便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは 🛟 の正本 tests/out/rotvert-w339a.json〔読むだけ —— 第351便j と同じ〕・順序 after に sconseq-352za・ringstep-351j)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便h の枝の実測 1 s
  S('ringdisk-353h', 'node tests/exp-w353h-ringdisk.mjs', ['tests/out/ringdisk-353h.json'], 2, { secSource: 'w353h-branch', node: true,
    after: ['sconseq-352za', 'ringstep-351j'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は 🛟 の正本 1 本)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ringdisk-353h.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第353便h: 零試験 9/🛟 の率 1/環の区分 5 × 傾き 5 × 列 6/題の切り分け 9' }),
  // ==== 第353便h の塊(ここまで)====
  // ==== 第353便j の塊(ここから)====
  // ---- 第353便j(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R474): **金星の条件と注目の列 u = 0.98 を同時に置く道(k × c_R の組 8 つ・受け手 12 の副作用・題 3・金星とイオ)**
  //   (段 venus098-353j —— 正本 tests/out/venus098-353j.json・lib tests/lib-w353j-venus098.mjs —— 第353便b・c・d・e・第352便w・za・d・k・j・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringdisk-353h)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。仮の値の lib に届く(正本の最上位に provisional: true)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便j の枝の実測 2 s
  S('venus098-353j', 'node tests/exp-w353j-venus098.mjs', ['tests/out/venus098-353j.json'], 4, { secSource: 'w353j-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/venus098-353j.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便j: 零試験 11/組 8 × 受け手 12/題 3/金星とイオ 8' }),
  // ==== 第353便j の塊(ここまで)====
  // ==== 第353便k の塊(ここから)====
  // ---- 第353便k(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R475): **回答の基準で作った円盤引きずりの側の輪の場(土星の環 5 区分 × 置き方の組 9・受け手の自分の重みの格子・公転面の集まり)**
  //   (段 ringstd-353k —— 正本 tests/out/ringstd-353k.json・lib tests/lib-w353k-ringstd.mjs —— 第353便h・d・c・第352便s・k・za・c・第351便j・c ほかの lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringdisk-353h・srcoblate-353d・recvradius-353c)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便k の枝の実測 1 s
  S('ringstd-353k', 'node tests/exp-w353k-ringstd.mjs', ['tests/out/ringstd-353k.json'], 2, { secSource: 'w353k-branch', node: true,
    after: ['ringdisk-353h', 'srcoblate-353d', 'recvradius-353c'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ringstd-353k.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便k: 零試験 9/環の区分 5 × 置き方の組 9/受け手の自分の重み 16/公転面 8 惑星 × 6' }),
  // ==== 第353便k の塊(ここまで)====
  // ==== 第353便l の塊(ここから)====
  // ---- 第353便l(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R476): **「金星は、自転に地球の影響が出るほどに釣り合っている」を DFM の側で(地球を源にした項の置き方の走査・(L2) を全部の受け手で)**
  //   (段 earthonvenus-353l —— 正本 tests/out/earthonvenus-353l.json・lib tests/lib-w353l-earthonvenus.mjs —— 第353便g・c・d・第352便h・k・v・c・d・第351便c ほかの lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に venuslock-353g〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。第353便g の lib を通して仮の値の lib に届く(正本の最上位に印)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便l の枝の実測 1 s
  S('earthonvenus-353l', 'node tests/exp-w353l-earthonvenus.mjs', ['tests/out/earthonvenus-353l.json'], 2, { secSource: 'w353l-branch', node: true,
    after: ['venuslock-353g'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/earthonvenus-353l.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便l: 零試験 10/(E-S) ÷ 残り の走査 10 × 6/成分 × 位相 3 × 4/内合の前後 12/会合の平均 4/(L2) 14 × 4/内合の角 6 × 5' }),
  // ==== 第353便l の塊(ここまで)====
  // ==== 第353便m の塊(ここから)====
  // ---- 第353便m(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R477): **歳差の率の残りの符号(地球の残りが重力の列の入力と定義の幅で替わるか・金星の極 × ŝ の向き × 仮の値の回る向き・要る応答の係数の並び)**
  //   (段 residsign-353m —— 正本 tests/out/residsign-353m.json・lib tests/lib-w353m-residsign.mjs —— 第353便f・c・第352便u・y・q・d・c・b・第348便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に ringdisk-353h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便m の枝の実測 1 s
  S('residsign-353m', 'node tests/exp-w353m-residsign.mjs', ['tests/out/residsign-353m.json'], 2, { secSource: 'w353m-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/residsign-353m.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便m: 零試験 10/地球の残り 12/交点 12/金星 20/要る c 10' }),
  // ==== 第353便m の塊(ここまで)====
  // ==== 第353便n の塊(ここから)====
  // ---- 第353便n(原仮定者の回答(2026-11-25 —— 第151報)AN1046・統括の検証項目 R478): **注目の列 u = 0.98 での「見ている時間の間は変わらない」(見ている時間 5 × 受け手 9 × 寄る割合 3 の傾きの揺れ・
  //   達する時間・重力の側の歳差との 2 つの軸の合成・応答の側の構造の係数を入れた率)**
  //   (段 watch098-353n —— 正本 tests/out/watch098-353n.json・lib tests/lib-w353n-watch098.mjs —— 第353便e・b・c・第352便w・l・i・c・b・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に sconseq-352za〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便n の枝の実測 3 s
  S('watch098-353n', 'node tests/exp-w353n-watch098.mjs', ['tests/out/watch098-353n.json'], 4, { secSource: 'w353n-branch', node: true,
    after: ['sconseq-352za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/watch098-353n.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便n: 零試験 10/見ている時間 5 × 受け手 9 × f 3/変わらないと言える時間の幅 27/2 つの軸 12/応答の側の率の倍 18' }),
  // ==== 第353便n の塊(ここまで)====
  // ==== 第353便o の塊(ここから)====
  // ---- 第353便o(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R479): **太陽の自転軸の傾きを「作る」話と、いまの円錐の読みを分ける(主の列 (N+)・(g2−) の届きと比べる列)**
  //   (段 suntiltmain-353o —— 正本 tests/out/suntiltmain-353o.json・lib tests/lib-w353o-suntiltmain.mjs —— 第352便l・x・r・w・c・第353便e・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に ringdisk-353h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便o の枝の実測 12 s
  S('suntiltmain-353o', 'node tests/exp-w353o-suntiltmain.mjs', ['tests/out/suntiltmain-353o.json'], 12, { secSource: 'w353o-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/suntiltmain-353o.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便o: 零試験 10/主の列 6 + ずれ 3 + 黄道の欄 1/比べる列 56 + 帯 12/分ける表 8 + 窓 12' }),
  // ==== 第353便o の塊(ここまで)====
  // ==== 第353便p の塊(ここから)====
  // ---- 第353便p(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R480): **打ち消しの点の一覧を、源の扁平率((O2b) の σ)と受け手の半径の係数((P-場) の c_R)で数え直す(17 組 × 置き方 7・イオと金星の格子 70 点・衛星の自分の重み)**
  //   (段 cancelstd-353p —— 正本 tests/out/cancelstd-353p.json・lib tests/lib-w353p-cancelstd.mjs —— 第353便d・c・第352便v・k・e・c・d・第351便c・第348便h・c・第350便b・第347便h・e・第312便a・第334便a の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringdisk-353h)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便p の枝の実測 2 s
  S('cancelstd-353p', 'node tests/exp-w353p-cancelstd.mjs', ['tests/out/cancelstd-353p.json'], 2, { secSource: 'w353p-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/cancelstd-353p.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便p: 零試験 9/17 組 × 置き方 7/イオと金星の格子 70/衛星の自分の重み 5 + 実在の組 3' }),
  // ==== 第353便p の塊(ここまで)====
  // ==== 第353便q の塊(ここから)====
  // ---- 第353便q(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R481): **1 つの換算の係数で全部の題を並べる(組 6 の金星の k × 題 11 の値 ÷ 物差し・環の要る k ÷ 金星の k・食い違う題)**
  //   (段 onek-353q —— 正本 tests/out/onek-353q.json・lib tests/lib-w353q-onek.mjs —— 第353便j・k・h・c・d・f・m・e・第352便w・za・d・k・第351便d・c・f・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に venus098-353j・ringstd-353k・residsign-353m)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便q の枝の実測 2 s
  S('onek-353q', 'node tests/exp-w353q-onek.mjs', ['tests/out/onek-353q.json'], 2, { secSource: 'w353q-branch', node: true,
    after: ['venus098-353j', 'ringstd-353k', 'residsign-353m'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/onek-353q.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便q: 零試験 12/組 6 の k × 題 11/環の要る k ÷ 金星の k(区分 5 × 作り 2 × 当て方 2)/食い違う題' }),
  // ==== 第353便q の塊(ここまで)====
  // ==== 第353便r の塊(ここから)====
  // ---- 第353便r(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R482): **歳差の率の残りを軸引きずりで読む列(要る応答の係数の区間・地球と火星の重なり・共通の値 c × u の帰結・基準の列の置き方ごとの余地)**
  //   (段 residfit-353r —— 正本 tests/out/residfit-353r.json・lib tests/lib-w353r-residfit.mjs —— 第353便m・f・e・c・第352便q・y・u・c・b・第299便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に ringdisk-353h〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便r の枝の実測 1 s
  S('residfit-353r', 'node tests/exp-w353r-residfit.mjs', ['tests/out/residfit-353r.json'], 2, { secSource: 'w353r-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/residfit-353r.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便r: 零試験 9/要る c の区間 20/重なり 24/共通の値 6/式の候補 8/基準の列 6' }),
  // ==== 第353便r の塊(ここまで)====
  // ==== 第353便s の塊(ここから)====
  // ---- 第353便s(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R483): **源(引きずる側)の半径を規則の半径と観測の半径の間で振る(第352便k の srcRadius の t)——
  //   4 つの題(土星の環・0.98 の金星・イオ・地球の項)で量が 1 になる t・源ごとの t と源の量の式の候補・金星の φ は t で動くか**
  //   (段 srcinterp-353s —— 正本 tests/out/srcinterp-353s.json・lib tests/lib-w353s-srcinterp.mjs —— 第353便k・d・l・j・第352便k・s・c・d・第351便j・c・第348便h・d・c・第338便d・第312便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringstd-353k・earthonvenus-353l・venus098-353j)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。
  //   正本は第338便c の settleRun で書く(lib の閉包に仮の値の lib が入る —— 最上位に provisional の印)。所要は第353便s の枝の実測 2 s
  S('srcinterp-353s', 'node tests/exp-w353s-srcinterp.mjs', ['tests/out/srcinterp-353s.json'], 2, { secSource: 'w353s-branch', node: true,
    after: ['ringstd-353k', 'earthonvenus-353l', 'venus098-353j'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/srcinterp-353s.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便s: 零試験 9/題ごとの t 14 行/源 4 と候補 3/金星の φ 5 列 × t 11・イオの φ' }),
  // ==== 第353便s の塊(ここまで)====
  // ==== 第353便t の塊(ここから)====
  // ---- 第353便t(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R484): **「金星で釣り合う」を選び出す量の候補 —— 背景の大きさに依らない向きの一致 2 sin(φ/2) の順位の頑健さ(置き方の組 180)・φ を決める幾何(閉じた形と n★)・相対の運動の分を入れたとき**
  //   (段 dirmatch-353t —— 正本 tests/out/dirmatch-353t.json・lib tests/lib-w353t-dirmatch.mjs —— 第353便l・c・d・p・第352便h・k・c・第351便c・j・第348便h・c・第350便b・第347便h・e・第337便c・第334便a・第312便a の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に cancelstd-353p)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。第353便l の lib を通して仮の値の lib に届く(正本の最上位に印)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便t の枝の実測 8 s
  S('dirmatch-353t', 'node tests/exp-w353t-dirmatch.mjs', ['tests/out/dirmatch-353t.json'], 10, { secSource: 'w353t-branch', node: true,
    after: ['cancelstd-353p'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/dirmatch-353t.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便t: 零試験 8/置き方の組 180/14 の受け手 × 列 7/c_R の上端 6/8 惑星の幾何/公転の法線を回す 3/基準軸の定義 11/成分 × 背景の向き 6 + 8' }),
  // ==== 第353便t の塊(ここまで)====
  // ==== 第353便u の塊(ここから)====
  // ---- 第353便u(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R485): **注目の列 u = 0.98 で金星を打ち消す換算の係数 k を置いたときの、局所の項が背景に並ぶ受け手(水星・地球・火星・月・イオ)の状態 ——
  //   受け手 5 × 組 9 の円錐・回る向き・f の上限・傾きの揺れ/観測の当たり所との並べ(仮の値は印つき)/並びを決める量(8 惑星 × 組 9)**
  //   (段 nearrecv-353u —— 正本 tests/out/nearrecv-353u.json・lib tests/lib-w353u-nearrecv.mjs —— 第353便j・e・n・f・m・c・第352便w・d・k・q・第351便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い〔順序だけ after に venus098-353j〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。仮の値の lib に届く(正本の最上位に provisional: true)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便u の枝の実測 3 s
  S('nearrecv-353u', 'node tests/exp-w353u-nearrecv.mjs', ['tests/out/nearrecv-353u.json'], 4, { secSource: 'w353u-branch', node: true,
    after: ['venus098-353j'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/nearrecv-353u.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便u: 零試験 12/受け手 5 × 組 9/観測の当たり所 2 × 9 + 3 × 9/並び 8 惑星 × 組 9' }),
  // ==== 第353便u の塊(ここまで)====
  // ==== 第353便v の塊(ここから)====
  // ---- 第353便v(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R486): **受け手ごとの構造の係数 —— c_R = r × c_R★ の r の走査(17 組の x・金星とイオと月・0.98 の列の副作用・c_R★ の閉じた形)**
  //   (段 recvscale-353v —— 正本 tests/out/recvscale-353v.json・lib tests/lib-w353v-recvscale.mjs —— 第353便p・j・c・第352便v・k・第348便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に cancelstd-353p)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。
  //   呼ぶ lib(第353便j)の閉包に仮の値の lib が入る —— 正本の最上位に provisional: true と鍵の一覧。所要は第353便v の枝の実測 8 s
  S('recvscale-353v', 'node tests/exp-w353v-recvscale.mjs', ['tests/out/recvscale-353v.json'], 8, { secSource: 'w353v-branch', node: true,
    after: ['cancelstd-353p'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/recvscale-353v.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便v: 零試験 8/表 1 σ 2 × r 9/走査 181 × 2/r → 0 の極限 16 組/表 2 0.98 の r 9 × 受け手 6・水星の下限/表 3 c_R★ 12' }),
  // ==== 第353便v の塊(ここまで)====
  // ==== 第353便w の塊(ここから)====
  // ---- 第353便w(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R487): **形成の段階の題の入口 —— 背景が時間で替わる模型で、太陽の傾きを「作る段」と「保つ段」を 1 本の時間の列でつなぐノブの走査の表**
  //   (段 formstage-353w —— 正本 tests/out/formstage-353w.json・lib tests/lib-w353w-formstage.mjs —— 第353便o・第352便x・r・l・c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringdisk-353h)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便w の枝の実測 109 s(settleRun で 3 回 —— 札の待ちを除く)
  S('formstage-353w', 'node tests/exp-w353w-formstage.mjs', ['tests/out/formstage-353w.json'], 110, { secSource: 'w353w-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/formstage-353w.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便w: 零試験 8/主の式 (g2−) 4800 組 + 幅 240 + 第353便o の読み A の組 36/残る角 52 + 条件 4/比べる式 (g2+) 576 + 第353便o の読み B の組 144' }),
  // ==== 第353便w の塊(ここまで)====
  // ==== 第353便x の塊(ここから)====
  // ---- 第353便x(原仮定者の回答(2026-11-25 —— 第151報)AN1046・AN1052・統括の検証項目 R488): **2 つの軸(重力の側の歳差 —— 比べる列 —— と軸引きずりの歳差)を金星・天王星・火星ほかで・
  //   公転面が背景に応える係数の比 c_輪 ÷ c を振る表(天体 6 × 率の列 3 × 向き 2/c_輪 ÷ c 11/帯 36/見ている時間 3 × 受け手 9)**
  //   (段 twoaxis-353x —— 正本 tests/out/twoaxis-353x.json・lib tests/lib-w353x-twoaxis.mjs —— 第353便n・f・m・e・第352便u・w・l・i・c・b・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringdisk-353h)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便x の枝の実測 32 s
  S('twoaxis-353x', 'node tests/exp-w353x-twoaxis.mjs', ['tests/out/twoaxis-353x.json'], 32, { secSource: 'w353x-branch', node: true,
    after: ['ringdisk-353h'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/twoaxis-353x.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便x: 零試験 10/2 つの軸 20/c_輪 ÷ c 66/帯 36/見ている時間 27' }),
  // ==== 第353便x の塊(ここまで)====
  // ==== 第353便y の塊(ここから)====
  // ---- 第353便y(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R489): **土星の環の「受け手の重み」—— 輪の周りの粒子の重み(面密度)を場の分母に足す形・受け手の読み 3 つ・公転面の集まりを内側の惑星と巨大な惑星に分けて**
  //   (段 ringsurf-353y —— 正本 tests/out/ringsurf-353y.json・lib tests/lib-w353y-ringsurf.mjs —— 第353便k・d・h・第352便s・k・za・c・第351便j・c・第348便h・d・c・第338便d・第312便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に ringstd-353k)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便y の枝の実測 2 s
  S('ringsurf-353y', 'node tests/exp-w353y-ringsurf.mjs', ['tests/out/ringsurf-353y.json'], 2, { secSource: 'w353y-branch', node: true,
    after: ['ringstd-353k'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ringsurf-353y.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便y: 零試験 10/区分 5 × 面密度 11 × 読みと作り 3/受け手の読み 3/公転面 8 惑星 × 基準軸 2' }),
  // ==== 第353便y の塊(ここまで)====
  // ==== 第353便z の塊(ここから)====
  // ---- 第353便z(原仮定者の回答(2026-11-25 —— 第151報)AN1045・AN1039・統括の検証項目 R490): **源の扁平率の入れ方を冪の指数 n で振る(イオ ← 木星の n★ と入力の幅・読み替えの候補の n・同じ n をほかの題に)**
  //   (段 obpower-353z —— 正本 tests/out/obpower-353z.json・lib tests/lib-w353z-obpower.mjs —— 第353便p・d・k・第352便v・k・第351便c・第348便h・c・第312便a・第334便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に cancelstd-353p)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便z の枝の実測 1 s
  S('obpower-353z', 'node tests/exp-w353z-obpower.mjs', ['tests/out/obpower-353z.json'], 1, { secSource: 'w353z-branch', node: true,
    after: ['cancelstd-353p'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/obpower-353z.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便z: 零試験 9/n の走査 9・入力の幅 7・置き方 7/冪 4 と読み替えの候補 11/衛星 5・環 3・公転面・金星・0.98 の列' }),
  // ==== 第353便z の塊(ここまで)====
  // ==== 第353便za の塊(ここから)====
  // ---- 第353便za(原仮定者の回答(2026-11-25 —— 第151報)AN1046・統括の検証項目 R491): **換算の係数 k を置いた列の傾きの題を見ている時間の物差しで読み直す(窓 4 × 受け手 7 × 組 9・2 つの軸・寄る割合の窓・1 枚のまとめ)**
  //   (段 ktilt-353za —— 正本 tests/out/ktilt-353za.json・lib tests/lib-w353za-ktilt.mjs —— 第353便u・n・x・b・e・第352便w・l・i・第351便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に nearrecv-353u・twoaxis-353x)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便za の枝の実測 9 s
  S('ktilt-353za', 'node tests/exp-w353za-ktilt.mjs', ['tests/out/ktilt-353za.json'], 9, { secSource: 'w353za-branch', node: true,
    after: ['nearrecv-353u', 'twoaxis-353x'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ktilt-353za.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便za: 零試験 12/窓 4 × 受け手 7 × 組 9/2 つの軸(地球・火星 —— 仮の値は印)/寄る割合の窓 6 × 9/1 枚のまとめ 4 × 3' }),
  // ==== 第353便za の塊(ここまで)====
  // ==== 第353便zb の塊(ここから)====
  // ---- 第353便zb(原仮定者の回答(2026-11-25 —— 第151報)AN1045・AN1039・統括の検証項目 R492): **構造の係数を質量 ÷ 観測半径に比例させる置き方(c_R = C0 × 質量 ÷ 観測半径 —— 17 組の x・3 つの置き方の比べ・頭打ち・題 × (C0, k) の線・c_R の読み)**
  //   (段 massradius-353zb —— 正本 tests/out/massradius-353zb.json・lib tests/lib-w353zb-massradius.mjs —— 第353便p・v・q・k・c・第352便v・k・第348便h・c・第312便a・第334便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に cancelstd-353p・recvscale-353v・onek-353q)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。
  //   呼ぶ lib(第353便q・v)の閉包に仮の値の lib が入る —— 正本の最上位に provisional: true と鍵の一覧。所要は第353便zb の枝の実測 10 s
  S('massradius-353zb', 'node tests/exp-w353zb-massradius.mjs', ['tests/out/massradius-353zb.json'], 10, { secSource: 'w353zb-branch', node: true,
    after: ['cancelstd-353p', 'recvscale-353v', 'onek-353q'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/massradius-353zb.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zb: 零試験 7/表 1 σ 2 × C0 9 の 17 組/3 つの置き方の比べ 9/頭打ち 10 + 衛星 4 + 環 3 × 粒子 4/題 11 × C0 9/c_R の読み 16 + 粒子 4' }),
  // ==== 第353便zb の塊(ここまで)====
  // ==== 第353便zc の塊(ここから)====
  // ---- 第353便zc(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R493): **向きの一致の幾何 —— 金星の公転の法線は基準軸から太陽の自転軸へ 1/3 の所(n★)の近く: 法線の並び・1/3 の由来・太陽の円錐の位相と交点の百分位と時間の窓・受け手の半径の置き方と衛星の道の面**
  //   (段 dirgeo-353zc —— 正本 tests/out/dirgeo-353zc.json・lib tests/lib-w353zc-dirgeo.mjs —— 第353便t・v・第352便h・k・c・第351便c・j・第348便h・c・第337便c・第334便a・第312便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に cancelstd-353p)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。第353便t・v の lib を通して仮の値の lib に届く(正本の最上位に印)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便zc の枝の実測 5 s
  S('dirgeo-353zc', 'node tests/exp-w353zc-dirgeo.mjs', ['tests/out/dirgeo-353zc.json'], 8, { secSource: 'w353zc-branch', node: true,
    after: ['cancelstd-353p'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/dirgeo-353zc.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zc: 零試験 8/法線の並び 3 × 8/1/3 の由来 3/太陽の位相 2 × 3600/交点 5 × 3600・時間 11/見込み 8 + 3/置き方 24・端 3/衛星の道 11' }),
  // ==== 第353便zc の塊(ここまで)====
  // ==== 第353便ze の塊(ここから)====
  // ---- 第353便ze(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R494): **形成の段階の題の続き —— 始めの背景が上下の揺れで回る形と、替わる幅のノブ 1 つで作る段と保つ段をつなぐ条件のノブの走査の表**
  //   (段 formwave-353ze —— 正本 tests/out/formwave-353ze.json・lib tests/lib-w353ze-formwave.mjs —— 第353便w・第352便x・r・c・b・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に obpower-353z)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便ze の枝の実測 174〜196 s(settleRun で 3 回・nice 15 で並行の枝と同時 —— 札の待ちを除く)
  S('formwave-353ze', 'node tests/exp-w353ze-formwave.mjs', ['tests/out/formwave-353ze.json'], 190, { secSource: 'w353ze-branch', node: true,
    after: ['obpower-353z'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/formwave-353ze.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便ze: 零試験 8/替わる幅 12 行 × x 12/上下の揺れ 51 列 × 24 組/方位の位相 6 × 240 組/2 つのノブの面 40 × 24 組' }),
  // ==== 第353便ze の塊(ここまで)====
  // ==== 第353便zg の塊(ここから)====
  // ---- 第353便zg(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・AN1045・AN1039・AN1034・統括の検証項目 R495): **局所の項が金星の局所の項と同じ大きさになる半径 a★(等大の半径)—— 木星・土星の衛星と環の半径と並べる・入力の幅・閉じた形・偶然の並びの見込み・a★ の内と外の合成の軸**
  //   (段 equalradius-353zg —— 正本 tests/out/equalradius-353zg.json・lib tests/lib-w353zg-equalradius.mjs —— 第353便z・p・d・第352便v・k・第351便c・第348便h・c・第338便d・第337便c・第312便a・第334便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に obpower-353z)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便zg の枝の実測 37 s
  S('equalradius-353zg', 'node tests/exp-w353zg-equalradius.mjs', ['tests/out/equalradius-353zg.json'], 40, { secSource: 'w353zg-branch', node: true,
    after: ['obpower-353z'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/equalradius-353zg.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zg: 零試験 10/a★ 2 母天体 × 扁平の倍 3 と入力の幅 6/閉じた形 10 行・ほかの母天体 4/偶然の並びの見込み/合成の軸の格子 11・構造・環の縁' }),
  // ==== 第353便zg の塊(ここまで)====
  // ==== 第353便zf の塊(ここから)====
  // ---- 第353便zf(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・「銀河由来の背景軸引きずりの大きさ」・AN1034・AN1039・AN1045・AN1046・AN1058・統括の検証項目 R496): **主の列の候補を 3 本に並べた 1 枚 —— (ア)(イ)(ウ) × 題 11 の組・(イ) を換算の係数で書くか規則の係数で書くかで動く所**
  //   (段 threecols-353zf —— 正本 tests/out/threecols-353zf.json・lib tests/lib-w353zf-threecols.mjs —— 第353便q・d・k・u・za・zg・c・p・h・第352便s・c・k・第351便c・第348便h・c・第338便d・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に onek-353q・ktilt-353za・equalradius-353zg)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。閉包に仮の値の lib(provisional の印)。所要は第353便zf の枝の実測 6 s
  S('threecols-353zf', 'node tests/exp-w353zf-threecols.mjs', ['tests/out/threecols-353zf.json'], 10, { secSource: 'w353zf-branch', node: true,
    after: ['onek-353q', 'ktilt-353za', 'equalradius-353zg'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/threecols-353zf.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zf: 零試験 9/題 35 行 × 3 列と列ごとの数/(イ) の作り 2 つ —— 受け手 12・題 11・頭打ち 8・桁で動く所 2' }),
  // ==== 第353便zf の塊(ここまで)====
  // ==== 第353便zh の塊(ここから)====
  // ---- 第353便zh(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R497): **向きの一致が時間の間保たれる条件 —— 公転面の応える比の走査・換算の係数を置いた組・破れる条件の順・水星・月・イオの 2 つの軸**
  //   (段 comove-353zh —— 正本 tests/out/comove-353zh.json・lib tests/lib-w353zh-comove.mjs —— 第353便zc・x・b・n・za・第352便w・l・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に dirgeo-353zc・ktilt-353za)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。第353便zc・x・b・n・za の lib を通して仮の値の lib に届く(正本の最上位に印)。
  //   1 プロセス。正本は第338便c の settleRun で書く。所要は第353便zh の枝の実測 34 s
  S('comove-353zh', 'node tests/exp-w353zh-comove.mjs', ['tests/out/comove-353zh.json'], 40, { secSource: 'w353zh-branch', node: true,
    after: ['dirgeo-353zc', 'ktilt-353za'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/comove-353zh.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zh: 零試験 9/比 8 × 8 惑星・窓・位相の割合・年齢の帯/組 9 × 公転面 3/破れる条件 5・8・6 と順/水星 9 × 窓 4・月とイオ 2 × 9 × 向き 2' }),
  // ==== 第353便zh の塊(ここまで)====
  // ==== 第353便zi の塊(ここから)====
  // ---- 第353便zi(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・AN1045・AN1039・統括の検証項目 R498): **等大の半径 a★ の続き —— 3 組目の照合(冥王星 ⇄ カロン ほか)・環の区分を帯として読む見込み・受け手の半径の置き方・a★ を作る因子と扁平の倍の冪**
  //   (段 eqthird-353zi —— 正本 tests/out/eqthird-353zi.json・lib tests/lib-w353zi-eqthird.mjs —— 第353便zg・z・p・k・c・第351便c・第348便h・c・第312便a・第334便a・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に equalradius-353zg)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便zi の枝の実測 52 s
  S('eqthird-353zi', 'node tests/exp-w353zi-eqthird.mjs', ['tests/out/eqthird-353zi.json'], 60, { secSource: 'w353zi-branch', node: true,
    after: ['equalradius-353zg'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 分の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/eqthird-353zi.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zi: 零試験 7/3 組目の照合 14 行/帯と見込み(置き方 4 × 範囲 2)/受け手の置き方 9/因子 3 と冪 4' }),
  // ==== 第353便zi の塊(ここまで)====
  // ==== 第353便zj の塊(ここから)====
  // ---- 第353便zj(原仮定者の回答(2026-11-25 —— 第151報)・原仮定者の回答(2026-11-14 —— 第138報の回答)AN721・統括の検証項目 R499): **換算の係数 k を置いた列で公転の道が合成の回転に応えるとしたときの率と、暦表の参考の幅との比(受け手 4 × 組 9・c_輪 の上限・寄る下限・在位の組)**
  //   (段 orbitk-353zj —— 正本 tests/out/orbitk-353zj.json・lib tests/lib-w353zj-orbitk.mjs —— 第353便u・x・e・第351便d・第352便d・第337便b・第335便c・第333便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に nearrecv-353u・twoaxis-353x)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。所要は第353便zj の枝の実測 7 s
  S('orbitk-353zj', 'node tests/exp-w353zj-orbitk.mjs', ['tests/out/orbitk-353zj.json'], 7, { secSource: 'w353zj-branch', node: true,
    after: ['nearrecv-353u', 'twoaxis-353x'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/orbitk-353zj.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zj: 零試験 14/率 4 × 9(全部・共通の分・差)/参考の幅との比と c_輪 の上限・寄る下限の窓 4 × 9/在位の組 9/言えること 3 × 4' }),
  // ==== 第353便zj の塊(ここまで)====
  // ==== 第353便zk の塊(ここから)====
  // ---- 第353便zk(原仮定者の補足(2026-11-25 —— 第152報)・原仮定者の回答(2026-11-25 —— 第151報)AN1034・原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R501): **潮汐ロックの定義の不等式を、主の列の候補 3 本で比 X = 潮汐のトルク ÷ 軸引きずりの直交成分のトルク として数える表(天体 10 × 列 3 × 置き方 3 × k₂/Q 2・線 1 で分かれるか・k₂/Q と u の範囲・金星と地球・整数の並び)**
  //   (段 lockdef-353zk —— 正本 tests/out/lockdef-353zk.json・lib tests/lib-w353zk-lockdef.mjs —— 第337便c・第353便zf・j・g・第352便q・k・第351便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に threecols-353zf・venus098-353j・venuslock-353g)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib が閉包に入る(正本の最上位に provisional: true)。所要は第353便zk の枝の実測 2 s(第353便z の扁平の倍の lib も呼ぶ)
  S('lockdef-353zk', 'node tests/exp-w353zk-lockdef.mjs', ['tests/out/lockdef-353zk.json'], 2, { secSource: 'w353zk-branch', node: true,
    after: ['threecols-353zf', 'venus098-353j', 'venuslock-353g'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/lockdef-353zk.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第353便zk: 零試験 12/X 10 天体 × 列 3 × 置き方 3 × k₂/Q 2 と X = 1 の自転周期/線 1 で分かれるか 36 行と k₂/Q の範囲 18/u の範囲 12/金星と地球 3/整数の並び 12/言えること 3' }),
  // ==== 第353便zk の塊(ここまで)====
  // ==== 第355便b の塊(ここから)====
  // ---- 第355便b(原仮定者の指示(2026-11-25)・原仮定者の回答(2026-11-25)・統括の検証項目 R505): **「潮汐力 ÷ 軸引きずり = 1」の線で惑星が分かれる背景の大きさ u の範囲を、主の作り(換算の係数 = 金星で等大になる値・(P-応)・(O2b))で閉じた形で数える表(範囲 72 行・共通部分・k₂/Q 走査・代表の値)**
  //   (段 bgrange-355b —— 正本 tests/out/bgrange-355b.json・lib tests/lib-w355b-bgrange.mjs —— 第353便zk・zf・c・z・g・第352便k・第348便c・第337便c・第347便e の lib を import して呼ぶ。
  //   入力のファイルは第353便zk の正本 tests/out/lockdef-353zk.json(零試験の照合だけ)・順序 after に lockdef-353zk)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib が閉包に入る(正本の最上位に provisional: true)。所要は第355便b の枝の実測 3 s
  S('bgrange-355b', 'node tests/exp-w355b-bgrange.mjs', ['tests/out/bgrange-355b.json'], 3, { secSource: 'w355b-branch', node: true,
    after: ['lockdef-353zk'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は第353便zk の正本 1 本)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/bgrange-355b.json': ['/meta/generatedAt', '/meta/inputs/*/mtime', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第355便b: 零試験 13/範囲の照合 6/X 作り 6 × 置き方 3 × k₂/Q 2/範囲 72 行と k₂/Q 走査 18 と比べる読み 15/共通部分 36/代表の値 6/全体の係数の題 3/比べる列 (ア)(ウ)' }),
  // ==== 第355便b の塊(ここまで)====
  // ==== 第355便c の塊(ここから)====
  // ---- 第355便c(原仮定者の回答(2026-11-25)・原仮定者の指示(2026-11-25)・統括の検証項目 R506): **第353便zf の 35 の題を主の作り(換算の係数 = 金星で等大になる値)で、背景の大きさの範囲の内の代表の値ごとに並べ直す表(題 35 × u 6・形と切り替わる u・比べる列 (ウ)(ア))**
  //   (段 rangecols-355c —— 正本 tests/out/rangecols-355c.json・lib tests/lib-w355c-rangecols.mjs —— 第353便zf・zg・u・za・第347便e の lib を import して呼ぶ。
  //   入力のファイルは無い・順序 after に threecols-353zf)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib が閉包に入る(正本の最上位に provisional: true)。所要は第355便c の枝の実測 35 s
  S('rangecols-355c', 'node tests/exp-w355c-rangecols.mjs', ['tests/out/rangecols-355c.json'], 35, { secSource: 'w355c-branch', node: true,
    after: ['threecols-353zf'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数十 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/rangecols-355c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第355便c: 零試験 5/題 35 × u の列 6(主の作り)/形・切り替わる u/比べる列 (ウ)(ア)' }),
  // ==== 第355便c の塊(ここまで)====
  // ==== 第355便e の塊(ここから)====
  // ---- 第355便e(原仮定者の指示(2026-11-25)・原仮定者の回答(2026-11-25)・統括の検証項目 R508): **6 組の共通部分が開く k₂/Q を閉じた形で数えた表と、全体の係数で読む 3 つの題・枝 c の端と枝 b の正本の照合**
  //   (段 kqopen-355e —— 正本 tests/out/kqopen-355e.json・lib tests/lib-w355e-kqopen.mjs —— 第355便b の lib を import して呼ぶ。入力のファイルは第355便b・第355便c の正本 2 本・順序 after に bgrange-355b・rangecols-355c)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入る(正本の最上位に provisional の印)。
  S('kqopen-355e', 'node tests/exp-w355e-kqopen.mjs', ['tests/out/kqopen-355e.json'], 1, { secSource: 'w355e-branch', node: true,
    after: ['bgrange-355b', 'rangecols-355c'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は第355便b・第355便c の正本 2 本)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/kqopen-355e.json': ['/meta/generatedAt', '/meta/inputs/*/mtime', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第355便e: 零試験 7/k₂/Q 1 あたりの X 3 × 10/比の下限と上限 3/1 つの値で開く区間 3/開いた所の共通部分 8/全体の係数の題 7/枝 c の端の照合 2' }),
  // ==== 第355便e の塊(ここまで)====
  // ==== 第355便f の塊(ここから)====
  // ---- 第355便f(原仮定者の回答(2026-11-22 —— 回答 5・回答 6)AN948・AN962〜AN964・統括の検証項目 R509): **新しい geoPN=4 の計算の候補の列(表 5c)の低 N の診断 —— 列 6 × 模型 2 × γ 2 × N 2 × 種 3 の効果と離散化の幅・既存の正本の数の写し**
  //   (段 g4cols-355f —— 正本 tests/out/g4cols-355f.json・lib tests/lib-w355f-g4cols.mjs —— 第335便f・第337便e の lib を import して呼ぶ。入力のファイルは第337便e・第340便g の正本(数の写しだけ)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。所要は第355便f の枝の実測 176 s(settleRun の 3 回分)
  S('g4cols-355f', 'node tests/exp-w355f-g4cols.mjs', ['tests/out/g4cols-355f.json'], 180, { secSource: 'w355f-branch', node: true,
    after: ['fluid-337e', 'fluidconv-340g'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 低 N の走り 132 本を 3 回(尺度の走り直し)で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/g4cols-355f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第355便f: 零試験 8/走り 132(模型 2 × N 2 × 種 3 × 列 11)/効果と幅 20/既存の正本の写し 2' }),
  // ==== 第355便f の塊(ここまで)====
  // ==== 第355便g の塊(ここから)====
  // ---- 第355便g(統括の検証項目 R510): **論文 5 の三次元の熱の項 —— 形の候補の表のための状態方程式の診断の器**(候補の斥力の則・熱への依り方・三次元の摩擦と拡散の候補・圧力の冪)
  //   (段 heat3d-355g —— 正本 tests/out/heat3d-355g.json・lib tests/lib-w355g-heat3d.mjs —— 既存の lib は呼ばない。入力のファイルは無い)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス・3〜4 分(尺度の走り直し 3 回)
  S('heat3d-355g', 'node tests/exp-w355g-heat3d.mjs', ['tests/out/heat3d-355g.json'], 200, { secSource: 'w355g-branch', node: true,
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 小さな積分器を全部走らせて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/heat3d-355g.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第355便g: 零試験 10/候補の列 10 の圧力の冪/斥力の強さの倍 8/粒の数で振る 4/熱への依り方 3/摩擦と拡散の保存 4' }),
  // ==== 第355便g の塊(ここまで)====
  // ==== 第355便i の塊(ここから)====
  // ---- 第355便i(統括の検証項目 R512): **論文 5 の思考実験「圧力 = 粒の間の斥力」のまま、斥力の則の族をノブで振った圧力の冪の診断の器**(形 × 距離の冪・届く距離を切る・近くの粒の数で割る・熱への依り方)
  //   (段 replaw-355i —— 正本 tests/out/replaw-355i.json・lib tests/lib-w355i-replaw.mjs —— 第355便g の lib tests/lib-w355g-heat3d.mjs を呼ぶ。入力のファイルは無い)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス・約 11 分(尺度の走り直し 3 回 —— 正本を書いた走行 657 s)
  S('replaw-355i', 'node tests/exp-w355i-replaw.mjs', ['tests/out/replaw-355i.json'], 660, { secSource: 'w355i-branch', node: true,
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 小さな積分器を全部走らせて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/replaw-355i.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第355便i: 零試験 10/斥力の則の族 26 組と和の 1 組の斥力だけの圧力の冪(箱・粒の数・温度)/二次元 1/並進あり 2/窓に入る組の先頭 2 組の粒 216/比べる列 B 3 列 × 倍 4/零試験の照合 9 行' }),
  // ==== 第355便i の塊(ここまで)====
  // ==== 第356便a の塊(ここから)====
  // ---- 第356便a(統括の検証項目 R513): **論文1 の新しい図 3 枚(時計の遅れの 2 成分・太陽縁の光の軌跡・シャピロ遅延の往復)の図のデータと図の門**
  //   (段 p1figs-356a —— 正本 tests/out/p1figs-356a.json・lib tests/lib-w356a-p1figs.mjs —— 第289便a の lib tests/lib-w289a-weakfield.mjs を呼ぶ。入力のファイルは無い〔原稿の入力の表の字は lib に写してある〕)。
  //   **図のデータまで**(図そのものは作らない)。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。所要は第356便a の枝の実測 0.3 s
  S('p1figs-356a', 'node tests/exp-w356a-p1figs.mjs', ['tests/out/p1figs-356a.json'], 1, { secSource: 'w356a-branch', node: true,
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/p1figs-356a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第356便a: 零試験 7/図 1 時計の 2 成分 37 点 × 2 系列と GPS の点と合計 0 の半径/図 2 太陽縁の光 61 点/図 3 シャピロの往復 27 点/図の門 14/原稿の印字との照合 7' }),
  // ==== 第356便a の塊(ここまで)====
  // ==== 第356便b の塊(ここから)====
  // ---- 第356便b(統括の検証項目 R514): **論文 2 の仕上げの材料 —— 図の並びの宣言(今の 22 ゲートを図ごとに数えて残す図と移す図に分ける)・模式図 2 枚の描く量・図 6 の精度の書き方**
  //   (段 p2figs-356b —— 正本 tests/out/p2figs-356b.json・lib tests/lib-w356b-p2figs.mjs —— ほかの lib を呼ばない。入力のファイルは今の図のデータ 7 つ〔paper/figures/p2figs-gates.json・p2fig1〜p2fig6.json〕と
  //   図の生成器 tools/gen-figures2.mjs〔字の在りかを見るだけ〕—— どれも段の出力ではない)。**材料だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス・1 s 未満(尺度の走り直し 3 回)
  S('p2figs-356b', 'node tests/exp-w356b-p2figs.mjs', ['tests/out/p2figs-356b.json'], 5, { secSource: 'w356b-branch', node: true,
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 今の図のデータを読んで全部作り直して照合する(1 s 未満 —— 簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/p2figs-356b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/meta/inputs/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第356便b: 零試験 8/今の 22 ゲートの図ごとの数(残す 14・移す 8)/模式図 A・B の描く量/図 6 の精度(走査 72 区間・V29 3 区間)/「同水準」の字の在りか' }),
  // ==== 第356便b の塊(ここまで)====
  // ==== 第356便d の塊(ここから)====
  // ---- 第356便d(統括の検証項目 R516): **論文 5 の「斥力に見えたのは引きずり」を数で見られる形にする診断の器**(斥力 0・4 条件 (T)(T+D)(T+S)(T+D+S)・(S) の候補 (S1)(S2)・引きずりは座標変換として入れる ——
  //   近づく 2 粒・箱の圧力と 3 つの冪・粒 216・ノブ・熱を生まないことの検査・刻み h と h/2・比べる列)
  //   (段 drageos-356d —— 正本 tests/out/drageos-356d.json・lib tests/lib-w356d-drageos.mjs —— 第355便g・第355便i・第337便e の lib を呼ぶ。入力のファイルは第355便i の正本 1 つ〔比べる列を読むだけ〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス・約 3〜4 分(尺度の走り直し 3 回)
  S('drageos-356d', 'node tests/exp-w356d-drageos.mjs', ['tests/out/drageos-356d.json'], 240, { secSource: 'w356d-branch', node: true,
    after: ['replaw-355i', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // replaw-355i は比べる列の入力。ほかは順序だけ(import する第337便e の lib の閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第337便e の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 小さな積分器を全部走らせて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/drageos-356d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第356便d: 零試験 12/近づく 2 粒 × 条件 8 × 衝突径数 4 × 刻み 2/箱の圧力と 3 つの冪 × 条件 8 × 刻み 2/粒 216 × 5/ノブ 13/熱を生まないことの検査 24/刻みの比べ 8/比べる列 2' }),
  // ==== 第356便d の塊(ここまで)====
  // ==== 第356便i の塊(ここから)====
  // ---- 第356便i(統括の検証項目 R521): **論文 5 の「斥力に見えたのは引きずり」の診断の第 2 ラウンド —— 壁の作りに依らない測り方で数え直す器**(周期の箱〔面を横切る運動量の流れ・並進の運動の圧力〕・
  //   粒 216 の周期の箱・壁を引きずる側の源として重みに入れる箱・並進引きずりの係数・熱を生まないことの検査・種 3 本と刻み h・h/2)
  //   (段 dragbox-356i —— 正本 tests/out/dragbox-356i.json・lib tests/lib-w356i-dragbox.mjs —— 第356便d・第355便g・第337便e の lib を呼ぶ。入力のファイルは第356便d の正本 1 つ〔壁の箱と近づく 2 粒の数を読むだけ〕)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス・約 7〜8 分(尺度の走り直し 3 回)
  S('dragbox-356i', 'node tests/exp-w356i-dragbox.mjs', ['tests/out/dragbox-356i.json'], 480, { secSource: 'w356i-branch', node: true,
    after: ['drageos-356d', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // drageos-356d は壁の箱の数の入力。ほかは順序だけ(第356便d の段と同じ —— import する第337便e の lib の閉包)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 小さな積分器を全部走らせて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/dragbox-356i.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第356便i: 零試験 12/周期の箱 × 条件 6 × 種 3 + 刻み h/2/並進引きずりの係数 2 × 種 3 + 刻み h/2/粒 216 × 3/壁を源に × 3 × 種 3 + 刻み h/2 と M_w 100 の点 2/熱を生まないことの検査 15/第356便d の壁の箱と近づく 2 粒' }),
  // ==== 第356便i の塊(ここまで)====
  // ==== 第356便h の塊(ここから)====
  // ---- 第356便h(原仮定者の指示(2026-11-26)・原仮定者の回答(2026-11-22)・統括の検証項目 R520): **「空間ごと回転して見える」量の候補(一緒に回る度合い・円運動からのずれ・外縁の速さ)を第355便f の列で並べる小さい診断**
  //   (段 corot-356h —— 正本 tests/out/corot-356h.json・lib tests/lib-w356h-corot.mjs —— 第355便f の lib tests/lib-w355f-g4cols.mjs を呼ぶ。入力のファイルは無い)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。
  //   1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入らない。所要は第356便h の枝の実測 174 s(settleRun の 3 回分)
  S('corot-356h', 'node tests/exp-w356h-corot.mjs', ['tests/out/corot-356h.json'], 180, { secSource: 'w356h-branch', node: true,
    after: ['g4cols-355f'],   // 第355便f の lib の閉包(第337便e ほか —— 既存の正本を読む lib)の順を継ぐ・QA が第355便f の正本と外縁の比を照合する
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 低 N の走り 132 本を 3 回(尺度の走り直し)で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/corot-356h.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第356便h: 零試験 8/走り 132(模型 2 × 粒 2 × 種 3 × 列 11)の量の候補 4 つ/効果と幅 20/対照の絶対の値 2' }),
  // ==== 第356便h の塊(ここまで)====
  // ==== 第357便d の塊(ここから)====
  // ---- 第357便d(原仮定者の指示(2026-11-21)「論文2: 主にgeoPN=0を使用。「もしも宇宙に天体が１つだけだったら」の思考実験で始まる。…」・統括の検証項目 R525):
  //   **天体が 1 つだけの箱の本 ☝️ boxone の器**(段 boxone-357d —— 正本 tests/out/boxone-w357d.json・lib tests/lib-w357d-boxone.mjs)。html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま)・
  //   引く本は ☝️ の 1 本(presets ["boxone"])。他の正本は読まない。1 プロセス。所要は第357便d の枝の実測 6 s
  S('boxone-357d', 'node tests/exp-w357d-boxone.mjs', ['tests/out/boxone-w357d.json'], 6, { secSource: 'w357d-branch', node: true,
    quickVerify: false, quickVerifyWhy: '本の 600 步の走行 4 本と読みの写しの 1 步を全部走らせても 6 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/boxone-w357d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第357便d: 箱の中の天体の数(壁・試験粒子を数えない)/並進ありと並進を引いた写しの 600 步の相対の量(位置・速さ・時計の比)/走り直しの指紋/運動量とエネルギーの変化/'
      + '読み(回る壁・膨らむ壁の利得を天体あり・なしで・天体の自転の利得・天体の位置の決定力)' }),
  // ==== 第357便d の塊(ここまで)====
  // ==== 第357便e の塊(ここから)====
  // ---- 第357便e(原仮定者の指示(2026-11-21)「論文3: 主にgeoPN=3を使用。「もしも宇宙に天体が２つだけだったら」の思考実験で始まる。…」・統括の検証項目 R526):
  //   **天体が 2 つだけの宇宙の本 👥 twoBodyOnly3d の器**(段 twobody-357e —— 正本 tests/out/twobody-w357e.json・lib tests/lib-w357e-twobody.mjs)。html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま)・
  //   引く本は 👥・♊・⚖️・🫂 と、第321便b・第322便b の lib が名指す本。正本 tests/out/binbooks-w322b.json を読む(q = 1・1/3 の比の照合 —— after に binbooks-322b)。1 プロセス。所要は第357便e の枝の実測 65 s
  S('twobody-357e', 'node tests/exp-w357e-twobody.mjs', ['tests/out/twobody-w357e.json'], 65, { secSource: 'w357e-branch', node: true, after: ['binbooks-322b'],
    quickVerify: false, quickVerifyWhy: '質量比の列 4 × 刻み 2 × 列 3 の 8 公転と数え上げ・並進・比の 1 公転を全部走らせても 1 分の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/twobody-w357e.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第357便e: 天体の数と背景の宣言(宣言の D0・q を差し替えた写しの 1 公転のビット)/2 体に共通の速度を足した写しの相対の位置と速さ/引きずりの比 β と局所重力の比 ψ と質量の比/'
      + '質量比の列 q = 1・1/3・1/10・1/100 × h・h/4 の OFF を差し引いた近点の移動の比(q = 1・1/3 は正本 binbooks とビットで同じ)/本 👥 と写しのビット/走り直し' }),
  // ==== 第357便e の塊(ここまで)====
  // ==== 第359便a の塊(ここから)====
  // ---- 第359便a(統括の検証項目 R529): **論文 5 の気体の圧力 —— ファンデルワールスの式の線と、主の列(ヘリウム = 単原子・水素 = 長さを固定した一対・近づけない距離は定数・引き合いは距離の 2 乗に反比例)の比べの器**
  //   (段 gasline-359a —— 正本 tests/out/gasline-359a.json・lib tests/lib-w359a-gasline.mjs —— 探索の lib tests/lib-w358an-vdw.mjs・tests/lib-w358ap-r6.mjs を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**
  S('gasline-359a', 'node tests/exp-w359a-gasline.mjs', ['tests/out/gasline-359a.json'], 140, { secSource: 'w359a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 2 つの粒の式を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/gasline-359a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第359便a: 零試験 10/表 units/表 B(2 つの気体 × 基準の温度の 6 倍数 + 4 温度)/表 ab(当てる範囲 3・3 点・向きの組 2)/表 boyle 2/記録の箱と同じ名目の温度の式 9' }),
  // ==== 第359便a の塊(ここまで)====
  // ==== 第359便b の塊(ここから)====
  // ---- 第359便b(統括の検証項目 R530): **論文 5 の気体の圧力 —— 仮説の側の形(近づけない距離を、スピンの速さ ÷ 近づく速さで決める候補・近づく速さは対の全エネルギーで測る)と、否定の結果の列の器**
  //   (段 gasrule-359b —— 正本 tests/out/gasrule-359b.json・lib tests/lib-w359b-gasrule.mjs —— 探索の lib tests/lib-w358aq-enc.mjs・tests/lib-w358ar-pairE.mjs・tests/lib-w358as-spinT.mjs を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**
  S('gasrule-359b', 'node tests/exp-w359b-gasrule.mjs', ['tests/out/gasrule-359b.json'], 380, { secSource: 'w359b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 2 つの粒の式を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/gasrule-359b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },
    note: '第359便b: 零試験 10(時を逆にする試験・否定の結果の列を含む)/表 fit(置く数 2 つ)/表 B(2 つの気体 × 基準の温度の 8 倍数 + 3 温度)/表 ab/表 s(指数 7 つ・水素 3 つ・主の列・与えられた値)' }),
  // ==== 第359便b の塊(ここまで)====
  // ==== 第359便c の塊(ここから)====
  // ---- 第359便c(統括の検証項目 R531): **論文 3 のジャイロトルクの採否の材料の器 —— 診断の式の列(EQ-23 を始めの姿勢に当てるだけ)と、積分に入れた場合の比べる列(反作用は背景へ・軌道へ)を天体 4 組で並べる**
  //   (段 gyroadopt-359c —— 正本 tests/out/gyroadopt-359c.json・lib tests/lib-w359c-gyroadopt.mjs —— 第350便c・第348便h・第348便c・第347便e・第341便f・第330便b の lib を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**
  S('gyroadopt-359c', 'node tests/exp-w359c-gyroadopt.mjs', ['tests/out/gyroadopt-359c.json'], 10, { secSource: 'w359c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'supply-337a', 'charonInput'],   // 順序だけ(import の閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ 8 段/第337便l の lib・第341便g の lib が出典の正本の名を書くだけ —— 2 段)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても 10 s の内で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyroadopt-359c.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第359便c: 零試験 10/天体の入力 12 行 × 向きの読み 4 × 行き先 2 × 反作用 2 × 刻み 2(診断の列と積分の列の比・帳簿の残り・刻みの差)/門 7' }),
  // ---- 第359便c(統括の検証項目 R531): **論文 3 の検証の表の器 —— すでに在る正本 4 つから論文の表 5 枚を機械で作り、表の数が正本の葉と同じ(丸めの桁の内)であることを門にする**
  //   (段 p3tables-359c —— 正本 tests/out/p3tables-359c.json・lib tests/lib-w359c-p3tables.mjs —— ほかの lib を import しない)。**新しい物理は数えない**。**html を読まない**
  S('p3tables-359c', 'node tests/exp-w359c-p3tables.mjs', ['tests/out/p3tables-359c.json'], 2, { secSource: 'w359c-branch', node: true,
    after: ['convbody-347b', 'draglong-347d', 'spintorque-347e', 'binbooks-322b'],   // 入力の正本 4 つ(読む)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 正本 4 つを読んで表を作るだけで 1 s の内、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/p3tables-359c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第359便c: 零試験 8/表 5 枚(換算の多体・引きずりの 3 体と長い走り・合成の向きと届く時間・熱の窓・質量比ごとの 2 体の入口)/門 6(葉・形・現行の近似の列・版の印・変異 10)' }),
  // ==== 第359便c の塊(ここまで)====
  // ==== 第359便d の塊(ここから)====
  // ---- 第359便d(統括の検証項目 R532): **論文 4 の銀河の円盤の器(第355便f の列・第356便h の量の候補 4 つ)に、和の形の引きずりの列(S-a 平均の形・S-b 和の形 × 距離の 2 乗・S-c 和の形 × 距離に反比例 —— 源の置き方 v・Ω)を候補の列として足す**
  //   (段 disksum-359d —— 正本 tests/out/disksum-359d.json・lib tests/lib-w359d-disksum.mjs —— 第355便f・第356便h・第337便e・第335便f の lib を呼ぶ。入力は第356便h の正本)。**診断だけ**。**html を読まない**。
  //   粒 384・768 の走りは段に入れない(探索の走行の記録 tests/data-w359d-disksumrec.json —— 作り直しの段を持たない)
  S('disksum-359d', 'node tests/exp-w359d-disksum.mjs', ['tests/out/disksum-359d.json'], 370, { secSource: 'w359d-branch', node: true,
    after: ['corot-356h'],   // 入力の正本(第356便h —— 対照と既存の列の走りを読む)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 低 N の走りを 4 回(尺度の走り直し)で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/disksum-359d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第359便d: 零試験 8/式の 1 枚(面密度 3 × 形 3 × 源 4)と時刻 0 の課される回転の帯の傾き/新しい列 6 の粒 96・192 の格子 192 本と効果と幅 52/刻みの比べ 24' }),
  // ==== 第359便d の塊(ここまで)====
  // ==== 第359便e の塊(ここから)====
  // ---- 第359便e(統括の検証項目 R533): **論文 5 の引きずりの数え直し —— 並べ方を直した対照・壁の箱と壁を源にする箱の粒 64・216・3 つの列 × 3 つの冪(粒 64)を、宣言した小さい表として数え直す**
  //   (段 pcols-359e —— 正本 tests/out/pcols-359e.json・lib tests/lib-w359e-pcols.mjs —— 探索の lib tests/lib-w358x-pcols.mjs の口を呼ぶ。入力は第356便i の正本)。**診断だけ**。**html を読まない**。
  //   粒 512・1000 の壁の箱・二次元の粒 225・529・回転だけの箱の種 8 本・ノブの表は段に入れない(探索の走行の記録 tests/data-w359e-pcolsrec.json —— 作り直しの段を持たない)
  S('pcols-359e', 'node tests/exp-w359e-pcols.mjs', ['tests/out/pcols-359e.json'], 260, { secSource: 'w359e-branch', node: true,
    after: ['dragbox-356i'],   // 入力の正本(第356便i —— 壁を源にする箱の粒 64 の比と、直さない並べ方の三次元の粒 64 の比の照合)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 小さな積分器を全部走らせて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/pcols-359e.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第359便e: 零試験 8/並べ方を直した・直さない × 三次元の粒 64・216・二次元の粒 64 × 種 3 本 × 3 つの列/壁の箱と壁を源にする箱の粒 64・216(比・壁に入る率・1 回あたりの力積・近くの層・3 つの冪)/3 つの列 × 3 つの冪(粒 64)' }),
  // ==== 第359便e の塊(ここまで)====
  // ==== 第360便a の塊(ここから)====
  // ---- 第360便a(統括の検証項目 R535): **論文 5 の気体の圧力(古典の式の版)—— 主の候補(力の形・冪 12)を与えられた値に当てて、粘性・自己拡散 × 密度 ÷ 粘性・押しの外れ・違う種の対を並べる器(隣の冪 10・11 は並べる列)**
  //   (段 softgas-360a —— 正本 tests/out/softgas-360a.json・lib tests/lib-w360a-softgas.mjs —— 探索の lib tests/lib-w358bd-refit.mjs・tests/lib-w358ba-force.mjs・tests/lib-w358bb-forcebox.mjs を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**。
  //   水素の粘性と自己拡散・標本 2 万の表は段に入れない(探索の走行の記録 tests/data-w360a-softgasrec.json —— 作り直しの段を持たない)
  S('softgas-360a', 'node tests/exp-w360a-softgas.mjs', ['tests/out/softgas-360a.json'], 430, { secSource: 'w360a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 当て直しと 2 つの粒の式を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/softgas-360a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第360便a: 零試験 3/当て直し(気体 2 × 冪 3)/押しの外れ(ヘリウム 11 温度 + 223.152 K・水素 17 温度)/違う種の対(置き方 2 × 冪 3)/ヘリウムの粘性 4 温度 × 冪 3(標本 5000)と自己拡散(種 3 本)/与えられた値との差' }),
  // ==== 第360便a の塊(ここまで)====
  // ==== 第360便b の塊(ここから)====
  // ---- 第360便b(統括の検証項目 R536): **論文 5 の気体の圧力 —— 熱力学の関係(主の候補〔力の形・冪 12〕の箱と、並べる列〔鏡の形 —— 指数 0・冪 1/3〕の見込みと外れの大きさ)と、熱の補足を数えた箱の記録の器**
  //   (段 thermorel-360b —— 正本 tests/out/thermorel-360b.json・lib tests/lib-w360b-thermorel.mjs —— 探索の lib tests/lib-w358az-thermo.mjs・tests/lib-w358bb-forcebox.mjs・tests/lib-w358ax-squeeze.mjs を呼ぶ。
  //   入力のファイルは探索の走行の記録 tests/data-w360b-gasboxrec.json —— 段の正本ではない)。**診断だけ**。**html を読まない**。所要は枝の実測(Node 22・本体 1 回 約 25 s × settleRun の 4 回 —— 160〜170 s)
  S('thermorel-360b', 'node tests/exp-w360b-thermorel.mjs', ['tests/out/thermorel-360b.json'], 240, { secSource: 'w360b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 面の当てと断熱の積みを全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/thermorel-360b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第360便b: 見込み 5 組(鏡の形・力の形〔当て直した数・これまでの当ての数〕・鏡の形の薄い側と粒 125)/零試験 5(記録の見込みと相対 1e-9)/圧縮の箱と見込みの差 ÷ σ 8/1 次の式の値 2/箱で直に回した 1 周/記録の表 5' }),
  // ==== 第360便b の塊(ここまで)====
  // ==== 第360便d の塊(ここから)====
  // ---- 第360便d(統括の検証項目 R538): **論文 2 の背景の大きさの範囲の 6 組の共通部分を、固体の天体の k₂/Q の天体ごと・周期ごとの入力の列(ア・ア′・イ)で数える候補の表**
  //   (段 kqbody-360d —— 正本 tests/out/kqbody-360d.json・lib tests/lib-w360d-kqbody.mjs —— 第355便e・第355便b・第353便zk・第337便c の lib を呼ぶ。入力は第355便e・第355便b の正本 2 本)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入る(正本の最上位に provisional の印)。
  S('kqbody-360d', 'node tests/exp-w360d-kqbody.mjs', ['tests/out/kqbody-360d.json'], 1, { secSource: 'w360d-branch', node: true,
    after: ['kqopen-355e', 'bgrange-355b'],   // 入力の正本(第355便e —— 零試験と表 5・第355便b —— 組ごとの範囲の照合)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は第355便e・第355便b の正本 2 本)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/kqbody-360d.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第360便d: 零試験 5/周期の照らし 10 天体/天体ごとの X 6 列 × 3/共通部分 5 列(値の在る天体の端・値の無い天体の条件・水星の模型の線・イオの 2 つの値)/いまの置き方との並び 7/全体の係数の題 17/不確かさの端 2 × 3' }),
  // ==== 第360便d の塊(ここまで)====
  // ==== 第360便e の塊(ここから)====
  // ---- 第360便e(統括の検証項目 R539): **論文 5 の気体の圧力 —— 主の候補(力の形・冪 12)に、量子の効きを、物理化学の側の決まった補正として入れた器(押しの外れ・当て直し・粘性 —— 当てる数は、気体ごとに 2 つのまま)**
  //   (段 softgasq-360e —— 正本 tests/out/softgasq-360e.json・lib tests/lib-w360e-softgasq.mjs —— 探索の lib tests/lib-w358bh-quantum.mjs を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**。
  //   冪 10・11 の量子の当て・粘性の 5 点・水素の球に均した読み・零試験の探索の回は段に入れない(探索の走行の記録 tests/data-w360e-softgasqrec.json —— 作り直しの段を持たない)
  S('softgasq-360e', 'node tests/exp-w360e-softgasq.mjs', ['tests/out/softgasq-360e.json'], 500, { secSource: 'w360e-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 位相の表と 2 つの粒の式を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/softgasq-360e.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第360便e: 零試験 9/ヘリウムの押しの外れ 12 温度(展開と位相のずれの和 —— 偶の l の表 1 枚)・2 つの道の差 200〜500 K(主の門)/当て直しの確かめ(ヘリウム・水素 —— 宣言の数から)/粘性 3 温度・自己拡散 300 K・古典の出会いの積分 300 K/水素 9 温度/違う種の対 11 温度 × 置き方 2/与えられた値との差' }),
  // ==== 第360便e の塊(ここまで)====
  // ==== 第361便a の塊(ここから)====
  // ---- 第361便a(統括の検証項目 R540): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、ヘリウムの表の器(量子の効きを入れて当てた数・押しの外れ・粘性・自己拡散 × 密度 ÷ 粘性)**
  //   (段 r96he-361a —— 正本 tests/out/r96he-361a.json・lib tests/lib-w361a-r96he.mjs —— 探索の lib tests/lib-w358bj-hroute.mjs と〔第360便e〕の lib を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**。
  //   冪を選ぶ規則の格子の 7 点・当ての歩・零試験の探索の回は段に入れない(探索の走行の記録 tests/data-w361a-r96herec.json —— 作り直しの段を持たない)
  S('r96he-361a', 'node tests/exp-w361a-r96he.mjs', ['tests/out/r96he-361a.json'], 540, { secSource: 'w361a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第360便e の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 位相の表と 2 つの粒の式を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/r96he-361a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第361便a: 零試験 5/ヘリウムの押しの外れ 11 温度(展開と位相のずれの和 —— 偶の l の表 2 枚)・2 つの道の差 200〜500 K/的の残り 2 つ(宣言の数で —— 解き直さない)/粘性 5 温度・4 点の傾き・自己拡散 300 K/与えられた値との差' }),
  // ==== 第361便a の塊(ここまで)====
  // ==== 第361便b の塊(ここから)====
  // ---- 第361便b(統括の検証項目 R541): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の、通常の水素の押しの外れの表(量子の効きの道 —— 低い温度は、回転の準位を持つ道をこの表の代表の列に)**
  //   (段 r96h2-361b —— 正本 tests/out/r96h2-361b.json・lib tests/lib-w361b-r96h2.mjs —— 探索の lib tests/lib-w358bk-rotlevel.mjs を呼ぶ。入力のファイルなし)。**診断だけ**。**html を読まない**。
  //   同じ当ての数のほかの道・並べる列・落としている効きの目安・粘性・違う種の対・零試験の探索の回は段に入れない(探索の走行の記録 tests/data-w361b-r96h2rec.json —— 作り直しの段を持たない)
  S('r96h2-361b', 'node tests/exp-w361b-r96h2.mjs', ['tests/out/r96h2-361b.json'], 420, { secSource: 'w361b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d・第360便e の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 曲線ごとの位相の表と、向きを止めた位相の表を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/r96h2-361b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/timing/*/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第361便b: 零試験 7/回転の準位を持つ道 7 温度(50〜113.15 K —— 対ごとの B・曲線の底・束縛の状態の数)/向きを止めた位相のずれの和を向きで均す道 3 温度(198.15・273.15・298.15 K —— 1 回だけ)/的 2 つの残り/走行の前に固定した線の記録(門にしない)/与えられた値との差' }),
  // ==== 第361便b の塊(ここまで)====
  // ==== 第361便c の塊(ここから)====
  // ---- 第361便c(統括の検証項目 R542): **論文 5 の気体の圧力 —— 並べる列(押し返し 9 乗 + 引き合い 6 乗)の箱(古典の式で当てた数)と、熱力学の関係の確かめの記録の器**
  //   (段 r96box-361c —— 正本 tests/out/r96box-361c.json・lib tests/lib-w361c-r96box.mjs —— 探索の lib tests/lib-w358bl-box96.mjs・tests/lib-w358bm-slow.mjs を呼ぶ。
  //   入力のファイルは探索の走行の記録 tests/data-w361c-r96boxrec.json と tests/data-w360b-gasboxrec.json —— 段の正本ではない)。**診断だけ**。**html を読まない**。
  //   箱そのものは回さない(全部、探索の走行の記録)。所要は枝の実測(Node 22・水素の向きの表 約 7 s + 本体 1 回 約 17 s × settleRun の 4 回 —— 約 91 s)
  S('r96box-361c', 'node tests/exp-w361c-r96box.mjs', ['tests/out/r96box-361c.json'], 150, { secSource: 'w361c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第356便d の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 古典の当て・面の当てと断熱の積み・記録の算術を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/r96box-361c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第361便c: 零試験 z1〜z5(古典の B の積分と級数・力の数の微分・壁の押しの閉じた形と 1 次の係数・記録の面の点からの見込み・組ごとの差 ÷ σ)/古典の当て 2 気体と切ることの効き 6/見込み 4 と外れの大きさ 3・1 周/壁の分の式 3 × 2 形/圧縮の箱の組 7 と同じ種の対 4/水素・粘性の記録の平均/第360便b の記録との照らし' }),
  // ==== 第361便c の塊(ここまで)====
  // ==== 第361便e の塊(ここから)====
  // ---- 第361便e(統括の検証項目 R544): **論文 5 の気体の圧力 —— 圧縮の箱で、動く壁が受ける力を直に数える列の器(記録 —— 判定に使わない)**
  //   (段 wallforce-361e —— 正本 tests/out/wallforce-361e.json・lib tests/lib-w361e-wallforce.mjs —— 探索の lib tests/lib-w358bn-wallforce.mjs を呼ぶ。
  //   入力のファイルは探索の走行の記録 tests/data-w361e-wallforcerec.json と tests/data-w361c-r96boxrec.json —— 段の正本ではない)。**診断だけ**。**html を読まない**。
  //   箱そのものは回さない(全部、探索の走行の記録)。所要は枝の実測(Node 22・本体 1 回 約 0.3 s × settleRun の 4 回 —— 約 1 s)
  S('wallforce-361e', 'node tests/exp-w361e-wallforce.mjs', ['tests/out/wallforce-361e.json'], 30, { secSource: 'w361e-branch', node: true,
    after: ['r96box-361c'],   // 順序だけ(記録 tests/data-w361c-r96boxrec.json を読むので、同じ便の記録の器の後ろに)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 記録の算術と壁の押しの式を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/wallforce-361e.json': META_RUN.concat(['/elapsedS']) },
    note: '第361便e: 種ごとの ρ・δ_fm・ω・λ ÷ X の数え直し/組ごとの平均と z_ア・z_イ/零試験 z2・z4・z6 の作り直しと z1・z5 の記録/〔第361便c〕の記録との T の倍率の照らし' }),
  // ==== 第361便e の塊(ここまで)====
  // ==== 第361便g の塊(ここから)====
  // ---- 第361便g(統括の検証項目 R546): **論文 5 の気体の圧力 —— パラ水素の押しの外れ(50・80・100 K): 採る数と、回転の準位を持つ道のパラ–パラの組の数(見る所 —— 線は引かない)**
  //   (段 parah2-361g —— 正本 tests/out/parah2-361g.json・lib tests/lib-w361g-parah2.mjs —— tests/lib-w361b-r96h2.mjs と探索の lib tests/lib-w358bk-rotlevel.mjs を呼ぶ。
  //   入力のファイルは通常の水素の表の探索の走行の記録 tests/data-w361b-r96h2rec.json —— 段の正本ではない)。**診断だけ**。**html を読まない**。所要は枝の実測(Node 22・約 135 s —— settleRun の 4 回)
  S('parah2-361g', 'node tests/exp-w361g-parah2.mjs', ['tests/out/parah2-361g.json'], 180, { secSource: 'w361g-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包の第337便e の lib —— その閉包の第331便c の lib が記録の値の出典の正本の名を書くだけ —— 第361便b の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— パラ–パラの組の位相の表を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/parah2-361g.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第361便g: 零試験 3(回転の定数と準位の重み・パラ–パラの組は曲線 1 本で重み 1/16・パラ–パラの曲線 = 向きで均した形)/パラ–パラの組の押しの外れ 形 2 つ × 50・80・100 K/採る数との差・採らない読みと並べる読みとの差/記録の B-pp の行との照らし合わせ(50・100 K は門)' }),
  // ==== 第361便g の塊(ここまで)====
  // ==== 第361便h の塊(ここから)====
  // ---- 第361便h(統括の検証項目 R547): **論文 2 の背景の大きさの範囲の 6 組の共通部分の、k₂/Q の候補の表に、イオの潮の種類(公転の周期の潮)と周期(42.5 時間 —— 別の読み 1.769138 日は並べる列)を入れた版**
  //   (段 kqio-361h —— 正本 tests/out/kqio-361h.json・lib tests/lib-w361h-kqio.mjs —— 〔第360便d〕の lib を呼ぶ。入力は〔第360便d〕の正本 1 本)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く。仮の値の lib は閉包に入る(正本の最上位に provisional の印)。
  S('kqio-361h', 'node tests/exp-w361h-kqio.mjs', ['tests/out/kqio-361h.json'], 1, { secSource: 'w361h-branch', node: true,
    after: ['kqbody-360d'],   // 入力の正本(〔第360便d〕 —— 零試験 z1)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力は〔第360便d〕の正本 1 本)—— 全部を走らせても 1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/kqio-361h.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第361便h: 零試験 6(周期の照らしの書き写し・列 5 の両端・周期の比・イオを外した列)/イオの周期の照らし 5 筋書き × 2 値/列 6 × 筋書き 5 の割り当てと端/後から足した列(イオの値の X の端・記号の条件)' }),
  // ==== 第361便h の塊(ここまで)====
  // ==== 第365便a の塊(ここから)====
  // ---- 第365便a(統括の検証項目 R556): **論文 5 の気体の圧力 —— 水素の低い温度: 離れた回転の準位を経る効きを入れた道の通常の水素の 50 K と、原子 1 個の形にした水素の 50 K を、2 つの形(主の候補・並べる列 1)で、記録の当ての数から数え直す器**
  //   (段 h2rot2-365a —— 正本 tests/out/h2rot2-365a.json・lib tests/lib-w365a-h2rot2.mjs —— 探索の lib 3 本の口を呼ぶ。入力は探索の走行の記録 tests/data-w365a-h2rot2rec.json と、〔第361便b〕〔第361便g〕の正本 2 本〔零試験 z4〕)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く(原子 1 個の形 —— 通常の水素の 50 K は 1 回だけ)。全部で 6 分の桁。
  S('h2rot2-365a', 'node tests/exp-w365a-h2rot2.mjs', ['tests/out/h2rot2-365a.json'], 420, { secSource: 'w365a-branch', node: true,
    after: ['r96h2-361b', 'parah2-361g', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 入力の正本(零試験 z4)と、順序だけ(import する探索の lib の閉包 —— 第361便b の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 曲線ごとの位相の表と、原子 1 個の形の位相の表を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/h2rot2-365a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第365便a: 零試験 5(探索で通ったもの —— 同じ門)/通常の水素の 50 K(離れた回転の準位を経る効きを入れた道・対ごと)と原子 1 個の形にした水素の 50 K —— 2 つの形 × 記録の数との照らし(門 1e-6)/基底を 1 段広げた版との差(記録の行・門 0.05)/門の外だった零試験 1 つ(記録の行・門にしない)' }),
  // ==== 第365便a の塊(ここまで)====
  // ==== 第365便b の塊(ここから)====
  // ---- 第365便b(統括の検証項目 R557): **論文 5 の気体の圧力 —— 2 列の表の残りの行: 通常の水素の粘性 5 温度 × 2 つの形・違う種の対の項 50・100 K × 2 つの形・酸素と水の押しの外れの残りの行を、記録の当ての数から数え直す器**
  //   (段 gasrows-365b —— 正本 tests/out/gasrows-365b.json・lib tests/lib-w365b-gasrows.mjs —— 探索の lib 3 本の口を呼ぶ・酸素と水は写した口。入力は探索の走行の記録 tests/data-w365b-gasrowsrec.json と tests/out/softgasq-360e.json)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く(通常の水素の粘性 —— 違う種の対と、酸素と水の行は 1 回だけ)。全部で 2 分の桁。
  S('gasrows-365b', 'node tests/exp-w365b-gasrows.mjs', ['tests/out/gasrows-365b.json'], 240, { secSource: 'w365b-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'softgasq-360e'],   // 順序だけ(import する探索の lib の閉包・零試験 z3 が読む正本)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 水素の粘性の位相の表と、違う種の対の曲線を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/gasrows-365b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第365便b: 零試験 3(違う種の対の置き方 3 つの戻り・単位の換算・写した口のヘリウム 300 K)/通常の水素の粘性 5 温度と依り方 × 2 つの形・違う種の対の項 50・100 K × 2 つの形・酸素と水の押しの外れの残りの行 18 × 記録の数との照らし(門 1e-9)/2 × 2 の 4 つの角は記録から(門にしない)' }),
  // ==== 第365便b の塊(ここまで)====
  // ==== 第365便c の塊(ここから)====
  // ---- 第365便c(統括の検証項目 R558): **論文 5 の気体の圧力 —— 2 つの形の「間の条件」: 混ぜた形(冪 ν・6 乗の引き合いの割合 a)の格子の点 (10, 0.75) のヘリウムの鍵の 4 行を、記録の当ての数から数え直す器**
  //   (段 formgrid-365c —— 正本 tests/out/formgrid-365c.json・lib tests/lib-w365c-formgrid.mjs —— 探索の lib 3 本の口を呼ぶ。入力は探索の走行の記録 tests/data-w365c-formgridrec.json だけ)。
  //   **診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。正本は第338便c の settleRun で書く(押しの外れ 5・10 K —— 粘性 300 K と依り方は 1 回だけ)。全部で 2.5 分の桁。
  S('formgrid-365c', 'node tests/exp-w365c-formgrid.mjs', ['tests/out/formgrid-365c.json'], 300, { secSource: 'w365c-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d'],   // 順序だけ(import する探索の lib の閉包 —— 第361便a の段と同じ)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— ヘリウムの位相の表と粘性の表を全部数えて照合する(簡易一致の窓を持たない)',
    volatilePaths: { 'tests/out/formgrid-365c.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第365便c: 零試験 3(探索で通ったもの —— 同じ門)/格子の点 (10, 0.75) のヘリウムの鍵の 4 行 × 記録の数との照らし(門 1e-9)/格子 20 点の内の数と両立(記録の行から数え直して記録の数と同じ)/門の外だった零試験 1 つ(記録の行・門にしない)' }),
  // ==== 第365便c の塊(ここまで)====
  // ==== 第368便a の塊(ここから)====
  // ---- 第368便a(原仮定者の文(2026-11-24)・(2026-12-06)・統括の検証項目 R566): **ジャイロトルク効果を運動の計算に —— 2 つの経路(起こす/倒す・歳差)と比率のノブ の器**
  //   (段 gyro-368a —— 正本 tests/out/gyro-w368a.json・lib tests/lib-w368a-gyro.mjs —— 〔第359便c〕の lib の率と照らす)。html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま)・
  //   歳差だけの形の写し(経路 A を外した html)を一時の場所に書いて読む。他の正本は読まない。1 プロセス。所要は第368便a の枝の実測 167 s
  S('gyro-368a', 'node tests/exp-w368a-gyro.mjs', ['tests/out/gyro-w368a.json'], 567, { secSource: 'w368a-branch', node: true,
    after: ['inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'supply-337a', 'charonInput'],   // 順序だけ(〔第359便c〕の lib を import する —— その閉包の第331便c・第337便l・第341便g の lib が、出典の正本の名を書くだけ。段 gyroadopt-359c と同じ 10 段。この器は、その正本を読まない)
    quickVerify: false, quickVerifyWhy: '零試験・符号の表・刻み・本の 8 公転の列を全部走らせて 3 分の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyro-w368a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第368便a: 鍵を宣言しない本・本の鍵だけ・g 0 のビット同一/一様な Ω の歳差の率と閉じた形/符号の表 6 行/歳差だけの形の写しとのビット/仕事と熱の帳簿/刻み 4 つ/写しと受けない 9 例/'
      + '本 🔄 の主の宣言と比べる列(ρ 0・ρ 1・g 0.3・鍵 off・背景 0.5 倍と 2 倍)/行き先の表' }),
  // ==== 第368便a の塊(ここまで)====
  // ==== 第368便b の塊(ここから)====
  // ---- 第368便b(原仮定者の文(2026-12-07)「内部熱は未解決とする」・2026-12-07 のお答え・統括の検証項目 R567): **内部熱の収支の本 📒 internalHeatBudget3d の器**(段 heatbudget-368b ——
  //   正本 tests/out/heatbudget-w368b.json・lib tests/lib-w368b-heatbudget.mjs。内蔵の本と lib の作り方の照合・本と写し 7 本〔主・対照 (ア)・〈向き〉・銀河の向きの入れ替え・τ_hold × 1440・h/2・天体が 1 つ〕
  //   と記録の写し 2 本〔潮汐なし h・h/2〕の 5760 步〔刻み h₀/4 —— 門 ④ の裁定の後〕・門 ①〜⑫)。html だけを読む・1 プロセス。所要は第368便b の枝の実測 80 s(刻み h₀/4 の後・枝 3 本の並走の箱 —— 初めの刻みでは 22 s)。
  S('heatbudget-368b', 'node tests/exp-w368b-heatbudget.mjs', ['tests/out/heatbudget-w368b.json'], 95, { secSource: 'w368b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '1 イオ公転(5760 步)の帳簿の閉じ・刻みの比・銀河の向きの入れ替えを全部数えて門にする(短い窓を持たない —— 全部で 80 s の桁)',
    volatilePaths: { 'tests/out/heatbudget-w368b.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec']) },
    note: '第368便b: 内部熱の収支の本(札〈未解決 —— エネルギーの収支が合えば良い〉・背景の主 = 金星で等大・対照 2 本・〈向き〉の比べる列・熱の 2 列)—— 計算の本体は変えない・〈捻れ〉の式・量・列は作らない・観測の熱流との比は並べるだけ' }),
  // ---- 第368便b: **太陽系 16 体の照合の表の器**(段 solar16table-368b —— 正本 tests/out/solar16table-w368b.json。🗺️ の t = 0 と 1440 步の後の接触要素の周期・自転の向き・観測の周期〔惑星 7 —— 文献の値・未照合〕)。
  //   html と tests/data-w318c-solar16-input.json を読む・1 プロセス。所要は第368便の統合の後の直し 3 の実測 208 s(標準の形 —— vm で読む走りが 3 回)。
  S('solar16table-368b', 'node tests/exp-w368b-solar16table.mjs', ['tests/out/solar16table-w368b.json'], 208, { secSource: 'w368b-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '16 体の 1440 步の後の接触要素を全部数える(短い窓を持たない —— 全部で 11 s の桁)',
    volatilePaths: { 'tests/out/solar16table-w368b.json': META_RUN.concat(['/elapsedS', '/wallSec']) },
    note: '第368便b: 太陽系 16 体の照合の表(接触要素の周期・自転の向き・観測の周期 —— 〈合う〉の列を作らない・アプリは変えない)' }),
  // ==== 第368便b の塊(ここまで)====
  // ==== 第369便p の塊(ここから)====
  // ---- 第369便p(統括の検証項目 R570): **論文1 の主役の本 6 本(⏱️🛰️🕰️🌟⏲️🔭)の宣言 geoPN=1(1PN 準拠)と照合の表の器**(段 paper1decl-369p —— 正本 tests/out/paper1decl-369p.json・
  //   lib tests/lib-w369p-paper1decl.mjs。t1 = 6 本の宣言のままと geoPN だけを 0 にした写しの量・走る法則/t2 = 式の値〔地上の時計の自転を含む欄〕÷ 印字・印字の最後の桁の半分・
  //   地上を止めた前の欄 ÷ 前の印字)。html だけを読む・1 プロセス。段 paper1prep-352t(履歴)の代わり —— after は同じ形(第352便t の段の after を写す)。所要は第369便p の枝の実測 3 s
  S('paper1decl-369p', 'node tests/exp-w369p-paper1decl.mjs', ['tests/out/paper1decl-369p.json'], 3, { secSource: 'w369p-branch', node: true,
    after: ['suntilt-352l'],
    quickVerify: false, quickVerifyWhy: '本 6 本 × geoPN 2 の走行と照合の表を全部数えても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/paper1decl-369p.json': META_RUN.concat(['/elapsedS']) },
    note: '第369便p: 零試験 8/t1 本 6 × geoPN 1・0(受理・走る法則・既存の鍵の量・🔭 の光線 36 本)/t2 照合の表(印字の最後の桁の半分・説明文の数・前の欄・名目の値の組の偏向)' }),
  // ==== 第369便p の塊(ここまで)====
  // ==== 第369便q の塊(ここから)====
  // ---- 第369便q(原仮定者の文(2026-10-01)「箱宇宙: 背景宇宙を箱に見立てる。背景宇宙の移動、回転、拡縮は座標変換。…」):
  //   **回る背景の箱の本 🌀 boxrot の器**(段 boxrot-369q —— 正本 tests/out/boxrot-w369q.json・lib tests/lib-w369q-boxrot.mjs。座標変換慣性 universeBox.inertia:"coordinate")。
  //   html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま)・引く本は 🌀 の 1 本(presets ["boxrot"])。他の正本は読まない。1 プロセス。所要は第369便q の枝の実測 28 s
  S('boxrot-369q', 'node tests/exp-w369q-boxrot.mjs', ['tests/out/boxrot-w369q.json'], 158, { secSource: 'w369q-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本と写し 5 本の 1/4 回転(4909 步)を全部走らせて門にする(短い窓を持たない —— 全部で 28 s の桁)',
    volatilePaths: { 'tests/out/boxrot-w369q.json': META_RUN.concat(['/elapsedS', '/timing/wallSec']) },
    note: '第369便q: 回る背景の箱(箱の Ω)と回転を 0 にした写しの 1/4 回転の相対の量(位置・速さ・時計の比)/kFrame 0 の写しの輪の飛び/共動の輪の保ち/走り直しの指紋/'
      + '読み(箱の座標での光子のずれ・運動量とエネルギーの変化・座標変換慣性の追従比)' }),
  // ==== 第369便q の塊(ここまで)====
  // ==== 第372便c の塊(ここから)====
  // ---- 第372便c(原仮定者の文(2026-12-20)「…つまり、箱宇宙だけを移動回転させた場合、完全な引きずりにならないのが正解である」):
  //   **箱の運び(universeBox.carry:"self")の本 🌀 boxrot の器**(段 boxcarry-372c —— 正本 tests/out/boxcarry-w372c.json・lib tests/lib-w372c-boxcarry.mjs)。
  //   html を読む(loadHtmlHeadless —— 受理器・build・步をそのまま)・引く本は 🌀 の 1 本(presets ["boxrot"])。他の正本は読まない。1 プロセス。所要は第372便c の枝の実測 4 s
  S('boxcarry-372c', 'node tests/exp-w372c-boxcarry.mjs', ['tests/out/boxcarry-w372c.json'], 5, { secSource: 'w372c-branch', node: true, after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '本と写しの 1/4 回転・粒 1 つの写し(質量 6 × 置き方 3 × 精度 2)の 1 回転・空の箱の光を全部走らせて門にする(短い窓を持たない —— 全部で 4 s の桁)',
    volatilePaths: { 'tests/out/boxcarry-w372c.json': META_RUN.concat(['/elapsedS', '/timing/wallSec']) },
    note: '第372便c: 箱だけを回す・並進する時の運び(U = v + χ(u_B − v))/質量 0 の粒の位置の差と 1 次の刻みの誤差の式/遅れ = 1 − χ(質量 6 つ・丸めの幅)/'
      + '空の箱の光(1 次の項 Ω·Δt と相対 1e-2 —— 2026-12-21 に言い直した宣言)/kFrame 0 の写しの飛び/本の粒の保ち/走り直しの指紋' }),
  // ==== 第372便c の塊(ここまで)====
  // ==== 第369便m の塊(ここから)====
  // ---- 第369便m(統括の検証項目 R572): **🪞 mmPhaseToy(水平の面の回転台)と定義の器 HP.dfmMMPhaseDef の器**(段 mmphasedef-369m —— 正本 tests/out/mmphasedef-w369m.json・
  //   lib tests/lib-w369m-mmphasedef.mjs)。12 の方位の腕の長さ・直交・器の位相の差/殺しの試験/stretch との一致/比べる列の名/到着の時刻の差。html だけを読む・1 プロセス。
  //   ほかの段の正本も lib も読まない(順序の依存なし)。所要は第369便m の枝の実測 2 s
  S('mmphasedef-369m', 'node tests/exp-w369m-mmphasedef.mjs', ['tests/out/mmphasedef-w369m.json'], 2, { secSource: 'w369m-branch', node: true,
    after: [],
    quickVerify: false, quickVerifyWhy: '本 1 本の 12 の方位と純関数の数を全部数えても 2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/mmphasedef-w369m.json': META_RUN.concat(['/elapsedS']) },
    note: '第369便m: 門 18(12 の方位の床 —— 状態の単精度から宣言・殺しの試験 1e-12・stretch 6/6/0・classicalMedium と旧名のビット同一・到着の時刻の差 3.669205e-16 s)' }),
  // ==== 第369便m の塊(ここまで)====
  // ==== 第372便b の塊(ここから)====
  // ---- 第372便b(統括の検証項目 R589): **光ファイバージャイロ(円周)の読み口 HP.dfmRingPhase と本 ➿ ringFogToy の器**(段 ring-372b —— 正本 tests/out/ring-w372b.json・
  //   lib tests/lib-w372b-ring.mjs)。静止・台と場ごとの移動で差 0/台に固定・台の回転(版 2 の主 —— 場は回転と一緒に回らない)と回転だけの差の宣言の値・
  //   積分と閉じた式の一致(相対 1e-12)/符号/巻き数/正対照/比べる列(場が台と一緒に回る割合 1・0.5)/決定性/本の形。
  //   記録だけの行(円周を場に対して移動させる置き方・λ₀ で割る数ほか)。html だけを読む・1 プロセス。ほかの段の正本も lib も読まない。所要は第372便b の枝の実測 22 s
  S('ring-372b', 'node tests/exp-w372b-ring.mjs', ['tests/out/ring-w372b.json'], 22, { secSource: 'w372b-branch', node: true,
    after: [],
    quickVerify: false, quickVerifyWhy: '純関数の 2 方向の積分(1 周 40000 歩)を 20 行ほど数えて 20 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ring-w372b.json': META_RUN.concat(['/elapsedS']) },
    note: '第372便b(版 3 —— 第374便b で時計の因子を全速さに): 門 17(受けない入力・主の割る波長と kR 0・静止 0・移動 0・台に固定・台の回転 25.386607・回転だけ 1.269330/25.386607・積分と閉じた式 1e-12・符号・巻き数・正対照 0.2・比べる列 割合 1 で 0・0.5 で 12.597865・決定性・本の形・並進の無い行は時計の 2 つの数え方でビット同一・並進の在る行と前の数え方の行の記録 1e-5・走り直し)' }),
  // ==== 第372便b の塊(ここまで)====
  // ==== 第370便a の塊(ここから)====
  // ---- 第370便a: **論文 2 の 2 つの検査の器**(段 carryforms-370a —— 正本 tests/out/carryforms-w370a.json)。自己を運ぶ式の 2 つの書き方(分子に自分を入れた平均と v を分けた形)の差 6 群 × 2000 組/
  //   否定の対照/玩具/天体が 2 つ(回る枠 4 配置と足した場合 36・並進の枠)/公開の lib carriedVelocity の列。html を読まない純関数・入力のファイルは無い・1 プロセス。
  //   after は import する tests/lib-w335b-carryledger.mjs を使う段 carryledger-335b の after を写す(順序だけ)。所要は第370便a の枝の実測 0.2 s
  S('carryforms-370a', 'node tests/exp-w370a-carryforms.mjs', ['tests/out/carryforms-w370a.json'], 1, { secSource: 'w370a-branch', node: true,
    after: ['obscompare', 'samplestatus', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'axialfield-333b', 'ledger-334b', 'binarylaw-334d'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 12 000 組と天体が 2 つの 40 場合を全部数えても 0.2 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/carryforms-w370a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第370便a: 2 つの書き方の差の最大(全桁 —— record)・否定の対照 (C)(D)・玩具の 2 つの運び方/天体が 2 つ((B)・定義の列・(C) の閉じた形・足した場合 36)/公開の lib の列' }),
  // ==== 第370便a の塊(ここまで)====
  // ==== 第370便b の塊(ここから)====
  // ---- 第370便b(原仮定者の文(2026-12-07)「軸引きずりの捻れ: …」・統括の検証項目 R576): **〈捻れ〉の試しの形の机の器**(段 twistdesk-370b —— 正本 tests/out/twistdesk-w370b.json)。
  //   公開の lib 11 本(第347便e・h・第348便h・c・第350便b・第351便c・第352便k・第353便p・zf・zk・第337便c)を相対の import で呼ぶ。入力のファイルは無い・順序 after に lockdef-353zk・cancelstd-353p
  //   (同じ lib を import する段 —— lockdef-353zk の after は threecols-353zf ほか)。**診断だけ**。**html を読まない**(来歴の対象は純関数の lib —— 領域の宣言なし)。1 プロセス。
  //   正本は第338便c の settleRun で書く。仮の値の lib が閉包に入る(正本の最上位に provisional: true)。所要は第370便b の枝の実測 1 s
  S('twistdesk-370b', 'node tests/exp-w370b-twistdesk.mjs', ['tests/out/twistdesk-w370b.json'], 2, { secSource: 'w370b-branch', node: true,
    after: ['lockdef-353zk', 'cancelstd-353p'],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない・入力のファイルが無い)—— 全部を走らせても数 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/twistdesk-w370b.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS', '/wallSec'] },   // 入力のファイルが無い器 —— /meta/inputs/*/mtime は外す
    note: '第370便b: 零の場面 4/手順と lib の数の相対の差 4/6 つの形 × 読み 2 の 4 つの比べの欄数(各 20 欄)/地球 ÷ 金星の比/並べる列/火星の仮の衛星の格子 56 点 × 2/観測の熱流との桁の差(並べるだけ)' }),
  // ==== 第370便b の塊(ここまで)====
  // ==== 第370便c の塊(ここから)====
  // ---- 第370便c(原仮定者の文(2026-12-13)の確認事項 1・2・統括の検証項目 R577): **歳差の向きの器**(段 gyrodir-370c —— 正本 tests/out/gyrodir-w370c.json。
  //   16 体の〈自転軸を軸引きずりの回転軸へ向ける力〉を自転の向きに 90 度進めた向きと、今の式の歳差の経路の向きの差・太陽と 8 惑星の表・こま 3 例・零試験と否定の対照)。
  //   **html を読まない**(純関数)。入力は tests/data-w318c-solar16-input.json(追跡)と、段 heatbudget-368b の正本 tests/out/heatbudget-w368b.json(/nums/C/g0・/nums/Lhat)・
  //   その lib tests/lib-w368b-heatbudget.mjs の galaxyDeclOf を import する。1 プロセス。所要は第370便c の枝の実測 0.01 s の桁
  S('gyrodir-370c', 'node tests/exp-w370c-gyrodir.mjs', ['tests/out/gyrodir-w370c.json'], 1, { secSource: 'w370c-branch', node: true,
    after: ['heatbudget-368b'],   // 入力の正本を書く段(銀河の極と公転の極を読む)
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 16 体の行とこまと零試験を全部数えても 1 s に満たず、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/gyrodir-w370c.json': META_RUN.concat(['/elapsedS']) },
    note: '第370便c: 門 7(名の当て 16/16・16 体の差 ≤ 1e-14・9 行の角の印字・Ω̂ と L̂ の角・こま 3 例・零試験・否定の対照)/太陽と 8 惑星の表と、Ω̂ を L̂ に替えた比べる列(記録 —— 門にしない)' }),
  // ==== 第370便c の塊(ここまで)====
  // ==== 第370便d の塊(ここから)====
  // ---- 第370便d(原仮定者の文 2026-12-13「ドップラー効果の式については、局所光速と重力赤方偏移の関係を比較する検証を行う」):
  //   **ドップラー効果の式(2026-12-12)と、局所光速・重力赤方偏移の机の器**(段 dopplershift-370d —— 正本 tests/out/dopplershift-w370d.json)。純関数の算術だけ —— **html を読まない**・
  //   ほかの段の正本も lib も読まない(順序の依存なし)。1 プロセス。所要は第370便d の枝の実測 0.02 s(settleRun の 3 回を含む)
  S('dopplershift-370d', 'node tests/exp-w370d-dopplershift.mjs', ['tests/out/dopplershift-w370d.json'], 1, { secSource: 'w370d-branch', node: true,
    after: [],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 6 例の山を運ぶ数えと実の数の 6 行を全部数えても 0.1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/dopplershift-w370d.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },   // 入力のファイル 0(/meta/inputs は空 —— META_RUN の inputs の Pointer は当たらない)
    note: '第370便d: 門 7(運んだ比が宣言の値と 1e-9・場が同じ 2 例で読み 3 つが同じ・止まった 2 つの時計で運んだ比 = N1/N2・零試験・実の数 2 列 × 3 行が宣言の値と 1e-12・印字 7 桁・1 日のマイクロ秒)/読みの差は記録' }),
  // ==== 第370便d の塊(ここまで)====
  // ==== 第370便f の塊(ここから)====
  // ---- 第370便f(統括の検証項目 R580): **周期と長半径の関係の机の器**(段 keplerdesk-370f —— 正本 tests/out/keplerdesk-w370f.json。係数 k の一次の式の差〔整数の分数で 15 点〕・
  //   水星の e での内訳・円の極限・長半径の一定の差・模した測距の 3 例・零試験・否定の対照・公開の文書の在位の字の印字の桁)。**html を読まない**・ファイルを読まない・1 プロセス。
  //   ほかの段の正本も lib も読まない(順序の依存なし)。所要は第370便f の枝の実測 0.1 s
  S('keplerdesk-370f', 'node tests/exp-w370f-keplerdesk.mjs', ['tests/out/keplerdesk-w370f.json'], 2, { secSource: 'w370f-branch', node: true,
    after: [],
    quickVerify: false, quickVerifyWhy: '純関数だけ(html を読まない)—— 式と測距を全部数えても 0.1 s の桁で、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/keplerdesk-w370f.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },   // 入力のファイルは 0 本(/meta/inputs/*/mtime は当たる所が無い)
    note: '第370便f: 門 10(Δk = −11 ちょうど 15 点・水星の k と内訳・円の極限・長半径の差・測距の 3 例と比べる列・零試験・否定の対照・在位の字の印字の桁)—— 状態の札は変えない' }),
  // ==== 第370便f の塊(ここまで)====
  // ==== 第373便a の塊(ここから)====
  // ---- 第373便a(検証項目 R593): **論文の結びの数の、標準の形の記録 5 本**(どれも **html を読まない**・1 プロセス・乱数は決まった種だけ)。前の記録の数(tests/lib-w373a-<名>prev.mjs)と、
  //   走らせる前に置いた幅(tests/lib-w373a-records.mjs の DECL)で比べる。wholerot の after は import する tests/lib-w335b-carryledger.mjs を使う段 carryforms-370a の after を写す(順序だけ)。
  //   planetk は段 solar16table-368b の正本の長半径と離心率を読む。/node・/vsPrev・/residues(teleaberr は /vsSecond・/zeroKindOver も)は、走らせた Node の版で末尾が変わる欄 —— 除外の宣言には入れていない(正本は Node 22 で作る)。所要は第373便a の木の実測
  S('wholerot-373a', 'node tests/exp-w373a-wholerot.mjs', ['tests/out/wholerot-w373a.json'], 10, { secSource: 'w373a-branch', node: true, after: ['obscompare', 'samplestatus', 'inposk1-315c', 'k1confirm-313d', 'k1outer-314c', 'k1em-314c', 'satk1-315d', 'binbooks-322b', 'rdexcess-314a', 'axialheat-326d', 'axialfield-333b', 'ledger-334b', 'binarylaw-334d'],
    quickVerify: false, quickVerifyWhy: '純関数(公開の運ぶ速度の lib を呼ぶ) —— 全部を走らせて 1 分の桁までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/wholerot-w373a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },
    note: '第373便a: 4000 配置 × 6 の相対の量・天体 2 つの枠の取り替え・入れ替え 12・時間発展の比べる列・否定の対照と変異' }),
  S('pairk-373a', 'node tests/exp-w373a-pairk.mjs', ['tests/out/pairk-w373a.json'], 18, { secSource: 'w373a-branch', node: true, after: [],
    quickVerify: false, quickVerifyWhy: '純関数 —— 全部を走らせて 1 分の桁までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/pairk-w373a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },
    note: '第373便a: 置き方 8 × 質量比 6 × 離心率 2 の近点の比と周期・長半径の係数(前の記録の印字の桁)・刻み半分・変異' }),
  S('planetk-373a', 'node tests/exp-w373a-planetk.mjs', ['tests/out/planetk-w373a.json'], 65, { secSource: 'w373a-branch', node: true, after: ['solar16table-368b'],
    quickVerify: false, quickVerifyWhy: '入力のファイル 2 本 —— 全部を走らせて 1 分の桁までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/planetk-w373a.json': META_RUN.concat(['/elapsedS']) },
    note: '第373便a: 惑星 8 つの一次の式の表(相対 1e-9)と、9 体の走り 9 本の平均の恒星周期(有効数字 9 桁)・変異' }),
  S('ringhist-373a', 'node tests/exp-w373a-ringhist.mjs', ['tests/out/ringhist-w373a.json'], 1, { secSource: 'w373a-branch', node: true, after: [],
    quickVerify: false, quickVerifyWhy: '純関数 —— 全部を走らせて 1 分の桁までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/ringhist-w373a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },
    note: '第373便a: 閉じた式・波の山の数え・並進と回転の表 16 行・楕円積分の 1 次の形・1925 年の環の 2 つの列と割合・変異' }),
  S('teleaberr-373a', 'node tests/exp-w373a-teleaberr.mjs', ['tests/out/teleaberr-w373a.json'], 28, { secSource: 'w373a-branch', node: true, after: [],
    quickVerify: false, quickVerifyWhy: '純関数 —— 全部を走らせて 1 分の桁までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/teleaberr-w373a.json': ['/meta/generatedAt', '/meta/code/*/mtime', '/elapsedS'] },
    note: '第373便a: 年周・日周・腕(置き方 2 × 冪 3)・はっきりした境・口径の像・別に書いた計算・変異(速さの一次の形・1 回で切り替わる置き方の時だけの数)' }),
  // ==== 第373便a の塊(ここまで)====
  // ==== 第373便d の塊(ここから)====
  // ---- 第373便d(統括の検証項目 R595): 計算の核を変えない本の器(1 冊 1 段 —— 本を外す時は、その段も一緒に外せる)
  S('boxmove-373d', 'node tests/exp-w373d-boxmove.mjs', ['tests/out/boxmove-w373d.json'], 3, { secSource: 'w373d-branch', node: true,
    after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '1 プロセスで全部走らせても数十秒までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/boxmove-w373d.json': META_RUN.concat(['/elapsedS', '/timing/wallSec']) },
    note: '第373便d: 箱だけが移動する本 🚃 の遅れと、移動と回転を同時にした写しの閉じた式(Node だけ・html を読む・計算の核は変えない)' }),
  S('pairsym-373d', 'node tests/exp-w373d-pairsym.mjs', ['tests/out/pairsym-w373d.json'], 20, { secSource: 'w373d-branch', node: true,
    after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '1 プロセスで全部走らせても数十秒までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/pairsym-w373d.json': META_RUN.concat(['/elapsedS', '/timing/wallSec']) },
    note: '第373便d: 局所重力を対称に置いた等質量の 2 体 👯 の、近点の移動の比(h・h/2・h/4)と、受ける側の写し(Node だけ・html を読む・計算の核は変えない)' }),
  S('psrshape-373d', 'node tests/exp-w373d-psrshape.mjs', ['tests/out/psrshape-w373d.json'], 33, { secSource: 'w373d-branch', node: true,
    after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '1 プロセスで全部走らせても数十秒までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/psrshape-w373d.json': META_RUN.concat(['/elapsedS', '/timing/wallSec']) },
    note: '第373便d: 二重パルサーの質量比と離心率だけを借りた 2 体 ♎ の、近点の移動の比(h・h/2・h/4)と、変異の写し 3 つ(Node だけ・html を読む・計算の核は変えない)' }),
  // ==== 第373便d の塊(ここまで)====
  // ==== 第374便a の塊(ここから)====
  // ---- 第374便a(検証項目 R598): 主の式の本 2 冊(三次元の 2 体に 1PN の式を置いた本)の器
  S('main1pn-374a', 'node tests/exp-w374a-main1pn.mjs', ['tests/out/main1pn-w374a.json'], 4, { secSource: 'w374a-branch', node: true,
    after: ['obscompare', 'samplestatus'],
    quickVerify: false, quickVerifyWhy: '1 プロセスで全部走らせても数十秒までで、簡易一致の窓を持たない',
    volatilePaths: { 'tests/out/main1pn-w374a.json': META_RUN.concat(['/elapsedS', '/timing/wallSec']) },
    note: '第374便a: 主の式の本 2 冊の、1PN の項を入れた時と切った時の近点の進みと、1PN の式(軟化 3 つ・刻み h と h/2。Node だけ・html を読む・計算の核は変えない)' }),
  // ==== 第374便a の塊(ここまで)====
  // ---- 第305便e(決断事項 AN318・AN333・統括の検証項目 R203): **🟪 plutoCharonInertialFit の基線の監査**(引きずり OFF の +7.221 s の内訳 —— 段 closed〔閉じた式と
  //   PLU060 の平均の要素の定義・解の違い・GM の不確かさ〕・soft〔軟化 ε の外挿〕・window〔M1/第 2 周/M4・8/16 公転〕・band〔h/h2/h4〕・mass〔G と GM〕・tide〔三次元の写しと
  //   太陽の潮汐の等価の質点の桁〕・clock〔観察者の時計への換算 —— 記録だけ〕・fix〔宣言を直す案の確かめ〕)。**本の宣言は変えない**。html と paper/data/solar-observations.csv
  //   (record_id で行を引く)を読む・他の正本は読まない(html の生成領域の後)・1 プロセス。W305E_PARTS で段を分けられる。所要は第305便e の枝の実測(正本の elapsedS)
  S('charonaudit-305e', 'node tests/exp-w305e-charonaudit.mjs', ['tests/out/charonaudit-w305e.json'], 160, { secSource: 'w305e-branch', node: true,
    after: ['obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/charonaudit-w305e.json': META_RUN.concat(['/elapsedS', '/soft/rows/*/wallSec', '/window/run16/wallSec', '/band/rows/*/wallSec']) },
    note: '第305便e: 🟪 の基線の監査(引きずり OFF の差 +7.221 s の内訳・観察者の時計の換算は記録だけ・直す案の確かめ —— 宣言は変えない)' }),
  // ---- 第306便a(原仮定者の裁定〔第97報〕AN336・第95報・AN332 の裁定・統括の検証項目 R204): **水星の標的を 1PN + A1 の派生した参照値へ**(生成器と契約〔段 A〕・
  //   水星の k の再フィット n = 2/+1/0〔段 M〕・7 本への移送〔段 T —— 新しい抽出器が主 + 検出器 B・窓 8/16 × 位相 0/半公転 × h/h2/h4〕・二体の対 = 行〔段 R〕・
  //   門〔段 G —— html に書いた在位の 7 本の宣言そのものを走らせて写しとビット同一・🌡️ の fitRecord を作り直して照合〕)。html・凍結の写し tests/data-w306a-decl305.json・
  //   観測の記録 CSV 2 本・第305便b の正本(照合規約 43.0 の k の履歴の列)を読む。1 プロセス。所要は第306便a の枝の実測(正本の elapsedS)
  // <<< w306a 段 an336-306a(統合で他の枝の段と混ざらないように境界を置く)
  S('an336-306a', 'node tests/exp-w306a-an336.mjs', ['tests/out/an336-w306a.json'], 900, { secSource: 'w306a-branch', node: true,
    after: ['gfamily-305b', 'planets3d-299c', 'inertialr2-303b', 'obscompare', 'samplestatus'],
    volatilePaths: { 'tests/out/an336-w306a.json': META_RUN.concat(['/elapsedS', '/timing/*/wallSec'], V_H4_SHADOW) },
    note: '第306便a: 水星の標的を 1PN + A1 の派生した参照値へ —— 生成器と契約・水星の k(n = 2 を宣言・n = +1/0 は対照)・7 本への移送・在位の 7 本の宣言の門(G1〜G3・fitRecord)' }),
  // >>> w306a 段 an336-306a
  // ---- 第306便e(決断事項 AN339 の案 (A)・統括の検証項目 R208): **🟪 plutoCharonInertialFit の宣言の直し (A) の器**(段 decl〔第305便の宣言の写し tests/data-w306e-decl305.json から
  //   案 (A) の宣言を作り html と同じかの門〕・measure〔h/h2/h4 の 8 公転の M1〕・soft〔軟化 ε² の外挿〕・tide〔太陽の潮汐の桁・三次元の写し〕・control〔旧 W_bg の引きずり ON・
  //   第305便の宣言の ON/OFF〕・parent〔🥶 の同じ定義の点検 —— 宣言は変えない〕・record〔fitRecord を測った数から作り本の記録と同じか〕)。html と
  //   paper/data/solar-observations.csv(record_id で行を引く)と凍結の写しを読む・他の正本は読まない(html の生成領域の後)・1 プロセス。W306E_PARTS で段を分けられる。
  //   所要は第306便e の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('charonfix-306e', 'node tests/exp-w306e-charonfix.mjs', ['tests/out/charonfix-w306e.json'], 200, { secSource: 'w306e-branch', node: true,
    after: ['charonaudit-305e', 'obscompare', 'samplestatus'],   // 記録(fitRecord.fixed)が第305便e の監査の正本を名指す・器の関数を import する
    volatilePaths: { 'tests/out/charonfix-w306e.json': META_RUN.concat(['/elapsedS', '/measure/h/wallSec', '/measure/h2/wallSec', '/measure/h4/wallSec', '/soft/rows/*/wallSec']) },
    note: '第306便e: 🟪 の宣言の直し (A)(初期の距離を二体のケプラーの a・引きずり OFF・旧 W_bg は履歴 —— 周期の一致は入力の整合の確かめ)・🥶 の同じ定義の点検' }),
  // ---- 第294便d(原仮定者の裁定(第84報)「較正走行と QA で時間が掛かっているサンプルについて、改善を行う」・統括の検証項目 R151): **時間の内訳**
  //   (較正走行の本ごと・上位 5 本の step/抽出/前置の測定・🌞 の必要窓 / 保存 QA の項目と単位・前置の ms / 鎖の段と全本段の本ごとの走行の印)と、
  //   その場の実測(上位 5 本の μs/步・💍💠🌞 の試験粒子を外した写しの μs/步と single の差・依存閉包の参照実装との全欄一致と所要・
  //   在位/退役の build と loadPreset+32 步・🌛🐌 の μs/步)。**判定の欄なし**(時間だけ)。Chromium 1 本。calaudit を読む(安定 hash は壁時計を除くので、
  //   壁時計だけが変わった calaudit の再走では再利用 —— 正本は生成した時点の記録・常時群にしない)。html の集約(htmlagg)の後の html で測る。
  //   領域は全本(live が内蔵の全本を build する)。所要は第294便d の枝の実測(正本の elapsedS —— 他の枝と同じ容器で並走)
  S('timing294', 'node tests/exp-w294d-timing.mjs', ['tests/out/timing-w294d.json'], 95, { secSource: 'w294d-branch',
    after: ['calaudit', 'dt3', 'kf0', 'samplestatus', 'htmlagg'],
    volatilePaths: { 'tests/out/timing-w294d.json': META_RUN.concat(['/elapsedS']) },
    note: '第294便d: 時間の内訳の器(較正走行・保存 QA・鎖の段 —— 判定の欄なし)とその場の実測(上位 5 本の μs/步・試験粒子を外した写し・閉包の参照実装との一致・退役の上限・二体の μs/步)' }),
];
// ==== 第319便c の塊(ここから)====
// ---- 第319便c(原仮定者の指示(第121報)「時間が掛かっている再生成の段について、時間短縮を行う」・決断事項 AN454・統括の検証項目 R260): **閉じた探索の段を履歴へ**
//   判定の規則 `CLOSED_RULE_319C`(段ごとに 3 つとも満たすときだけ履歴へ —— 満たさない段は現行のまま・理由を `CLOSED_KEEP_319C` に):
//     ① 探索の結論が決断事項に記録された(段の正本の問いが閉じた —— 番号を `closedBy` に)
//     ② 現行の段が正本を入力に読まない(meta.inputs —— lint.regenScope ④「現行の正本の入力に履歴が無い」)
//     ③ 正本を読む QA が凍結の正本として照合できる(器の純関数で正本の行から作り直す —— 今の html を走らせない。上流の正本と突き合わせる照合は、
//        上流の正本のバイトが刻印の sha と同じときだけ作り直し、違えば正本に刻んだ記録〔prefix の same/compared〕を照合する —— docs.satMeas317a・docs.satN317b)
//   表の S(...) の行は書き換えない(器の名・secSource の行は当時の実測の記録として残す —— 役割と secSource をこの塊で上書きし、元の秒は secMeasured に残す)。
//   **走らせない**: 計画は常に「履歴」(planRegen)・鎖に乗らない・正本は第317便の走行のまま(lint.provenanceMeta は ①⑤ の形だけ)。
export const CLOSED_RULE_319C = Object.freeze({ version: 'w319c-closed-1', criteria: ['decision-recorded', 'no-current-reader', 'qa-frozen-ok'] });
export const HISTORY_319C = Object.freeze([
  Object.freeze({ key: 'satmeas-317a', closedBy: ['AN442', 'AN450'], why: '衛星 6 本の測る量と予算の探索(第317便a)—— 共通の測る量 M0・HARM_RULE を緩めない(AN442)・三体の測る量の既定は第318便b の契約(AN450 —— 正本 satnext-318b)。現行の段は正本を読まない' }),
  Object.freeze({ key: 'satn-317b', closedBy: ['AN441'], why: '衛星の物理の軸の探索(第317便b —— G_loc の n・K1-Y(n)・K2 の半径の方針)—— 在位は n = 2・K1 のまま・衛星での K2 の調査は閉じる(AN441)。現行の段は正本を読まない' }),
]);
/** 履歴へ移さない探索の段(② に当たる —— 現行の正本の上流)。 */
export const CLOSED_KEEP_319C = Object.freeze([
  Object.freeze({ key: 'satcut-317c', why: '② 現行の正本 satnext-318b(第318便b)が meta.inputs に読む(64 公転の M0 のビット同一の照合と二体の参照)' }),
  Object.freeze({ key: 'sath-316d', why: '② 現行の段 satcut-317c・satan-317d が読む(通過の窓の照合)—— satcut-317c が現行の間は残す' }),
  Object.freeze({ key: 'satk1-315d', why: '② 現行の段 sath-316d・satan-317d が読む' }),
]);
export const HISTORY_SEC_SOURCE_319C = '履歴(第319便c で登録 —— 走らせない)';
for (const h of HISTORY_319C) {
  const st = REGEN_STEPS.find((z) => z.key === h.key);
  if (!st) continue;
  st.secMeasured = { sec: st.sec, secSource: st.secSource };
  st.role = 'history'; st.secSource = HISTORY_SEC_SOURCE_319C; st.closedBy = h.closedBy.slice();
  st.note = '第319便c(R260): 閉じた探索の段 —— ' + h.why + '。**再生成しない**(計画は常に「履歴」)。元の注: ' + (st.note || '');
}
// ==== 第336便a の塊(履歴へ —— ここから)====
// ---- 第336便a(原仮定者の指示(2026-11-12 —— 第137報)「『初速を観測の値に戻し』が余計なので記録に戻す」「朔望月の換算は分かりにくかったので無くす」・統括の検証項目 R335):
//   🌘 earthMoonRealKF1 を第297便a の記録へ戻したので、今の 🌘 を読むと写しの照合が外れる 2 段を**履歴**(role:'history' —— 計画は常に「履歴」・鎖に乗らない)へ回した。
//   正本は凍結の記録として残す(読む QA は世代の条件で形だけを見る)。現行の段 emonly-300b が参照値として読んでいた synodic-299b の段 sun3d は凍結の写し
//   tests/data-w336a-sun3d299b.json へ移した(現行の正本の入力に履歴の正本を置かない —— QA lint.regenScope ④)。表の S(...) の行は書き換えない(元の秒は secMeasured)
export const HISTORY_SEC_SOURCE_336A = '履歴(第336便a で登録 —— 走らせない)';
export const HISTORY_336A = Object.freeze([
  Object.freeze({ key: 'refit-298b', why: '🌘 の f=1 の再フィット(第298便b)と周期優先(第298便e)—— 本は第297便a の記録へ戻った(f=0.998777511)。器は f=1 の写しを本から作るので今の本では記録と照合しない。現行の段は正本を読まない' }),
  Object.freeze({ key: 'synodic-299b', why: '🌘 の朔望月(第299便b)—— 朔望月の換算は内蔵の本から外した(公転周期は恒星月で読む)。器の段 fit は本の D0pull を写すので今の本では記録と照合しない。参照値の段 sun3d は凍結の写し tests/data-w336a-sun3d299b.json(現行の段 emonly-300b が読む)' }),
]);
for (const h of HISTORY_336A) {
  const st = REGEN_STEPS.find((z) => z.key === h.key);
  if (!st) continue;
  st.secMeasured = { sec: st.sec, secSource: st.secSource };
  st.role = 'history'; st.secSource = HISTORY_SEC_SOURCE_336A;
  st.note = '第336便a(R335): ' + h.why + '。**再生成しない**(計画は常に「履歴」)。元の注: ' + (st.note || '');
}
// ==== 第336便a の塊(履歴へ —— ここまで)====
// ---- 第319便c(R260): **presets "all" の段の絞り込み**と **AN454(領域の宣言の無い段に REGEN_SCOPE)** の記録(段ごとの扱いと根拠 —— QA docs.regenShort319c が器の宣言と照合する)
//   ・絞った段(`NARROWED_319C`): 器と lib の下限(deriveScope)が名指しの本の集合で、器の REGEN_SCOPE だけが "all" だった段。'lib-find' は
//     tests/lib-w299c-planets3d.mjs(太陽と惑星の元の本 2 本)・tests/lib-w300c-saturnring3d.mjs(💍 と 🟡)が allPresets() を変数に受けて .find で引いていた
//     (下限が "all" になる形)のを .find で直に引く形にした段・'declared-wide' は下限が元から名指しの本だった段。宣言の presets = 下限 ∪ 器が import する
//     凍結の写しの lib(tests/lib-w3xx?-pre.mjs・lib-w315c-legacy7.mjs)のデータの本の ID(門を本ごとに引くので、写しの本の宣言が変われば作り直す)。
//     値は同じ(.find の結果の本は同じ —— 本の ID は一意)。実行時に器が中身を読んだ本が宣言の内にあることは枝の探索で確かめた(PHYSICS〔第319便c〕)。
//   ・"all" のまま残す段(`KEEP_ALL_319C`): 下限の機械の読みは名指しの本だが、器が文字列の式(evalExpr)・別の器の関数の本文・別の器の子プロセスで内蔵の全本を数える段。
//   ・AN454(`AN454_319C`): html を読む宣言の無い段のうち所要の大きい段に REGEN_SCOPE(器と lib の下限 —— scopeStamp で刻む)。付けない段は理由つき(`AN454_SKIP_319C`)。
//     宣言の無い 45 段のうち 21 段は html を読まない(対象が lib・CSV —— nsgrid・galaxyproto・nsmode ほか —— 領域の宣言は当たらない。html の変更では元から作り直さない)。
export const NARROWED_319C = Object.freeze([
  ...['shell-304b', 'k1confirm-313d', 'k1em-314c', 'k1outer-314c', 'pairnorm-305a', 'planet3-311d', 'periodn-306b', 'inertialr2-303b', 'gfamily-305b', 'confirm-312d', 'inposk1-315c',
    'mdsweep-310d', 'an336-306a', 'galaxialrd-312b', 'galaxial-311b', 'planets3d-299c', 'galaxialrdm-313b', 'shell-304a'].map((key) => Object.freeze({ key, via: 'lib-find', lib: 'tests/lib-w299c-planets3d.mjs' })),
  Object.freeze({ key: 'saturnring3d-300c', via: 'lib-find', lib: 'tests/lib-w300c-saturnring3d.mjs' }),
  ...['clusterStable', 'moon3d-298c', 'drag3d-298c', 'coord3d-298a', 'jeans286'].map((key) => Object.freeze({ key, via: 'declared-wide', lib: null })),
]);
export const KEEP_ALL_319C = Object.freeze([
  Object.freeze({ key: 'pn1', why: '文字列の式 evalExpr で HP.allPresets().filter(geoPN)・.map(id)・.length を読む(内蔵の全本の数え上げ)' }),
  Object.freeze({ key: 'pnsource286', why: '文字列の式 evalExpr で HP.allPresets().filter(scaleExp)・.map(id) を読む(内蔵の全本の数え上げ)' }),
  Object.freeze({ key: 'pnsources291', why: '文字列の式 evalExpr の中で for (const p of HP.allPresets()) —— 内蔵の全本を回す' }),
  Object.freeze({ key: 'refit-297a', why: 'vm で BUILTIN_PRESETS を読み .filter(geoPN ≥ 2) で本を選ぶ(内蔵の全本の数え上げ)' }),
  Object.freeze({ key: 'eihdiag287', why: '較正走行の器 tests/exp-w249b-calaudit.mjs の関数の本文を html の中で評価する(本文の読みは機械の下限に出ない)' }),
  Object.freeze({ key: 'tpsign', why: '較正走行の器を子プロセス(--only)で走らせる(子プロセスの読みは機械の下限に出ない)' }),
]);
export const AN454_319C = Object.freeze([
  Object.freeze({ key: 'galaxychain', harness: 'tests/exp-w281b-galaxychain.mjs' }),
  Object.freeze({ key: 'galaxylite', harness: 'tests/exp-w274c-galaxylite.mjs' }),
  Object.freeze({ key: 'strain', harness: 'tests/exp-w281d-strain.mjs' }),
  Object.freeze({ key: 'd0audit', harness: 'tests/exp-w275b-d0audit.mjs' }),
  Object.freeze({ key: 'bgbudget', harness: 'tests/exp-w277d-bgbudget.mjs' }),
]);
export const AN454_SKIP_319C = Object.freeze([
  Object.freeze({ key: 'galaxyprof2', why: '器が停止関数 render を名で読む(描画の時間の測定 —— lint.scopeStop ② に当たる)' }),
  Object.freeze({ key: 'galaxyprof', why: '基点 html($BASE_HTML)と今の html の 2 つを比べる器(領域は今の html の 1 つだけを刻む)' }),
  Object.freeze({ key: 'needmesh', why: '基点 html($BASE_HTML)と今の html の 2 つを比べる器' }),
  Object.freeze({ key: 'bh90', why: '来歴を独自の measurementStamp で刻む器(provenanceMeta の形でない —— 器の書き直しは次便)' }),
  Object.freeze({ key: '(15 段)', why: 'twobody・meshnod0・d0audit2・bgcompose・sphereKernel・qsplit・rpar・nslockledger・bhcore・presetaxes・bgfield・bgpredict・selfinertia・rotorledger・slipaudit(見積り 0〜8 s —— 合わせて約 25 s)'
    + '—— 次に器を触る便で' }),
]);
// ==== 第319便c の塊(ここまで)====
// ==== 第320便d の塊(ここから)====
// ---- 第320便d(統括の検証項目 R265 —— 運用の正本 追記 38 ⑨「段の writes に無い副産物の md は段階コミットの脚本が拾わない」): **段の副産物の md を段の書きに**。
//   器が outs の外に書く一覧の md(生成物 —— 手で直さない)を段の `byproducts` に宣言し、`writesOf`(outs + merges + byproducts)に入れる。
//   touches にも残す(touches を含めた書き手の全順序 touchUnordered と html を書く段の検査は従来どおり)。kf0ledger-old と kf0ledger は同じ md を書く ——
//   after で全順序(kf0ledger の after に kf0ledger-old —— 第310便c)なので書込排他の鍵が重なっても並ばない。表の版(REGEN_TABLE_VERSION)は変えない
//   (段の判定 planRegen は writes を使わない —— 済み印の契約の policy と鎖の JSON の writes だけが変わる。本便は全段の鎖)。QA lint.byproducts320
export const BYPRODUCTS_320D = Object.freeze({
  samplestatus: Object.freeze(['docs/SAMPLE_STATUS.md']),
  families: Object.freeze(['docs/FAMILIES.md']),
  'kf0ledger-old': Object.freeze(['docs/KF0_LEDGER.md']),
  kf0ledger: Object.freeze(['docs/KF0_LEDGER.md']),
  issues: Object.freeze(['docs/CALIBRATION_ISSUES.md']),
});
for (const st of REGEN_STEPS) {
  const b = BYPRODUCTS_320D[st.key];
  if (!b) continue;
  st.byproducts = b.slice();
  st.touches = [...new Set((st.touches || []).concat(b))];
}
// ==== 第320便d の塊(ここまで)====
// ==== 第323便b の塊(ここから)====
// ---- 第323便b(原仮定者の指示(2026-11-01)「今後は、サンプルの変更だけでは、全行程を再実行しない様にする」・決断事項 AN517/AN518・統括の検証項目 R276):
//   **順序だけの依存**(after の辺のうち、上流が書くファイルを読まない辺)を機械で分ける。after には
//     data  … 上流の書くファイル(outs・merges・byproducts・touches —— html を除く)を読む辺: 正本の meta の入力(inputs[]・inputsStable[]・target)に在る /
//              器の本文(cmd の器と `from './x.mjs'` の閉包・注釈を除く)がファイルの名(相対パスか基本名)を名指す / 同じファイルを書く(書きの順)/
//              上流の after の閉包の段が書くファイルを読む(推移の読みの運び手)/ meta も器の本文も引けない(保守側)
//     html  … 上流が beta/index.html を書く段(生成領域の htmlRegions・集約段 htmlAggregate・touches の html)で、自分は html を読む(htmlReadOf ≠ none)が
//              上流の他のファイルは読まない辺 —— 鎖の中で html が実際に変わったときだけ自分の判定を引き直す(冪等なら広がらない)
//     order … どちらでもない(並べるだけ)
//   が混ざっている。手で上書きする欄: 段の `afterOrderOnly`(順序だけと宣言する上流の key の並び)・`afterData`(データの依存と宣言する上流の key の並び)。
//   使う所: planRegen の依存の伝播(順序だけの辺は recheck を広げない —— その段は reuse のまま `hold` に上流を記録)・chainInputSpecs(順序だけの辺の
//   上流の書くファイルを済み印の契約の入力に入れない)・buildChain(gate の速い判定の上流 fastUps = データの辺の上流だけ)。正本の判定(ownStatus)は変えない。
export const AFTER_KIND_VERSION = 'w323b-afterkind-1';
/**
 * 段ごとの after の辺の種類(Map key → Map 上流 → {kind:'data'|'html'|'order', why})。純関数(ファイルは読むだけ)。
 * @param {{root?:string, steps?:Array, metaOf?:Function, readText?:Function}} o root も readText も無い(stub)ときは本文が引けない —— 全部 data(保守側)
 */
export function afterDepKinds(o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const root = opt.root ? String(opt.root).replace(/\/$/, '') : null;
  const metaOf = opt.metaOf || (root ? (f) => readMetaAt(root, f) : null);
  const by = new Map(steps.map((z) => [z.key, z]));
  const C = afterClosure(steps);
  const W = writersMap(steps);
  const textMemo = new Map();
  const textOf = (st) => {
    if (!textMemo.has(st.key)) { const m = (root || opt.readText) ? harnessClosureTexts(st, root, opt.readText) : new Map(); textMemo.set(st.key, [...m.values()].join('\n')); }
    return textMemo.get(st.key);
  };
  const filesOf = (s) => [...new Set(writesOf(s).concat(s.touches || []))].filter((f) => f !== HTML_TARGET);
  const writesHtml = (s) => (s.htmlRegions || []).length > 0 || !!s.htmlAggregate || (s.touches || []).includes(HTML_TARGET);
  const res = new Map();
  for (const st of steps) {
    if (st.role === 'history') continue;
    const rows = new Map();
    const metas = (st.outs || []).map((f) => (metaOf ? metaOf(f) : null));
    const metaFiles = new Set();
    for (const m of metas) if (m) { for (const z of [...(m.inputs || []), ...(m.inputsStable || [])]) if (z && z.file) metaFiles.add(z.file); if (m.target) metaFiles.add(m.target); }
    const mine = new Set(writesOf(st).concat(st.touches || []));
    const text = textOf(st);
    const known = !!text || (metas.length > 0 && metas.every((m) => !!m));
    // 器の本文が名指すファイルの基本名(.json・.md・.csv —— 相対パスで書いても基本名で拾う)
    const names = new Set(text ? (text.match(/[A-Za-z0-9_.-]+\.(?:json|md|csv)\b/g) || []) : []);
    const reads = (f) => metaFiles.has(f) || names.has(f.split('/').pop());
    let hr = null;
    const htmlKind = () => { if (!hr) hr = htmlReadOf(st, { root, metaOf, readText: opt.readText }); return hr.kind; };
    for (const d of (st.after || [])) {
      const ds = by.get(d);
      if (!ds) continue;
      if ((st.afterData || []).includes(d)) { rows.set(d, { kind: 'data', why: '宣言 afterData' }); continue; }
      if ((st.afterOrderOnly || []).includes(d)) { rows.set(d, { kind: 'order', why: '宣言 afterOrderOnly' }); continue; }
      if (!known) { rows.set(d, { kind: 'data', why: '正本の meta も器の本文も引けない(保守側)' }); continue; }
      const own = filesOf(ds);
      const same = own.filter((f) => mine.has(f));
      if (same.length) { rows.set(d, { kind: 'data', why: '同じファイルを書く(書きの順): ' + same[0] }); continue; }
      const direct = own.filter(reads);
      if (direct.length) { rows.set(d, { kind: 'data', why: (metaFiles.has(direct[0]) ? '正本の meta の入力: ' : '器の本文が名指す: ') + direct[0] }); continue; }
      // 推移: 上流の after の閉包の段が書くファイルを読み、その書き手が自分の直の依存(after ∪ 正本の meta の入力の書き手 —— planRegen の deps)に無い(この辺が運ぶ)
      const directDeps = new Set(st.after || []);
      for (const f of metaFiles) for (const w of (W.get(f) || [])) directDeps.add(w);
      let carry = null;
      for (const u of (C.get(d) || [])) {
        if (directDeps.has(u) || u === st.key) continue;
        const us = by.get(u); if (!us || us.role === 'history') continue;
        const f = filesOf(us).find(reads);
        if (f) { carry = u + ' の ' + f; break; }
      }
      if (carry) { rows.set(d, { kind: 'data', why: '上流の閉包の段の書くファイルを読む: ' + carry }); continue; }
      if (writesHtml(ds) && htmlKind() !== 'none') { rows.set(d, { kind: 'html', why: '上流は html を書く・自分は html を読む(' + htmlKind() + ')—— 上流の他のファイルは読まない' }); continue; }
      rows.set(d, { kind: 'order', why: '上流の書くファイルを読まない(並べるだけ)' });
    }
    res.set(st.key, rows);
  }
  return res;
}
/** 段 k の上流 d の辺が順序だけ(html か order)か。kinds は afterDepKinds の戻り。 */
export function isOrderOnlyDep(kinds, k, d) { const r = kinds && kinds.get(k) && kinds.get(k).get(d); return !!r && r.kind !== 'data'; }
/** 種類の数(段の辺の数え —— 報告と QA 用)。 */
export function afterKindCounts(kinds) {
  const c = { data: 0, html: 0, order: 0, steps: 0, orderOnlySteps: 0 };
  for (const [, rows] of kinds) {
    if (!rows.size) continue;
    c.steps++;
    let any = false;
    for (const r of rows.values()) { c[r.kind]++; if (r.kind !== 'data') any = true; }
    if (any) c.orderOnlySteps++;
  }
  return c;
}
/**
 * 第323便b の自己試験(regen-chain --self-test の (t) と QA lint.regenOrderOnly323 が呼ぶ):
 *   t1 … afterDepKinds の型(stub の表と器の本文 —— meta の入力・器の名指し・同じファイル・推移の運び手・html・order・宣言の上書き・本文が引けない)
 *   t2 … gate の速い判定(stub の鎖を bash で 4 回: html 不変 → データの上流が走った段と fastOk の無い段だけ --gate・順序だけの上流の段とその下流は速い判定 /
 *        上流が html を書き換える → 全部の gate が --gate / REGEN_FASTGATE=0 → 全部 --gate / REGEN_FASTGATE=shadow → 全部 --gate で影の行〔段 fast=… gate=…〕)
 *   t3 … --gate の o.only(行だけ)の自分の判定が全段の計画の行と同じ(o.plan を渡したとき —— 状態ごとに 1〜2 段)
 * @param {{root:string, tmpDir?:string, plan?:object, html?:string}} o
 */
export async function w323bChainProbe(o) {
  const root = String(o.root).replace(/\/$/, '');
  const res = { t1: null, t2: null, t3: null };
  // t1
  {
    const mk = (k, x) => Object.assign({ key: k, cmd: 'node tests/exp-' + k + '.mjs', outs: ['tests/out/' + k + '.json'], role: 'current', sec: 1 }, x || {});
    const st = [mk('w0'), mk('hw', { outs: [], htmlAggregate: true, touches: [HTML_TARGET] }), mk('rm', { after: ['w0'] }), mk('rn', { after: ['w0'] }),
      mk('rh', { after: ['hw'] }), mk('rx', { after: ['hw'] }), mk('rs', { after: ['w0'], touches: ['tests/out/w0.json'] }), mk('wc', { after: ['w0'] }),
      mk('rc', { after: ['wc'] }), mk('ro', { after: ['w0'], afterOrderOnly: ['w0'] }), mk('rd', { after: ['hw'], afterData: ['hw'] }), mk('ru', { after: ['w0'] })];
    const txt = { 'tests/exp-rn.mjs': "const J = read('tests/out/w0.json');", 'tests/exp-rc.mjs': "fs.readFileSync(path.join('tests','out','w0.json'))", 'tests/exp-rh.mjs': "load('beta/index.html')",
      'tests/exp-rx.mjs': 'compute()', 'tests/exp-rm.mjs': 'x()', 'tests/exp-rs.mjs': 'y()', 'tests/exp-wc.mjs': 'z()', 'tests/exp-ro.mjs': "read('w0.json')", 'tests/exp-rd.mjs': 'q()' };
    const metas = { 'tests/out/rm.json': { inputs: [{ file: 'tests/out/w0.json' }] }, 'tests/out/rx.json': { target: 'tests/lib-x.mjs', inputs: [] }, 'tests/out/rh.json': null };
    const K = afterDepKinds({ steps: st, readText: (rel) => (rel in txt ? txt[rel] : null), metaOf: (f) => (f in metas ? metas[f] : null) });
    const kd = (k, d) => (K.get(k) && K.get(k).get(d) ? K.get(k).get(d).kind : null);
    const want = { 'rm←w0': 'data', 'rn←w0': 'data', 'rh←hw': 'html', 'rx←hw': 'order', 'rs←w0': 'data', 'wc←w0': 'order', 'rc←wc': 'data', 'ro←w0': 'order', 'rd←hw': 'data', 'ru←w0': 'data' };
    const got = Object.fromEntries(Object.keys(want).map((e) => [e, kd(e.split('←')[0], e.split('←')[1])]));
    res.t1 = { got, ok: Object.keys(want).every((e) => got[e] === want[e]),
      note: 'rm(meta の入力)・rn(器の名指し)・rs(同じファイル)・rc(推移 —— wc の閉包の w0 を読む)・rd(宣言 afterData)・ru(本文も meta も引けない)→ data / rh → html / rx・wc → order / ro(宣言 afterOrderOnly)→ order' };
  }
  // t2: stub の鎖(bash)
  if (o.tmpDir) {
    const cp = await import('node:child_process');
    const tmp = String(o.tmpDir).replace(/\/$/, '');
    fs.mkdirSync(tmp + '/tools', { recursive: true }); fs.mkdirSync(tmp + '/out', { recursive: true });
    // 自分の判定の stub(--gate を呼ばれた段を記録して「再利用」10 を返す)
    fs.writeFileSync(tmp + '/tools/regen-chain.mjs', "import fs from 'node:fs'; const a = process.argv; const k = a[a.indexOf('--gate') + 1]; fs.appendFileSync('gatecalls.txt', k + '\\n'); process.exit(10);\n");
    const mk = (k, cmd, after) => ({ key: k, cmd, outs: ['out/' + k + '.json'], after: after || [], role: 'current', sec: 1 });
    const steps = [mk('u1', 'echo "{\\"v\\":1}" > out/u1.json && if [ -n "${W323B_TOUCH:-}" ]; then echo "<!-- x -->" >> page.html; fi'),
      mk('g1', 'echo g1 > out/g1.json', ['u1']), mk('g2', 'echo g2 > out/g2.json', ['u1']), mk('g3', 'echo g3 > out/g3.json', ['g2']), mk('g4', 'echo g4 > out/g4.json', ['u1'])];
    const kinds = new Map([['u1', new Map()], ['g1', new Map([['u1', { kind: 'data' }]])], ['g2', new Map([['u1', { kind: 'html' }]])], ['g3', new Map([['g2', { kind: 'data' }]])], ['g4', new Map([['u1', { kind: 'order' }]])]]);
    const plan = { htmlSha256: null, steps: [{ key: 'u1', status: 'regen', ownStatus: 'regen' }, { key: 'g1', status: 'recheck', ownStatus: 'reuse', prodDeps: ['u1'] },
      { key: 'g2', status: 'reuse', ownStatus: 'reuse', hold: ['u1'] }, { key: 'g3', status: 'reuse', ownStatus: 'reuse' }, { key: 'g4', status: 'reuse', ownStatus: 'regen' }] };
    const deps = tableDeps({ steps });
    const run = (envX) => {
      for (const f of ['gatecalls.txt']) { try { fs.rmSync(tmp + '/' + f); } catch { /* 無い */ } }
      fs.rmSync(tmp + '/log', { recursive: true, force: true });
      fs.writeFileSync(tmp + '/page.html', '<html>stub</html>\n');
      const sha = crypto.createHash('sha256').update(fs.readFileSync(tmp + '/page.html')).digest('hex');
      const chn = buildChain(Object.assign({}, plan, { htmlSha256: sha }), { steps, deps, afterKinds: kinds });
      const sh = chainShell(chn, { lanes: 2, htmlSha: sha });
      fs.writeFileSync(tmp + '/chain.sh', sh);
      const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: tmp + '/log', REGEN_TOOL: root + '/tools/regen-chain.mjs', REGEN_HTML: 'page.html', REGEN_ENV_BROWSER: '0' }, envX || {});
      delete env.REGEN_PLAN_HTML_SHA;
      const r = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp, timeout: 120000 });
      let calls = []; try { calls = fs.readFileSync(tmp + '/gatecalls.txt', 'utf8').split('\n').filter(Boolean).sort(); } catch { calls = []; }
      const fast = (r.stdout.match(/\[再利用・速い判定\] (\S+?)\(/g) || []).map((z) => z.replace(/^\[再利用・速い判定\] /, '').replace(/\($/, '')).sort();
      const marks = {}; for (const k of ['g2', 'g3']) { try { marks[k] = fs.readFileSync(tmp + '/log/done/' + k + '.done', 'utf8').split('\n')[0]; } catch { marks[k] = null; } }
      return { rc: r.status, calls, fast, marks, modes: Object.fromEntries(Object.entries(chn.steps).map(([k, x]) => [k, x.mode + (x.fastOk ? '+fast' : '') + ':' + (x.fastUps || []).join('|')])) };
    };
    const A = run(null), B = run({ W323B_TOUCH: '1' }), C = run({ REGEN_FASTGATE: '0' }), D = run({ REGEN_FASTGATE: 'shadow' });
    let shadowLines = []; try { shadowLines = fs.readFileSync(tmp + '/log/fastgate-shadow.txt', 'utf8').split('\n').filter(Boolean).sort(); } catch { shadowLines = []; }
    D.shadow = shadowLines;
    const j = (x) => JSON.stringify(x);
    res.t2 = { A, B, C, D, ok: A.rc === 0 && j(A.calls) === j(['g1', 'g4']) && j(A.fast) === j(['g2', 'g3']) && /^reuse .* fast$/.test(A.marks.g2 || '')
      && B.rc === 0 && j(B.calls) === j(['g1', 'g2', 'g3', 'g4']) && B.fast.length === 0 && C.rc === 0 && j(C.calls) === j(['g1', 'g2', 'g3', 'g4']) && C.fast.length === 0
      && D.rc === 0 && j(D.calls) === j(['g1', 'g2', 'g3', 'g4']) && D.fast.length === 0 && j(shadowLines) === j(['g1 fast=no gate=10', 'g2 fast=reuse gate=10', 'g3 fast=reuse gate=10', 'g4 fast=no gate=10']) };
  }
  // t3: --gate の行だけ = 全段の計画の行
  if (o.plan) {
    const pick = [];
    for (const s of ['regen', 'reuse', 'recheck', 'always']) for (const r of (o.plan.steps || []).filter((z) => z.status === s).slice(0, s === 'reuse' || s === 'recheck' ? 2 : 1)) pick.push(r);
    const rows = pick.map((r) => { const p = planRegen({ root, html: o.html, only: [r.key] }); const x = p.steps[0] || {}; return { key: r.key, full: r.ownStatus, only: x.ownStatus, n: p.steps.length }; });
    res.t3 = { rows, ok: rows.length > 0 && rows.every((z) => z.full === z.only && z.n === 1) };
  }
  res.ok = Object.values(res).filter((z) => z && typeof z === 'object').every((z) => z.ok !== false);
  return res;
}
// ==== 第323便b の塊(ここまで)====

/**
 * 第285便f(原仮定者の裁定(第75報)AN53): **html 全体を刻む段**(正本の meta.target が beta/index.html・完全な領域の宣言なし —— 第285便f の
 * 基点 b92ffa1 の正本の meta から機械で数えた 27 段)。samplestatus(beta/index.html の生成領域を書く)の**後**に置く。
 * samplestatus の上流(calaudit・dt3・kf0・charonwin)と、samplestatus が読む正本の書き手は含めない(循環を作らない)。
 * 検出は `tableDepsAudit` の `beforeSamplestatus`(正本の meta から引き直す —— 新しい段が足されても見落とさない)。
 */
// 第293便a(R141): kfgate は履歴(再生成しない)へ移したので外した(履歴の段は計画に乗らず samplestatus の前後を問わない)
export const W285F_AFTER_SAMPLESTATUS = ['bh90', 'd0audit', 'qsplit', 'twobody', 'rpar', 'nslockledger', 'bhcore', 'galaxylite', 'galaxyprof2',
  'meshnod0', 'presetaxes', 'bgfield', 'd0audit2', 'bgpredict', 'selfinertia', 'slipaudit', 'bgbudget', 'bgcompose', 'sphereKernel',
  'galaxyprof', 'needmesh', 'kf0ledger-old', 'kf0ledger', 'galaxychain', 'rotorledger', 'strain'];
for (const st of REGEN_STEPS) if (W285F_AFTER_SAMPLESTATUS.includes(st.key) && !(st.after || []).includes('samplestatus')) st.after = (st.after || []).concat(['samplestatus']);
// 第288便f(AN90): samplestatus の後に置いた段(書いた後の html・一覧 md を読む)は、集約段 htmlagg の後へ(html は集約段が 1 回だけ書く)
for (const st of REGEN_STEPS) if (st.key !== 'htmlagg' && (st.after || []).includes('samplestatus') && !(st.htmlRegions || []).length && !(st.after || []).includes('htmlagg')) st.after = st.after.concat(['htmlagg']);
// ==== 第311便c の塊(ここから)====
// 第311便c(統括の検証項目 R228): **段の所要の見積りを前回の鎖の実測で更新する**(表の `sec` は器を足した枝の実測 —— 便ごとに古くなる。
//   第310便の鎖 2 では synodic-299b の見積り 13,055 s に実測 5,214 s・refit-297a 7,032 s に 1,962 s)。実測の所要は表の外のファイル
//   `tests/data-w311c-regensec.json`(`node tools/regen-chain.mjs --calibrate <timeline> --apply` が書く)に置き、読み込みの時に段の `sec` を
//   上書きする(元の値は `secTable`・`secTableSource` に残す)。**表の本文を書き換えない**: 表(この lib)は families・timing294 の正本の
//   meta.code に入るので、本文を書き換えると 2 段の計画が regen になり、済み印の契約の code も変わる。`sec` は済み印の契約の policy にも
//   計画の判定(planRegen)にも入らない —— 優先度(臨界路 `chainPriority`)・ready queue の予約(`readyPick`)・模擬の見積りにだけ使う。
//   timing294 は `sec` を正本に写すので、このファイルを入力(meta.inputs)に持つ(書き換えれば timing294 だけが regen)。
export const REGEN_SEC_FILE = 'tests/data-w311c-regensec.json';
export const REGEN_SEC_VERSION = 'w311c-regensec-1';
export const REGEN_SEC = (() => { try { return JSON.parse(fs.readFileSync(new URL('./data-w311c-regensec.json', import.meta.url), 'utf8')); } catch { return null; } })();
for (const st of REGEN_STEPS) {
  const m = REGEN_SEC && REGEN_SEC.version === REGEN_SEC_VERSION && REGEN_SEC.steps ? REGEN_SEC.steps[st.key] : null;
  if (!m || !Number.isFinite(m.sec) || m.sec < 0 || st.role === 'history') continue;
  st.secTable = st.sec; st.secTableSource = st.secSource;
  st.sec = m.sec; st.secSource = m.source || REGEN_SEC.source || REGEN_SEC_FILE;
}
// ==== 第311便c の塊(ここまで)====
// ==== 第324便c の塊(ここから)====
// 第324便c(統括の検証項目 R281 —— 第323便の統括の手順で決めたこと「quickVerify:'long' の名簿は次の便」・決断事項 AN517/AN518 の「簡易一致を使わない段: 步か受理器を
//   変えた便の長期の量の段」): **長期の量の名簿**(段の宣言 quickVerify:'long' —— tests/lib-w323b-quick.mjs の quickShadow が、步の関数・受理器・S._core が
//   変わった便〔か変わったか分からない便〕では候補から外す)。選び方: 煙試験の窓(SMOKE_KNOBS の env か段の宣言 quickWindow)を持つ段のうち、**正本の物理の値の
//   主な量が窓より長い積分でしか出ない**(近点の移動・周期・永年の歳差・三体の効果・長い走行で出る事象)段で、**窓がその量の段を走らせない・公転を縮める**もの
//   (正本の欄の走査と器の頭の注記と窓の注記で選んだ —— 枝の探索 scan-long の表)。外した段の理由: 純関数の器(bgequiv・bgbudget・bgbudget2・corefield は
//   html の步を使わない)・短い時間の量だけの器(shapetoy・shapecrit・dyncenter・geo4-295b・chain-296c・clone-301f・axialsign-302e・spinavg-305d・rotframe-306d・
//   dragest-318d・srcradius-319b・srcheat-320a・jexplore-320b・nbcompose-320c・geo2v3-321a・geo2flat-322a・galfield-321c・fieldcontract-322c)。
//   **形**(枝 c が決める —— 既定値で動く): 段の行に quickVerify を書いた段はその宣言が先(名簿は上書きしない)。名簿に在って行に宣言の無い段へ
//   `quickVerify:'long'`・`quickVerifyWhy`・`quickVerifySource`(名簿の版)を読み込みの時に入れる(段の行の本文は書き換えない —— 他の枝の行と衝突しない)。
//   **新しい段は行に `quickVerify`(長期の量なら 'long'・使わないなら false + quickVerifyWhy)を宣言する**か、この名簿に足す。名簿の鍵は表の現行の段(QA lint.quickBoundary324c)。
export const QUICK_LONG_VERSION = 'w324c-quicklong-1';
export const QUICK_LONG_ROSTER = Object.freeze({
  'timestd-297c': '全本を 8 公転(dt と dt/2)—— 周期 pMeas・終端の a・e のずれ(窓は 2 公転/60 步)',
  'synodic-299b': '朔望月と近点の回転の周期・1 近点あたりの傾き(窓は段 sun3d だけ)',
  'satnext-318b': '衛星の母天体の公転の窓の三体の効果(窓は P_母 の 1/32)',
  'k1confirm-313d': '段 E のエンジンの走行の近点・周期・三体の効果(窓は段 P・T だけ —— エンジンを走らせない)',
  'solar16-318c': '16 体の地球 1 年の窓(窓は 1/32)',
  'k1outer-314c': '外惑星 3 本の段 E のエンジンの近点・周期(窓は段 P・T だけ)',
  'k1em-314c': '🌦️ の段 E(h/4 と月の 354 公転)(窓は段 T だけ)',
  'inposk1-315c': '在位の 7 本の段 E のエンジンの近点・周期・三体の効果(窓は段 P・B・T)',
  'planet3-311d': '段 T・E のエンジンの走行の近点・周期・三体の効果(窓は段 S だけ)',
  'confirm-312d': '段 E のエンジンの走行の近点・周期・三体の効果(窓は段 T・C だけ)',
  'sath-316d': '64 公転 × h/4 の近点の移動・周期・三体の効果(窓は 8 公転・2 衛星)',
  'satcut-317c': '64 公転 × h/4 の三体の効果(窓は 8 公転・2 衛星)',
  'satk1-315d': '6 衛星の二体と三体の q11 の段 E(窓は段 P・T)',
  'mdsweep-310d': '段 R のエンジンの近点・交点の移動(窓は段 K・P・E・S・Z)',
  'pairnorm-305a': '三体の長窓 M(窓は段 Z・K)',
  'refit-297a': '近点の回転の周期・1 近点あたりの傾き(窓は段 geotoy)',
  'refit-298b': '近点の回転の周期・1 近点あたりの傾き(窓は段 qprobe)',
  'refit-303a': '近点の回転の再フィット(窓を持たない —— 名簿は宣言だけ)',
  'fit-297b': '水星の近点のフィットの周期の表(窓 mer は正本を書かない)',
  'earthmoon-303c': '地球–月の長い窓の近点(窓は W303C_LONG 118・段 audit)',
  'emresolve-306c': '月の交点・歳差の率(窓は W306C_LONG 118)',
  'periodn-306b': '周期による n の識別(周期・近点の移動)(窓は段 Z・P・水星だけ)',
  'shell-304b': '水星の根 M・地球–月 E の近点と周期のずれ(窓は段 Z・A)',
  'inertialr2-303b': '近点の移動・周期のずれ(窓は段 Z・M・K の QUICK)',
  'gfamily-305b': '周期のずれ(窓は段 Z・D)',
  'an336-306a': '移送 T・対の行 R の周期と近点(窓は段 A・M)',
  'baseline-304c': '🌦️🌔 の基線の近点(窓は段 emo)',
  'geo3': '歳差と近点の時刻(窓は --quick)',
  'gloc-302b': '1 公転あたりの近点の移動(窓は QUICK)',
  'semic-302d': '周期の分割とフィット(窓は段 gates)',
  'chainburst-301d': '14000 步付近の飛び(長い走行で出る事象 —— 窓は行を絞る)',
  'binbooks-322b': '8 公転 × h・h/2・h/4 の近点の散らばり(窓は 3 公転)',
  'geo3bin-321b': '近点の数と散らばり(窓は 3 公転)',
  'galaxial-311b': '水星の公転の窓の軸の引きずりの積み上げ(窓は 1/4 公転)',
  'galaxialrd-312b': '水星の公転の窓の軸の引きずりの積み上げ(窓は 1/4 公転)',
  'galaxialrdm-313b': '水星の公転の窓の軸の引きずりの積み上げ(窓は 1/4 公転)',
  'rdscale-314b': '段 P の近点の走行(窓は水星の 1 公転・C₁/5)',
});
for (const st of REGEN_STEPS) {
  const why = QUICK_LONG_ROSTER[st.key];
  if (!why || st.role === 'history' || st.quickVerify !== undefined) continue;
  st.quickVerify = 'long'; st.quickVerifyWhy = why; st.quickVerifySource = QUICK_LONG_VERSION;
}
/** 第324便c: 長期の量の名簿の行(段・理由・宣言の出どころ —— 'row' は段の行の宣言・'roster' は名簿)。表に無い名簿の鍵は missing。 */
export function quickLongRows(steps) {
  const S0 = steps || REGEN_STEPS;
  const by = new Map(S0.map((z) => [z.key, z]));
  const rows = S0.filter((z) => z.role !== 'history' && z.quickVerify === 'long').map((z) => ({ key: z.key, why: z.quickVerifyWhy || '', from: z.quickVerifySource === QUICK_LONG_VERSION ? 'roster' : 'row' }));
  return { version: QUICK_LONG_VERSION, rows, missing: Object.keys(QUICK_LONG_ROSTER).filter((k) => !by.has(k) || by.get(k).role === 'history') };
}

// 第324便c(決断事項 AN516 —— nslock の鎖の段を --merge に切り替えるのは影の照合が 2 便続けて n/n の後・比較の実績が無い便は数えない):
//   **nslock の影の照合の記録**。器(tests/exp-w272c-nslock.mjs —— 第322便d)は全走の走行でも前の正本で門を評価し、標準エラーに
//     「再利用の門(…・影 —— 全走)…: 門 merge —— 再利用 n 行 … | 門 full(全走)—— <外れた門の理由> / … 他 N」
//     「影の照合(…): 門が再利用できるとした行のうち、この走行で走らせた m 行 —— 前の正本の行と一致 n/m[・**不一致 …**]」 か 「影の照合(…): 照合なし(<理由>)」
//   を印字する。鎖のログ($REGEN_LOG/<波>-nslock.log)からこの 2 行を読み、n/m・門の外れの理由(G1〜G8)・m = 0 の便は「比較の実績なし」を小さな記録に残す
//   (`node tools/regen-chain.mjs --nslock-shadow <REGEN_LOG>` —— 鎖の終わりに鎖の脚本が呼ぶ・`--append <記録> --wave N` で便ごとの作業記録〔正本ではない〕へ)。器は変えない。
export const NSLOCK_SHADOW_VERSION = 'w324c-nslockshadow-1';
export const NSLOCK_SHADOW_FILE = 'tests/data-w324c-nslockshadow.json';
/** nslock のログの文字列 → 影の照合の記録(器の印字の 2 行を読む —— 無ければ ran:false)。 */
export function nslockShadowOfLog(text) {
  const T0 = String(text || '');
  const gl = (T0.match(/^\[w272c-nslock\] 再利用の門[^\n]*$/m) || [null])[0];
  const sl = (T0.match(/^\[w272c-nslock\] 影の照合[^\n]*$/m) || [null])[0];
  const out = { version: NSLOCK_SHADOW_VERSION, ran: !!(gl || sl), gateMode: null, gateWhy: [], gates: [], gateMore: 0, compared: 0, same: 0, mismatch: [], verdict: null, gateLine: gl, shadowLine: sl };
  if (gl) {
    const fm = gl.match(/門 full[((]全走[))]—— /);   // 器の印字は ASCII の括弧(全角も受ける)
    if (/門 merge —— /.test(gl)) out.gateMode = 'merge';
    else if (fm) {
      out.gateMode = 'full';
      const body = gl.slice(fm.index + fm[0].length);
      const mm = body.match(/ 他 (\d+)$/);
      out.gateMore = mm ? Number(mm[1]) : 0;
      out.gateWhy = (mm ? body.slice(0, mm.index) : body).split(' / ').map((z) => z.trim()).filter(Boolean);
      out.gates = [...new Set(out.gateWhy.map((z) => (z.match(/^(G[1-8])\b/) || [null, null])[1]).filter(Boolean))].sort();
    }
  }
  if (sl) {
    const m = sl.match(/この走行で走らせた (\d+) 行 —— 前の正本の行と一致 (\d+)\/(\d+)/);
    if (m) { out.compared = Number(m[3]); out.same = Number(m[2]); const d = sl.match(/\*\*不一致 ([^*]+)\*\*/); out.mismatch = d ? d[1].split(',').map((z) => z.trim()).filter(Boolean) : []; }
    else if (/照合なし/.test(sl)) { const w = sl.match(/照合なし[((](.*)[))]\s*$/); if (w && !out.gateWhy.length) { out.gateWhy = w[1].split(' / ').filter(Boolean); out.gates = [...new Set(out.gateWhy.map((z) => (z.match(/^(G[1-8])\b/) || [null, null])[1]).filter(Boolean))].sort(); } }
  }
  out.verdict = !out.ran ? 'not-run' : out.compared === 0 ? 'no-comparison' : out.mismatch.length || out.same !== out.compared ? 'mismatch' : 'n/n';
  return out;
}
/** 記録の 1 行の文(m = 0 の便は「比較の実績なし」)。 */
export function nslockShadowText(r) {
  if (!r.ran) return 'nslock の影の照合(AN516): nslock は走らなかった' + (r.reuse ? '(' + r.reuse + ')' : '') + ' —— 比較の実績なし(数えない)';
  const g = r.gateMode === 'full' ? `門 full(全走)—— 外れた門 ${r.gates.join('・') || '—'}${r.gateMore ? '(ほか ' + r.gateMore + ' 件)' : ''}` : r.gateMode === 'merge' ? '門 merge' : '門 —';
  if (r.compared === 0) return `nslock の影の照合(AN516): ${g} —— 照合 0/0 —— **比較の実績なし**(数えない)`;
  return `nslock の影の照合(AN516): ${g} —— 一致 ${r.same}/${r.compared}${r.mismatch.length ? '・**不一致 ' + r.mismatch.join(',') + '**(門が見落とした入力がある —— --merge を使わない)' : ''}`;
}
/** 便ごとの作業記録(正本ではない)から AN516 の数(比較の実績が有る便だけを数えた、最後から続く n/n の便の数)。 */
export function an516Streak(doc) {
  const rows = ((doc && doc.waves) || []).slice().sort((a, b) => Number(a.wave) - Number(b.wave));
  const cmp = rows.filter((z) => z.verdict === 'n/n' || z.verdict === 'mismatch');
  let streak = 0;
  for (let i = cmp.length - 1; i >= 0 && cmp[i].verdict === 'n/n'; i--) streak++;
  return { streak, need: 2, compared: cmp.map((z) => z.wave + ':' + z.verdict), skipped: rows.filter((z) => !(z.verdict === 'n/n' || z.verdict === 'mismatch')).map((z) => z.wave + ':' + z.verdict),
    note: 'AN516: --merge へ切り替えるのは影の照合が 2 便続けて n/n の後(比較の実績が無い便〔not-run・no-comparison〕は数えない —— 切り替えの判断は統括)' };
}
/** 自己試験(器を走らせない —— 缶詰のログ)。 */
export function nslockShadowProbe() {
  const bad = [];
  const gFull = '[w272c-nslock] 再利用の門(w322d-nslock-merge-1・影 —— 全走)・前の正本 tests/out/nslock-w272c.json: 門 full(全走)—— G2 環境(chromium) / G3 核(依存閉包の関数・HP の口・S._core・定数)が違う';   // 器の印字の型(ASCII の括弧)
  const a = nslockShadowOfLog(gFull + '\n[w272c-nslock] 影の照合(w322d-nslock-merge-1): 照合なし(G2 環境(chromium) / G3 核(依存閉包の関数・HP の口・S._core・定数)が違う)\n');
  if (!(a.ran && a.gateMode === 'full' && a.gates.join(',') === 'G2,G3' && a.verdict === 'no-comparison' && /比較の実績なし/.test(nslockShadowText(a)))) bad.push('門 full: ' + JSON.stringify(a).slice(0, 160));
  const b = nslockShadowOfLog('[w272c-nslock] 再利用の門(w322d-nslock-merge-1・影 —— 全走)・前の正本 x: 門 merge —— 再利用 3 行(a,b,c)・走らせる 0 行(なし)\n[w272c-nslock] 影の照合(w322d-nslock-merge-1): 門が再利用できるとした行のうち、この走行で走らせた 3 行 —— 前の正本の行と一致 3/3\n');
  if (!(b.verdict === 'n/n' && b.compared === 3 && b.same === 3)) bad.push('n/n: ' + JSON.stringify(b).slice(0, 160));
  const c = nslockShadowOfLog('[w272c-nslock] 影の照合(v): 門が再利用できるとした行のうち、この走行で走らせた 3 行 —— 前の正本の行と一致 2/3・**不一致 psrB**(門が見落とした入力がある —— --merge を使わない)\n');
  if (!(c.verdict === 'mismatch' && c.mismatch.join(',') === 'psrB')) bad.push('不一致: ' + JSON.stringify(c).slice(0, 160));
  const d = nslockShadowOfLog('[走] other\n');
  if (d.ran || d.verdict !== 'not-run') bad.push('走らない: ' + d.verdict);
  const g = gFull.replace('が違う', 'が違う / G1 器の版(a → b) / G5 行の集合と順 / G7 全体集計 他 2');
  const e = nslockShadowOfLog(g);
  if (!(e.gates.join(',') === 'G1,G2,G3,G5,G7' && e.gateMore === 2)) bad.push('理由の列と他 N: ' + JSON.stringify(e.gates) + ' ' + e.gateMore);
  const st = an516Streak({ waves: [{ wave: 322, verdict: 'no-comparison' }, { wave: 323, verdict: 'not-run' }, { wave: 324, verdict: 'n/n' }, { wave: 325, verdict: 'no-comparison' }, { wave: 326, verdict: 'n/n' }] });
  const st2 = an516Streak({ waves: [{ wave: 1, verdict: 'n/n' }, { wave: 2, verdict: 'mismatch' }, { wave: 3, verdict: 'n/n' }] });
  if (st.streak !== 2 || st2.streak !== 1) bad.push('AN516 の数: ' + st.streak + '・' + st2.streak);
  return { version: NSLOCK_SHADOW_VERSION, ok: bad.length === 0, bad,
    cases: [`門 full(G2・G3)+ 照合なし → ${a.verdict}(比較の実績なし)・門 merge 3/3 → ${b.verdict}・2/3 → ${c.verdict}(${c.mismatch.join(',')})・印字なし → ${d.verdict}・理由の列 ${e.gates.join('・')} ほか ${e.gateMore}`,
      `AN516 の数: [322 比較なし・323 走らず・324 n/n・325 比較なし・326 n/n] → ${st.streak}(比較の無い便は数えない)・[n/n・不一致・n/n] → ${st2.streak}`] };
}
/**
 * 第324便c: **速い判定の実効値の記録**の stub の鎖(bash —— 1 段・REGEN_FASTGATE を 未設定 / 0 / shadow / on で 4 回)。鎖の標準出力の 1 行目・$REGEN_LOG/fastgate.txt・
 * timeline の見出しの fastgate=・鎖の終わりの nslock の影の照合の記録($REGEN_LOG/nslock-shadow.json —— nslock の無い鎖は not-run)を読む。
 * @param {{root:string, tmpDir:string}} o
 */
export async function fastgateRecordProbe324c(o) {
  const root = String(o.root).replace(/\/$/, ''), tmp = String(o.tmpDir).replace(/\/$/, '');
  const cp = await import('node:child_process');
  fs.mkdirSync(tmp + '/out', { recursive: true });
  const steps = [{ key: 'u1', cmd: 'echo "{\\"v\\":1}" > out/u1.json', outs: ['out/u1.json'], after: [], role: 'current', sec: 1 }];
  const plan = { htmlSha256: null, steps: [{ key: 'u1', status: 'regen', ownStatus: 'regen' }] };
  const want = { unset: '1', '0': '0', shadow: 'shadow', on: '1' };
  const rows = {};
  for (const [lab, val] of Object.entries(want).map(([k, v]) => [k, v])) {
    fs.rmSync(tmp + '/log', { recursive: true, force: true });
    fs.writeFileSync(tmp + '/page.html', '<html>stub</html>\n');
    const chn = buildChain(plan, { steps, deps: tableDeps({ steps }), afterKinds: new Map([['u1', new Map()]]) });
    fs.writeFileSync(tmp + '/chain.sh', chainShell(chn, { lanes: 1 }));
    const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: tmp + '/log', REGEN_TOOL: root + '/tools/regen-chain.mjs', REGEN_HTML: 'page.html', REGEN_ENV_BROWSER: '0' });
    delete env.REGEN_FASTGATE; if (lab !== 'unset') env.REGEN_FASTGATE = lab;
    const r = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp, timeout: 120000 });
    const first = String(r.stdout || '').split('\n')[0];
    let ft = ''; try { ft = fs.readFileSync(tmp + '/log/fastgate.txt', 'utf8'); } catch { ft = ''; }
    let tl = ''; try { tl = (fs.readFileSync(tmp + '/log/timeline.txt', 'utf8').match(/^# ready-queue [^\n]*/m) || [''])[0]; } catch { tl = ''; }
    let ns = null; try { ns = JSON.parse(fs.readFileSync(tmp + '/log/nslock-shadow.json', 'utf8')); } catch { ns = null; }
    rows[lab] = { rc: r.status, first: first.slice(0, 120), file: ft.trim().split(' ')[0], header: tl, nslock: ns ? ns.verdict : null,
      ok: r.status === 0 && first.startsWith('# regen-chain fastgate=' + val + '(') && ft.startsWith('fastgate=' + val + ' ') && / lanes=1 fastgate=/.test(tl) && tl.endsWith('fastgate=' + val) && !!ns && ns.verdict === 'not-run' };
  }
  return { ok: Object.values(rows).every((z) => z.ok), rows };
}
// ==== 第324便c の塊(ここまで)====
// ==== 第325便a の塊(ここから)====
// ---- 第325便a(原仮定者の指示(2026-11-03)「次便以降で、再生成の段の対象が宣言なしの場合、html全体にしない。html全体だと、版名が変わっただけや、説明文だけの修正でも
//   走ってしまう」・原仮定者の指示(2026-11-01)「今後は、サンプルの変更だけでは、全行程を再実行しない様にする」・統括の検証項目 R284): **html の物理の部分**の宣言。
//   領域の宣言(器の REGEN_SCOPE)の無い段のうち正本が beta/index.html の sha を刻む段(html 全体の段 —— htmlWholeSteps)に、器が html から**読む部分**を宣言する
//   (tests/lib-w325a-htmlphys.mjs の部分の名: code・presets・markup・comments・build・textPairs〔code の中の表示の文の対〕・presetIds・text:<名>・regions:<名>・
//   presetFull:<id>・presetPhys:<id>〔* は全部〕)。本は器と lib の下限(deriveScope)の本に絞る(器が .find で引く段)か presets(全部)。生の行を読む器は版名の外を全部読む(RAW_READS_325A)。
//   planRegen は刻印の html(台帳 tests/data-w325a-htmlphys.json・基点 html・git の履歴から sha で引く)と今の html の部分を reads で比べ、同じなら
//   reuse(段の htmlPhysUsed —— 正本のファイルは書き換えない)・違えば regen(理由の種類 htmlphys)・刻印の html が引けなければ従来どおり html 全体(理由の種類 html)。
//   **器の本文・REGEN_SCOPE の行は変えない**(器を変えると meta.code[] の sha が動いて全部 regen になる —— 宣言は表の側)。宣言の無い html 全体の段は従来どおり
//   html 全体のまま(既定を当てない —— QA lint.htmlPhys325a が名指しで落とす)。whole:true は「html 全体のまま」の宣言(常時群 —— 計画は always で毎回走る)。
//   **自動の下限(deriveScope)を領域の宣言にしない理由**(段ごと —— why): 器が html の文字列を直に走査する(d0audit2・selfinertia)・表示の欄を出力に写す(bh90)・
//   停止関数 render を名で読む(galaxyprof2)・基点 html と今の html の 2 つを比べる(galaxyprof・needmesh)—— 領域 hash は閉包の外の文字列・表示の欄を見ないので
//   下限が「器が読むもの」を覆わない。物理の部分は**外すものだけを数えて**残りを全部見る(取りこぼしの側に倒れない)。
export const HTMLPHYS_DECL_VERSION_325A = 'w325a-htmlphysdecl-1';
const PHYS_READS_325A = Object.freeze(['code', 'presets', 'markup']);   // tests/lib-w325a-htmlphys.mjs の HTMLPHYS_DEFAULT_READS と同じ(QA lint.htmlPhys325a が照合)
// 生の行を読む器(html の文字列を直に走査して行番号・証拠の行を出す)—— 版名の外を全部読む(HTMLPHYS_RAW_READS と同じ —— QA が照合)
const RAW_READS_325A = Object.freeze(['code', 'presets', 'markup', 'comments', 'textPairs', 'presetIds', 'presetFull:*', 'text:*', 'regions:*']);
const D325A = (reads, why) => Object.freeze({ reads: Object.freeze(reads.slice()), why });
const W325A = (why) => Object.freeze({ whole: true, why });
export const HTMLPHYS_DECL_325A = Object.freeze({
  // 本を名指しに絞った段(器と lib の下限 deriveScope の本 —— 器は .find で本を引く・他の本を読まない)
  bh90: D325A(['code', 'markup', 'presetFull:galaxy', 'presetFull:gw150914', 'presetFull:gw150914DFM', 'presetFull:gw150914Merge4s'],
    '器が 3 本(🎐 gw150914・🎻 gw150914DFM・⏰ gw150914Merge4s)を .find で引いて走らせ、本の emoji・notClaim(表示の欄)を出力の facts に写す —— 本は表示の欄を含む全体を読む(下限の本 galaxy も含める)'),
  galaxyprof: D325A(['code', 'markup', 'presetPhys:galaxyMeshSpiralGeoToy'], '本 1 本(既定 galaxyMeshSpiralGeoToy —— .find)の ms/步の比を基点 html と今の html で測る(page)—— 表示の欄・文の表を出力に写さない(基点 html は表の外の入力 —— 従来どおり刻まない)'),
  needmesh: D325A(['code', 'markup'], 'HP.dfmField を合成の源と選択肢で呼ぶ(page —— 内蔵の本を読まない)・基点 html と今の html の要求の並び・メッシュの契約 —— 表示の欄・文の表を出力に写さない'),
  // 第346便a(統括の統合): 最適化が止まる本の記録 —— 代表の 7 本を page で A/B と「2 つの sim が両方進む形」で進め、ブラウザの出力から最適化が止まった関数を数える。
  //   コードの全部が最適化の出方に効くので code は全部・本は 7 本の物理の欄だけ(表示の欄・文の表は出力に写さない)
  'opttour-346a': D325A(['code', 'markup', 'presetPhys:galaxyGeo2', 'presetPhys:galaxy', 'presetPhys:cosmicweb', 'presetPhys:darkrotor', 'presetPhys:axisBarStill', 'presetPhys:binary', 'presetPhys:selfRotor'],
    '代表の 7 本(.find で引く)を page で A/B と 2 つの sim の形で進め、ブラウザの出力(最適化が止まった関数)を数える —— 表示の欄・文の表を出力に写さない(コードの全部が最適化の出方に効く)'),
  // 本の全部を読む段
  galaxyprof2: D325A(PHYS_READS_325A, '銀河トイの準備済み経路の回数の会計と ms/步(page の HP 関数・内蔵の本の id の並び〔allPresets().map〕)—— 表示の欄・文の表を出力に写さない(停止関数 render を名で読むので領域 hash は当たらない)'),
  // 生の行を読む段(説明の欄・注釈・文の表の変更で走るのが正しい —— 版名だけの差では走らない)
  d0audit2: D325A(RAW_READS_325A, 'inline script の文字列を直に走査して D₀ の読み口を機械抽出し、行番号と証拠の行(生の行 —— 注釈・同じ行の文を含む)を出力に写す'),
  selfinertia: D325A(RAW_READS_325A, 'html の行を名指しの文字列で探し(注釈の文 E6′ 輸送項・自己場除外を含む —— 本の説明の行も当たりうる)、行番号と生の行を出力に写す'),
  // 常時群(計画は always —— 毎回走る。宣言は QA の対象一致の受け入れにだけ効く)
  samplestatus: D325A(PHYS_READS_325A.concat(['build', 'presetFull:*', 'text:*']), '本の説明の欄・文の表・版名(一覧 md の見出し)を読む —— 説明だけの変更で走るのが正しい段(常時群)'),
  calaudit: W325A('常時群(計画は always —— 毎回走る)'),
  kf0: W325A('常時群(計画は always —— 正本の meta に targetSha256 が無い旧形式)'),
  'kf0ledger-old': W325A('常時群(計画は always —— 毎回走る)'),
  kf0ledger: W325A('常時群(計画は always —— 毎回走る)'),
});
/** 段の宣言(無ければ null)。 */
export function htmlPhysDeclOf(key, decl) { const D = decl || HTMLPHYS_DECL_325A; return Object.prototype.hasOwnProperty.call(D, key) ? D[key] : null; }
/** 正本のファイル → 段の宣言(QA の対象一致 —— 表の outs から段を引く)。 */
export function htmlPhysDeclOfOut(out, steps, decl) {
  const st = (steps || REGEN_STEPS).find((z) => z.role !== 'history' && (z.outs || []).includes(out));
  return st ? htmlPhysDeclOf(st.key, decl) : null;
}
// ==== 第325便a の塊(ここまで)====
// ==== 第327便c の塊(ここから)====
// ---- 第327便c(原仮定者の指示(2026-11-03)「次便以降で、再生成の段の対象が宣言なしの場合、html全体にしない」・統括の検証項目 R297 —— 宣言の無い段の最後の 1 段 confirm4):
//   **html の全文を文字列で読む段の宣言**(表示の区分と理由だけ —— 計画の判定・htmlReadOf・済み印の契約は変えない)。confirm4 は器が beta/index.html の全文から外部名の出現数を
//   数えて正本(歴史文書の残数の表 ae7.historyOnly)に写す —— 物理は読まないが全文(注釈・文を含む)を読むので「html を読まない」(htmlInput:'none')にはしない。
//   正本は meta の無い旧形式(計画は毎回 regen —— 実測 0 s)。SAMPLE_STATUS の再生成の段の表は区分「html の全文(宣言)」と理由を出す(QA lint.narrowScope327c ⑧ が「宣言なし(html 全体)」の段 0 を照合)
export const HTML_TEXT_READ_DECL_327C = Object.freeze({
  confirm4: Object.freeze({ reads: 'text', why: '器が html の全文から外部名の出現数を数えて歴史文書の残数の表に写す(注釈・文を含む全文 —— 物理は読まない)・正本は meta の無い旧形式で毎回走る(実測 0 s)' }),
});
/** 段の全文読みの宣言(無ければ null)。 */
export function htmlTextReadDeclOf(key) { return Object.prototype.hasOwnProperty.call(HTML_TEXT_READ_DECL_327C, key) ? HTML_TEXT_READ_DECL_327C[key] : null; }
// ==== 第327便c の塊(ここまで)====

/**
 * 第285便f(AN53): html 全体を刻む現行の段(正本の meta から —— target が beta/index.html で scopeComplete の領域が無い)。
 * @param {{root:string, steps?:Array, metaOf?:Function}} o
 */
export function htmlWholeSteps(o) {
  const steps = (o && o.steps) || REGEN_STEPS;
  const metaOf = (o && o.metaOf) || ((f) => readMetaAt(o.root, f));
  return steps.filter((st) => st.role !== 'history' && !st.outside && (st.outs || []).some((f) => {
    const m = metaOf(f);
    return !!(m && m.target === 'beta/index.html' && !(m.scope && m.scopeComplete === true));
  })).map((st) => st.key);
}
/**
 * 第285便f(AN53): samplestatus の上流(after の閉包)と、samplestatus が読む正本(meta.inputs[]・inputsStable[])の書き手とその閉包 ——
 * ここに入る段には `after:['samplestatus']` を足さない(循環)。
 */
export function samplestatusUpstream(o) {
  const steps = (o && o.steps) || REGEN_STEPS;
  const C = afterClosure(steps);
  const W = writersMap(steps);
  const metaOf = (o && o.metaOf) || ((f) => readMetaAt(o.root, f));
  const up = new Set(C.get('samplestatus') || []);
  const ss = steps.find((z) => z.key === 'samplestatus');
  for (const f of ((ss || {}).outs || [])) {
    const m = metaOf(f);
    if (!m) continue;
    for (const z of [...(m.inputs || []), ...(m.inputsStable || [])]) for (const w of (W.get(z.file) || [])) {
      if (w === 'samplestatus') continue;
      up.add(w); for (const x of (C.get(w) || [])) up.add(x);
    }
  }
  return up;
}

/**
 * 表の外で作られる JSON 入力の除外 Pointer(第282便e —— 領域を宣言した器が安定 hash を刻む入力のうち、
 * 再生成表の段が書かないもの)。
 */
export const EXTERNAL_VOLATILE = {
  'tests/out/analogy-w265a.json': ['/meta/when', '/meta/inputs/*/mtime', '/meta/spentSec'],
  'tests/out/kjoint2-w265a.json': ['/meta/spentSec'],
  'tests/out/obscal-results.json': ['/manifest/generatedAt'],
  // 第283便b: 退役 7 本の凍結の写し(書き換えない fixture —— 除く欄は無い。現行の正本 rotorledger・analogy・families・samplestatus の入力)
  'tests/fixtures/retired-w283b.json': [],
  // 第284便b(原仮定者の裁定(第74報)⑤・AN35): 退役 6 本と ⚡ の旧則(f≈2)の凍結の写し(書き換えない fixture —— 現行の正本 families・samplestatus の入力)
  'tests/fixtures/retired-w284b.json': [],
  // 第285便a(原仮定者の裁定(第75報)⑤・R96): 第284便a の 💮 の宣言の凍結の写し(書き換えない fixture —— 現行の正本 cluster-w284a・cluster-w285a の入力)
  'tests/fixtures/cluster-w284a-preset.json': [],
  // 第285便f(原仮定者の裁定(第75報)AN51・AN24′): 退役 1 本(🪄)と 🧮 の旧則(f≈2)の凍結の写し(書き換えない fixture —— 現行の正本 families・samplestatus の入力)
  'tests/fixtures/retired-w285f.json': [],
  // 第286便a(原仮定者の裁定(第76報)⑤・R101〜R103): 第285便a の 💮 の宣言の凍結の写し(書き換えない fixture —— 履歴の正本 cluster-w285a の入力)
  'tests/fixtures/cluster-w285a-preset.json': [],
  // 第286便b(原仮定者の裁定(第76報)AN59): cLight の真値化の一覧と従属値(手で書いた宣言の表 —— 除く欄は無い。現行の正本 pnsource-w286b の入力)
  'tests/data-w286b-clight.json': [],
  // 第299便e(R174): 参照模型 8 本の凍結の二次元の写し(書き換えない fixture —— 除く欄は無い。現行の正本 ref3d-w299e の入力)
  'tests/data-w299e-ref2d.json': [],
  // 第286便f(原仮定者の裁定(第76報)AN57): 退役 1 本(🩹)と 🩺 の旧則(f≈2)の凍結の写し(書き換えない fixture —— 現行の正本 families・samplestatus の入力)
  'tests/fixtures/retired-w286f.json': [],
  // 第287便b(原仮定者の裁定(第77報)AN62): 退役 1 本(🪤)と 🧶 の旧則(f≈2)の凍結の写し(書き換えない fixture —— 現行の正本 families・samplestatus の入力)
  'tests/fixtures/retired-w287b.json': [],
  // 第303便a(原仮定者の裁定(第93報)①②・R191): 第302便の本の宣言の凍結の写し(tests/lib-w303a-pre.mjs が読む —— 書き換えない・除く欄は無い。
  //   正本 refit-w303a と歴史の記録の器〔gloc-302b・wbgest-302c・semic-302d・wbglaw-301g・fit-297b・dragnorm-301a・geo4stable-299d・synodic-299b・emonly-300b〕の入力)
  'tests/data-w303a-decl302.json': [],
  // 第304便b(原仮定者の裁定(第94報)・R196): 基点 945f2a4 の在位の本 9 本の宣言の凍結の写し(tests/exp-w304b-shell.mjs が読む —— 書き換えない・除く欄は無い。正本 shell-w304b の入力)
  'tests/data-w304b-decl945.json': [],
  // 第304便c(R197): 第303便の 🌦️🌔 の宣言の凍結の写し(tests/lib-w304c-pre.mjs が読む —— 書き換えない・除く欄は無い。正本 baseline-w304c と歴史の記録の器
  //   〔refit-303a・inertialr2-303b・gloc-302b・wbgest-302c・semic-302d・wbglaw-301g・dragnorm-301a・synodic-299b・emonly-300b〕の入力)
  'tests/data-w304c-decl303.json': [],
  // 第305便a(原仮定者の裁定(第96報)・R199): 基点 bdb7ae5 の本 8 本の宣言の凍結の写し(tests/exp-w305a-pairnorm.mjs が読む —— 書き換えない・除く欄は無い。正本 pairnorm-w305a の入力)
  'tests/data-w305a-decl304.json': [],
  // 第305便b(第95報・AN332 の裁定・R200): 基点 bdb7ae5 の在位の惑星の本 7 本と 🟫 の宣言の凍結の写し(tests/exp-w305b-gfamily.mjs が読む —— 書き換えない・除く欄は無い。正本 gfamily-w305b の入力)
  'tests/data-w305b-declbdb.json': [],
  // 第305便c(R201): 第304便の 🌦️🌔 の宣言の凍結の写し(tests/lib-w305c-pre.mjs が読む —— 書き換えない・除く欄は無い。正本 j2-w305c と歴史の記録の器〔baseline-304c〕の入力)
  'tests/data-w305c-decl304.json': [],
  // 第306便a(AN336・R204): 第305便の在位の惑星 7 本の宣言の凍結の写し(tests/lib-w306a-pre.mjs の pin305 と tests/exp-w306a-an336.mjs が読む —— 書き換えない・除く欄は無い。
  //   正本 an336-w306a と歴史の記録の器の入力)
  'tests/data-w306a-decl305.json': [],
  // 第306便b(R205): 基点 02ca93b の 🌦️ の宣言の凍結の写し(地球の J₂ を含む —— tests/exp-w306b-periodn.mjs の段 E が読む —— 書き換えない・除く欄は無い。正本 periodn-w306b の入力)
  'tests/data-w306b-decl305.json': [],
  // 第306便c(R206): 第305便の 🌦️🌔 の宣言の凍結の写し(tests/lib-w306c-pre.mjs が読む —— 書き換えない・除く欄は無い。正本 emresolve-w306c と歴史の記録の器〔j2-305c〕の入力)
  'tests/data-w306c-decl305.json': [],
  // 第306便e(AN339 の案 (A)・R208): 第305便の 🟪 の宣言の凍結の写し(tests/lib-w306e-pre.mjs が読む —— 書き換えない・除く欄は無い。正本 charonfix-w306e と歴史の記録の器
  //   〔charonaudit-305e・refit-303a・inertialr2-303b・earthmoon-303c〕の入力)
  'tests/data-w306e-decl305.json': [],
  // ==== 第307便e の塊(ここから)====
  // 第307便e(AN340 ④・AN342 ③・AN344 ①・R213): 第306便の 🌦️🟪 の fitRecord と在位の惑星 7 本の abBody の凍結の写し(tests/lib-w307e-pre.mjs が読む —— 書き換えない・
  //   除く欄は無い。歴史の記録の器〔emresolve-306c・charonfix-306e〕の段 record の「本の記録と同じか」の門と QA preset.fitRole307 の入力)
  'tests/data-w307e-decl306.json': [],
  // ==== 第307便e の塊(ここまで)====
  // ==== 第308便d の塊(ここから)====
  // 第308便d(AN351・R217): 第307便の 🌡️🟫🌘 の fitRecord の凍結の写しと役割の表(tests/lib-w308d-pre.mjs が読む —— 書き換えない・除く欄は無い。
  //   歴史の記録の器〔an336-306a・refit-303a〕の「本の記録と同じか」の門と QA preset.fitRole308 の入力)
  'tests/data-w308d-decl307.json': [],
  // ==== 第308便d の塊(ここまで)====
  // ==== 第309便d の塊(ここから)====
  // 第309便d(AN361・R221): 第308便の退役の 🌥️ の fitRecord の凍結の写しと役割の表(tests/lib-w309d-pre.mjs が読む —— 書き換えない・除く欄は無い。
  //   歴史の記録の器〔fit-297b〕の派生本の照合〔derivedCheck〕と QA preset.fitRole309 の入力)
  'tests/data-w309d-decl308.json': [],
  // ==== 第309便d の塊(ここまで)====
  // ==== 第315便c の塊(ここから)====
  // 第315便c(AN406・R244): 移行の前(af2f426)の在位の惑星 7 本の宣言の全欄の凍結の写し(tests/lib-w315c-legacy7.mjs が読む —— 書き換えない・除く欄は無い。
  //   移行の前の宣言を研究対象にする器 42 本〔段 43〕と継ぎ目の器 inposk1-315c・QA の入力)
  'tests/data-w315c-legacy7.json': [],
  // ==== 第315便c の塊(ここまで)====
  // ==== 第318便c の塊(ここから)====
  // 第318便c(原仮定者の指示(第120報)・R256): 原仮定者から受け取った 16 体の本(第120報)の geoPN=3・K1 の側(統括が基点 f18efbe に置いた入力 —— 書き換えない・除く欄は無い)と
  //   第300便c の入力の契約(スキーマ —— 書き換えない・除く欄は無い)。正本 solar16-w318c と QA behavior/docs.solar16Builtin318c の入力(16 体の入力は第318便d の器 dragest-318d も読む —— 統合で 1 つに)
  'tests/data-w318c-solar16-input.json': [],
  'tests/data-w300c-solar16-schema.json': [],
  // ==== 第318便c の塊(ここまで)====
  // ==== 第329便b の塊(ここから)====
  // 第329便b(R305): NGC 3198 の rotmod の写し(第三者の写し —— 出典・URL・sha256・取得の時刻・生の文を持つ fixture。tests/exp-w329b-galrot.mjs が読む —— 書き換えない・除く欄は無い。
  //   正本 galrot-w329b の入力 —— 鎖の段はネットへ取りに行かない)
  'tests/fixtures/ngc3198-rotmod-w329b.json': [],
  // ==== 第329便b の塊(ここまで)====
  // ==== 第336便a の塊(ここから)====
  // 第336便a(原仮定者の指示(2026-11-12 —— 第137報)・R335): 第299便b の正本 synodic-w299b.json の段 sun3d の凍結の写し(段 synodic-299b は履歴 —— 書き換えない・除く欄は無い。
  //   現行の正本 emonly-300b の入力)
  'tests/data-w336a-sun3d299b.json': [],
  // ==== 第336便a の塊(ここまで)====
  // ==== 第372便c の塊(ここから)====
  // 第372便c: 箱の運びで作り直す前の 🌀 boxrot(座標変換慣性)の宣言の凍結の写し(tests/exp-w369q-boxrot.mjs が読む —— 書き換えない・除く欄は無い。
  //   正本 boxrot-w369q の入力と QA behavior.boxrot369q・docs.boxrot369q・behavior.boxcarry372c の入力)
  'tests/data-w372c-boxrot-old.json': [],
  // ==== 第372便c の塊(ここまで)====
};

/** 第282便e: 正本(相対パス)の除外 Pointer —— 書く段の宣言の和 + 表の外の宣言。**宣言が無ければ []**(除外なし)。 */
export function volatilePathsOf(file) {
  const set = new Set();
  for (const st of REGEN_STEPS) for (const p of ((st.volatilePaths || {})[file] || [])) set.add(p);
  for (const p of (EXTERNAL_VOLATILE[file] || [])) set.add(p);
  return [...set].sort();
}

/** 第282便e: その正本に除外 Pointer の宣言(空の [] を含む)があるか。 */
export function volatileDeclared(file) {
  if (Object.prototype.hasOwnProperty.call(EXTERNAL_VOLATILE, file)) return true;
  return REGEN_STEPS.some((st) => Object.prototype.hasOwnProperty.call(st.volatilePaths || {}, file));
}

/** 正本ファイル → 段の key の並び。 */
export function stepsByOut() {
  const m = new Map();
  for (const s of REGEN_STEPS) for (const o of s.outs) { if (!m.has(o)) m.set(o, []); m.get(o).push(s.key); }
  return m;
}

/** 常時群の正本(alwaysRun の段が書く正本)。 */
export function alwaysRunOuts() {
  return [...new Set(REGEN_STEPS.filter((s) => s.alwaysRun).flatMap((s) => s.outs))];
}

/** 履歴の正本(role:'history' の段が書く正本)。 */
export function historyOuts() {
  return [...new Set(REGEN_STEPS.filter((s) => s.role === 'history').flatMap((s) => s.outs))];
}

const shaFile = (abs) => { try { return crypto.createHash('sha256').update(fs.readFileSync(abs)).digest('hex'); } catch { return null; } };

/**
 * 第284便c(原仮定者の裁定(第74報)AN43): **刻印の安定 hash の宣言が今の宣言と違うか**(入力 `file` の行と、その随伴ファイルの行)。
 * 違いの理由の並びを返す(空 = 一致・刻印の行が無い入力は検査しない —— 安定 hash を刻まない器は sha で縛られている)。
 *   ・方式の版(`stableVersion`)が今の `STABLE_VERSION` でない(版なしの旧方式を含む)
 *   ・刻印の Pointer の並び ≠ 今の宣言(`volatileOf(file)` —— 再生成表の段の volatilePaths ∪ 表の外の宣言)
 *   ・今の宣言が随伴ファイルを持つのに随伴の行が無い / 随伴の行の版・Pointer が今の宣言と違う
 * @param {Array} inputsStable 正本の meta.inputsStable
 * @param {string} file 入力の相対パス
 * @param {(f:string)=>string[]} [volatileOf] 既定は `volatilePathsOf`
 */
export function stampedDeclDrift(inputsStable, file, volatileOf) {
  const volOf = volatileOf || volatilePathsOf;
  const rows = inputsStable || [];
  const st = rows.find((z) => z.file === file && z.companionOf === undefined) || null;
  if (!st) return [];
  const out = [];
  const chk = (row, f, label) => {
    if (row.stableVersion !== STABLE_VERSION) out.push(label + 'の方式の版 ' + String(row.stableVersion) + ' ≠ ' + STABLE_VERSION);
    const got = (row.volatilePaths || []).slice().sort(), cur = volOf(f).slice().sort();
    if (JSON.stringify(got) !== JSON.stringify(cur)) {
      const add = cur.filter((z) => !got.includes(z)), del = got.filter((z) => !cur.includes(z));
      out.push(label + 'の Pointer ≠ 今の宣言(' + (add.length ? '今だけ ' + add.slice(0, 2).join(',') + (add.length > 2 ? ` 他 ${add.length - 2}` : '') : '')
        + (add.length && del.length ? '・' : '') + (del.length ? '刻印だけ ' + del.slice(0, 2).join(',') + (del.length > 2 ? ` 他 ${del.length - 2}` : '') : '') + ')');
    }
  };
  chk(st, file, '刻印');
  for (const c of companionsOf(file)) {
    const r = rows.find((z) => z.file === c) || null;
    if (!r) { out.push('随伴 ' + c + ' の行が無い'); continue; }
    chk(r, c, '随伴 ' + c.replace('tests/out/', '') + ' ');
  }
  return out;
}
const readMeta = (abs) => { try { return (JSON.parse(fs.readFileSync(abs, 'utf8')) || {}).meta || null; } catch { return null; } };

/**
 * 再生成の計画(純関数 —— ファイルを書かない・走らせない)。
 * 判定(段ごと):
 *   history … role:'history'(再生成しない)
 *   always  … alwaysRun(常時群 —— 領域が一致しても走らせる)
 *   regen   … 正本・来歴が無い / 対象(html)の hash も領域 hash も一致しない / 器・lib の刻印が違う /
 *             入力ファイルの sha も安定 hash も違う
 *   recheck … 自分は一致しているが、依存先(after・入力の生成段)が regen/always —— **依存先が走った後に
 *             もう一度計画する**(常時群の正本は中身が同じでも時刻で sha が変わるので、安定 hash で見直す)
 *   reuse   … 対象・領域・コード・入力がすべて一致(再利用)
 * @param {object} o
 * @param {string} o.root リポジトリ root
 * @param {string} [o.html] 候補の html(既定 root/beta/index.html)—— 正本の target が beta/index.html のとき、この html で照合する
 * @param {string} [o.baseHtml] 基点の html(情報: 基点で領域が一致していたか)
 * @param {string[]} [o.only] 第323便b: この段だけの**自分の判定**(ownStatus)を引く(鎖の --gate —— 依存の伝播は引かない。全段の計画と同じ行の判定)
 * @param {boolean} [o.orderOnly] 第323便b: 順序だけの依存(afterDepKinds)で recheck を広げない(既定 true —— false で第322便までの伝播)
 */
export function planRegen(o) {
  const root = o.root.replace(/\/$/, '');
  // 第284便c: 表と宣言を差し替えられる(AN43 の自己試験 `an43Probe` —— 既定は本表)
  const STEPS = o.steps || REGEN_STEPS;
  const volOf = o.volatileOf || volatilePathsOf;
  const abs = (f) => root + '/' + f;
  const htmlAbs = o.html || abs('beta/index.html');
  const htmlSha = shaFile(htmlAbs);
  const baseSha = o.baseHtml ? shaFile(o.baseHtml) : null;
  // ==== 第325便a の塊(ここから)====
  // 第325便a(R284): html の物理の部分(o.htmlPhys === false で切る —— 前後の比べ・自己試験)。台帳は 1 回だけ読む。刻印の html は台帳 → 基点・計画の html → git の履歴
  const phDecl = o.htmlPhysDecl || HTMLPHYS_DECL_325A;
  let phLedger = null;
  const physCheck325 = (key, m) => {
    if (o.htmlPhys === false) return null;
    const d = htmlPhysDeclOf(key, phDecl);
    if (!d) return null;
    if (phLedger === null) phLedger = o.htmlPhysLedger || w325aReadLedger(root);
    return w325aHtmlPhysCheck({ root, meta: m, decl: d, html: htmlAbs, files: [o.baseHtml, htmlAbs].filter(Boolean), ledger: phLedger,
      gitDepth: o.htmlPhysGitDepth, ledgerOnly: o.htmlPhysLedgerOnly === true });
  };
  // ==== 第325便a の塊(ここまで)====
  // ==== 第327便c の塊(ここから)====
  // 第327便c(R297 —— 統括の読み「鎖を狭める 4 件は一回きり鎖が広くなる・その一回をこの便で払う」): **領域の版の移行**。刻印の版(版 5〜7)の閉包と現行の版(版 8)の閉包が
  //   同じ宣言・今の html で違う段(停止集合に足した updateBodyEdit が閉包に入っていた段)は、刻印の版で領域が一致しても一回だけ regen(理由の種類 scopever —— 走らせ直すと
  //   版 8 で刻まれ、次の便から選択粒子の編集の欄の変更で走らない)。足す向きだけ(reuse を増やさない)。o.scopeMigrate === false か環境変数 W327C_SCOPE_MIGRATE=0 で切る
  //   (前後の比べ —— 鎖の --gate も同じ既定で引く)。onlyIfScopeChanged の段(h2/h4 の転記)は従来どおり「領域は同じ」で reuse に戻る(領域が変わる便で版 8 へ)
  const migrateOn327 = o.scopeMigrate !== undefined ? o.scopeMigrate !== false : process.env.W327C_SCOPE_MIGRATE !== '0';
  const migrateMemo327 = new Map();
  const migrate327 = (hAbs, sc) => {
    if (!migrateOn327 || !sc || sc.version === W327C_SCOPE_VERSION) return null;
    const k = hAbs + '|' + JSON.stringify(sc);
    if (!migrateMemo327.has(k)) { let r = null; try { r = w327cScopeMigrate(hAbs, sc); } catch { r = null; } migrateMemo327.set(k, r); }
    return migrateMemo327.get(k);
  };
  // ==== 第327便c の塊(ここまで)====
  // ==== 第330便c の塊(ここから)====
  // 第330便c(AN584): physics の鍵の集合の守り(tests/lib-w330c-toolguard.mjs —— 刻印の html は基点・計画の html → git の履歴。引けなければ regen)
  const physKeysOn330 = o.physKeys !== undefined ? o.physKeys !== false : process.env.W330C_PHYSKEYS !== '0';
  const physKeys330 = (hAbs, m) => {
    let r = null;
    try { r = w330cPhysKeysGuard({ root, meta: m, html: hAbs, full: scopeFull(hAbs, m.scope), files: [o.baseHtml, htmlAbs].filter(Boolean), gitDepth: o.htmlPhysGitDepth, tmpDir: o.tmpDir }); }
    catch (e) { r = { need: true, kind: 'physKeys', why: '守りが投げた(' + String(e && e.message || e).slice(0, 60) + ' —— 保守側で走らせる)' }; }
    return r;
  };
  // ==== 第330便c の塊(ここまで)====
  const scopeCache = new Map();
  const scopeFull = (hAbs, sc) => {
    const k = hAbs + '|' + JSON.stringify(sc);
    if (!scopeCache.has(k)) { let r = null; try { r = scopeHash(hAbs, sc); } catch { r = null; } scopeCache.set(k, r); }
    return scopeCache.get(k);
  };
  // 領域 hash は**刻印の版で**引く(sc.version —— scopeHash が読む)
  const scopeOn = (hAbs, sc) => { const r = scopeFull(hAbs, sc); return r && r.scopeComplete ? r.scopeSha256 : null; };
  // 第282便e: 領域の不一致の内訳(刻印時の html = 基点のときだけ)
  const scopeCause = (hA, sc, stampSha) => {
    if (!o.baseHtml || !baseSha || baseSha !== stampSha) return '領域(内訳は刻印時の html が要る —— --base に targetSha256 の html)';
    const a = scopeFull(o.baseHtml, sc), b = scopeFull(hA, sc);
    if (!a || !b) return '領域(引けない)';
    const out = [];
    const diffKeys = (x, y) => [...new Set([...Object.keys(x || {}), ...Object.keys(y || {})])].filter((k) => (x || {})[k] !== (y || {})[k]);
    const raw = diffKeys(a.parts.presetsRaw, b.parts.presetsRaw);
    const acc = diffKeys(a.parts.presetsAccepted, b.parts.presetsAccepted).filter((k) => raw.indexOf(k) < 0);
    const fn = diffKeys(a.parts.closure, b.parts.closure);
    const hp = diffKeys(a.parts.hp, b.parts.hp);
    const cs = diffKeys(a.parts.consts, b.parts.consts);
    if (raw.length) out.push('プリセット: ' + raw.slice(0, 4).join(',') + (raw.length > 4 ? ` 他 ${raw.length - 4}` : ''));
    if (acc.length) out.push('受理規則(受理後だけ変化): ' + acc.slice(0, 4).join(',') + (acc.length > 4 ? ` 他 ${acc.length - 4}` : ''));
    if (fn.length) out.push('式: ' + fn.slice(0, 4).join(',') + (fn.length > 4 ? ` 他 ${fn.length - 4}` : ''));
    if (hp.length) out.push('式(HP): ' + hp.join(','));
    if (a.parts.core !== b.parts.core) out.push('式: S._core');
    if (cs.length) out.push('定数: ' + cs.join(','));
    if (a.scope.version !== b.scope.version) out.push('領域の版');
    return out.length ? out.join(' / ') : '領域(内訳の差なし —— 版・停止集合)';
  };
  // 第283便e: 入力の依存は**書く段のすべて**(outs + merges —— dt3・kf0 は calaudit を書き戻す)
  const producer = writersMap(STEPS);
  const rows = new Map();
  // 第323便b: o.only —— 指定した段の行だけ(鎖の --gate が引く自分の判定。行の判定は全段の計画と同じ関数・同じ入力)
  const onlySet = Array.isArray(o.only) && o.only.length ? new Set(o.only) : null;
  // 第323便b: 正本の meta の控え(同じ計画の中で 1 回だけ読む)と、領域 hash の**先引き**(今の html の分を全部 → 基点の html の分を全部)。
  //   領域 hash の器(tests/lib-w281a-scope.mjs の loadCtx)は html を 1 本だけ控えるので、段ごとに今と基点を交互に引くと毎回 html を読み直す
  //   (--base つきの計画が 490 s —— 第323便b の実測)。引く値と順の外の判定は変えない(scopeFull の控えから同じ値を返す)
  const metaMemo = new Map();
  const metaOfOut = (out) => { if (!metaMemo.has(out)) metaMemo.set(out, readMeta(abs(out))); return metaMemo.get(out); };
  {
    const pre = [];
    for (const st of STEPS) {
      if ((onlySet && !onlySet.has(st.key)) || st.role === 'history') continue;
      for (const out of (st.outs || [])) { const m = metaOfOut(out); if (m && m.target === 'beta/index.html' && m.targetSha256 && m.targetSha256 !== htmlSha && m.scope && m.scopeComplete === true) pre.push(m); }
    }
    for (const m of pre) scopeFull(htmlAbs, m.scope);
    for (const m of pre) migrate327(htmlAbs, m.scope);   // 第327便c: 移行の要否も今の html の分を先に(領域 hash の器は html を 1 本だけ控える)
    if (o.baseHtml) for (const m of pre) scopeFull(o.baseHtml, m.scope);
  }
  // ==== 第345便e の塊(ここから)====
  // 第345便e(R396): 実行系の宣言(tests/data-w345-engine.json)が在るとき、台帳の刻印と違うブラウザの段を regen(理由の種類 engine)。o.engineDecl === false か W345E_ENGINE=0 で切る
  const w345eEngineWhy = engineWhyFactory345e({ root, off: o.engineDecl === false || process.env.W345E_ENGINE === '0', declSha: o.engineDeclSha, stamp: o.engineStamp });
  // ==== 第345便e の塊(ここまで)====
  for (const st of STEPS) {
    if (onlySet && !onlySet.has(st.key)) continue;
    const row = { key: st.key, cmd: st.cmd, env: st.env, outs: st.outs, sec: st.sec, secSource: st.secSource,
      alwaysRun: st.alwaysRun, role: st.role, status: null, reasons: [], deps: [], scopeUsed: false, baseScopeSame: null,
      cause: [], causeKinds: [] };
    // 第323便b: 理由の種類(causeKinds —— 簡易一致の影の「理由が領域だけ」の判定に使う): scope(領域の宣言つきで領域 hash が違う)・html(領域の宣言なし —— html 全体)・
    //   code(器・lib)・tool(道具の照合が不一致)・input(入力・対象)・decl(刻印の宣言 ≠ 今の宣言)・missing(正本・meta が無い)・stamp(刻印が無い)・dep(依存先)
    const cause = (c, kind) => { if (row.cause.indexOf(c) < 0) row.cause.push(c); if (kind && row.causeKinds.indexOf(kind) < 0) row.causeKinds.push(kind); };
    const deps = new Set(st.after || []);
    const prod = new Set();   // 第323便b: 正本の meta の入力の書き手(データの依存 —— 順序だけにならない)
    if (st.role === 'history') { row.status = 'history'; row.reasons.push(st.note || '履歴(再生成しない)'); rows.set(st.key, row); continue; }
    const why = [];
    for (const out of st.outs) {
      const m = metaOfOut(out);
      if (!m) { why.push(out + ': 正本か meta が無い'); cause('正本が無い', 'missing'); continue; }
      for (const inp of (m.inputs || [])) for (const p of (producer.get(inp.file) || [])) if (p !== st.key) { deps.add(p); prod.add(p); }
      // 対象
      const t = m.target || null;
      if (!t || !m.targetSha256) { why.push(out + ': 対象の刻印が無い'); cause('刻印が無い', 'stamp'); }
      else if (/\.html$/.test(t)) {
        const hA = (t === 'beta/index.html') ? htmlAbs : abs(t);
        const hS = (t === 'beta/index.html') ? htmlSha : shaFile(hA);
        if (m.targetSha256 !== hS) {
          const sNow = (m.scopeComplete === true && m.scope) ? scopeOn(hA, m.scope) : null;
          if (sNow && sNow === m.scopeSha256) {
            row.scopeUsed = true;
            if (o.baseHtml && t === 'beta/index.html') row.baseScopeSame = (scopeOn(o.baseHtml, m.scope) === sNow);
            // ==== 第327便c の塊(ここから)====
            const mg327 = t === 'beta/index.html' ? migrate327(hA, m.scope) : null;
            if (mg327 && mg327.need) {
              why.push(out + ': 領域の版の移行(刻印の版 ' + mg327.from + ' の領域は一致 —— 現行の版 ' + mg327.to + ' の停止集合で閉包が変わる: 落ちる ' + mg327.dropped.length + ' 名・足す ' + mg327.added.length + ' 名 —— 一回きり)');
              cause('領域の版の移行(' + mg327.from + ' → ' + mg327.to + ' —— 落ちる ' + mg327.dropped.slice(0, 3).join(',') + (mg327.dropped.length > 3 ? ` 他 ${mg327.dropped.length - 3}` : '') + ' —— 一回きり)', 'scopever');
              row.scopeMigrate327 = { from: mg327.from, to: mg327.to, dropped: mg327.dropped.length, added: mg327.added.length };
            }
            // ==== 第327便c の塊(ここまで)====
            // ==== 第330便c の塊(ここから)====
            // 第330便c(AN584 の条件 —— R309): 名指しの段の閉包の fastParams が読む全本の physics の鍵の名(雛形)・宣言の表に無い本の表の読みを、刻印の html と今の html で比べる
            //   (領域 hash には入っていない —— 違えば regen を足す・理由の種類 physKeys / tableRead。足す向きだけ)。o.physKeys === false か環境変数 W330C_PHYSKEYS=0 で切る(前後の比べ)
            const pk330 = physKeysOn330 ? physKeys330(hA, m) : null;
            if (pk330 && pk330.need) {
              why.push(out + ': ' + (pk330.kind === 'tableRead' ? '本の表の読み' : 'physics の鍵の集合') + '(第330便c の守り —— AN584): ' + pk330.why);
              cause((pk330.kind === 'tableRead' ? '本の表の読み(tableRead): ' : 'physics の鍵の集合(physKeys): ') + pk330.why, pk330.kind);
              row.physKeys330 = (row.physKeys330 || []).concat([{ out, kind: pk330.kind, from: pk330.from || null }]);
            }
            // ==== 第330便c の塊(ここまで)====
          } else {
            // ==== 第325便a の塊(ここから)====
            // 第325便a(R284): 領域の宣言の無い正本は、段の宣言(HTMLPHYS_DECL_325A)があれば**刻印の html の物理の部分**と今の html の物理の部分を比べる
            //   (同じ → 走らせない・htmlPhysUsed / 違う → 理由の種類 htmlphys / 刻印の html が引けない → 従来どおり html 全体)。正本のファイルは書き換えない
            const ph = (t === 'beta/index.html' && !(m.scope && m.scopeComplete === true)) ? physCheck325(st.key, m) : null;
            if (ph && ph.ok) {
              row.htmlPhysUsed = true;
              row.htmlPhys = (row.htmlPhys || []).concat([{ out, from: ph.from, rev: ph.rev, stamp: String(m.targetSha256).slice(0, 12) }]);
            } else {
            // ==== 第325便a の塊(ここまで)====
            // 第326便e(R294): 理由の文 —— 物理の部分の宣言(HTMLPHYS_DECL_325A)のある段を「宣言なし」と印字しない(「物理の部分(htmlPhys)」)。判定と理由の種類は不変
            why.push(out + ': 対象 html の hash も領域 hash も一致しない' + (m.scope ? '' : (ph && ph.applicable ? '(物理の部分(htmlPhys)の宣言 —— ' + ph.why + ')' : '(領域・物理の部分の宣言なし)')));
            if (m.scope && m.scopeComplete === true) cause(scopeCause(hA, m.scope, m.targetSha256), 'scope');
            else if (ph && ph.applicable && ph.from) cause('対象 html の物理の部分(htmlPhys): ' + ph.diff.concat(ph.missing).join(','), 'htmlphys');   // 第325便a・第326便e(文)
            else cause(ph && ph.applicable ? '対象 html(物理の部分(htmlPhys)の宣言あり —— 刻印の html が台帳・基点・git の履歴に無いので html 全体)'
              : '対象 html(領域・物理の部分の宣言なし —— html 全体)', 'html');   // 第326便e(文)
            }   // 第325便a
          }
        }
        // ==== 第327便c の塊(ここから)====
        // 対象 html が刻印と同じ(exact)でも、刻印の版が旧い領域の宣言は移行の要否を引く(次の便から狭くするため —— 足す向きだけ)
        else if (t === 'beta/index.html' && m.scope && m.scopeComplete === true) {
          const mg327e = migrate327(hA, m.scope);
          if (mg327e && mg327e.need) {
            why.push(out + ': 領域の版の移行(対象 html は刻印と同じ —— 現行の版 ' + mg327e.to + ' の停止集合で閉包が変わる: 落ちる ' + mg327e.dropped.length + ' 名 —— 一回きり)');
            cause('領域の版の移行(' + mg327e.from + ' → ' + mg327e.to + ' —— 落ちる ' + mg327e.dropped.slice(0, 3).join(',') + (mg327e.dropped.length > 3 ? ` 他 ${mg327e.dropped.length - 3}` : '') + ' —— 一回きり)', 'scopever');
            row.scopeMigrate327 = { from: mg327e.from, to: mg327e.to, dropped: mg327e.dropped.length, added: mg327e.added.length };
          }
        }
        // ==== 第327便c の塊(ここまで)====
      } else if (shaFile(abs(t)) !== m.targetSha256) { why.push(out + ': 対象 ' + t + ' の hash が違う'); cause('入力(対象): ' + t, 'input'); }
      // コード
      // 第318便a(原仮定者の裁定(第120報)・決断事項 AN427 ⑤・統括の検証項目 R254): 刻印の道具(SCOPE_TOOLING)を刻印だけに使う器(toolStampOnly)は、
      //   道具の sha の違いを「式」にしない —— 刻印(領域 hash・入力の安定 hash)を今の道具で引き直して照合するだけ(一致 → 走らせ直さない・
      //   row.toolChecked に記録 / 不一致 → regen「道具(照合が不一致)」)。道具を計算に使う器と器・lib のコードの変更は従来どおり regen。
      if (!Array.isArray(m.code) || !m.code.length) { why.push(out + ': 器・lib の刻印が無い'); cause('刻印が無い', 'stamp'); }
      else {
        const toolDrift = [];
        const codeFiles = m.code.map((z) => z.file);
        for (const c of m.code) if (c.sha256 && shaFile(abs(c.file)) !== c.sha256) {
          if (SCOPE_TOOLING.includes(c.file) && toolStampOnly(root, codeFiles, c.file)) { toolDrift.push(c.file); continue; }
          why.push(out + ': コード ' + c.file + ' が変わった'); cause('式(器・lib): ' + c.file, 'code');
        }
        if (toolDrift.length) {
          // 照合は計画の対象 html(--html の候補を含む)で引く —— 領域は刻印の版で・安定 hash は刻印の行の版で
          // ==== 第330便c の塊(ここから)====
          // 第330便c(R309 —— 第329便の chainledger-w281b): lint.provenanceMeta と**同じ関数**(toolStampRecheck → toolRecheck330c)。対象が html でない正本の領域の刻印も
          //   器が刻印に使う html(beta/index.html —— 計画の候補の html)で引き直す(旧の計画は領域を見ずに一致 → reuse・lint は不一致 → ④ の食い違い)
          const rc = w330cToolRecheck(root, m, { htmlAbs, scopeOn });
          // ==== 第330便c の塊(ここまで)====
          if (rc.ok) { row.toolChecked = (row.toolChecked || []).concat(toolDrift.map((f) => out + ':' + f)); }
          else { why.push(out + ': 道具 ' + toolDrift.join(',') + ' が変わり、刻印を今の道具で引き直すと一致しない(' + rc.why.slice(0, 2).join('・') + ')'); cause('道具(照合が不一致): ' + toolDrift.join(','), 'tool'); }
        }
      }
      // 第284便f(原仮定者の裁定(第74報)AN43): **刻印の Pointer ≠ 今の宣言 → regen**(第283便は刻印の Pointer で照合して再利用し、
      //   宣言を足した後も古い Pointer の刻印が残った —— 刻み直すまで「今の宣言で同じ」かは分からない)
      for (const z of (m.inputsStable || [])) {
        if (z.stableVersion !== STABLE_VERSION) continue;
        const got = JSON.stringify((z.volatilePaths || []).slice().sort()), cur = JSON.stringify(volOf(z.file));   // 統括(第284便 統合): 自己試験の差し替え宣言(volOf)を読む
        if (got !== cur) { why.push(out + ': 入力 ' + z.file + ' の刻印の Pointer が今の宣言と違う'); cause('刻印の Pointer ≠ 今の宣言: ' + z.file, 'decl'); }
      }
      // 入力
      for (const inp of (m.inputs || [])) {
        if (inp.missing || !inp.sha256 || inp.file === t) continue;
        // 第284便c(AN43): 刻印の安定 hash の宣言(Pointer・方式の版 —— 随伴の行も)が今の宣言と違えば、**バイト sha が同じでも** regen
        const drift = stampedDeclDrift(m.inputsStable, inp.file, volOf);
        if (drift.length) { why.push(out + ': 入力 ' + inp.file + ' の安定 hash の刻印が今の宣言と違う(' + drift.join(' / ') + ')'); cause('安定 hash の宣言: ' + inp.file + '(' + drift[0] + ')', 'decl'); continue; }
        if (shaFile(abs(inp.file)) === inp.sha256) continue;
        const st2 = (m.inputsStable || []).find((z) => z.file === inp.file);
        if (st2 && stableInputOk(root, m.inputsStable, inp.file)) continue;   // 第282便e: 刻印の版で照合(第283便e: 随伴の行も)
        // ==== 第337便f の塊(ここから)====
        // 第337便f(AN702・R342): 器が経路の刻印(meta.jsonRead337f —— 宣言した JSON の経路の部分木の指紋と実際に読んだ経路)を持つ入力は、ファイルの sha も安定 hash も
        //   違っても、読む経路の部分木が刻印と同じなら再利用(安全側: 経路が無い・型が違う・keyed の重複や欠け・刻印の時に宣言の外を読んだ・除外の重なり → 走らせる)
        const jr337 = w337fPathsCheck({ root, meta: m, file: inp.file, volatilePaths: volOf(inp.file) });
        if (jr337.applicable && jr337.ok) { row.jsonPaths337f = (row.jsonPaths337f || []).concat([{ out, file: inp.file }]); continue; }
        // ==== 第337便f の塊(ここまで)====
        why.push(out + ': 入力 ' + inp.file + ' が変わった' + (jr337.applicable ? '(経路の指紋も違う —— ' + jr337.why + ')' : ''));
        cause('入力: ' + inp.file + (st2 ? '(安定 hash も違う)' : '') + (jr337.applicable ? '(経路の指紋も違う)' : ''), 'input');
      }
      // inputs[] に載らない読み込み(❄️ 対照系列の calaudit・nslock の kjoint2 —— 安定 hash だけを刻んだ入力)
      const listed = new Set((m.inputs || []).map((z) => z.file));
      for (const st2 of (m.inputsStable || [])) {
        if (listed.has(st2.file)) continue;
        for (const p of (producer.get(st2.file) || [])) if (p !== st.key) { deps.add(p); prod.add(p); }
        // 第284便c(AN43): 刻印の宣言 ≠ 今の宣言 → regen(随伴の行は親の行の検査で見る)
        if (st2.companionOf === undefined) {
          const drift = stampedDeclDrift(m.inputsStable, st2.file, volOf);
          if (drift.length) { why.push(out + ': 入力 ' + st2.file + ' の安定 hash の刻印が今の宣言と違う(' + drift.join(' / ') + ')'); cause('安定 hash の宣言: ' + st2.file + '(' + drift[0] + ')', 'decl'); continue; }
        }
        if (!stableMatches(root, st2)) { why.push(out + ': 入力 ' + st2.file + ' の中身(安定 hash)が変わった'); cause('入力: ' + st2.file + '(安定 hash)', 'input'); }
      }
    }
    row.deps = [...deps].filter((d) => STEPS.some((z) => z.key === d));
    row.prodDeps = [...prod].filter((d) => row.deps.includes(d));
    // ==== 第345便e の塊(ここから)====
    { const e345 = w345eEngineWhy(st); if (e345) { why.push(e345.why); cause(e345.cause, 'engine'); row.engine345e = true; } }
    // ==== 第345便e の塊(ここまで)====
    if (st.alwaysRun) { row.status = 'always'; row.reasons = ['常時群'].concat(why); }
    else if (why.length) { row.status = 'regen'; row.reasons = why; }
    else row.status = 'reuse';
    if (row.htmlPhysUsed && row.status !== 'regen') row.reasons.push('html の物理の部分が同じ(刻印の html を ' + row.htmlPhys.map((z) => z.from === 'ledger' ? '台帳' : String(z.from || '').startsWith('git:') ? 'git の履歴 ' + String(z.from).slice(4, 11) : '基点の html').join('・') + ' から引いた —— 差は版名・説明の欄・文の表など段が読まない部分だけ)');   // 第325便a
    if (row.jsonPaths337f && row.status === 'reuse') row.reasons.push('入力のファイルは変わったが、読む経路(JSON の経路)の部分木は刻印と同じ(第337便f): ' + row.jsonPaths337f.map((z) => z.file).join(', '));   // 第337便f
    if (row.toolChecked && row.status === 'reuse') row.reasons.push('道具の変更は刻印を今の道具で引き直して一致(走らせ直さない —— 第318便a の「道具」の照合): ' + row.toolChecked.slice(0, 3).join(', '));
    // 第283便e: 依存の伝播の前の**自分の判定**(鎖の --gate が上流の走行後に引き直す値)
    row.ownStatus = row.status;
    rows.set(st.key, row);
  }
  // 第323便b(原仮定者の指示(2026-11-01)「サンプルの変更だけでは、全行程を再実行しない」・R276): **順序だけの依存は recheck を広げない**。
  //   after の辺の種類(afterDepKinds —— data / html / order)で、データの辺(data と正本の meta の入力の書き手)だけを伝播に使う。順序だけの辺の上流が走る段は
  //   reuse のまま `hold` に上流を記録する(鎖では gate のまま —— html が鎖の中で実際に変わったときだけ自分の判定を引き直す・冪等なら走らない)。
  //   比べのため第322便までの伝播(全部の辺)も引き、`plan.orderOnly` に recheck の数の前後と `secUpperAllEdges` を出す。regen・always の集合は変わらない。
  const useKinds = o.orderOnly !== false && !onlySet;
  const kinds = useKinds ? (o.afterKinds || afterDepKinds({ root, steps: STEPS })) : null;
  for (const row of rows.values()) row.dataDeps = kinds ? row.deps.filter((d) => (row.prodDeps || []).includes(d) || !isOrderOnlyDep(kinds, row.key, d)) : row.deps.slice();
  const propagate = (depsOf, apply) => {
    const stt = new Map([...rows].map(([k, r]) => [k, r.status]));
    for (let changed = true; changed;) {
      changed = false;
      for (const row of rows.values()) {
        if (stt.get(row.key) !== 'reuse') continue;
        const hit = depsOf(row).filter((d) => stt.has(d) && ['regen', 'always', 'recheck'].includes(stt.get(d)));
        if (hit.length) { stt.set(row.key, 'recheck'); if (apply) apply(row, hit); changed = true; }
      }
    }
    for (const st of STEPS) if (st.onlyIfScopeChanged && stt.get(st.key) === 'recheck') stt.set(st.key, 'reuse');
    return stt;
  };
  const allEdges = kinds ? propagate((r) => r.deps, null) : null;
  // 依存の伝播(regen/always に依存する reuse → recheck)
  propagate((r) => r.dataDeps, (row, hit) => { row.status = 'recheck'; row.reasons.push('依存先が走る: ' + hit.join(', ')); row.cause.push('依存先: ' + hit.join(',')); });
  // 第323便b: 順序だけの辺でだけ recheck になっていた段 → hold(reuse のまま)
  if (allEdges) for (const row of rows.values()) {
    if (row.status !== 'reuse' || allEdges.get(row.key) !== 'recheck') continue;
    const via = row.deps.filter((d) => allEdges.has(d) && ['regen', 'always', 'recheck'].includes(allEdges.get(d)));
    row.hold = via;
    row.reasons.push('順序だけの依存の上流が走る: ' + via.join(', ') + '(上流の書くファイルを読まない —— 鎖の中で html が変われば gate が自分の判定を引き直す)');
  }
  // 領域が変わったときだけの段(ε 系列の h2/h4)
  for (const st of STEPS) {
    if (!st.onlyIfScopeChanged) continue;
    const row = rows.get(st.key);
    if (!row) continue;   // 第323便b: o.only で引かない段
    const htmlWhy = row.reasons.some((r) => r.indexOf('hash も領域 hash も一致しない') >= 0);
    if (row.status === 'regen' && !htmlWhy) { row.status = 'reuse'; row.reasons.push('領域は同じ —— h 段だけ走らせ h2/h4 は器の併合規則で転記'); }
    if (row.status === 'recheck') { row.status = 'reuse'; row.reasons.push('領域は同じ —— h2/h4 は転記'); }
  }
  // 依存順(トポロジカル)
  const order = [];
  const seen = new Set();
  const visit = (k, stack) => {
    if (seen.has(k)) return;
    if (stack.has(k)) return;
    stack.add(k);
    for (const d of (rows.get(k) || { deps: [] }).deps) visit(d, stack);
    stack.delete(k);
    seen.add(k); order.push(k);
  };
  for (const st of STEPS) visit(st.key, new Set());
  const list = order.map((k) => rows.get(k)).filter(Boolean);   // 第323便b: o.only のときは引いた段だけ
  // 第282便e: 「どの入力・式・受理規則で無効化されたか」の 1 列(文字列)
  for (const r of list) {
    if (r.ownStatus === undefined) r.ownStatus = r.status;
    if (r.status === 'history') r.causeText = '履歴';
    else if (r.status === 'reuse') r.causeText = '';
    else r.causeText = (r.status === 'always' ? ['常時群'] : []).concat(r.cause).join(' / ') || (r.status === 'always' ? '常時群' : '');
  }
  const sum = (f) => list.filter(f).reduce((a, r) => a + (Number(r.sec) || 0), 0);
  const count = {};
  for (const r of list) count[r.status] = (count[r.status] || 0) + 1;
  return {
    version: REGEN_TABLE_VERSION,
    // 第318便a(AN427 ⑤): 道具の変更を刻印の照合で通した段の数(status の数とは別の欄 —— 走らせない)
    toolChecked: list.filter((r) => r.toolChecked && r.toolChecked.length).length,
    // 第325便a(R284): html の物理の部分が同じで走らせない段(版名・説明だけの差 —— 段の htmlPhysUsed)
    htmlPhys: o.htmlPhys === false ? null : { version: HTMLPHYS_DECL_VERSION_325A, used: list.filter((r) => r.htmlPhysUsed).map((r) => r.key),
      sec: list.filter((r) => r.htmlPhysUsed).reduce((a, r) => a + (Number(r.sec) || 0), 0),
      regen: list.filter((r) => (r.causeKinds || []).includes('htmlphys')).map((r) => r.key),
      whole: list.filter((r) => (r.causeKinds || []).includes('html')).map((r) => r.key) },
    // 第327便c(R297): 領域の版の移行で一回だけ regen にした段(刻印の版の領域は一致 —— 現行の版の停止集合で閉包が変わる)
    scopeMigrate327c: { version: W327C_MIGRATE_VERSION, on: migrateOn327, to: W327C_SCOPE_VERSION,
      stages: list.filter((r) => (r.causeKinds || []).includes('scopever')).map((r) => r.key),
      only: list.filter((r) => r.status === 'regen' && (r.causeKinds || []).length === 1 && r.causeKinds[0] === 'scopever').map((r) => r.key),
      sec: list.filter((r) => r.status === 'regen' && (r.causeKinds || []).length === 1 && r.causeKinds[0] === 'scopever').reduce((a, r) => a + (Number(r.sec) || 0), 0) },
    // ==== 第330便c の塊(ここから)====
    // 第330便c(R309・AN584): 道具の照合の版(計画と lint が同じ関数)・physics の鍵の集合の守りで regen を足した段(理由の種類 physKeys / tableRead)
    toolCheck330c: W330C_TOOLCHECK_VERSION,
    physKeys330c: { version: W330C_PHYSKEYS_VERSION, on: physKeysOn330,
      physKeys: list.filter((r) => (r.causeKinds || []).includes('physKeys')).map((r) => r.key),
      tableRead: list.filter((r) => (r.causeKinds || []).includes('tableRead')).map((r) => r.key),
      only: list.filter((r) => r.status === 'regen' && (r.causeKinds || []).length && r.causeKinds.every((k) => k === 'physKeys' || k === 'tableRead')).map((r) => r.key),
      sec: list.filter((r) => r.status === 'regen' && (r.causeKinds || []).length && r.causeKinds.every((k) => k === 'physKeys' || k === 'tableRead')).reduce((a, r) => a + (Number(r.sec) || 0), 0) },
    // ==== 第330便c の塊(ここまで)====
    // ==== 第337便f の塊(ここから)====
    // 第337便f(AN702・R342): 経路の指紋で再利用になった段(ファイル丸ごとの判定〔sha も安定 hash も違う〕なら regen だった段)と、経路の刻印を持つ段
    jsonPaths337f: { version: W337F_JSONREAD_VERSION, reused: list.filter((r) => r.jsonPaths337f && r.ownStatus === 'reuse').map((r) => r.key),
      sec: list.filter((r) => r.jsonPaths337f && r.ownStatus === 'reuse').reduce((a, r) => a + (Number(r.sec) || 0), 0),
      stamped: list.filter((r) => (r.outs || []).some((f) => { const mm = metaOfOut(f); return !!(mm && mm.jsonRead337f); })).map((r) => r.key) },
    // ==== 第337便f の塊(ここまで)====
    html: htmlAbs.replace(root + '/', ''), htmlSha256: htmlSha,
    baseHtml: o.baseHtml ? o.baseHtml.replace(root + '/', '') : null, baseSha256: baseSha,
    count,
    secLower: sum((r) => r.status === 'regen' || r.status === 'always'),
    secUpper: sum((r) => r.status === 'regen' || r.status === 'always' || r.status === 'recheck'),
    run: list.filter((r) => ['regen', 'always', 'recheck'].includes(r.status)).map((r) => r.key),
    // 第323便b: 順序だけの依存(afterDepKinds)—— 第322便までの伝播(全部の辺)の recheck の数と、順序だけの辺でだけ recheck だった段(hold)
    orderOnly: allEdges ? { version: AFTER_KIND_VERSION, recheckAllEdges: [...allEdges.values()].filter((z) => z === 'recheck').length,
      recheck: list.filter((r) => r.status === 'recheck').length, hold: list.filter((r) => r.hold).map((r) => r.key),
      secHold: list.filter((r) => r.hold).reduce((a, r) => a + (Number(r.sec) || 0), 0),
      secUpperAllEdges: list.filter((r) => ['regen', 'always'].includes(r.status) || allEdges.get(r.key) === 'recheck').reduce((a, r) => a + (Number(r.sec) || 0), 0),
      edges: afterKindCounts(kinds) } : null,
    only: onlySet ? [...onlySet] : undefined,
    steps: list,
    note: 'secLower = regen+always の実測秒の和(recheck が全部「再利用」に戻った場合)/ secUpper = recheck も走らせた場合。'
      + '所要秒は第280便の chain(4 本並列)と正本の列ごとの wallSec の実測で、見積りである(並列度で変わる)',
  };
}

// ======================================================================================================
// 第283便e(原仮定者の裁定(第73報)⑤・統括の検証項目 R88): **鎖の機械生成**と**順序の照合**(純関数 —— 走らせない)
// ======================================================================================================

/** 段が書くファイル(outs + merges + 第320便d の副産物の md —— byproducts)。 */
// 第320便d(統括の検証項目 R265 —— 運用の正本 追記 38 ⑨): 段が outs の外に書く**一覧の md**(副産物 —— BYPRODUCTS_320D)も段の書き(writes)に入れる
//   (鎖の JSON の writes を読む段階コミットが md を拾う・書込排他の鍵と済み印の契約の policy にも入る)。beta/index.html(touches)は入れない(集約段 htmlagg が書く)
export function writesOf(st) { return [...new Set((st.outs || []).concat(st.merges || [], st.byproducts || []))]; }

/** ファイル → 書く段の key の並び(表の順・履歴の段も含む)。 */
export function writersMap(steps) {
  const m = new Map();
  for (const st of (steps || REGEN_STEPS)) for (const f of writesOf(st)) { if (!m.has(f)) m.set(f, []); m.get(f).push(st.key); }
  return m;
}

/** 表の after の推移閉包(key → Set)。 */
export function afterClosure(steps) {
  const S0 = steps || REGEN_STEPS;
  const by = new Map(S0.map((z) => [z.key, z]));
  const memo = new Map();
  const go = (k, stack) => {
    if (memo.has(k)) return memo.get(k);
    const out = new Set();
    if (stack.has(k)) return out;
    stack.add(k);
    for (const d of ((by.get(k) || {}).after || [])) { out.add(d); for (const x of go(d, stack)) out.add(x); }
    stack.delete(k);
    memo.set(k, out);
    return out;
  };
  const res = new Map();
  for (const z of S0) res.set(z.key, go(z.key, new Set()));
  return res;
}

const readMetaAt = (root, f) => { try { return (JSON.parse(fs.readFileSync(root.replace(/\/$/, '') + '/' + f, 'utf8')) || {}).meta || null; } catch { return null; } };

/**
 * 表の依存(key → Set(直接の依存))= after ∪(root を渡したとき)正本の meta.inputs[]・inputsStable[] のファイルを**書く段のすべて**。
 * 履歴の段は依存に入れない(履歴は再生成しない)。
 * @param {{root?:string, steps?:Array, metaOf?:(file)=>object|null}} [o]
 */
export function tableDeps(o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const cur = new Set(steps.filter((z) => z.role !== 'history').map((z) => z.key));
  const W = writersMap(steps);
  const metaOf = opt.metaOf || (opt.root ? (f) => readMetaAt(opt.root, f) : null);
  const deps = new Map();
  for (const st of steps) {
    if (st.role === 'history') continue;
    const d = new Set((st.after || []).filter((k) => cur.has(k)));
    if (metaOf) for (const out of (st.outs || [])) {
      const m = metaOf(out);
      if (!m) continue;
      for (const z of [...(m.inputs || []), ...(m.inputsStable || [])]) for (const w of (W.get(z.file) || [])) if (w !== st.key && cur.has(w)) d.add(w);
    }
    deps.set(st.key, d);
  }
  return deps;
}

/**
 * 第286便f: **静的な読み取りの宣言**(after に足せない読み —— 循環する前回の世代の読みと、文言の中の言及)。
 * via = 名指しが書いてあるファイル・file = 正本・kind = 'prev-generation'(書き手が下流 —— 前回の正本を読む)| 'mention'(文言の中の言及で読まない)| 'imported-main'(import した器の本走だけが読む)。
 */
export const STATIC_READ_DECL = [
  { via: 'tests/exp-w249b-calaudit.mjs', file: 'tests/out/charon-w272b.json', kind: 'prev-generation',
    why: 'kF0 の対照走行の独立照合(kf0Runs.charonCitation)—— ❄️ の系列(charon-h/h2/h4)は calaudit の下流なので、前回の世代の正本を hash つきで引用する(走行の代わりではない)' },
  { via: 'tests/exp-w249b-calaudit.mjs', file: 'tests/out/calcontract-w282a.json', kind: 'prev-generation',
    why: 'dt と dt/2 の閾値規則(既定 off)の対象 = 較正契約の正本で system が dfm の本 —— calcontract は calaudit の下流なので前回の世代を読む(既定の鎖では使わない)' },
  { via: 'tests/lib-w283c-calstages.mjs', file: 'tests/out/calcontract-w282a.json', kind: 'mention',
    why: 'DT_DT2_RULE.scope の説明文の中の言及(読まない)' },
  { via: 'tests/exp-w277c-nsgrid.mjs', file: 'tests/out/powerball2-w276c.json', kind: 'mention',
    why: '出力の説明文の中の言及(読まない)' },
  { via: 'tests/exp-w284a-cluster.mjs', file: 'tests/out/cluster-w283f.json', kind: 'imported-main',
    why: 'exp-w284a-cluster の本走(段 clusterStable —— after に clusterAnalogy)が読む正本。段 clusterScan(exp-w285a-cluster)は定数と関数だけを import し、この読みは走らない' },
  // ==== 第313便d の塊(ここから)====
  { via: 'tests/exp-w312d-confirm.mjs', file: 'tests/out/planet3-w311d.json', kind: 'imported-main',
    why: '確認の器の本走(段 confirm-312d —— after に planet3-311d)と段 C の規則の表が読む正本。段 k1confirm-313d(exp-w313d-k1confirm)は確認の器の写しと走行の関数(baseOf・bookOf・runSpec・moonOf・costOf)だけを import し、規則の基礎の表(ruleBasis・planet3Of)は呼ばない —— κ₀ は閉じた式で固定' },
  // ==== 第313便d の塊(ここまで)====
];
const STATIC_SKIP_MODULES = ['tests/lib-w281a-regentable.mjs'];
const stripComments = (t) => t.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:'"`\\])\/\/.*$/gm, '$1');
/**
 * 第286便f: 段が**名指しする正本**(静的)。{ key, file, via } の配列(自分の段・同じ器を使う段の出力・import した器の段の出力は除く)。
 * @param {{root:string, steps?:Array, readText?:(rel)=>string|null}} o
 */
export function harnessReads(o) {
  const steps = (o && o.steps) || REGEN_STEPS;
  const root = String(o.root).replace(/\/$/, '');
  const readText = (o && o.readText) || ((rel) => { try { return fs.readFileSync(root + '/' + rel, 'utf8'); } catch { return null; } });
  const cur = steps.filter((z) => z.role !== 'history');
  const harnessOf = (st) => [...new Set(String(st.cmd).match(/(?:tests|tools)\/[A-Za-z0-9_.-]+\.mjs/g) || [])];
  const outsByHarness = new Map();
  for (const st of cur) for (const h of harnessOf(st)) { if (!outsByHarness.has(h)) outsByHarness.set(h, new Set()); for (const f of writesOf(st)) outsByHarness.get(h).add(f); }
  const memo = new Map();
  const namesOf = (rel, stack) => {
    if (memo.has(rel)) return memo.get(rel);
    const out = new Map();
    if (stack.has(rel) || STATIC_SKIP_MODULES.includes(rel)) return out;
    stack.add(rel);
    const t = readText(rel);
    if (t !== null) {
      const u = stripComments(t);
      for (const m of u.matchAll(/tests\/out\/([A-Za-z0-9_.-]+\.json)/g)) out.set('tests/out/' + m[1], rel);
      for (const m of u.matchAll(/'tests',\s*'out',\s*'([A-Za-z0-9_.-]+\.json)'/g)) out.set('tests/out/' + m[1], rel);
      for (const m of u.matchAll(/from\s+'\.\/([A-Za-z0-9_.-]+\.mjs)'/g)) {
        const dir = rel.slice(0, rel.lastIndexOf('/') + 1), r2 = dir + m[1];
        const own = outsByHarness.get(r2) || new Set();   // import した器の自分の出力は「書き」
        for (const [f, via] of namesOf(r2, stack)) if (!out.has(f) && !own.has(f)) out.set(f, via);
      }
    }
    stack.delete(rel);
    memo.set(rel, out);
    return out;
  };
  const res = [];
  for (const st of cur) {
    const hs = harnessOf(st);
    const sib = new Set(); for (const h of hs) for (const f of (outsByHarness.get(h) || [])) sib.add(f);
    for (const f of writesOf(st)) sib.add(f);
    const seen = new Set();
    for (const h of hs) for (const [f, via] of namesOf(h, new Set())) {
      if (sib.has(f) || seen.has(f)) continue;
      seen.add(f); res.push({ key: st.key, file: f, via });
    }
  }
  return res;
}
/**
 * 第286便f: **器が読む正本の書き手が after に無い**(静的)。宣言した読み(STATIC_READ_DECL)は別に数える。
 * @returns {{missingAfter:Array<{key,file,writer,via}>, declared:Array, staleReadDecl:Array, reads:number}}
 */
export function staticAfterAudit(o) {
  const steps = (o && o.steps) || REGEN_STEPS;
  const cur = new Set(steps.filter((z) => z.role !== 'history').map((z) => z.key));
  const C = afterClosure(steps);
  const W = writersMap(steps);
  const reads = harnessReads(Object.assign({}, o, { steps }));
  const decl = (o && o.decl) || STATIC_READ_DECL;
  const missingAfter = [], declared = [], used = new Set();
  for (const r of reads) for (const w of (W.get(r.file) || [])) {
    if (w === r.key || !cur.has(w) || (C.get(r.key) || new Set()).has(w)) continue;
    const d = decl.find((z) => z.via === r.via && z.file === r.file);
    if (d) { declared.push({ key: r.key, file: r.file, writer: w, via: r.via, kind: d.kind }); used.add(d.via + '|' + d.file); continue; }
    missingAfter.push({ key: r.key, file: r.file, writer: w, via: r.via });
  }
  const staleReadDecl = decl.filter((z) => !used.has(z.via + '|' + z.file)).map((z) => z.via + '|' + z.file);
  return { missingAfter, declared, staleReadDecl, reads: reads.length };
}

/**
 * **表の依存の完全性**(第282便の順序不整合を表から検出する):
 *   ① 正本の入力(meta.inputs[]・inputsStable[])を書く現行の段が、読む段の **after の推移閉包**に入っている
 *      (入っていないと、手で書いた鎖が入力より先に走らせても表からは分からない)
 *   ② 同じファイルを書く現行の段どうしが after の推移閉包で**全順序**になっている(並列に書かない)
 *   ③ after に循環が無い・after の名前が表にある
 * @param {{root?:string, steps?:Array, metaOf?:Function}} o
 * @returns {{ok:boolean, missing:Array<{key,file,writer}>, unordered:Array<{file,a,b}>, cycles:string[], unknown:string[]}}
 */
export function tableDepsAudit(o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const keys = new Set(steps.map((z) => z.key));
  const cur = new Set(steps.filter((z) => z.role !== 'history').map((z) => z.key));
  const C = afterClosure(steps);
  const W = writersMap(steps);
  const metaOf = opt.metaOf || (opt.root ? (f) => readMetaAt(opt.root, f) : null);
  const missing = [], unordered = [], cycles = [], unknown = [];
  for (const st of steps) {
    for (const a of (st.after || [])) if (!keys.has(a)) unknown.push(st.key + '→' + a);
    if (C.get(st.key).has(st.key)) cycles.push(st.key);
    if (st.role === 'history' || !metaOf) continue;
    const seen = new Set();
    for (const out of (st.outs || [])) {
      const m = metaOf(out);
      if (!m) continue;
      for (const z of [...(m.inputs || []), ...(m.inputsStable || [])]) for (const w of (W.get(z.file) || [])) {
        if (w === st.key || !cur.has(w) || C.get(st.key).has(w) || seen.has(w + '|' + z.file)) continue;
        // 自分も同じファイルを書く段(kf0 が calaudit を読み書きする)は「書く段の順序」②で見る
        if (writesOf(st).includes(z.file)) continue;
        seen.add(w + '|' + z.file);
        missing.push({ key: st.key, file: z.file, writer: w });
      }
    }
  }
  for (const [f, ws] of W) {
    const c = ws.filter((k) => cur.has(k));
    for (let i = 0; i < c.length; i++) for (let j = i + 1; j < c.length; j++) {
      const a = c[i], b = c[j];
      if (!C.get(a).has(b) && !C.get(b).has(a)) unordered.push({ file: f, a, b });
    }
  }
  // 第310便c(R224): touches(outs の外に書くファイル)を含めた書き手の全順序 —— ②で見えない重なり(kf0ledger-old と kf0ledger の md)
  const touchUnordered = touchWritersAudit(steps, C).unordered;
  // 統括(第284便 統合): 段の鍵の重複(後の定義が先の定義を黙って消す —— 第284便e の bgfield)
  const seen = new Set(), dupKeys = [];
  for (const st of steps) { if (seen.has(st.key)) dupKeys.push(st.key); seen.add(st.key); }
  // 第285便f(AN53): samplestatus より先に走りうる html 全体の段(samplestatus の上流と、samplestatus が読む正本の書き手は除く)
  const beforeSamplestatus = [];
  if (metaOf && keys.has('samplestatus')) {
    const up = samplestatusUpstream({ steps, metaOf });
    for (const k of htmlWholeSteps({ steps, metaOf })) {
      if (k === 'samplestatus' || up.has(k)) continue;
      if (!(C.get(k) || new Set()).has('samplestatus')) beforeSamplestatus.push(k);
    }
  }
  // 第286便f: 器が読む正本の書き手が after に無い(静的 —— root があるときだけ)
  let missingAfter = [], staleReadDecl = [], declaredReads = 0;
  if (opt.root) { const sa = staticAfterAudit({ root: opt.root, steps, decl: opt.decl }); missingAfter = sa.missingAfter; staleReadDecl = sa.staleReadDecl; declaredReads = sa.declared.length; }
  // 第287便f(AN69 後半): html を書く段の検査(root があるときだけ —— 書く段の宣言・領域・順序・after 欠落・領域の閉包・依存の循環)
  const html = opt.root && opt.html !== false ? htmlTailAudit({ root: opt.root, steps, metaOf: opt.metaOf, htmlText: opt.htmlText }) : null;
  return { ok: !missing.length && !unordered.length && !cycles.length && !unknown.length && !dupKeys.length && !beforeSamplestatus.length
      && !missingAfter.length && !staleReadDecl.length && !touchUnordered.length && (!html || html.ok),
    missing, unordered, cycles, unknown, dupKeys, beforeSamplestatus, missingAfter, staleReadDecl, declaredReads, touchUnordered, html };
}

/**
 * 第310便c(統括の検証項目 R224): **touches を含めた書き手の全順序**。outs・merges・touches のどれかで同じファイルを書く現行の段どうしが
 * after の推移閉包で全順序になっているか(並列に書かない —— 後に終わった段の版が残る型を表で防ぐ)。outs + merges だけの重なりは
 * `tableDepsAudit` ②(unordered)が見るので、ここでは**少なくとも片方が touches で書く**ファイルだけを数える(二重に数えない)。
 * @param {Array} [steps]
 * @param {Map} [closure] afterClosure の戻り
 * @returns {{writers:Array<{file:string, keys:string[]}>, unordered:Array<{file:string, a:string, b:string}>}}
 */
export function touchWritersAudit(steps, closure) {
  const S0 = steps || REGEN_STEPS;
  const C = closure || afterClosure(S0);
  const m = new Map();
  for (const st of S0) {
    if (st.role === 'history') continue;
    // 第320便d(R265): 副産物の md(byproducts —— writesOf に入れた)は「outs の外に書くファイル」として touches の側で数える(この検査の意味は不変)
    const own = writesOf(st).filter((f) => !(st.byproducts || []).includes(f));
    for (const f of new Set(own.concat(st.touches || []))) {
      if (!m.has(f)) m.set(f, []);
      m.get(f).push({ key: st.key, touch: !own.includes(f) });
    }
  }
  const writers = [], unordered = [];
  for (const [f, ws] of m) {
    if (ws.length < 2 || !ws.some((w) => w.touch)) continue;
    writers.push({ file: f, keys: ws.map((w) => w.key) });
    for (let i = 0; i < ws.length; i++) for (let j = i + 1; j < ws.length; j++) {
      const a = ws[i].key, b = ws[j].key;
      if (!ws[i].touch && !ws[j].touch) continue;   // 両方が outs/merges の重なり —— ②(unordered)が見る
      if (!(C.get(a) || new Set()).has(b) && !(C.get(b) || new Set()).has(a)) unordered.push({ file: f, a, b });
    }
  }
  return { writers, unordered };
}

/** 依存の推移閉包(key → Set(上流すべて))と逆向き(key → Set(下流すべて))。 */
function closures(deps) {
  const up = new Map();
  const go = (k, stack) => {
    if (up.has(k)) return up.get(k);
    const s = new Set();
    if (stack.has(k)) return s;
    stack.add(k);
    for (const d of (deps.get(k) || [])) { s.add(d); for (const x of go(d, stack)) s.add(x); }
    stack.delete(k);
    up.set(k, s);
    return s;
  };
  for (const k of deps.keys()) go(k, new Set());
  const down = new Map([...deps.keys()].map((k) => [k, new Set()]));
  for (const [k, s] of up) for (const d of s) { if (!down.has(d)) down.set(d, new Set()); down.get(d).add(k); }
  return { up, down };
}

/**
 * **実際に走った列の照合**(第282便の統合で起きた型を検出する)。
 *   order   … 段 s の依存 d(推移)が列にあり、d の最後の走行より後に s が 1 度も無い(s は古い入力で終わった)。
 *             s が列に無いときは downstream に分ける。
 *   downstream … 段 d が走ったのに、その下流 s(推移・現行の段)が列に 1 度も無い(依存の閉包で再判定していない)。
 *   wasted  … s が依存 d より先に走り、d の後にもう 1 度走った(入力より先の走行は無駄になった)。
 * 列の要素は段の key(同じ key が何度出てもよい —— 再判定〔gate〕で再利用と決めた段も「列にある」に数える)。
 * @param {string[]} seq
 * @param {{deps?:Map, root?:string, steps?:Array}} [o]
 */
export function checkOrder(seq, o) {
  const opt = o || {};
  const deps0 = opt.deps || tableDeps({ root: opt.root, steps: opt.steps });
  // ==== 第345便e の塊(ここから)====
  // 第345便e(R396): 順序の照合(up)にはブラウザの段 → engine-345b の順序の辺を足す。下流の欠け(down)は足さない表で見る(順序の辺は鎖に引き込まない)
  const deps = withEngineEdges345e(deps0, engineEdges345e({ root: opt.root, steps: opt.steps, engineEdges: opt.engineEdges }));
  const { up } = closures(deps);
  const { down } = closures(deps0);
  // ==== 第345便e の塊(ここまで)====
  const first = new Map(), last = new Map(), all = new Map();
  seq.forEach((k, i) => { if (!first.has(k)) first.set(k, i); last.set(k, i); if (!all.has(k)) all.set(k, []); all.get(k).push(i); });
  const order = [], wasted = [], downstream = [];
  for (const [s, idx] of all) {
    for (const d of (up.get(s) || [])) {
      if (!last.has(d)) continue;
      const ld = last.get(d);
      const after = idx.some((i) => i > ld);
      if (!after) order.push({ step: s, dep: d, stepAt: last.get(s), depAt: ld });
      else if (idx.some((i) => i < ld)) wasted.push({ step: s, dep: d });
    }
  }
  const ran = new Set(seq);
  for (const d of ran) for (const s of (down.get(d) || [])) if (!ran.has(s)) downstream.push({ step: s, dep: d });
  const uniq = (arr, f) => [...new Map(arr.map((z) => [f(z), z])).values()];
  return { ok: !order.length && !downstream.length, order: uniq(order, (z) => z.step + '<' + z.dep),
    wasted: uniq(wasted, (z) => z.step + '<' + z.dep), downstream: uniq(downstream, (z) => z.step), n: seq.length };
}

/**
 * 計画 → **鎖**(依存順の波)。
 *   run    … 計画で regen / always(onlyIfScopeChanged の段は計画の判定のまま)
 *   gate   … 計画で recheck、または依存の閉包(run/gate の下流すべて)で入った段 —— 上流が走った後に**自分の判定**
 *             (`ownStatus`: 対象・コード・入力〔安定 hash〕)を引き直し、reuse なら走らせない
 *   manual … 表の cmd が 1 行のシェルでない段(emgrid)—— 済み印が無ければ鎖はそこで止まる
 *   履歴・chain の外(qaorder)・reuse で閉包にも入らない段は鎖に入れない。
 * 波 = 鎖に入った段どうしの依存の最長路の段数。波の中は互いに独立(並列にしてよい)。
 * @param {object} plan planRegen の戻り(steps[].status・key)
 * @param {{deps?:Map, root?:string, steps?:Array, noGate?:boolean}} [o]
 */
export function buildChain(plan, o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const by = new Map(steps.map((z) => [z.key, z]));
  const deps0 = opt.deps || tableDeps({ root: opt.root, steps });
  const { down } = closures(deps0);
  // ==== 第345便e の塊(ここから)====
  // 第345便e(R396): 波と段の DEP(鎖の中の上流)にだけブラウザの段 → engine-345b の順序の辺を足す(引き込み〔上の down〕・入力の並び・速い判定のデータの上流には使わない)
  const edges345e = engineEdges345e({ root: opt.root, steps, engineEdges: opt.engineEdges });
  const deps = withEngineEdges345e(deps0, edges345e);
  // ==== 第345便e の塊(ここまで)====
  const status = new Map((plan.steps || []).map((r) => [r.key, r.status]));
  const mode = new Map();
  for (const st of steps) {
    if (st.role === 'history' || st.outside) continue;
    const s = status.get(st.key);
    if (s === 'regen' || s === 'always') mode.set(st.key, st.manual ? 'manual' : 'run');
    else if (s === 'recheck') mode.set(st.key, st.manual ? 'manual' : (opt.noGate ? 'run' : 'gate'));
  }
  // 依存の閉包: 鎖に入った段の下流はすべて鎖に入る(上流の後に置いて判定を引き直す)
  for (const k of [...mode.keys()]) for (const d of (down.get(k) || [])) {
    const st = by.get(d);
    if (!st || st.role === 'history' || st.outside || mode.has(d)) continue;
    mode.set(d, st.manual ? 'manual' : (opt.noGate ? 'run' : 'gate'));
  }
  // 第283便 統合: **同じファイルへ段階的に書く段**(charon の h → h2 → h4 —— 上流が同じ outs を書き直す)は、上流が鎖に入ったら
  //   再判定(gate)で再利用してはいけない(上流が書き直したファイルに自分の列が無くなる)。上流が run/gate なら自分も run。
  for (let changed = true; changed;) {
    changed = false;
    for (const [k, m] of mode) {
      if (m !== 'gate') continue;
      const st = by.get(k); const mine = writesOf(st);
      const up = [...(deps.get(k) || [])].filter((d) => mode.get(d) === 'run' && writesOf(by.get(d)).some((f) => mine.includes(f)));
      if (up.length) { mode.set(k, 'run'); changed = true; }
    }
  }
  // 波(依存の最長路)
  const level = new Map();
  const lv = (k, stack) => {
    if (level.has(k)) return level.get(k);
    if (stack.has(k)) throw new Error('依存の循環: ' + [...stack, k].join(' → '));
    stack.add(k);
    let L = 0;
    for (const d of (deps.get(k) || [])) if (mode.has(d)) L = Math.max(L, lv(d, stack) + 1);
    stack.delete(k);
    level.set(k, L);
    return L;
  };
  for (const k of mode.keys()) lv(k, new Set());
  const nW = mode.size ? Math.max(...level.values()) + 1 : 0;
  const tableIdx = new Map(steps.map((z, i) => [z.key, i]));
  const waves = [];
  for (let w = 0; w < nW; w++) waves.push([...mode.keys()].filter((k) => level.get(k) === w).sort((a, b) => tableIdx.get(a) - tableIdx.get(b)));
  const rows = {};
  for (const [k, m] of mode) {
    const st = by.get(k);
    const mine = writesOf(st);
    rows[k] = { key: k, mode: m, wave: level.get(k), cmd: st.cmd, env: st.env || {}, sec: st.sec || 0,
      deps: [...(deps.get(k) || [])].filter((d) => mode.has(d)), plan: status.get(k) || null,
      // 第284便f: 書くファイル(排他の鍵)・worker 数(分割して走る段は分割数)
      writes: mine, workers: st.exclusive ? 'all' : Math.max(1, st.workers || 1),
      // 第283便 統合: 同じファイルを書く上流(鎖の中)—— gate_step は、これが実際に走った(済み印が run)なら再利用せず走る
      sameFileUps: [...(deps.get(k) || [])].filter((d) => mode.has(d) && writesOf(by.get(d)).some((f) => mine.includes(f))) };
  }
  // 第323便b(R276): **gate の速い判定**。gate の段は計画で自分の判定(ownStatus)が reuse —— 鎖の中でそれが変わりうるのは
  //   (i) 対象の html が変わった(html を書く段 —— 集約段 htmlagg —— が実際に書き換えた)か (ii) 正本の meta の入力を書く上流(データの辺)が実際に走った ときだけ。
  //   どちらも無ければ `--gate`(計画を引き直す node)を呼ばずに再利用する(同じ答え —— 器・lib のコードは鎖の中で変わらない)。順序だけの辺(afterDepKinds の
  //   html・order)の上流は fastUps に入れない(html の変化は (i) で見る)。fastOk = 計画の ownStatus が reuse(onlyIfScopeChanged で reuse にした段は外す)。
  const kinds323 = opt.afterKinds || (opt.root ? afterDepKinds({ root: opt.root, steps }) : null);
  const planRow323 = new Map((plan.steps || []).map((r) => [r.key, r]));
  for (const k of Object.keys(rows)) {
    const pr = planRow323.get(k) || null;
    rows[k].fastOk = rows[k].mode === 'gate' && !!pr && pr.ownStatus === 'reuse';
    rows[k].fastUps = rows[k].deps.filter((d) => !(kinds323 && isOrderOnlyDep(kinds323, k, d) && !((pr && pr.prodDeps) || []).includes(d)))
      .filter((d) => !(edges345e.has(k) && d === ENGINE_STAGE_KEY_345E));   // 第345便e: 順序の辺の上流(engine-345b)は速い判定のデータの上流にしない
  }
  const skipped = steps.filter((z) => !mode.has(z.key)).map((z) => ({ key: z.key,
    why: z.role === 'history' ? '履歴' : z.outside ? 'chain の外' : (status.get(z.key) || '計画に無い') }));
  // 第284便f: 済み印の契約(code/input/policy —— 鎖の生成時に決まる値)と ready queue の優先度(臨界路)
  const ct = chainContracts(rows, { by, root: opt.root || null, htmlSha: plan.htmlSha256 || null });
  for (const k of Object.keys(rows)) rows[k].contract = ct.get(k);
  // 第287便f(AN69): 入力の並び(段を入れる直前に --digest で hash を引く —— 契約の入力の部分)
  const specs = chainInputSpecs(rows, { by, root: opt.root || null, steps, deps: deps0, afterKinds: kinds323 });   // 第345便e: 順序の辺を足さない表
  for (const k of Object.keys(rows)) rows[k].inputs = specs.get(k) || [];
  const priority = chainPriority({ steps: rows }, tableIdx);
  return { version: REGEN_TABLE_VERSION, contractVersion: CHAIN_CONTRACT_VERSION, waves, priority, steps: rows, skipped,
    count: { run: [...mode.values()].filter((m) => m === 'run').length, gate: [...mode.values()].filter((m) => m === 'gate').length,
      manual: [...mode.values()].filter((m) => m === 'manual').length },
    secRun: [...mode].filter(([, m]) => m === 'run').reduce((a, [k]) => a + (rows[k].sec || 0), 0),
    secGate: [...mode].filter(([, m]) => m === 'gate').reduce((a, [k]) => a + (rows[k].sec || 0), 0),
    // 第323便b: gate のうち速い判定ができる段(計画の ownStatus が reuse)と、そのうちデータの上流が鎖に無い段(html が変わらなければ必ず速い判定で再利用)
    fastGate: { eligible: Object.values(rows).filter((r) => r.fastOk).length,
      noDataUps: Object.values(rows).filter((r) => r.fastOk && !r.fastUps.length).length, version: AFTER_KIND_VERSION } };
}

/** 鎖を波の順に平らにした列(checkOrder の自己試験用 —— 波の中は表の順)。 */
export function chainSequence(chain) { return chain.waves.flat(); }

/** 波の中の段をレーンへ(所要秒の大きい順に、いちばん空いたレーンへ —— LPT)。 */
export function laneSplit(keys, secOf, lanes) {
  const n = Math.max(1, Math.min(lanes || 1, keys.length));
  const L = Array.from({ length: n }, () => ({ sec: 0, keys: [] }));
  for (const k of keys.slice().sort((a, b) => (secOf(b) - secOf(a)) || (a < b ? -1 : 1))) {
    const t = L.reduce((m, x) => (x.sec < m.sec ? x : m), L[0]);
    t.keys.push(k); t.sec += secOf(k);
  }
  return L.filter((x) => x.keys.length);
}

const shq = (t) => "'" + String(t).replace(/'/g, "'\\''") + "'";

// ======================================================================================================
// 第284便f(原仮定者の裁定(第74報)⑥「まだ時間が長いので改善する・並列実行を検討する」・統括の検証項目 R94):
//   **ready queue**(波全体の完了を待たず、依存が済んだ段から空きレーンへ)・**書込排他**(書くファイル〔outs + merges〕が
//   重なる段を同時に走らせない)・**共有 worker 予算**(段の `workers` —— 分割して走る段は分割数ぶんのレーンを取る)・
//   **済み印の契約**(`done/<段>.done` に code/input/policy の hash —— 同じ契約の済み印だけを済みと見なす)。
// ======================================================================================================

/** 段の cmd に出る器と、段の正本の meta.code[] のファイル(済み印の契約の code)。 */
export function codeFilesOf(st, root) {
  const set = new Set();
  for (const m of String(st.cmd || '').matchAll(/\b(?:tests|tools)\/[\w.-]+\.mjs\b/g)) set.add(m[0]);
  if (root) for (const out of (st.outs || [])) { const m = readMetaAt(root, out); for (const c of ((m && m.code) || [])) if (c && c.file) set.add(c.file); }
  return [...set].sort();
}
const sha256Hex = (s) => crypto.createHash('sha256').update(s).digest('hex');

// ======================================================================================================
// 第287便f(原仮定者の裁定(第77報)AN69・統括の検証項目 R112): **済み印の契約 = 静的な部分 + 入力の安定 hash**(版 w287f-chaincontract-2)
//   ・静的(鎖の生成時 —— `chainContracts`): policy(段・mode・cmd・env の名前・書くファイル・workers)・code(器と meta.code[] の現行 sha)。
//   ・入力(段を入れる直前に `tools/regen-chain.mjs --digest` で引く —— `chainInputSpecs` の並び・`inputDigest`):
//       json:<file>  … 読む正本の**意味的出力**(宣言した除外 Pointer〔volatilePathsOf〕と来歴・時刻の欄 SEMANTIC_RUN_META を除いた安定 hash)
//       bytes:<file> … 表の外の入力(観測値の CSV・量対応の表など —— バイトの sha)
//       html:scope:<正本> … 領域を宣言した段(meta.scopeComplete)は**領域 hash**(刻印の宣言で今の html から引く)
//       html:strip:<領域,…> / html:whole … それ以外で html を読む段は本文。**自分と下流の html を書く段の生成領域だけを除く**
//                    (上流の段は下流が書く領域を入力にできない —— 読めば循環)。下流でも上流でもない書き手の領域は除かない
//       mark:<段>    … 同じファイルを段階的に書く上流(鎖の中)の済み印の走行行(上流が走り直せば、中身が同じでも自分の列を書き直す)
//       env:<名前>   … 環境変数の値(hash)
//   ・旧版 w284f-chaincontract-1 は input に「対象 html の sha と鎖の中の上流の契約(Merkle)」を入れていた —— html を 1 字でも変えて鎖を
//     作り直すか、上流が走り直す(中身が同じでも)と下流の済み印が全部無効になった(第286便の鎖 7〜8 の空回り: kf0 が calaudit の
//     時刻の欄だけを書き直し、読み手が全部走り直した)。新版では**上流の意味的出力が同じなら読み手の印が生きる**(自己試験 (p))。
//   ・**全 html のバイト hash を全段の入力にしない**(html を読まない段は html を入れない)。「説明文なら全て除く」の大まかな除外もしない
//     (除くのは宣言した生成領域の中身だけ —— 領域は `htmlRegions` で段が宣言し、`htmlTailAudit` が器の本文と html の印で照合する)。
// ======================================================================================================

/** 済み印の契約の版(第287便f で入力の安定 hash へ)。 */
export const CHAIN_CONTRACT_VERSION = 'w287f-chaincontract-2';
export const CHAIN_CONTRACT_HISTORY = [
  { version: 'w284f-chaincontract-1', since: '第284便f(R94)',
    note: 'policy・code・input(計画の対象 html の sha と鎖の中の上流の契約 —— Merkle)。html を変えて鎖を作り直すか上流が走り直すと、中身が同じでも下流の済み印が全部無効(第286便の鎖 7〜8 の空回り)' },
];
/** 生成領域の印(beta/index.html の JS 注釈 —— 第275便a の形)。 */
export const HTML_TARGET = 'beta/index.html';
export const htmlGenBegin = (r) => '// >>> w275a-generated: ' + r;
export const htmlGenEnd = (r) => '// <<< w275a-generated: ' + r;
/**
 * 意味的出力で除く欄(どの正本にも共通の**来歴と時刻** —— 値が変わっても読み手の入力は変わらない)。
 * 正本ごとの壁時計・非物理 meta は従来どおり段の `volatilePaths` の宣言(`volatilePathsOf`)で除く。物理欄は 1 つも入れない。
 */
export const SEMANTIC_RUN_META = ['/meta/generatedAt', '/meta/when', '/meta/inputs', '/meta/inputsStable', '/meta/code', '/meta/codeSha256',
  '/meta/targetSha256', '/meta/scopeSha256', '/meta/elapsedS', '/meta/spentSec', '/meta/wallSec', '/generatedAt', '/when', '/elapsedS', '/elapsedSec'];

/**
 * 済み印の契約の**静的な部分**(鎖の生成時 —— policy と code だけ。入力は `inputDigest` が段を入れる直前に引く)。
 * @returns {Map<string,string>} 段 → 64 桁
 */
export function chainContracts(rows, o) {
  const opt = o || {};
  const memo = new Map();
  for (const k of Object.keys(rows)) {
    const r = rows[k];
    const st = opt.by ? opt.by.get(k) : null;
    const code = st ? codeFilesOf(st, opt.root).map((f) => [f, opt.root ? shaFile(opt.root.replace(/\/$/, '') + '/' + f) : null]) : [];
    memo.set(k, sha256Hex(JSON.stringify({ contract: CHAIN_CONTRACT_VERSION,
      policy: { key: k, mode: r.mode, cmd: r.cmd, env: Object.keys(r.env || {}).sort(), writes: (r.writes || []).slice().sort(), workers: r.workers || 1 },
      code })));
  }
  return memo;
}
/**
 * 旧版(w284f-chaincontract-1)の契約 —— **自己試験 (p) の再現専用**(html の sha と鎖の中の上流の契約を入れる Merkle)。
 * @returns {Map<string,string>}
 */
export function legacyChainContracts(rows, o) {
  const opt = o || {};
  const memo = new Map();
  const go = (k, stack) => {
    if (memo.has(k)) return memo.get(k);
    if (stack.has(k)) throw new Error('依存の循環: ' + k);
    stack.add(k);
    const r = rows[k];
    const st = opt.by ? opt.by.get(k) : null;
    const code = st ? codeFilesOf(st, opt.root).map((f) => [f, opt.root ? shaFile(opt.root.replace(/\/$/, '') + '/' + f) : null]) : [];
    const ups = (r.deps || []).slice().sort().map((d) => [d, go(d, stack)]);
    const c = sha256Hex(JSON.stringify({ v: REGEN_TABLE_VERSION, contract: 'w284f-chaincontract-1',
      policy: { key: k, mode: r.mode, cmd: r.cmd, env: Object.keys(r.env || {}).sort(), writes: (r.writes || []).slice().sort(), workers: r.workers || 1 },
      code, input: { html: opt.htmlSha || null, ups } }));
    stack.delete(k);
    memo.set(k, c);
    return c;
  };
  for (const k of Object.keys(rows)) go(k, new Set());
  return memo;
}

/** 器(cmd が名指しする tests/*.mjs・tools/*.mjs)と、その `from './x.mjs'` の閉包の本文(注釈を除く)。 */
function harnessClosureTexts(st, root, readText) {
  const rt = readText || ((rel) => { try { return fs.readFileSync(String(root).replace(/\/$/, '') + '/' + rel, 'utf8'); } catch { return null; } });
  const out = new Map();
  const visit = (rel) => {
    if (out.has(rel) || STATIC_SKIP_MODULES.includes(rel)) return;
    const t = root || readText ? rt(rel) : null;
    if (t === null) return;
    const u = stripComments(t);
    out.set(rel, u);
    const dir = rel.slice(0, rel.lastIndexOf('/') + 1);
    for (const m of u.matchAll(/from\s+'\.\/([A-Za-z0-9_.-]+\.mjs)'/g)) visit(dir + m[1]);
  };
  for (const h of new Set(String(st.cmd || '').match(/(?:tests|tools)\/[A-Za-z0-9_.-]+\.mjs/g) || [])) visit(h);
  return out;
}

/**
 * 段の **html の読み方**(機械で):
 *   gen   … html を書く段(`htmlRegions` を宣言)
 *   scope … 正本の meta が対象 beta/index.html・完全な領域の宣言(scopeComplete)を持つ(html を刻む正本がすべてそう)
 *   whole … それ以外で meta が html を刻む・入力に持つ / meta が html を刻まず器の本文(import の閉包・注釈を除く)が index.html を名指しする /
 *           meta も器の本文も引けない(読まないと言えない —— 保守側)
 *   none  … 読まない
 * 自己試験の stub は `htmlInput`('none'|'whole')で直に与える。root も metaOf も無いときは 'none'。
 * @param {object} st 段
 * @param {{root?:string, metaOf?:Function, readText?:Function}} o
 */
export function htmlReadOf(st, o) {
  const opt = o || {};
  if ((st.htmlRegions || []).length) return { kind: 'gen' };
  if (st.htmlInput) return { kind: st.htmlInput, why: 'htmlInput' };
  const metaOf = opt.metaOf || (opt.root ? (f) => readMetaAt(opt.root, f) : null);
  if (!metaOf) return { kind: 'none', why: 'meta を引けない(stub)' };
  const metas = (st.outs || []).map((f) => [f, metaOf(f)]);
  const hm = metas.filter(([, m]) => m && (/\.html$/.test(String(m.target || '')) || (m.inputs || []).some((z) => /\.html$/.test(String(z.file || '')))));
  if (hm.length) {
    const scoped = hm.every(([, m]) => m.target === HTML_TARGET && m.scope && m.scopeComplete === true);
    return scoped ? { kind: 'scope', outs: hm.map(([f]) => f) } : { kind: 'whole', why: 'meta が html 全体を刻む' };
  }
  // meta がすべての正本にあり html を刻まない → 読まない(来歴の meta が器の宣言した入力 —— 器の本文の文言の言及で html 読みにしない)
  if (metas.length && metas.every(([, m]) => !!m)) return { kind: 'none', why: 'meta が html を刻まない' };
  const texts = harnessClosureTexts(st, opt.root, opt.readText);
  for (const [rel, t] of texts) if (!HTML_READ_SCAN_SKIP.includes(rel) && /index\.html/.test(t)) return { kind: 'whole', why: '器の本文 ' + rel };
  if (!texts.size) return { kind: 'whole', why: 'meta も器の本文も引けない' };
  return { kind: 'none' };
}

/** html 読みの静的な走査で見ない共通の器(既定の対象名として 'beta/index.html' を持つだけで、読むのは呼び出した器)。 */
export const HTML_READ_SCAN_SKIP = ['tests/lib-w272e-provenance.mjs', 'tests/lib-w281a-scope.mjs'];

/** html の生成領域の中身を除いた本文(印は残す・無い領域は `missing` に返す)。 */
export function stripHtmlRegions(text, regions) {
  let t = String(text);
  const missing = [];
  for (const r of [...new Set(regions || [])].sort()) {
    const a = t.indexOf(htmlGenBegin(r)), b = t.indexOf(htmlGenEnd(r));
    if (a < 0 || b < a) { missing.push(r); continue; }
    t = t.slice(0, a + htmlGenBegin(r).length) + '\n' + t.slice(b);
  }
  return { text: t, missing };
}

/** 表の依存(tableDeps)の上流・下流の推移閉包。 */
export function depClosures(deps) { return closures(deps); }

/**
 * 鎖の各段の**入力の並び**(`inputDigest` が段を入れる直前に hash を引く)。純関数(ファイルの中身は読まない —— meta と器の本文の名指しだけ)。
 * 読む正本 = 正本の meta.inputs[]・inputsStable[]・target(html 以外)∪ 器が名指しする正本(`harnessReads`)∪ 表の直接の依存の書くファイル
 * (html を書く段への依存は html の読み方で見る)∪ 段の `reads`(stub)。自分が書くファイルは除く(同じファイルの上流は mark: で見る)。
 * 表の段が書くファイルは**書き手が上流にあるときだけ**入れる(前回の世代を読む循環の読み —— STATIC_READ_DECL —— は入れない)。
 * @param {object} rows buildChain の段(mode・deps・sameFileUps・writes)
 * @param {{by:Map, root?:string, steps?:Array, deps?:Map, metaOf?:Function}} o
 * @returns {Map<string,string[]>}
 */
export function chainInputSpecs(rows, o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const by = opt.by || new Map(steps.map((z) => [z.key, z]));
  const deps = opt.deps || tableDeps({ root: opt.root, steps });
  const { up, down } = closures(deps);
  const W = writersMap(steps);
  const cur = new Set(steps.filter((z) => z.role !== 'history').map((z) => z.key));
  const metaOf = opt.metaOf || (opt.root ? (f) => readMetaAt(opt.root, f) : null);
  const kinds323 = opt.afterKinds !== undefined ? opt.afterKinds : (opt.root ? afterDepKinds({ root: opt.root, steps, metaOf }) : null);   // 第323便b
  const reads = new Map();
  if (opt.root) for (const r of harnessReads({ root: opt.root, steps })) { if (!reads.has(r.key)) reads.set(r.key, new Set()); reads.get(r.key).add(r.file); }
  const writers = steps.filter((z) => z.role !== 'history' && !z.outside && (z.htmlRegions || []).length);
  const res = new Map();
  for (const k of Object.keys(rows)) {
    const st = by.get(k) || { key: k, outs: [], cmd: rows[k].cmd };
    const specs = [];
    for (const u of (rows[k].sameFileUps || []).slice().sort()) specs.push('mark:' + u);
    const own = new Set(writesOf(st).concat(st.touches || []));   // outs の外に書くファイル(touches)も自分の書き
    const want = new Set(st.reads || []);
    for (const f of (reads.get(k) || [])) want.add(f);
    // 表の外のデータ(観測値の CSV・宣言の表・凍結の写し)を器の本文(import の閉包・注釈は除く)の名指しから
    if (opt.root) for (const [, t] of harnessClosureTexts(st, opt.root)) {
      for (const m of t.matchAll(/\b(paper\/data\/[A-Za-z0-9_.-]+\.(?:csv|json)|tests\/data-[A-Za-z0-9_.-]+\.json|tests\/fixtures\/[A-Za-z0-9_.-]+\.json)\b/g)) want.add(m[1]);
      for (const m of t.matchAll(/'paper',\s*'data',\s*'([A-Za-z0-9_.-]+\.(?:csv|json))'/g)) want.add('paper/data/' + m[1]);
    }
    if (metaOf) for (const out of (st.outs || [])) {
      const m = metaOf(out);
      if (!m) continue;
      for (const z of [...(m.inputs || []), ...(m.inputsStable || [])]) if (z && z.file) want.add(z.file);
      if (m.target && !/\.html$/.test(String(m.target))) want.add(m.target);
    }
    for (const d of (deps.get(k) || [])) {
      const ds = by.get(d);
      if (!ds || (ds.htmlRegions || []).length) continue;
      if (kinds323 && isOrderOnlyDep(kinds323, k, d)) continue;   // 第323便b: 順序だけの辺の上流の書くファイルは入力に入れない(読まない —— html は html の読み方で見る)
      for (const f of writesOf(ds)) want.add(f);
    }
    const upK = up.get(k) || new Set();
    for (const f of [...want].sort()) {
      if (own.has(f) || /\.html$/.test(f)) continue;
      const ws = (W.get(f) || []).filter((w) => cur.has(w) && w !== k);
      if (ws.length && !ws.some((w) => upK.has(w))) continue;   // 書き手が上流に無い(前回の世代の読み・宣言した言及)—— 入れない
      specs.push((/\.json$/.test(f) ? 'json:' : 'bytes:') + f);
    }
    const h = htmlReadOf(st, { root: opt.root, metaOf });
    if (h.kind === 'scope') for (const out of h.outs) specs.push('html:scope:' + out);
    else if (h.kind === 'gen' || h.kind === 'whole') {
      const dn = down.get(k) || new Set();
      const regs = writers.filter((w) => w.key === k || dn.has(w.key)).flatMap((w) => w.htmlRegions);
      specs.push(regs.length ? 'html:strip:' + [...new Set(regs)].sort().join(',') : 'html:whole');
    }
    // ==== 第345便e の塊(ここから)====
    // 第345便e(R396): 実行系の宣言が在るとき、ブラウザで測る段(engine-345b を除く)の入力に宣言の意味的出力を足す(宣言が変われば済み印の契約が変わる)
    if (opt.root && opt.engineDecl !== false && k !== ENGINE_STAGE_KEY_345E && !specs.includes('json:' + ENGINE_DECL_FILE_345E)
      && fs.existsSync(String(opt.root).replace(/\/$/, '') + '/' + ENGINE_DECL_FILE_345E) && browserStageOf345e(st, { root: opt.root }).browser) specs.push('json:' + ENGINE_DECL_FILE_345E);
    // ==== 第345便e の塊(ここまで)====
    const envs = new Set(Object.keys(st.env || {}));
    for (const m of String(st.cmd || '').matchAll(/\$([A-Z_][A-Z0-9_]*)/g)) envs.add(m[1]);
    for (const e of [...envs].sort()) specs.push('env:' + e);
    res.set(k, specs);
  }
  return res;
}

/**
 * 正本の**意味的出力**の hash(JSON は宣言した除外 Pointer ∪ SEMANTIC_RUN_META を除いた安定 hash・読めなければバイト sha・無ければ 'missing')。
 * @param {string} abs 絶対パス
 * @param {string} rel 相対パス(除外 Pointer の宣言を引く鍵)
 */
export function semanticSha(abs, rel) {
  let buf;
  try { buf = fs.readFileSync(abs); } catch { return 'missing'; }
  if (/\.json$/.test(rel)) {
    try {
      const J = JSON.parse(buf.toString('utf8'));
      return 'sem:' + stableValueSha(J, [...new Set(volatilePathsOf(rel).concat(SEMANTIC_RUN_META))]);
    } catch { /* バイトで */ }
  }
  return 'bytes:' + crypto.createHash('sha256').update(buf).digest('hex');
}

/**
 * 入力の並び → **契約**(静的な部分と各入力の hash の sha256)。段を入れる直前に鎖のランナーが `--digest` で呼ぶ。
 * @param {string[]} specs chainInputSpecs の並び
 * @param {{root:string, html:string, logDir?:string, staticContract:string}} o html は絶対パス(REGEN_HTML)・logDir は済み印と領域 hash の控えの置き場
 * @returns {{contract:string, lines:string[]}}
 */
export function inputDigest(specs, o) {
  const root = String(o.root).replace(/\/$/, '');
  const htmlAbs = o.html && o.html.startsWith('/') ? o.html : root + '/' + (o.html || HTML_TARGET);
  let htmlText = null, htmlSha = null;
  const html = () => {
    if (htmlText === null) { try { const b = fs.readFileSync(htmlAbs); htmlText = b.toString('utf8'); htmlSha = crypto.createHash('sha256').update(b).digest('hex'); } catch { htmlText = ''; htmlSha = 'missing'; } }
    return htmlText;
  };
  const cacheDir = o.logDir ? o.logDir.replace(/\/$/, '') + '/.digest' : null;
  const lines = [];
  for (const spec of (specs || [])) {
    const i = spec.indexOf(':');
    const kind = spec.slice(0, i), arg = spec.slice(i + 1);
    let v;
    if (kind === 'json' || kind === 'bytes') v = kind === 'json' ? semanticSha(root + '/' + arg, arg) : (shaFile(root + '/' + arg) || 'missing');
    else if (kind === 'env') v = process.env[arg] === undefined ? '(unset)' : sha256Hex(String(process.env[arg]));
    else if (kind === 'mark') {
      let t = null;
      try { t = fs.readFileSync((o.logDir || '') + '/done/' + arg + '.done', 'utf8').split('\n'); } catch { t = null; }
      v = !t ? 'missing' : (/^(run|manual)\b/.test(t[0]) ? sha256Hex(t[0] + '\n' + (t[1] || '')) : 'noRun');
    } else if (kind === 'html') {
      html();
      if (arg === 'whole') v = htmlSha;
      else if (arg.startsWith('strip:')) {
        const r = stripHtmlRegions(htmlText, arg.slice(6).split(','));
        v = sha256Hex(r.text) + (r.missing.length ? '(印なし ' + r.missing.join(',') + ')' : '');
      } else if (arg.startsWith('scope:')) {
        const out = arg.slice(6);
        const m = readMetaAt(root, out);
        if (!(m && m.scope && m.scopeComplete === true)) v = 'whole:' + htmlSha;
        else {
          const key = sha256Hex(htmlSha + '\n' + canonJson(m.scope));
          const cf = cacheDir ? cacheDir + '/scope-' + key : null;
          let got = null;
          if (cf) { try { got = fs.readFileSync(cf, 'utf8').trim(); } catch { got = null; } }
          if (!got) {
            let r = null;
            try { r = scopeHash(htmlAbs, m.scope); } catch { r = null; }
            got = r && r.scopeComplete ? r.scopeSha256 : 'incomplete:' + htmlSha;
            if (cf) { try { fs.mkdirSync(cacheDir, { recursive: true }); fs.writeFileSync(cf, got + '\n'); } catch { /* 控えは任意 */ } }
          }
          v = got;
        }
      } else v = 'unknown-html-spec';
    } else v = 'unknown-spec';
    lines.push(spec + ' ' + v);
  }
  return { contract: sha256Hex(JSON.stringify({ contract: CHAIN_CONTRACT_VERSION, static: o.staticContract || null, inputs: lines })), lines };
}

// ======================================================================================================
// 第287便f(原仮定者の裁定(第77報)AN69 後半・統括の検証項目 R112): **html を書く段の検査**(`tableDepsAudit` の `html` —— `--audit`)
//   html を書く段(assessed・obscompare・samplestatus —— 表の `htmlRegions`)は生成領域だけを書く。「末尾に移したから依存が満たされる」とは
//   決めず、次を**機械で**照合する:
//     ① 書く段の宣言 = 器の本文(import の閉包・注釈は除く)が `writeFileSync(HTML …)` と index.html を持つ段(宣言漏れ・古い宣言 0)・
//        htmlWriteMode:'check' の段は cmd が --check
//     ② 宣言した領域の印(// >>> w275a-generated: <領域>)が html にあり、器の本文が領域名を持つ・同じ領域を 2 段が書かない
//     ③ 書く段どうしが表の依存の推移閉包で全順序(同じ html を並べて書かない)
//     ④ **after 欠落**: html の本文を読む段(`htmlReadOf` = whole)は、鎖で書く段(check でない)の**どちらか側に順序がある**こと
//        (上流 = 書き手が自分の正本を読む/下流 = 書いた後の html を読む —— AN53 の形)。どちらでもない段は欠落。
//        上流にいて常時群でない段(書かれた後に刻印が古くなる)は `beforeStale`
//     ⑤ 領域を宣言した段(scope)の依存閉包(最上位の文)と定数が、書き手が上流に無い生成領域に**重ならない**こと(重なれば下流に置くべき)
//     ⑥ 表の依存(after ∪ meta の入力の書き手)に循環が無い
//   **末尾の型への移行の残り**(`tailBacklog`): html 本文を刻む段のうち書く段の**後**にいる段(AN53 で後ろへ回した段)。末尾の型は
//   「書く段が DAG の末尾・読む段はすべて上流」で、これらの段の刻印を「生成領域を除いた本文」の hash へ替えるまで移れない(判定には使わない)。
// ======================================================================================================

/**
 * 第287便f: **領域の閉包が上流の段の書く生成領域に掛かる読み**の宣言(順序では直せない —— 書き手がこの段の正本を読むので、下流へ置くと循環)。
 * 宣言が実態に合わなくなったら `staleRegionDecl`。**直し方は領域の宣言(器の REGEN_SCOPE の roots / 停止集合)の側**で、鎖の順序ではない。
 */
export const HTML_REGION_READ_DECL = [
  // 第288便f(原仮定者の裁定(第78報)AN90): 第287便f の宣言 { key:'pn1', region:'obs-compare', kind:'scope-closure-cycle' } を**外した**。
  //   外す前に読込依存を機械で検査した(QA lint.pn1RegionDecl・自己試験 (q6)(q6b)): pn1 の器の領域の閉包が観測対実行の生成領域に掛かっていたのは、
  //   器の局所名(λ_PN=0 の対照行)が html の関数 obsCompareRows と同じ綴りで、領域の下限の自動導出(deriveScope —— 名前で数える)が
  //   それを roots に入れていたから(器は html のその関数を 1 度も呼ばない)。局所名と正本の鍵を lambda0Rows に改名し、roots から外すと
  //   宣言の閉包・自動導出の下限のどちらも OBS_COMPARE_* に掛からない(閉包 877 → 869 名・生成領域との重なり 3 文 → 0)。
];

const htmlAuditCache = new Map();
/** html の最上位の文の分解(本文の sha で控える)。 */
function htmlParsedOf(htmlText) {
  const key = sha256Hex(htmlText);
  if (htmlAuditCache.has(key)) return htmlAuditCache.get(key);
  const sIdx = htmlText.indexOf('<script>'), eIdx = htmlText.lastIndexOf('</script>');
  const src = sIdx >= 0 && eIdx > sIdx ? htmlText.slice(sIdx + '<script>'.length, eIdx) : '';
  let parsed = null;
  try { parsed = parseTopLevel(src); } catch { parsed = null; }
  const v = { src, parsed, closures: new Map() };
  htmlAuditCache.clear();
  htmlAuditCache.set(key, v);
  return v;
}

/**
 * html を書く段の検査(上の ①〜⑥)。
 * @param {{root:string, steps?:Array, metaOf?:Function, readText?:Function, htmlText?:string}} o
 */
export function htmlTailAudit(o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const root = String(opt.root).replace(/\/$/, '');
  const readText = opt.readText || ((rel) => { try { return fs.readFileSync(root + '/' + rel, 'utf8'); } catch { return null; } });
  const metaOf = opt.metaOf || ((f) => readMetaAt(root, f));
  const htmlText = opt.htmlText !== undefined ? opt.htmlText : (readText(HTML_TARGET) || '');
  const cur = steps.filter((z) => z.role !== 'history' && !z.outside);
  const deps = tableDeps({ root, steps, metaOf });
  const { up, down } = closures(deps);
  const U = (k) => up.get(k) || new Set(), D = (k) => down.get(k) || new Set();
  // ⑥
  const cycles = cur.filter((z) => U(z.key).has(z.key)).map((z) => z.key);
  const writers = cur.filter((z) => (z.htmlRegions || []).length);
  const chainWriters = writers.filter((z) => z.htmlWriteMode !== 'check');
  // ①
  const textsOf = new Map(cur.map((z) => [z.key, harnessClosureTexts(z, root, readText)]));
  // 第288便f(AN90): 書く段 = 器の本文が html を直に書く(writeFileSync(HTML …)+ index.html)か、一時出力の書き口 writeHtmlStaged(HTML …)を呼ぶ段
  const writesHtml = (st) => { for (const [rel, t] of textsOf.get(st.key)) if ((/writeFileSync\(\s*HTML\b/.test(t) && /index\.html/.test(t)) || /\bwriteHtmlStaged\(\s*HTML\b/.test(t)) return rel; return null; };
  const directWrites = (st) => { for (const [rel, t] of textsOf.get(st.key)) if (/writeFileSync\(\s*HTML\b/.test(t)) return rel; return null; };
  const stagedWrites = (st) => [...textsOf.get(st.key).values()].some((t) => /\bwriteHtmlStaged\(\s*HTML\b/.test(t));
  const undeclared = [], staleDecl = [], checkMode = [];
  for (const st of cur) {
    const w = writesHtml(st);
    const decl = writers.includes(st);
    if (w && !decl) undeclared.push(st.key + '(' + w + ')');
    if (!w && decl) staleDecl.push(st.key);
  }
  for (const st of writers) if (st.htmlWriteMode === 'check' && !/\s--check\b/.test(st.cmd)) checkMode.push(st.key);
  // ②
  const regionMissing = [], regionDup = [];
  const owner = new Map();
  for (const st of writers) for (const r of st.htmlRegions) {
    if (owner.has(r)) regionDup.push(r + ':' + owner.get(r) + '+' + st.key); else owner.set(r, st.key);
    if (htmlText.indexOf(htmlGenBegin(r)) < 0 || htmlText.indexOf(htmlGenEnd(r)) < 0) regionMissing.push(st.key + ':' + r + '(html に印が無い)');
    if (![...textsOf.get(st.key).values()].some((t) => t.indexOf(r) >= 0)) regionMissing.push(st.key + ':' + r + '(器の本文に領域名が無い)');
  }
  // ③
  const writerUnordered = [];
  for (let i = 0; i < writers.length; i++) for (let j = i + 1; j < writers.length; j++) {
    const a = writers[i].key, b = writers[j].key;
    if (!U(a).has(b) && !U(b).has(a)) writerUnordered.push(a + '|' + b);
  }
  // ④
  const afterMissing = [], beforeStale = [], beforeAlways = [], tail = new Set(), reads = { whole: 0, scope: 0, none: 0 };
  const scopeReaders = [];
  // ⑧ 第288便f(AN90): 集約段(htmlAggregate)—— 1 段・常時群・単独・全ての書く段の下流。html 全体を読む段で書く段の下流にいるものは集約段の下流
  const aggs = cur.filter((z) => z.htmlAggregate);
  const agg = aggs.length === 1 ? aggs[0] : null;
  const aggregator = { steps: aggs.map((z) => z.key), stageVersion: HTML_STAGE_VERSION, order: HTML_STAGE_ORDER.slice(), bad: [] };
  if (aggs.length !== 1) aggregator.bad.push('集約段が ' + aggs.length + ' 段(1 段であること)');
  if (agg) {
    if (!agg.alwaysRun) aggregator.bad.push(agg.key + ' が常時群でない');
    if (!agg.exclusive) aggregator.bad.push(agg.key + ' が単独(exclusive)でない');
    if (!/\btools\/regen-html-aggregate\.mjs\b/.test(agg.cmd)) aggregator.bad.push(agg.key + ' の cmd が tools/regen-html-aggregate.mjs でない');
    for (const w of writers) if (!U(agg.key).has(w.key)) aggregator.bad.push(w.key + ' が集約段の上流に無い');
  }
  // ⑦ 鎖で書く段(check でない)は一時出力の書き口を使う(直書きしない)
  const directWrite = [];
  for (const w of chainWriters) { const d = directWrites(w); if (d || !stagedWrites(w)) directWrite.push(w.key + (d ? '(直書き ' + d + ')' : '(writeHtmlStaged を呼ばない)')); }
  // 断片の順序 = 書く段の全順序(上流の書く段の領域が HTML_STAGE_ORDER で先)
  const stageOrder = [];
  for (const w of writers) for (const r of w.htmlRegions) if (HTML_STAGE_ORDER.indexOf(r) < 0) stageOrder.push(w.key + ':' + r + '(HTML_STAGE_ORDER に無い)');
  for (const a of writers) for (const b of writers) if (a !== b && U(b.key).has(a.key)) for (const ra of a.htmlRegions) for (const rb of b.htmlRegions)
    if (HTML_STAGE_ORDER.indexOf(ra) >= 0 && HTML_STAGE_ORDER.indexOf(rb) >= 0 && HTML_STAGE_ORDER.indexOf(ra) > HTML_STAGE_ORDER.indexOf(rb)) stageOrder.push(ra + '>' + rb);
  const aggMissing = [];
  for (const st of cur) {
    if (writers.includes(st)) continue;
    const h = htmlReadOf(st, { root, metaOf, readText });
    reads[h.kind] = (reads[h.kind] || 0) + 1;
    if (h.kind === 'scope') { scopeReaders.push([st, h]); continue; }
    if (h.kind !== 'whole') continue;
    if (st.htmlAggregate) continue;
    if (agg && chainWriters.some((w) => U(st.key).has(w.key)) && !U(st.key).has(agg.key)) aggMissing.push(st.key);
    for (const w of chainWriters) {
      if (U(st.key).has(w.key)) { tail.add(st.key); continue; }
      // 書き手の上流: 常時群は毎回刻み直す・meta を刻まない段は古くなる刻印が無い(情報)/ html 全体を刻む現行の段は書かれた後に刻印が古くなる
      if (D(st.key).has(w.key)) { (st.alwaysRun || h.why !== 'meta が html 全体を刻む' ? beforeAlways : beforeStale).push(st.key + '<' + w.key); continue; }
      afterMissing.push(st.key + '?' + w.key + '(' + (h.why || '') + ')');
    }
  }
  // ⑤ 領域の宣言の閉包が、上流に無い書き手の生成領域に重なるか(最上位の文の範囲で)
  const scopeReadsRegion = [];
  const P = htmlParsedOf(htmlText);
  const ranges = [];
  for (const w of chainWriters.concat(writers.filter((z) => z.htmlWriteMode === 'check'))) for (const r of w.htmlRegions) {
    const a = P.src.indexOf(htmlGenBegin(r)), b = P.src.indexOf(htmlGenEnd(r));
    if (a >= 0 && b > a) ranges.push({ writer: w.key, region: r, a, b });
  }
  let scopeChecked = 0;
  const declaredRegionReads = [], usedDecl = new Set();
  if (P.parsed) for (const [st, h] of scopeReaders) for (const out of h.outs) {
    const m = metaOf(out);
    if (!m || !m.scope) continue;
    const sc = normalizeScope(m.scope);
    const ck = canonJson({ v: m.scope.version || null, roots: sc.roots, consts: sc.consts });
    let segs = P.closures.get(ck);
    if (!segs) {
      const stop = stopSetOf(m.scope.version);   // 第316便d(AN422 ②): 刻印の版の停止集合(版 5 = SCOPE_STOP・版 4 = SCOPE_STOP_4・それ以前 = SCOPE_STOP_3 —— 第286便d の 2 分岐と同じ規則)
      let cl = null;
      try { cl = closureOf(P.parsed, sc.roots, DATA_REGISTRIES.concat(textRegistriesOf(m.scope.version)), { hardStop: stop }); } catch { cl = null; }   // 第318便a: 文の登録簿も刻印の版で
      segs = cl ? cl.segIdx.map((i) => P.parsed.segments[i]) : [];
      for (const nm of sc.consts) for (const s of P.parsed.segments) if ((s.names || []).includes(nm)) segs.push(s);
      P.closures.set(ck, segs);
    }
    scopeChecked++;
    for (const g of ranges) {
      if (U(st.key).has(g.writer)) continue;   // 書き手が上流(書いた後に読む)なら重なってよい
      // 文の始まりが領域の中 / 文が領域をまたぐ(直前の文の末尾の注釈が印の行に掛かるだけの重なりは数えない)
      if (segs.some((s) => (g.a <= s.start && s.start < g.b) || (s.start < g.a && s.end > g.b))) {
        const d = (opt.regionDecl || HTML_REGION_READ_DECL).find((z) => z.key === st.key && z.region === g.region);
        if (d) { declaredRegionReads.push(st.key + '→' + g.region); usedDecl.add(d.key + '|' + d.region); }
        else scopeReadsRegion.push(st.key + '→' + g.region);
      }
    }
  }
  const staleRegionDecl = (opt.regionDecl || HTML_REGION_READ_DECL).filter((z) => !usedDecl.has(z.key + '|' + z.region)).map((z) => z.key + '→' + z.region);
  aggregator.ok = aggregator.bad.length === 0;
  const ok = !cycles.length && !undeclared.length && !staleDecl.length && !checkMode.length && !regionMissing.length && !regionDup.length
    && !writerUnordered.length && !afterMissing.length && !beforeStale.length && !scopeReadsRegion.length && !staleRegionDecl.length && !!P.parsed
    && !directWrite.length && !stageOrder.length && !aggMissing.length && aggregator.ok;
  return { ok, writers: writers.map((z) => z.key + '[' + z.htmlRegions.join(',') + (z.htmlWriteMode === 'check' ? '・check' : '') + ']'),
    aggregator, directWrite, stageOrder, aggMissing,
    cycles, undeclared, staleDecl, checkMode, regionMissing, regionDup, writerUnordered, afterMissing, beforeStale,
    beforeAlways: [...new Set(beforeAlways)], scopeReadsRegion: [...new Set(scopeReadsRegion)], declaredRegionReads: [...new Set(declaredRegionReads)], staleRegionDecl, scopeChecked, reads,
    tailBacklog: [...tail].sort(), parsed: !!P.parsed };
}

/** 優先度: 自分から下流の端までの実測秒の最長路(臨界路)の長い順 → 表の順。 */
export function chainPriority(chain, tableIdx) {
  const rows = chain.steps;
  const down = new Map(Object.keys(rows).map((k) => [k, []]));
  for (const [k, r] of Object.entries(rows)) for (const d of (r.deps || [])) if (down.has(d)) down.get(d).push(k);
  const memo = new Map();
  const cp = (k) => { if (memo.has(k)) return memo.get(k); const v = (rows[k].sec || 0) + Math.max(0, ...down.get(k).map(cp)); memo.set(k, v); return v; };
  const idx = tableIdx || new Map(Object.keys(rows).map((k, i) => [k, i]));
  return Object.keys(rows).sort((a, b) => (cp(b) - cp(a)) || ((idx.get(a) ?? 0) - (idx.get(b) ?? 0)));
}

// ==== 第311便c の塊(ここから)====
// 第311便c(統括の検証項目 R228 —— 第112報 P1): **予約つきの ready queue**(EASY backfill)。第310便の鎖 2 で、レーンを全部取る段
//   (obscompare —— workers all・走行 0.1 min)は入力が揃ってから 2 時間あまり入れなかった: 空いたレーンを、優先度の低い小さな段が
//   先に取り続けた(予約が無い)。規則(模擬 `simulateReadyQueue` と `chainShell` の bash が**同じ規則** —— `readyPick` が 1 回の選択):
//   ・優先度(臨界路)の順に、依存が済み・書くファイルが空いた段を見る。レーンが足りる段は入れる。
//   ・**レーン不足で入れない最初の段 H** に予約を置く: 走行中の段の見積りの終わり(開始 + 見積り。過ぎていれば今)を早い順に足し、
//     H が入れる最早の時刻 t_res と、その時点で H を入れても余るレーン extra を出す。
//   ・その後の段は、レーンが足りて、かつ「今 + 見積り ≤ t_res(予約の前に終わる見込み)」か「要るレーン ≤ extra(t_res に H と並んでも
//     足りる —— 使った分だけ extra を減らす)」のときだけ入れる。予約は 1 段だけ(EASY)。
//   ・走っている段は止めない。見積りが外れて待ちが延びても、順序(依存)・書込の排他・レーンの予算を優先する(予約は入れる順だけを変える)。
//   ・旧の規則(空いたレーンへ優先度の順に入れるだけ)は rule:'greedy'(bash は REGEN_RESERVE=0)。
// ==== 第313便c の塊(ここから)====
// 第313便c(統括の検証項目 R236): **予約の前に終わる見込みに余裕 α**(規則の版 w313c-easy-backfill-2)。第312便の鎖の 1 回目は、予約した集約段 htmlagg
//   (全レーン)の t_res を走行中の段の見積りの終わり(synodic-299b の見積り —— 前の鎖の実測で長め)で置き、その前に終わる見込みの段を入れた。
//   synodic-299b が見積りより早く終わると、t_res は前へ動くが、入れた段は止めないので、集約段とその後ろの直列(inertialr2-303b → shell-304b →
//   gfamily-305b → an336-306a → planet3-311d → confirm-312d —— 各段が前の段の正本を入力に読む)が待った。規則: 予約の前の backfill は
//   「見積り ≤ α ×(t_res − 今)」の段だけ(α = RESERVE_BEFORE_ALPHA = 0.5 —— 走行中の段が早く終わって t_res が前へ動いても間に合う見込みの段だけ)。
//   extra の内の backfill は変えない。α = 1 は旧の規則(w311c-easy-backfill-1)と同じ(bash は REGEN_RESERVE_ALPHA=100)。
//   模擬(`node tools/regen-chain.mjs --simulate all --est <前の見積り>`)の比べは AI_SPEC §129(見積りが外れた場合に短く・見積りが正確な場合はほぼ同じ)。
export const READY_QUEUE_RULE = 'w313c-easy-backfill-2';
export const READY_QUEUE_RULE_HISTORY = ['w311c-easy-backfill-1', 'w313c-easy-backfill-2'];
export const RESERVE_BEFORE_ALPHA = 0.5;
// ==== 第313便c の塊(ここまで)====
const needOf = (r, lanes) => (r.workers === 'all' ? lanes : Math.max(1, Math.min(r.workers || 1, lanes)));

/**
 * ready queue の 1 回の選択(純関数 —— 模擬が呼び、chainShell の bash が同じ手順を書く)。
 * @param {{now:number, pri:string[], rows:object, state:Map, lock:Map|Set, running:Array<{key,start,est,workers}>, free:number, lanes:number,
 *          estOf:(k)=>number, rule?:'easy'|'greedy', alpha?:number}} s   第313便c: alpha(既定 RESERVE_BEFORE_ALPHA —— 1 は旧の規則)
 * @returns {{starts:Array<{key:string, need:number, backfill:null|'before'|'extra'}>, reservation:null|{key:string, need:number, tRes:number, extra:number}}}
 */
export function readyPick(s) {
  const rule = s.rule || 'easy';
  const alpha = Number.isFinite(s.alpha) ? s.alpha : RESERVE_BEFORE_ALPHA;   // 第313便c
  let free = s.free;
  const lock = new Set(s.lock instanceof Map ? s.lock.keys() : (s.lock || []));
  const run = (s.running || []).map((e) => ({ end: Math.max(e.start + e.est, s.now), w: e.workers }));
  const starts = [];
  let res = null;
  for (const k of s.pri) {
    if (s.state.get(k) !== 'pending') continue;
    const r = s.rows[k];
    if (!(r.deps || []).every((d) => s.state.get(d) === 'ok' || !s.state.has(d))) continue;
    if ((r.writes || []).some((f) => lock.has(f))) continue;
    const need = needOf(r, s.lanes), est = Math.max(0, s.estOf(k) || 0);
    let backfill = null;
    if (!res) {
      if (need > free) {
        if (rule === 'greedy') continue;
        // 予約: 走行中の段の見積りの終わりを早い順に足し、need に届いた時刻(同じ時刻に終わる段は全部足す)
        const ends = run.slice().sort((a, b) => a.end - b.end);
        let avail = free, tRes = null;
        for (const e of ends) { if (tRes !== null && e.end > tRes) break; avail += e.w; if (tRes === null && avail >= need) tRes = e.end; }
        if (tRes === null) { tRes = s.now; avail = s.lanes; }
        res = { key: k, need, tRes, extra: avail - need };
        continue;
      }
    } else {
      if (need > free) continue;
      // 第313便c: 予約の前に終わる見込みは「見積り ≤ α ×(t_res − 今)」(α = 1 は旧の規則の「今 + 見積り ≤ t_res」と同じ式で引く)
      const late = alpha === 1 ? s.now + est > res.tRes : est > alpha * (res.tRes - s.now);
      if (late) { if (need > res.extra) continue; res.extra -= need; backfill = 'extra'; } else backfill = 'before';
    }
    free -= need; for (const f of (r.writes || [])) lock.add(f);
    run.push({ end: s.now + est, w: need });
    starts.push({ key: k, need, backfill });
  }
  return { starts, reservation: res };
}

/**
 * ready queue の模擬(離散事象 —— 生成するシェルのランナーと同じ規則 `readyPick`): 依存(鎖の中)がすべて済み・書くファイルが走行中の段と
 * 重ならない・worker の空き(レーン)がある段を、優先度の順に入れる(第311便c: 予約つき —— rule 'easy' が既定)。
 * 所要 `secOf`(走った秒)と見積り `estOf`(予約の計算に使う秒 —— 既定は secOf)を分けられる(見積りが外れたときの模擬)。
 * 同じ時刻に終わる段はまとめて回収してから選ぶ(bash のランナーは wait -n の後に終わった段を全部回収する)。
 * @param {object} chain buildChain の戻り
 * @param {{lanes?:number, secOf?:(k)=>number, estOf?:(k)=>number, rule?:'easy'|'greedy', alpha?:number}} [o]   第313便c: alpha(既定 RESERVE_BEFORE_ALPHA)
 * @returns {{makespan:number, events:Array<{key,start,end,workers,backfill}>, check:object, reservations:Array, rule:string}}
 */
export function simulateReadyQueue(chain, o) {
  const opt = o || {};
  const lanes = opt.lanes || 4;
  const rule = opt.rule || 'easy';
  const alpha = Number.isFinite(opt.alpha) ? opt.alpha : RESERVE_BEFORE_ALPHA;   // 第313便c
  const rows = chain.steps;
  const secOf = opt.secOf || ((k) => rows[k].sec || 0);
  const estOf = opt.estOf || secOf;
  const pri = chain.priority || chainPriority(chain);
  const state = new Map(pri.map((k) => [k, 'pending']));
  const running = [];
  const lock = new Map();
  const events = [];
  const reservations = [];
  let t = 0, free = lanes;
  for (let guard = 0; guard < 100000; guard++) {
    const pick = readyPick({ now: t, pri, rows, state, lock, running: running.map((e) => ({ key: e.key, start: e.start, est: e.est, workers: e.workers })),
      free, lanes, estOf, rule, alpha });
    for (const z of pick.starts) {
      const r = rows[z.key];
      free -= z.need; for (const f of (r.writes || [])) lock.set(f, z.key);
      state.set(z.key, 'running');
      const ev = { key: z.key, start: t, end: t + secOf(z.key), est: estOf(z.key), workers: z.need, backfill: z.backfill };
      running.push(ev); events.push(ev);
    }
    if (pick.reservation) {
      const last = reservations[reservations.length - 1];
      if (!last || last.key !== pick.reservation.key || last.tRes !== pick.reservation.tRes) reservations.push(Object.assign({ at: t }, pick.reservation));
    }
    if (!running.length) break;
    running.sort((a, b) => a.end - b.end);
    t = running[0].end;
    while (running.length && running[0].end <= t + 1e-9) {
      const ev = running.shift();
      free += ev.workers; for (const f of (rows[ev.key].writes || [])) if (lock.get(f) === ev.key) lock.delete(f);
      state.set(ev.key, 'ok');
    }
  }
  for (const e of events) delete e.est;
  const check = checkTimeline(events, { rows, lanes });
  return { rule, alpha, makespan: events.reduce((m, e) => Math.max(m, e.end), 0), events, reservations,
    pending: [...state].filter(([, s]) => s !== 'ok').map(([k]) => k), check };
}

/**
 * 第311便c(R228): **前回の鎖の実測で見積り `sec` を更新する**(`tools/regen-chain.mjs --calibrate <timeline> [--apply]`)。純関数(ファイルは書かない)。
 *   ・timeline の start/end の対(rc 0・終わりがある回)を段の実測の所要とする。同じ段が何回もあれば最後の回。
 *   ・済み印で飛ばした回・gate の再利用(所要が 1 s 未満で、今の見積りが 30 s 以上)は実測と見なさない(`skipped:'resumed-or-reused'`)。
 *   ・終わりの無い回(鎖を止めた時点で走っていた段)は `unfinished`。
 *   ・今の見積りとの差が tol(既定 10%)以下か 2 s 以下なら書き換えない(便ごとの雑音で表を動かさない)。
 * 第312便c(統括の検証項目 R232)—— **再起動の型の直し**(規則の版 `CALIBRATE_RULE`)。第311便の鎖はコンテナの再起動で 2 回再開し、再開した回で
 *   済み印で飛ばした段の start/end(0.1〜4.4 s —— 済み印の契約の入力の hash を引く時間)が最後の組として残った。旧の規則はそれを実測と読んだ
 *   (`--log` を付けても —— 済み印の `run Ns` を見たのは種類だけで、秒は timeline の最後の組を使った)。規則:
 *   ① `--log` の済み印があれば**済み印を先に読む**: 1 行目 `run <N>s …` → 実測 N 秒(timeline の組は使わない —— 出所 'mark')/
 *      `reuse …`(gate の再利用 —— 鎖で走っていない)・`manual`(鎖の外で走らせた段 —— timeline の組は済み印の確かめだけ)→ 飛ばす /
 *      それ以外の形 → 飛ばす。
 *   ② 済み印が無い段(--log なし・印が無い)は timeline の組から: `# ready-queue` の見出しで回に分け(`timelineRuns` —— 見出しの直前の
 *      `# restart` の注釈を数える)、**2 回目以降の回の、所要が `RESUME_CHECK_MAX_SEC`(5 s)以下の組**は、同じ段が前の回で rc 0 で終わって
 *      いれば「済み印の確かめ」として飛ばす(前の回の組を使う)。残った組の最後を実測とする(旧の規則の「< 1 s かつ見積り ≥ 30 s」も残す)。
 * @param {string} text timeline.txt
 * @param {{steps?:Array, marks?:Map<string,string>, tol?:number, source?:string}} [o]
 * @returns {{rows:Array, apply:object, header:string|null, runs:number, restarts:number, rule:string}}
 */
export const CALIBRATE_RULE = 'w312c-calibrate-2';
export const RESUME_CHECK_MAX_SEC = 5;
export function calibrateSec(text, o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const by = new Map(steps.map((z) => [z.key, z]));
  const tol = Number.isFinite(opt.tol) ? opt.tol : 0.1;
  const header = (String(text).match(/^# ready-queue [^\n]*/m) || [null])[0];
  const R = timelineRuns(text);
  // 段ごとの組(回の番号つき —— 回の中は start の順)
  const pairs = new Map();
  R.runs.forEach((run, ri) => { for (const e of run.events) { if (!pairs.has(e.key)) pairs.set(e.key, []); pairs.get(e.key).push(Object.assign({ run: ri }, e)); } });
  const rows = [], apply = {};
  for (const [k, list] of pairs) {
    const st = by.get(k);
    const cur = st ? (Number(st.sec) || 0) : null;
    const row = { key: k, sec: cur, secTable: st ? (st.secTable !== undefined ? st.secTable : st.sec) : null, measured: null, from: null, pairs: list.length, action: 'keep', why: '' };
    if (!st) { row.action = 'skip'; row.why = '表に無い段'; rows.push(row); continue; }
    if (st.role === 'history') { row.action = 'skip'; row.why = '履歴の段'; rows.push(row); continue; }
    const done = (z) => Number.isFinite(z.end) && z.rc === 0;
    const longest = list.filter(done).reduce((m, z) => Math.max(m, z.end - z.start), 0);
    row.timelineMax = Math.round(longest * 10) / 10;
    const mk = opt.marks ? opt.marks.get(k) : undefined;
    let d = null;
    if (mk !== undefined) {
      // ① 済み印を先に読む
      const m = /^run\s+(\d+(?:\.\d+)?)s\b/.exec(mk || '');
      if (m) { d = Number(m[1]); row.from = 'mark'; }
      else {
        row.action = 'skip';
        row.why = /^reuse\b/.test(mk || '') ? '済み印が reuse(gate の再利用 —— 鎖で走っていない)'
          : /^manual\b/.test(mk || '') ? '済み印が manual(鎖の外で走らせた段 —— timeline の組は済み印の確かめだけ)'
          : '済み印の形が読めない(' + String(mk || '').slice(0, 24) + ')';
        rows.push(row); continue;
      }
    } else {
      // ② timeline の組から(再開した回の済み印の確かめを飛ばす)
      const keep = list.filter((z, i) => !(z.run > 0 && done(z) && (z.end - z.start) <= RESUME_CHECK_MAX_SEC && list.slice(0, i).some((w) => w.run < z.run && done(w))));
      row.resumeChecks = list.length - keep.length;
      const e = keep[keep.length - 1];
      if (!Number.isFinite(e.end)) { row.action = 'skip'; row.why = 'unfinished(終わりの記録が無い)'; rows.push(row); continue; }
      if (e.rc !== 0) { row.action = 'skip'; row.why = 'rc=' + e.rc; rows.push(row); continue; }
      d = e.end - e.start; row.from = 'timeline' + (row.resumeChecks ? '(再開の確かめ ' + row.resumeChecks + ' 組を飛ばした)' : '');
      if (d < 1 && cur >= 30) { row.measured = Math.round(d * 10) / 10; row.action = 'skip'; row.why = 'resumed-or-reused(所要 < 1 s・見積り ≥ 30 s —— 済み印か gate の再利用)'; rows.push(row); continue; }
    }
    row.measured = Math.round(d * 10) / 10;
    const s = Math.max(0, Math.round(d));
    row.ratio = cur > 0 ? Math.round((d / cur) * 1000) / 1000 : null;
    if (Math.abs(s - cur) <= 2 || (cur > 0 && Math.abs(s - cur) <= tol * cur)) { row.action = 'keep'; row.why = '差が許容の内(±' + Math.round(tol * 100) + '% か ±2 s)'; }
    else { row.action = 'update'; apply[k] = { sec: s, source: opt.source || 'chain-measured' }; }
    rows.push(row);
  }
  rows.sort((a, b) => (b.measured || 0) - (a.measured || 0));
  return { header, rows, apply, runs: R.runs.length, restarts: R.restarts, rule: CALIBRATE_RULE };
}

/**
 * 第311便c(R228): **レーンを全部取る段(workers all)の見直し**(報告と QA —— 表は変えない)。
 *   html を書く段は、鎖の中では一時出力(REGEN_HTML_STAGE の断片)だけを書き、beta/index.html を置き換えるのは集約段 htmlagg だけ
 *   (第288便f —— `htmlTailAudit` ⑦ が書く段の直書きを禁じる)。html の置き換えと並んで走ると困るのは **html を読む段**(読む途中で
 *   置き換わる・刻む sha が読んだ html と食い違う)なので、段ごとに「鎖の中で html を書き換えるか」と「依存の閉包で前後どちらにも並ばない
 *   (順序の無い)段のうち html を読む段(`htmlReadOf` が none でない)」を数える。
 *   決め方: 鎖の中で html を書き換えない段 → workers 1 でよい / 書き換える段で順序の無い html 読みが 1 段でもある → all のまま(予約で救う)。
 * @param {{root:string, steps?:Array}} o
 */
export function laneReview311(o) {
  const steps = (o.steps || REGEN_STEPS).filter((z) => z.role !== 'history' && !z.outside);
  const deps = tableDeps({ root: o.root, steps: o.steps || REGEN_STEPS });
  const { up, down } = closures(deps);
  const T = htmlTailAudit({ root: o.root });
  const rows = [];
  for (const st of steps) {
    const all = !!st.exclusive;
    const gen = (st.htmlRegions || []).length > 0, agg = !!st.htmlAggregate;
    if (!all && !gen && !agg) continue;
    const rewrites = agg || (gen && T.directWrite.some((z) => z.startsWith(st.key + '(')));
    const un = steps.filter((z) => z.key !== st.key && !(up.get(st.key) || new Set()).has(z.key) && !(down.get(st.key) || new Set()).has(z.key));
    const readers = un.map((z) => [z.key, htmlReadOf(z, { root: o.root }).kind]).filter(([, k]) => k !== 'none');
    const kinds = {}; for (const [, k] of readers) kinds[k] = (kinds[k] || 0) + 1;
    const want = rewrites && readers.length ? 'all' : 1;
    rows.push({ key: st.key, workers: all ? 'all' : (st.workers || 1), rewritesHtmlInChain: rewrites, staged: gen && !rewrites, unordered: un.length,
      unorderedHtmlReaders: readers.length, kinds, sample: readers.slice(0, 6).map(([k, kd]) => k + ':' + kd), want,
      // 危ないのは「書き換えるのに all でない」だけ(all のままの段が 1 でよい場合は couldBeOne —— 失敗にしない)
      ok: !(want === 'all' && !all), couldBeOne: want === 1 && all });
  }
  return { ok: rows.every((z) => z.ok) && T.directWrite.length === 0, rows, directWrite: T.directWrite };
}

/** 第311便c(R228): 予約の自己試験の小さな表(レーン 4 —— 予約が効く形)。秒は scale 倍。 */
export function readyQueueFixture311(scale) {
  const s = scale || 1;
  const mk = (key, sec, after, extra) => Object.assign({ key, cmd: 'sleep ' + (Math.round(sec * s * 1000) / 1000), outs: [], after: after || [], role: 'current', sec: sec * s }, extra || {});
  // P(1)→ H(全レーン・1)→ D(4.5)/ P → C2(4)・C1(1)/ 並ぶ L(3.8)・B(3)・A(2)。H がレーン不足になった時刻 1 に、旧の規則は C2(優先度が C1 より上)を
  //   入れて H を 5 まで待たせる。予約は t_res = 3.8(L の終わり)を置き、3.8 までに終わる C1 だけを入れる(C2 は 5 > 3.8 で入れない)
  return [mk('P', 1), mk('H', 1, ['P'], { exclusive: true }), mk('D', 4.5, ['H']), mk('C2', 4, ['P']), mk('C1', 1, ['P']),
    mk('L', 3.8), mk('B', 3), mk('A', 2)];
}

/**
 * 第311便c(R228): **予約つきの ready queue の自己試験**(QA `lint.readyQueue311`)。
 *   (u) `readyPick` の純関数の 5 例(予約の時刻・同じ時刻に終わる段・extra を使う backfill・旧の規則・見積りを過ぎた走行)
 *   (s) 小さな表の模擬: 予約(easy)と旧の規則(greedy)の開始の並び・壁時計
 *   (b) 同じ表で生成した bash を短い偽の段(sleep)で走らせ、開始の並びが模擬と同じ(easy・REGEN_RESERVE=0 の greedy の両方)・
 *       時系列の照合(順序・書込・予算)0・H は L の終わりの後で C2 より前(easy)/ C2 の後(greedy)・予約の注釈の行
 *   (t) 全段 regen の表の模擬: easy・greedy とも違反 0・未了 0(壁時計は報告だけ)
 * @param {{root:string, tmpDir?:string, scale?:number}} o
 */
export async function readyQueueProbe311(o) {
  const res = { u: null, s: null, b: null, t: null };
  // (u)
  {
    const rows = { H: { workers: 'all', deps: [] }, B: { deps: [] }, C: { deps: [] }, D: { deps: [] }, H2: { workers: 2, deps: [] } };
    const est = { H: 1, B: 4, C: 12, D: 3, H2: 1 };
    const st = (ks) => new Map(Object.keys(rows).map((k) => [k, ks.includes(k) ? 'pending' : 'ok']));
    const u1 = readyPick({ now: 0, pri: ['H', 'B', 'C', 'D'], rows, state: st(['H', 'B', 'C', 'D']), lock: new Map(), lanes: 4, free: 2, estOf: (k) => est[k],
      running: [{ key: 'x', start: 0, est: 10, workers: 1 }, { key: 'y', start: 0, est: 5, workers: 1 }] });
    const u2 = readyPick({ now: 0, pri: ['H2', 'C'], rows, state: st(['H2', 'C']), lock: new Map(), lanes: 4, free: 1, estOf: (k) => est[k],
      running: [{ key: 'x', start: 0, est: 10, workers: 3 }] });
    const u3 = readyPick({ now: 0, pri: ['H2', 'B'], rows, state: st(['H2', 'B']), lock: new Map(), lanes: 4, free: 1, estOf: (k) => est[k],
      running: [{ key: 'x', start: 0, est: 5, workers: 1 }, { key: 'y', start: 0, est: 5, workers: 1 }, { key: 'z', start: 0, est: 9, workers: 1 }] });
    const u4 = readyPick({ now: 0, pri: ['H', 'B', 'C', 'D'], rows, state: st(['H', 'B', 'C', 'D']), lock: new Map(), lanes: 4, free: 2, estOf: (k) => est[k], rule: 'greedy',
      running: [{ key: 'x', start: 0, est: 10, workers: 1 }, { key: 'y', start: 0, est: 5, workers: 1 }] });
    const u5 = readyPick({ now: 5, pri: ['H', 'B'], rows, state: st(['H', 'B']), lock: new Map(), lanes: 4, free: 1, estOf: () => 1,
      running: [{ key: 'x', start: 0, est: 2, workers: 3 }] });
    // 第313便c: u6 = u3 を旧の規則(alpha 1)で —— B(見積り 4 ≤ t_res − 今 = 5)は予約の前に入る。今の規則(alpha 0.5)の u3 では 4 > 2.5 → extra の内で入る
    const u6 = readyPick({ now: 0, pri: ['H2', 'B'], rows, state: st(['H2', 'B']), lock: new Map(), lanes: 4, free: 1, estOf: (k) => est[k], alpha: 1,
      running: [{ key: 'x', start: 0, est: 5, workers: 1 }, { key: 'y', start: 0, est: 5, workers: 1 }, { key: 'z', start: 0, est: 9, workers: 1 }] });
    const ks = (p) => p.starts.map((z) => z.key + (z.backfill ? ':' + z.backfill : '')).join(',');
    res.u = { u1: { starts: ks(u1), res: u1.reservation }, u2: { starts: ks(u2), res: u2.reservation }, u3: { starts: ks(u3), res: u3.reservation },
      u4: { starts: ks(u4), res: u4.reservation }, u5: { starts: ks(u5), res: u5.reservation }, u6: { starts: ks(u6), res: u6.reservation } };
    // 第313便c: u3 の期待は規則の α から(見積り 4 ≤ α × 5 なら before・extra は 1 のまま / でなければ extra の内 —— extra は 0 へ)
    const u3Before = 4 <= RESERVE_BEFORE_ALPHA * 5;
    res.u.ok = ks(u1) === 'B:before,D:before' && u1.reservation.key === 'H' && u1.reservation.tRes === 10 && u1.reservation.extra === 0
      && ks(u2) === 'C:extra' && u2.reservation.tRes === 10 && u2.reservation.extra === 1
      && ks(u3) === (u3Before ? 'B:before' : 'B:extra') && u3.reservation.tRes === 5 && u3.reservation.extra === (u3Before ? 1 : 0)
      && ks(u4) === 'B,C' && u4.reservation === null
      && ks(u5) === '' && u5.reservation.tRes === 5
      && ks(u6) === 'B:before' && u6.reservation.tRes === 5 && u6.reservation.extra === 1;
  }
  // (s)(b)
  const scale = o.scale || 1;   // 秒の倍率(1 —— 予約の判定の余裕は 1.2 s と 1.8 s。容器が混んでも段の入りの遅れがこれより小さければ並びは模擬と同じ)
  const fx = readyQueueFixture311(scale);
  const fdeps = tableDeps({ steps: fx });
  const ch = buildChain({ steps: fx.map((z) => ({ key: z.key, status: 'regen' })) }, { steps: fx, deps: fdeps });
  const simE = simulateReadyQueue(ch, { lanes: 4, rule: 'easy' });
  const simG = simulateReadyQueue(ch, { lanes: 4, rule: 'greedy' });
  const order = (evs) => evs.slice().sort((a, b) => a.start - b.start).map((e) => e.key);
  const startOf = (evs, k) => (evs.find((e) => e.key === k) || {}).start;
  const endOf = (evs, k) => (evs.find((e) => e.key === k) || {}).end;
  res.s = { priority: ch.priority.join(','), easy: order(simE.events).join(','), greedy: order(simG.events).join(','),
    makespanEasy: Math.round(simE.makespan * 1000) / 1000, makespanGreedy: Math.round(simG.makespan * 1000) / 1000, hEasy: startOf(simE.events, 'H'), hGreedy: startOf(simG.events, 'H') };
  res.s.ok = res.s.easy === 'P,L,B,A,C1,H,D,C2' && res.s.greedy === 'P,L,B,A,C2,C1,H,D' && simE.makespan < simG.makespan - 1e-9 && simE.check.ok && simG.check.ok
    && Math.abs(res.s.hEasy - 3.8 * scale) < 1e-9 && Math.abs(res.s.hGreedy - 5 * scale) < 1e-9;
  if (o.tmpDir) {
    const cp = await import('node:child_process');
    const tmp = o.tmpDir.replace(/\/$/, '') + '/rq311';
    fs.mkdirSync(tmp, { recursive: true });
    // 入力の hash を引く器の stub(鎖の --digest は静的な契約をそのまま返す —— 偽の段の所要に node の起動を足さない)
    fs.writeFileSync(tmp + '/stub-tool.mjs', "import fs from 'node:fs';\nconst a = process.argv.slice(2);\nif (a.includes('--env')) { console.log('{}'); process.exit(0); }\n"
      + "const li = a.indexOf('--lines'); if (li >= 0) fs.writeFileSync(a[li + 1], '');\nconst si = a.indexOf('--static'); console.log(si >= 0 ? a[si + 1] : '0'.repeat(64));\n");
    fs.writeFileSync(tmp + '/chain.sh', chainShell(ch, { lanes: 4 }));
    const runOne = (reserve) => {
      const log = tmp + '/log-' + (reserve ? 'easy' : 'greedy');
      fs.rmSync(log, { recursive: true, force: true });
      const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: log, REGEN_TOOL: tmp + '/stub-tool.mjs', REGEN_LANES: '4', REGEN_RESERVE: reserve ? '1' : '0' });
      const r = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp, timeout: 120000 });
      const text = fs.existsSync(log + '/timeline.txt') ? fs.readFileSync(log + '/timeline.txt', 'utf8') : '';
      const tl = parseTimeline(text);
      const t0 = Math.min(...tl.events.map((e) => e.start));
      const evs = tl.events.map((e) => ({ key: e.key, start: e.start - t0, end: e.end - t0, workers: e.workers }));
      const chk = checkTimeline(evs, { rows: ch.steps, lanes: 4 });
      return { rc: r.status, order: order(evs).join(','), evs, chk: chk.ok, reserveLines: (text.match(/^# reserve /mg) || []).length,
        wall: Math.round(Math.max(...evs.map((e) => e.end)) * 100) / 100 };
    };
    const E = runOne(true), G = runOne(false);
    const hE = startOf(E.evs, 'H'), lE = endOf(E.evs, 'L'), c2E = startOf(E.evs, 'C2'), hG = startOf(G.evs, 'H'), c2G = startOf(G.evs, 'C2');
    res.b = { easy: { rc: E.rc, order: E.order, check: E.chk, reserveLines: E.reserveLines, wall: E.wall, hStart: Math.round(hE * 100) / 100 },
      greedy: { rc: G.rc, order: G.order, check: G.chk, reserveLines: G.reserveLines, wall: G.wall, hStart: Math.round(hG * 100) / 100 } };
    res.b.ok = E.rc === 0 && G.rc === 0 && E.order === res.s.easy && G.order === res.s.greedy && E.chk && G.chk
      && hE >= lE - 1e-3 && hE < c2E && c2G < hG && E.reserveLines >= 1 && G.reserveLines === 0;
  }
  // (t)
  if (o.root) {
    const all = { steps: REGEN_STEPS.map((z) => ({ key: z.key, status: z.role === 'history' ? 'history' : 'regen' })) };
    const G = buildChain(all, { root: o.root });
    const e = simulateReadyQueue(G, { lanes: 4, rule: 'easy' }), g = simulateReadyQueue(G, { lanes: 4, rule: 'greedy' });
    res.t = { steps: e.events.length, easySec: Math.round(e.makespan), greedySec: Math.round(g.makespan), reservations: e.reservations.length,
      backfills: e.events.filter((z) => z.backfill).length, ok: e.check.ok && g.check.ok && !e.pending.length && !g.pending.length };
  }
  res.ok = !!(res.u && res.u.ok && res.s && res.s.ok && (!o.tmpDir || (res.b && res.b.ok)) && (!o.root || (res.t && res.t.ok)));
  return res;
}
// ==== 第311便c の塊(ここまで)====
// ==== 第313便c の塊(ここから)====
/**
 * 第313便c(R236): **予約の前の backfill の余裕 α の小さな表**(レーン 2)。X は見積り 10・実際 2(見積りより早く終わる)。P(1)→ H(全レーン・1)→ T(5)が末端の直列、
 * F(6)は依存の無い詰め物。t=1 に P が終わると H はレーン不足 —— 予約の t_res は X の見積りの終わり 10。旧の規則(α = 1)は F(1 + 6 ≤ 10)を入れ、
 * X が 2 で終わっても H は F の終わり 7 まで待つ(壁時計 13)。α = 0.5 は F(6 > 0.5 × 9)を入れず、H は 2 で入る(壁時計 9)。
 * 段の cmd は実際の秒の sleep・表の sec は見積り(bash の EST)—— 秒は scale 倍。
 */
export function reserveAlphaFixture313(scale) {
  const s = scale || 1;
  const mk = (key, est, act, after, extra) => Object.assign({ key, cmd: 'sleep ' + (Math.round(act * s * 1000) / 1000), outs: [], after: after || [], role: 'current', sec: est * s, act: act * s }, extra || {});
  return [mk('X', 10, 2), mk('P', 1, 1), mk('H', 1, 1, ['P'], { exclusive: true }), mk('T', 5, 5, ['H']), mk('F', 6, 6)];
}
/**
 * 第313便c(R236): α の自己試験(QA lint.readyQueue313)。(s) 模擬: α = 1 と α = RESERVE_BEFORE_ALPHA の開始の並び・H の開始・壁時計(所要は実際の秒・見積りは表の sec)。
 * (b) 同じ表の bash を REGEN_RESERVE_ALPHA=100 と既定(α の百分率)で走らせ、開始の並びが模擬と同じ・時系列の照合 0。
 * @param {{tmpDir?:string, scale?:number}} o
 */
export async function reserveAlphaProbe313(o) {
  const opt = o || {};
  const scale = opt.scale || 0.5;
  const fx = reserveAlphaFixture313(scale);
  const act = Object.fromEntries(fx.map((z) => [z.key, z.act]));
  const fdeps = tableDeps({ steps: fx });
  const ch = buildChain({ steps: fx.map((z) => ({ key: z.key, status: 'regen' })) }, { steps: fx, deps: fdeps });
  const sim = (alpha) => simulateReadyQueue(ch, { lanes: 2, rule: 'easy', alpha, secOf: (k) => act[k], estOf: (k) => ch.steps[k].sec });
  const order = (evs) => evs.slice().sort((a, b) => (a.start - b.start) || 0).map((e) => e.key).join(',');
  const startOf = (evs, k) => (evs.find((e) => e.key === k) || {}).start;
  const S1 = sim(1), S2 = sim(RESERVE_BEFORE_ALPHA);
  const r = { scale, alpha: RESERVE_BEFORE_ALPHA, priority: ch.priority.join(','),
    s: { old: { order: order(S1.events), h: startOf(S1.events, 'H'), makespan: Math.round(S1.makespan * 1000) / 1000 },
      now: { order: order(S2.events), h: startOf(S2.events, 'H'), makespan: Math.round(S2.makespan * 1000) / 1000 } }, b: null };
  r.s.ok = r.priority === 'X,P,H,F,T' && r.s.old.order === 'X,P,F,H,T' && r.s.now.order === 'X,P,H,F,T'
    && Math.abs(r.s.old.h - 7 * scale) < 1e-9 && Math.abs(r.s.now.h - 2 * scale) < 1e-9 && Math.abs(S1.makespan - 13 * scale) < 1e-9 && Math.abs(S2.makespan - 9 * scale) < 1e-9
    && S1.check.ok && S2.check.ok;
  if (opt.tmpDir) {
    const cp = await import('node:child_process');
    const tmp = opt.tmpDir.replace(/\/$/, '') + '/ra313';
    fs.mkdirSync(tmp, { recursive: true });
    fs.writeFileSync(tmp + '/stub-tool.mjs', "import fs from 'node:fs';\nconst a = process.argv.slice(2);\nif (a.includes('--env')) { console.log('{}'); process.exit(0); }\n"
      + "const li = a.indexOf('--lines'); if (li >= 0) fs.writeFileSync(a[li + 1], '');\nconst si = a.indexOf('--static'); console.log(si >= 0 ? a[si + 1] : '0'.repeat(64));\n");
    fs.writeFileSync(tmp + '/chain.sh', chainShell(ch, { lanes: 2 }));
    const runOne = (alphaPct) => {
      const log = tmp + '/log-' + (alphaPct === null ? 'default' : alphaPct);
      fs.rmSync(log, { recursive: true, force: true });
      const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: log, REGEN_TOOL: tmp + '/stub-tool.mjs', REGEN_LANES: '2', REGEN_RESERVE: '1' });
      if (alphaPct === null) delete env.REGEN_RESERVE_ALPHA; else env.REGEN_RESERVE_ALPHA = String(alphaPct);
      const x = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp, timeout: 120000 });
      const text = fs.existsSync(log + '/timeline.txt') ? fs.readFileSync(log + '/timeline.txt', 'utf8') : '';
      const tl = parseTimeline(text);
      const t0 = Math.min(...tl.events.map((e) => e.start));
      const evs = tl.events.map((e) => ({ key: e.key, start: e.start - t0, end: e.end - t0, workers: e.workers }));
      return { rc: x.status, order: order(evs), check: checkTimeline(evs, { rows: ch.steps, lanes: 2 }).ok, h: Math.round(startOf(evs, 'H') * 100) / 100,
        wall: Math.round(Math.max(...evs.map((e) => e.end)) * 100) / 100 };
    };
    const B1 = runOne(100), B2 = runOne(null);
    r.b = { old: B1, now: B2, ok: B1.rc === 0 && B2.rc === 0 && B1.order === r.s.old.order && B2.order === r.s.now.order && B1.check && B2.check && B2.h < B1.h };
  }
  r.ok = !!(r.s.ok && (r.b === null || r.b.ok));
  return r;
}
// ==== 第313便c の塊(ここまで)====

// ==== 第312便c の塊(ここから)====
/**
 * 第312便c(R232): timeline を `# ready-queue` の見出しで回に分ける(済み印で再開した回・別の鎖を連結したファイル)。
 *   見出しの直前の行が `# restart …` の注釈なら、その回は再起動の後(restarts に数える)。回ごとに parseTimeline。
 * @param {string} text
 * @returns {{runs:Array<{header:string|null, restart:string|null, events:Array, lanes:number|null}>, restarts:number}}
 */
export function timelineRuns(text) {
  const lines = String(text).split(/\r?\n/);
  const runs = [];
  let cur = null, pendingRestart = null;
  for (const line of lines) {
    if (/^# restart\b/.test(line)) { pendingRestart = line; continue; }
    if (/^# ready-queue /.test(line)) { cur = { header: line, restart: pendingRestart, lines: [line] }; runs.push(cur); pendingRestart = null; continue; }
    if (!cur) { cur = { header: null, restart: null, lines: [] }; runs.push(cur); }
    cur.lines.push(line);
  }
  const out = runs.map((r) => { const tl = parseTimeline(r.lines.join('\n')); return { header: r.header, restart: r.restart, events: tl.events, lanes: tl.lanes }; })
    .filter((r) => r.events.length || r.header);
  return { runs: out, restarts: out.filter((r) => r.restart).length };
}

/**
 * 第312便c(R232): `--calibrate` の自己試験(QA lint.regenTools312 (a))—— 再起動を挟んだ小さな timeline:
 *   回 1: A(100 s)・B(50 s)・C(走行中に止まる)/ `# restart` / 回 2: A・B は済み印の確かめ(2 s・0.5 s)・C(80 s)・D(3 s —— 初めて走る短い段)・E(rc 1)。
 *   済み印 A=run 98s・B=reuse・C=run 79s・D=run 3s・M=manual。
 *   (1) 印なし: A 100・B 50(再開の確かめを飛ばす)・C 80・D 3(前の回に組が無い短い段は実測)・E rc=1・M(0.4 s —— 旧の規則の < 1 s・見積り ≥ 30 s で飛ばす)
 *   (2) 印あり: A 98(済み印)・B 飛ばす(reuse)・C 79・D 3・M 飛ばす(manual)
 *   (3) 旧の規則(最後の組)なら A は 2 s・B は 0.5 s —— 直した規則と違うことを確かめる
 */
export function calibrateProbe312() {
  const t0 = 1000;
  const tl = ['# ready-queue 2026-10-22T00:00:00Z lanes=4',
    `start A ${t0} 1`, `start B ${t0} 1`, `start C ${t0 + 1} 1`, `end B 0 ${t0 + 50}`, `end A 0 ${t0 + 100}`,
    '# restart after container restart 2026-10-22T00:10:00Z',
    '# ready-queue 2026-10-22T00:10:05Z lanes=4',
    `start A ${t0 + 700} 1`, `end A 0 ${t0 + 702}`, `start B ${t0 + 700} 1`, `end B 0 ${t0 + 700.5}`, `start M ${t0 + 701} 1`, `end M 0 ${t0 + 701.4}`,
    `start C ${t0 + 703} 1`, `end C 0 ${t0 + 783}`, `start D ${t0 + 790} 1`, `end D 0 ${t0 + 793}`, `start E ${t0 + 800} 1`, `end E 1 ${t0 + 805}`].join('\n') + '\n';
  const steps = ['A', 'B', 'C', 'D', 'E', 'M'].map((k) => ({ key: k, sec: 60, role: 'current' }));
  const pick = (r) => Object.fromEntries(r.rows.map((z) => [z.key, z.action === 'skip' ? 'skip' : z.measured]));
  const r1 = calibrateSec(tl, { steps, tol: 0 });
  const marks = new Map([['A', 'run 98s 2026-10-22T00:01:40Z'], ['B', 'reuse 2026-10-22T00:00:50Z'], ['C', 'run 79s 2026-10-22T00:13:03Z'], ['D', 'run 3s 2026-10-22T00:13:13Z'], ['M', 'manual']]);
  const r2 = calibrateSec(tl, { steps, marks, tol: 0 });
  // 旧の規則(第311便c —— 最後の組)
  const last = new Map(); for (const e of parseTimeline(tl).events) last.set(e.key, e);
  const old = { A: last.get('A').end - last.get('A').start, B: last.get('B').end - last.get('B').start };
  const p1 = pick(r1), p2 = pick(r2);
  const why2 = Object.fromEntries(r2.rows.map((z) => [z.key, z.why]));
  const res = { noMarks: p1, marks: p2, old, runs: r1.runs, restarts: r1.restarts, rule: r1.rule };
  res.ok = r1.runs === 2 && r1.restarts === 1 && r1.rule === CALIBRATE_RULE
    && p1.A === 100 && p1.B === 50 && p1.C === 80 && p1.D === 3 && p1.E === 'skip' && p1.M === 'skip'
    && p2.A === 98 && p2.B === 'skip' && /reuse/.test(why2.B) && p2.C === 79 && p2.D === 3 && p2.M === 'skip' && /manual/.test(why2.M)
    && r2.rows.find((z) => z.key === 'A').from === 'mark' && r1.rows.find((z) => z.key === 'A').resumeChecks === 1
    && old.A === 2 && old.B === 0.5;
  return res;
}

/**
 * 第312便c(R232・決断事項 AN394「`REGEN_SCOPE:"all"` の理由を段ごとに先に」): **領域の宣言が presets:"all" の段の理由の一覧**(絞らない —— 記録だけ)。
 *   器の REGEN_SCOPE が presets:"all" の現行の段ごとに、器と lib(`codeFilesOf` —— lint.regenScope と同じ集合)の本文で
 *   `allPresets()` / `BUILTIN_PRESETS` を `.find` 以外で使う箇所(`deriveScope` の allWhy)を拾い、使い方で分ける:
 *     value(変数に受ける)・iterate(for … of・forEach)・filter・map・count(.length —— 名簿の数を数える)・spread・value-arg(引数・式に渡す)・
 *     other(その他のメソッド)。lib の中の使い方は via:'lib'。宣言だけが広い段(器と lib の下限が all でない)は declared-wide。
 *   変数に受けた箇所は、その変数の使い方(.find/.findIndex/.some だけか)も見る(find-via-var)。
 *   見込み(prospect): narrow-now(宣言だけが広い —— 下限の本の集合に絞れる)/ find-only(変数に受けて名指しで引くだけ —— 名指しの本に絞れる見込み)/
 *     count-only(数だけ —— 数を読む口に替えれば絞れる見込み)/ enumerates(全本を読む —— 絞ると器の目的〔全本の一覧・数え上げ・条件の選別〕が変わる)。
 *   namedIds = 器と lib の本文が文字列で名指す内蔵の本の ID(全本の読みを除いて引いた下限 —— 絞るときの候補の集合)。
 * @param {{root:string, html?:string, steps?:Array}} o
 * @returns {Promise<{version:string, rows:Array, counts:object}>}
 */
export const SCOPE_ALL_VERSION = 'w312c-scopeall-1';
export async function scopeAllReasons312(o) {
  const SC = await import('./lib-w281a-scope.mjs');
  const root = o.root, html = o.html || (root.replace(/\/$/, '') + '/beta/index.html');
  const steps = (o.steps || REGEN_STEPS).filter((z) => z.role !== 'history' && !z.outside);
  const rd = (f) => { try { return fs.readFileSync(root.replace(/\/$/, '') + '/' + f, 'utf8'); } catch { return null; } };
  const cache = new Map();
  const analyse = (harness, metaCode) => {
    const files = SC.codeFilesOf(root, harness, metaCode);
    const der = SC.deriveScope(html, files);
    const neutral = files.map((f) => Object.assign({}, f, { text: f.text.replace(/allPresets\s*\(\s*\)/g, 'allPresets__w312c()').replace(/BUILTIN_PRESETS/g, 'BUILTIN_PRESETS__w312c') }));
    const named = SC.deriveScope(html, neutral).presets;
    const reasons = [];
    for (const f of files.filter((z) => z.primary)) {
      const code = SC.scanJs(f.text).code;
      const lines = code.split('\n'), raw = f.text.split('\n');
      const re = /(?:allPresets\s*\(\s*\)|BUILTIN_PRESETS)\s*(?:\.\s*([A-Za-z_$][\w$]*))?/g;
      let m;
      while ((m = re.exec(code))) {
        const meth = m[1] || null;
        if (meth === 'find' || meth === 'findIndex' || meth === 'some') continue;
        const ln = code.slice(0, m.index).split('\n').length, line = lines[ln - 1] || '';
        let kind = 'other';
        if (meth === 'filter') kind = 'filter'; else if (meth === 'map') kind = 'map'; else if (meth === 'forEach') kind = 'iterate'; else if (meth === 'length') kind = 'count';
        else if (!meth) {
          const pre = line.slice(0, Math.max(0, line.indexOf(m[0]) >= 0 ? line.indexOf(m[0]) : 0));
          if (/\bof\s*(?:HP\s*\.\s*)?$/.test(pre)) kind = 'iterate';
          else if (/\.\.\.\s*(?:HP\s*\.\s*)?$/.test(pre)) kind = 'spread';
          else if (/(?:\b(?:const|let|var)\s+|,\s*)([A-Za-z_$][\w$]*)\s*=\s*(?:HP\s*\.\s*)?$/.test(pre)) kind = 'value';
          else kind = 'value-arg';
        }
        const r = { file: f.file, line: ln, use: meth || '(値)', kind, via: f.file === harness ? 'harness' : 'lib', text: String(raw[ln - 1] || '').trim().slice(0, 140) };
        if (kind === 'value') {
          const v = (/(?:\b(?:const|let|var)\s+|,\s*)([A-Za-z_$][\w$]*)\s*=\s*(?:HP\s*\.\s*)?$/.exec(line.slice(0, line.indexOf(m[0]))) || [])[1];
          if (v) {
            const uses = [...code.matchAll(new RegExp('\\b' + v.replace(/\$/g, '\\$') + '\\b\\s*(\\.\\s*[A-Za-z_$][\\w$]*|\\[|\\))?', 'g'))].slice(1).map((z) => (z[1] || '').replace(/\s+/g, ''));
            r.var = v; r.varUses = [...new Set(uses.map((u) => u || '(値)'))];
            if (uses.length && uses.every((u) => /^\.(find|findIndex|some)$/.test(u))) r.kind = kind = 'find-via-var';
          }
        }
        reasons.push(r);
      }
    }
    return { derivedAll: der.presets === 'all', allWhy: der.allWhy, reasons, namedIds: Array.isArray(named) ? named : [] };
  };
  const rows = [];
  for (const st of steps) {
    const harness = (String(st.cmd || '').match(/tests\/exp-[\w.-]+\.mjs/) || [null])[0];
    if (!harness) continue;
    const text = rd(harness);
    const decl = text ? SC.readDeclaredScope(text) : null;
    if (!decl || decl.presets !== 'all') continue;
    const metaCode = [];
    for (const out of (st.outs || [])) { const t = rd(out); if (!t) continue; try { for (const c of ((JSON.parse(t).meta || {}).code || [])) metaCode.push(c.file); } catch { /* 読めない正本は器の本文だけ */ } }
    const ck = harness + '|' + [...new Set(metaCode)].sort().join(',');
    if (!cache.has(ck)) cache.set(ck, analyse(harness, [...new Set(metaCode)]));
    const A = cache.get(ck);
    const kinds = [...new Set(A.reasons.map((z) => z.kind))].sort();
    let prospect;
    if (!A.derivedAll) prospect = 'narrow-now';
    else if (kinds.length && kinds.every((k) => k === 'find-via-var')) prospect = 'find-only';
    else if (kinds.length && kinds.every((k) => k === 'count' || k === 'find-via-var')) prospect = 'count-only';
    else prospect = 'enumerates';
    rows.push({ key: st.key, harness, derivedAll: A.derivedAll, kinds: A.derivedAll ? kinds : ['declared-wide'], reasons: A.reasons.map((z) => Object.assign({}, z)),
      namedIds: A.namedIds, nNamed: A.namedIds.length, prospect });
  }
  const counts = { steps: rows.length, harnesses: new Set(rows.map((z) => z.harness)).size, byProspect: {}, byKind: {} };
  for (const r of rows) { counts.byProspect[r.prospect] = (counts.byProspect[r.prospect] || 0) + 1; for (const k of r.kinds) counts.byKind[k] = (counts.byKind[k] || 0) + 1; }
  return { version: SCOPE_ALL_VERSION, rows, counts };
}
// ==== 第312便c の塊(ここまで)====

/** 波の型(第283便e —— 波ごとに全段の完了を待つ・波の中は LPT)の見積り: 波ごとの最大レーンの秒の和。 */
export function waveMakespan(chain, lanes, secOf) {
  const so = secOf || ((k) => (chain.steps[k] || {}).sec || 0);
  return chain.waves.reduce((a, keys) => a + Math.max(0, ...laneSplit(keys, so, lanes || 4).map((l) => l.sec)), 0);
}

/**
 * 走行の時系列の照合(模擬と実際の走行の両方): events = [{key, start, end, workers?}](同じ段が複数回あってよい)。
 *   order  … 依存 d(rows[k].deps —— 鎖の中の直接の上流。推移は直接の辺の連鎖で守られる)の**最後の end より前**に k が start した
 *   writes … 書くファイルが重なる 2 段の走行区間が重なった
 *   budget … 同時に走った worker の和がレーンを超えた
 * @param {Array} events
 * @param {{rows:object, lanes:number}} o
 */
export function checkTimeline(events, o) {
  const rows = o.rows || {};
  const order = [], writes = [], budget = [];
  const byKey = new Map();
  for (const e of events) { if (!byKey.has(e.key)) byKey.set(e.key, []); byKey.get(e.key).push(e); }
  for (const e of events) for (const d of ((rows[e.key] || {}).deps || [])) {
    const runs = byKey.get(d) || [];
    if (!runs.length) continue;
    const lastEnd = Math.max(...runs.map((z) => z.end));
    if (e.start < lastEnd - 1e-9) order.push({ step: e.key, dep: d, start: e.start, depEnd: lastEnd });
  }
  for (let i = 0; i < events.length; i++) for (let j = i + 1; j < events.length; j++) {
    const a = events[i], b = events[j];
    if (a.key === b.key) continue;
    const wa = (rows[a.key] || {}).writes || [], wb = (rows[b.key] || {}).writes || [];
    const f = wa.find((x) => wb.includes(x));
    if (f && a.start < b.end - 1e-9 && b.start < a.end - 1e-9) writes.push({ a: a.key, b: b.key, file: f });
  }
  const pts = [...new Set(events.flatMap((e) => [e.start]))];
  for (const t of pts) {
    const wOf = (e) => { const d = (rows[e.key] || {}).workers; return e.workers || (d === 'all' ? (o.lanes || 4) : Math.min(d || 1, o.lanes || 4)); };
    const w = events.filter((e) => e.start <= t + 1e-9 && t < e.end - 1e-9).reduce((s, e) => s + wOf(e), 0);
    if (w > (o.lanes || 4)) budget.push({ t, workers: w });
  }
  return { ok: !order.length && !writes.length && !budget.length, order, writes, budget };
}

/** `$REGEN_LOG/timeline.txt` → events(start/end の対)と lanes。 */
export function parseTimeline(text) {
  const open = new Map(), events = [];
  let lanes = null;
  for (const line of String(text).split(/\r?\n/)) {
    const m = line.match(/^# ready-queue .* lanes=(\d+)/); if (m) { lanes = Number(m[1]); continue; }
    const s = line.split(/\s+/);
    if (s[0] === 'start') open.set(s[1], { key: s[1], start: Number(s[2]), workers: Number(s[3]) || undefined });
    else if (s[0] === 'end' && open.has(s[1])) { const e = open.get(s[1]); open.delete(s[1]); e.rc = Number(s[2]); e.end = Number(s[3]); events.push(e); }
  }
  for (const e of open.values()) { e.end = Infinity; events.push(e); }
  events.sort((a, b) => a.start - b.start);
  return { events, lanes };
}

/**
 * 鎖 → bash(**走らせない** —— 文字列を返す)。第284便f で **ready queue** に替えた(第283便e の波は `wave` の番号とログ名だけに残る)。
 *   ・段は優先度(臨界路の長い順)に並べ、依存(鎖の中)の済んだ段から、書くファイルが走行中の段と重ならず worker の空きがあるものを
 *     空きレーン(≤ REGEN_LANES)へ入れる。1 段でも rc≠0 → 新しい段を入れず、走行中の段の終わりを待って止まる(rc 1)。
 *   ・済み印 `$REGEN_LOG/done/<段>.done` の 2 行目 `contract <64 桁>` が**この鎖の契約と同じとき**だけ済み(再開)。違う印は
 *     `<段>.done.stale` へ退けて走らせ直す。印には走行後の書いたファイルの sha256 を `out <file> <sha>` で残す(監査用)。
 *   ・時系列 `$REGEN_LOG/timeline.txt`(`start <段> <秒> <workers>` / `end <段> <rc> <秒>`)—— `--check-order <timeline>` が照合する。
 *   ・ログ名 `$REGEN_LOG/<波 2 桁>-<段>.log`(gate の判定は `.gate`・失敗の rc は `.rc`)。
 *   ・cmd が `$NAME` で参照する環境変数は冒頭で必須にする(未設定なら走らせる前に止まる)。
 * @param {object} chain buildChain の戻り
 * @param {{lanes?:number, htmlSha?:string}} [o]
 */
export function chainShell(chain, o) {
  const opt = o || {};
  const lanes = opt.lanes || 4;
  const L = [];
  const keys = chain.priority || chainPriority(chain);
  L.push('#!/usr/bin/env bash');
  L.push('# 生成物(手で直さない): node tools/regen-chain.mjs —— 再生成表 ' + chain.version
    + (opt.htmlSha ? '・html ' + String(opt.htmlSha).slice(0, 12) : '')
    + `・段 run ${chain.count.run} / gate ${chain.count.gate} / manual ${chain.count.manual}・ready queue(レーン ≤${lanes}・書込排他・worker 予算)`);
  L.push('# 済み印 $REGEN_LOG/done/<段>.done は契約(' + CHAIN_CONTRACT_VERSION + ' —— 静的な policy/code と、段を入れる直前に引く入力の安定 hash)が同じときだけ再開に使う。rc≠0 の段があれば、走行中の段の終わりで止まる(rc 1)。');
  L.push('# gate の段は上流が走った後に `node tools/regen-chain.mjs --gate <段>` で自分の判定を引き直し、再利用なら走らせない。');
  L.push('set -u');
  L.push('ROOT=${REGEN_ROOT:-$(pwd)}');
  L.push('REGEN_HTML=${REGEN_HTML:-beta/index.html}');
  L.push('REGEN_LOG=${REGEN_LOG:-${TMPDIR:-/tmp}/regen-chain' + (opt.htmlSha ? '-' + String(opt.htmlSha).slice(0, 12) : '') + '}');
  L.push(`REGEN_LANES=\${REGEN_LANES:-${lanes}}`);
  L.push('REGEN_TOOL=${REGEN_TOOL:-tools/regen-chain.mjs}   # 第287便f: 入力の安定 hash を引く器(--digest)');
  L.push('DONE="$REGEN_LOG/done"; ST="$REGEN_LOG/.st"; mkdir -p "$DONE" "$ST" || exit 2; rm -f "$ST"/*.rc');
  L.push('cd "$ROOT" || exit 2');
  // ==== 第324便c の塊(ここから)====
  // 第324便c(R281): **速い判定の実効値の記録**(既定は 1 のまま —— コードの既定は変えない・記録だけ)。ログの 1 行目と $REGEN_LOG/fastgate.txt と timeline の見出し。
  //   0 = 毎回 --gate・shadow = 影(毎回 --gate + fastgate-shadow.txt)・それ以外(未設定を含む)= 1(速い判定)
  L.push('case "${REGEN_FASTGATE:-1}" in 0) FG_EFF=0 ;; shadow) FG_EFF=shadow ;; *) FG_EFF=1 ;; esac');
  L.push('echo "# regen-chain fastgate=$FG_EFF(REGEN_FASTGATE=${REGEN_FASTGATE-未設定} —— 0 = 毎回 --gate・shadow = 影・1 = 速い判定〔既定〕)$(date -u +%FT%TZ)"');
  L.push('echo "fastgate=$FG_EFF raw=${REGEN_FASTGATE-unset} at=$(date -u +%FT%TZ)" >"$REGEN_LOG/fastgate.txt"');
  // ==== 第324便c の塊(ここまで)====
  // 第288便f(原仮定者の裁定(第78報)AN90): html を書く段は一時出力の断片を $REGEN_HTML_STAGE へ(集約段 htmlagg が 1 回だけ html を書く)・
  //   鎖を回した Node と Chromium の版を $REGEN_LOG/env.json に記録(1 ulp の切り分け用 —— 版は固定しない。REGEN_ENV_BROWSER=0 で Chromium を起こさない)
  L.push('export REGEN_HTML_STAGE="${REGEN_HTML_STAGE:-$REGEN_LOG/html}"; mkdir -p "$REGEN_HTML_STAGE" || exit 2');
  L.push('node "$REGEN_TOOL" --env >"$REGEN_LOG/env.json" 2>/dev/null || echo "{}" >"$REGEN_LOG/env.json"');
  const envNeed = new Map();
  for (const r of Object.values(chain.steps)) for (const m of String(r.cmd).matchAll(/\$([A-Z_][A-Z0-9_]*)/g)) {
    if (!envNeed.has(m[1])) envNeed.set(m[1], []);
    envNeed.get(m[1]).push(r.key + (r.env && r.env[m[1]] ? '(' + r.env[m[1]] + ')' : ''));
  }
  for (const [v, who] of envNeed) L.push(`: "\${${v}:?${v} が要る —— ${who.join('・').replace(/["`$\\]/g, '')}}"`);
  L.push('contract_of() {   # $1=段 $2=静的な契約 → 標準出力に契約(静的 + 入力の安定 hash)。各入力の hash は $ST/<段>.in(済み印に写す)');
  L.push('  node "$REGEN_TOOL" --digest --static "$2" --html "$REGEN_HTML" --log "$REGEN_LOG" --lines "$ST/$1.in" -- ${IN[$1]}');
  L.push('}');
  L.push('mark_ok() {   # $1=段 $2=契約: 同じ契約の済み印だけを済みと見なす');
  L.push('  [ -f "$DONE/$1.done" ] || return 1');
  L.push('  if grep -qx "contract $2" "$DONE/$1.done"; then return 0; fi');
  L.push('  mv -f "$DONE/$1.done" "$DONE/$1.done.stale"; echo "[旧印] $1: 済み印の契約がこの鎖と違う → 走らせ直す($DONE/$1.done.stale)"; return 1');
  L.push('}');
  L.push('write_mark() {   # $1=段 $2=状態の行 $3=契約 $4=書くファイル $5=静的な契約(入力の hash は $ST/<段>.in —— 走らせる前に引いた値)');
  L.push('  { echo "$2"; echo "contract $3"; echo "static $5"; [ -f "$ST/$1.in" ] && sed "s/^/in /" "$ST/$1.in"; local f; for f in $4; do if [ -f "$f" ]; then echo "out $f $(sha256sum "$f" | cut -c1-64)"; fi; done; } >"$DONE/$1.done"');
  L.push('}');
  L.push('run_step() {   # $1=段 $2=ログ名 $3=cmd $4=静的な契約 $5=書くファイル');
  L.push('  local c; c=$(contract_of "$1" "$4") || { echo "[止] $1 の入力の hash が引けない"; return 4; }');
  L.push('  if mark_ok "$1" "$c"; then echo "[済] $1"; return 0; fi');
  L.push('  echo "[走] $1 → $REGEN_LOG/$2.log"; local t0; t0=$(date +%s)');
  L.push('  ( eval "$3" ) >"$REGEN_LOG/$2.log" 2>&1; local rc=$?');
  L.push('  if [ $rc -ne 0 ]; then echo "$rc" >"$REGEN_LOG/$2.rc"; echo "[止] $1 rc=$rc(ログ $REGEN_LOG/$2.log)"; return $rc; fi');
  L.push('  write_mark "$1" "run $(( $(date +%s) - t0 ))s $(date -u +%FT%TZ)" "$c" "$5" "$4"');
  L.push('}');
  L.push('gate_step() {  # 上流の後で自分の判定を引き直す(終了コード 10 = 再利用)。$6=同じファイルを書く上流(実際に走っていれば再利用しない)・$7=データの上流・$8=速い判定の可否');
  L.push('  local c; c=$(contract_of "$1" "$4") || { echo "[止] $1 の入力の hash が引けない"; return 4; }');
  L.push('  if mark_ok "$1" "$c"; then echo "[済] $1"; return 0; fi');
  L.push('  local u; for u in ${6:-}; do if [ -f "$DONE/$u.done" ] && grep -q "^run" "$DONE/$u.done"; then echo "[走・上流 $u が同じファイルを書き直した] $1"; run_step "$1" "$2" "$3" "$4" "$5"; return $?; fi; done');
  // 第323便b(R276): 速い判定 —— 計画の ownStatus が reuse・html が計画の sha のまま・データの上流が 1 つも走っていない → --gate を呼ばずに再利用(同じ答え)。
  //   REGEN_FASTGATE=0 で第322便までの動き(毎回 --gate)。REGEN_FASTGATE=shadow は影(速い判定を引いて $REGEN_LOG/fastgate-shadow.txt に「段 fast=reuse|no gate=<rc>」を
  //   書き、判定は毎回 --gate —— 速い判定が reuse で --gate が 0〔走る〕の行が不一致)。PLAN_HTML_SHA が空(鎖を作るときに計画の html の sha を渡さない)なら使わない
  L.push('  local fz=no');
  L.push('  if [ "${8:-}" = 1 ] && [ "${REGEN_FASTGATE:-1}" != 0 ] && [ -n "$PLAN_HTML_SHA" ] && [ "$(sha256sum "$REGEN_HTML" 2>/dev/null | cut -c1-64)" = "$PLAN_HTML_SHA" ]; then');
  L.push('    local ran=""; for u in ${7:-}; do if [ -f "$DONE/$u.done" ] && grep -qE "^(run|manual)" "$DONE/$u.done"; then ran="$ran $u"; fi; done');
  L.push('    if [ -z "$ran" ]; then fz=reuse; if [ "${REGEN_FASTGATE:-1}" != shadow ]; then write_mark "$1" "reuse $(date -u +%FT%TZ) fast" "$c" "$5" "$4"; echo "[再利用・速い判定] $1(html は計画のまま・データの上流は走っていない)"; return 0; fi; fi');
  L.push('  fi');
  L.push('  node tools/regen-chain.mjs --gate "$1" --html "$REGEN_HTML" >"$REGEN_LOG/$2.gate" 2>&1; local g=$?');
  L.push('  if [ "${REGEN_FASTGATE:-1}" = shadow ]; then echo "$1 fast=$fz gate=$g" >>"$REGEN_LOG/fastgate-shadow.txt"; fi');
  L.push('  if [ $g -eq 10 ]; then write_mark "$1" "reuse $(date -u +%FT%TZ)" "$c" "$5" "$4"; echo "[再利用] $1"; return 0; fi');
  L.push('  if [ $g -ne 0 ]; then echo "[止] $1 の再判定が rc=$g"; return $g; fi');
  L.push('  run_step "$1" "$2" "$3" "$4" "$5"');
  L.push('}');
  L.push('manual_step() {  # 1 行のシェルでない段: 同じ契約の済み印が無ければ止まる');
  L.push('  local c; c=$(contract_of "$1" "$4") || { echo "[止] $1 の入力の hash が引けない"; return 4; }');
  L.push('  if mark_ok "$1" "$c"; then echo "[済] $1"; return 0; fi');
  L.push('  echo "[手動] $1: $3 —— 走らせた後に printf \'manual\\ncontract %s\\n\' $c >$DONE/$1.done で再開(入力が変われば契約も変わる)"; return 3');
  L.push('}');
  // 表(段の属性 —— 書くファイルは排他の鍵 w<番号> に写す)
  const files = [...new Set(keys.flatMap((k) => chain.steps[k].writes || []))].sort();
  const fid = new Map(files.map((f, i) => [f, 'w' + i]));
  L.push('declare -a K=(' + keys.join(' ') + ')');
  const assoc = (name, f) => L.push(`declare -A ${name}=(` + keys.map((k) => `[${k}]=${shq(f(chain.steps[k]))}`).join(' ') + ')');
  assoc('DEP', (r) => (r.deps || []).join(' '));
  assoc('WR', (r) => (r.writes || []).map((f) => fid.get(f)).join(' '));
  assoc('WF', (r) => (r.writes || []).join(' '));
  assoc('NW', (r) => (r.workers === 'all' ? 'all' : String(Math.max(1, r.workers || 1))));
  assoc('FN', (r) => (r.mode === 'gate' ? 'gate_step' : r.mode === 'manual' ? 'manual_step' : 'run_step'));
  assoc('CMD', (r) => r.cmd);
  assoc('CT', (r) => r.contract || '-');
  assoc('IN', (r) => (r.inputs || []).join(' '));
  assoc('UPS', (r) => (r.mode === 'gate' ? (r.sameFileUps || []).join(' ') : ''));
  // 第323便b: gate の速い判定(データの上流・可否)と計画の html の sha
  assoc('FUPS', (r) => (r.mode === 'gate' ? (r.fastUps || r.deps || []).join(' ') : ''));
  assoc('FOK', (r) => (r.mode === 'gate' && r.fastOk ? '1' : ''));
  L.push('PLAN_HTML_SHA=${REGEN_PLAN_HTML_SHA:-' + (opt.htmlSha && /^[0-9a-f]{64}$/.test(String(opt.htmlSha)) ? opt.htmlSha : '') + '}   # 第323便b: 計画の html の sha(gate の速い判定 —— 空なら使わない)');
  assoc('LOGN', (r) => String((r.wave || 0) + 1).padStart(2, '0') + '-' + r.key);
  // ==== 第311便c の塊(ここから)====
  // 第311便c(R228): 予約(EASY backfill —— `readyPick` と同じ手順)。EST = 段の見積り(ms —— 表の sec)・T0 = 入れた時刻(ms)。
  //   REGEN_RESERVE=0 で旧の規則(予約なし)。予約の行は timeline に `# reserve <段> <t_res の秒> <extra>`(注釈 —— 照合は start/end だけ)
  assoc('EST', (r) => String(Math.max(0, Math.round((Number(r.sec) || 0) * 1000))));
  L.push('declare -A T0=()');
  L.push('REGEN_RESERVE=${REGEN_RESERVE:-1}   # 予約の規則 ' + READY_QUEUE_RULE + '(0 で旧の規則)');
  // 第313便c: 予約の前の backfill の余裕 α(百分率 —— 既定 RESERVE_BEFORE_ALPHA。100 で第311便c の規則 w311c-easy-backfill-1)
  L.push('REGEN_RESERVE_ALPHA=${REGEN_RESERVE_ALPHA:-' + Math.round(RESERVE_BEFORE_ALPHA * 100) + '}   # 予約の前に終わる見込み: 見積り × 100 ≤ (t_res − 今) × α(100 で旧の規則)');
  L.push('reserve_at() {   # $1=レーン不足の最初の段が要るレーン → tres(ms)・extra。走行中の段の見積りの終わり(開始 + 見積り。過ぎていれば今)を早い順に足す');
  L.push('  local avail=$free e w; tres=-1');
  L.push('  while read -r e w; do');
  L.push('    if [ "$tres" -ge 0 ] && [ "$e" -gt "$tres" ]; then break; fi');
  L.push('    avail=$((avail + w)); if [ "$tres" -lt 0 ] && [ "$avail" -ge "$1" ]; then tres=$e; fi');
  L.push('  done < <(for q in "${K[@]}"; do [ "${STATE[$q]}" = running ] || continue; e=$(( ${T0[$q]} + ${EST[$q]} )); [ "$e" -ge "$now" ] || e=$now; w=${NW[$q]}; [ "$w" != all ] && [ "$w" -le "$REGEN_LANES" ] || w=$REGEN_LANES; echo "$e $w"; done | sort -n -k1,1)');
  L.push('  if [ "$tres" -lt 0 ]; then tres=$now; avail=$REGEN_LANES; fi');
  L.push('  extra=$((avail - $1))');
  L.push('}');
  L.push('lastres=""');
  // ==== 第311便c の塊(ここまで)====
  L.push('declare -A STATE=() LOCK=()');
  L.push('for k in "${K[@]}"; do STATE[$k]=pending; done');
  L.push('free=$REGEN_LANES; nrun=0; stop=0');
  L.push('echo "# ready-queue $(date -u +%FT%TZ) lanes=$REGEN_LANES fastgate=$FG_EFF" >>"$REGEN_LOG/timeline.txt"');   // 第324便c: 見出しに速い判定の実効値
  L.push('echo "# chain-steps ${K[*]}" >>"$REGEN_LOG/timeline.txt"');   // 第338便c(BL-092): 鎖の計画の段の一覧 —— --check-order が鎖の後に足した段を分ける
  L.push('while :; do');
  L.push('  for k in "${K[@]}"; do   # 終わった段を回収(rc はファイルで受ける)');
  L.push('    [ "${STATE[$k]}" = running ] && [ -f "$ST/$k.rc" ] || continue');
  L.push('    rc=$(cat "$ST/$k.rc"); echo "end $k $rc $(date +%s.%N)" >>"$REGEN_LOG/timeline.txt"');
  L.push('    need=${NW[$k]}; [ "$need" != all ] && [ "$need" -le "$REGEN_LANES" ] || need=$REGEN_LANES; free=$((free + need)); nrun=$((nrun - 1))');
  L.push('    for w in ${WR[$k]}; do unset "LOCK[$w]"; done');
  L.push('    if [ "$rc" -eq 0 ]; then STATE[$k]=ok; else STATE[$k]=fail; stop=1; fi');
  L.push('  done');
  L.push('  if [ $stop -eq 0 ]; then now=$(date +%s%3N); resv=""; tres=0; extra=0; for k in "${K[@]}"; do   # 依存が済み・書込が空き・worker が空いた段を入れる(優先度の順・第311便c: 予約つき)');
  L.push('    [ "${STATE[$k]}" = pending ] || continue');
  L.push('    ok=1; for d in ${DEP[$k]}; do [ "${STATE[$d]}" = ok ] || { ok=0; break; }; done; [ $ok -eq 1 ] || continue');
  L.push('    for w in ${WR[$k]}; do [ -z "${LOCK[$w]:-}" ] || { ok=0; break; }; done; [ $ok -eq 1 ] || continue');
  L.push('    need=${NW[$k]}; [ "$need" != all ] && [ "$need" -le "$REGEN_LANES" ] || need=$REGEN_LANES');
  L.push('    if [ -z "$resv" ]; then');
  L.push('      if [ "$need" -gt "$free" ]; then');
  L.push('        [ "$REGEN_RESERVE" = 0 ] && continue');
  L.push('        resv=$k; reserve_at "$need"');
  L.push('        if [ "$lastres" != "$k $tres" ]; then echo "# reserve $k $((tres / 1000)).$(printf %03d $((tres % 1000))) $extra" >>"$REGEN_LOG/timeline.txt"; lastres="$k $tres"; fi');
  L.push('        continue');
  L.push('      fi');
  L.push('    else');
  L.push('      [ "$need" -le "$free" ] || continue');
  L.push('      if [ $(( ${EST[$k]} * 100 )) -gt $(( (tres - now) * REGEN_RESERVE_ALPHA )) ]; then [ "$need" -le "$extra" ] || continue; extra=$((extra - need)); fi   # 第313便c: α');
  L.push('    fi');
  L.push('    free=$((free - need)); nrun=$((nrun + 1)); for w in ${WR[$k]}; do LOCK[$w]=$k; done; STATE[$k]=running; T0[$k]=$now');
  L.push('    echo "start $k $(date +%s.%N) $need" >>"$REGEN_LOG/timeline.txt"');
  L.push('    ( "${FN[$k]}" "$k" "${LOGN[$k]}" "${CMD[$k]}" "${CT[$k]}" "${WF[$k]}" "${UPS[$k]}" "${FUPS[$k]}" "${FOK[$k]}"; echo $? >"$ST/$k.rc" ) &');
  L.push('  done; fi');
  L.push('  [ $nrun -gt 0 ] || break');
  L.push('  wait -n 2>/dev/null || true');
  L.push('done');
  // 第324便c(AN516): nslock の影の照合の記録(nslock が走った鎖ではログの 2 行から n/m・門の外れの理由 —— 走らなければ「比較の実績なし」)
  L.push('node "$REGEN_TOOL" --nslock-shadow "$REGEN_LOG" --json "$REGEN_LOG/nslock-shadow.json" 2>/dev/null || true');
  L.push('left=""; for k in "${K[@]}"; do [ "${STATE[$k]}" = ok ] || left="$left $k"; done');
  L.push('if [ -n "$left" ]; then echo "[止] 済んでいない段:$left($REGEN_LOG)"; exit 1; fi');
  L.push('echo "[完] 鎖の全段($REGEN_LOG)"');
  return L.join('\n') + '\n';
}

/**
 * 第283便e(AN29)の**自己試験**(一時ディレクトリ —— 正本は書き換えない)。
 * 「html だけ変わる再走」を calaudit の 2 ファイルで模す: 宣言した Pointer(実行時刻・所要・非物理 meta)の値を全部書き換え、
 * diag は `/when`・`/carriedOverFrom` だけ書き換えた写しを一時 root に置く。calaudit を入力にする現行の正本ごとに
 *   old … 今の刻印の行(`inputsStable` —— 刻印時の Pointer)で一時 root と照合
 *   neu … 今の宣言の Pointer で刻み直した行(統合時の付け替えを模す —— 随伴 diag の行も足す)で照合
 *   phys … 物理欄 1 つ(presets の最初の量の値)を変えた写しで neu が**不一致になる**か
 *   diag … diag の中身(移した診断)を 1 つ変えた写しで随伴の行が**不一致になる**か
 * @param {{root:string, tmpDir:string, stableJsonSha:Function, stableMatches:Function, STABLE_VERSION:string}} o
 */
export function an29Probe(o) {
  const root = o.root.replace(/\/$/, '');
  const CAL = 'tests/out/calaudit-w249.json', DIAG = 'tests/out/calaudit-w249-diag.json';
  const J = JSON.parse(fs.readFileSync(root + '/' + CAL, 'utf8'));
  const D = JSON.parse(fs.readFileSync(root + '/' + DIAG, 'utf8'));
  const vpC = volatilePathsOf(CAL), vpD = volatilePathsOf(DIAG);
  const bump = (v) => (typeof v === 'number' ? (Number.isInteger(v) ? v + 7 : v * 1.37 + 0.5)
    : (typeof v === 'string' && /^[0-9a-f]{64}$/.test(v)) ? crypto.createHash('sha256').update(v + '|w283e').digest('hex')
      : (typeof v === 'string' && /^\d{4}-\d\d-\d\dT/.test(v)) ? '2099-01-02T03:04:05.678Z' : v);
  const setAt = (X, ptr, f) => {
    const toks = ptr.slice(1).split('/').map((t) => t.replace(/~1/g, '/').replace(/~0/g, '~'));
    let n = 0;
    const walk = (x, i) => { if (!x || typeof x !== 'object') return;
      const keys = toks[i] === '*' ? Object.keys(x) : (Object.prototype.hasOwnProperty.call(x, toks[i]) ? [toks[i]] : []);
      for (const k of keys) { if (i === toks.length - 1) { x[k] = f(x[k]); n++; } else walk(x[k], i + 1); } };
    walk(X, 0);
    return n;
  };
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const Jh = clone(J), Dh = clone(D);
  let nC = 0, nD = 0;
  for (const p of vpC) nC += setAt(Jh, p, bump);
  for (const p of vpD) nD += setAt(Dh, p, bump);
  const tmp = o.tmpDir.replace(/\/$/, '');
  fs.mkdirSync(tmp + '/tests/out', { recursive: true });
  const put = (a, b) => { fs.writeFileSync(tmp + '/' + CAL, JSON.stringify(a, null, 1)); fs.writeFileSync(tmp + '/' + DIAG, JSON.stringify(b, null, 1)); };
  put(Jh, Dh);
  const newRow = (file) => ({ file, stableSha256: o.stableJsonSha(root + '/' + file, volatilePathsOf(file)), stableVersion: o.STABLE_VERSION, volatilePaths: volatilePathsOf(file) });
  // 今の宣言で刻み直した行(統合時の付け替えを模す —— stableInputs と同じ形: calaudit の行 + 随伴 diag の行)
  const newRows = () => [newRow(CAL), Object.assign(newRow(DIAG), { companionOf: CAL })];
  const rows = [];
  const W = writersMap();
  const seenOut = new Set();
  for (const st of REGEN_STEPS) {
    if (st.role === 'history') continue;
    for (const out of st.outs) {
      if (seenOut.has(out)) continue;
      seenOut.add(out);
      const m = readMetaAt(root, out);
      if (!m) continue;
      const inInputs = (m.inputs || []).some((z) => z.file === CAL);
      const oldRow = (m.inputsStable || []).find((z) => z.file === CAL) || null;
      if (!inInputs && !oldRow) continue;
      rows.push({ step: st.key, out, alwaysRun: !!st.alwaysRun, hasStable: !!oldRow,
        old: oldRow ? o.stableMatches(tmp, oldRow) : false,
        neu: stableInputOk(tmp, newRows(), CAL) });
    }
  }
  // 物理欄 1 つ(presets の最初の本の最初の量の数値)を変える → 不一致
  const Jp = clone(Jh);
  let physPath = null;
  const p0 = (Jp.presets || [])[0];
  if (p0 && Array.isArray(p0.quantities) && p0.quantities.length) {
    const q = p0.quantities[0];
    const k = Object.keys(q).find((z) => typeof q[z] === 'number' && Number.isFinite(q[z]));
    if (k) { q[k] = q[k] * (1 + 1e-12) + 1e-300; physPath = '/presets/0/quantities/0/' + k; }
  }
  put(Jp, Dh);
  const physDetected = !stableInputOk(tmp, newRows(), CAL);
  // diag の中身(移した診断)を 1 つ変える → 随伴の行が不一致
  const Dp = clone(Dh);
  const dk = Object.keys(Dp.presets || {})[0];
  let diagPath = null;
  if (dk) { Dp.presets[dk] = [Dp.presets[dk], 'w283e-probe']; diagPath = '/presets/' + dk; }
  put(Jh, Dp);
  const diagDetected = o.stableMatches(tmp, newRow(CAL)) && !stableInputOk(tmp, newRows(), CAL);
  // 随伴の行が無い刻印(非物理 meta を除いた calaudit の行だけ)は一致としない
  put(Jh, Dh);
  const companionRequired = o.stableMatches(tmp, newRow(CAL)) && !stableInputOk(tmp, [newRow(CAL)], CAL);
  // 物理欄が宣言に入っていない(最後の鍵が実行時刻・所要か非物理 meta)ことは lint.stableHashPaths ② が見る
  return { calPointers: vpC.length, calHits: nC, diagPointers: vpD.length, diagHits: nD, rows,
    downstream: rows.length, withStable: rows.filter((r) => r.hasStable).length,
    reusableOld: rows.filter((r) => r.old).length, reusableNew: rows.filter((r) => r.hasStable && r.neu).length,
    needStamp: rows.filter((r) => !r.hasStable).map((r) => r.step),
    physPath, physDetected, diagPath, diagDetected, companionRequired, writersOfCal: W.get(CAL) || [] };
}

/**
 * 第284便c(原仮定者の裁定(第74報)AN43)の**自己試験**(一時 root —— 正本は書き換えない・走らせない)。
 * 2 段の表(書き手 `cal` が calaudit の 2 ファイル〔随伴つき〕を書き、読み手 `rd` が calaudit を入力にする)と、読み手の正本の刻印を
 * 一時 root に作り、`planRegen`(鎖の `--gate` も同じ関数)の読み手の自分の判定(`ownStatus`)を見る:
 *   same     … 刻印の Pointer = 今の宣言・バイト sha も同じ → reuse
 *   stable   … バイト sha は違うが今の宣言の安定 hash が同じ(実行時刻だけの再走)→ reuse(第282便e の既存の挙動)
 *   ptr      … **バイト sha は同じ**・刻印の Pointer ⊊ 今の宣言(宣言に Pointer を 1 本足した)→ regen(AN43)
 *   version  … バイト sha は同じ・刻印の方式の版が無い(旧方式)→ regen(AN43)
 *   companion… バイト sha は同じ・随伴 diag の行の Pointer が今の宣言と違う → regen(AN43)
 *   noComp   … バイト sha は同じ・随伴 diag の行が無い → regen(AN43)
 * @param {{tmpDir:string}} o
 */
export function an43Probe(o) {
  const tmp = o.tmpDir.replace(/\/$/, '');
  const CAL = 'tests/out/calaudit-w249.json', DIAG = 'tests/out/calaudit-w249-diag.json', RD = 'tests/out/rd-w284c.json';
  fs.mkdirSync(tmp + '/tests/out', { recursive: true });
  const w = (f, x) => fs.writeFileSync(tmp + '/' + f, typeof x === 'string' ? x : JSON.stringify(x, null, 1));
  const sh = (f) => shaFile(tmp + '/' + f);
  w('tests/rd-code.mjs', '// w284c an43 probe\n');
  w('tests/rd-target.txt', 'target\n');
  const cal = { meta: { when: '2026-09-27T00:00:00.000Z', targetSha256: 'a'.repeat(64) }, presets: [{ run: { wallSec: 1.5 }, quantities: [{ meas: 1.25 }] }] };
  const diag = { when: '2026-09-27T00:00:00.000Z', presets: { x: [1, 2] } };
  const P0 = { [CAL]: ['/meta/targetSha256', '/meta/when'], [DIAG]: ['/when'] };
  const P1 = { [CAL]: ['/meta/targetSha256', '/meta/when', '/presets/*/run/wallSec'], [DIAG]: ['/when'] };
  const volOf = (decl) => (f) => (decl[f] || []).slice().sort();
  const steps = [
    { key: 'cal', cmd: 'true', outs: [CAL, DIAG], sec: 0, secSource: 'probe', alwaysRun: false, role: 'current', after: [], env: {}, volatilePaths: {} },
    { key: 'rd', cmd: 'true', outs: [RD], sec: 0, secSource: 'probe', alwaysRun: false, role: 'current', after: ['cal'], env: {}, volatilePaths: {} },
  ];
  const row = (f, decl, extra) => Object.assign({ file: f, stableSha256: stableJsonSha(tmp + '/' + f, (decl[f] || []).slice().sort()),
    stableVersion: STABLE_VERSION, volatilePaths: (decl[f] || []).slice().sort() }, extra || {});
  const stamp = (rows) => w(RD, { meta: { target: 'tests/rd-target.txt', targetSha256: sh('tests/rd-target.txt'),
    code: [{ file: 'tests/rd-code.mjs', sha256: sh('tests/rd-code.mjs') }], inputs: [{ file: CAL, sha256: sh(CAL) }], inputsStable: rows } });
  const own = (decl) => { const pl = planRegen({ root: tmp, steps, volatileOf: volOf(decl) }); const r = pl.steps.find((z) => z.key === 'rd');
    return { status: r.ownStatus, cause: r.causeText }; };
  const res = {};
  // same: 刻印 P0・今 P0・バイト同じ
  w(CAL, cal); w(DIAG, diag);
  stamp([row(CAL, P0), row(DIAG, P0, { companionOf: CAL })]);
  res.same = own(P0);
  // stable: 実行時刻だけ変えた再走(バイト違い・安定 hash 同じ)
  w(CAL, Object.assign({}, cal, { meta: { when: '2026-09-28T00:00:00.000Z', targetSha256: 'b'.repeat(64) } }));
  res.stable = own(P0);
  // ptr: バイト同じ・今の宣言に Pointer を 1 本足した(刻印 P0 ⊊ 今 P1)
  w(CAL, cal); stamp([row(CAL, P0), row(DIAG, P0, { companionOf: CAL })]);
  res.ptr = own(P1);
  // version: バイト同じ・刻印の方式の版が無い(旧方式)
  const legacy = row(CAL, P0); delete legacy.stableVersion;
  stamp([legacy, row(DIAG, P0, { companionOf: CAL })]);
  res.version = own(P0);
  // companion: バイト同じ・随伴 diag の行の Pointer が今の宣言と違う
  stamp([row(CAL, P0), row(DIAG, { [DIAG]: [] }, { companionOf: CAL })]);
  res.companion = own(P0);
  // noComp: バイト同じ・随伴 diag の行が無い
  stamp([row(CAL, P0)]);
  res.noComp = own(P0);
  const ok = res.same.status === 'reuse' && res.stable.status === 'reuse' && res.ptr.status === 'regen' && res.version.status === 'regen'
    && res.companion.status === 'regen' && res.noComp.status === 'regen' && /安定 hash の宣言/.test(res.ptr.cause || '');
  return { ok, cases: res };
}

/**
 * 第310便c(統括の検証項目 R224): 自己試験 (s) —— **同じ md を書く 2 段の順**(走らせない・表の写しだけ)。
 *   s1 今の表: touches を含めた書き手の並列 0・KF0_LEDGER の md の書き手が kf0ledger-old と kf0ledger の 2 段
 *   s2 kf0ledger の after から 'kf0ledger-old' を外した写し(第309便の型)で、md の並列が**検出される**
 *   s3 2 段だけが常時群で走る計画(実際の便の計画の型)→ 鎖: kf0ledger の依存に kf0ledger-old・波が後・ready queue の模擬で
 *      kf0ledger の開始 ≥ kf0ledger-old の終了(順序違反 0)
 *   s4 全段 regen の鎖でも同じ(kf0ledger は kf0ledger-old の後)
 */
export function touchOrderProbe(steps) {
  const S0 = steps || REGEN_STEPS;
  const MD = 'docs/KF0_LEDGER.md';
  const now = touchWritersAudit(S0);
  const w = now.writers.find((z) => z.file === MD);
  const s1 = { unordered: now.unordered.map((z) => z.file + ':' + z.a + '|' + z.b), writers: now.writers.map((z) => z.file + '←' + z.keys.join('+')),
    ok: now.unordered.length === 0 && !!w && w.keys.length === 2 && w.keys.includes('kf0ledger-old') && w.keys.includes('kf0ledger') };
  const old = S0.map((z) => z.key === 'kf0ledger' ? Object.assign({}, z, { after: (z.after || []).filter((k) => k !== 'kf0ledger-old') }) : z);
  const det = touchWritersAudit(old).unordered;
  const s2 = { detected: det.map((z) => z.file + ':' + z.a + '|' + z.b),
    ok: det.some((z) => z.file === MD && [z.a, z.b].sort().join('|') === 'kf0ledger|kf0ledger-old') };
  const seqOk = (plan) => {
    const deps = tableDeps({ steps: S0 });
    const ch = buildChain(plan, { steps: S0, deps });
    const r = ch.steps.kf0ledger, q = ch.steps['kf0ledger-old'];
    const sim = simulateReadyQueue(ch, { lanes: 4 });
    const ev = (k) => sim.events.find((e) => e.key === k);
    return { inChain: !!r && !!q, dep: !!r && (r.deps || []).includes('kf0ledger-old'), waves: r && q ? [q.wave, r.wave] : null,
      startAfterEnd: !!ev('kf0ledger') && !!ev('kf0ledger-old') && ev('kf0ledger').start >= ev('kf0ledger-old').end,
      order: sim.check.order.length, pending: sim.pending.length };
  };
  const s3r = seqOk({ steps: S0.map((z) => ({ key: z.key, status: z.role === 'history' ? 'history' : (z.key === 'kf0ledger' || z.key === 'kf0ledger-old') ? 'always' : 'reuse' })) });
  const s3 = Object.assign(s3r, { ok: s3r.inChain && s3r.dep && s3r.waves[1] > s3r.waves[0] && s3r.startAfterEnd && s3r.order === 0 && s3r.pending === 0 });
  const s4r = seqOk({ steps: S0.map((z) => ({ key: z.key, status: z.role === 'history' ? 'history' : 'regen' })) });
  const s4 = Object.assign(s4r, { ok: s4r.inChain && s4r.dep && s4r.waves[1] > s4r.waves[0] && s4r.startAfterEnd && s4r.order === 0 && s4r.pending === 0 });
  return { s1, s2, s3, s4, ok: s1.ok && s2.ok && s3.ok && s4.ok };
}

/** 第282便の統合で起きた順序の型を表で再現した**合成の列**(自己試験の固定入力)。 */
export const W282_ORDER_FIXTURE = ['d0audit', 'nslockledger', 'bgbudget', 'calaudit', 'dt3', 'kf0', 'nslock', 'bgpredict', 'bgequiv',
  'kf0ledger', 'nslockledger'];
/** 第282便の基点の表で after が無かった段(第283便e で足した after —— 自己試験で外して検出を確かめる)。 */
export const W283E_ADDED_AFTER = ['d0audit', 'nsmode', 'bgequiv', 'bgbudget', 'bgbudget2'];

/**
 * 第283便e: **鎖の自己試験**(dry-run —— 正本を書かない・走らせない。(f) だけ一時ディレクトリで stub の鎖を bash で走らせる)。
 *   (a) 今の表: 依存の完全性(入力の書き手 ⊆ after の閉包・同じファイルの書き手が全順序・循環なし)
 *   (b) 第282便の型の表(W283E_ADDED_AFTER の after と merges を外した写し)で、欠けた依存が**検出される**
 *   (c) 第282便の型の列(W282_ORDER_FIXTURE)で、入力より先の走行と後段の再走の欠落が**検出される**
 *   (d) 全段 regen の計画 → 鎖 → 平らにした列が checkOrder を通る(順序違反 0・後段の欠落 0)・表の現行段を全部覆う
 *   (e) 渡された計画(planRegen の実物)→ 鎖 → checkOrder を通る
 *   (f) stub の表(5 段・1 段が 1 回目だけ失敗)で生成したシェルを bash で 2 回走らせる: 1 回目は失敗した波で止まり後段を
 *       走らせない(rc 1)・2 回目は済み印の段を飛ばして再開し完走する・ログ名が規約どおり
 * @param {{root:string, tmpDir?:string, plan?:object}} o
 */
export async function regenChainSelfTest(o) {
  const root = o.root.replace(/\/$/, '');
  const res = { a: null, b: null, c: null, d: null, e: null, f: null, g: null, h: null, i: null, n: null, o: null, p: null, q: null, s: null };
  const deps = tableDeps({ root });
  // (a)
  const A = tableDepsAudit({ root });
  res.a = { ok: A.ok, missing: A.missing.length, unordered: A.unordered.length, cycles: A.cycles.length, unknown: A.unknown.length };
  // (b)
  const old = REGEN_STEPS.map((z) => Object.assign({}, z, W283E_ADDED_AFTER.includes(z.key) ? { after: [] } : {}, { merges: undefined }));
  const B = tableDepsAudit({ root, steps: old });
  const miss = [...new Set(B.missing.map((z) => z.key))].sort();
  res.b = { detected: miss, n: B.missing.length, ok: JSON.stringify(miss) === JSON.stringify(W283E_ADDED_AFTER.slice().sort()) };
  // (c)
  const C = checkOrder(W282_ORDER_FIXTURE, { deps });
  const ordSteps = [...new Set(C.order.map((z) => z.step))].sort();
  const wasteSteps = [...new Set(C.wasted.map((z) => z.step))].sort();
  res.c = { order: C.order.map((z) => z.step + '<' + z.dep), wasted: C.wasted.map((z) => z.step + '<' + z.dep), downstream: C.downstream.length,
    ok: ['bgbudget', 'd0audit', 'kf0ledger'].every((k) => ordSteps.includes(k)) && wasteSteps.includes('nslockledger')
      && C.order.some((z) => z.step === 'kf0ledger' && z.dep === 'nslockledger') };
  // (d)
  const all = { steps: REGEN_STEPS.map((z) => ({ key: z.key, status: z.role === 'history' ? 'history' : 'regen' })) };
  const D = buildChain(all, { deps });
  const Dc = checkOrder(chainSequence(D), { deps });
  const want = REGEN_STEPS.filter((z) => z.role !== 'history' && !z.outside).map((z) => z.key);
  const have = new Set(Object.keys(D.steps));
  res.d = { waves: D.waves.length, steps: have.size, want: want.length, order: Dc.order.length, downstream: Dc.downstream.length,
    widest: Math.max(...D.waves.map((w) => w.length)), manual: D.count.manual,
    ok: Dc.ok && want.every((k) => have.has(k)) };
  // (e)
  if (o.plan) {
    const E = buildChain(o.plan, { deps });
    const Ec = checkOrder(chainSequence(E), { deps });
    // 計画で走る段の下流は全部鎖にある(依存の閉包)
    const { down } = closures(deps);
    const lost = [];
    for (const k of Object.keys(E.steps)) for (const d of (down.get(k) || [])) {
      const st = REGEN_STEPS.find((z) => z.key === d);
      if (st && st.role !== 'history' && !st.outside && !E.steps[d]) lost.push(d);
    }
    res.e = { run: E.count.run, gate: E.count.gate, manual: E.count.manual, waves: E.waves.length, secRun: E.secRun, secGate: E.secGate,
      order: Ec.order.length, downstream: Ec.downstream.length, lost: [...new Set(lost)], ok: Ec.ok && !lost.length };
  }
  // (f) stub の鎖を bash で
  if (o.tmpDir) {
    const cp = await import('node:child_process');
    const tmp = o.tmpDir.replace(/\/$/, '');
    fs.mkdirSync(tmp + '/marks', { recursive: true });
    const mk = (k, cmd, after) => ({ key: k, cmd, outs: [], after: after || [], role: 'current', sec: 1 });
    const stub = [mk('sa', 'echo a > marks/sa'), mk('sb', 'test -f marks/ok || exit 7; echo b > marks/sb', ['sa']),
      mk('sc', 'echo c > marks/sc', ['sa']), mk('sd', 'echo d > marks/sd', ['sb', 'sc']), mk('se', 'echo "$W283E_STUB" > marks/se', ['sd'])];
    const sdeps = tableDeps({ steps: stub });
    const ch = buildChain({ steps: stub.map((z) => ({ key: z.key, status: 'regen' })) }, { steps: stub, deps: sdeps });
    const sh = chainShell(ch, { lanes: 2 });
    fs.writeFileSync(tmp + '/chain.sh', sh);
    const syn = cp.spawnSync('bash', ['-n', tmp + '/chain.sh'], { encoding: 'utf8' });
    const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: tmp + '/log', REGEN_TOOL: root + '/tools/regen-chain.mjs' });
    delete env.W283E_STUB;
    const r0 = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp });   // 環境変数が無い → 走らせる前に止まる
    const noEnv = r0.status !== 0 && !fs.existsSync(tmp + '/marks/sa');
    env.W283E_STUB = 'ok';
    const r1 = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp });
    const after1 = ['sa', 'sb', 'sc', 'sd', 'se'].filter((k) => fs.existsSync(tmp + '/marks/' + k));
    const logs1 = fs.existsSync(tmp + '/log') ? fs.readdirSync(tmp + '/log').filter((f) => /\.(log|rc)$/.test(f)).sort() : [];
    fs.writeFileSync(tmp + '/marks/ok', '1');
    fs.writeFileSync(tmp + '/marks/sa', 'stale');   // 済み印の段は走らせ直さない(stale のまま残る)
    const r2 = cp.spawnSync('bash', [tmp + '/chain.sh'], { encoding: 'utf8', env, cwd: tmp });
    const after2 = ['sa', 'sb', 'sc', 'sd', 'se'].filter((k) => fs.existsSync(tmp + '/marks/' + k));
    const saStale = fs.readFileSync(tmp + '/marks/sa', 'utf8') === 'stale';
    res.f = { waves: ch.waves.map((w) => w.join('+')).join(' → '), syntax: syn.status === 0,
      noEnv,
      run1: { rc: r1.status, ran: after1, logs: logs1 }, run2: { rc: r2.status, ran: after2, resumedSkip: saStale },
      ok: syn.status === 0 && noEnv && r1.status === 1 && JSON.stringify(after1) === JSON.stringify(['sa', 'sc'])
        && logs1.includes('01-sa.log') && logs1.includes('02-sb.rc') && r2.status === 0 && after2.length === 5 && saStale };
  }
  // ---- 第284便f(R94): ready queue・書込排他・worker 予算・済み印の契約
  // (g) 全段 regen の鎖を ready queue で模擬(表の実測秒・レーン 4): 順序違反・書込の重なり・予算超過 0・全段が済む・
  //     波の型(第283便e)の見積り以下
  {
    const all = { steps: REGEN_STEPS.map((z) => ({ key: z.key, status: z.role === 'history' ? 'history' : 'regen' })) };
    const G = buildChain(all, { deps });
    const sim = simulateReadyQueue(G, { lanes: 4 });
    const wave = waveMakespan(G, 4);
    // 排他の鍵が効くことを、同じファイルを書く段(charon h/h2/h4・calaudit/dt3/kf0)の区間で確かめる
    const byFile = new Map();
    for (const e of sim.events) for (const f of (G.steps[e.key].writes || [])) { if (!byFile.has(f)) byFile.set(f, []); byFile.get(f).push(e); }
    const shared = [...byFile].filter(([, es]) => es.length > 1).map(([f, es]) => f.replace(/^tests\/out\//, '') + ':' + es.map((z) => z.key).join('→'));
    const excl = Object.keys(G.steps).filter((k) => G.steps[k].workers === 'all');
    const exclAlone = excl.every((k) => { const e = sim.events.find((z) => z.key === k); return e && sim.events.every((z) => z === e || z.end <= e.start + 1e-9 || z.start >= e.end - 1e-9 || z.end === z.start); });
    res.g = { exclusive: excl, exclusiveAlone: exclAlone, steps: sim.events.length, pending: sim.pending.length, makespan: Math.round(sim.makespan), waveMakespan: Math.round(wave),
      order: sim.check.order.length, writes: sim.check.writes.length, budget: sim.check.budget.length, sharedWriters: shared,
      // 第311便c(R228): samplestatus・obscompare は鎖の中で html を置き換えない(一時出力)ので workers 1 —— 単独で走る段は集約段 htmlagg
      ok: sim.check.ok && !sim.pending.length && sim.events.length === Object.keys(G.steps).length && sim.makespan <= wave + 1e-9 && shared.length >= 2
        && excl.includes('htmlagg') && exclAlone };
    // 模擬の照合器が違反を**検出する**(書込の重なり・入力より先・予算超過を 1 つずつ作る)
    const fx = { rows: { p: { deps: [], writes: ['F'], workers: 1 }, q: { deps: ['p'], writes: ['F'], workers: 1 }, r: { deps: [], writes: ['F'], workers: 2 } }, lanes: 2 };
    const bad = checkTimeline([{ key: 'p', start: 0, end: 5 }, { key: 'q', start: 3, end: 6 }, { key: 'r', start: 1, end: 2, workers: 2 }], fx);
    res.g.detect = { order: bad.order.length, writes: bad.writes.length, budget: bad.budget.length };
    res.g.ok = res.g.ok && bad.order.length === 1 && bad.writes.length >= 2 && bad.budget.length >= 1;
  }
  // (h) stub の鎖を bash で(レーン 3): 同じファイルを書く 2 段は重ならない・worker 2 の段は他と合わせて 3 を超えない・
  //     波の境を待たない(x4 は x3 の後すぐ —— x2 の終わりを待たない)。(i) 済み印の契約: 1 段の cmd を変えた鎖を同じ REGEN_LOG で
  //     走らせると、その段と下流だけが走り直し(旧印は .stale)、他は済みのまま
  if (o.tmpDir) {
    const cp = await import('node:child_process');
    const tmp = o.tmpDir.replace(/\/$/, '') + '/rq';
    fs.mkdirSync(tmp + '/cnt', { recursive: true });
    const mk = (k, cmd, after, extra) => Object.assign({ key: k, cmd, outs: [], after: after || [], role: 'current', sec: 1 }, extra || {});
    const tick = (k) => `echo x >> cnt/${k}`;
    const stubOf = (x2cmd) => [
      mk('x1', tick('x1') + '; sleep 0.6', [], { merges: ['out/F.json'] }),
      // 第287便f: x2 は F.json に値を書く(契約の入力は上流の意味的出力 —— cmd を変えた x2 が違う値を書くので下流 x6 が走り直す)
      mk('x2', (x2cmd || tick('x2') + " && mkdir -p out && printf '{\"v\":1}' > out/F.json") + '; sleep 0.6', [], { merges: ['out/F.json'] }),
      mk('x3', tick('x3') + '; sleep 0.3', [], { outs: ['out/G.json'] }),
      mk('x4', tick('x4') + '; sleep 0.3', ['x3']),
      mk('x5', tick('x5') + '; sleep 0.3', [], { workers: 2 }),
      mk('x6', tick('x6'), ['x2'])];
    const gen = (stub, name) => {
      const sd = tableDeps({ steps: stub });
      const ch = buildChain({ steps: stub.map((z) => ({ key: z.key, status: 'regen' })) }, { steps: stub, deps: sd });
      fs.writeFileSync(tmp + '/' + name, chainShell(ch, { lanes: 3 }));
      return ch;
    };
    const ch1 = gen(stubOf(null), 'c1.sh');
    const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: tmp + '/log', REGEN_TOOL: root + '/tools/regen-chain.mjs' });
    const r1 = cp.spawnSync('bash', [tmp + '/c1.sh'], { encoding: 'utf8', env, cwd: tmp });
    const tl = parseTimeline(fs.readFileSync(tmp + '/log/timeline.txt', 'utf8'));
    const ev = (k) => tl.events.find((e) => e.key === k);
    const chk = checkTimeline(tl.events, { rows: ch1.steps, lanes: 3 });
    const x12 = [ev('x1'), ev('x2')].sort((a, b) => a.start - b.start);
    const noWave = ev('x4') && ev('x2') && ev('x4').start < Math.max(ev('x1').end, ev('x2').end);
    const cnt = (k) => { try { return fs.readFileSync(tmp + '/cnt/' + k, 'utf8').split('\n').filter(Boolean).length; } catch { return 0; } };
    // 第287便f: 済み印の 2 行目は契約(静的 + 入力の安定 hash)・3 行目が鎖の静的な契約
    const marksOk = ['x1', 'x2', 'x3', 'x4', 'x5', 'x6'].every((k) => { try { const t = fs.readFileSync(tmp + '/log/done/' + k + '.done', 'utf8').split('\n'); return /^contract [0-9a-f]{64}$/.test(t[1]) && t[2] === 'static ' + ch1.steps[k].contract; } catch { return false; } });
    res.h = { rc: r1.status, events: tl.events.length, lanes: tl.lanes, order: chk.order.length, writes: chk.writes.length, budget: chk.budget.length,
      serialF: x12[0].end <= x12[1].start + 1e-6, noWaveBarrier: noWave, marksOk,
      ok: r1.status === 0 && tl.events.length === 6 && tl.lanes === 3 && chk.ok && x12[0].end <= x12[1].start + 1e-6 && noWave && marksOk };
    // (i)
    const ch2 = gen(stubOf(tick('x2') + " && mkdir -p out && printf '{\"v\":2}' > out/F.json"), 'c2.sh');
    const changed = Object.keys(ch2.steps).filter((k) => ch2.steps[k].contract !== ch1.steps[k].contract).sort();
    const before = Object.fromEntries(['x1', 'x2', 'x3', 'x4', 'x5', 'x6'].map((k) => [k, cnt(k)]));
    const r2 = cp.spawnSync('bash', [tmp + '/c2.sh'], { encoding: 'utf8', env, cwd: tmp });
    const reran = ['x1', 'x2', 'x3', 'x4', 'x5', 'x6'].filter((k) => cnt(k) > before[k]);
    const stale = fs.readdirSync(tmp + '/log/done').filter((f) => f.endsWith('.stale')).sort();
    // 契約の無い済み印(第283便e の形 —— touch)は済みと見なさない
    fs.writeFileSync(tmp + '/log/done/x3.done', 'run 1s\n');
    const r3 = cp.spawnSync('bash', [tmp + '/c2.sh'], { encoding: 'utf8', env, cwd: tmp });
    res.i = { changed, reran, stale, rc2: r2.status, rc3: r3.status, bareMarkRerun: cnt('x3') === before.x3 + 1,
      // 第287便f: 静的な契約が変わるのは cmd を変えた x2 だけ(旧版は Merkle で x6 も)。x6 は x2 の意味的出力(F.json の値)が変わったので走り直す
      ok: JSON.stringify(changed) === '["x2"]' && JSON.stringify(reran) === '["x2","x6"]' && JSON.stringify(stale) === '["x2.done.stale","x6.done.stale"]'
        && r2.status === 0 && r3.status === 0 && cnt('x3') === before.x3 + 1 && /\[旧印\] x3/.test(r3.stdout) };
  }
  // (n) 第285便f(AN53): 今の表で samplestatus より先に走りうる html 全体の段が 0・足した after を外した写しで**検出される**・
  //     samplestatus の上流(calaudit・dt3・kf0・charonwin)と読む正本の書き手には足していない(循環 0)
  {
    const N0 = tableDepsAudit({ root });
    // 第288便f: 足した after は samplestatus と集約段 htmlagg(samplestatus の下流)の 2 つ —— 両方を外した写しで検出を見る
    const strip = REGEN_STEPS.map((z) => Object.assign({}, z, W285F_AFTER_SAMPLESTATUS.includes(z.key) ? { after: (z.after || []).filter((k) => k !== 'samplestatus' && k !== 'htmlagg') } : {}));
    const N1 = tableDepsAudit({ root, steps: strip });
    const up = samplestatusUpstream({ root });
    const whole = htmlWholeSteps({ root });
    const intoUp = W285F_AFTER_SAMPLESTATUS.filter((k) => up.has(k));
    const det = N1.beforeSamplestatus.slice().sort();
    // 第319便c(AN454・R260): 足した after の段のうち、領域の宣言(REGEN_SCOPE —— 完全)を刻むようになった段は html 全体の段ではない(検出の対象の外)。
    //   検出されるのは「足した段 ∩ 今も html 全体を刻む段」で、外れた段は領域を刻んでいること(after は外さない —— 生成領域を閉包に持てば samplestatus の後で刻み直す)
    const wholeSet = new Set(whole), wantDet = W285F_AFTER_SAMPLESTATUS.filter((k) => wholeSet.has(k)).sort(), scopedNow = W285F_AFTER_SAMPLESTATUS.filter((k) => !wholeSet.has(k));
    const scopedOk = scopedNow.every((k) => { const st = REGEN_STEPS.find((z) => z.key === k); return !!st && (st.outs || []).every((f) => { const m = readMetaAt(root, f); return !m || m.target !== 'beta/index.html' || (m.scope && m.scopeComplete === true); }); });
    res.n = { whole: whole.length, upstream: [...up].sort(), added: W285F_AFTER_SAMPLESTATUS.length, now: N0.beforeSamplestatus, detected: det.length, scopedNow,
      cycles: N0.cycles.length, intoUpstream: intoUp,
      ok: N0.beforeSamplestatus.length === 0 && N0.cycles.length === 0 && intoUp.length === 0 && scopedOk
        && JSON.stringify(det) === JSON.stringify(wantDet) && ['calaudit', 'dt3', 'kf0', 'charonwin'].every((k) => up.has(k)) };
  }
  // (o) 第286便f(再生成表の after 検査): 今の表で静的な欠落 0・宣言した読みが実態に合う(stale 0)・第285便の型(obscompare の after から pn1 を外した写し)と
  //     galaxydiag の after から sparc を外した写しで**検出される**・宣言を空にした写しで宣言した読みがすべて欠落として出る(宣言が素通しでない)
  {
    const A0 = staticAfterAudit({ root });
    const strip = (key, dep) => REGEN_STEPS.map((z) => z.key === key ? Object.assign({}, z, { after: (z.after || []).filter((k) => k !== dep) }) : z);
    const hasMiss = (A, key, file, writer) => A.missingAfter.some((z) => z.key === key && z.file === file && z.writer === writer);
    const A1 = staticAfterAudit({ root, steps: strip('obscompare', 'pn1') });
    const A2 = staticAfterAudit({ root, steps: strip('galaxydiag', 'sparc') });
    const A3 = staticAfterAudit({ root, decl: [] });
    const T0 = tableDepsAudit({ root });
    res.o = { reads: A0.reads, missingAfter: A0.missingAfter.length, declared: A0.declared.length, declaredDecl: STATIC_READ_DECL.length, stale: A0.staleReadDecl,
      detect285: hasMiss(A1, 'obscompare', 'tests/out/pn1-w285b.json', 'pn1'), detectSparc: hasMiss(A2, 'galaxydiag', 'tests/out/sparc-w269c.json', 'sparc'),
      undeclared: A3.missingAfter.length, auditOk: T0.ok && T0.missingAfter.length === 0,
      ok: A0.missingAfter.length === 0 && A0.staleReadDecl.length === 0 && hasMiss(A1, 'obscompare', 'tests/out/pn1-w285b.json', 'pn1')
        && hasMiss(A2, 'galaxydiag', 'tests/out/sparc-w269c.json', 'sparc') && A3.missingAfter.length === A0.declared.length && A0.declared.length > 0
        && T0.ok && T0.missingAfter.length === 0 };
  }
  // ---- 第287便f(原仮定者の裁定(第77報)AN69・統括の検証項目 R112)
  // (p) **済み印の契約 = 静的 + 入力の安定 hash**:
  //     (p0) 実物の calaudit-w249.json で、宣言した除外 Pointer と来歴・時刻の欄(kf0 の書き戻しが変える欄)だけを書き換えた写しの意味的出力が同じ・
  //          物理欄を 1 つ変えた写しは違う。
  //     (p1) 旧版の契約(Merkle)の再現: html の sha を変えて鎖を作り直すと全段の契約が変わる / 1 段(k0)の cmd を変えると k0 と下流の全部が変わる
  //          (第286便の鎖 7〜8 の空回りの型)。
  //     (p2) stub の鎖(cal → k0〔同じ C.json へ書き戻す〕→ r1 → r2・html を読む hw・読まない hn)を bash で同じ REGEN_LOG に 5 回:
  //          A 全段が走る / B k0 の cmd だけ変える(k0 は C.json の時刻だけを書き直す)→ **k0 だけが走り r1・r2 の印は生きる** /
  //          C html だけ変える → hw だけ / D k0 が値を変える(負の対照)→ k0・r1・r2 / E cal の cmd を変える → cal と、同じファイルを段階的に書く k0
  //          (mark: —— 中身が同じでも書き直す)だけ。
  if (o.tmpDir) {
    const cp = await import('node:child_process');
    const tmp = o.tmpDir.replace(/\/$/, '') + '/p287';
    fs.mkdirSync(tmp + '/cnt', { recursive: true });
    // (p0)
    const CAL = 'tests/out/calaudit-w249.json';
    let p0 = { ok: false };
    try {
      const J = JSON.parse(fs.readFileSync(root + '/' + CAL, 'utf8'));
      const base = semanticSha(root + '/' + CAL, CAL);
      const W = JSON.parse(JSON.stringify(J));
      if (W.meta) { W.meta.generatedAt = '2099-01-01T00:00:00.000Z'; W.meta.when = '2099-01-01T00:00:00.000Z'; W.meta.targetSha256 = 'f'.repeat(64); W.meta.code = []; }
      for (const pr of Object.values(W.presets || {})) if (pr && pr.run && typeof pr.run.wallSec === 'number') pr.run.wallSec += 1;
      fs.writeFileSync(tmp + '/cal-time.json', JSON.stringify(W));
      const Y = JSON.parse(JSON.stringify(J));
      // 物理欄: presets の最初の本の最初の数値の量(再帰で最初に見つかる有限数 —— wallSec 等の除外欄は避ける)
      let hit = null;
      const firstNum = (x, pth) => {
        if (hit || !x || typeof x !== 'object') return;
        for (const k of Object.keys(x)) {
          if (hit) return;
          if (/wall|rate|when|generatedAt|elapsed|spent|sha|bytes/i.test(k)) continue;
          if (typeof x[k] === 'number' && Number.isFinite(x[k]) && x[k] !== 0) { x[k] = x[k] * (1 + 1e-9); hit = pth + '/' + k; return; }
          firstNum(x[k], pth + '/' + k);
        }
      };
      firstNum(Y.presets, '/presets');
      fs.writeFileSync(tmp + '/cal-phys.json', JSON.stringify(Y));
      const sT = semanticSha(tmp + '/cal-time.json', CAL), sP = semanticSha(tmp + '/cal-phys.json', CAL);
      p0 = { base: base.slice(0, 16), timeOnly: sT === base, physChanged: hit, physDiffers: sP !== base, ok: sT === base && !!hit && sP !== base };
    } catch (e) { p0 = { ok: false, error: String(e).slice(0, 120) }; }
    // stub の器(1 本の node スクリプト —— 段の名前で振る舞いを変える)
    fs.writeFileSync(tmp + '/w.mjs', [
      "import fs from 'node:fs';",
      "const k = process.argv[2]; fs.mkdirSync('out', { recursive: true }); fs.appendFileSync('cnt/' + k, 'x\\n');",
      "const now = () => new Date().toISOString() + ':' + process.hrtime.bigint();",
      "const rd = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));",
      "if (k === 'cal') fs.writeFileSync('out/C.json', JSON.stringify({ meta: { generatedAt: now() }, v: 1 }));",
      "if (k === 'k0') { const j = rd('out/C.json'); j.meta.generatedAt = now(); j.v += Number(fs.existsSync('k0dv') ? fs.readFileSync('k0dv', 'utf8') : 0); fs.writeFileSync('out/C.json', JSON.stringify(j)); }",
      "if (k === 'r1') fs.writeFileSync('out/R1.json', JSON.stringify({ meta: { generatedAt: now() }, v: 2 * rd('out/C.json').v }));",
      "if (k === 'r2') fs.writeFileSync('out/R2.json', JSON.stringify({ meta: { generatedAt: now() }, v: rd('out/R1.json').v + 1 }));",
      "if (k === 'hw') fs.writeFileSync('out/H.json', JSON.stringify({ meta: { generatedAt: now() }, n: fs.readFileSync('page.html', 'utf8').length }));",
      "if (k === 'hn') fs.writeFileSync('out/N.json', JSON.stringify({ meta: { generatedAt: now() }, n: 1 }));",
    ].join('\n'));
    fs.writeFileSync(tmp + '/page.html', '<html><script>// a</script></html>\n');
    const mk = (k, extra, after, more) => Object.assign({ key: k, cmd: 'node w.mjs ' + k + (extra || ''), outs: [], after: after || [], role: 'current', sec: 1 }, more || {});
    const table = (x) => [
      mk('cal', x.cal, [], { outs: ['out/C.json'], htmlInput: 'none' }),
      mk('k0', x.k0, ['cal'], { merges: ['out/C.json'], htmlInput: 'none' }),
      mk('r1', '', ['k0'], { outs: ['out/R1.json'], htmlInput: 'none' }),
      mk('r2', '', ['r1'], { outs: ['out/R2.json'], htmlInput: 'none' }),
      mk('hw', '', [], { outs: ['out/H.json'], htmlInput: 'whole' }),
      mk('hn', '', [], { outs: ['out/N.json'], htmlInput: 'none' })];
    const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: tmp + '/log', REGEN_TOOL: root + '/tools/regen-chain.mjs', REGEN_HTML: 'page.html',
      REGEN_ENV_BROWSER: '0' });   // 第288便f: env.json の Chromium は起こさない(stub)
    delete env.REGEN_HTML_STAGE;   // 第288便f: 外の鎖の一時出力を stub に持ち込まない
    const cnt = (k) => { try { return fs.readFileSync(tmp + '/cnt/' + k, 'utf8').split('\n').filter(Boolean).length; } catch { return 0; } };
    const K6 = ['cal', 'k0', 'r1', 'r2', 'hw', 'hn'];
    const runOnce = (x, name) => {
      const stub = table(x);
      const sd = tableDeps({ steps: stub });
      const ch = buildChain({ steps: stub.map((z) => ({ key: z.key, status: 'regen' })) }, { steps: stub, deps: sd });
      fs.writeFileSync(tmp + '/' + name + '.sh', chainShell(ch, { lanes: 2 }));
      const before = Object.fromEntries(K6.map((k) => [k, cnt(k)]));
      const r = cp.spawnSync('bash', [tmp + '/' + name + '.sh'], { encoding: 'utf8', env, cwd: tmp });
      return { rc: r.status, reran: K6.filter((k) => cnt(k) > before[k]), ch, out: (r.stdout || '').slice(-400) };
    };
    const A = runOnce({}, 'pA');
    const B = runOnce({ k0: ' --again' }, 'pB');
    fs.writeFileSync(tmp + '/page.html', '<html><script>// b</script></html>\n');
    const C = runOnce({ k0: ' --again' }, 'pC');
    fs.writeFileSync(tmp + '/k0dv', '1');
    const D = runOnce({ k0: ' --again2' }, 'pD');
    const E = runOnce({ cal: ' --x', k0: ' --again2' }, 'pE');
    // (p1) 旧版の契約の再現(同じ stub の鎖の行で —— 純関数)
    const legacyA = legacyChainContracts(A.ch.steps, { htmlSha: 'a'.repeat(64) });
    const legacyHtml = legacyChainContracts(A.ch.steps, { htmlSha: 'b'.repeat(64) });
    const legacyK0 = legacyChainContracts(B.ch.steps, { htmlSha: 'a'.repeat(64) });
    const diff = (m1, m2) => K6.filter((k) => m1.get(k) !== m2.get(k));
    const p1 = { htmlChange: diff(legacyA, legacyHtml), k0Change: diff(legacyA, legacyK0) };
    p1.ok = p1.htmlChange.length === K6.length && JSON.stringify(p1.k0Change) === '["k0","r1","r2"]';
    const specsR1 = (A.ch.steps.r1 || {}).inputs || [];
    const specsK0 = (A.ch.steps.k0 || {}).inputs || [];
    const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    res.p = { p0, p1, specs: { r1: specsR1, k0: specsK0, hw: (A.ch.steps.hw || {}).inputs, hn: (A.ch.steps.hn || {}).inputs },
      runs: { A: A.reran, B: B.reran, C: C.reran, D: D.reran, E: E.reran }, rc: [A.rc, B.rc, C.rc, D.rc, E.rc],
      ok: p0.ok && p1.ok && [A.rc, B.rc, C.rc, D.rc, E.rc].every((z) => z === 0)
        && eq(A.reran, K6) && eq(B.reran, ['k0']) && eq(C.reran, ['hw']) && eq(D.reran, ['k0', 'r1', 'r2']) && eq(E.reran, ['cal', 'k0'])
        && eq(specsK0, ['mark:cal']) && eq(specsR1, ['json:out/C.json']) && eq((A.ch.steps.hw || {}).inputs, ['html:whole']) && eq((A.ch.steps.hn || {}).inputs, []) };
  }
  // (q) **html を書く段の検査が型ごとに検出する**(今の表の写しを 1 か所ずつ壊す —— 正本は書き換えない):
  //     q1 書く段の順序を外す → 全順序の欠け / q2 obscompare の領域の宣言を外す → 器の本文から宣言漏れ / q3 samplestatus の after に families
  //     → 循環 / q4 families の after から samplestatus を外す → 領域の閉包が sample-status に掛かる / q5 obscompare の after から d68three を外す
  //     → after 欠落 / q6 領域の読みの宣言を空にする → pn1→obs-compare が違反に出る(第288便f: 旧い形の刻印を与えて)/ q6b 旧い宣言を今の pn1 に当てる →
//     宣言が実態に合わない / q7 html から sample-status の印を消す → 領域の印の欠け
  {
    const Q0 = htmlTailAudit({ root });
    const edit = (key, f) => REGEN_STEPS.map((z) => (z.key === key ? f(Object.assign({}, z)) : z));
    const drop = (arr, v) => (arr || []).filter((x) => x !== v);
    const q1 = htmlTailAudit({ root, steps: edit('samplestatus', (z) => Object.assign(z, { after: drop(z.after, 'assessed') })).map((z) => (z.key === 'assessed' ? Object.assign({}, z, { after: drop(z.after, 'obscompare') }) : z)) });
    const q2 = htmlTailAudit({ root, steps: edit('obscompare', (z) => { delete z.htmlRegions; return z; }) });
    const q3 = htmlTailAudit({ root, steps: edit('samplestatus', (z) => Object.assign(z, { after: (z.after || []).concat(['families']) })) });
    const q4 = htmlTailAudit({ root, steps: edit('families', (z) => Object.assign(z, { after: drop(drop(z.after, 'samplestatus'), 'htmlagg') })) });   // 第288便f: htmlagg も外す
    const q5 = htmlTailAudit({ root, steps: edit('obscompare', (z) => Object.assign(z, { after: drop(z.after, 'd68three') })) });
    // 第288便f: pn1 の宣言を外したので、q6 は「旧い形の刻印(roots に obsCompareRows)を持つ pn1」を metaOf で与え、宣言が空なら違反に出ることを、
    //   q6b は「今の pn1 に旧い宣言を当てる」と宣言が実態に合わない(staleRegionDecl)ことを確かめる
    const pn1Old = (f) => { const m = readMetaAt(root, f); if (f !== 'tests/out/pn1-w285b.json' || !m || !m.scope) return m;
      return Object.assign({}, m, { scope: Object.assign({}, m.scope, { roots: (m.scope.roots || []).filter((z) => z !== 'obsCompareRows').concat(['obsCompareRows']) }) }); };
    const q6 = htmlTailAudit({ root, regionDecl: [], metaOf: pn1Old });
    const q6b = htmlTailAudit({ root, regionDecl: [{ key: 'pn1', region: 'obs-compare', kind: 'scope-closure-cycle', why: '旧い宣言(自己試験)' }] });
    let htmlNow = ''; try { htmlNow = fs.readFileSync(root + '/' + HTML_TARGET, 'utf8'); } catch { htmlNow = ''; }
    const q7 = htmlTailAudit({ root, htmlText: htmlNow.split(htmlGenBegin('sample-status')).join('// (印を消した写し)') });
    // 第288便f(AN90): q8 html 全体を読む下流の段(bh90)の after から集約段を外す → 集約段の欠落 / q9 obscompare の器を直書きに戻した写し →
    //   直書きの検出 / q10 集約段を表から外す → 集約段 0 段
    const q8 = htmlTailAudit({ root, steps: edit('bh90', (z) => Object.assign(z, { after: drop(z.after, 'htmlagg') })) });
    const rt9 = (rel) => { let t = null; try { t = fs.readFileSync(root + '/' + rel, 'utf8'); } catch { return null; }
      return rel === 'tests/exp-w285d-obscompare.mjs' ? t.replace(/HS\.writeHtmlStaged\(HTML, html0, html1, L\.REGION\)\.view/, '(fs.writeFileSync(HTML, html1), HTML)') : t; };
    const q9 = htmlTailAudit({ root, readText: rt9 });
    const q10 = htmlTailAudit({ root, steps: REGEN_STEPS.filter((z) => z.key !== 'htmlagg') });
    const has = (arr, re) => (arr || []).some((z) => re.test(z));
    res.q = { now: { ok: Q0.ok, writers: Q0.writers, reads: Q0.reads, tailBacklog: Q0.tailBacklog.length, declaredRegionReads: Q0.declaredRegionReads, beforeAlways: Q0.beforeAlways.length,
      aggregator: Q0.aggregator && Q0.aggregator.steps },
      q8: has(q8.aggMissing, /^bh90$/), q9: has(q9.directWrite, /^obscompare\(直書き/), q10: !!q10.aggregator && q10.aggregator.bad.some((z) => /集約段が 0 段/.test(z)),
      q1: has(q1.writerUnordered, /assessed\|samplestatus|samplestatus\|assessed|obscompare\|assessed|assessed\|obscompare/), q2: has(q2.undeclared, /^obscompare\(/),
      q3: q3.cycles.some((k) => k === 'samplestatus' || k === 'families'), q4: has(q4.scopeReadsRegion, /^families→sample-status$/),
      q5: has(q5.afterMissing, /^d68three\?obscompare/), q6: has(q6.scopeReadsRegion, /^pn1→obs-compare$/), q6b: has(q6b.staleRegionDecl, /^pn1→obs-compare$/) && !has(q6b.scopeReadsRegion, /^pn1→/), q7: has(q7.regionMissing, /^samplestatus:sample-status\(html/) };
    res.q.ok = Q0.ok && ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q6b', 'q7', 'q8', 'q9', 'q10'].every((k) => res.q[k] === true);
  }
  // (s) 第310便c(R224): 同じ md を書く 2 段(kf0ledger-old → kf0ledger)の順 —— touches を含めた書き手の全順序
  res.s = touchOrderProbe();
  // (r) 第288便f(原仮定者の裁定(第78報)AN90): 一時出力の集約 —— 中断 → 再開で html が 1 回だけ書かれる(htmlAggregateProbe)
  res.r = await htmlAggregateProbe({ root, tmpDir: o.tmpDir + '/r' });
  // (t) 第323便b(R276): 順序だけの依存の型・gate の速い判定(stub の鎖)・--gate の行だけの判定(o.html を渡したとき —— regen-chain --self-test)
  res.t323 = await w323bChainProbe({ root, tmpDir: o.tmpDir ? o.tmpDir + '/t323' : null, plan: o.html ? o.plan : null, html: o.html });
  res.ok = Object.values(res).filter((z) => z && typeof z === 'object').every((z) => z.ok !== false);
  return res;
}

/**
 * 第288便f(原仮定者の裁定(第78報)AN90)の自己試験 (r) —— 一時出力の集約(QA lint.chainAggregate も同じ関数を呼ぶ)。
 * (r) 第288便f(原仮定者の裁定(第78報)AN90): **一時出力の集約 —— 中断 → 再開で html が 1 回だけ書かれる**(stub の鎖を実際に bash で回す)。
 *     書く段 2 つ(w1 → w2 —— 領域 obs-compare・sample-status を tests/lib-w288f-htmlstage.mjs の書き口で書く)と集約段 agg
 *     (tools/regen-html-aggregate.mjs)。回 1: w2 が rc 1 で止まる → html は 1 字も変わらない(w1 の断片だけが置き場にある)。
 *     回 2(同じ REGEN_LOG で再開): w1 は済み・w2 と agg が走る → html が 1 回だけ書かれ(aggregate.log の written 1 行)両方の領域が新しい。
 *     回 3(もう一度): 全段が済み → html は変わらない。加えて (r4) 別の html で作った断片(baseSha256 が違う)は集約が拒否し(rc 1)html を書かない・
 *     (r5) 領域の外を書き換える書き込みは書き口が投げる・(r6) 変数が無いと従来どおり直に書く(同じ本文)。
 * @param {{root:string, tmpDir:string}} o tmpDir は一時ディレクトリ(中に stub の鎖を置く)
 */
export async function htmlAggregateProbe(o) {
  const root = String(o.root).replace(/\/$/, '');
  fs.mkdirSync(o.tmpDir, { recursive: true });
  {
    const cp = await import('node:child_process');
    const tmp = o.tmpDir;
    fs.mkdirSync(tmp + '/cnt', { recursive: true });
    const libUrl = 'file://' + root + '/tests/lib-w288f-htmlstage.mjs';
    const page0 = '<html><script>\nconst A=0;\n// >>> w275a-generated: obs-compare\nconst OC=0;\n// <<< w275a-generated: obs-compare\nconst B=1;\n'
      + '// >>> w275a-generated: sample-status\nconst SS=0;\n// <<< w275a-generated: sample-status\n</script></html>\n';
    fs.writeFileSync(tmp + '/page.html', page0);
    fs.writeFileSync(tmp + '/s.mjs', [
      "import fs from 'node:fs';",
      "const HS = await import(" + JSON.stringify(libUrl) + ");",
      "const k = process.argv[2], region = process.argv[3], v = process.argv[4]; fs.appendFileSync('cnt/' + k, 'x\\n');",
      "if (fs.existsSync('fail-' + k)) process.exit(1);",
      "const HTML = 'page.html';",
      "const prev = HS.readHtmlStaged(HTML, region);",
      "const a = prev.indexOf(HS.stageBegin(region)), b = prev.indexOf(HS.stageEnd(region));",
      "const next = prev.slice(0, a) + HS.stageBegin(region) + '\\n' + v + '\\n' + prev.slice(b);",
      "HS.writeHtmlStaged(HTML, prev, next, region);",
      "fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/' + k + '.json', JSON.stringify({ meta: {}, v }));",
    ].join('\n'));
    const table = () => [
      { key: 'w1', cmd: 'node s.mjs w1 obs-compare "const OC=1;"', outs: ['out/w1.json'], after: [], role: 'current', sec: 1, htmlInput: 'none' },
      { key: 'w2', cmd: 'node s.mjs w2 sample-status "const SS=2;"', outs: ['out/w2.json'], after: ['w1'], role: 'current', sec: 1, htmlInput: 'none' },
      { key: 'agg', cmd: 'node ' + root + '/tools/regen-html-aggregate.mjs --html page.html', outs: [], after: ['w2'], role: 'current', sec: 1, htmlInput: 'whole',
        alwaysRun: true, exclusive: true, htmlAggregate: true }];
    const env = Object.assign({}, process.env, { REGEN_ROOT: tmp, REGEN_LOG: tmp + '/log', REGEN_TOOL: root + '/tools/regen-chain.mjs', REGEN_HTML: 'page.html', REGEN_ENV_BROWSER: '0' });
    delete env.REGEN_HTML_STAGE;
    const cnt = (k) => { try { return fs.readFileSync(tmp + '/cnt/' + k, 'utf8').split('\n').filter(Boolean).length; } catch { return 0; } };
    const shaT = (t) => crypto.createHash('sha256').update(t).digest('hex');
    const htmlSha = () => shaT(fs.readFileSync(tmp + '/page.html', 'utf8'));
    const aggLog = () => { try { return fs.readFileSync(tmp + '/log/html/aggregate.log', 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)); } catch { return []; } };
    const runOnce = (name) => {
      const stub = table();
      const sd = tableDeps({ steps: stub });
      const ch = buildChain({ steps: stub.map((z) => ({ key: z.key, status: 'regen' })) }, { steps: stub, deps: sd });
      fs.writeFileSync(tmp + '/' + name + '.sh', chainShell(ch, { lanes: 2 }));
      const before = { w1: cnt('w1'), w2: cnt('w2') };
      const r = cp.spawnSync('bash', [tmp + '/' + name + '.sh'], { encoding: 'utf8', env, cwd: tmp });
      return { rc: r.status, ran: ['w1', 'w2'].filter((k) => cnt(k) > before[k]), sha: htmlSha(), written: aggLog().filter((z) => z.written).length };
    };
    const sha0 = htmlSha();
    fs.writeFileSync(tmp + '/fail-w2', '1');
    const R1 = runOnce('r1');
    const frag1 = fs.existsSync(tmp + '/log/html/obs-compare.frag.json');
    fs.rmSync(tmp + '/fail-w2');
    const R2 = runOnce('r2');
    const html2 = fs.readFileSync(tmp + '/page.html', 'utf8');
    const R3 = runOnce('r3');
    const want = page0.replace('const OC=0;', 'const OC=1;').replace('const SS=0;', 'const SS=2;');
    // (r4) 別の html で作った断片は拒否(何も書かない)
    const H = await import('./lib-w288f-htmlstage.mjs');
    const d4 = tmp + '/r4'; fs.mkdirSync(d4, { recursive: true });
    fs.writeFileSync(d4 + '/page.html', page0);
    const other = page0.replace('const A=0;', 'const A=9;');
    const on = other.replace('const OC=0;', 'const OC=5;');
    fs.writeFileSync(d4 + '/obs-compare.frag.json', JSON.stringify({ version: H.HTML_STAGE_VERSION, region: 'obs-compare', baseSha256: shaT(other), nextSha256: shaT(on),
      body: on.slice(on.indexOf(H.stageBegin('obs-compare')), on.indexOf(H.stageEnd('obs-compare')) + H.stageEnd('obs-compare').length) }));
    const r4 = cp.spawnSync(process.execPath, [root + '/tools/regen-html-aggregate.mjs', '--html', d4 + '/page.html', '--stage', d4], { encoding: 'utf8', env });
    const r4ok = r4.status === 1 && fs.readFileSync(d4 + '/page.html', 'utf8') === page0;
    // (r5) 領域の外を書き換える書き込みは投げる
    let r5ok = false;
    try { H.writeHtmlStaged(d4 + '/page.html', page0, page0.replace('const B=1;', 'const B=7;').replace('const SS=0;', 'const SS=3;'), 'sample-status', { REGEN_HTML_STAGE: d4 + '/s5' }); }
    catch (e) { r5ok = /領域 sample-status の外/.test(String(e.message || e)); }
    // (r6) 変数が無ければ直に書く
    const p6 = d4 + '/p6.html'; fs.writeFileSync(p6, page0);
    const n6 = page0.replace('const OC=0;', 'const OC=6;');
    const w6 = H.writeHtmlStaged(p6, H.readHtmlStaged(p6, 'obs-compare', { env: {} }), n6, 'obs-compare', {});
    const r6ok = w6.staged === false && fs.readFileSync(p6, 'utf8') === n6;
    return { runs: { r1: R1, r2: R2, r3: R3 }, frag1, r4: r4ok, r5: r5ok, r6: r6ok,
      ok: R1.rc !== 0 && R1.sha === sha0 && frag1 && JSON.stringify(R1.ran) === '["w1","w2"]' && R1.written === 0
        && R2.rc === 0 && JSON.stringify(R2.ran) === '["w2"]' && R2.written === 1 && html2 === want && R2.sha === shaT(want)
        && R3.rc === 0 && R3.ran.length === 0 && R3.written === 1 && R3.sha === R2.sha && r4ok && r5ok && r6ok };
  }
}

export default { QUICK_LONG_VERSION, QUICK_LONG_ROSTER, quickLongRows, NSLOCK_SHADOW_VERSION, NSLOCK_SHADOW_FILE, nslockShadowOfLog, nslockShadowText, an516Streak, nslockShadowProbe, fastgateRecordProbe324c,
  REGEN_TABLE_VERSION, REGEN_STEPS, STATIC_READ_DECL, harnessReads, staticAfterAudit, stampedDeclDrift, VOLATILE_DECL, volatileDeclFp, W285F_AFTER_SAMPLESTATUS, htmlWholeSteps, samplestatusUpstream, an43Probe, EXTERNAL_VOLATILE, V_CALAUDIT_META, STABLE_COMPANIONS, companionsOf,
  volatilePathsOf, volatileDeclared, stepsByOut, alwaysRunOuts, historyOuts, planRegen,
  writesOf, writersMap, afterClosure, tableDeps, tableDepsAudit, checkOrder, buildChain, chainSequence, laneSplit, chainShell, an29Probe,
  codeFilesOf, chainContracts, CHAIN_CONTRACT_VERSION, chainPriority, simulateReadyQueue, waveMakespan, checkTimeline, parseTimeline,
  W282_ORDER_FIXTURE, W283E_ADDED_AFTER, regenChainSelfTest, touchWritersAudit, touchOrderProbe,
  CHAIN_CONTRACT_HISTORY, SEMANTIC_RUN_META, HTML_TARGET, htmlGenBegin, htmlGenEnd, legacyChainContracts, htmlReadOf, HTML_READ_SCAN_SKIP, stripHtmlRegions,
  depClosures, chainInputSpecs, semanticSha, inputDigest, HTML_REGION_READ_DECL, htmlTailAudit, htmlAggregateProbe,
  // 第311便c(R228)
  READY_QUEUE_RULE, READY_QUEUE_RULE_HISTORY, RESERVE_BEFORE_ALPHA, reserveAlphaFixture313, reserveAlphaProbe313, readyPick, calibrateSec, laneReview311, REGEN_SEC_FILE, REGEN_SEC_VERSION, REGEN_SEC, readyQueueFixture311, readyQueueProbe311,
  CALIBRATE_RULE, RESUME_CHECK_MAX_SEC, timelineRuns, calibrateProbe312, V_H4_SHADOW, SCOPE_ALL_VERSION, scopeAllReasons312,
  // 第323便b(R276)
  AFTER_KIND_VERSION, afterDepKinds, isOrderOnlyDep, afterKindCounts, w323bChainProbe };
// ==== 第329便c の塊(ここから)====
// ---- 第329便c(原仮定者の回答(2026-11-05 —— AN554 = A)・統括の検証項目 R306): **名指しの 6 段のうち条件で選べる段の宣言**(第327便c の表 4 —— 器の中の文字列の式で全本から選ぶ段)。
//   条件で選ぶ段(CONDSELECT_329C): 器の REGEN_SCOPE に presets "all"(選べないときの戻り先)+ presetsWhere(条件・読んだ欄・名指し・全本の数・器の選ぶ式 —— 刻印の道具の選択器
//   tests/lib-w281a-scope.mjs の selectPresets329c が評価し、選ばれた本 ∪ 名指しの本だけを領域 hash に刻む・評価が不明なら all)。harnessReads = 器の本文で内蔵の本の表を読む行の全部
//   (注釈は除く・空白は 1 つに —— 器が新しい読みを足したら QA lint.condSelect329c が名指しで落とす〔宣言を見直す〕)。recorded = 器が正本に書く「選んだ本」(選択器の結果と照合)。
//   all のまま残す段(CONDSELECT_KEEP_ALL_329C): 第319便c の KEEP_ALL_319C の 4 段(理由は第329便c の測り直し)。
export const CONDSELECT_VERSION_329C = 'w329c-condselect-1';
export const CONDSELECT_329C = Object.freeze([
  Object.freeze({ key: 'pn1', harness: 'tests/exp-w285b-pn1.mjs', out: 'tests/out/pn1-w285b.json', recorded: 'G.rows の id(基点の html にもある本)と G.scope の本の数',
    harnessReads: Object.freeze([
      'window.__w285bCopy = (id, kFrame0) => { const p = JSON.parse(JSON.stringify(HP.allPresets().find((q) => q.id === id)));',   // (E) の名指しの 12 本(named)
      'sig(id){ return presetSig(HP.allPresets().find((q)=>q.id===id)); },',   // (G) の選ばれた本の署名
      'mode(id){ const p=HP.allPresets().find((q)=>q.id===id); const g=geoModeOf(p.physics||{}); return { core:g.core, pn1:g.pn1||null, geoPN:g.geoPN, kFrame:g.kFrame }; },',   // (G) の選ばれた本の型
      "const ids = HN.evalExpr('HP.allPresets().filter((p)=>{ const g=(p.physics||{}).geoPN; return g>0 && g<3; }).map((p)=>p.id)'),",   // 条件(harnessExpr)
      "baseIds = new Set(HB.evalExpr('HP.allPresets().map((p)=>p.id)'));",   // 基点の html(git の写し —— 今の html ではない)
      "Gb.nAll = HN.evalExpr('HP.allPresets().length');",   // 全本の数(countAll)
    ]) }),
  Object.freeze({ key: 'refit-297a', harness: 'tests/exp-w297a-refit.mjs', out: 'tests/out/refit-w297a.json', recorded: 'declared.books の id(条件で選んだ本の全部)',
    harnessReads: Object.freeze([
      "const BUILTIN = vm.runInThisContext('BUILTIN_PRESETS');",   // 表の値(下の 3 行が読む)
      "const presetOf = (id) => { const p = BUILTIN.find((q) => q.id === id); if (!p) throw new Error('no preset ' + id); return clone(p); };",   // 名指しの本(named)
      'const DECL = BUILTIN.filter((p) => ((p.physics || {}).geoPN || 0) >= 2).map((p) => ({ id: p.id, emoji: p.emoji, geoPN: p.physics.geoPN,',   // 条件(harnessExpr)
      'const bp = BUILTIN.find((q) => q.id === GAL_ID), keep = bp.physics.lambdaPN;',   // 名指しの本 galaxyGeo2(named)
    ]) }),
]);
export const CONDSELECT_KEEP_ALL_329C = Object.freeze([
  Object.freeze({ key: 'pnsource286', why: '条件(scaleExp のある本)の行に加えて、内蔵の全本の 1/32 歩のビット比較と署名(HP.allPresets().map(id))—— 全本を読むのが器の目的' }),
  Object.freeze({ key: 'pnsources291', why: 'for (const p of HP.allPresets()) で内蔵の全本を読み込んで進める —— 全本を読むのが器の目的' }),
  Object.freeze({ key: 'eihdiag287', why: '較正走行の器 tests/exp-w249b-calaudit.mjs の関数の本文を html の中で評価する —— 選ぶ式が別の器の中にあり、器の外の宣言と照合できない(13 s)' }),
  Object.freeze({ key: 'tpsign', why: '較正走行の器を子プロセス(--only)で走らせる —— 選ぶ式が子の中にあり、器の外の宣言と照合できない(6 s)' }),
]);
// ==== 第329便c の塊(ここまで)====
// ==== 第345便e の塊(ここから)====
// ---- 第345便e(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R396): **ブラウザで測る段の判定と、実行系の宣言を作り直しの計画に乗せる**
//   ・`browserStageOf345e`: 段の cmd が名指す器(tests/*.mjs・tools/*.mjs)から、import(静的 `from './x.mjs'`・`from '../tests/x.mjs'`・動的 `import('./x.mjs')`)と
//     子プロセス(spawn・execFile・fork を持つ本文の `path.join(…, 'tests', 'x.mjs')`・'tests/x.mjs' の名指し)を辿り、どこかの本文(注釈は除く)が
//     playwright / playwright-core を import するか(`PW_RE_345E`)で**ブラウザで測る段**を判定する(機械で —— 段の行の `node: true` の宣言は照らし合わせに使うだけ)。
//     Node の vm(loadHtmlHeadless)だけの段はブラウザの段ではない(Node の版でも数学関数は違い得るが、本便の対象はブラウザ)。自己試験の stub は段の `browser`(真偽)で直に与える。
//   ・`engineEdges345e`: 段 engine-345b(実行系の記録 —— 常時の段)が表に在るときだけ、ブラウザの段(engine-345b 自身を除く)→ engine-345b の**順序の辺**を返す。
//     tableDeps には入れない(上流の書くファイルを読まない —— 依存の閉包で鎖に引き込まない・入力にしない)。buildChain の波と段の DEP(鎖の中に在るときだけ)と
//     checkOrder の順序の照合にだけ使う(engine-345b が rc ≠ 0 なら、その後のブラウザの段は始まらない)。
//   ・実行系の宣言(tests/data-w345-engine.json —— 枝 b が作る)が**在るときだけ**: ブラウザの段の済み印の契約の入力に `json:<宣言>` を足し(`chainInputSpecs`)、
//     計画(`planRegen` —— 鎖の --gate も同じ)で、段の刻印の台帳 tests/data-w345e-enginestamp.json の宣言の hash(意味的出力 —— semanticSha)が今の宣言と違う(か段が台帳に無い)
//     ブラウザの段を regen にする(理由の種類 engine —— html の指紋が同じでも再利用しない)。宣言が無ければ今までどおり。
//   ・台帳は鎖の後に `node tools/regen-chain.mjs --engine-stamp <REGEN_LOG>` で書く(済み印が run/manual で、入力の行の宣言の hash が今の宣言と同じブラウザの段だけ)。
//   ・済み印の契約の版(CHAIN_CONTRACT_VERSION)は上げない(契約の形 —— 静的な部分 + 入力の行 —— は同じ。宣言が在るときにブラウザの段の入力の行が 1 本増えるだけ)。
export const BROWSER_STAGE_VERSION_345E = 'w345e-browserstage-1';
export const ENGINE_DECL_FILE_345E = 'tests/data-w345-engine.json';
export const ENGINE_STAGE_KEY_345E = 'engine-345b';
export const ENGINE_STAMP_FILE_345E = 'tests/data-w345e-enginestamp.json';
export const ENGINE_STAMP_VERSION_345E = 'w345e-enginestamp-1';
export const BROWSER_LIST_FILE_345E = 'tests/data-w345e-browserstages.json';
// 読み込みの呼び(import('playwright')・require / createRequire の req('playwright-core') —— 名前は問わない)・静的 import・chromium.launch(
export const PW_RE_345E = /\b[A-Za-z_$][\w$]*\(\s*['"]playwright(?:-core)?['"]\s*\)|\bfrom\s+['"]playwright(?:-core)?['"]|\bchromium\.launch\s*\(/;
/** 辿らない module: 再生成表と刻印の道具(段の器が刻印に読むだけ —— 自分の自己試験の文字列に playwright の名がある)・QA の本体(段の器が文の中で名指すだけ)。 */
export const BROWSER_SCAN_SKIP_345E = ['tests/lib-w281a-regentable.mjs', 'tests/lib-w281a-scope.mjs', 'tests/qa.mjs', 'tests/perf.mjs'];
const CHILD_RE_345E = /\b(?:spawn|spawnSync|execFile|execFileSync|fork)\s*\(/;
/** 本文(注釈は除いた)から辿る module・子プロセスの器の相対パス(リポジトリの根から)。 */
export function moduleRefs345e(text, rel) {
  const dir = rel.slice(0, rel.lastIndexOf('/') + 1);
  const norm = (p) => { const out = []; for (const s of p.split('/')) { if (s === '..') out.pop(); else if (s !== '.' && s !== '') out.push(s); } return out.join('/'); };
  const refs = new Set();
  for (const m of text.matchAll(/\bfrom\s+'(\.{1,2}\/[A-Za-z0-9_./-]+\.mjs)'/g)) refs.add(norm(dir + m[1]));
  for (const m of text.matchAll(/\bimport\(\s*'(\.{1,2}\/[A-Za-z0-9_./-]+\.mjs)'\s*\)/g)) refs.add(norm(dir + m[1]));
  if (CHILD_RE_345E.test(text)) for (const m of text.matchAll(/'(tests|tools)',\s*'([A-Za-z0-9_.-]+\.mjs)'/g)) refs.add(m[1] + '/' + m[2]);
  refs.delete(rel);
  return [...refs].filter((r) => /^(tests|tools)\/[A-Za-z0-9_.-]+\.mjs$/.test(r) && !BROWSER_SCAN_SKIP_345E.includes(r)).sort();
}
const browserMemo345e = new Map();
/**
 * 段がブラウザで測るか(機械で)。
 * @param {object} st 段(stub は st.browser で直に)
 * @param {{root?:string, readText?:Function}} o
 * @returns {{browser:boolean, via:string[], why:string}}
 */
export function browserStageOf345e(st, o) {
  const opt = o || {};
  if (typeof st.browser === 'boolean') return { browser: st.browser, via: [], why: 'stub(browser)' };
  const root = opt.root ? String(opt.root).replace(/\/$/, '') : null;
  const rt = opt.readText || ((rel) => { try { return fs.readFileSync(root + '/' + rel, 'utf8'); } catch { return null; } });
  if (!root && !opt.readText) return { browser: false, via: [], why: '本文を引けない(stub)' };
  const memoKey = (opt.readText ? '(readText)' : root) + '|' + st.cmd;
  if (!opt.readText && browserMemo345e.has(memoKey)) return browserMemo345e.get(memoKey);
  const parent = new Map();
  const queue = [];
  for (const h of new Set(String(st.cmd || '').match(/(?:tests|tools)\/[A-Za-z0-9_.-]+\.mjs/g) || [])) { parent.set(h, null); queue.push(h); }
  let hit = null, nRead = 0;
  while (queue.length && !hit) {
    const rel = queue.shift();
    const t = rt(rel);
    if (t === null) continue;
    nRead++;
    const u = stripComments(t);
    if (PW_RE_345E.test(u)) { hit = rel; break; }
    for (const r of moduleRefs345e(u, rel)) if (!parent.has(r)) { parent.set(r, rel); queue.push(r); }
  }
  let res;
  if (hit) { const via = []; for (let x = hit; x; x = parent.get(x)) via.unshift(x); res = { browser: true, via, why: 'playwright を import: ' + via.join(' → ') }; }
  else res = { browser: false, via: [], why: nRead ? '辿った ' + parent.size + ' 本に playwright の import が無い' : '器の本文を引けない' };
  if (!opt.readText) browserMemo345e.set(memoKey, res);
  return res;
}
/**
 * 現行の段(履歴・鎖の外を除く)のブラウザの判定の一覧と、ブラウザの段の実測秒の和・4 レーンの見積り。
 * @param {{root?:string, steps?:Array, readText?:Function, lanes?:number}} o
 */
export function browserStages345e(o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const rows = [];
  for (const st of steps) {
    if (st.role === 'history' || st.outside) continue;
    const r = browserStageOf345e(st, opt);
    rows.push({ key: st.key, browser: r.browser, sec: Number(st.sec) || 0, declaredNode: st.node === true, via: r.via, why: r.why,
      alwaysRun: !!st.alwaysRun });
  }
  const br = rows.filter((r) => r.browser);
  const lanes = opt.lanes || 4;
  const secSum = br.reduce((a, r) => a + r.sec, 0);
  const secMax = br.reduce((a, r) => Math.max(a, r.sec), 0);
  // 4 レーンの見積り: ブラウザの段だけを鎖に入れた模擬(依存は表の after ∪ meta の入力の書き手 —— 鎖の中の段だけ)
  let makespan = null;
  try {
    const keys = new Set(br.map((r) => r.key));
    const deps = tableDeps({ root: opt.root, steps });
    const by = new Map(steps.map((z) => [z.key, z]));
    const srows = {};
    for (const k of keys) srows[k] = { key: k, sec: by.get(k).sec || 0, deps: [...(deps.get(k) || [])].filter((d) => keys.has(d)), writes: writesOf(by.get(k)),
      workers: by.get(k).exclusive ? 'all' : Math.max(1, by.get(k).workers || 1) };
    const sim = simulateReadyQueue({ steps: srows }, { lanes });
    makespan = sim && Number.isFinite(sim.makespan) ? sim.makespan : null;
  } catch { makespan = null; }
  return { version: BROWSER_STAGE_VERSION_345E, count: { all: rows.length, browser: br.length, node: rows.length - br.length },
    secSum, secMax, lanes, lowerBound: Math.max(secSum / lanes, secMax), makespan,
    mismatch: { browserButNode: br.filter((r) => r.declaredNode).map((r) => r.key), notBrowserNotNode: rows.filter((r) => !r.browser && !r.declaredNode).map((r) => r.key) },
    rows };
}
/** ブラウザの一覧の正本(tests/data-w345e-browserstages.json)の形 —— 段の名と秒と経路(時刻を持たない —— 同じ表なら同じバイト)。 */
export function browserListDoc345e(o) {
  const b = browserStages345e(o);
  return { version: b.version, note: '第345便e: 再生成表の段のうちブラウザで測る段(器と import・子プロセスの閉包が playwright を import する段)。'
    + 'node tools/regen-plan.mjs --browser-stages --write で作り直す(--check で今の表と照合)。sec は表の実測秒(tests/data-w311c-regensec.json の較正を含む)',
    count: b.count, secSum: b.secSum, secMax: b.secMax, lanes: b.lanes, lowerBound: Math.round(b.lowerBound), makespan: b.makespan === null ? null : Math.round(b.makespan),
    mismatch: b.mismatch, stages: b.rows.filter((r) => r.browser).map((r) => ({ key: r.key, sec: r.sec, via: r.via })) };
}
/**
 * ブラウザの段 → engine-345b の順序の辺(engine-345b が表の現行の段に在るときだけ)。
 * @returns {Map<string,string[]>}
 */
export function engineEdges345e(o) {
  const opt = o || {};
  const steps = opt.steps || REGEN_STEPS;
  const res = new Map();
  if (opt.engineEdges === false) return res;
  const eng = steps.find((z) => z.key === ENGINE_STAGE_KEY_345E && z.role !== 'history');
  if (!eng) return res;
  for (const st of steps) {
    if (st.role === 'history' || st.outside || st.key === ENGINE_STAGE_KEY_345E) continue;
    if (browserStageOf345e(st, opt).browser) res.set(st.key, [ENGINE_STAGE_KEY_345E]);
  }
  return res;
}
/** tableDeps に順序の辺を足した写し(buildChain の波・checkOrder の順序の照合用 —— 引き込みと入力には使わない)。 */
export function withEngineEdges345e(deps, edges) {
  const out = new Map();
  for (const [k, s] of deps) out.set(k, new Set(s));
  for (const [k, ups] of (edges || new Map())) if (out.has(k)) for (const u of ups) if (out.has(u)) out.get(k).add(u);
  return out;
}
/** 実行系の宣言の hash(意味的出力 —— 無ければ null)。 */
export function engineDeclSha345e(root, file) {
  const f = file || ENGINE_DECL_FILE_345E;
  const r = String(root).replace(/\/$/, '');
  if (!fs.existsSync(r + '/' + f)) return null;
  return semanticSha(r + '/' + f, f);
}
/** 段の刻印の台帳(無ければ空)。 */
export function readEngineStamp345e(root) {
  try { const J = JSON.parse(fs.readFileSync(String(root).replace(/\/$/, '') + '/' + ENGINE_STAMP_FILE_345E, 'utf8')); return J && J.version === ENGINE_STAMP_VERSION_345E && J.stages ? J : { version: ENGINE_STAMP_VERSION_345E, decl: ENGINE_DECL_FILE_345E, stages: {} }; }
  catch { return { version: ENGINE_STAMP_VERSION_345E, decl: ENGINE_DECL_FILE_345E, stages: {} }; }
}
/**
 * 計画(planRegen)の段ごとの判定: 宣言が在り、ブラウザの段で、台帳の宣言の hash が今と違う(か無い)→ { why, cause }。それ以外 → null。
 * @param {{root:string, steps?:Array, off?:boolean, declSha?:string|null, stamp?:object, readText?:Function}} o
 */
export function engineWhyFactory345e(o) {
  const opt = o || {};
  if (opt.off) return () => null;
  let declSha, stamp;
  const init = () => {
    if (declSha !== undefined) return;
    declSha = opt.declSha !== undefined ? opt.declSha : engineDeclSha345e(opt.root);
    stamp = opt.stamp || (declSha ? readEngineStamp345e(opt.root) : null);
  };
  return (st) => {
    if (st.role === 'history' || st.key === ENGINE_STAGE_KEY_345E) return null;
    init();
    if (!declSha) return null;
    if (!browserStageOf345e(st, { root: opt.root, readText: opt.readText }).browser) return null;
    const got = stamp && stamp.stages && stamp.stages[st.key] ? stamp.stages[st.key].decl : null;
    if (got === declSha) return null;
    return { why: '実行系の宣言 ' + ENGINE_DECL_FILE_345E + ' が' + (got ? '台帳の刻印と違う' : '台帳に無い') + '(ブラウザで測る段 —— html の指紋が同じでも作り直す・第345便e)',
      cause: '実行系の宣言(engine): ' + ENGINE_DECL_FILE_345E + (got ? '(刻印 ' + String(got).slice(0, 16) + ' → ' + String(declSha).slice(0, 16) + ')' : '(刻印なし)') };
  };
}
/**
 * 鎖の後に台帳を書く: 済み印が run/manual で、入力の行 `in json:<宣言> <v>` が今の宣言の hash と同じブラウザの段に刻む。
 * @param {{root:string, logDir:string, steps?:Array, write?:boolean, at?:string}} o
 */
export function engineStampFromLog345e(o) {
  const root = String(o.root).replace(/\/$/, '');
  const steps = o.steps || REGEN_STEPS;
  const declSha = engineDeclSha345e(root);
  if (!declSha) return { ok: false, why: '実行系の宣言が無い(' + ENGINE_DECL_FILE_345E + ')', stamped: [], skipped: [] };
  const doc = readEngineStamp345e(root);
  const stamped = [], skipped = [];
  for (const st of steps) {
    if (st.role === 'history' || st.outside || st.key === ENGINE_STAGE_KEY_345E) continue;
    if (!browserStageOf345e(st, { root }).browser) continue;
    let t = null;
    try { t = fs.readFileSync(String(o.logDir).replace(/\/$/, '') + '/done/' + st.key + '.done', 'utf8').split('\n'); } catch { t = null; }
    if (!t) { skipped.push({ key: st.key, why: '済み印が無い' }); continue; }
    if (!/^(run|manual)\b/.test(t[0])) { skipped.push({ key: st.key, why: '走っていない(' + String(t[0]).split(' ')[0] + ')' }); continue; }
    const line = t.find((z) => z.startsWith('in json:' + ENGINE_DECL_FILE_345E + ' '));
    const v = line ? line.slice(('in json:' + ENGINE_DECL_FILE_345E + ' ').length).trim() : null;
    if (v !== declSha) { skipped.push({ key: st.key, why: v ? '走ったときの宣言が今と違う' : '入力の行に宣言が無い' }); continue; }
    doc.stages[st.key] = { decl: declSha, at: o.at || String(t[0]).split(' ').slice(-1)[0] };
    stamped.push(st.key);
  }
  const sorted = {}; for (const k of Object.keys(doc.stages).sort()) sorted[k] = doc.stages[k];
  doc.stages = sorted;
  if (o.write !== false && stamped.length) fs.writeFileSync(root + '/' + ENGINE_STAMP_FILE_345E, JSON.stringify(doc, null, 1) + '\n');
  return { ok: true, declSha, stamped, skipped, doc };
}
/**
 * 自己試験(一時の root —— 正本は書き換えない): (a) 判定(playwright の import・動的 import・子プロセス・vm だけ・注釈の中の言及)/(b) 宣言の在る・無い・変わったときの計画の差/
 * (c) 順序の辺(engine-345b が在るときだけ・buildChain の DEP と checkOrder)/(d) 契約の入力の行/(e) 台帳の刻み/(f) 変異(判定の正規表現を外すと落ちる)。
 * @param {{tmpDir:string}} o
 */
export function regenEngineInputProbe345e(o) {
  const tmp = String(o.tmpDir).replace(/\/$/, '');
  const out = {};
  const PW = 'play' + 'wright';   // 本文に名を直に書かない(この lib を辿る走査に掛からない形 —— 走査はこの lib を辿らないが二重に)
  const files = {
    'tests/exp-a.mjs': "import { x } from './lib-a.mjs';\nconsole.log(x);\n",
    'tests/lib-a.mjs': "export const x = 1;\nexport async function go() { const { chromium } = await import('" + PW + "'); return chromium; }\n",
    'tests/exp-b.mjs': "import { loadHtmlHeadless } from './lib-b.mjs';\n// import('" + PW + "') は注釈の中\nconsole.log('" + PW + " が無い');\n",
    'tests/lib-b.mjs': "import vm from 'node:vm';\nexport const loadHtmlHeadless = () => vm;\n",
    'tests/exp-c.mjs': "import { spawnSync } from 'node:child_process';\nimport path from 'node:path';\nspawnSync(process.execPath, [path.join('.', 'tests', 'exp-d.mjs')]);\n",
    'tests/exp-d.mjs': "import { chromium } from '" + PW + "-core';\n",
    'tests/exp-e.mjs': "import path from 'node:path';\nconst p = path.join('.', 'tests', 'exp-d.mjs');\n",   // 子プロセスを起こさない本文の名指しは辿らない
    'tests/exp-f.mjs': "import { createRequire } from 'node:module';\nconst req = createRequire(import.meta.url);\nconst b = await req('" + PW + "').chromium;\n",
    'tools/eng.mjs': "const { chromium } = await import('" + PW + "');\n",
  };
  for (const [f, t] of Object.entries(files)) { fs.mkdirSync(tmp + '/' + f.slice(0, f.lastIndexOf('/')), { recursive: true }); fs.writeFileSync(tmp + '/' + f, t); }
  const mk = (key, cmd, extra) => Object.assign({ key, cmd, outs: ['tests/out/' + key + '.json'], sec: 10, after: [], env: {}, role: 'current', alwaysRun: false, volatilePaths: {} }, extra || {});
  const steps = [mk('sa', 'node tests/exp-a.mjs'), mk('sb', 'node tests/exp-b.mjs'), mk('sc', 'node tests/exp-c.mjs'), mk('se', 'node tests/exp-e.mjs'), mk('sf', 'node tests/exp-f.mjs')];
  const J = (k) => browserStageOf345e(steps.find((z) => z.key === k), { root: tmp }).browser;
  out.a = { sa: J('sa'), sb: J('sb'), sc: J('sc'), se: J('se'), sf: J('sf') };
  out.a.ok = out.a.sa === true && out.a.sb === false && out.a.sc === true && out.a.se === false && out.a.sf === true;
  // (b) 計画の差(正本の meta を置いて reuse の世界を作る —— 対象は lib、入力なし)
  const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(tmp + '/' + f)).digest('hex');
  fs.mkdirSync(tmp + '/tests/out', { recursive: true });
  for (const st of steps) {
    const h = st.cmd.split(' ')[1];
    fs.writeFileSync(tmp + '/' + st.outs[0], JSON.stringify({ meta: { target: h, targetSha256: sha(h), code: [{ file: h, sha256: sha(h) }], inputs: [] }, v: 1 }));
  }
  const runPlan = () => { const p = planRegen({ root: tmp, steps, html: tmp + '/tests/exp-a.mjs', htmlPhys: false, scopeMigrate: false, physKeys: false, orderOnly: false });
    return Object.fromEntries(p.steps.map((r) => [r.key, r.status])); };
  const p0 = runPlan();
  fs.writeFileSync(tmp + '/' + ENGINE_DECL_FILE_345E, JSON.stringify({ version: 'probe-1', fingerprint: 'aaa', meta: { generatedAt: '2026-01-01T00:00:00Z' } }));
  const p1 = runPlan();
  const r1 = planRegen({ root: tmp, steps, html: tmp + '/tests/exp-a.mjs', htmlPhys: false, scopeMigrate: false, physKeys: false, orderOnly: false });
  const kinds1 = Object.fromEntries(r1.steps.map((r) => [r.key, r.causeKinds]));
  const d1 = engineDeclSha345e(tmp);
  fs.writeFileSync(tmp + '/' + ENGINE_STAMP_FILE_345E, JSON.stringify({ version: ENGINE_STAMP_VERSION_345E, decl: ENGINE_DECL_FILE_345E, stages: { sa: { decl: d1 }, sc: { decl: d1 }, sf: { decl: d1 } } }));
  const p2 = runPlan();
  fs.writeFileSync(tmp + '/' + ENGINE_DECL_FILE_345E, JSON.stringify({ version: 'probe-1', fingerprint: 'aaa', meta: { generatedAt: '2026-02-02T00:00:00Z' } }));   // 時刻だけ —— 意味的出力は同じ
  const p3 = runPlan();
  fs.writeFileSync(tmp + '/' + ENGINE_DECL_FILE_345E, JSON.stringify({ version: 'probe-1', fingerprint: 'bbb', meta: { generatedAt: '2026-02-02T00:00:00Z' } }));
  const p4 = runPlan();
  const off = planRegen({ root: tmp, steps, html: tmp + '/tests/exp-a.mjs', htmlPhys: false, scopeMigrate: false, physKeys: false, orderOnly: false, engineDecl: false });
  const allReuse = (p) => Object.values(p).every((s) => s === 'reuse');
  out.b = { noDecl: p0, declNoStamp: p1, stamped: p2, timeOnly: p3, changed: p4, off: Object.fromEntries(off.steps.map((r) => [r.key, r.status])), kinds: kinds1 };
  out.b.ok = allReuse(p0) && p1.sa === 'regen' && p1.sc === 'regen' && p1.sf === 'regen' && p1.sb === 'reuse' && p1.se === 'reuse' && (kinds1.sa || []).includes('engine')
    && allReuse(p2) && allReuse(p3) && p4.sa === 'regen' && p4.sc === 'regen' && p4.sb === 'reuse' && p4.se === 'reuse' && allReuse(out.b.off);
  // (c) 順序の辺: engine-345b が無い → 辺なし / 在る → sa・sc → engine-345b(sb・se には無い)。鎖の DEP と checkOrder
  const e0 = engineEdges345e({ root: tmp, steps });
  const steps2 = steps.concat([mk(ENGINE_STAGE_KEY_345E, 'node tools/eng.mjs', { alwaysRun: true })]);
  const e1 = engineEdges345e({ root: tmp, steps: steps2 });
  const planAll = { steps: steps2.map((z) => ({ key: z.key, status: z.alwaysRun ? 'always' : 'regen' })) };
  const ch = buildChain(planAll, { root: tmp, steps: steps2 });
  const depOk = (ch.steps.sa.deps || []).includes(ENGINE_STAGE_KEY_345E) && (ch.steps.sc.deps || []).includes(ENGINE_STAGE_KEY_345E) && !(ch.steps.sb.deps || []).includes(ENGINE_STAGE_KEY_345E);
  const waveOk = ch.steps[ENGINE_STAGE_KEY_345E].wave < ch.steps.sa.wave;
  const bad = checkOrder(['sa', ENGINE_STAGE_KEY_345E, 'sb', 'sc'], { root: tmp, steps: steps2 });
  const good = checkOrder([ENGINE_STAGE_KEY_345E, 'sa', 'sb', 'sc'], { root: tmp, steps: steps2 });
  // engine-345b だけ走った鎖は「下流が走っていない」にならない(順序の辺は引き込まない)
  const onlyEng = checkOrder([ENGINE_STAGE_KEY_345E], { root: tmp, steps: steps2 });
  const planEng = { steps: steps2.map((z) => ({ key: z.key, status: z.alwaysRun ? 'always' : 'reuse' })) };
  const chEng = buildChain(planEng, { root: tmp, steps: steps2 });
  out.c = { e0: e0.size, e1: [...e1.keys()].sort(), depOk, waveOk, badOrder: bad.order.length, goodOk: good.ok, onlyEngOk: onlyEng.ok, pulled: Object.keys(chEng.steps).sort() };
  out.c.ok = e0.size === 0 && out.c.e1.join(',') === 'sa,sc,sf' && depOk && waveOk && bad.order.length >= 1 && good.ok && onlyEng.ok && out.c.pulled.join(',') === ENGINE_STAGE_KEY_345E;
  // (d) 契約の入力の行: 宣言が在るときだけブラウザの段に json:<宣言>(engine-345b の書く正本は入力にしない)
  const specsWith = chainInputSpecs(ch.steps, { root: tmp, steps: steps2 });
  const has = (k) => (specsWith.get(k) || []).includes('json:' + ENGINE_DECL_FILE_345E);
  const engOut = (k) => (specsWith.get(k) || []).some((s) => s.indexOf('tests/out/' + ENGINE_STAGE_KEY_345E) >= 0);
  fs.renameSync(tmp + '/' + ENGINE_DECL_FILE_345E, tmp + '/' + ENGINE_DECL_FILE_345E + '.off');
  const specsNo = chainInputSpecs(ch.steps, { root: tmp, steps: steps2 });
  fs.renameSync(tmp + '/' + ENGINE_DECL_FILE_345E + '.off', tmp + '/' + ENGINE_DECL_FILE_345E);
  out.d = { sa: has('sa'), sc: has('sc'), sb: has('sb'), saNoDecl: (specsNo.get('sa') || []).includes('json:' + ENGINE_DECL_FILE_345E), engOut: engOut('sa') || engOut('sc') };
  out.d.ok = out.d.sa && out.d.sc && !out.d.sb && !out.d.saNoDecl && !out.d.engOut;
  // (e) 台帳の刻み(済み印の run と入力の行の宣言の hash —— 今の宣言と同じ段だけ)
  const log = tmp + '/log'; fs.mkdirSync(log + '/done', { recursive: true });
  const d4 = engineDeclSha345e(tmp);
  fs.writeFileSync(log + '/done/sa.done', 'run 3s 2026-11-21T00:00:00Z\ncontract x\nin json:' + ENGINE_DECL_FILE_345E + ' ' + d4 + '\n');
  fs.writeFileSync(log + '/done/sc.done', 'reuse 2026-11-21T00:00:00Z\ncontract x\n');
  fs.writeFileSync(log + '/done/sb.done', 'run 3s 2026-11-21T00:00:00Z\ncontract x\n');
  const st = engineStampFromLog345e({ root: tmp, logDir: log, steps: steps2 });
  const p5 = runPlan();
  out.e = { stamped: st.stamped, skipped: st.skipped.map((z) => z.key + ':' + z.why), after: p5 };
  out.e.ok = st.stamped.join(',') === 'sa' && p5.sa === 'reuse' && p5.sc === 'regen' && p5.sb === 'reuse';
  // (f) 変異: 判定の正規表現が playwright-core を見ないと sc は落ちる(子の器は playwright-core だけ)
  const mut = new RegExp('\\bimport\\(\\s*[\'"]' + PW + '[\'"]\\s*\\)');
  const tx = stripComments(files['tests/exp-d.mjs']);
  out.f = { realHit: PW_RE_345E.test(tx), mutantHit: mut.test(tx) };
  out.f.ok = out.f.realHit === true && out.f.mutantHit === false;
  out.ok = ['a', 'b', 'c', 'd', 'e', 'f'].every((k) => out[k].ok);
  return out;
}
// ==== 第345便e の塊(ここまで)====
