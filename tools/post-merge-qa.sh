#!/usr/bin/env bash
# 第287便f(原仮定者の裁定(第77報)AN70・統括の検証項目 R112): **統合直後の部分 QA**(常設集合)を 1 本で回す。
#
# 統合(worktree の取り込み)の直後、フル QA・再生成の鎖の前に、壊れやすい所を短く一周する。**フル QA の代わりではない**
# (CI が最終裁定者 —— 手元のゲートは CI の代わりにしない)。順序(先に落ちるものを先に):
#   ⓪ 規約の速い判定 tools/conventions-check.mjs(第323便a・原仮定者の指示(2026-11-01)「今後は、すぐに確認可能な規約を先に判定する」・R275 ——
#                c₀ の規約・段の分類・全内蔵の受理・X_k = G_0/c_0² の情報を beta と root〔--no-root で beta だけ〕で数秒)。**NG なら ① 以降を走らせずに終了コード 1**
#                (samplestatus の冪等 --samplestatus は鎖の起動の前に統括が回す —— 統合の直後は生成領域の作り直しが鎖の段にあるので、ここでは見ない)
#   ① 静的受理   tests/qa-preflight.mjs(QA_TARGET=beta/index.html —— tier lint の文と全内蔵の受理・構築・1 歩。Chromium なし・heap の上限 6144 MiB —— 第305便e)
#   ② 接続契約   node tools/regen-chain.mjs --audit と --self-test(再生成表の依存・html を書く段・済み印の契約 —— 枝ごとに足した段の接続)
#                第313便c: と --scope-all --check(presets:"all" の段の理由の一覧が今の器と同じか —— 落ちたら統合で段が増えた・--write で引き直す)
#   ③ 前回失敗項 --failed の id(無ければ tests/out/qa-results-full-beta.json の FAIL の id)を qapart で beta に
#   ③′ 本便の新設ブロック(第288便f・原仮定者の裁定(第78報)AN90): POST_MERGE_WAVE_IDS(既定は本便〔第293便〕の新設・更新 13 本 ——
#                第290便f で第289便の contract 系 6 本から差し替え)を qapart で beta に。
#                名前が qa.mjs の add('<名>' に無ければ末尾一致(add('<接頭>.<名>')で引く・どちらも無い名は「未統合」として数えるだけ(FAIL にしない)。
#                統合直後の常設集合(④)は変えない
#   ④ 常設集合   POST_MERGE_IDS を qapart(tests/exp-w258c-qapart.mjs —— 1 本の Chromium)で beta と root(QA_TARGET=index.html)に。
#                root では beta 線の新設ブロックが SKIP になる(SKIP の数を出す —— PASS に数えない)
#   ⑤ 影響サンプルの短走 --base <基点 html>(リポジトリの中の相対パス —— 例 beta/_w288_base.html)があるとき
#                tests/exp-w258c-bitsame.mjs で全内蔵の 600 步の指紋を比べ、差分 ID を出す(**情報** —— 物理を変える枝は差が出て正しい。
#                予測した差分 ID と照らすのは統括)
#   ⑥ (この器の外)フルゲート: 統合後のフル QA は **QA_CHANGED=0** で回す(第294便d・原仮定者の裁定(第84報)・統括の検証項目 R151 ——
#                変更依存の先行実行はフルの前に同じ試験を一度ずつ走らせるだけ・フルの試験は減らない)。例: QA_CHANGED=0 QA_TARGET=beta/index.html npm test
# 最後に 1 行で出す: `post-merge-qa: ⓪ … ① … ② … ③ … ③′ … ④ beta p/n・root p/n(SKIP s)⑤ … 所要 N s → OK|FAIL`。
#
# 使い方:
#   tools/post-merge-qa.sh [--base beta/_wNNN_base.html] [--failed "id id …"] [--no-root] [--no-preflight] [--wave N] [--all-waves]
#   第337便h(R344): [--resume <前のログの置き場>](① の済み印 $LOG/1-ckpt から続き —— 契約が同じときだけ)・[--base-rev <便の基点>](④ の root に本便で直した鍵を足す ——
#             既定は件名「第<便>便 開始: beta-build」のコミット・POST_MERGE_ROOT_AUTO=0 で足さない)
#   第324便c(R281): ③′ の既定は**便の塊だけ**(--wave N か CHANGELOG の最新の便 —— 過去の便の新設を積まない・--all-waves で積み上げ)・
#             ③〜④ は qapart の `# qapart-summary` の行で PASS・FAIL・SKIP・未実行の 4 つの数(未実行の鍵の名)・④ の後に部分 QA で覆えない鍵の数
#   環境変数: PLAYWRIGHT_CORE_DIR(既定: /opt/node22/lib/node_modules/playwright があればそれ)・POST_MERGE_LOG(ログの置き場 ——
#             既定 ${TMPDIR:-/tmp}/post-merge-qa-<時刻>)・POST_MERGE_IDS(常設集合を差し替える —— 既定は下の 9 本)・
#             POST_MERGE_WAVE_IDS(③′ の本便の新設ブロック —— 既定は下の 11 本・空文字で飛ばす)
#             POST_MERGE_PHYS_SCAN_IDS(③′ に必ず足す PHYSICS の全文を否定の照合で読む QA の一式 —— 第309便d・既定は下の PHYS_SCAN_IDS・空文字で外す)
# 終了コード: 0 = ⓪〜④ がすべて通った / 1 = どれかが FAIL(⓪ が NG ならそこで止まる・⑤ は情報 —— 器が落ちたときだけ FAIL)/ 2 = 使い方の誤り
# **書くもの**: ログだけ(tests/out/qa-preflight-beta.json は preflight の既定の保存物 —— .gitignore の対象)。正本・html は書かない。
set -u
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT" || exit 2
# 第318便(統括の統合 —— ③′ の一覧が伸びて qapart が既定の heap で落ちた〔363/750 本で heap out of memory〕): qapart の heap の既定を 8192 MiB に(外から NODE_OPTIONS を渡せばそれを使う)
# 第319便(統括の統合 —— 上の既定は外の NODE_OPTIONS〔例 --use-openssl-ca〕が空でないと効かず、③′ の 381/803 本で heap out of memory〔2 GB〕):
#   外の NODE_OPTIONS に heap の宣言が無ければ 8192 MiB を足す(宣言があればそれを使う)
case " ${NODE_OPTIONS:-} " in *--max-old-space-size=*) ;; *) export NODE_OPTIONS="${NODE_OPTIONS:+$NODE_OPTIONS }--max-old-space-size=8192" ;; esac
DEFAULT_IDS="lint.regenScope behavior.rayLensExcluded ai.stabilize docs.fourValuesHistory docs.preset-table-sync docs.families ui.samplePicker lint.provenanceMeta ui.pickerSeparators"
IDS="${POST_MERGE_IDS:-$DEFAULT_IDS}"
# 第288便f(AN90): ③′ 本便の新設ブロック。統合直後の常設集合(④)とは別。
# 第289便f: 本便の contract 系 6 本(a〜e の docs.dfmAxiomTable・preset.condRowsRenamed・behavior.relDragKernel・behavior.ejectStateCarry・
#   preset.layerAxisDecl と f の ui.pickerStatusAxes)へ差し替えた(第288便の 5 本は ④ の後のフル QA で見る)。qa.mjs に無い名は「未統合」として数えるだけ
# 第290便f: 本便の新設 11 本(a の docs.terminologyInertial・docs.claimScope / b の preset.retired290b・docs.d68FactorRow / c の behavior.inertialDragGate・
#   preset.inertialDragPair / d の behavior.ckFixcapRestore / e の preset.shapeToySpiral・behavior.spiralGeometry / f の ui.aboutOrder・ui.pickerScope)へ差し替えた
#   (第289便の 6 本は ④ の後のフル QA で見る)。統合前の枝では他枝の名は「未統合」として数えるだけ
# 第294便d: 枝 d の新設 2 本(docs.timingContract294・lint.scopeClosureSame294)を末尾に足した(第293便の 13 本と他枝の新設への差し替えは統合で)
# 第295便b: 枝 b の新設 1 本(behavior.geo4Migrate295 —— geoPN=4「空間メッシュ」への移住)を末尾に足した(他枝の新設と第294便の分の差し替えは統合で)
# 第295便(統合): 4 枝の新設 5 本(a の behavior.modeIssues295・b の behavior.geo4Migrate295・c の preset.inertial3_295・docs.inertial3Contract295・d の ui.labels295)と
#   4 枝が世代切替で固定値を改めた 17 本へ差し替えた(第294便の分は ④ の後のフル QA で見る)
# 第296便(統合): 枝 a〜d の新設と世代切替の分(b の preset.fitDerived296・docs.fitContract296 を含む)
# 第297便b: behavior.claimEffort297・preset.fitCond297・docs.fit297(新設)と世代切替の docs.claimScope
# 第297便c: 枝 c の新設 3 本(preset.timeStd297・behavior.timeStd297・docs.timeStd297 —— 時間の標準)を末尾に足した(他枝の新設と第296便の分の差し替えは統合で)
# 第297便d: 枝 d の新設 1 本(ui.liveMeasure297 —— アプリ内実測〔精密〕)を末尾に足した(他枝の新設と第296便の分の差し替えは統合で)
# 第299便d: 枝 d の新設 3 本(behavior.geo4Stable299 —— geoPN=4 の安定の条件・preset.chainSpread299 —— 広げた円盤の配置・preset.meshMigrate299 —— 旧 spaceMesh の 🔁 の移行)を末尾に足した
# 第299便f: 枝 f の新設 2 本(ui.selEdit299 —— 選択粒子の編集の出し分け・ui.paramTab299 —— パラメータタブの三次元の切り替え)と、行を分けた棚卸し docs.coreCensus を末尾に足した(ui.familyFold296 は既に在る)
# 第300便d: 枝 d の新設 3 本(ui.tiltSwipe300 —— 二本指の縦スワイプで θ・ui.refModelGroup300 —— 参照模型の群・lint.betaBuild300 —— beta 版の名前に便名)を末尾に足した
# 第301便e: 枝 e の新設 3 本(ui.toastSkin301 —— 通知の帯の下地とスキン・ui.tiltWheel301 —— Shift+ホイールで θ・ui.v59Text301 —— v59 の文言の細目)を末尾に足した
# 第298便d: 枝 d の新設 2 本(ui.fitTargetRow298 —— 説明タブのフィットの標的の行のはみ出し・ui.viewTilt298 —— 視点の傾き θ)を末尾に足した(他枝の新設と第297便の分の差し替えは統合で)
DEFAULT_WAVE_IDS="behavior.modeIssues295 behavior.geo4Migrate295 preset.inertial3_295 docs.inertial3Contract295 ui.labels295 behavior.modeSaveWarnings behavior.loadSaveModePolicy behavior.geoMode behavior.geoModeResolve docs.geoModeTable behavior.geo3Inertial294 behavior.geoToyPinned ui.pickerGeoFilter ui.pickerSeparators ui.meshChipState preset.geo3Contract ui.pickerScope ui.observedCompare294 ui.pickerReorg294 ui.emFamily behavior.rayLensExcluded ui.familyFold296 ui.charonFamily ui.step-accounting ui.paramWbgRow behavior.sampleGenContract296 preset.modeNoRestriction prompt.spec-sync behavior.chain296 docs.chainContract296 behavior.composeGate behavior.inertialDragGate preset.clocksGravity preset.groupAnalogies preset.fitDerived296 docs.fitContract296 behavior.claimEffort297 preset.fitCond297 docs.fit297 docs.claimScope preset.timeStd297 behavior.timeStd297 docs.timeStd297 ui.liveMeasure297 ui.fitTargetRow298 ui.viewTilt298 ui.selEdit299 ui.paramTab299 docs.coreCensus behavior.geo4Stable299 preset.chainSpread299 preset.meshMigrate299 ui.tiltSwipe300 ui.refModelGroup300 lint.betaBuild300 ui.toastSkin301 ui.tiltWheel301 ui.v59Text301"
# 第297便a: 枝 a の新設 3 本(preset.lambdaPN297・behavior.lambdaPnOnDrag297・docs.refit297)を末尾に足した(他枝の新設と第296便の分の差し替えは統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.lambdaPN297 behavior.lambdaPnOnDrag297 docs.refit297"
# 第298便a: 枝 a の新設 3 本(behavior.coord3d298・preset.coord3d298・docs.coord3d298 —— 三次元座標の土台)と世代切替の behavior.spinAxisDecl を末尾に足した(他枝の新設の差し替えは統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.coord3d298 preset.coord3d298 docs.coord3d298 behavior.spinAxisDecl"
# 第298便c: 枝 c の新設 4 本(三次元の慣性決定力・空間メッシュの受動プローブ・geoPN=4 の三次元の標準・🌥️ の三次元の写し)と世代切替の behavior.meshDisplayBitsame
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.drag3d298 behavior.meshField298 preset.geo4Std298 docs.moon3d298 behavior.meshDisplayBitsame"
# 第299便c: 枝 c の新設 2 本(preset.planets3d299・docs.planets3d299 —— 惑星の geoPN=3 三次元の本 7 本)を末尾に足した(他枝の新設と世代切替の分の差し替えは統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.planets3d299 docs.planets3d299"
# 第298便b(原仮定者の裁定(第88報)・R166): 退役 8 本・🌘 の f=1 再フィット・フィット記録 w298b-1・比較器の共通化の新設 4 本と、追従した在位の集合のブロック
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.retire298 behavior.fitCond298 docs.refit298 lint.near298 docs.retired docs.noRetiredMention294 preset.revived292b"
# 第298便e(原仮定者の追加指示(第88報の追補)・R166′): 🌘 の周期優先で追従したブロック(docs.refit298・behavior.fitCond298・preset.revived292b は上にある)—— behavior.framePull・wave120.ui
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.framePull wave120.ui"
# 第299便a(統括の検証項目 R169・AN275 ⑤・AN277 ⑥・AN282): 枝 a の新設 3 本(三次元の片側停止・チェックポイントの三次元の帳簿・時間の標準器の三次元化)と、
#   旧世代の分岐を外したブロック(rayLensExcluded・spinAxisDecl・inertial3_295 は上にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.coord3dHaltAB299 behavior.ckDrag3d299 docs.timeStd3d299 behavior.contactMode preset.lambdaPN297 docs.refit297 behavior.ckFixcapRestore"
# 第299便b(原仮定者の裁定(第89報)①・R170): 🌘 の朔望月の新設 2 本(behavior.synodicClock299・docs.synodic299)と世代切替で追従した docs.emgrid-sync・claims.sync(docs.refit298・behavior.fitCond298・preset.revived292b・behavior.framePull・wave120.ui は上にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.synodicClock299 docs.synodic299 docs.emgrid-sync claims.sync"
# 第299便e: 枝 e の新設 3 本(behavior.ref3d299 —— 参照模型の三次元化・preset.ref3d299 —— 宣言と凍結の二次元の写し・docs.ref3d299)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ref3d299 preset.ref3d299 docs.ref3d299"
# 第300便a(原仮定者の裁定(第90報)⑤・R175): physics.spaceMesh の全面廃止の新設 1 本(preset.spaceMeshRetired300)と世代切替で追従した 3 本(preset.geo4Std298・preset.meshMigrate299・ui.charonFamily —— docs.retired・docs.noRetiredMention294 は上にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.spaceMeshRetired300 preset.meshMigrate299 ui.charonFamily"
# 第300便b(原仮定者の裁定(第90報)①②③・R176): 地球の整理と近似の原則の新設 2 本(preset.earthReorg300・docs.approx300)と世代切替で追従したブロック(docs.retired・docs.noRetiredMention294・preset.retire298・behavior.fitCond298・preset.revived292b は上にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.earthReorg300 docs.approx300 preset.earthMoonInertial preset.earthMoonTide behavior.dragCoreGate preset.fitCond297 docs.inertial3Contract295 docs.fitContract296"
# 第300便m(原仮定者の裁定(第90報)④・R176): 🌞 solarInner の退役の新設 1 本(preset.solarInnerRetired300)と世代切替で追従したブロック(docs.retired・preset.revived292b・preset.earthReorg300・docs.noRetiredMention294・ui.samplePicker・ui.liveMeasure297・ui.labels295 は上にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.solarInnerRetired300 preset.unifyTable docs.calibration-verdict-sync docs.calaudit-sync docs.calCause lint.kf0RunsCondition ui.holdRemedy docs.timingContract294 docs.intakeC docs.intakeD docs.uranusSwap behavior.solarsigmaGuards behavior.unitConvertedFirst"
# 第300便c: 枝 c の新設 2 本(preset.saturnRing3d300 —— 土星の輪の三次元・docs.solar16Contract300 —— 太陽系 16 体の入力の契約と器)を末尾に足した(他枝の新設の差し替えは統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.saturnRing3d300 docs.solar16Contract300"
# 第301便a(原仮定者の裁定(第91報)⑤・R179): 引きずりの強さの総和正規化の新設 2 本(behavior.dragNorm301 —— 法則の零試験と正本・preset.refit301 —— フィットの本の記録と条件の署名)を末尾に足した(他枝の新設の差し替えは統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.dragNorm301 preset.refit301"
# 第301便c(原仮定者の裁定(第91報)②・R181): 枝 c の新設 1 本(behavior.axialSplit301 —— 軸回転 = 慣性軸回転 + 引きずり軸回転)と、🪛 の軸引きずりの数で追従した behavior.drag3d298・behavior.ckDrag3d299
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axialSplit301"
# 第301便b: 枝 b の新設 2 本(behavior.approxMany301 —— 近似多粒子の対のマスク・preset.approxMany301 —— 🍥🍩 の宣言と測り直し・監査)と世代切替で追従した 3 本(preset.chainSpread299・behavior.geo4Stable299・preset.saturnRing3d300 は上にある)を末尾に足した(他枝の新設は統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.approxMany301 preset.approxMany301"
# 第301便f: 枝 f の新設 1 本(behavior.clone2d301 —— 複製とチェックポイントの全本の同一・build の機能ごとの初期化)と、正本を作り直したチェックポイントの棚卸し(behavior.ckFixcapRestore —— 上にある)・三次元の複製(behavior.ckDrag3d299 —— 上にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.clone2d301"
# 第301便g(原仮定者の裁定 AN300・R185): 枝 g の新設 1 本(docs.wbgLaw301 —— W_bg の法則性の探索の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.wbgLaw301"
# 第301便d(原仮定者の裁定(第91報)④・R182): 枝 d の新設 2 本(docs.chainBurst301 —— 連鎖円盤の 14000 步付近の飛びの記録と正本・文書・preset.chainBurstShell301 —— 放出の探索の写し 🧨)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.chainBurst301 preset.chainBurstShell301"
# 第302便a(原仮定者の裁定(第92報)AN304 ②⑤・R186): 枝 a の新設 2 本(behavior.wbgDirect302 —— W_bg の直接定義・gain の廃止・移行表・互換読込・ui.wbgSlider302 —— パラメータタブの W_bg の行)と
#   世代切替で追従した UI の 4 本(ui.paramOrderDrag・ui.paramWbgRow・ui.bgComplexPanel・ui.bgDerivPanel)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.wbgDirect302 ui.wbgSlider302 ui.paramOrderDrag ui.paramWbgRow ui.bgComplexPanel ui.bgDerivPanel"
# 第302便b(原仮定者の裁定(第92報)AN304 ①・R187): 枝 b の新設 1 本(behavior.gLoc302 —— 局所重力 G_loc の宣言・零試験・固定中心の近点・受理器・状態の契約・正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gLoc302"
# 第302便d(決断事項 AN303 ①②⑤・R188): 枝 d の新設 2 本(behavior.semic302 —— 本体の積分器 semic の門・docs.semic302 —— 影響の記録と文書)と、世代切替で split を明示した behavior.composeGate(上の常設)・docs.chainBurst301(上)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.semic302 docs.semic302"
# 第302便c(原仮定者の裁定(第92報)AN304 ①③・R190): 枝 c の新設 2 本(behavior.wbgEstimate302 —— W_bg の推定・推定を入れる・preset.gLocPlanets302 —— 惑星の本の G_loc と 🌡️ の再フィット)と、世代を受けた既存の 5 本
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.wbgEstimate302 preset.gLocPlanets302 preset.planets3d299 docs.planets3d299 behavior.wbgDirect302 docs.wbgLaw301 behavior.gLoc302"
# 第302便e(原仮定者の裁定(第92報)・R189 の細目): 枝 e の新設 4 本(behavior.axialSign302 —— 源の軸と Ω の符号の正準化・ui.wheel302 —— 横だけのホイールと θ の向きの反転・lint.stateContract302 —— 状態の契約の登録漏れと持ち越し・lint.retiredRef302 —— 説明文の退役の本の名)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axialSign302 ui.wheel302 lint.stateContract302 lint.retiredRef302"
# 第302便h(ゲート 1 の FAIL 12 件の処置 —— R186〜R190 の統合後): 新設なし。歴史の記録の器を分割の步に固定して正本を戻した 9 本と世代切替を足した 2 本(⑦ の照合・W_bg の同値移行の署名の記録)・再生成範囲の宣言
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.regenScope docs.dragCoreFit docs.composeContract docs.tideContract docs.inertial3Contract295 preset.fitDerived296 preset.fitCond297 docs.fit297 docs.pn1Contract docs.moon3d298 docs.planets3d299 preset.earthReorg300"
# 第303便a(原仮定者の裁定(第93報)①②・R191): 枝 a の新設 2 本(preset.revertGLoc303 —— 在位の惑星の本の G_loc を外す・semic の再フィット 4 本・🌔 の移送・A1 の列・
#   docs.obsA1B1303 —— 観測の候補の行 A1・A4・B1 の行自体の整合)と、第302便の宣言の写し(tests/lib-w303a-pre.mjs)/再フィットの記録で世代を受けた既存の 14 本(と時間の標準・安定 hash の宣言)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.revertGLoc303 docs.obsA1B1303 preset.gLocPlanets302 preset.planets3d299 docs.planets3d299 preset.fitCond297 docs.fit297 docs.moon3d298 ui.liveMeasure297"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.fitDerived296 docs.fitContract296 preset.refit301 docs.wbgLaw301 behavior.wbgDirect302 ui.wbgSlider302 preset.meshMigrate299 docs.timeStd297 docs.timeStd3d299 lint.stableHashPaths"
# 第303便b(原仮定者の裁定(第93報)④⑤・R192): 枝 b の新設 2 本(behavior.inertialR2_303 —— 源の慣性決定力 r⁻² の宣言・零試験・閉形式・解法・cRatio・状態の契約・docs.inertialR2_303 —— 正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.inertialR2_303 docs.inertialR2_303"
# 第303便c(原仮定者の裁定(第93報)③・R193): 枝 c の新設 1 本(docs.earthMoon303 —— 地球–月の基線の監査・天体半径の効き方の目録・太陽が背景側・多量の同定の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.earthMoon303"
# 第303便e(決断事項 AN312 ③・R194): 枝 e の新設 2 本(lint.canon303 —— 第302便の正本 5 本を CANON へ・lint.harnessSmoke303 —— 鎖の前の器の煙試験・ゲートの前の転記照合・探索の停止幅の道具)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.canon303 lint.harnessSmoke303"
# 第304便a: 枝 a の新設 2 本(behavior.shell304 —— 引きずり核の殻・自己の項・総速度の読み口の零試験・docs.shell304 —— 正本と文書)を末尾に足した(他枝の新設の差し替えは統合で)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.shell304 docs.shell304"
# 第304便b(原仮定者の裁定(第94報)・R196): 枝 b の新設 1 本(docs.shell304b —— 引きずり核の球面近似を器の中の写しで測った正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.shell304b"
# 第304便c(AN316 ①〜④・R197): 枝 c の新設 2 本(preset.emBaseline304 —— 🌦️🌔 の基線の見直しの宣言・正本の門・fitRecord と観測カードの転記・docs.emBaseline304 —— 正本と文書)と軟化の下限の世代切替の preset.softeningFloor
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.emBaseline304 docs.emBaseline304 preset.softeningFloor"
# 第304便e(統括の検証項目 R198): 枝 e の新設 3 本(lint.canon304 —— 第297便以降の現行の正本 16 本と第303便の 3 本を CANON へ・lint.harnessSmoke304 —— 煙試験の判定の直し 3 型・
#   docs.primaryAudit304 —— 観測の候補の行 EPM2011 の一次表との照合の記録)と、版 2 を受けた lint.harnessSmoke303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.canon304 lint.harnessSmoke304 docs.primaryAudit304"
# 第305便a(原仮定者の裁定(第96報)・AN326・R199): 枝 a の新設 2 本(behavior.pairNorm305 —— 対ごとの正規化の宣言・零試験・粒子分割・直接法・状態の契約・docs.pairNorm305 —— 正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.pairNorm305 docs.pairNorm305"
# 第305便b(第95報・AN332 の裁定・R200): 枝 b の新設 1 本(docs.gfamily305 —— 惑星の G_loc の n の族 × λ ∝ m の写しの正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.gfamily305"
# 第305便c(AN327 ③⑤・R201): 枝 c の新設 3 本(behavior.j2_305 —— 三次元の J₂ の受理・零試験・軸の経路・保存・解析の歳差・状態の契約・preset.emJ2_305 —— 🌦️🌔 の地球の J₂ の宣言・fitRecord・
#   観測カードの転記・🌔 の T1 を転記しない契約・docs.j2_305 —— 正本と文書)と、T1 の転記の契約を直した preset.earthReorg300
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.j2_305 preset.emJ2_305 docs.j2_305 preset.earthReorg300"
# 第305便d(原仮定者の裁定(第96報)・R202): 枝 d の新設 1 本(docs.spinAvg305 —— 回転引きずり・軸引きずりと多粒子の平均の診断の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.spinAvg305"
# <<< 第306便a の塊(原仮定者の裁定〔第97報〕AN336・R204): 枝 a の新設 2 本(docs.an336_306 —— 派生した参照値の生成器の契約・正本の門・PHYSICS の表と正本の数・
#   preset.planets306 —— 在位の惑星 7 本が同じ k・gLoc kappaC2・denom pair・自己なし・fitted は 🌡️ だけ・木星の注記・43.0 の履歴の列)と、第306便a の世代を受けた preset.planets3d299・docs.planets3d299
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.an336_306 preset.planets306 preset.planets3d299 docs.planets3d299"
# >>> 第306便a の塊
# 第305便e(決断事項 AN323・AN327・AN328・AN318・AN333・統括の検証項目 R203): 枝 e の新設 4 本(behavior.shellTinyEta305 —— 極小 η の受理・ui.softeningFloorSlider305 —— 軟化の行の下限・
#   docs.charonAudit305 —— 🟪 の基線の監査・docs.obsTime305 —— 観測の時間標準の記録)と、形の説明を受けた behavior.inertialR2_303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.shellTinyEta305 ui.softeningFloorSlider305 docs.charonAudit305 docs.obsTime305 behavior.inertialR2_303"
# >>> 第306便e(決断事項 AN339 の案 (A)・統括の検証項目 R208): 枝 e の新設 2 本(preset.charonFix306 —— 🟪 の宣言の直し (A)・docs.charonFix306 —— 正本と文書)
#   (世代切替の docs.charonAudit305 は第305便e の行に既にある)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.charonFix306 docs.charonFix306"
# <<< 第306便e
# ==== 第307便e の塊(ここから)====
# 第307便e(AN340 ④・AN342 ③・AN344 ①②・R213): 枝 e の新設 4 本(behavior.gLocNull307 —— B 側で G_loc を切る受理と実行・在位の惑星 7 本のワンタップ = 両方 OFF・
#   preset.fitRole307 —— 標的ごとの役割の契約・🌦️ の交点の標的 18.599525・🟪 の役割・preset.coldReason307 —— 🥶 の判定の理由・docs.w307e —— 文書)と、世代切替を受けた
#   preset.emResolve306・preset.charonFix306・docs.pn1Contract
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gLocNull307 preset.fitRole307 preset.coldReason307 docs.w307e docs.pn1Contract"
# ==== 第307便e の塊(ここまで)====
# ==== 第306便b の塊ここから(他の枝の行と混ぜない) ====
# 第306便b(AN336 ③・AN333・AN335 ③・R205): 枝 b の新設 1 本(docs.periodN306 —— 周期による G_loc の n の識別の器の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.periodN306"
# ==== 第306便b の塊ここまで ====
# ==== 第306便c の塊(ここから —— 他の枝の塊と混ぜない)====
# 第306便c(AN337 ③④⑤・AN335 ①・R206): 枝 c の新設 3 本(preset.emResolve306 —— 🌦️ の J₂ ありの初期配置の解き直しの宣言・fitRecord・観測カード・🌔 の写し・対照の説明・
#   docs.emResolve306 —— 正本と文書・docs.obsMoonNode306 —— 交点の観測の行の確認の記録)と、pin305 の世代切替を足した preset.emJ2_305・🌔 の観測カードの数を見る preset.earthReorg300
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.emResolve306 docs.emResolve306 docs.obsMoonNode306 preset.emJ2_305 preset.earthReorg300"
# ==== 第306便c の塊(ここまで)====
# ==== 第306便d の塊(ここから)====
# 第306便d(原仮定者の裁定(第96報)・AN338・R207): 枝 d の新設 1 本(docs.rotFrame306 —— 回転引きずりを座標変換として測る器の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.rotFrame306"
# ==== 第306便d の塊(ここまで)====
# ==== 第307便a の塊(ここから)====
# 第307便a(原仮定者の裁定(第100報)・AN345・AN343・R209): 枝 a の新設 1 本(docs.sphereAxial307 —— 軸引きずりの球面の核・回転の位置の剛体の步の正本と文書と受理の契約)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.sphereAxial307"
# ==== 第307便a の塊(ここまで)====
# ==== 第307便b の塊(ここから)====
# 第307便b(原仮定者の裁定(第100報)・AN345 ③⑤・R210): 枝 b の新設 2 本(behavior.tide3d307 —— 三次元の明示潮汐と内部熱の受理・二次元のビット同一・恒等式・状態の契約・
#   docs.tide3d307 —— 正本と文書)と、三次元の受理の門の一覧が動く behavior.coord3d298
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.tide3d307 docs.tide3d307 behavior.coord3d298"
# ==== 第307便b の塊(ここまで)====
# ==== 第308便b の塊(ここから)====
# 第308便b(原仮定者の裁定(第101報・第102報)・AN348・R215): 枝 b の新設 2 本(behavior.axisHold308 —— 元の自転軸の維持と慣性自転への駆動の受理・参照との一致・帳簿・二重計上の型・
#   状態の契約・docs.axisHold308 —— 正本と文書)と、状態の契約の一覧が動く lint.stateContract302
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisHold308 docs.axisHold308 lint.stateContract302"
# ==== 第308便b の塊(ここまで)====
# ==== 第309便b の塊(ここから)====
# 第309便b(原仮定者の裁定(第103報・第104報)・AN356・AN358・AN362・R219): 枝 b の新設 2 本(behavior.maintain309 —— 維持の型の受理・参照との一致・維持の門と表示の門・
#   口座・dt の走査・状態の契約・docs.maintain309 —— 正本と文書)。axisHold の受理器が動く behavior.axisHold308 と状態の契約の lint.stateContract302 は第308便b の塊にある
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.maintain309 docs.maintain309"
# ==== 第309便b の塊(ここまで)====
# ==== 第310便b の塊(ここから)====
# 第310便b(決断事項 AN370・AN373・AN365・AN371・R223): 枝 b の新設 2 本(behavior.holdLedger310 —— 維持の型の帳簿の欄〔間隔が未宣言・{tauHold} の基準・
#   実際の内部熱/帳簿の維持のコスト/背景からの供給〕と状態を動かさないこと・docs.pairHeat310 —— 対の熱の相反の測定の正本と文書)。維持の型の器は第309便b の塊にある
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.holdLedger310 docs.pairHeat310"
# ==== 第310便b の塊(ここまで)====
# ==== 第307便c の塊(ここから)====
# 第307便c(原仮定者の裁定(第100報)・AN345 ④・R211): 枝 c の新設 1 本(docs.spinDecomp307 —— 金星・木星の観測の自転の分解の器の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.spinDecomp307"
# ==== 第307便c の塊(ここまで)====
# ==== 第308便c の塊(ここから)====
# 第308便c(原仮定者の裁定(第102報)②①・第101報・AN355・AN348・R216): 枝 c の新設 1 本(docs.sunSpin308 —— 要求される太陽の慣性自転と銀河を源とする引きずり軸回転の器の正本と文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.sunSpin308"
# ==== 第308便c の塊(ここまで)====
# ==== 第309便c の塊(ここから)====
# 第309便c(原仮定者の裁定(第103報)AN355・AN357・(第105報)AN364・R220): 枝 c の新設 2 本(behavior.initObs309 —— 観測の自転と移動の初期値の分解の受理・門・状態の契約・
#   docs.recheck309 —— AN357 の再確認の器の正本と文書)と、状態の契約の一覧が動く lint.stateContract302・PHYSICS 全体を走査する docs.*(新しい節の数と単位)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.initObs309 docs.recheck309 lint.stateContract302 docs.mercuryUnits docs.ref3d299 preset.spaceMeshRetired300"
# ==== 第309便c の塊(ここまで)====
# ==== 第307便d の塊(ここから)====
# 第307便d(原仮定者の裁定(第100報)「UI関連タスク」6 項目・R212): 枝 d の新設 6 本(スピンの表示の上限・右下の XYZ の軸・サンプルの行の geoPN・「E水準」を「その他」へ・
#   λ_PN=0 で α の淡色・kFrame=0 で qLock と q の淡色と kFrame の並び)と、世代切替を足した既存の UI の QA(畳みの次元・「その他」の段と軸の数・パラメータの並び)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ui.spinVisCap307 ui.axisGizmo307 ui.pickerGeoLine307 ui.pickerEmergence307 ui.paramAlphaGrey307 ui.paramDragGrey307"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ui.pickerFilterFold ui.pickerOtherChips ui.pickerSeparators ui.pickerBadgeAxes ui.pickerOtherTriState ui.pickerOtherFold ui.pickerStatusAxes ui.presetpicker ui.samplePicker ui.paramOrderDrag wave124.ui"
# ==== 第307便d の塊(ここまで)====
# ==== 第308便a の塊(ここから)====
# 第308便a(原仮定者の裁定(第101報)・AN346・AN347・AN354・R214): 枝 a の新設 1 本(docs.bevel308 —— 軸引きずりの鏡映の核の正本と文書と受理の契約)と、
#   遠方の M1 の外部の級数で正本の数が動く docs.sphereAxial307
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.bevel308 docs.sphereAxial307"
# ==== 第308便a の塊(ここまで)====
# ==== 第309便a の塊(ここから)====
# 第309便a(原仮定者の裁定(第103報)・AN359・AN363・R218): 枝 a の新設 2 本(behavior.invSq309 —— 新しい引きずり則と dragCore の既定の受理・エンジンと参照・opt-in・
#   docs.invSq309 —— 正本と文書)と、PHYSICS 全体を走査する docs.*(新しい節の数と単位が古い docs.* に当たらないか)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.invSq309 docs.invSq309 docs.mercuryUnits docs.ref3d299 preset.spaceMeshRetired300 lint.stateContract302"
# ==== 第309便a の塊(ここまで)====
# ==== 第310便a の塊(ここから)====
# 第310便a(原仮定者の裁定(第107報)・(第109報)AN380・AN378・AN384・AN385・R222): 枝 a の新設 2 本(behavior.invSq310 —— Wbg2 は 0 だけの受理・中心の向き・外殻の源・
#   自己の場の前計算・docs.invSq310 —— 正本と文書)と、版を上げた新則を両方の版で読む behavior.invSq309・docs.invSq309・新則の本の分解の behavior.initObs309
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.invSq310 docs.invSq310 behavior.invSq309 docs.invSq309 behavior.initObs309"
# ==== 第310便a の塊(ここまで)====
# ==== 第308便d の塊(ここから)====
# 第308便d(AN351・AN350・R217 —— 細目): 枝 d の新設 4 本(preset.fitRole308 —— 🌡️🟫🌘 の標的の役割・behavior.tide3Recv308 —— 三次元の潮汐の受け手の受理の警告・
#   lint.qaEvidenceStamp308 —— 保存 QA の刻印と SAMPLE_STATUS の根拠〔情報〕・docs.w308d —— 文書と perf の長さ)と、役割を宣言していない本の選び方を宣言からにした preset.fitRole307・
#   第307便の fitRecord の写し/record308d で照合する世代切替の preset.revertGLoc303・docs.synodic299・preset.planets306、第308便d の警告を除いて数える behavior.tide3d307、
#   🟫 の観測カードと README の語を見る docs.fitContract296・docs.noRetiredMention294
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.fitRole308 behavior.tide3Recv308 lint.qaEvidenceStamp308 docs.w308d preset.fitRole307 preset.revertGLoc303 docs.synodic299 preset.planets306 behavior.tide3d307 docs.fitContract296 docs.noRetiredMention294"
# ==== 第308便d の塊(ここまで)====
# ==== 第310便d の塊(ここから)====
# 第310便d(原仮定者の裁定(第109報)AN380・AN384〜AN386・AN336・R225): 枝 d の新設 1 本(docs.mdSweep310 —— 太陽の m_d の掃引の器の正本と文書・在位の 🌡️ の宣言が不変)と、
#   標的 1PN + A1 と在位の 🌡️ の宣言を読む第306便a の docs.an336_306・preset.planets306
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.mdSweep310 docs.an336_306 preset.planets306"
# ==== 第310便d の塊(ここまで)====
# ==== 第311便a の塊(ここから)====
# 第311便a(原仮定者の裁定(第110報)AN387 ④・DECISIONS v70 §1 AN397・AN384・R226): 枝 a の新設 2 本(behavior.coreSpin311 —— dragCore の自転と軸の受理・未宣言のビット同一・
#   宣言の値 = 天体の一致・核と外殻の線形・極薄の厚い殻の受理の防御・docs.coreSpin311 —— 正本と文書)と、受理器と新則の評価を読む behavior.invSq310・behavior.invSq309・behavior.initObs309
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.coreSpin311 docs.coreSpin311 behavior.invSq310 behavior.invSq309 behavior.initObs309"
# ==== 第311便a の塊(ここまで)====
# ==== 第311便b の塊(ここから)====
# 第311便b(原仮定者の裁定(第110報)・AN389・AN382・AN390・AN395・R227): 枝 b の新設 2 本(behavior.galaxial311 —— 銀河の一様軸引きずりの受理とビット同一・受け手の制限・分解の拒否・
#   docs.galaxial311 —— 正本と文書)と、受理・分解・build を読む behavior.invSq310・docs.invSq310(段 Z の 2 行が拒否へ)・behavior.invSq309・behavior.initObs309・docs.recheck309・状態の契約
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.galaxial311 docs.galaxial311 behavior.invSq310 docs.invSq310 behavior.invSq309 docs.invSq309 behavior.initObs309 docs.recheck309 lint.stateContract302"
# ==== 第311便b の塊(ここまで)====
# ==== 第312便b の塊(ここから)====
# 第312便b(原仮定者の裁定(第114報)・AN395・R231): 枝 b の新設 2 本(behavior.galaxialRd312 —— 銀河の一様軸引きずりの受け手の R_d の応答 rdPow・refRadius の受理・省略のビット同一・
#   q の比・位置の不変・同じ R_d の双子・β と並進の不変・同じ R_d の対の軸の角・docs.galaxialRd312 —— 正本と文書・〔第311便b〕と〔第311便 — 統括〕の注記)と、
#   同じ鍵と読み口を読む behavior.galaxial311・docs.galaxial311(〔第311便b〕に注記)・新則の受理を読む behavior.invSq310・behavior.coreSpin311・behavior.initObs309・状態の契約
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.galaxialRd312 docs.galaxialRd312 behavior.galaxial311 docs.galaxial311 behavior.invSq310 behavior.coreSpin311 behavior.initObs309 lint.stateContract302"
# ==== 第312便b の塊(ここまで)====
# ==== 第311便d の塊(ここから)====
# 第311便d(原仮定者の裁定(第110報)AN387・(第111報)AN391・AN392・AN386・AN396・R229): 枝 d の新設 1 本(docs.planet3_311 —— 3 惑星の dragCore の探索の器の正本と文書・
#   在位の 🌡️🌋🔴 の宣言が不変)と、同じ写しの作り方と標的を読む docs.mdSweep310・docs.an336_306
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.planet3_311 docs.mdSweep310 docs.an336_306"
# ==== 第311便d の塊(ここまで)====
# ==== 第312便a の塊(ここから)====
# 第312便a(原仮定者の裁定(第114報)AN398・R230): 枝 a の新設 2 本(behavior.decayK1_312 —— 一貫した K1 の重みの opt-in の受理・未宣言のビット同一・lib との照合・遠方の次数・
#   docs.decay312 —— 減衰の比較のスクリーニングの正本と文書)と、受理器と新則の評価を読む behavior.invSq310・behavior.invSq309・behavior.initObs309・behavior.coreSpin311・behavior.galaxial311・
#   第311便d の正本を読む docs.planet3_311・状態の契約
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.decayK1_312 docs.decay312 behavior.invSq310 behavior.invSq309 behavior.initObs309 behavior.coreSpin311 behavior.galaxial311 docs.planet3_311 lint.stateContract302"
# ==== 第312便a の塊(ここまで)====
# ==== 第312便d の塊(ここから)====
# 第312便d(原仮定者の裁定(第114報)・AN398・AN396・AN336・R233): 枝 d の新設 1 本(docs.confirm312 —— 確認の器の正本と文書・在位の 🏀🌦️ の宣言が不変)と、
#   v2 の世代切替を受けた docs.planet3_311(AN396 の採用の欄・門の直し)・同じ写しと標的を読む docs.mdSweep310・docs.an336_306・CANON の lint.canon304
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.confirm312 docs.planet3_311 docs.mdSweep310 docs.an336_306 lint.canon304"
# ==== 第312便d の塊(ここまで)====
# ==== 第313便a の塊(ここから)====
# 第313便a(原仮定者の裁定(第115報)AN399・AN402・AN403・AN404・R234): 枝 a の新設 3 本(behavior.kappaM313 —— K1 の規則の鍵 rdRule:"kappaM" の受理・閉じた式・明示の優先・下限の記録・
#   省略のビット同一・器の写しの明示の dragCore とのビット同一・behavior.shellRecv313 —— 外殻の受け手 "core"・近距離の場・docs.kappaM313 —— 正本と文書)と、受理器と K1 の評価を読む
#   behavior.decayK1_312・docs.decay312・behavior.invSq310・behavior.invSq309・behavior.initObs309・behavior.coreSpin311・behavior.galaxial311・behavior.galaxialRd312・状態の契約・CANON
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.kappaM313 behavior.shellRecv313 docs.kappaM313 behavior.decayK1_312 docs.decay312 behavior.invSq310 behavior.invSq309 behavior.initObs309 behavior.coreSpin311 behavior.galaxial311 behavior.galaxialRd312 lint.stateContract302 lint.canon304"
# ==== 第313便a の塊(ここまで)====
# ==== 第313便b の塊(ここから)====
# 第313便b(原仮定者の裁定(第115報)・AN395・AN399・AN402・R235): 枝 b の新設 2 本(behavior.galaxialRdm313 —— 一様軸引きずりの受け手の質量の次数 massPow・refMass の受理・
#   省略と rdPow だけの宣言のビット同一・R_d 2 倍 → 2 倍・質量 10 倍 → 0.1 倍・位置の不変・β と並進の不変・全天体 κm で共通の係数・docs.galaxialRdm313 —— 正本と文書)と、
#   同じ鍵と読み口を読む behavior.galaxialRd312(器の段 A の massPow の行の世代切替)・docs.galaxialRd312・behavior.galaxial311・docs.galaxial311・新則と K1 の受理を読む
#   behavior.invSq310・behavior.initObs309・behavior.coreSpin311・behavior.decayK1_312・状態の契約
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.galaxialRdm313 docs.galaxialRdm313 behavior.galaxialRd312 docs.galaxialRd312 behavior.galaxial311 docs.galaxial311 behavior.invSq310 behavior.initObs309 behavior.coreSpin311 behavior.decayK1_312 lint.stateContract302"
# ==== 第313便b の塊(ここまで)====
# ==== 第313便d の塊(ここから)====
# 第313便d(原仮定者の裁定(第115報)AN399・AN402・AN401・AN405・AN396′・R237): 枝 d の新設 2 本(docs.planet3v3_313 —— 探索の器 v3・確認の器 v2 の口と版の世代切替・
#   docs.k1confirm313 —— K1 の確認の系の正本〔全天体 κ₀m・h/4 まで〕と小さい係数の分解の表)と、版の世代切替を受けた docs.planet3_311・docs.confirm312・
#   同じ写しと標的を読む docs.mdSweep310・docs.an336_306・正本の段の lint.regenScope・lint.stableHashPaths・CANON の lint.canon304
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.planet3v3_313 docs.k1confirm313 docs.planet3_311 docs.confirm312 docs.mdSweep310 docs.an336_306 lint.regenScope lint.stableHashPaths lint.canon304"
# ==== 第313便d の塊(ここまで)====
# ==== 第314便a の塊(ここから)====
# 第314便a(原仮定者の裁定(第116報)AN404・AN403/AN409・決断事項 AN411 の推奨の型・R238): 枝 a の新設 3 本(behavior.rdExcess314 —— R_d > 観測半径の受理の表・警告の文・
#   読み口 radiusExcess・重なりは今のまま数える・超過の無い本のビット同一・ui.rdExcess314 —— 選択粒子の欄の R_d/R の行・説明の 1 行・破線の円〔超過の天体だけ〕・
#   docs.rdExcess314 —— 正本と文書)と、受理の表を世代切替した behavior.kappaM313・docs.kappaM313・受理器と新則の評価を読む behavior.shellRecv313・behavior.invSq309・
#   behavior.invSq310・behavior.coreSpin311・behavior.decayK1_312・構造核の受理の behavior.dragCoreGate・選択粒子の欄の ui.selEdit299・説明の並びの ui.descOrder・状態の契約・CANON・段の lint
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.rdExcess314 ui.rdExcess314 docs.rdExcess314 behavior.kappaM313 docs.kappaM313 behavior.shellRecv313 behavior.invSq309 behavior.invSq310 behavior.coreSpin311 behavior.decayK1_312 behavior.dragCoreGate ui.selEdit299 ui.descOrder lint.stateContract302 lint.canon304 lint.regenScope lint.stableHashPaths"
# ==== 第314便a の塊(ここまで)====
# ==== 第314便b の塊(ここから)====
# 第314便b(原仮定者の裁定(第116報)の補足・R239): 枝 b の新設 1 本(docs.rdScale314 —— R_d を重力半径へ置き換える場合の検討の正本と文書・PHYSICS〔第314便b〕の解説)と、
#   同じ κ₀ と規則の写しを読む docs.kappaM313・docs.k1confirm313・docs.decay312・正本の段の lint.regenScope・lint.stableHashPaths・CANON の lint.canon304
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.rdScale314 docs.kappaM313 docs.k1confirm313 docs.decay312 lint.regenScope lint.stableHashPaths lint.canon304"
# ==== 第314便b の塊(ここまで)====
# ==== 第314便c の塊(ここから)====
# 第314便c(原仮定者の裁定(第116報)の補足・AN410〔推奨〕・AN405・AN401・AN396′・R240): 枝 c の新設 2 本(docs.k1outer314 —— 外惑星 3 本の K1 の確認の正本〔全天体 κ₀ × エンジンの質量・
#   相対の門〕と小さい係数の分解の表の延長・docs.k1em314 —— 🌦️ の h/4・月の 354 公転の正本と統括の 2 段目との照合)と、同じ写しと標的と第313便d の正本を読む docs.k1confirm313・
#   docs.planet3_311・docs.confirm312・docs.an336_306・正本の段の lint.regenScope・lint.stableHashPaths・lint.regenChain・CANON の lint.canon304
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.k1outer314 docs.k1em314 docs.k1confirm313 docs.planet3_311 docs.confirm312 docs.an336_306 lint.regenScope lint.stableHashPaths lint.regenChain lint.canon304"
# ==== 第314便c の塊(ここまで)====
# ==== 第314便d の塊(ここから)====
# 第314便d(原仮定者の裁定(第116報)の補足・R241): 枝 d の新設 2 本(behavior.pn1x3d314 —— 三次元の geoPN=1〔EIH の 1PN の 3 成分〕の器を作り直して正本と一致・受理の表・
#   走行中の門・切り替えられるようになった在位の geoPN=1 の本の零試験・読み口・docs.pn1x3d314 —— 正本と文書)と、受理の門・三次元の步を読む behavior.coord3d298
#   (器 w298a の拒否の行を geoPN=2 へ)・preset.coord3d298・docs.coord3d298・behavior.coord3dHaltAB299・behavior.drag3d298・preset.planets3d299・docs.planets3d299・
#   二次元の 1PN を読む behavior.pn1Binary・behavior.pn1Sources・docs.pn1Contract・behavior.geoModeResolve・二次元→三次元の切り替えの零試験 ui.paramTab299・
#   状態の契約・S._core・正本の段の lint.regenScope・lint.stableHashPaths・CANON の lint.canon304・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.pn1x3d314 docs.pn1x3d314 behavior.coord3d298 preset.coord3d298 docs.coord3d298 behavior.coord3dHaltAB299 behavior.drag3d298 preset.planets3d299 docs.planets3d299 behavior.pn1Binary behavior.pn1Sources docs.pn1Contract behavior.geoModeResolve ui.paramTab299 lint.stateContract302 lint.coreBudget lint.regenScope lint.stableHashPaths lint.canon304 lint.qaHeapRelease310"
# ==== 第314便d の塊(ここまで)====
# ==== 第315便a の塊(ここから)====
# 第315便a(原仮定者の裁定(第117報)AN414・統括の推奨 AN419・R242): 枝 a の新設 3 本(docs.symbols315 —— 記号の体系の正本と文書・ui.physLock315 —— 物理対応ロックの読込時の
#   自動 ON〔値を書き直さない〕・lint.kappaSymbol315 —— 新しい説明の裸のカッパ)と、世代切替を受けた物理対応ロックとパラメータのラベルを読む physlock.kt-derive・physlock.ui-110・
#   budget.consistency・params.direct-input・ab.edit-target・wave124.ui・wave125.ui・ui.wave96a、SYSTEM_PROMPT を読む prompt.spec-sync・prompt.schema-sync・ai.external-prompt・
#   preset.lambdaPN297、文を読む behavior.lambdaPnOnDrag297・ai.stabilize・behavior.clusterAnalogy、loadSave の指紋の behavior.ckFixcapRestore、一覧の lint.scopeAll312、
#   正本の段の lint.regenScope・lint.stableHashPaths・CANON の lint.canon304・状態の契約 lint.stateContract302・lint.coreBudget・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.symbols315 ui.physLock315 lint.kappaSymbol315 physlock.kt-derive physlock.ui-110 budget.consistency params.direct-input ab.edit-target wave124.ui wave125.ui ui.wave96a prompt.spec-sync prompt.schema-sync ai.external-prompt preset.lambdaPN297 behavior.lambdaPnOnDrag297 ai.stabilize behavior.clusterAnalogy behavior.ckFixcapRestore lint.scopeAll312 lint.regenScope lint.stableHashPaths lint.canon304 lint.stateContract302 lint.coreBudget lint.sectionLookup313"
# ==== 第315便a の塊(ここまで)====
# ==== 第315便b の塊(ここから)====
# 第315便b(決断事項 AN415・原仮定者の裁定(第117報)AN414 の記号・K1 の境界の 1 点・R243): 枝 b の新設 3 本(behavior.rsExcess315 —— r_s > R_obs の読み口の表・等号・質量の割合と本の種類で不変・
#   状態を書かない・K1 の境界の 1 点・ui.rsExcess315 —— 選択粒子の欄 #beRsX・説明の 1 行 #rsExcessNotice・灰の破線の円・画素・docs.rsExcess315 —— 正本と文書)と、表示を世代切替した
#   ui.rdExcess314・受理の境界を世代切替した器を読む behavior.rdExcess314・docs.rdExcess314・受理器を読む behavior.kappaM313・docs.kappaM313・behavior.dragCoreGate・選択粒子の欄と説明の並びの
#   ui.selEdit299・ui.descOrder・ui.gwGroupMove(🎻 の家族のカード)・状態の契約・CANON・段の lint
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.rsExcess315 ui.rsExcess315 docs.rsExcess315 ui.rdExcess314 behavior.rdExcess314 docs.rdExcess314 behavior.kappaM313 docs.kappaM313 behavior.dragCoreGate ui.selEdit299 ui.descOrder ui.gwGroupMove lint.stateContract302 lint.coreBudget lint.regenScope lint.stableHashPaths lint.canon304 lint.qaHeapRelease310"
# ==== 第315便b の塊(ここまで)====
# ==== 第315便c の塊(ここから)====
# 第315便c(原仮定者の裁定(第117報)・決断事項 AN406・AN410・R244): 枝 c の新設 3 本(preset.inposK1_315 —— 在位の 7 本の K1 + rdRule の宣言・behavior.inposK1_315 —— 凍結の写し + 変換と
#   移行した本のビット同一・r_d の読み口・docs.inposK1_315 —— 継ぎ目の正本と文書)と、世代切替を受けた在位の 7 本を読む QA(凍結の写し pinHeadless・legacyView —— 第299便c〜第314便c)・
#   正本の段の lint.regenScope・lint.stableHashPaths・lint.regenChain・CANON の lint.canon304・状態の契約・lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.inposK1_315 behavior.inposK1_315 docs.inposK1_315 preset.planets3d299 docs.planets3d299 behavior.dragNorm301 preset.refit301 behavior.gLoc302 behavior.wbgDirect302 ui.wbgSlider302 behavior.wbgEstimate302 preset.gLocPlanets302 preset.revertGLoc303 behavior.inertialR2_303 behavior.shell304 behavior.j2_305 behavior.pairNorm305 behavior.invSq309 behavior.invSq310 behavior.coreSpin311 behavior.initObs309 behavior.shellTinyEta305 docs.charonAudit305 docs.obsTime305 preset.planets306 preset.emResolve306 preset.charonFix306 behavior.galaxial311 behavior.galaxialRd312 behavior.decayK1_312 docs.mdSweep310 docs.planet3_311 docs.confirm312 docs.k1confirm313 docs.k1outer314 docs.an336_306 behavior.composeGate theory.refs-all ui.v59Text301 behavior.maintain309 behavior.holdLedger310 docs.pairHeat310 behavior.galaxialRdm313 behavior.gLocNull307 preset.fitRole308 docs.timeStd3d299 lint.regenScope lint.stableHashPaths lint.regenChain lint.canon304 lint.stateContract302 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第315便c の塊(ここまで)====
# ==== 第315便d の塊(ここから)====
# 第315便d(原仮定者の裁定(第117報)・AN413・AN410・AN412・AN414・R245): 枝 d の新設 1 本(docs.satK1_315 —— 衛星 6 本の K1 の検証の正本〔二体と三体 × 引きずりの有無・
#   近似要素の種・数値の帯の判定〕と文書・外惑星の一様の門の表・16 体の入力の契約の変種の表)と、門を一様へ世代切替した docs.k1outer314・同じ器の docs.k1em314・
#   入力の契約を更新した docs.solar16Contract300・16 体の写しを読む docs.pn1x3d314・第313便d の正本の docs.k1confirm313・正本の段の lint.regenScope・lint.stableHashPaths・
#   lint.regenChain・lint.scopeAll312・CANON の lint.canon304・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.satK1_315 docs.k1outer314 docs.k1em314 docs.solar16Contract300 docs.pn1x3d314 docs.k1confirm313 lint.regenScope lint.stableHashPaths lint.regenChain lint.scopeAll312 lint.canon304 lint.qaHeapRelease310"
# ==== 第315便d の塊(ここまで)====
# ==== 第316便a の塊(ここから)====
# 第316便a(原仮定者の裁定(第118報)・決断事項 AN417・AN420・AN422 ①・AN426・R246): 枝 a の新設 4 本(lint.uiText316 —— a の表の文字列に来歴の語・旧記号・裸の κ が無い・
#   params.i18n316 —— パラメータのラベルと説明は I18N の表・ui.symDisp316 —— 下付きの表示の純関数の表と通す所・docs.uiText316 —— 文書)と、世代切替した既存の照合
#   (lint.kappaSymbol315・prompt.spec-sync・preset.inposK1_315・ui.rdExcess314・ui.rsExcess315 ほか —— 表示の文と下付きの DOM の文字)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.uiText316 params.i18n316 ui.symDisp316 docs.uiText316 lint.kappaSymbol315 prompt.spec-sync preset.inposK1_315"
# ==== 第316便a の塊(ここまで)====
# ==== 第316便b の塊(ここから)====
# 第316便b(原仮定者の裁定(第118報)・決断事項 AN425・R247): 枝 b の新設 2 本(lint.presetText316b —— サンプルの説明の前半 105 本と SAMPLE_STATUS の表示の文に来歴の語と旧記号が無い・
#   preset.referenceKind316b —— 🌡️ の referenceKind)と、表示の文を照合していて世代切替を受けた QA(ui.mercuryNaming・preset.earthMoonInertial・docs.analogyKernelNote・
#   preset.revived292b・preset.inposK1_315・ui.samplePicker・preset.revertGLoc303・preset.emBaseline304・preset.emJ2_305・preset.emResolve306)・SAMPLE_STATUS の同期
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.presetText316b preset.referenceKind316b ui.mercuryNaming preset.earthMoonInertial docs.analogyKernelNote preset.revived292b ui.samplePicker preset.revertGLoc303 preset.emBaseline304 preset.emJ2_305 preset.emResolve306 docs.sampleStatus-sync"
# ==== 第316便b の塊(ここまで)====
# ==== 第316便c の塊(ここから)====
# 第316便c(原仮定者の裁定(第118報)・AN417・AN420・AN426・R248): 枝 c の新設 3 本(lint.presetText316c —— サンプルの説明の後半 71 本の表示の欄に来歴の語と旧記号が無い・
#   lint.miscText316c —— 受理器の理由ほかその他の画面の文と出す側で外す欄 provTextClean・docs.w316c —— 文書)と、受理の理由の文の照合を世代切替した QA
#   (behavior.tide3d307・behavior.tide3Recv308・behavior.galaxial311・behavior.rdExcess314・ui.rdExcess314・behavior.alphaCenAB)・後半の本の説明を読む QA。
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.presetText316c lint.miscText316c docs.w316c behavior.tide3d307 behavior.tide3Recv308 behavior.galaxial311 behavior.rdExcess314 ui.rdExcess314 docs.rdExcess314 behavior.kappaM313 behavior.rsExcess315 behavior.alphaCenAB behavior.siriusAB docs.period-definitions lint.kappaSymbol315 lint.stateContract302 lint.coreBudget lint.regenScope lint.stableHashPaths lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第316便c の塊(ここまで)====
# ==== 第316便d の塊(ここから)====
# 第316便d(原仮定者の裁定(第118報)・AN423・AN424・AN416・AN422 ②・R249): 枝 d の新設 3 本(docs.satH316 —— 衛星 6 本の三体の診断の正本と文書・docs.paperSymbols316 —— 論文 1〜5 の
#   記号と記号表と脚注・lint.perfTargets316 —— perf の正本に測った対象の sha256 と Node の版)と、停止集合の版上げを読む lint.scopeStop・lint.regenScope・lint.regenChain・lint.scopeAll312・
#   第315便d の正本を読む docs.satK1_315・論文 1 を読む docs.symbols315・論文 2 の転記の p2sens.papersync・perf を読む lint.perfAbJit・正本の段の lint.stableHashPaths・CANON の lint.canon304・
#   lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.satH316 docs.paperSymbols316 lint.perfTargets316 lint.scopeStop lint.regenScope lint.regenChain lint.scopeAll312 docs.satK1_315 docs.symbols315 p2sens.papersync lint.perfAbJit lint.stableHashPaths lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第316便d の塊(ここまで)====
# ==== 第317便a の塊(ここから)====
# 第317便a(原仮定者の裁定(第119報)・AN431・R250): 枝 a の新設 2 本(docs.satMeas317a —— 衛星 6 本の測る量と予算の正本と文書・behavior.satMeas317a —— 測る量の lib の純関数〔片側ヤコビの
#   特異値・差の回帰の恒等式・会合周期・判定の格子〕)と、第316便d の正本を読む docs.satH316・正本の段の lint.regenScope・lint.stableHashPaths・lint.regenChain・CANON の lint.canon304・
#   lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.satMeas317a behavior.satMeas317a docs.satH316 lint.regenScope lint.stableHashPaths lint.regenChain lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第317便a の塊(ここまで)====
# ==== 第317便b の塊(ここから)====
# 第317便b(原仮定者の決断事項 AN431・R251): 枝 b の新設 2 本(docs.satN317b —— 衛星の物理の軸の正本〔G_loc の n = 2・1・0 × 核 K1-rule・K1-Y(n)・K2 —— 測る量 M0・
#   二体 → 三体〕と文書・behavior.satN317b —— 変種の本の作り手と判定の純関数)と、第316便d の正本を読む docs.satH316・正本の段の lint.regenScope・lint.stableHashPaths・
#   lint.regenChain・lint.scopeAll312・CANON の lint.canon304・lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.satN317b behavior.satN317b docs.satH316 lint.regenScope lint.stableHashPaths lint.regenChain lint.scopeAll312 lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第317便b の塊(ここまで)====
# ==== 第317便c の塊(ここから)====
# 第317便c(原仮定者の裁定(第119報)・同 補足 1・AN435・AN431・R252): 枝 c の新設 2 本(behavior.satCut317c —— 衛星の三体の切る変種の本〔受理・軸の分解の値・軸の経路・pairs と分母・
#   母惑星中心の写し〕・docs.satCut317c —— 切る変種の正本と文書)と、第316便d の正本を読む docs.satH316・正本の段の lint.stableHashPaths・CANON の lint.canon304・lint.regenScope・
#   lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.satCut317c docs.satCut317c docs.satH316 lint.regenScope lint.stableHashPaths lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第317便c の塊(ここまで)====
# ==== 第317便d の塊(ここから)====
# 第317便d(原仮定者の裁定(第119報)・AN431・AN432・R253): 枝 d の新設 2 本(docs.satAn317d —— 二体の解析の一次の率の表とトリトンの離心率ベクトルの表の量の正本と文書・
#   docs.paper3Key317d —— 論文 3 の保存の鍵の文)と、論文の記号を読む docs.paperSymbols316・入力の正本を読む docs.satH316・docs.satK1_315・正本の段の lint.stableHashPaths・
#   CANON の lint.canon304・lint.regenScope・lint.regenChain・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.satAn317d docs.paper3Key317d docs.paperSymbols316 docs.satH316 docs.satK1_315 lint.stableHashPaths lint.canon304 lint.regenScope lint.regenChain lint.sectionLookup313"
# ==== 第317便d の塊(ここまで)====
# ==== 第318便a の塊(ここから)====
# 第318便a(原仮定者の裁定(第120報)・AN427・AN383・AN429・AN430・AN433・R254): 枝 a の新設 7 本(lint.textRegistry318 —— 受理器の理由の文の表と文の登録簿・lint.toolStamp318 —— 刻印の道具の照合・
#   ui.symDisp318 —— 観測結果カードと監査ビューの下付き・lint.axialSymbol318 —— 軸の係数の表示 A_k・lint.docNames318 —— 版なしの文書名・docs.scopeProbe318 —— 鎖の費用の対照・docs.w318a —— 文書)と、
#   世代切替を受けた lint.scopeStop・lint.regenScope・lint.provenanceMeta・lint.canon303・lint.canon304・lint.presetText316c(同じブロックの lint.miscText316c)・lint.uiText316・lint.kappaSymbol315・
#   docs.symbols315(器の版 w315a-symbols-2)と、版なしの名の文書を読む docs.*・lint.betaBuild300・lint.regenChain・正本の段の lint.stableHashPaths・lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.textRegistry318 lint.toolStamp318 ui.symDisp318 lint.axialSymbol318 lint.docNames318 docs.scopeProbe318 docs.w318a lint.scopeStop lint.regenScope lint.provenanceMeta lint.canon303 lint.canon304 lint.presetText316c lint.uiText316 lint.kappaSymbol315 docs.symbols315 docs.bhDesignSync docs.families docs.fourValuesHistory docs.intake8 docs.issuesD68Explain docs.issuesSync docs.kf0Ledger docs.mappingRowsDeclared docs.noRetiredMention293 docs.noRetiredMention294 docs.retired docs.sampleStatus-sync docs.tallySource docs.tallySync docs.terminologyOpticalCamouflage docs.w310c lint.betaBuild300 lint.regenChain lint.stableHashPaths lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第318便a の塊(ここまで)====
# ==== 第318便b の塊(ここから)====
# 第318便b(原仮定者の指示(第120報)・AN436・AN437・AN439・AN440・AN442・R255): 枝 b の新設 2 本(behavior.satNext318b —— q11 の宣言の形の写し・V1a の pair の mask と分母・V3 の写し・
#   判定と回帰の純関数・短い走行・docs.satNext318b —— 衛星の次の正本と文書・第317便の記録の訂正)と、第317便c の正本を読む docs.satCut317c・正本の段の lint.stableHashPaths・
#   CANON の lint.canon304・lint.regenScope・lint.regenChain・lint.scopeStop・lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.satNext318b docs.satNext318b docs.satCut317c lint.stableHashPaths lint.canon304 lint.regenScope lint.regenChain lint.scopeStop lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第318便b の塊(ここまで)====
# ==== 第318便c の塊(ここから)====
# 第318便c(原仮定者の指示(第120報)・R256): 枝 c の新設 2 本(behavior.solar16Builtin318c —— 太陽系 16 体の内蔵の本の宣言と走り・docs.solar16Builtin318c —— 正本と文書)と、
#   世代切替を受けた docs.solar16Contract300(予約 id が内蔵に 1 本)・lint.presetText316b(並びの照合から新本を除く)・docs.sampleStatus-sync(root で beta だけの本を除く)・正本の段の lint.regenScope・lint.stableHashPaths・
#   lint.regenChain・CANON の lint.canon304・lint.qaHeapRelease310・lint.sectionLookup313・lint.scopeStop、QA_FAST で見付けた世代切替(ui.fidelity・ui.notclaim-real・lint.cLightTrue・behavior.geoMode・
#   preset.timeStd297・docs.timeStd297・後に入った本として外す behavior.wbgDirect302・preset.gLocPlanets302・docs.semic302・preset.revertGLoc303・behavior.invSq309・behavior.galaxial311)と lint.kappaSymbol315
#   (内蔵の本の数の式 W318C_S16 の behavior.shellSpinMassLaw・coreV2Migrate・coreV2ReplaceReport は上流の局所の定数 W284_CORE を読むので部分 QA で走らない —— フル QA で見る)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.solar16Builtin318c docs.solar16Builtin318c docs.solar16Contract300 lint.presetText316b docs.sampleStatus-sync docs.preset-table-sync preset.multiParticleContract behavior.inertialDragGate theory.refs-all preset.massPrecision preset.softeningFloor lint.regenScope lint.stableHashPaths lint.regenChain lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.scopeStop ui.fidelity ui.notclaim-real lint.cLightTrue behavior.geoMode preset.timeStd297 docs.timeStd297 behavior.wbgDirect302 preset.gLocPlanets302 docs.semic302 preset.revertGLoc303 behavior.invSq309 behavior.galaxial311 lint.kappaSymbol315"
# ==== 第318便c の塊(ここまで)====
# ==== 第318便d の塊(ここから)====
# 第318便d(原仮定者の指示(第120報)・AN438・R257): 枝 d の新設 2 本(docs.dragEst318d —— 銀河と太陽の引きずりの見積りの正本と文書・behavior.dragEst318d —— 読み口と解析の式・
#   節点の和の写し・maintain の帳簿の式の照合)と、正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・CANON の lint.canon304・lint.qaHeapRelease310・
#   lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.dragEst318d behavior.dragEst318d lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第318便d の塊(ここまで)====
# ==== 第319便a の塊(ここから)====
# 第319便a(原仮定者の指示(第121報)・AN447・AN468・AN469・R258): 枝 a の新設 2 本(behavior.axisHoldBalance319 —— 維持の型の源ごとの維持と釣り合いの口座の受理・同一・純関数の場面・
#   状態の契約・docs.axisHeat319 —— 正本と文書・PHYSICS〔第318便d〕の訂正の段落)と、維持の型の既存の 2 本(behavior.maintain309・docs.maintain309)・帳簿の欄(behavior.holdLedger310・
#   docs.pairHeat310)・維持の型の段の正本を読む docs.dragEst318d・正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.canon304・
#   lint.qaHeapRelease310・lint.sectionLookup313・lint.provenanceMeta・lint.presetText316c(受理器の理由の文の表)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisHoldBalance319 docs.axisHeat319 behavior.maintain309 docs.maintain309 docs.dragEst318d behavior.dragEst318d lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.provenanceMeta lint.presetText316c"
# ==== 第319便a の塊(ここまで)====
# ==== 第319便b の塊(ここから)====
# 第319便b(原仮定者の指示(第121報)・AN445・AN446・AN449・R259): 枝 b の新設 1 本(docs.srcRadius319 —— 引きずる側の半径 R_src の 3 案・分布した銀河の太陽系近傍・天体別の役割の表の
#   正本と文書・純関数の作り直し)と、正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・
#   lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.srcRadius319 lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第319便b の塊(ここまで)====
# ==== 第319便c の塊(ここから)====
# 第319便c(原仮定者の指示(第121報)・決断事項 AN454・統括の検証項目 R260): 枝 c の新設 1 本(docs.regenShort319c —— 再生成の段の短縮の記録と文書)と、履歴へ移した段の
#   docs.satMeas317a・docs.satN317b(履歴の世代の照合)・器の宣言と正本の刻印の lint.regenScope・lint.regenChain・lint.scopeAll312・lint.scopeStop・lint.stableHashPaths・
#   lint.provenanceMeta・lint.canon304
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.regenShort319c docs.satMeas317a docs.satN317b lint.regenScope lint.regenChain lint.scopeAll312 lint.scopeStop lint.stableHashPaths lint.provenanceMeta lint.canon304"
# ==== 第319便c の塊(ここまで)====
# ==== 第319便d の塊(ここから)====
# 第319便d(決断事項 AN460・AN461・AN462・AN455・R261): 枝 d の新設 2 本(lint.laterBooks319 —— 後に入った本の除外の理由の表・docs.w319d —— 三次元の本の数と較正の注と
#   帰属と受理の理由の文の領域の見積り)と、書き換えた QA(三次元の本を受理した宣言で数える 10 ブロック・較正の注の 2 ブロック・docs.sampleStatus-sync の原稿の世代)・lint.regenScope
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.laterBooks319 docs.w319d behavior.rayLensExcluded behavior.contactMode docs.coreCensus behavior.coreV2Migrate behavior.coreV2ReplaceReport behavior.shellSpinMassLaw behavior.geoMode docs.timeStd297 behavior.coord3dHaltAB299 docs.timeStd3d299 ui.notclaim-real ui.v59Text301 docs.sampleStatus-sync lint.regenScope"
# ==== 第319便d の塊(ここまで)====
# ==== 第320便a の塊(ここから)====
# 第320便a(原仮定者の回答(2026-10-30 —— AN475)・原仮定者の裁定(第122報)AN471・決断事項 AN471・AN474・AN475・R262): 枝 a の新設 2 本(behavior.srcHeat320 —— 読み (b) と源のモーメントの半径の
#   受理・同一・純関数の場面・状態の契約・チェックポイント・docs.srcHeat320 —— 正本と文書)と、版の世代で分けた第319便a の 2 本(behavior.axisHoldBalance319・docs.axisHeat319)・維持の型の既存の
#   本(behavior.maintain309・docs.maintain309・behavior.holdLedger310・docs.pairHeat310)・維持の型の純関数を読む docs.dragEst318d・behavior.dragEst318d・docs.srcRadius319・正本の段の lint 一式・
#   受理器の理由の文の表 lint.presetText316c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.srcHeat320 docs.srcHeat320 behavior.axisHoldBalance319 docs.axisHeat319 behavior.maintain309 docs.maintain309 behavior.holdLedger310 docs.pairHeat310 docs.dragEst318d behavior.dragEst318d docs.srcRadius319 lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.provenanceMeta lint.presetText316c lint.harnessSmoke303"
# ==== 第320便a の塊(ここまで)====
# ==== 第320便b の塊(ここから)====
# 第320便b(原仮定者の裁定(第122報)・決断事項 AN471・R263): 枝 b の新設 1 本(docs.jExplore320b —— 源の角運動量 J の確かめ・案2b の混成の導き直し・候補を並べて数える 6 天体の表の
#   正本と文書・純関数の作り直し)と、正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・
#   lint.qaHeapRelease310・lint.sectionLookup313・lint.harnessSmoke303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.jExplore320b lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303"
# ==== 第320便b の塊(ここまで)====
# ==== 第320便c の塊(ここから)====
# 第320便c(原仮定者の指示(第122報)・AN472・AN473・R264): 枝 c の新設 1 本(docs.nbCompose320c —— 太陽系近傍の銀河の軸の源の合成の正本と文書・純関数の作り直し)と、
#   正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・lint.qaHeapRelease310・
#   lint.sectionLookup313・新しい記号のコードの書式の lint.kappaSymbol315・煙試験の窓の表の lint.harnessSmoke303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.nbCompose320c lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.harnessSmoke303"
# ==== 第320便c の塊(ここまで)====
# ==== 第320便d の塊(ここから)====
# 第320便d(決断事項 AN478・AN481・AN477・AN455・R265): 枝 d の新設 3 本(lint.violationKinds320 —— lint の違反の種類と刻印の型以外を先に・lint.byproducts320 —— 段の副産物の md を段の書きに・
#   docs.w320d —— 名簿と分類・変異試験・SAMPLE_STATUS の来歴・文書)と、detail を書き換えた lint 5 本(lint.provenanceMeta・lint.regenScope・lint.stableHashPaths・lint.scopeAll312・lint.canon304)・
#   表を世代で読む lint.laterBooks319・器を直した段の正本を読む docs.invSq309・docs.invSq310・behavior.invSq309・docs.semic302・docs.sampleStatus-sync・再生成表の lint.regenChain
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.violationKinds320 lint.byproducts320 docs.w320d lint.provenanceMeta lint.regenScope lint.stableHashPaths lint.scopeAll312 lint.canon304 lint.laterBooks319 docs.invSq309 docs.invSq310 behavior.invSq309 docs.semic302 docs.sampleStatus-sync lint.regenChain"
# ==== 第320便d の塊(ここまで)====
# ==== 第321便a の塊(ここから)====
# 第321便a(原仮定者の予定(第123報)・R266): 枝 a の新設 2 本(behavior.geo2v3321a —— geoPN=2 の 3D の S1 の純関数の面への退化・回転共変・解析の場・初回の履歴・口座・今の門・
#   docs.geo2v3321a —— 正本と文書)と、正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・
#   lint.qaHeapRelease310・lint.sectionLookup313・煙試験の窓の表の lint.harnessSmoke303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.geo2v3321a docs.geo2v3321a lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303"
# ==== 第321便a の塊(ここまで)====
# ==== 第321便b の塊(ここから)====
# 第321便b(原仮定者の予定(第123報)「geoPN=3の予定: 連星サンプル群のgeoPN=3版を用意する」・R267): 枝 b の新設 1 本(docs.geo3Bin321b —— 在位の連星の一覧〔その場の宣言と照合〕・
#   同じ入力の geo1 参照 ↔ geo3 慣性版の兄弟の写しの量ごとの表・J の列の宣言の可否・NS の観測の自転の経路の材料・器と QA の名指しの除外〔その場の本文と照合〕の正本と文書)と、
#   正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・lint.qaHeapRelease310・
#   lint.sectionLookup313・煙試験の窓の表の lint.harnessSmoke303・後に入った本の除外の表の lint.laterBooks319
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.geo3Bin321b lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303 lint.laterBooks319"
# ==== 第321便b の塊(ここまで)====
# ==== 第321便c の塊(ここから)====
# 第321便c(原仮定者の予定(第123報)・原仮定者の回答(2026-10-31 —— AN489)・AN486・AN487・AN488・AN496・R268): 枝 c の新設 1 本(docs.galField321c —— geoPN=4 の一新の S1 の正本と文書・
#   場の純関数の作り直し)と、第320便c の lib を import する docs.nbCompose320c・第320便a の器を import する docs.srcHeat320・正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・
#   lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・lint.qaHeapRelease310・lint.sectionLookup313・新しい記号のコードの書式の lint.kappaSymbol315・
#   煙試験の窓の表の lint.harnessSmoke303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.galField321c docs.nbCompose320c docs.srcHeat320 lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.harnessSmoke303"
# ==== 第321便c の塊(ここまで)====
# ==== 第321便d の塊(ここから)====
# 第321便d(決断事項 AN502・AN493・R269): 枝 d の新設 2 本(behavior.srcMomentIdx321 —— sourceMoment.f の添字の守り〔受理の拒否の型〕・docs.w321d —— ゲートの後の samplestatus の段の道具と文書)と、
#   受理器を読む behavior.srcHeat320・docs.srcHeat320・受理器の理由の文の表 lint.textRegistry318・lint.presetText316c・PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.srcMomentIdx321 docs.w321d behavior.srcHeat320 docs.srcHeat320 lint.textRegistry318 lint.presetText316c lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第321便d の塊(ここまで)====
# ==== 第322便a の塊(ここから)====
# 第322便a(原仮定者の予定(第123報)・AN504・R270): 枝 a の新設 2 本(behavior.geo2flat322a —— geoPN=2 の 3D の輸送を dfmStep3 へ接続した步の面への退化・純関数との照合・初回の履歴・
#   保存と復帰・口座・門の表・平面の 3D 銀河の本・docs.geo2flat322a —— 正本と文書)と、世代切替を受けた第321便a の 2 本(behavior.geo2v3321a・docs.geo2v3321a —— 今の門を S2 の世代で読む)・
#   正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・lint.qaHeapRelease310・
#   lint.sectionLookup313・煙試験の窓の表の lint.harnessSmoke303(家族の表と SAMPLE_STATUS の生成領域は鎖の段 families・samplestatus が作り直す)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.geo2flat322a docs.geo2flat322a behavior.geo2v3321a docs.geo2v3321a lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303"
# ==== 第322便a の塊(ここまで)====
# ==== 第322便b の塊(ここから)====
# 第322便b(原仮定者の回答 AN499・AN505・AN492・AN508・R271): 枝 b の新設 2 本(behavior.binBooks322b —— 内蔵の 4 本の受理と兄弟の写しの同一・走行のビット・表示の 1 + (4/3)η・
#   docs.binBooks322b —— 正本と文書・NS の観測の自転の欄の設計)と、後に入った本の除外を宣言の条件へ移した QA 6 本(behavior.wbgDirect302・preset.gLocPlanets302・docs.semic302・
#   preset.revertGLoc303・behavior.invSq309・behavior.galaxial311)・lint.laterBooks319(世代切替)・docs.geo3Bin321b(S2 の本の世代切替)・ui.fidelity・正本の段の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.binBooks322b docs.binBooks322b behavior.wbgDirect302 preset.gLocPlanets302 docs.semic302 preset.revertGLoc303 behavior.invSq309 behavior.galaxial311 lint.laterBooks319 docs.geo3Bin321b ui.fidelity lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303"
# ==== 第322便b の塊(ここまで)====
# ==== 第322便c の塊(ここから)====
# 第322便c(決断事項 AN501・AN503・AN506・AN511・AN512・R272): 枝 c の新設 1 本(docs.fieldContract322c —— 外部場の輸送の力学の契約の導出と散逸のグループの集計の正本と文書・純関数の作り直し)と、
#   lib 版 2 にした第321便c の docs.galField321c(代理 J の直し —— 正本を作り直した)・正本の段の lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・
#   lint.provenanceMeta・CANON の lint.canon304・lint.qaHeapRelease310・lint.sectionLookup313・lint.kappaSymbol315・煙試験の窓の表の lint.harnessSmoke303
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.fieldContract322c docs.galField321c lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.harnessSmoke303"
# ==== 第322便c の塊(ここまで)====
# ==== 第322便d の塊(ここから)====
# 第322便d(決断事項 AN509・R273): 枝 d の新設 1 本(docs.w322d —— nslock の本ごとの行の再利用 --merge の門と配線・煙試験の --wide の全体の枠と未実行の段の終わりの行・
#   版名 QA の鍵の抜き出し tools/qa-keys.mjs・qapart の --batch と切り出しの lib)と、器 nslock の正本を読む docs.nsLockBranch・docs.binlockAxisDef・煙試験の道具の
#   lint.harnessSmoke303・lint.harnessSmoke304・名簿の docs.w320d(器の --merge の印)・器の領域と刻印の lint.regenScope・lint.provenanceMeta・lint.stableHashPaths・lint.scopeStop・
#   この脚本の lint.postMergeQaScript・PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.w322d docs.nsLockBranch docs.binlockAxisDef lint.harnessSmoke303 lint.harnessSmoke304 docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.postMergeQaScript lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第322便d の塊(ここまで)====
# ==== 第323便a の塊(ここから)====
# 第323便a(R275): 枝 a の新設 3 本(lint.conventionsCheck323 —— 規約の速い判定の道具と qa.mjs の式の照合・post-merge の ⓪・lint.qapartRequested323 —— qapart の要求した鍵の照合・
#   SKIP の数え方・列 0 の最上位の文の切り出し・上流の宣言の閉包・docs.w323a —— 文書)と、qa-keys の自己試験と qapart の --emit を読む docs.w322d・この脚本の lint.postMergeQaScript・
#   PHYSICS の節の lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.conventionsCheck323 lint.qapartRequested323 docs.w323a docs.w322d lint.postMergeQaScript lint.sectionLookup313"
# ==== 第323便a の塊(ここまで)====
# ==== 第323便b の塊(ここから)====
# 第323便b(原仮定者の指示(2026-11-01)・決断事項 AN517/AN518・R276): 枝 b の新設 3 本(lint.regenQuick323 —— 簡易一致確認の影の規則・窓の指紋・来歴 meta.verify の受理・記録の形 /
#   lint.regenOrderOnly323 —— 順序だけの依存・gate の速い判定・行だけの --gate / docs.w323b —— 文書)と、受理の口を足した lint.provenanceMeta・lint.canon304・lint.regenScope・
#   計画と鎖の関数を変えた lint.regenChain・lint.regenStableHash・lint.chainAggregate・lint.readyQueue311・lint.byproducts320・煙試験の道具の lint.harnessSmoke303・lint.harnessSmoke304・
#   違反の種類の lint.violationKinds320(lint の本文の刻印の型の文)・lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.regenQuick323 lint.regenOrderOnly323 docs.w323b lint.provenanceMeta lint.canon304 lint.regenScope lint.regenChain lint.regenStableHash lint.chainAggregate lint.readyQueue311 lint.byproducts320 lint.harnessSmoke303 lint.harnessSmoke304 lint.violationKinds320 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第323便b の塊(ここまで)====
# ==== 第323便c の塊(ここから)====
# 第323便c(決断事項 AN517・AN518・AN480・R277): 枝 c の新設 2 本(lint.quickWindows323 —— 窓の無い大きい 16 段の簡易の窓・synodic-299b の子プロセス 3 本・領域の宣言の無い段の REGEN_SCOPE・
#   docs.w323c —— 文書)と、煙試験の窓の表の lint.harnessSmoke303・lint.harnessSmoke304・docs.w322d・器の宣言と刻印の lint.regenScope・lint.provenanceMeta・lint.stableHashPaths・lint.scopeStop・
#   lint.scopeAll312・lint.regenChain・CANON の lint.canon304・宣言を足した 13 段の正本を読む QA(docs.twoBodyMesh・docs.rparCanonical・docs.meshV2Rpar・docs.nsLockLedgerRow・docs.rotorLedger・
#   docs.sphereKernel・docs.bgCompose・docs.bgpredict-sync・behavior.pairSlipSign)・朔望月の正本の docs.synodic299・lint.qaHeapRelease310・lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.quickWindows323 docs.w323c lint.harnessSmoke303 lint.harnessSmoke304 docs.w322d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 docs.twoBodyMesh docs.rparCanonical docs.meshV2Rpar docs.nsLockLedgerRow docs.rotorLedger docs.sphereKernel docs.bgCompose docs.bgpredict-sync behavior.pairSlipSign docs.synodic299 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第323便c の塊(ここまで)====
# ==== 第323便d の塊(ここから)====
# 第323便d(決断事項 AN428 ①・統括の検証項目 R278): 枝 d の新設 3 本(lint.provenanceIds323 —— 較正の行の安定した id の表の被覆・正本の rowId・判定の値の記録との照合 /
#   lint.qaRecheck323 —— 部分の再検査の補足の記録と samplestatus の口 / docs.w323d —— 文書)と、器 calaudit・samplestatus の正本を読む QA(行に rowId と要約 rowIds が足された
#   世代 —— docs.calaudit-sync・docs.calibration-verdict-sync・behavior.calauditStages・lint.calauditMergeKeyHash・lint.calauditDiagSplit・docs.periodContractRows・
#   docs.sampleStatus-sync・preset.statusLedger-sync・docs.tallySync)・刻印の lint.provenanceMeta・lint.stableHashPaths・lint.regenChain・この脚本の lint.postMergeQaScript・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.provenanceIds323 lint.qaRecheck323 docs.w323d docs.calaudit-sync docs.calibration-verdict-sync behavior.calauditStages lint.calauditMergeKeyHash lint.calauditDiagSplit docs.periodContractRows docs.sampleStatus-sync preset.statusLedger-sync docs.tallySync lint.provenanceMeta lint.stableHashPaths lint.regenChain lint.postMergeQaScript lint.qaHeapRelease310"
# ==== 第323便d の塊(ここまで)====
# ==== 第324便a の塊(ここから)====
# 第324便a(原仮定者の回答(2026-11-01 —— AN500)・決断事項 AN513・AN510・R279): 枝 a の新設 2 本(behavior.geo2thick324a —— disk の有限厚の宣言 thickness の受理・正準形・乱数の系列の分離・
#   h = 0 の旧署名・再抽選の上限・対の本 🥞🧇 の回転共変・AN510 の門・保存と復帰 / docs.geo2thick324a —— 正本と文書)と、世代切替を受けた QA(behavior.geo2flat322a ⑦ の三次元の geoPN=2 の本・
#   lint.presetText316b の並びの照合の除外・contactMode の写しの表 preset.multiParticleContract)・内蔵の数を読む QA・正本の段の lint 一式(家族の表と SAMPLE_STATUS の生成領域は鎖の段
#   families・samplestatus が作り直す)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.geo2thick324a docs.geo2thick324a behavior.geo2flat322a docs.geo2flat322a lint.presetText316b preset.multiParticleContract ui.physLock315 lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303 lint.conventionsCheck323"
# ==== 第324便a の塊(ここまで)====
# ==== 第324便b の塊(ここから)====
# 第324便b(決断事項 AN514・AN515・R280): 枝 b の新設 2 本(behavior.obsSpin324b —— 天体ごとの観測の自転 obsSpin の受理・拒否の 32 の場合・📟 と 🔸 の宣言・60 步のビット・
#   源の J の読み口と状態の自転の不変・本の文の数 / docs.obsSpin324b —— 正本と文書)と、本を足した便で数え上げの変わる QA(fidelity・c₀ の一律規約・光速の真値の一覧・三次元の本の並び —— ui.fidelity・
#   light.canonical-builtins・lint.cLightTrue・preset.clocksGravity)・受理器を読む lint.presetText316c・正本の段の lint 一式(lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・
#   lint.scopeAll312・lint.provenanceMeta・CANON の lint.canon304・lint.qaHeapRelease310・lint.sectionLookup313・煙試験の窓の表の lint.harnessSmoke303・規約の速い判定の lint.conventionsCheck323)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.obsSpin324b docs.obsSpin324b ui.fidelity light.canonical-builtins lint.cLightTrue preset.clocksGravity lint.presetText316c lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313 lint.harnessSmoke303 lint.conventionsCheck323"
# ==== 第324便b の塊(ここまで)====
# ==== 第324便c の塊(ここから)====
# 第324便c(統括の検証項目 R281): 枝 c の新設 4 本(lint.quickBoundary324c —— 簡易一致の欠測の境界・照合の数・自己比較の拒否・長期の量の名簿・nslock の影の照合の記録・
#   速い判定の実効値 / lint.calVolatile324c —— calaudit の揮発の欄〔h/2 の転記の来歴・置き場の html の sha〕/ lint.postMergeCounts324c —— post-merge の ③〜④ の 4 つの数・③′ の絞り・部分 QA で覆えない鍵の名簿 /
#   docs.w324c —— 文書)と、版を世代で受けた lint.regenQuick323・宣言の版と語彙の拡張を受けた lint.stableHashPaths・鎖の脚本の lint.regenChain・lint.regenOrderOnly323・
#   この脚本の lint.postMergeQaScript・qa-keys の docs.w322d・PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.quickBoundary324c lint.calVolatile324c lint.postMergeCounts324c docs.w324c lint.regenQuick323 lint.stableHashPaths lint.regenChain lint.regenOrderOnly323 lint.postMergeQaScript docs.w322d lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第324便c の塊(ここまで)====
# ==== 第324便d の塊(ここから)====
# 第324便d(決断事項 AN480・AN452・統括の検証項目 R282): 枝 d の新設 2 本(lint.resume324d —— 再開の型の lib の自己試験・同じ process の復帰の同一と否定対照・器の口の配線・
#   段が履歴で鎖に入らない / docs.satlong324d —— 門の正本・長い窓の正本〔あれば〕・文書)と、触った器と表の lint(lint.regenScope・lint.provenanceMeta・lint.stableHashPaths・
#   lint.scopeStop・lint.scopeAll312・lint.regenChain・lint.canon304・lint.harnessSmoke303・lint.qaHeapRelease310・lint.sectionLookup313)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.resume324d docs.satlong324d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第324便d の塊(ここまで)====
# ==== 第325便a の塊(ここから)====
# 第325便a(原仮定者の指示(2026-11-03)「再生成の段の対象が宣言なしの場合、html全体にしない」・統括の検証項目 R284): 枝 a の新設 2 本(lint.htmlPhys325a —— html の物理の部分の hash の
#   定義・門の小さな写し・移行の口・html 全体の段の棚卸しの表・台帳・計画 / docs.w325a —— 文書)と、対象一致の受け入れを足した lint.provenanceMeta・docs の 7 本(docs.d0audit-sync・
#   docs.d0sites-sync・docs.bgpredict-sync・docs.selfInertia-sync・docs.bgbudget-sync・docs.bgCompose・docs.sphereKernel)・計画の関数を変えた lint.regenChain・lint.regenScope・
#   lint.regenOrderOnly323・lint.regenQuick323・lint.violationKinds320(lint の本文の刻印の型の文)・正本の段の lint 一式・lint.qaHeapRelease310・lint.sectionLookup313
#   台帳: 鎖の後に node tools/regen-plan.mjs --htmlphys-record(物理の部分の宣言のある段の正本の刻印の html と今の html の行 —— 台帳 tests/data-w325a-htmlphys.json をコミット)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.htmlPhys325a docs.w325a lint.provenanceMeta docs.d0audit-sync docs.d0sites-sync docs.bgpredict-sync docs.selfInertia-sync docs.bgbudget-sync docs.bgCompose docs.sphereKernel lint.regenChain lint.regenScope lint.regenOrderOnly323 lint.regenQuick323 lint.violationKinds320 lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.canon304 lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第325便a の塊(ここまで)====
# ==== 第325便b の塊(ここから)====
# 第325便b(原仮定者の指示(第127報)・統括の検証項目 R285): 枝 b の新設 2 本(preset.sampleWords325b —— 在位の本の表示の欄の旧 gain 語・観測質量の f=1 の残り 0・照合の鍵の行名が残る・
#   金星と木星の内部熱は未解決・較正母集団の焦点 / docs.sampleWords325b —— 文書)と、古い文を世代で直した QA(docs.calPolicyText・preset.inertialDragPair・behavior.psrF1-1757・behavior.psrF1-1946・
#   behavior.psrF1-1534・ui.liveComparePeriodDef・preset.condRowsRenamed)・生成表の docs.sampleStatus-sync・preset.statusLedger-sync・docs.families・規約の速い判定の lint.conventionsCheck323・PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.sampleWords325b docs.sampleWords325b docs.calPolicyText preset.inertialDragPair behavior.psrF1-1757 behavior.psrF1-1946 behavior.psrF1-1534 ui.liveComparePeriodDef preset.condRowsRenamed docs.sampleStatus-sync preset.statusLedger-sync docs.families lint.conventionsCheck323 lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第325便b の塊(ここまで)====
# ==== 第325便c の塊(ここから)====
# 第325便c(原仮定者の指示(第127報)・統括の検証項目 R286): 枝 c の新設(docs.words325c —— 連鎖の玩具 5 本の説明の古い語・📟 の B の 139.4° の列・AN516 の数の訂正・文書)と、
#   説明を読む生成表の QA(docs.sampleStatus-sync・preset.statusLedger-sync・docs.families)・本の文を読む behavior.obsSpin324b・docs.obsSpin324b・lint.qaHeapRelease310・lint.sectionLookup313・規約の速い判定の lint.conventionsCheck323
#   AN526(📟 の A の傾きのノブ): behavior.j0737AxisKnob325c と、器と lib の版を上げた段 obsspin-324b の lint 一式(lint.stableHashPaths・lint.regenScope・lint.regenChain・lint.scopeStop・lint.scopeAll312・lint.provenanceMeta・lint.canon304・lint.harnessSmoke303)
#   AN525(旧方式の geoPN=4 の退役): docs.geo4old325c と、退役の集合と掲載の数を読む docs.noRetiredMention294・preset.spaceMeshRetired300・preset.retire298・preset.retired290b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.words325c behavior.j0737AxisKnob325c docs.geo4old325c docs.noRetiredMention294 preset.spaceMeshRetired300 preset.retire298 preset.retired290b docs.sampleStatus-sync preset.statusLedger-sync docs.families behavior.obsSpin324b docs.obsSpin324b lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.harnessSmoke303 lint.qaHeapRelease310 lint.sectionLookup313 lint.conventionsCheck323"
# ==== 第325便c の塊(ここまで)====
# ==== 第325便d の塊(ここから)====
# 第325便d(統括の検証項目 R287・決断事項 AN517/AN518 —— 簡易一致の本運用の前の試験): 枝 d の新設 5 本(lint.quickMutation325d —— 短窓の後だけ効く変異の影の試験 /
#   lint.quickEnvWin325d —— args/cmd の窓 6 段の環境変数の窓 / lint.quickEnv325d —— 環境の整合・枝 a との継ぎ目・暦の債務 / lint.quickGate325d —— 本運用の門の関数〔休眠〕/
#   docs.w325d —— 文書)と、版と窓の表を世代で受けた lint.regenQuick323・lint.quickBoundary324c・lint.quickWindows323・docs.w323c・煙試験の lint.harnessSmoke303・
#   PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.quickMutation325d lint.quickEnvWin325d lint.quickEnv325d lint.quickGate325d docs.w325d lint.regenQuick323 lint.quickBoundary324c lint.quickWindows323 docs.w323c lint.harnessSmoke303 lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第325便d の塊(ここまで)====
# ==== 第325便e の塊(ここから)====
# 第325便e(原仮定者の回答(2026-11-03 —— AN528)「実在天体なら、f=1に質量を修正。実在天体で無いならそのまま採用」・統括の検証項目 R288): 枝 e の新設 1 ブロック
#   (preset.realMassF1325e —— 在位の本の質量の倍率の宣言・🛞 の恒星の円盤の倍率 1・凍結の写し tests/fixtures/realmass-w325e.json / docs.realMassF1325e —— 文書)と、
#   世代で直した QA(behavior.ngc3198 —— W5b・preset.massLedger・docs.rotorLedger・docs.analogyLedger)・🛞 を読む段の正本の QA(behavior.sparc10・behavior.galaxyStateBranch・docs.galaxyChain・
#   docs.galaxyFieldContract・behavior.chainLedger・preset.fieldContract・docs.galField321c)・器を直した段(galfield-321c・analogy)の lint 一式・説明の語の preset.sampleWords325b・behavior.claimEffort297・生成表の docs.sampleStatus-sync・
#   preset.statusLedger-sync・docs.families・規約の速い判定の lint.conventionsCheck323・PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.realMassF1325e docs.realMassF1325e behavior.ngc3198 preset.massLedger docs.rotorLedger behavior.sparc10 behavior.galaxyStateBranch docs.galaxyChain docs.galaxyFieldContract behavior.chainLedger preset.fieldContract docs.analogyLedger docs.galField321c preset.sampleWords325b behavior.claimEffort297 docs.sampleStatus-sync preset.statusLedger-sync docs.families lint.stableHashPaths lint.regenScope lint.regenChain lint.scopeStop lint.scopeAll312 lint.provenanceMeta lint.canon304 lint.harnessSmoke303 lint.conventionsCheck323 lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第325便e の塊(ここまで)====
# ==== 第325便f の塊(ここから)====
# 第325便f(原仮定者の指示(2026-11-03)「「物理対応ロック Xₖ = G₀/c₀²」を常に有効にした場合の影響を調べる。…分類する」・統括の検証項目 R289): 枝 f の新設 2 本
#   (lint.xkLock325f —— 調べのデータ tests/data-w325f-xklock.json と今の html の照合〔新しい本・値の違う本は名指しで落ちる〕・在位の本の 3 分類・写像の影響の行・数 /
#   docs.xkLock325f —— 文書)と、qa.mjs の包みの lint.qaHeapRelease310・PHYSICS の節の lint.sectionLookup313(html・本の宣言・器の本文・正本は不変 —— 鎖の段は足さない)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.xkLock325f docs.xkLock325f lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第325便f の塊(ここまで)====
# ==== 第326便a の塊(ここから)====
# 第326便a(原仮定者の回答(2026-11-03 —— AN530)「ロックした方がDFMを理解し易いのでロックする。…」・決断事項 AN532(推奨 A —— 別のコミット)・統括の検証項目 R290): 枝 a の新設 3 本
#   (lint.physLockAlways326a —— 宣言の X_k が導出値・第325便f のデータとの照合〔分類 1・分類 2・満たした 56 本・退役 3 本〕・X_k のノブ 0・凍結の写し /
#   behavior.xkDerive326a —— 受理・既定値のマージ・読み込み・編集・セーブ・チェックポイント・⏮・A/B・退役の本はロックの外 / docs.xkLock326a —— 文書)と、
#   世代を直した既存の QA(lint.xkLock325f・ui.physLock315・physlock.ui-110・docs.retired・docs.noRetiredMention294 ほか —— PHYSICS〔第326便a〕の名指し)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.physLockAlways326a behavior.xkDerive326a docs.xkLock326a lint.xkLock325f ui.physLock315 physlock.ui-110 docs.retired docs.noRetiredMention294"
# ==== 第326便a の塊(ここまで)====
# ==== 第326便b の塊(ここから)====
# 第326便b(原仮定者の回答(2026-11-03 —— AN531)「gc3198DFM〔ngc3198DFM〕は、意図した挙動では無いので廃止し、将来的にgeoPN=4で作り直す。ngc3198は、対照無しのダークマターハローサンプルとする」・
#   統括の検証項目 R291): 枝 b の新設 1 ブロック(preset.ngc3198Halo326b —— 🛞 の退役・🌃 の家族の入口と説明・退役の see・原稿と生成物・凍結の写し tests/fixtures/retired-w326b.json /
#   docs.ngc3198Halo326b —— 文書 / behavior.ngc3198AbHalo326b —— 原仮定者の回答(2026-11-04 —— AN533)の 🌃 のワンタップ対照〔NFW ハローの有無〕)と、世代で直した QA(docs.retired —— 第326便b の世代と root の正本の世代・ui.pickerStatusAxes —— 未達の代表 🥏)・退役の集合と掲載の数を読む
#   docs.noRetiredMention294・lint.retiredRef302・preset.spaceMeshRetired300・preset.retire298・preset.retired290b・docs.geo4old325c・🛞 を ID で引く behavior.ngc3198(W5b —— 窓は広げない)・
#   preset.realMassF1325e・docs.realMassF1325e・生成表の docs.sampleStatus-sync・preset.statusLedger-sync・docs.families・退役の数と時間の宣言の世代を直した preset.revived292b・preset.timeStd297・
#   在位の別を直した lint.xkLock325f・機械鍵の出現数の docs.terminologyOpticalCamouflage・RETIRED_PRESETS の表で html の物理の部分の code が動く lint.htmlPhys325a・lint.provenanceMeta・規約の速い判定の lint.conventionsCheck323・
#   PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310(root の部分 QA でも docs.retired を回す —— 正本の退役の数は root の世代の分岐で読む)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS preset.ngc3198Halo326b docs.ngc3198Halo326b behavior.ngc3198AbHalo326b docs.retired ui.pickerStatusAxes docs.noRetiredMention294 lint.retiredRef302 preset.spaceMeshRetired300 preset.retire298 preset.retired290b docs.geo4old325c behavior.ngc3198 preset.realMassF1325e docs.realMassF1325e docs.sampleStatus-sync preset.statusLedger-sync docs.families preset.revived292b preset.timeStd297 lint.xkLock325f docs.terminologyOpticalCamouflage lint.htmlPhys325a lint.provenanceMeta lint.conventionsCheck323 lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第326便b の塊(ここまで)====
# ==== 第326便c の塊(ここから)====
# 第326便c(原仮定者の指示(第128報)「「選択粒子の編集」から、「減光」と「自動」を外す。「X」と「Y」を編集対象に加える」「「パラメータ」の「時空」から、「物理対応ロック」を外す。計算済みの「κ_D」「Xₖ」「Yₖ」を表示する」・
#   原仮定者の回答(2026-11-03 —— AN530)・統括の検証項目 R292 —— UI だけ): 枝 c の新設 3 本(ui.selEditXY326c —— 選択粒子の編集の x・y と外した欄 / ui.spacetimeDerived326c —— 時空の群の計算済みの 3 行 /
#   ui.pickerProc326c —— サンプルの選択の固有の処理のチップと絞り込み〔原仮定者の指示(2026-11-04)〕/ docs.w326c —— 文書)と、世代を直した QA(ui.sweep-auto-checkbox・ui.selEdit299・physlock.kt-derive・physlock.ui-110・wave124.ui・ui.symDisp316・ui.physLock315)・群と行を読む params.roles・
#   記号の lint.kappaSymbol315・docs.symbols315・i18n.toggle・budget.consistency・ui.wave96a・規約の速い判定の lint.conventionsCheck323・PHYSICS の節の lint.sectionLookup313・lint.qaHeapRelease310
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ui.selEditXY326c ui.spacetimeDerived326c ui.pickerProc326c docs.w326c ui.sweep-auto-checkbox ui.selEdit299 physlock.kt-derive physlock.ui-110 wave124.ui ui.symDisp316 ui.physLock315 params.roles lint.kappaSymbol315 docs.symbols315 i18n.toggle budget.consistency ui.wave96a lint.conventionsCheck323 lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第326便c の塊(ここまで)====
# ==== 第326便d の塊(ここから)====
# 第326便d(原仮定者の指示(第128報)「軸引きずりについて」「引きずり計算の補足」・統括の検証項目 R293): 枝 d の新設 3 本(lint.axialHeat326d —— 純関数の場面〔逆向きの 2 源の熱・
#   固定軸の支え・帳簿の閉じ・尺度の不定・負の Γ・凸包・厳密な 1 步〕/ behavior.axialRadius326d —— 今の html の 🗺️ の写しで R_d と R_src の独立の宣言・K1 の源ごとの軸の ω が正本と同じ /
#   docs.axialHeat326d —— 正本の門と表が PHYSICS〔第326便d〕に逐語・文書)と、新しい段 axialheat-326d の lint 一式(lint.regenScope・lint.provenanceMeta・lint.stableHashPaths・lint.scopeStop・
#   lint.scopeAll312・lint.regenChain・lint.canon304・lint.harnessSmoke303・lint.quickBoundary324c)・qa.mjs の包みの lint.qaHeapRelease310・PHYSICS の節の lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.axialHeat326d behavior.axialRadius326d docs.axialHeat326d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第326便d の塊(ここまで)====
# ==== 第326便e の塊(ここから)====
# 第326便e(原仮定者の回答(2026-11-03 —— AN527)「推奨で進める」・統括の検証項目 R294 —— 道具だけ・html は変えない): 枝 e の新設 5 本(lint.alwaysShadow326e —— 常時群 13 段の
#   html の物理の部分の門の影と鎖の後の照合の口 / lint.familiesTemp326e —— 家族の表の走査からドット始まりの一時ファイルを外す / lint.scopeObsSpin326e —— 領域 hash の版 7 /
#   lint.narrow326e —— 全部の本を領域に持つ段の絞りの探索 / docs.w326e —— 文書)と、世代を直した既存の 5 本(docs.families・lint.quickMutation325d・lint.quickGate325d・
#   lint.regenScope・docs.regenShort319c)と、正本の入力の宣言の lint.stableHashPaths
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.alwaysShadow326e lint.familiesTemp326e lint.scopeObsSpin326e lint.narrow326e docs.w326e docs.families lint.quickMutation325d lint.quickGate325d lint.regenScope docs.regenShort319c lint.stableHashPaths"
# ==== 第326便e の塊(ここまで)====
# ==== 第327便a の塊(ここから)====
# 第327便a(原仮定者の回答(2026-11-05 —— AN534・AN535・AN537)・統括の検証項目 R295 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.axialSum327a —— 角速度の和の族 S と族 E の純関数の場面
#   〔和と平均・細分の不変・受動の口・帳簿・尺度・配分・族 E の照合・採否・凸包・法則・根〕/ behavior.axialSum327a —— 今の html の 🗺️ の写しで族 S・族 E の解と金星の R_d の 2 点が正本と同じ /
#   docs.axialSum327a —— 正本の門と表が PHYSICS〔第327便a〕に逐語・第326便d の節の「第327便の更新」・文書)と、世代を直した lint.axialHeat326d(族 E の採否の直し —— lib 版 2・場面 14)と
#   docs.axialHeat326d・behavior.axialRadius326d(正本 axialheat-w326d を走らせ直した)・新しい段 axialsum-327a の lint 一式(lint.regenScope・lint.provenanceMeta・lint.stableHashPaths・
#   lint.scopeStop・lint.scopeAll312・lint.regenChain・lint.canon304・lint.harnessSmoke303・lint.quickBoundary324c)・qa.mjs の包みの lint.qaHeapRelease310・PHYSICS の節の lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.axialSum327a behavior.axialSum327a docs.axialSum327a lint.axialHeat326d docs.axialHeat326d behavior.axialRadius326d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第327便a の塊(ここまで)====
# ==== 第327便b の塊(ここから)====
# 第327便b(原仮定者の回答(2026-11-05 —— AN536)・統括の検証項目 R296 —— 診断だけ): 枝 b の新設 3 本(lint.galaxis327b —— 純関数の場面〔剛体回転・平らな曲線・ケプラーの半渦度とシア・
#   鏡映の核の向き・AN536 の符号の表・場の軸の反転の拒否・要る相対の角速度・平均の列が無い・格子の符号・口が 1 つの和の式〕と呼ぶだけの検査 / behavior.galaxis327b —— 今の html と
#   場の API で二つの経路を作り直して正本と照合 / docs.galaxis327b —— 正本の門と表が PHYSICS〔第327便b〕に逐語・文書)と、新しい段 galaxis-327b の lint 一式(lint.regenScope・lint.provenanceMeta・
#   lint.stableHashPaths・lint.scopeStop・lint.scopeAll312・lint.regenChain・lint.canon304・lint.harnessSmoke303・lint.quickBoundary324c)・qa.mjs の包みの lint.qaHeapRelease310・PHYSICS の節の lint.sectionLookup313
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.galaxis327b behavior.galaxis327b docs.galaxis327b lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第327便b の塊(ここまで)====
# ==== 第327便c の塊(ここから)====
# 第327便c(原仮定者の指示(2026-11-01)「今後は、サンプルの変更だけでは、全行程を再実行しない様にする」・原仮定者の回答(2026-11-04 —— AN543)・統括の検証項目 R297 —— 道具だけ・
#   html は変えない): 枝 c の新設 2 本(lint.narrowScope327c —— 鎖を狭める 4 件と名指しの段の領域・版の移行・変異の写し / docs.w327c —— 文書)と、世代を直した既存の 3 本
#   (lint.scopeStop・lint.htmlPhys325a・lint.scopeObsSpin326e —— 領域 hash の版 8・html の物理の部分の版 2)と、器の宣言と正本の刻印を照合する lint.regenScope・lint.provenanceMeta・docs.families
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.narrowScope327c docs.w327c lint.scopeStop lint.htmlPhys325a lint.scopeObsSpin326e lint.regenScope lint.provenanceMeta docs.families"
# ==== 第327便c の塊(ここまで)====
# ==== 第327便d の塊(ここから)====
# 第327便d(原仮定者の回答(2026-11-05 —— AN544・AN545)・統括の検証項目 R298 —— beta/index.html を変える): 枝 d の新設 4 本(lint.xkLock327d —— 出どころの口と受理 /
#   behavior.xkClampShown327d —— 赤の行と画面の ⚠ / behavior.xkExemptScope327d —— 経路の表 / docs.xkLock327d —— 文書)と、世代を直した既存の QA(XK_LOCK_VERSION の版の型 ——
#   lint.physLockAlways326a・behavior.xkDerive326a・docs.xkLock326a の塊と第326便の統括の照合 / ai.stabilize)と、ロックと退役の数を読む一式(physlock.*・docs.retired・groups.*)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.xkLock327d behavior.xkClampShown327d behavior.xkExemptScope327d docs.xkLock327d lint.physLockAlways326a behavior.xkDerive326a docs.xkLock326a ai.stabilize physlock.kt-derive physlock.ui-110 docs.retired groups.family-invariant groups.family-split groups.reorder"
# ==== 第327便d の塊(ここまで)====
# ==== 第327便e の塊(ここから)====
# 第327便e(原仮定者の指示(2026-11-05)「軸引きずりについて」・統括の検証項目 R299 —— 診断だけ・html は変えない): 枝 e の新設 3 本(lint.axialDiff327e —— 差分の型の純関数の場面
#   〔勾配の極限・比の頭打ち・自己の場が勝つ間の比例・規則の往復・鏡映の幾何・零点と跳び・系の帳簿・入力の拒否〕/ behavior.axialDiff327e —— 今の html の 🗺️ の写しで核の点と
#   金星の零点の区間の端が正本と同じ / docs.axialDiff327e —— 正本の門と表が PHYSICS〔第327便e〕に逐語・第327便a の節の「第327便e の更新」・文書)と、第327便a の節を読む
#   docs.axialSum327a(節に行を足した)・新しい段 axialdiff-327e の lint 一式(lint.regenScope・lint.provenanceMeta・lint.stableHashPaths・lint.quickBoundary324c・lint.narrowScope327c・docs.w320d)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.axialDiff327e behavior.axialDiff327e docs.axialDiff327e docs.axialSum327a lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.quickBoundary324c lint.narrowScope327c docs.w320d lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第327便e の塊(ここまで)====
# ==== 第327便f の塊(ここから)====
# 第327便f(原仮定者の指示(2026-11-05)「金星の逆行自転は、大気熱潮汐の影響と、地球との共鳴を採用する」「R_dはK1で固定し、観測の自転もトルクの釣り合いで進める」・統括の検証項目 R300 ——
#   診断だけ・html は変えない): 枝 f の新設 3 本(lint.venusTide327f —— 口の型の純関数の場面〔固体の潮汐の受動・熱潮汐の駆動と日射の供給・解析の枝・縮退の中立・共鳴の係数と 5 の比・
#   系の帳簿・振り子の分離線・入力の拒否〕/ behavior.venusTide327f —— 今の html の 🗺️ の写しで銀河と K1 の口のトルク・釣り合いの振幅・火星の正味のトルクが正本と同じ /
#   docs.venusTide327f —— 正本の門と表が PHYSICS〔第327便f〕に逐語・第327便e と第327便a の節の「第327便f の更新」・文書)と、節に行を足した docs.axialDiff327e・docs.axialSum327a・
#   新しい段 venustide-327f の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.venusTide327f behavior.venusTide327f docs.venusTide327f docs.axialDiff327e docs.axialSum327a lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.quickBoundary324c lint.narrowScope327c docs.w320d lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第327便f の塊(ここまで)====
# ==== 第328便a の塊(ここから)====
# 第328便a(原仮定者の回答(2026-11-05 —— AN551・AN552・AN553)・統括の検証項目 R301 —— 診断と契約だけ・html は変えない): 枝 a の新設 3 本(lint.fieldContract328a —— 場の API の opt-in の契約の
#   純関数の場面〔古い呼び出しのビット同一・形・欠測は null・拒否・u を変えない・直接の滑り・双対の同じ係数・二重に数えない・縮退のランク 1・腕と物質・枠と場・収束の印・由来〕と呼ぶだけの検査 /
#   behavior.fieldContract328a —— 今の html と場の API で古い呼び出し・太陽の位置の契約・太陽の式の閉じ・対照の列〔第327便b の正本と照合〕・双対の帳簿を作り直す / docs.fieldContract328a ——
#   正本の門と表が PHYSICS〔第328便a〕に逐語・第327便b の節の「第328便の更新」・文書)と、節に行を足した docs.galaxis327b・名簿の行の docs.w320d・新しい段 fieldcontract-328a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.fieldContract328a behavior.fieldContract328a docs.fieldContract328a docs.galaxis327b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第328便a の塊(ここまで)====
# ==== 第328便b の塊(ここから)====
# 第328便b(原仮定者の回答(2026-11-05 —— AN559・AN561・AN562・AN563・AN550・AN566)・統括の検証項目 R302 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.response328b —— 受け手の演算の
#   純関数の場面〔契約の形と欠測の null・球の平均・既定の列と否定対照・正の対照・一定でない例の拒否・慣性で配る型の応答の表・源の固定の列の帳簿・入力の拒否〕/ behavior.response328b ——
#   今の html の 🗺️ の写しで既定の列のエンジンの係数・金星の口のトルクと A・主の型の N_0・固定の列の A と外部の口座が正本と同じ / docs.response328b —— 正本の門と表が PHYSICS〔第328便b〕に逐語・
#   第327便a と第327便f の節の「第328便の更新」・文書)と、節に行を足した docs.axialSum327a・docs.venusTide327f・新しい段 response-328b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.response328b behavior.response328b docs.response328b docs.axialSum327a docs.venusTide327f lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.quickBoundary324c lint.narrowScope327c docs.w320d lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第328便b の塊(ここまで)====
# ==== 第328便c の塊(ここから)====
# 第328便c(統括の検証項目 R303・原仮定者の回答(2026-11-05 —— AN564 = A)—— 診断だけ・html は変えない): 枝 c の新設 3 本(lint.venusCoverage328c —— 第327便f の器の版 2 の件数の門と
#   件数をずらす変異 / lint.resPower328c —— 共鳴の口の仕事の契約の純関数の場面と resPort の等置・html に契約が無い / docs.w328c —— 表が PHYSICS〔第328便c〕に逐語・第327便f の節と
#   第327便の統括の節の「第328便の更新」・文書)と、器の版を上げて正本を作り直した段 venustide-327f の QA(lint.venusTide327f・behavior.venusTide327f・docs.venusTide327f —— 器の版を
#   名指ししないので世代は直していない)・節に行を足した第327便の統括の節を位置で読む docs.axialDiff327e・段の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.venusCoverage328c lint.resPower328c docs.w328c lint.venusTide327f behavior.venusTide327f docs.venusTide327f docs.axialDiff327e lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第328便c の塊(ここまで)====
# ==== 第329便a の塊(ここから)====
# 第329便a(原仮定者の方針(2026-11-07)・原仮定者の回答(2026-11-07 —— AN570・AN571・AN574・AN575)・統括の検証項目 R304 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.spinBias329a ——
#   偏りの口と比べる表の純関数の場面〔保存の口・契約の閉じ・平衡の位相と勾配・分離線と要る振幅・水星の 1 回対称の項・由来ごとの熱と結合の口・位相の模型の h と h/2・入力の拒否〕と呼ぶだけの検査 /
#   behavior.spinBias329a —— 今の html の 🗺️ の写しで入力・受動の口のトルク・受理器の s_d の読み口と守り・偏りの列の要る振幅が正本と同じ / docs.spinBias329a —— 正本の門と表が
#   PHYSICS〔第329便a〕に逐語・第327便f の節の「第329便の更新」・文書)と、節に行を足した第327便f の節を読む docs.venusTide327f・docs.w328c・docs.response328b・新しい段 spinbias-329a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.spinBias329a behavior.spinBias329a docs.spinBias329a docs.venusTide327f docs.w328c docs.response328b lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.quickBoundary324c lint.narrowScope327c docs.w320d lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第329便a の塊(ここまで)====
# ==== 第329便b の塊(ここから)====
# 第329便b(原仮定者の方針(2026-11-07)・原仮定者の回答(2026-11-07 —— AN568・AN569・AN570)・統括の検証項目 R305 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.galRot329b —— 既存理論の
#   ラベルと場の契約の版 2 の純関数の場面〔恒等式・物質線の反例・微分の型・ラベルの口・基準列と η・箱の集計/版 1 と同じ・回す枠・欠測は null・拒否・往復と相対の速さ・滑りと帳簿・ラベル〕と
#   fixture の照合〔sha256・生の文・第三者の写し・CSV の v_rot〕・呼ぶだけの検査 / behavior.galRot329b —— 今の html の 🌃 の写しで DFM の探り・場の API で版 2 の口・fixture で基準列を作り直す /
#   docs.galRot329b —— 正本の門と表が PHYSICS〔第329便b〕に逐語・第328便a の節の「第329便の更新」・文書)と、節に行を足した docs.fieldContract328a・名簿の行の docs.w320d・新しい段 galrot-329b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.galRot329b behavior.galRot329b docs.galRot329b docs.fieldContract328a docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313"
# ==== 第329便b の塊(ここまで)====
# ==== 第329便c の塊(ここから)====
# 第329便c(原仮定者の回答(2026-11-05 —— AN554 = A)・原仮定者の回答(2026-11-07 —— AN569)・統括の検証項目 R306 —— 道具だけ・html は変えない): 枝 c の新設 6 本(lint.contractSeam329c —— 契約の継ぎ目 /
#   lint.condSelect329c —— 条件で選ぶ本の宣言と変異の試験 / lint.alwaysShadowVolatile329c —— 常時群の影の揮発の欄 / lint.fixedWindow329c —— 固定の字数の窓の残り / lint.qaHeapDefault329c —— QA_FAST の heap の既定 /
#   docs.w329c)と、世代を直した lint.response328b・器の版を上げて正本を作り直した段 response-328b の QA・刻印の道具と再生成表を触った lint 一式・固定の字数の窓を「次の見出しまで」へ直した 86 鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.contractSeam329c lint.condSelect329c lint.alwaysShadowVolatile329c lint.fixedWindow329c lint.qaHeapDefault329c docs.w329c lint.response328b behavior.response328b docs.response328b lint.alwaysShadow326e docs.regenShort319c lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.qaOrder"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.d0audit-sync docs.d0sites-sync docs.bgpredict-sync docs.selfInertia-sync docs.bgbudget-sync docs.bgEquivalence docs.comovingAdvection docs.bgCompose docs.bgbudget2-sync docs.sphereKernel preset.earthMoonInertial docs.composeContract docs.coreCensus docs.emgrid-sync docs.geo3-sync ui.gwGroupMove ui.trailFollowFrame ui.liveComparePeriodDef docs.gwWindowDecl docs.moon3d298 docs.planets3d299 preset.saturnRing3d300 preset.approxMany301 behavior.gLoc302 docs.semic302 docs.inertialR2_303 docs.shell304 docs.pairNorm305 docs.sphereAxial307 docs.bevel308 docs.invSq309 docs.invSq310 docs.coreSpin311 docs.galaxial311 docs.galaxialRd312 docs.galaxialRdm313 docs.w308d docs.mdSweep310 docs.planet3_311 docs.decay312 docs.confirm312 docs.kappaM313 docs.rdExcess314 docs.planet3v3_313 docs.k1confirm313 docs.rdScale314 docs.k1outer314 docs.pn1x3d314 docs.rsExcess315 docs.inposK1_315 docs.satK1_315 docs.satH316 docs.satMeas317a docs.satN317b docs.satCut317c docs.satAn317d docs.paper3Key317d docs.satNext318b docs.solar16Builtin318c docs.dragEst318d docs.axisHeat319 docs.srcRadius319 docs.regenShort319c docs.srcHeat320 docs.jExplore320b docs.nbCompose320c docs.geo2v3321a docs.geo3Bin321b docs.galField321c docs.geo2flat322a docs.binBooks322b docs.fieldContract322c docs.obsSpin324b docs.geo2thick324a docs.geo4old325c docs.xkLock325f docs.xkLock326a docs.axialHeat326d docs.axialSum327a docs.galaxis327b docs.xkLock327d docs.axialDiff327e docs.venusTide327f docs.fieldContract328a docs.w328c"
# ==== 第329便c の塊(ここまで)====
# ==== 第330便a の塊(ここから)====
# 第330便a(原仮定者の整理(2026-11-08)・原仮定者の回答(2026-11-08 —— AN577・AN578・AN579)・統括の検証項目 R307 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.spinClass330a ——
#   分類と群・重みの定常・1 つの A・符号の表・内部熱の帳簿・測地の歳差・古典と節の歳差・窓の角の純関数の場面と呼ぶだけの検査・文献の値が paper/data の行と同じ値 / behavior.spinClass330a —— 今の html の
#   🗺️ の写しで入力・由来ごとのトルク・1 つの A・金星の符号・帳簿が正本と同じ / docs.spinClass330a —— 正本の門と表が PHYSICS〔第330便a〕に逐語・第329便a の節の「第330便の更新」・文書)と、
#   節に行を足した第329便a の節を読む docs.spinBias329a・新しい段 spinclass-330a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.spinClass330a behavior.spinClass330a docs.spinClass330a docs.spinBias329a lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.quickBoundary324c lint.narrowScope327c docs.w320d lint.qaHeapRelease310 lint.sectionLookup313 lint.fixedWindow329c"
# ==== 第330便a の塊(ここまで)====
# ==== 第330便b の塊(ここから)====
# 第330便b(原仮定者の整理(2026-11-08)・原仮定者の回答(2026-11-08 —— AN578・AN580)・統括の検証項目 R308 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.dragWeight330b ——
#   重みの式・自己の重みの型・連鎖の固定点・ジャイロ・密度波のラベルの純関数の場面と呼ぶだけの検査・回転する枠の欠測の修正〔第329便b の契約の lib-2〕の場面 /
#   behavior.dragWeight330b —— 今の html の 🗺️ の写しで受理器の試しと 3 体の β・円盤の連鎖・ジャイロ・密度波を作り直して正本と同じ / docs.dragWeight330b —— 正本の門と表が
#   PHYSICS〔第330便b〕に逐語・〔第329便b〕の節の「第330便の更新」・文書)と、世代を直した lint.galRot329b と節に行を足した docs.galRot329b・新しい段 dragweight-330b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.dragWeight330b behavior.dragWeight330b docs.dragWeight330b lint.galRot329b behavior.galRot329b docs.galRot329b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第330便b の塊(ここまで)====
# ==== 第330便c の塊(ここから)====
# 第330便c(原仮定者の回答(2026-11-08 —— AN584・AN585)・統括の検証項目 R309 —— 道具だけ・html は変えない): 枝 c の新設 3 本(lint.toolCheckProv330c —— 計画と lint の道具の照合を 1 つの関数に /
#   lint.physKeysGuard330c —— 名指しの段の physics の鍵の集合の守り / docs.w330c)と、道具の照合の関数を呼ぶ lint 一式(provenanceMeta・toolStamp318・canon304 ほか)・batchKeys を直した
#   版名 QA の束の QA(docs.w322d —— qa-keys の自己試験 ④ の期待を世代で直した)・§5.19 の窓を直した docs.nsLockLedgerRow・固定の字数の窓の lint.fixedWindow329c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.toolCheckProv330c lint.physKeysGuard330c docs.w330c docs.w322d docs.nsLockLedgerRow lint.fixedWindow329c lint.toolStamp318 lint.provenanceMeta lint.regenScope lint.canon304 lint.scopeAll312 lint.stableHashPaths lint.regenChain lint.scopeStop lint.condSelect329c lint.qaOrder"
# ==== 第330便c の塊(ここまで)====
# ==== 第331便a の塊(ここから)====
# 第331便a(原仮定者の決断(2026-11-09 —— AN586〜AN590)・原仮定者の回答(2026-11-09 —— AN591)・統括の検証項目 R310 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.coordTwist331a ——
#   座標則・自己の重みの宣言・口の登録と 4 条件・近点の一次の目安・通約・内部熱の 3 欄の純関数の場面と呼ぶだけの検査・lockTargets の宣言・入力の正本の値 / behavior.coordTwist331a —— 今の html の
#   🗺️ の写しで成分ごとの表・近点の目安・4 条件・地球と火星を作り直して正本と同じ / docs.coordTwist331a —— 正本の門と表が PHYSICS〔第331便a〕に逐語・文書)と、新しい段 coordtwist-331a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.coordTwist331a behavior.coordTwist331a docs.coordTwist331a docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第331便a の塊(ここまで)====
# ==== 第331便b の塊(ここから)====
# 第331便b(原仮定者の追記(2026-11-09)・原仮定者の決断(2026-11-09 —— AN593・AN595)・統括の検証項目 R311 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.centrifugal331b ——
#   回る枠の中の円軌道の釣り合い・枠の 2 つの読み・否定対照・円盤の枠の固定点の純関数の場面と呼ぶだけの検査 / behavior.centrifugal331b —— 今の html の 🗺️ と 💍 の宣言と fixture から
#   要る枠・AN593 B の格子・横の列・太陽系・環を作り直して正本と同じ / docs.centrifugal331b —— 正本の門と表が PHYSICS〔第331便b〕に逐語・文書)と、新しい段 centrifugal-331b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.centrifugal331b behavior.centrifugal331b docs.centrifugal331b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第331便b の塊(ここまで)====
# ==== 第331便c の塊(ここから)====
# 第331便c(原仮定者の整理(2026-11-09)・原仮定者の追記(2026-11-09)・統括の検証項目 R312 —— 診断だけ・html は変えない): 枝 c の新設 3 本(lint.k1Scale331c ——
#   G_loc の一次の分担・候補・K1 のスケールの読み・純粋な積分器・土星の環の振動数の純関数の場面と呼ぶだけの検査・文献の値の出典 / behavior.k1Scale331c —— 今の html で
#   t = 0 の印字と写しの宣言・正本の数値の表を作り直して同じ・在位の正本とのビット同一 / docs.k1Scale331c —— 正本の門と表 14 本が PHYSICS〔第331便c〕に逐語・文書)と、
#   新しい段 k1scale-331c の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.k1Scale331c behavior.k1Scale331c docs.k1Scale331c docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第331便c の塊(ここまで)====
# ==== 第331便d の塊(ここから)====
# 第331便d(原仮定者の依頼(2026-11-09)・統括の検証項目 R313 —— 文書と QA だけ・html は変えない): 枝 d の新設 2 本(lint.equations331d —— docs/EQUATIONS.md のプログラム版の抜粋が
#   名指しのファイルの名指しの関数の本体に在る・変異の自己試験・PHYSICS §5 の E の名の拾い漏れ / docs.equations331d —— ラベルと 4 つの部分・定数と在位の水星の正本・書かない語・置き場所)と、
#   PHYSICS と AI_SPEC の新しい文の係数記号の lint.kappaSymbol315・節の窓の lint.fixedWindow329c・節の引き方の lint.sectionLookup313・版名 QA の束の docs.w322d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.equations331d docs.equations331d lint.kappaSymbol315 lint.fixedWindow329c lint.sectionLookup313 docs.w322d"
# ==== 第331便d の塊(ここまで)====
# ==== 第331便e の塊(ここから)====
# 第331便e(原仮定者の補足(2026-11-09)・統括の検証項目 R314 —— 文書と QA だけ・html は変えない): 枝 e の新設 2 本(lint.phenomena331e —— 現象の状況一覧の照合の規則の自己試験と転記の表の形 /
#   docs.phenomena331e —— docs/PHENOMENA_STATUS.md の証拠の実在・語彙と件数・SAMPLE_STATUS の状況との対応と理由の欄・主な数の転記・PHYSICS〔第331便e〕・文書)と、PHYSICS・AI_SPEC・CHANGELOG を読む lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.phenomena331e docs.phenomena331e lint.kappaSymbol315 lint.fixedWindow329c lint.sectionLookup313 lint.qaHeapRelease310 docs.w322d docs.sampleStatus-sync"
# ==== 第331便e の塊(ここまで)====
# ==== 第332便a の塊(ここから)====
# 第332便a(原仮定者の補足(2026-11-10)・原仮定者の補足その3(2026-11-10)・統括の検証項目 R315 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.eqBand332a —— 帯の力〔宣言・未接続〕の形・尾・向き・強さ・
#   規則の型の一覧と純関数の場面と呼ぶだけの検査・文献の出典 / behavior.eqBand332a —— 今の html の 🗺️ と 💍 の宣言から環・公転面・揃える時間・物差し・球の核と帯の比べを作り直して
#   正本と同じ / docs.eqBand332a —— 正本の門と表 17 本が PHYSICS〔第332便a〕に逐語・文書)と、新しい段 eqband-332a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.eqBand332a behavior.eqBand332a docs.eqBand332a docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第332便a の塊(ここまで)====
# ==== 第332便b の塊(ここから)====
# 第332便b(原仮定者の補足(2026-11-10)・統括の検証項目 R316 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.transGeo2332b —— 場の式・解析の勾配・E2 の q = 0 と座標変換の回転・
#   第331便a の座標則との照らし・定常の輸送と第331便b の枠の式の純関数の場面と呼ぶだけの検査・物差しの宣言 / behavior.transGeo2332b —— 今の html の 💫 の写しでエンジンとの照らし・
#   同じ入力の表・NGC 3198・違いの分解・近似として読める範囲を作り直して正本と同じ / docs.transGeo2332b —— 正本の門と表が PHYSICS〔第332便b〕に逐語・文書)と、新しい段 transgeo2-332b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.transGeo2332b behavior.transGeo2332b docs.transGeo2332b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第332便b の塊(ここまで)====
# ==== 第333便a の塊(ここから)====
# 第333便a(原仮定者の整理(2026-11-10)・統括の検証項目 R317 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.rotDiff333a —— 3 列と型の一覧・走行の前の宣言・純関数の場面と呼ぶだけの検査・
#   慣性係数の表 / behavior.rotDiff333a —— 今の html の 🗺️ と 💍 の宣言から 3 列の表・s_d の表・写しのエンジンとの等価・揃いの表を作り直して正本と同じ / docs.rotDiff333a —— 正本の門と表 12 本が
#   PHYSICS〔第333便a〕に逐語・文書)と、新しい段 rotdiff-333a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.rotDiff333a behavior.rotDiff333a docs.rotDiff333a docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第333便a の塊(ここまで)====
# ==== 第333便b の塊(ここから)====
# 第333便b(原仮定者の整理(2026-11-10)・統括の検証項目 R318 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.axialField333b —— 統合した並進の場と受け手の差分・遠心の順行と逆行・
#   次数と単位の純関数の場面と呼ぶだけの検査 / behavior.axialField333b —— 今の html の 🗺️ の写しで場の表・今の軸の口の読み口・有限の受け手・遠心・次数と単位を作り直して正本と同じ /
#   docs.axialField333b —— 正本の門と表が PHYSICS〔第333便b〕に逐語・文書)と、新しい段 axialfield-333b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.axialField333b behavior.axialField333b docs.axialField333b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第333便b の塊(ここまで)====
# ==== 第333便c の塊(ここから)====
# 第333便c(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN597・AN598・AN600)・統括の検証項目 R319 —— 診断だけ・html は変えない): 枝 c の新設 3 本(lint.mercury3d333c —— 三次元の幾何の宣言・
#   効果の型の一覧と純関数の場面〔Gauss の平均・J₂ の独立の照合・対向 2 点の差分・切り口の式と第332便a の平均・連星の一次〕と呼ぶだけの検査・文献の出典 / behavior.mercury3d333c —— 今の html の 🌡️🌋🔴 の
#   宣言から幾何・今の組・G_loc の格子・統合した並進・回転の差分・対照を作り直して正本と同じ / docs.mercury3d333c —— 正本の門と表 11 本が PHYSICS〔第333便c〕に逐語・文書)と、新しい段 mercury3d-333c の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.mercury3d333c behavior.mercury3d333c docs.mercury3d333c docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第333便c の塊(ここまで)====
# ==== 第333便d の塊(ここから)====
# 第333便d(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN608)・統括の検証項目 R320 —— 診断だけ・html は変えない): 枝 d の新設 3 本(lint.nonCirc333d —— 非円軌道の低 N の円盤と
#   場の時間微分の純関数の場面と呼ぶだけの検査・器の宣言 / behavior.nonCirc333d —— 族と組・腕と分散の比べ・離散化・∂U/∂t の差分の照らし・共鳴の半径を作り直して正本と同じ・
#   第332便b の円盤との起点の照合 / docs.nonCirc333d —— 正本の門と表 8 本が PHYSICS〔第333便d〕に逐語・文書)と、新しい段 noncirc-333d の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.nonCirc333d behavior.nonCirc333d docs.nonCirc333d docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第333便d の塊(ここまで)====
# ==== 第333便e の塊(ここから)====
# 第333便e(原仮定者の整理(2026-11-10)・原仮定者の回答(2026-11-10 —— AN609・AN610)・統括の検証項目 R321 —— 文書と論文と QA だけ・html は変えない): 枝 e の新設 2 本
#   (lint.symbols333e —— 新しい文の旧い記号とコードの書式の外のコードの名前・変異の自己試験 / docs.symbols333e —— 対応表とコードの名前の実在・数式版・論文 10 本の位置と距離・
#   PHYSICS〔第333便e〕・文書)と、直した文書と論文を読む鍵(式の一覧・現象の一覧・論文の記号・論文 3 の鍵の文・裸のカッパ)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.symbols333e docs.symbols333e lint.equations331d docs.equations331d lint.phenomena331e docs.phenomena331e docs.paperSymbols316 docs.paper3Key317d docs.symbols315 lint.kappaSymbol315 lint.sectionLookup313 lint.qaHeapRelease310"
# ==== 第333便e の塊(ここまで)====
# ==== 第334便a の塊(ここから)====
# 第334便a(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN623・AN624)・統括の検証項目 R322 —— 診断だけ・html は変えない): 枝 a の新設 3 本(lint.heightLaw334a —— 高さ則の読みの候補・
#   範囲の物差し・扁平の則・回転楕円体の求積・厚みの対照の純関数の場面と呼ぶだけの検査・器の宣言 / behavior.heightLaw334a —— 範囲・高さの分布・比例の範囲・厚み・扁平・天体の表を作り直して正本と同じ・
#   比べる列が第333便a の lib と同じ / docs.heightLaw334a —— 正本の門と表 11 本が PHYSICS〔第334便a〕に逐語・文書)と、新しい段 heightlaw-334a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.heightLaw334a behavior.heightLaw334a docs.heightLaw334a docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第334便a の塊(ここまで)====
# ==== 第334便b の塊(ここから)====
# 第334便b(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN626・AN630)・統括の検証項目 R323 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.ledger334b —— 帳簿の純関数の
#   場面と呼ぶだけの検査・宣言 / behavior.ledger334b —— 押し・軸の応答・潮汐の対応・自己の割合と 1 系の窓を作り直して正本と同じ / docs.ledger334b —— 正本の門と表 9 本が
#   PHYSICS〔第334便b〕に逐語・文書)と、新しい段 ledger-334b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.ledger334b behavior.ledger334b docs.ledger334b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c"
# ==== 第334便b の塊(ここまで)====
# ==== 第334便c の塊(ここから)====
# 第334便c(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN633〜AN636)・統括の検証項目 R324 —— 診断だけ・html は変えない): 枝 c の新設 3 本(lint.mercuryNode334c —— 窓の宣言と
#   純関数の場面〔窓の和・面を変えたベクトル・面に垂直な力・並進と K1・揃えた自己の形・文献の式・ω に依らない面内の回転・帯の区間〕と呼ぶだけの検査・文献の出典と未照合の印 / behavior.mercuryNode334c ——
#   今の html の 🌡️🌋🔴 の宣言から窓・仮説・組み合わせ・文献の比・対照を作り直して正本と同じ / docs.mercuryNode334c —— 正本の門と表 13 本が PHYSICS〔第334便c〕に逐語・文書)と、新しい段 mercurynode-334c の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.mercuryNode334c behavior.mercuryNode334c docs.mercuryNode334c docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第334便c の塊(ここまで)====
# ==== 第334便d の塊(ここから)====
# 第334便d(原仮定者の整理(2026-11-11)・原仮定者の回答(2026-11-11 —— AN637・AN634・AN624)・統括の検証項目 R325 —— 診断だけ・html は変えない): 枝 d の新設 3 本(lint.binaryLaw334d —— 同期の零試験と
#   二体の同時発展の純関数の場面と呼ぶだけの検査・宣言 / behavior.binaryLaw334d —— 系の表・零試験・部分集合の格子・傾いた軸の行を今の html の 10 本から作り直して正本と同じ /
#   docs.binaryLaw334d —— 正本の門と表 12 本が PHYSICS〔第334便d〕に逐語・文書)と、新しい段 binarylaw-334d の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.binaryLaw334d behavior.binaryLaw334d docs.binaryLaw334d docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第334便d の塊(ここまで)====
# ==== 第334便e の塊(ここから)====
# 第334便e(原仮定者の回答(2026-11-11 —— AN638・AN640)・原仮定者の整理(2026-11-11)・統括の検証項目 R326 —— 診断だけ・html は変えない): 枝 e の新設 3 本(lint.gridFloor334e —— 固定の受け手の格子の場の
#   純関数の場面と呼ぶだけの検査・器の宣言〔誤差の幅の定義・目標・判定の比〕/ behavior.gridFloor334e —— 格子の受け手の主の離散化・幅と分解・目標・腕の比べ・星の点の受け手と第333便d の照らし・
#   高さの列を作り直して正本と同じ / docs.gridFloor334e —— 正本の門と表 17 本が PHYSICS〔第334便e〕に逐語・文書)と、新しい段 gridfloor-334e の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.gridFloor334e behavior.gridFloor334e docs.gridFloor334e docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第334便e の塊(ここまで)====
# ==== 第334便f の塊(ここから)====
# 第334便f(原仮定者の整理(2026-11-11)・統括の検証項目 R327 —— 文書と QA だけ・html は変えない): 枝 f の新設 2 本(lint.terms334f —— 引きずり 3 種の用語の表と
#   第333便の診断の式の項・変異の自己試験 / docs.terms334f —— 現象の一覧の更新した行と P33・PHYSICS〔第334便f〕・文書)と、直した文書を読む鍵(式の一覧・現象の一覧・記号)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.terms334f docs.terms334f lint.equations331d docs.equations331d lint.phenomena331e docs.phenomena331e lint.symbols333e docs.symbols333e lint.kappaSymbol315"
# ==== 第334便f の塊(ここまで)====
# ==== 第335便a の塊(ここから)====
# 第335便a(原仮定者の決断(2026-11-12)・原仮定者の回答(2026-11-12 —— AN641)・統括の検証項目 R328 —— beta/index.html の文字列の中の記号だけ・物理の部分は不変): 枝 a の新設 2 本
#   (lint.appSymbols335a —— html の文字列の中の旧い記号の分類と許可の一覧・変異の自己試験 / docs.appSymbols335a —— PHYSICS〔第335便a〕・AI_SPEC §220・CHANGELOG)と、
#   物理の部分の hash・説明文を読む鍵(第335便a で期待の記号を世代の注記つきで直した鍵を含む)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.appSymbols335a docs.appSymbols335a lint.htmlPhys325a lint.symbols333e lint.kappaSymbol315 lint.presetText316b ui.wbgSlider302 behavior.wbgDirect302 docs.words325c"
# ==== 第335便a の塊(ここまで)====
# ==== 第335便b の塊(ここから)====
# 第335便b(原仮定者の決断(2026-11-12 —— AN654・AN653・AN650)・原仮定者の補足(2026-11-12)・統括の検証項目 R329 —— 診断だけ・html は変えない): 枝 b の新設 3 本(lint.carryLedger335b ——
#   自己を運ぶ式・熱の口・供給の帳簿・T1 の部位の則の純関数と宣言 / behavior.carryLedger335b —— 正本の本の時刻の状態から表を作り直して正本と同じ / docs.carryLedger335b —— 正本の門と
#   表 11 本が PHYSICS〔第335便b〕に逐語・文書)と、新しい段 carryledger-335b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.carryLedger335b behavior.carryLedger335b docs.carryLedger335b docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.symbols333e lint.kappaSymbol315"
# ==== 第335便b の塊(ここまで)====
# ==== 第335便c の塊(ここから)====
# 第335便c(原仮定者の決断(2026-11-12)・原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN646・AN650・AN655・AN657)・統括の検証項目 R330 —— 診断だけ・html は変えない): 枝 c の新設 3 本
#   (lint.mercuryCombo335c —— 宣言と純関数の場面〔分解の閉じ・動径の成分・T1 の速さの指標・向きの基底・区間の和・当てはめ・単位の写し・入力の拒否〕と呼ぶだけの検査・文献の値の訂正 /
#   behavior.mercuryCombo335c —— 今の html の 🌡️🌋🔴 の宣言から分解・組み合わせ・区間・型・二次の結合・対照を作り直して正本と同じ / docs.mercuryCombo335c —— 正本の門と表が PHYSICS〔第335便c〕に逐語・文書)と、
#   文献の値を訂正した第334便c の 3 本と、新しい段 mercurycombo-335c の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.mercuryCombo335c behavior.mercuryCombo335c docs.mercuryCombo335c lint.mercuryNode334c behavior.mercuryNode334c docs.mercuryNode334c docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第335便c の塊(ここまで)====
# ==== 第335便d の塊(ここから)====
# 第335便d(原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN660〜AN664・AN650)・統括の検証項目 R331 —— 診断だけ・html は変えない): 枝 d の新設 3 本(lint.binaryTilt335d —— 同期の型・
#   求積・近点の通過の角の同時発展の純関数の場面と呼ぶだけの検査・宣言 / behavior.binaryTilt335d —— 系の表・同期の型・求積・部分集合を今の html の 11 本から作り直して正本と同じ /
#   docs.binaryTilt335d —— 正本の門と表 14 本が PHYSICS〔第335便d〕に逐語・文書)と、新しい段 binarytilt-335d の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.binaryTilt335d behavior.binaryTilt335d docs.binaryTilt335d docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第335便d の塊(ここまで)====
# ==== 第335便e の塊(ここから)====
# 第335便e(原仮定者の補足(2026-11-12)・原仮定者の決断(2026-11-12)・統括の検証項目 R332 —— 診断だけ・html は変えない): 枝 e の新設 3 本(lint.moonApsis335e —— 月の近点と太陽の有無の
#   純関数の場面と呼ぶだけの検査・宣言 / behavior.moonApsis335e —— 本の値と写しの規則・太陽なしの D0 と D1・判定と分解の表を今の html の 2 本から作り直して正本と同じ /
#   docs.moonApsis335e —— 正本の門と表 12 本が PHYSICS〔第335便e〕に逐語・文書)と、新しい段 moonapsis-335e の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.moonApsis335e behavior.moonApsis335e docs.moonApsis335e docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第335便e の塊(ここまで)====
# ==== 第335便f の塊(ここから)====
# 第335便f(原仮定者の補足(2026-11-12)・原仮定者の回答(2026-11-12 —— AN665)・原仮定者の回答(2026-11-11 —— AN638・AN640)・統括の検証項目 R333 —— 診断だけ・html は変えない): 枝 f の新設 3 本
#   (lint.elliptical335f —— 楕円銀河の型の模型の純関数の場面と呼ぶだけの検査・器の宣言〔模型・N・軟化・窓・作用の型・幅と効果の定義・判定の比〕/ behavior.elliptical335f —— 3 本の走行と
#   幅・効果・平衡の記録・対照の模型・h と h/2 を作り直して正本と同じ / docs.elliptical335f —— 正本の門と表 16 本が PHYSICS〔第335便f〕に逐語・文書)と、新しい段 elliptical-335f の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.elliptical335f behavior.elliptical335f docs.elliptical335f docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第335便f の塊(ここまで)====
# ==== 第335便g の塊(ここから)====
# 第335便g(原仮定者の決断(2026-11-12)・統括の検証項目 R334 —— 文書と QA だけ・html は変えない): 枝 g の新設 2 本(lint.terms335g —— 第334便の診断の式の項 EQ-34〜EQ-43 と
#   用語の表の更新・第334便f の照合の世代の写し・変異の自己試験 / docs.terms335g —— 現象の一覧の欄「第334便の調べ」・PHYSICS〔第335便g〕・文書)と、直した文書を読む鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.terms335g docs.terms335g lint.terms334f docs.terms334f lint.equations331d docs.equations331d lint.phenomena331e docs.phenomena331e lint.symbols333e docs.symbols333e lint.kappaSymbol315"
# ==== 第335便g の塊(ここまで)====
# ==== 第336便a の塊(ここから)====
# 第336便a(原仮定者の指示(2026-11-12 —— 第137報)・統括の検証項目 R335 —— 🌘 を第297便a の記録へ・朔望月の換算を外す): 枝 a の新設 3 本(lint.emRecord336a・behavior.emRecord336a・
#   docs.emRecord336a)と、🌘 の値・朔望月の換算・SYSTEM_PROMPT を読む鍵(世代の条件を足した鍵を含む)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.emRecord336a behavior.emRecord336a docs.emRecord336a prompt.spec-sync docs.uiText316 docs.refit297 docs.refit298 behavior.synodicClock299 docs.synodic299 docs.approx300 preset.refit301 behavior.approxMany301 preset.approxMany301 docs.emgrid-sync behavior.fitCond298 preset.earthReorg300 preset.revived292b preset.fitRole308 behavior.framePull lint.quickWindows323 lint.quickBoundary324c preset.sampleWords325b"
# ==== 第336便a の塊(ここまで)====
# ==== 第336便b の塊(ここから)====
# 第336便b(統括の検証項目 R336 —— 道具と QA だけ・html は変えない): 第335便の ① は FAIL 8 件のうち種類の印 〔違反の種類 w320d: …〕 を出す 2 件だけが要約の数に入り、
#   印のない 6 件が数の外にいた。**印のない FAIL は理由の文の末尾つきの一覧 $LOG/1-unmarked.txt(④ は $LOG/4-unmarked.txt)に書き、1 件でもあれば要約に
#   「‼ ① の印のない FAIL を 1 件ずつ読むこと(一覧 …)」を必ず出す**(tests/lib-w336b-unmarked.mjs —— 終了コードは従来どおり)。枝 b の新設 2 本(lint.unmarkedFail336b ——
#   要約の lib と kinds320 と第335便のログの抜粋の凍結・印を付けた鍵の経路 / docs.unmarkedFail336b —— 文書)と、印の形と要約を読む鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.unmarkedFail336b docs.unmarkedFail336b lint.violationKinds320 lint.postMergeQaScript lint.postMergeCounts324c lint.symbols333e lint.kappaSymbol315 docs.w320d lint.sectionLookup313"
unmarked336b() {   # $1 = ログ・$2 = 一覧のファイル・$3 = 段の印(① か ④)→ 要約に足す句(0 件なら空)
  [ -f "$1" ] || { echo ""; return; }
  local e353i; e353i=$([ -z "$(type -t pmerr353i)" ] || pmerr353i unmarked); node "$ROOT/tests/lib-w336b-unmarked.mjs" --unmarked "$1" --out "$2" --label "$3" 2>"${e353i:-/dev/null}" || echo "・‼ $3 の印のない FAIL の一覧が作れない(ログ $1 を 1 行ずつ読むこと —— 道具の stderr は $e353i)"
}
# ==== 第336便b の塊(ここまで)====
# ==== 第337便a の塊(ここから)====
# 第337便a(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R337 —— 探索の候補の表だけ・html は変えない): 枝 a の新設 2 本(behavior.supply337a —— 純関数の場面と
#   入力の正本〔第335便b〕から全部を作り直して正本と同じ・向きの表の符号・漸減・収支・対照の列 / docs.supply337a —— 正本の門と表 24 本が PHYSICS〔第337便a〕に逐語・文書)と、新しい段 supply-337a の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.supply337a docs.supply337a docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第337便a の塊(ここまで)====
# ==== 第337便b の塊(ここから)====
# 第337便b(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R338 —— 水星の赤道帯: 幾何の表・寄与の分解・赤道帯の回転の候補のノブの格子・持ち出し・積分器): 枝 b の新設 2 本
#   (behavior.mercuryband337b —— html を読まない・恒等式と作り直し / docs.mercuryband337b —— 正本の門と表が PHYSICS〔第337便b〕に逐語・文書)と、新しい段 mercuryband-337b の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.mercuryband337b docs.mercuryband337b lint.regenScope lint.stableHashPaths lint.provenanceMeta lint.symbols333e lint.kappaSymbol315 docs.w320d lint.sectionLookup313"
# ==== 第337便b の塊(ここまで)====
# ==== 第337便c の塊(ここから)====
# 第337便c(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R339 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.tidelock337c —— 2 つの座標系・ロックの判定・
#   角運動量の帳簿・秤動の周期の解と求積の部分集合を lib で作り直して正本と同じ・純関数の場面・呼ぶだけ・CSV の写しの値 / docs.tidelock337c —— 正本の門と表 23 本が PHYSICS〔第337便c〕に逐語・文書)と、
#   新しい段 tidelock-337c の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.tidelock337c docs.tidelock337c docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第337便c の塊(ここまで)====
# ==== 第337便d の塊(ここから)====
# 第337便d(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R340 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.accelloss337d —— 慣性移動の加減速の差の候補の
#   純関数の場面・T1 の行・長い走行の 1 本・5 系の上限を作り直して正本と同じ / docs.accelloss337d —— 正本の門と表 9 本が PHYSICS〔第337便d〕に逐語・文書)と、新しい段 accelloss-337d の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.accelloss337d docs.accelloss337d docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第337便d の塊(ここまで)====
# ==== 第337便e の塊(ここから)====
# 第337便e(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R341 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.fluid337e —— 純関数の場面〔1 要素 → 4 分割のビット同一・
#   row の積分器が第335便f の integrate と同一〕・T1 の N 256 の行と T2 の 2 本と環の 1 本の作り直し・解析の作り直し・保存する型の帳簿・N の依存の桁 / docs.fluid337e —— 正本の門と表が
#   PHYSICS〔第337便e〕に逐語・文書)と、新しい段 fluid-337e の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.fluid337e docs.fluid337e docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第337便e の塊(ここまで)====
# ==== 第337便f の塊(ここから)====
# 第337便f(原仮定者の指示(恒久)「サンプルの変更だけでは、全行程を再実行しない」・決断事項 AN702・AN709・統括の検証項目 R342 —— 道具と QA だけ・html は変えない):
#   入力の指紋を読む部分(JSON の経路 —— 器の JSON_READ_337F と meta.jsonRead337f)に絞る・id の列で読む関数の読みの宣言・文を読む段(器 pairnorm の ACCEPT_REASONS)。
#   枝 f の新設 3 本(lint.jsonPathInputs337f・lint.pairnormTextRead337f・docs.regenPaths337f)と、計画と刻印と鎖の道具を読む lint の一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.jsonPathInputs337f lint.pairnormTextRead337f docs.regenPaths337f lint.regenScope lint.stableHashPaths lint.regenChain lint.scopeAll312 lint.scopeStop lint.regenTools312 lint.toolStamp318 lint.toolCheckProv330c lint.physKeysGuard330c lint.provenanceMeta lint.canon303 lint.canon304 docs.charonAudit305 lint.symbols333e lint.kappaSymbol315 docs.w320d lint.sectionLookup313"
# ==== 第337便f の塊(ここまで)====
# ==== 第337便g の塊(ここから)====
# 第337便g(原仮定者の指示(2026-11-14 —— 第138報)・統括の検証項目 R343 —— 文書と QA だけ・html は変えない): 枝 g の新設 2 本(docs.equations337g —— 第335便の診断の式の項 EQ-44〜EQ-52・
#   §2a の第138報の用語・第335便g の照合の世代の写し / docs.policy337g —— 探索の方針の節・ノブの台帳・現象の一覧の欄「第335〜336便の調べ」・文書)と、直した文書を読む鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations337g docs.policy337g lint.terms335g docs.terms335g lint.terms334f docs.terms334f lint.equations331d docs.equations331d lint.phenomena331e docs.phenomena331e lint.symbols333e docs.symbols333e lint.kappaSymbol315"
# ==== 第337便g の塊(ここまで)====
# ==== 第337便h の塊(ここから)====
# 第337便h(統括の検証項目 R344 —— 道具と QA だけ・html は変えない): 第336便の post-merge は ① の途中でコンテナが再起動し(472/529 鍵)、root を対象にしても
#   beta の正本を読む鍵(docs.emgrid-sync)が root の対象で落ちてゲートが 1 回止まった。
#   (1) ① の済み印: tests/qa-preflight.mjs に --resume "$LOG/1-ckpt" を渡す(鍵ごとの結果を終わるたびに追記)。--resume <前のログの置き場> で同じ置き場から続き
#       (契約〔対象の html・tests/qa.mjs と preflight の指紋・鍵の一覧・Node の版・環境変数・作業の木〕が同じときだけ —— 違えば最初から・理由を 1 行)。
#       ① が途中で止まったら(終わりの行が無い)残りの qa.mjs の鍵を $LOG/1-remaining.txt に(preflight.* は入れない —— 部分 QA へ渡す一覧)。
#   (2) ④ の root の集合に**本便で直した・足した QA の鍵**を自動で足す(tests/lib-w337h-postmerge.mjs --changed-ids <便の基点> —— 基点と今の tests/qa.mjs の
#       add('<id>' の塊の差・静的。拾えなかった文と宣言の変更は数を出す)。root では beta 線の新設が SKIP になる(従来どおり SKIP の数を出す)。
#   枝 h の新設 4 本(lint.preflightResume337h・lint.rootSetAuto337h・lint.historyLeftovers337h・docs.postmerge337h)と、直した鍵(docs.emgrid-sync・境界の 3 鍵)と、
#   名残りの lint が包む鍵(docs.obsTime305・lint.harnessSmoke303・lint.regenQuick323)と、印と要約を読む鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.preflightResume337h lint.rootSetAuto337h lint.historyLeftovers337h docs.postmerge337h docs.emgrid-sync docs.regenShort319c lint.quickWindows323 lint.qaEvidenceStamp308 docs.obsTime305 lint.harnessSmoke303 lint.regenQuick323 lint.violationKinds320 lint.unmarkedFail336b docs.unmarkedFail336b lint.postMergeQaScript lint.postMergeCounts324c"
RESUME_LOG=""; BASE_REV="${POST_MERGE_BASE_REV:-}"
rootadd337h() {   # $1 = 便の基点(空なら便の番号から引く)→ 1 行目: 足す鍵・2 行目: 要約の句
  local rev="$1"
  [ "${POST_MERGE_ROOT_AUTO:-1}" = "0" ] && { echo ""; echo "本便で直した鍵は足さない(POST_MERGE_ROOT_AUTO=0)"; return; }
  local wv="${PMWAVE:-}"
  local e353i; e353i=$([ -z "$(type -t pmerr353i)" ] || pmerr353i wave-of-root); [ -n "$wv" ] || wv=$(node "$ROOT/tests/lib-w324c-postmerge.mjs" --wave-of "$ROOT/CHANGELOG.md" 2>"${e353i:-/dev/null}" || { echo "post-merge-qa: 便の番号が CHANGELOG.md から引けない(stderr は $e353i)" >&2; true; })
  [ -n "$rev" ] || { [ -n "$wv" ] && rev=$(node "$ROOT/tests/lib-w337h-postmerge.mjs" --wave-base "$wv" 2>/dev/null); }
  [ -n "$rev" ] || { echo ""; echo "本便で直した鍵は拾えなかった(便の基点が引けない —— --base-rev で渡す)"; return; }
  e353i=$([ -z "$(type -t pmerr353i)" ] || pmerr353i changed-ids); node "$ROOT/tests/lib-w337h-postmerge.mjs" --changed-ids "$rev" 2>"${e353i:-/dev/null}" || { echo ""; echo "本便で直した鍵は拾えなかった(道具の誤り —— stderr は $e353i)"; }
}
# ==== 第337便h の塊(ここまで)====
# ==== 第337便i の塊(ここから)====
# 第337便i(原仮定者の回答(2026-11-14 —— 第138報の回答)・統括の検証項目 R345 —— 診断だけ・html は変えない): 枝 i の新設 2 本(behavior.rotring337i —— 回転引きずりの純関数の場面・
#   環の 12 組の行と判定・水星の代表の行・対照・時間積分を作り直して正本と同じ / docs.rotring337i —— 正本の門と表 11 本が PHYSICS〔第337便i〕に逐語・文書)と、新しい段 rotring-337i の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.rotring337i docs.rotring337i docs.w320d lint.regenScope lint.provenanceMeta lint.stableHashPaths lint.scopeStop lint.scopeAll312 lint.regenChain lint.canon304 lint.harnessSmoke303 lint.quickBoundary324c lint.narrowScope327c lint.qaHeapRelease310 lint.sectionLookup313 lint.kappaSymbol315 lint.fixedWindow329c lint.symbols333e"
# ==== 第337便i の塊(ここまで)====
# ==== 第337便j の塊(ここから)====
# 第337便j(原仮定者の補足(2026-11-15 —— 第138報の補足 5)・統括の検証項目 R346 —— 診断だけ・html は変えない): 枝 j の新設 2 本(behavior.spinorbit337j —— 純関数の場面・T1 の対照〔第337便a の数〕・
#   T2 の符号の表の恒等式・時間積分を作り直して正本と同じ / docs.spinorbit337j —— 正本の門と表 18 本が PHYSICS〔第337便j〕に逐語・文書)と、新しい段 spinorbit-337j の lint 一式
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spinorbit337j docs.spinorbit337j"
# ==== 第337便j の塊(ここまで)====
# ==== 第337便k の塊(ここから)====
# 第337便k(原仮定者の回答(2026-11-15 —— 第138報の回答 2)・統括の検証項目 R347 —— 診断だけ・html は変えない): 枝 k の新設 2 本(behavior.gyrodrag337k —— 純関数の場面・T1〜T4 を作り直して
#   正本と同じ・第337便j の正本の符号と単位の率 / docs.gyrodrag337k —— 正本の門と表 11 本が PHYSICS〔第337便k〕に逐語・文書)と、新しい段 gyrodrag-337k の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyrodrag337k docs.gyrodrag337k"
# ==== 第337便k の塊(ここまで)====
# ==== 第337便l の塊(ここから)====
# 第337便l(原仮定者の回答(2026-11-15 —— 第138報の回答 3)・統括の検証項目 R348 —— 診断だけ・html は変えない): 枝 l の新設 2 本(behavior.bevel337l —— 純関数の場面・T1〜T4 を作り直して
#   正本と同じ・原文の 3 点・赤道面の符号・並進 0 で回転の分だけ・ノブ 0 で 0 / docs.bevel337l —— 正本の門と表 12 本が PHYSICS〔第337便l〕に逐語・文書)と、新しい段 bevel-337l の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bevel337l docs.bevel337l"
# ==== 第337便l の塊(ここまで)====
# ==== 第338便a の塊(ここから)====
# 第338便a(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・同 回答 5・統括の検証項目 R349 —— 文書と QA だけ・html は変えない): 枝 a の新設 2 本(docs.equations338a —— 第337便の候補の型の式の項
#   EQ-53〜EQ-62・「ノブの台帳」の欄・§2a の第338便の用語 / docs.policy338a —— ノブの台帳の 9 行の状態・印 knob-ledger:338・第338便の状態の更新・文書)と、世代の注記を足した鍵と文書を読む鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations338a docs.policy338a docs.equations337g docs.policy337g lint.equations331d docs.equations331d lint.terms334f lint.terms335g docs.phenomena331e lint.symbols333e docs.symbols333e lint.kappaSymbol315 docs.w320d lint.sectionLookup313"
# ==== 第338便a の塊(ここまで)====
# ==== 第338便b の塊(ここから)====
# 第338便b(原仮定者の回答(2026-11-15 —— 第138報の回答 5)・統括の検証項目 R350 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.bevelknob338b —— 純関数の場面・T2〜T4 を作り直して
#   正本と同じ / docs.bevelknob338b —— 正本の門と表が PHYSICS〔第338便b〕に逐語・文書)と、直した 2 本(behavior.bevel337l・docs.bevel337l —— 第337便l の版 2)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bevelknob338b docs.bevelknob338b"
# ==== 第338便b の塊(ここまで)====
# ==== 第338便c の塊(ここから)====
# 第338便c(原仮定者の指示(2026-11-15 —— 第139報)・統括の検証項目 R351 —— 道具・html は変えない): 枝 c の新設 5 本(lint.recheckScale338c —— 作り直しの照合を量ごとの尺度で・
#   lint.jsonCompare338c —— 正本の値の比べで来歴の欄を除く・lint.checkOrderAdded338c —— 鎖の後に足した段・lint.qaTouched338c —— 既存の QA の鍵の書き換え・docs.tools338c —— 文書)と、
#   照合を置き換えた 3 本(behavior.rotring337i・behavior.spinorbit337j・behavior.gyrodrag337k)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.recheckScale338c lint.jsonCompare338c lint.checkOrderAdded338c lint.qaTouched338c docs.tools338c behavior.rotring337i behavior.spinorbit337j behavior.gyrodrag337k"
# ==== 第338便c の塊(ここまで)====
# ==== 第338便d の塊(ここから)====
# 第338便d(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・統括の検証項目 R352 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.ringbook338d —— 純関数の場面・sets と T1〜T5 を作り直して
#   正本と同じ〔数は葉ごとに相対 1e-9・0 と書いた欄は両方 0〕・帳簿の閉じ / docs.ringbook338d —— 正本の門と表 12 本が PHYSICS〔第338便d〕に逐語・文書)と、新しい段 ringbook-338d の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ringbook338d docs.ringbook338d"
# ==== 第338便d の塊(ここまで)====
# ==== 第338便e の塊(ここから)====
# 第338便e(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・統括の検証項目 R353 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.spinfield338e —— 純関数の場面・器を走らせ直して
#   正本と照合〔数でない葉は完全一致・数は相対 1e-9・0 の葉は両方 0〕・k = 0 が第337便d と同じ / docs.spinfield338e —— 正本の門と表 11 本が PHYSICS〔第338便e〕に逐語・文書)と、新しい段 spinfield-338e の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spinfield338e docs.spinfield338e"
# ==== 第338便e の塊(ここまで)====
# ==== 第338便f の塊(ここから)====
# 第338便f(原仮定者の回答(2026-11-15 —— 第138報の回答 4)・統括の検証項目 R354 —— 診断だけ・html は変えない): 枝 f の新設 2 本(behavior.heatlock338f —— 純関数の場面・T1〜T4 を作り直して
#   正本と同じ〔数でない欄は完全一致・数は葉ごとに相対 1e-9・0 と書いた欄は両方 0〕・捕まる表の部分集合・呼ぶだけ / docs.heatlock338f —— 正本の門と表 16 本が PHYSICS〔第338便f〕に逐語・文書)と、新しい段 heatlock-338f の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.heatlock338f docs.heatlock338f"
# ==== 第338便f の塊(ここまで)====
# ==== 第339便a の塊(ここから)====
# 第339便a(原仮定者の回答(2026-11-14 —— AN712)・統括の検証項目 R355 —— beta の html を変える: 既定 OFF の physics の鍵 rotDragVert と探索用・未較正の本 🛟): 枝 a の新設 2 本
#   (behavior.rotvert339a —— 対象の html で器の measure を作り直して正本と同じ・候補の測り直し・physics の鍵の集合の守り・既定 OFF / docs.rotvert339a —— 正本の門・本の文・PHYSICS〔第339便a〕・文書)と、
#   新しい段 rotvert-339a の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.rotvert339a docs.rotvert339a"
# ==== 第339便a の塊(ここまで)====
# ==== 第340便a の塊(ここから)====
# 第340便a(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R356 —— 文書と QA だけ・html は変えない): 枝 a の新設 1 本(docs.dfmSummary340a —— PHYSICS〔第340便a〕の表 1〜表 4・
#   ノブの台帳の ⑩ の状態と第340便の状態の更新・docs/EQUATIONS.md の EQ-63〜EQ-69 と §2a の第140報の用語・AI_SPEC §248・CHANGELOG)と、世代の写しで読むように直した docs.equations338a・計算式の一覧を読む既存の鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.dfmSummary340a docs.equations338a docs.policy338a docs.equations337g docs.policy337g lint.equations331d docs.equations331d"
# ==== 第340便a の塊(ここまで)====
# ==== 第340便b の塊(ここから)====
# 第340便b(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R357 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.axialsplit340b —— 純関数の場面・T1〜T4 を作り直して
#   正本と同じ〔第338便c の recheckRun〕・独立の照合 / docs.axialsplit340b —— 正本の門と表が PHYSICS〔第340便b〕に逐語・文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axialsplit340b docs.axialsplit340b"
# ==== 第340便b の塊(ここまで)====
# ==== 第340便c の塊(ここから)====
# 第340便c(原仮定者の指示(2026-11-17 —— 第140報)・決断事項 AN770・統括の検証項目 R358 —— 鎖の道具・html は変えない): 枝 c の新設 2 本(lint.provenanceExclude340c —— 常時群の転記の来歴の欄の
#   除外〔具体の Pointer の許可の一覧〕の対照と実物の組・見積りの秒の後段・鎖の所要の見積り / docs.chainTools340c —— PHYSICS〔第340便c〕・AI_SPEC §250・CHANGELOG)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.provenanceExclude340c docs.chainTools340c"
# ==== 第340便c の塊(ここまで)====
# ==== 第340便d の塊(ここから)====
# 第340便d(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R359): 枝 d の新設 2 本(behavior.gyropath340d —— 器を走らせ直して正本と同じ〔第338便c の量ごとの尺度の照合〕・
#   恒等式と対照・口の帳簿の閉じ / docs.gyropath340d —— 正本の門・PHYSICS〔第340便d〕・文書)と、新しい段 gyropath-340d の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyropath340d docs.gyropath340d"
# ==== 第340便d の塊(ここまで)====
# ==== 第340便e の塊(ここから)====
# 第340便e(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R360 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.lightweight340e —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・門・呼ぶだけ / docs.lightweight340e —— 正本の門と表 12 本が PHYSICS〔第340便e〕に逐語・文書)と、新しい段 lightweight-340e の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.lightweight340e docs.lightweight340e"
# ==== 第340便e の塊(ここまで)====
# ==== 第340便f の塊(ここから)====
# 第340便f(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R361 —— 診断だけ・html は変えない): 枝 f の新設 2 本(behavior.heatsource340f —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・ρ = 1 の窓が第337便c の帯と同じ・呼ぶだけ / docs.heatsource340f —— 正本の門と表 14 本が PHYSICS〔第340便f〕に逐語・文書)と、新しい段 heatsource-340f の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.heatsource340f docs.heatsource340f"
# ==== 第340便f の塊(ここまで)====
# ==== 第340便g の塊(ここから)====
# 第340便g(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R362 —— 診断だけ・html は変えない): 枝 g の新設 2 本(behavior.fluidconv340g —— 純関数の場面・器を走らせ直して
#   正本と照合〔第338便c の recheckRun —— 数でない欄は完全一致・数は量ごとの尺度〕・呼ぶだけ / docs.fluidconv340g —— 正本の門と表 6 本が PHYSICS〔第340便g〕に逐語・文書)と、新しい段 fluidconv-340g の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.fluidconv340g docs.fluidconv340g"
# ==== 第340便g の塊(ここまで)====
# ==== 第340便h の塊(ここから)====
# 第340便h(原仮定者の指示(2026-11-17 —— 第140報)・統括の検証項目 R363 —— 診断だけ・html は変えない): 枝 h の新設 2 本(behavior.thinAngle340h —— 薄い角の回帰の試験・3 つの lib の式の形・
#   正本の 3 値の判定・変異の試しの記録 / docs.thinAngle340h —— PHYSICS〔第340便h〕・AI_SPEC §255・CHANGELOG・訂正の行)。段は足していない(作り直した段は既存の段)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.thinAngle340h docs.thinAngle340h"
# ==== 第340便h の塊(ここまで)====
# ==== 第341便a の塊(ここから)====
# 第341便a(原仮定者の回答と補足(2026-11-18 —— 第141報)・統括の検証項目 R364 —— 文書と QA だけ・html は変えない): 枝 a の新設 2 本(docs.report141_341a —— PHYSICS〔第341便a〕・
#   計算式の一覧の EQ-70〜EQ-77 と §2a・ノブの台帳の C_b の行・AI_SPEC §256・CHANGELOG / lint.gravityDef341a —— §2a の重力の今の定義)(docs.dfmSummary340a は第340便a の塊のまま —— 世代の写しで読む)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report141_341a lint.gravityDef341a"
# ==== 第341便a の塊(ここまで)====
# ==== 第341便b の塊(ここから)====
# 第341便b(原仮定者の回答(2026-11-18 —— 第141報)AN790・統括の検証項目 R365 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.bodycoef341b —— 純関数の場面・器を走らせ直して
#   正本と照合〔第338便c の recheckRun〕・C_b 1 と ½ が第340便b の正本の置き方 (b)・(a) と同じ・独立の照合 / docs.bodycoef341b —— 正本の門と表 13 本が PHYSICS〔第341便b〕に逐語・文書)と、新しい段 bodycoef-341b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bodycoef341b docs.bodycoef341b"
# ==== 第341便b の塊(ここまで)====
# ==== 第341便c の塊(ここから)====
# 第341便c(原仮定者の指示(2026-11-18 —— 第141報)・統括の検証項目 R366 —— 道具だけ・html は変えない): 枝 c の新設 3 本(behavior.judgeScale341c —— 3 値の判定の境界の回帰・呼び出しの一覧・
#   正本の 3 値・変異の試しの記録 / lint.stableRead341c —— d0audit・calcontract が calaudit を安定 hash で刻む・対照 / docs.tools341c —— PHYSICS〔第341便c〕・AI_SPEC §258・CHANGELOG)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.judgeScale341c lint.stableRead341c docs.tools341c"
# ==== 第341便c の塊(ここまで)====
# ==== 第341便d の塊(ここから)====
# 第341便d(原仮定者の回答(2026-11-17 —— 第140報の回答)・原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R367 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.oblatering341d ——
#   純関数の場面・器を走らせ直して正本と照合〔第338便c の recheckRun〕・球の源で区切りを細かくすると点の源へ寄るかの表・扁平率 0 で比 1・口の帳簿の閉じ / docs.oblatering341d —— 正本の門・PHYSICS〔第341便d〕・文書)と、
#   新しい段 oblatering-341d の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.oblatering341d docs.oblatering341d"
# ==== 第341便d の塊(ここまで)====
# ==== 第341便e の塊(ここから)====
# 第341便e(原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R368 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.lightmass341e —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・門・零試験・呼ぶだけ / docs.lightmass341e —— 正本の門と表が PHYSICS〔第341便e〕に逐語・文書)と、新しい段 lightmass-341e の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.lightmass341e docs.lightmass341e"
# ==== 第341便e の塊(ここまで)====
# ==== 第341便f の塊(ここから)====
# 第341便f(原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R369 —— 診断だけ・html は変えない): 枝 f の新設 2 本(behavior.gyroheat341f —— 零試験 5 と純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・分類の帯が第337便c と同じ・呼ぶだけ / docs.gyroheat341f —— 正本の門と表 8 本が PHYSICS〔第341便f〕に逐語・文書)と、新しい段 gyroheat-341f の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyroheat341f docs.gyroheat341f"
# ==== 第341便f の塊(ここまで)====
# ==== 第341便g の塊(ここから)====
# 第341便g(原仮定者の補足(2026-11-18 —— 第141報)・統括の検証項目 R370 —— 診断だけ・html は変えない): 枝 g の新設 2 本(behavior.plutocontrol341g —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・理想の円と相互ロックの零試験・呼ぶだけ / docs.plutocontrol341g —— 正本の門と表 13 本が PHYSICS〔第341便g〕に逐語・文書)と、新しい段 plutocontrol-341g の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.plutocontrol341g docs.plutocontrol341g"
# ==== 第341便g の塊(ここまで)====
# ==== 第342便a の塊(ここから)====
# 第342便a(原仮定者の補足 4(2026-11-18 —— 第141報)・原仮定者の回答 AN778・統括の検証項目 R371 —— アプリを変える枝): 新設 2 本(behavior.surfclock342a —— 粒子の表面の時計 tauSurf の
#   解析値・点の時計の不変・質量 0・軟化 0・表示の倍率・動く時計・合体と分裂の追随・説明の文の数 / docs.surfclock342a —— PHYSICS〔第342便a〕・AI_SPEC §263・CHANGELOG・🛟 の説明の文)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.surfclock342a docs.surfclock342a"
# ==== 第342便a の塊(ここまで)====
# ==== 第342便b の塊(ここから)====
# 第342便b(原仮定者の回答(2026-11-18 —— 第142報)AN806・統括の検証項目 R373 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.clockstop342b —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・零試験〔低速で全部の型が同じ・取り違えの恒等式・閉じた形と数値の積分〕・呼ぶだけ / docs.clockstop342b —— 正本の門と表 11 本が PHYSICS〔第342便b〕に逐語・文書)と、
#   新しい段 clockstop-342b の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.clockstop342b docs.clockstop342b"
# ==== 第342便b の塊(ここまで)====
# ==== 第342便c の塊(ここから)====
# 第342便c(原仮定者の回答(2026-11-18 —— 第142報)AN800・統括の検証項目 R374 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.oblateapprox342c —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・球の源で比 1・上下の対称・弦の体積の零試験・呼ぶだけ / docs.oblateapprox342c —— PHYSICS〔第342便c〕・AI_SPEC §266・CHANGELOG・段の行)と、新しい段 oblateapprox-342c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.oblateapprox342c docs.oblateapprox342c"
# ==== 第342便c の塊(ここまで)====
# ==== 第342便d の塊(ここから)====
# 第342便d(原仮定者の回答(2026-11-18 —— 第142報)AN827・統括の検証項目 R375 —— 診断だけ・html は変えない): 第340便d の器の訂正(扁平の経路の比を同じ物理の位置の球と比べる —— lib-2)の
#   新設 2 本(behavior.gyropathfix342d —— 独立の照合 360 個・旧い比の写しとの照合・変わった数 300 と符号 23・正本と同じ / docs.gyropathfix342d —— PHYSICS〔第342便d〕・訂正の文・AI_SPEC §267・CHANGELOG)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyropathfix342d docs.gyropathfix342d"
# ==== 第342便d の塊(ここまで)====
# ==== 第342便e の塊(ここから)====
# 第342便e(原仮定者の回答(2026-11-18 —— 第141報の回答)AN803・統括の検証項目 R376 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.powerball342e —— 零試験 7 と純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・η = 0 で第341便f と同じ・帳簿の残りの尺度・呼ぶだけ / docs.powerball342e —— 正本の門と表 6 本が PHYSICS〔第342便e〕に逐語・文書)と、新しい段 powerball-342e の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.powerball342e docs.powerball342e"
# ==== 第342便e の塊(ここまで)====
# ==== 第342便f の塊(ここから)====
# 第342便f(原仮定者の回答(2026-11-18 —— 第142報)・統括の検証項目 R377 —— 文書と照合の鍵だけ・html は変えない): 新設 2 本(docs.report142_342f —— PHYSICS〔第342便f〕の
#   回答 3 項の原文・AN800 の訂正の鎖・並べて読む所 4 つ・用語 4 つ・AI_SPEC §269・CHANGELOG / lint.equations342f —— EQ-78 の字と html の表面の時計の実装・EQ の番号の連続・
#   EQ-79〜EQ-83 と第341便の節の同じ字の式・抜粋は lib の定義の範囲)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report142_342f lint.equations342f"
# ==== 第342便f の塊(ここまで)====
# ==== 第342便g の塊(ここから)====
# 第342便g(原仮定者の回答(2026-11-18 —— 第142報)AN827・統括の検証項目 R372 —— html はヘルプの文と三次元の時計の表示だけ): 新設 3 本(behavior.surfclockAccept342g —— 表面の時計の受け入れの条件 1〜6・8・9・11 /
#   lint.tauSurfPairs342g —— tau と tauSurf を書く所の対 / docs.surfclockAccept342g —— PHYSICS〔第342便g〕・AI_SPEC §264・CHANGELOG・ヘルプの文)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.surfclockAccept342g lint.tauSurfPairs342g docs.surfclockAccept342g"
# ==== 第342便g の塊(ここまで)====
# ==== 第343便a の塊(ここから)====
# 第343便a(原仮定者の回答(2026-11-19 —— 第142報の回答 2・第143報)・統括の検証項目 R378 —— 文書と照合の鍵だけ・html は変えない): 新設 2 本(docs.report143_343a —— PHYSICS〔第343便a〕の
#   回答 2・補足・第143報の原文・訂正の鎖 2 本・用語・並べて読む所 4 つ・出どころの書き方の訂正・AI_SPEC §270・CHANGELOG / lint.equations343a —— EQ の番号の連続・
#   EQ-84〜EQ-86 と第342便の節の同じ字の式・抜粋は lib の定義の範囲・訂正の参照の行・EQ-78 の参照の行)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report143_343a lint.equations343a"
# ==== 第343便a の塊(ここまで)====
# ==== 第343便b の塊(ここから)====
# 第343便b(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN839・統括の検証項目 R379 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.partytime343b —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・零試験 4・見込みの式との差・T1 のコードの引用 / docs.partytime343b —— 正本の門と表 13 本が PHYSICS〔第343便b〕に逐語・文書)と、新しい段 partytime-343b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.partytime343b docs.partytime343b"
# ==== 第343便b の塊(ここまで)====
# ==== 第343便c の塊(ここから)====
# 第343便c(原仮定者の回答(2026-11-19 —— 第143報)AN853・統括の検証項目 R380 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.clockread343c —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・恒等式・極限の解析値と有限の列 / docs.clockread343c —— 正本の門と表 14 本が PHYSICS〔第343便c〕に逐語・文書)と、新しい段 clockread-343c の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.clockread343c docs.clockread343c"
# ==== 第343便c の塊(ここまで)====
# ==== 第343便d の塊(ここから)====
# 第343便d(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN841・AN842・統括の検証項目 R381 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.surfquad343d —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・極の試験・3 つの差の最大・42 条件の弦の列が第342便c の正本と葉ごとに同じ・呼ぶだけ / docs.surfquad343d —— PHYSICS〔第343便d〕・AI_SPEC §273・CHANGELOG・段の行)と、新しい段 surfquad-343d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.surfquad343d docs.surfquad343d"
# ==== 第343便d の塊(ここまで)====
# ==== 第343便e の塊(ここから)====
# 第343便e(原仮定者の回答(2026-11-19 —— 第142報の回答 2)AN843・AN844・統括の検証項目 R382 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.spintransfer343e —— 経路の型の保存の零試験 7・
#   器を走らせ直して第338便c の recheckRun で正本と照合・平面の比の閉じた形と 2 分で戻した角の差・呼ぶだけ / docs.spintransfer343e —— 正本の門と表が PHYSICS〔第343便e〕に逐語・文書)と、新しい段 spintransfer-343e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spintransfer343e docs.spintransfer343e"
# ==== 第343便e の塊(ここまで)====
# ==== 第343便f の塊(ここから)====
# 第343便f(統括の検証項目 R383・AN798・BL-132・BL-141 —— 道具と診断の器の判定の書き方だけ・html は変えない): 新設 3 本(behavior.judge3rest343f —— 第338便b の軸の上の行と門・
#   第338便e の secularSame / lint.chainResume343f —— tools/regen-chain.mjs の --resume-gate・--preflight を作り物の印の木で / docs.tools343f)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.judge3rest343f lint.chainResume343f docs.tools343f"
# ==== 第343便f の塊(ここまで)====
# ==== 第343便g の塊(ここから)====
# 第343便g(決断事項 AN807・AN822・統括の検証項目 R384 —— 診断だけ・html は変えない): 枝 g の新設 2 本(behavior.plutostate343g —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・入力の csv の sha・往復の差・第341便g の入力の列が第341便g の正本の数に戻る・呼ぶだけ / docs.plutostate343g —— 正本の門と表 12 本が
#   PHYSICS〔第343便g〕に逐語・文書)と、新しい段 plutostate-343g の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.plutostate343g docs.plutostate343g"
# ==== 第343便g の塊(ここまで)====
# ==== 第344便a の塊(ここから)====
# 第344便a(原仮定者の指示(2026-11-19 —— 第144報)・統括の検証項目 R385 —— 文書と照合の鍵だけ・html は変えない): 新設 2 本(docs.report144_344a —— PHYSICS〔第344便a〕の
#   第144報の原文・第143報の回答の在り処・題の表・用語・出どころの書き方をそろえた所・AI_SPEC §277・CHANGELOG / lint.equations344a —— EQ の番号の連続・EQ-87〜EQ-91 と各節の同じ字の式・欄・EQ-84 の訂正の参照)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report144_344a lint.equations344a"
# ==== 第344便a の塊(ここまで)====
# ==== 第344便b の塊(ここから)====
# 第344便b(原仮定者の回答(2026-11-19 —— 第143報の回答 2・回答 3)AN876・AN877・統括の検証項目 R386 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.partyconv344b —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・X_k の零試験(閉じた形と数値)・(0) と第343便b の lib の近点の照合 / docs.partyconv344b —— 正本の門と表 13 本が PHYSICS〔第344便b〕に逐語・文書)と、新しい段 partyconv-344b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.partyconv344b docs.partyconv344b"
# ==== 第344便b の塊(ここまで)====
# ==== 第344便c の塊(ここから)====
# 第344便c(原仮定者の回答(2026-11-19 —— 第143報の回答 3)AN879・統括の検証項目 R387 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.clockmid344c —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・零試験・atX1 の定義域 / docs.clockmid344c —— 正本の門と表 12 本が PHYSICS〔第344便c〕に逐語・文書)と、新しい段 clockmid-344c の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.clockmid344c docs.clockmid344c"
# ==== 第344便c の塊(ここまで)====
# ==== 第344便d の塊(ここから)====
# 第344便d(原仮定者の回答(2026-11-19 —— 第143報の回答 2・回答 3 AN876)・統括の検証項目 R388 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.dragconv344d —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・零試験 3・K1 の今の一次との差・T1 のコードの引用と引きずりの步に点の時計が無いこと / docs.dragconv344d —— 正本の門と表が PHYSICS〔第344便d〕に逐語・文書)と、新しい段 dragconv-344d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.dragconv344d docs.dragconv344d"
# ==== 第344便d の塊(ここまで)====
# ==== 第344便e の塊(ここから)====
# 第344便e(原仮定者の回答(2026-11-19 —— 第143報の回答 3)AN880・統括の検証項目 R389 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.spincompose344e —— 合成の型の零試験 7・
#   器を走らせ直して第338便c の recheckRun で正本と照合・参考の試作の表と閉じた形・三次元の残りの最小 = abs(sin ずれ)・呼ぶだけ / docs.spincompose344e —— 正本の門と表が PHYSICS〔第344便e〕に逐語・文書)と、新しい段 spincompose-344e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spincompose344e docs.spincompose344e"
# ==== 第344便e の塊(ここまで)====
# ==== 第344便f の塊(ここから)====
# 第344便f(統括の検証項目 R390・BL-148 —— 道具と QA だけ・html は変えない): 新設 3 本(lint.chainResume344f —— 入れ直しの判定の ⑤ の 3 種類の NG の分けと
#   文と欄の食い違い・作り物の印の木で --resume-gate / docs.tools344f / lint.libVersionImport344f —— qa.mjs の lib の版の文字の期待の数と直した所)と、
#   版の照合を書き直した鍵(lint.chainResume343f ほか第342便・第343便の 11 ブロック)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.chainResume344f docs.tools344f lint.libVersionImport344f lint.chainResume343f behavior.judge3rest343f behavior.clockstop342b behavior.clockread343c"
# ==== 第344便f の塊(ここまで)====
# ==== 第344便g の塊(ここから)====
# 第344便g(決断事項 AN807・AN822・AN885・統括の検証項目 R391 —— 診断だけ・html は変えない): 枝 g の新設 2 本(behavior.plutogm344g —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・入力の csv の sha・(1)(2) の列が第343便g の正本の数に戻る・往復の差・呼ぶだけ / docs.plutogm344g —— 正本の門と表 9 本が
#   PHYSICS〔第344便g〕に逐語・文書)と、新しい段 plutogm-344g の lint 一式(第337便i の塊で足した一式)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.plutogm344g docs.plutogm344g"
# ==== 第344便g の塊(ここまで)====
# ==== 第345便a の塊(ここから)====
# 第345便a(原仮定者の回答(2026-11-21 —— 第145報)・統括の検証項目 R392 —— 文書と照合の鍵だけ・html は変えない): 新設 2 本(docs.report145_345a —— PHYSICS〔第345便a〕の
#   第145報の決断事項 8 項の原文・訂正の鎖・論文の改訂案・題の表・用語・AI_SPEC §284・CHANGELOG / docs.sourceVerify345a —— docs/SOURCE_VERIFICATION.md の手順の 5 段・記録の 3 段・様式の欄・未照合の 3 件)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report145_345a docs.sourceVerify345a"
# ==== 第345便a の塊(ここまで)====
# ==== 第345便b の塊(ここから)====
# 第345便b(原仮定者の回答(2026-11-21 —— 第145報)AN921・統括の検証項目 R393 —— 道具と器と鍵・html は変えない): 枝 b の新設 3 本(lint.engineDeclared345b —— ページで探りを走らせた
#   数学関数の指紋が宣言 tests/data-w345-engine.json と同じ / behavior.engine345b —— lib の純関数の場面・変異・正本 tests/out/engine-345b.json と宣言の整合 / docs.engine345b —— 文書)と、新しい常時の段 engine-345b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.engineDeclared345b behavior.engine345b docs.engine345b"
# ==== 第345便b の塊(ここまで)====
# ==== 第345便c の塊(ここから)====
# 第345便c(原仮定者の回答(2026-11-21 —— 第145報)AN921・統括の検証項目 R394 —— 道具と鍵・html は変えない): 枝 c の新設 2 本(behavior.crossEngine345c —— 許容の純関数の場面と変異・
#   T1〜T3 と docs.sphereKernel と qapart の判定の形 / docs.crossEngine345c —— 文書)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.crossEngine345c docs.crossEngine345c"
# ==== 第345便c の塊(ここまで)====
# ==== 第345便d の塊(ここから)====
# 第345便d(原仮定者の回答(2026-11-21 —— 第145報)AN921・統括の検証項目 R395 —— 道具と診断・html は変えない): 枝 d の新設 3 本(behavior.perfengine345d —— 性能の測り直しの記録の形と
#   lib で作り直して同じ / docs.perfengine345d —— 表 5 本が PHYSICS〔第345便d〕に逐語・文書 / lint.perfExplicitBrowser345d —— tests/perf.mjs の明示のブラウザの約束)。段は足さない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.perfengine345d docs.perfengine345d lint.perfExplicitBrowser345d"
# ==== 第345便d の塊(ここまで)====
# ==== 第345便e の塊(ここから)====
# 第345便e(原仮定者の回答(2026-11-21 —— 第145報)「AN921: 推奨で進める」・統括の検証項目 R396 —— 道具と設定だけ・html は変えない): 枝 e の新設 3 本(lint.ciEngine345e —— Playwright 1.63.0 の固定と
#   lock・ci.yml の beta の上限 180 分・依存の導入の行 / lint.regenEngineInput345e —— ブラウザで測る段の判定・実行系の宣言を作り直しの計画と済み印の契約の入力に・
#   段 engine-345b の後に走る順序の辺・台帳 / docs.ciEngine345e —— 文書)と、鎖の道具を照らす既存の鍵。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.ciEngine345e lint.regenEngineInput345e docs.ciEngine345e"
# ==== 第345便e の塊(ここまで)====
# ==== 第346便a の塊(ここから)====
# 第346便a(原仮定者の回答(2026-11-21 —— 第145報の回答 2)「AN931: Bで進める」・統括の検証項目 R397 —— 中心の関数の直し C1 の文書と検査): 枝 a の新設 3 本(lint.coreSplit346a —— reactionPass への
#   逐語の移し替えの記録の hash・呼び出し 1 回・変異 / behavior.opttour346a —— 最適化が止まる本の記録〔段 opttour-346a〕と手元の 157 の門 / docs.coreSplit346a —— 文書)と、
#   予算を下げた lint.coreBudget・名を直した behavior.perfengine345d・docs.perfengine345d・表に行を足した docs.crossEngine345c・門を器へ移した docs.geo3-sync・docs.charonInput
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.coreSplit346a behavior.opttour346a docs.coreSplit346a lint.coreBudget docs.crossEngine345c docs.geo3-sync docs.charonInput"
# ==== 第346便a の塊(ここまで)====
# ==== 第346便b の塊(ここから)====
# 第346便b(原仮定者の回答(2026-11-21 —— 第145報の回答 3)・統括の検証項目 R398 —— 呼び名だけ): 枝 b の新設 2 本(lint.diskDragName346b —— 宣言の範囲の中の旧称 0 件と変異 /
#   docs.diskDragName346b —— 文書)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.diskDragName346b docs.diskDragName346b"
# ==== 第346便b の塊(ここまで)====
# ==== 第346便c の塊(ここから)====
# 第346便c(原仮定者の回答(2026-11-21 —— 第145報の回答 3)・統括の検証項目 R399): 枝 c の新設 4 本(ui.viewTiltDefault346c —— 視点の傾き θ の既定 +90・保存の扱い /
#   behavior.gravityMirror346c —— 一様重力の本 8 本の y の鏡映の受け入れ / ui.spinMarkerAxis346c —— 回転の印の面と三次元の自転軸 / docs.viewTilt346c —— 文書)と、
#   θ の既存の鍵・追従させた本の鍵。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ui.viewTiltDefault346c behavior.gravityMirror346c ui.spinMarkerAxis346c docs.viewTilt346c ui.viewTilt298 ui.tiltSwipe300 behavior.buoyancy behavior.convection projectile.layout field.uniform-gravity box.wall-restitution phasechange.observables"
# ==== 第346便c の塊(ここまで)====
# ==== 第347便a の塊(ここから)====
# 第347便a(原仮定者の回答(2026-11-21 —— 第145報の回答 1)AN925・統括の検証項目 R400 —— 文書と照合の鍵だけ・html と論文の本文は変えない): 新設 2 本(docs.paperPlan347a —— docs/PAPER_PLAN.md の
#   5 本 × 8 項・原文の引用の字・論文1 の未解決の一覧に AN904 の行・在位の本の数 / docs.report145_347a —— PHYSICS〔第347便a〕の回答の当たり所・構成案の要約・用語・AI_SPEC §292・README の 1 行)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.paperPlan347a docs.report145_347a"
# ==== 第347便a の塊(ここまで)====
# ==== 第347便b の塊(ここから)====
# 第347便b(原仮定者の回答(2026-11-21 —— 第145報)AN902・統括の検証項目 R401 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.convbody347b —— 純関数の場面・器の純関数の部分の作り直しと
#   第338便c の recheckRun・2 体と第344便b の数の照合・門 / docs.convbody347b —— 表が PHYSICS〔第347便b〕に逐語・文書)と、新しい段 convbody-347b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.convbody347b docs.convbody347b"
# ==== 第347便b の塊(ここまで)====
# ==== 第347便c の塊(ここから)====
# 第347便c(原仮定者の回答(2026-11-21 —— 第145報)AN904・統括の検証項目 R402 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.selfclock347c —— 純関数の零試験・器を走らせ直して
#   第338便c の recheckRun で正本と照合・イオンの見込みが〔第344便c〕の作り方と同じ数 / docs.selfclock347c —— 正本の門と表が PHYSICS〔第347便c〕に逐語・文書)と、新しい段 selfclock-347c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.selfclock347c docs.selfclock347c"
# ==== 第347便c の塊(ここまで)====
# ==== 第347便d の塊(ここから)====
# 第347便d(原仮定者の回答(2026-11-21 —— 第145報)「AN909: 推奨で進める」・統括の検証項目 R403 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.draglong347d —— 純関数の場面・器を走らせ直して
#   第338便c の recheckRun で正本と照合・長い走りの 1e4 周を走らせ直して照合・2 体の極限 / docs.draglong347d —— 正本の門と表が PHYSICS〔第347便d〕に逐語・文書)と、前の便の behavior.dragconv344d。新しい段 draglong-347d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.draglong347d docs.draglong347d behavior.dragconv344d"
# ==== 第347便d の塊(ここまで)====
# ==== 第347便e の塊(ここから)====
# 第347便e(原仮定者の回答(2026-11-21 —— 第145報)AN910・AN911・統括の検証項目 R404 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.spintorque347e —— 零試験 7・
#   器を走らせ直して第338便c の recheckRun で正本と照合・1 公転の平均の閉じた形・尺度の式・呼ぶだけ / docs.spintorque347e —— 正本の門と表が PHYSICS〔第347便e〕に逐語・文書)と、
#   新しい段 spintorque-347e・呼ぶ一覧を足した behavior.judgeScale341c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spintorque347e docs.spintorque347e behavior.judgeScale341c"
# ==== 第347便e の塊(ここまで)====
# ==== 第347便f の塊(ここから)====
# 第347便f(統括の検証項目 R405 —— 文書と照合の鍵だけ・html は変えない): 枝 f の新設 1 本(docs.equations347f —— 計算式の一覧の EQ-92〜EQ-96 の欄・式の字・抜粋と lib の照合・番号の連続)と、
#   世代の写しを足した第344便a・第345便a の照合と、計算式の一覧の全部を読む既存の鍵。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations347f docs.report144_344a lint.equations344a docs.report145_345a lint.equations331d docs.equations331d"
# ==== 第347便f の塊(ここまで)====
# ==== 第347便g の塊(ここから)====
# 第347便g(原仮定者の回答(2026-11-22 —— 第145報の回答 5)・統括の検証項目 R406 —— 文書と照合の鍵だけ・html と論文の本文は変えない): 枝 g の新設 1 本(docs.report145ans5_347g —— 構成案の回答 5 の所・
#   表 5a の鍵と退役の本の名・表 5b の節・PHYSICS〔第347便g〕・AI_SPEC §298)。照合を回答の後の状態に直した docs.paperPlan347a・docs.report145_347a は第347便a の塊のまま。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report145ans5_347g"
# ==== 第347便g の塊(ここまで)====
# ==== 第347便h の塊(ここから)====
# 第347便h(原仮定者の指示(2026-11-22 —— 第145報の補足 1)・統括の検証項目 R407 —— 診断だけ・html は変えない): 枝 h の新設 2 本(behavior.axisdiff347h —— 零試験 12・
#   器を走らせ直して第338便c の recheckRun で正本と照合・場の式を第321便a の lib と照合・呼ぶだけ / docs.axisdiff347h —— 原文の箇条・表と数の文が PHYSICS〔第347便h〕に逐語・文書)と、新しい段 axisdiff-347h
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisdiff347h docs.axisdiff347h"
# ==== 第347便h の塊(ここまで)====
# ==== 第347便i の塊(ここから)====
# 第347便i(原仮定者の回答(2026-11-22 —— 第145報の回答 8・回答 9)・統括の検証項目 R408 —— 診断だけ・html は変えない): 枝 i の新設 2 本(behavior.axisenergy347i —— 零試験 10・
#   器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と〔第347便h〕表 15 の (R1) を QA の中で別に照合・呼ぶだけ / docs.axisenergy347i —— 原文と表と数の文が PHYSICS〔第347便i〕に逐語・文書)と、新しい段 axisenergy-347i
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisenergy347i docs.axisenergy347i"
# ==== 第347便i の塊(ここまで)====
# ==== 第348便a の塊(ここから)====
# 第348便a(原仮定者の回答(2026-11-23 —— 第145報の回答 10)AN977・統括の検証項目 R409 —— 説明の文だけ・計算は変えない): 枝 a の新設 2 本(lint.dragApproxName348a —— 
#   q と kFrame の説明の文に「引きずり近似」・回答 4 の頃の句が今の文に無い・ほかの「引きずり近似」は基点と同じ数・変異 / docs.report145ans10_348a —— 回答 10 の 7 項の原文と
#   訂正の鎖と用語が PHYSICS〔第348便a〕に逐語・AI_SPEC §301)。変異の元の文を世代で選ぶ形にした lint.diskDragName346b は第346便b の塊で走る。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.dragApproxName348a docs.report145ans10_348a"
# ==== 第348便a の塊(ここまで)====
# ==== 第348便b の塊(ここから)====
# 第348便b(原仮定者の回答(2026-11-23 —— 第145報の回答 10)AN975・統括の検証項目 R410 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.spinreset348b —— 零試験 10・
#   器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と〔第347便i〕の正本を QA の中で別に照合・呼ぶだけ / docs.spinreset348b —— 原文と表と数の文が PHYSICS〔第348便b〕に逐語・アプリの行の引用が html に在る・文書)と、新しい段 spinreset-348b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spinreset348b docs.spinreset348b"
# ==== 第348便b の塊(ここまで)====
# ==== 第348便c の塊(ここから)====
# 第348便c(原仮定者の回答(2026-11-23 —— 第145報の回答 10)の AN976・統括の検証項目 R411 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.axisbalance348c —— 零試験 10・
#   器を走らせ直して第338便c の recheckRun で正本と照合・〔第347便h〕の正本と 120° の例と歳差の率の式を QA の中で別に照合・呼ぶだけ / docs.axisbalance348c —— 原文と表と数の文が PHYSICS〔第348便c〕に逐語・文書)と、新しい段 axisbalance-348c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisbalance348c docs.axisbalance348c"
# ==== 第348便c の塊(ここまで)====
# ==== 第348便d の塊(ここから)====
# 第348便d(原仮定者の指示(2026-11-22 —— 第145報の補足 1)・原仮定者の回答(2026-11-23 —— 第145報の回答 10)・統括の検証項目 R412 —— 診断だけ・html は変えない): 枝 d の新設 2 本
#   (behavior.diskaxis348d —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・今の式の列を第340便d の正本と照合・呼ぶだけ / docs.diskaxis348d —— 原文と表と数の文が
#   PHYSICS〔第348便d〕に逐語・文書)と、新しい段 diskaxis-348d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.diskaxis348d docs.diskaxis348d"
# ==== 第348便d の塊(ここまで)====
# ==== 第348便e の塊(ここから)====
# 第348便e(原仮定者の回答(2026-11-21 —— 第145報)AN902・推奨で進める項 AN954 → AN980・統括の検証項目 R413 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.moonwindow348e —— 純関数の場面・
#   短い部分を走らせ直して第338便c の recheckRun で正本と照合・〔第347便b〕の正本の行と照合・零試験のノブと変異・固定の比べる列の候補の行・呼ぶだけ / docs.moonwindow348e —— 表が PHYSICS〔第348便e〕に逐語・文書)と、新しい段 moonwindow-348e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.moonwindow348e docs.moonwindow348e"
# ==== 第348便e の塊(ここまで)====
# ==== 第348便f の塊(ここから)====
# 第348便f(原仮定者の回答(2026-11-23 —— 第145報の回答 10)AN981・統括の検証項目 R414 —— 検査の設定と戻り止めと文書だけ・html と paper/ の中は変えない): 枝 f の新設 1 本(lint.paperRunner348f ——
#   論文の検査 4 本の runs-on と頭の注・ci.yml と nightly.yml の宣言の一覧・TeX を使う/使わないの一覧と yml の中身)と、paper2.yml と nightly.yml を読む既存の lint.nightlyPaper2。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.paperRunner348f lint.nightlyPaper2"
# ==== 第348便f の塊(ここまで)====
# ==== 第348便g の塊(ここから)====
# 第348便g(統括の検証項目 R415 —— 文書と照合の鍵だけ・html は変えない): 枝 g の新設 1 本(docs.equations348g —— 計算式の一覧の EQ-97〜EQ-102 の欄・式の字・抜粋と lib の照合・番号の連続〔3 桁〕)と、
#   世代の写しを足した第347便f・第345便a の照合と、計算式の一覧の全部を読む既存の鍵。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations348g docs.equations347f docs.report145_345a lint.equations331d docs.equations331d"
# ==== 第348便g の塊(ここまで)====
# ==== 第348便h の塊(ここから)====
# 第348便h(原仮定者の指示(2026-11-23 —— 第145報の補足 2)・統括の検証項目 R416 —— 診断だけ・html は変えない): 枝 h の新設 2 本(behavior.axisgeo3_348h —— 零試験 10・器を走らせ直して
#   第338便c の recheckRun で正本と照合・〔第347便h〕〔第348便b〕〔第348便c〕の正本と照合・呼ぶだけ / docs.axisgeo3_348h —— 原文と表と数の文が PHYSICS〔第348便h〕に逐語・文書)と、新しい段 axisgeo3-348h
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisgeo3_348h docs.axisgeo3_348h"
# ==== 第348便h の塊(ここまで)====
# ==== 第348便i の塊(ここから)====
# 第348便i(原仮定者の指示(2026-11-23 —— 第145報の補足 2)・原仮定者の指示(2026-11-22 —— 第145報の補足 1)・統括の検証項目 R417 —— 診断だけ・html は変えない): 枝 i の新設 2 本
#   (behavior.diskgeo3_348i —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・〔第348便d〕の列と第347便h の場への極限と第309便a の閉じた式を QA の中で別に照合・呼ぶだけ /
#   docs.diskgeo3_348i —— 原文と場の式の表と棚卸しと表と数の文が PHYSICS〔第348便i〕に逐語・文書)と、新しい段 diskgeo3-348i
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.diskgeo3_348i docs.diskgeo3_348i"
# ==== 第348便i の塊(ここまで)====
# ==== 第350便a の塊(ここから)====
# 第350便a(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-23 —— 第146報)・統括の検証項目 R418 —— 文書だけ・html は変えない): 枝 a の新設 2 本
#   (docs.report146_350a —— 第146報の文の当たり所の表・新しい句 6 つ・訂正の鎖が PHYSICS〔第350便a〕に逐語・当時の文が過去の節に残る・変異 /
#   lint.bgAxialTerm350a —— 用語「背景軸引きずり」の定義の文・公開の文書に private の文書の名と第350便の文に外の検討の名が無い・変異)。段は無い
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report146_350a lint.bgAxialTerm350a"
# ==== 第350便a の塊(ここまで)====
# ==== 第350便b の塊(ここから)====
# 第350便b(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R419 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.sphereconv350b —— 零試験 8・器を走らせ直して
#   第338便c の recheckRun で正本と照合・共通の点検の数と〔第348便h〕の正本の天体の行を QA の中で別に照合・呼ぶだけ / docs.sphereconv350b —— 原文と読みの表と表と数の文が PHYSICS〔第350便b〕に逐語・文書)と、新しい段 sphereconv-350b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.sphereconv350b docs.sphereconv350b"
# ==== 第350便b の塊(ここまで)====
# ==== 第350便c の塊(ここから)====
# 第350便c(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R420 —— 診断だけ・html は変えない): 枝 c の新設 2 本
#   (behavior.gyrostep350c —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・共通の点検の数と閉じた形と〔第348便h〕の正本の地球の行を QA の中で別に照合・呼ぶだけ /
#   docs.gyrostep350c —— 原文と表と数の文が PHYSICS〔第350便c〕に逐語・文書)と、新しい段 gyrostep-350c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyrostep350c docs.gyrostep350c"
# ==== 第350便c の塊(ここまで)====
# ==== 第350便d の塊(ここから)====
# 第350便d(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R421 —— 診断だけ・html は変えない): 枝 d の新設 2 本(behavior.axisheat350d —— 零試験 11・器を走らせ直して
#   第338便c の recheckRun で正本と照合・〔第348便h〕〔第348便b〕の正本と照合・呼ぶだけ / docs.axisheat350d —— 原文と表と数の文が PHYSICS〔第350便d〕に逐語・文書)と、新しい段 axisheat-350d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.axisheat350d docs.axisheat350d"
# ==== 第350便d の塊(ここまで)====
# ==== 第350便e の塊(ここから)====
# 第350便e(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R422 —— 診断だけ・html は変えない): 枝 e の新設 2 本(behavior.bgaxial350e —— 零試験 12〔共通の点検の数・(U) の係数・(B1) の取り分を含む〕・器を走らせ直して
#   第338便c の recheckRun で正本と照合・〔第348便h〕の正本の地球の行と照合・呼ぶだけ / docs.bgaxial350e —— 原文と表と数の文が PHYSICS〔第350便e〕に逐語・文書)と、新しい段 bgaxial-350e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bgaxial350e docs.bgaxial350e"
# ==== 第350便e の塊(ここまで)====
# ==== 第350便f の塊(ここから)====
# 第350便f(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R423 —— 診断だけ・html は変えない): 枝 f の新設 2 本(behavior.structfit350f —— 零試験 8・器を走らせ直して
#   第338便c の recheckRun で正本と照合・〔第348便h〕の正本の表と QA の中で別に照合・呼ぶだけ / docs.structfit350f —— 原文と表と数の文が PHYSICS〔第350便f〕に逐語・文書)と、新しい段 structfit-350f
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.structfit350f docs.structfit350f"
# ==== 第350便f の塊(ここまで)====
# ==== 第350便g の塊(ここから)====
# 第350便g(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R424 —— 診断だけ・html は変えない): 枝 g の新設 2 本
#   (behavior.diskcheck350g —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・〔第348便i〕の正本と共通の点検の数を QA の中で別に照合・呼ぶだけ /
#   docs.diskcheck350g —— 原文と表と数の文が PHYSICS〔第350便g〕に逐語・文書)と、新しい段 diskcheck-350g
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.diskcheck350g docs.diskcheck350g"
# ==== 第350便g の塊(ここまで)====
# ==== 第350便h の塊(ここから)====
# 第350便h(統括の検証項目 R425 —— 文書と照合の鍵だけ・html は変えない): 枝 h の新設 2 本(docs.equations350h —— 計算式の一覧の EQ-103〜EQ-108 と表 / lint.eqReader350h —— 項の読み手の共通の関数の試し)と、
#   読み手を共通の関数へ替えた既存の照合(docs.equations348g・docs.equations347f・docs.report145_345a・lint.equations331d・docs.equations331d・docs.terms334f・docs.terms335g・docs.equations337g)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations350h lint.eqReader350h docs.equations348g docs.equations347f docs.report145_345a lint.equations331d docs.equations331d docs.terms334f docs.terms335g docs.equations337g"
# ==== 第350便h の塊(ここまで)====
# ==== 第350便i の塊(ここから)====
# 第350便i(推奨で進める項 AN997・統括の検証項目 R426 —— 検査の設定だけ・html は変えない): 枝 i の新設 2 本(lint.paperDispatch350i —— 論文の検査 4 本の手で起こす口・
#   道の絞りと runs-on は元のまま・変異の自己試験 / docs.paperDispatch350i —— PHYSICS〔第350便i〕・AI_SPEC §318・本塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.paperDispatch350i docs.paperDispatch350i"
# ==== 第350便i の塊(ここまで)====
# ==== 第351便a の塊(ここから)====
# 第351便a(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R427 —— 文書だけ・html は変えない): 枝 a の新設 2 本
#   (docs.report147_351a —— 第147報の決断の 5 行の当たり所の表・新しい句 7 つ・伺った項と採った読みの鎖が PHYSICS〔第351便a〕に逐語・当時の文が過去の節に残る・変異 /
#   lint.readNames351a —— 読みの名の書き分け〔(C2) と (W) ほか〕の定義の文と対応の表・公開の文書に private の文書の名と第351便の文に外の検討の名が無い・変異)。段は無い
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report147_351a lint.readNames351a"
# ==== 第351便a の塊(ここまで)====
# ==== 第351便b の塊(ここから)====
# 第351便b(原仮定者の回答(2026-11-24 —— 第147報)AN1000・統括の検証項目 R428 —— 診断だけ・html は変えない): 枝 b の新設 2 本(behavior.c2main351b —— 零試験 10・器を走らせ直して
#   第338便c の recheckRun で正本と照合・第350便b の正本の天体の行と地球の数・k の掛け先を QA の中で別に照合・呼ぶだけ / docs.c2main351b —— 原文と読みの表と表と数の文が PHYSICS〔第351便b〕に逐語・文書)と、新しい段 c2main-351b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.c2main351b docs.c2main351b"
# ==== 第351便b の塊(ここまで)====
# ==== 第351便c の塊(ここから)====
# 第351便c(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R429 —— 診断だけ・html は変えない): 枝 c の新設 2 本(behavior.srcparts351c —— 零試験 14・器を走らせ直して
#   第338便c の recheckRun で正本と照合・〔第348便h〕の srcRot3 と (M) の閉じた形を QA の中で別に照合・呼ぶだけ / docs.srcparts351c —— 原文と表と数の文が PHYSICS〔第351便c〕に逐語・文書)と、新しい段 srcparts-351c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.srcparts351c docs.srcparts351c"
# ==== 第351便c の塊(ここまで)====
# ==== 第351便d の塊(ここから)====
# 第351便d(原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R430 —— 診断だけ・html は変えない): 枝 d の新設 2 本
#   (behavior.r3step351d —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と〔第350便c〕の步との同じ軌跡と共通の点検の数を QA の中で別に照合・呼ぶだけ /
#   docs.r3step351d —— 原文と表と数の文が PHYSICS〔第351便d〕に逐語・文書)と、新しい段 r3step-351d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.r3step351d docs.r3step351d"
# ==== 第351便d の塊(ここまで)====
# ==== 第351便e の塊(ここから)====
# 第351便e(原仮定者の回答(2026-11-24 —— 第147報)「AN1009: B2で進める」・統括の検証項目 R431 —— 診断だけ・html は変えない): 枝 e の新設 2 本
#   (behavior.bgbalance351e —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・3 つの読みの式と向きの幾何を QA の中で別に照合・呼ぶだけ /
#   docs.bgbalance351e —— 原文と表と数の文が PHYSICS〔第351便e〕に逐語・文書)と、新しい段 bgbalance-351e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bgbalance351e docs.bgbalance351e"
# ==== 第351便e の塊(ここまで)====
# ==== 第351便f の塊(ここから)====
# 第351便f(原仮定者の回答(2026-11-24 —— 第147報)AN1001・統括の検証項目 R432 —— 診断だけ・html は変えない): 枝 f の新設 2 本(behavior.satlock351f —— 零試験 14・器を走らせ直して
#   第338便c の recheckRun で正本と照合・剛体の打ち消しの閉じた形と潮汐の物差しと比を QA の中で別に照合・呼ぶだけ / docs.satlock351f —— 原文と表と数の文が PHYSICS〔第351便f〕に逐語・文書)と、新しい段 satlock-351f
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.satlock351f docs.satlock351f"
# ==== 第351便f の塊(ここまで)====
# ==== 第351便g の塊(ここから)====
# 第351便g(原仮定者の整理(2026-11-23 —— 第146報)・統括の検証項目 R433 —— 診断だけ・html は変えない): 枝 g の新設 2 本
#   (behavior.r3energy351g —— 零試験 11・器を走らせ直して第338便c の recheckRun で正本と照合・f 0 の熱の閉じた形と m の式と供給が止まる点を QA の中で別に照合・呼ぶだけ /
#   docs.r3energy351g —— 原文と表と数の文が PHYSICS〔第351便g〕に逐語・文書)と、新しい段 r3energy-351g
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.r3energy351g docs.r3energy351g"
# ==== 第351便g の塊(ここまで)====
# ==== 第351便h の塊(ここから)====
# 第351便h(統括の検証項目 R434 —— 文書と照合の鍵だけ・html は変えない): 枝 h の新設 1 本(docs.equations351h —— 計算式の一覧の EQ-109〜EQ-117 と表)と、
#   EQ-108 までの写しで読む形にした既存の照合(docs.equations350h)・一覧を読む既存の照合(lint.eqReader350h・docs.equations348g・docs.equations347f)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations351h docs.equations350h lint.eqReader350h docs.equations348g docs.equations347f"
# ==== 第351便h の塊(ここまで)====
# ==== 第351便i の塊(ここから)====
# 第351便i(統括の検証項目 R435 —— 道具と戻り止めだけ・html は変えない): 枝 i の新設 2 本(lint.changelogHeadRe351i —— CHANGELOG の節を開発中の形だけで探す式の戻り止め・
#   読み分けの包み tools/qapart-verdict.mjs の自己試験 / docs.tools351i —— PHYSICS〔第351便i〕・AI_SPEC §327・tools/README.md・本塊)と、節の式の見出しの受け方を直した docs.bgaxial350e・docs.diskcheck350g
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.changelogHeadRe351i docs.tools351i docs.bgaxial350e docs.diskcheck350g"
# ==== 第351便i の塊(ここまで)====
# ==== 第351便j の塊(ここから)====
# 第351便j(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R436 —— 診断だけ・html は変えない): 枝 j の新設 2 本
#   (behavior.ringstep351j —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・止めた Ω の步と〔第351便d〕の r3Step の道・閉じた形・向きが入れ替わる行の旗を QA の中で別に照合・呼ぶだけ /
#   docs.ringstep351j —— 原文と表と数の文が PHYSICS〔第351便j〕に逐語・文書)と、新しい段 ringstep-351j
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ringstep351j docs.ringstep351j"
# ==== 第351便j の塊(ここまで)====
# ==== 第351便k の塊(ここから)====
# 第351便k(原仮定者の整理(2026-11-23 —— 第146報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R437 —— 診断だけ・html は変えない): 枝 k の新設 2 本
#   (behavior.knobrank351k —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・感度と縮退と当てはめの段の数を QA の中で別に照合・呼ぶだけ /
#   docs.knobrank351k —— 原文と表と数の文が PHYSICS〔第351便k〕に逐語・文書)と、新しい段 knobrank-351k
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.knobrank351k docs.knobrank351k"
# ==== 第351便k の塊(ここまで)====
# ==== 第352便a の塊(ここから)====
# 第352便a(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R438 —— 文書だけ・html は変えない): 枝 a の新設 2 本
#   (docs.report148_352a —— 第148報の文書〔22 文の当たり所・新しい句 10・伺った 5 項の鎖・歳差の向きの 2 つの読み〕の戻り止め /
#   lint.partExplicit352a —— 第352便の lib と器の中で第351便e の totalOm を呼ぶ所は part を明示している)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report148_352a lint.partExplicit352a"
# ==== 第352便a の塊(ここまで)====
# ==== 第352便b の塊(ここから)====
# 第352便b(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R439 —— 診断だけ・html は変えない): 枝 b の新設 3 本
#   (behavior.provisional352b —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・印と感度の式を QA の中で別に照合・呼ぶだけ /
#   docs.provisional352b —— 原文と表と数の文が PHYSICS〔第352便b〕に逐語・文書 / lint.provisionalScope352b —— 仮の値を使ってよい所の門)と、新しい段 provisional-352b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.provisional352b docs.provisional352b lint.provisionalScope352b"
# ==== 第352便b の塊(ここまで)====
# ==== 第352便c の塊(ここから)====
# 第352便c(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R440 —— 診断だけ・html は変えない): 枝 c の新設 2 本
#   (behavior.refaxis352c —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・統括の数え直しの数と円錐と方位の数を QA の中で別に照合・呼ぶだけ /
#   docs.refaxis352c —— 原文と表と数の文が PHYSICS〔第352便c〕に逐語・文書)と、新しい段 refaxis-352c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.refaxis352c docs.refaxis352c"
# ==== 第352便c の塊(ここまで)====
# ==== 第352便d の塊(ここから)====
# 第352便d(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R441 —— 診断だけ・html は変えない): 枝 d の新設 2 本
#   (behavior.precsense352d —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と (g2−) の符号と数を QA の中で別に照合・呼ぶだけ /
#   docs.precsense352d —— 原文と表と数の文が PHYSICS〔第352便d〕に逐語・文書)と、新しい段 precsense-352d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.precsense352d docs.precsense352d"
# ==== 第352便d の塊(ここまで)====
# ==== 第352便e の塊(ここから)====
# 第352便e(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R442 —— 診断だけ・html は変えない): 枝 e の新設 2 本
#   (behavior.sunrecv352e —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・背景だけの円錐と周期と応答の係数の比を QA の中で別に照合・呼ぶだけ /
#   docs.sunrecv352e —— 原文と表と数の文が PHYSICS〔第352便e〕に逐語・文書)と、新しい段 sunrecv-352e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.sunrecv352e docs.sunrecv352e"
# ==== 第352便e の塊(ここまで)====
# ==== 第352便f の塊(ここから)====
# 第352便f(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R443 —— 診断だけ・html は変えない): 枝 f の新設 2 本
#   (behavior.galdisk352f —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形とトルクと表 3 の数を QA の中で別に照合・呼ぶだけ /
#   docs.galdisk352f —— 原文と表と数の文が PHYSICS〔第352便f〕に逐語・文書)と、新しい段 galdisk-352f
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.galdisk352f docs.galdisk352f"
# ==== 第352便f の塊(ここまで)====
# ==== 第352便g の塊(ここから)====
# 第352便g(統括の検証項目 R444 —— 道具だけ・html は変えない): 枝 g の新設 2 本(lint.tools352g —— 道具 4 つの自己試験と既定の動きの不変 /
#   docs.tools352g —— AI_SPEC §336・tools/README.md・本塊)。口の追加 2 つ(既定の動きは変えない —— 付けたときだけ効く):
#   --since <rev>  ③′ の一覧を「<rev> から後に tests/qa.mjs に増えた鍵の名」だけにする(tools/qa-keys-since.mjs —— 字句は ③′ と同じ add('<名>'。
#                  POST_MERGE_WAVE_IDS・--wave・--all-waves より先に効く・PHYSICS の走査の一式は足さない・rev が引けなければ終了コード 2)
#   --dry          ③′ の一覧(範囲の句・名の数・名)を出して終了コード 0 で終わる(⓪ 以降は走らせない・ログの置き場も作らない)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.tools352g docs.tools352g"
SINCE_REV=""; PMDRY=0
# ==== 第352便g の塊(ここまで)====
# ==== 第352便h の塊(ここから)====
# 第352便h(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R445 —— 診断だけ・html は変えない): 枝 h の新設 2 本
#   (behavior.venusbal352h —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形の残りと倍率の比・共鳴の算術を QA の中で別に照合・呼ぶだけ /
#   docs.venusbal352h —— 原文と表と数の文が PHYSICS〔第352便h〕に逐語・文書)と、新しい段 venusbal-352h
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.venusbal352h docs.venusbal352h"
# ==== 第352便h の塊(ここまで)====
# ==== 第352便i の塊(ここから)====
# 第352便i(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R446 —— 診断だけ・html は変えない): 枝 i の新設 2 本
#   (behavior.stableprec352i —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と止まる点を QA の中で別に照合・呼ぶだけ /
#   docs.stableprec352i —— 原文と表と数の文が PHYSICS〔第352便i〕に逐語・文書)と、新しい段 stableprec-352i
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.stableprec352i docs.stableprec352i"
# ==== 第352便i の塊(ここまで)====
# ==== 第352便j の塊(ここから)====
# 第352便j(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R447 —— 診断だけ・html は変えない): 枝 j の新設 2 本
#   (behavior.maintable352j —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・呼ぶだけ /
#   docs.maintable352j —— 原文と表と数の文が PHYSICS〔第352便j〕に逐語・文書)と、新しい段 maintable-352j
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.maintable352j docs.maintable352j"
# ==== 第352便j の塊(ここまで)====
# ==== 第352便k の塊(ここから)====
# 第352便k(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R448 —— 診断だけ・html は変えない): 枝 k の新設 2 本
#   (behavior.spinform352k —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形の符号と半径の 2 乗と倍率 ÷ k を QA の中で別に照合・呼ぶだけ /
#   docs.spinform352k —— 原文と表と数の文が PHYSICS〔第352便k〕に逐語・文書)と、新しい段 spinform-352k
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.spinform352k docs.spinform352k"
# ==== 第352便k の塊(ここまで)====
# ==== 第352便l の塊(ここから)====
# 第352便l(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R449 —— 診断だけ・html は変えない): 枝 l の新設 2 本
#   (behavior.suntilt352l —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・呼ぶだけ /
#   docs.suntilt352l —— 原文と表と数の文が PHYSICS〔第352便l〕に逐語・文書)と、新しい段 suntilt-352l
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.suntilt352l docs.suntilt352l"
# ==== 第352便l の塊(ここまで)====
# ==== 第352便m の塊(ここから)====
# 第352便m(統括の検証項目 R450 —— 文書と照合の鍵だけ・html は変えない): 枝 m の新設 1 本(docs.equations352m —— 計算式の一覧の EQ-118〜EQ-129 と表)と、
#   EQ-117 までの写しで読む形にした既存の照合(docs.equations351h)・一覧を読む既存の照合(docs.equations350h・lint.eqReader350h・docs.equations348g・docs.equations347f)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations352m docs.equations351h docs.equations350h lint.eqReader350h docs.equations348g docs.equations347f"
# ==== 第352便m の塊(ここまで)====
# ==== 第352便n の塊(ここから)====
# 第352便n(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R451 —— 診断だけ・html は変えない): 枝 n の新設 2 本
#   (behavior.venuslong352n —— 零試験 14・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形の步と行き着く向きを QA の中で別に照合・第352便h の lib と同じ数・呼ぶだけ /
#   docs.venuslong352n —— 原文と表と数の文が PHYSICS〔第352便n〕に逐語・文書)と、新しい段 venuslong-352n
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.venuslong352n docs.venuslong352n"
# ==== 第352便n の塊(ここまで)====
# ==== 第352便o の塊(ここから)====
# 第352便o(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R452 —— 診断だけ・html は変えない): 枝 o の新設 2 本
#   (behavior.obsradius352o —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・半径の 2 乗と向きの不変と金星の 2 つの読みを QA の中で別に照合・呼ぶだけ /
#   docs.obsradius352o —— 原文と表と数の文が PHYSICS〔第352便o〕に逐語・文書)と、新しい段 obsradius-352o
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.obsradius352o docs.obsradius352o"
# ==== 第352便o の塊(ここまで)====
# ==== 第352便p の塊(ここから)====
# 第352便p(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R453 —— 診断だけ・html は変えない): 枝 p の新設 2 本
#   (behavior.coprec352p —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・止まる点の流れ 0 と f の上限を QA の中で別に照合・呼ぶだけ /
#   docs.coprec352p —— 原文と表と数の文が PHYSICS〔第352便p〕に逐語・文書)と、新しい段 coprec-352p
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.coprec352p docs.coprec352p"
# ==== 第352便p の塊(ここまで)====
# ==== 第352便q の塊(ここから)====
# 第352便q(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R454 —— 診断だけ・html は変えない): 枝 q の新設 2 本
#   (behavior.response352q —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・要る係数と比と走査を QA の中で別に照合・呼ぶだけ /
#   docs.response352q —— 原文と表と数の文が PHYSICS〔第352便q〕に逐語・文書)と、新しい段 response-352q
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.response352q docs.response352q"
# ==== 第352便q の塊(ここまで)====
# ==== 第352便r の塊(ここから)====
# 第352便r(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R455 —— 診断だけ・html は変えない): 枝 r の新設 2 本
#   (behavior.twobg352r —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・呼ぶだけ /
#   docs.twobg352r —— 原文と表と数の文が PHYSICS〔第352便r〕に逐語・文書)と、新しい段 twobg-352r
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.twobg352r docs.twobg352r"
# ==== 第352便r の塊(ここまで)====
# ==== 第352便s の塊(ここから)====
# 第352便s(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-24 —— 第147報)・統括の検証項目 R456 —— 診断だけ・html は変えない): 枝 s の新設 2 本
#   (behavior.satring352s —— 零試験 11・器を走らせ直して第338便c の recheckRun で正本と照合・比と倍率と輪の向きを QA の中で別に照合・呼ぶだけ /
#   docs.satring352s —— 原文と表と数の文が PHYSICS〔第352便s〕に逐語・文書)と、新しい段 satring-352s
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.satring352s docs.satring352s"
# ==== 第352便s の塊(ここまで)====
# ==== 第352便t の塊(ここから)====
# 第352便t(原仮定者の回答(2026-11-21 —— 第145報の回答 1)AN925・統括の検証項目 R457 —— 診断だけ・html は変えない): 枝 t の新設 2 本
#   (behavior.paper1prep352t —— 零試験 10・器を走らせ直して正本と照合・第344便b の正本と逐語・呼ぶだけ /
#   docs.paper1prep352t —— 表が PHYSICS〔第352便t〕に逐語・PAPER_PLAN §2 ⑧ の欄・文書)と、新しい段 paper1prep-352t
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.paper1prep352t docs.paper1prep352t"
# ==== 第352便t の塊(ここまで)====
# ==== 第352便u の塊(ここから)====
# 第352便u(原仮定者の整理(2026-11-11)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R458 —— 診断だけ・html は変えない): 枝 u の新設 2 本
#   (behavior.tidaldrag352u —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・歪みと率と要る係数を QA の中で別に照合・呼ぶだけ /
#   docs.tidaldrag352u —— 原文と表と数の文が PHYSICS〔第352便u〕に逐語・文書)と、新しい段 tidaldrag-352u
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.tidaldrag352u docs.tidaldrag352u"
# ==== 第352便u の塊(ここまで)====
# ==== 第352便v の塊(ここから)====
# 第352便v(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R459 —— 診断だけ・html は変えない): 枝 v の新設 2 本
#   (behavior.cancelmap352v —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・x と残りを QA の中で別に照合・第352便s の lib と同じ数・呼ぶだけ /
#   docs.cancelmap352v —— 原文と表と数の文が PHYSICS〔第352便v〕に逐語・文書)と、新しい段 cancelmap-352v
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.cancelmap352v docs.cancelmap352v"
# ==== 第352便v の塊(ここまで)====
# ==== 第352便w の塊(ここから)====
# 第352便w(原仮定者の回答(2026-11-24 —— 第148報)・原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R460 —— 診断だけ・html は変えない): 枝 w の新設 2 本
#   (behavior.keepcone352w —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形の上限と下限を QA の中で別に照合・呼ぶだけ /
#   docs.keepcone352w —— 原文と表と数の文が PHYSICS〔第352便w〕に逐語・文書)と、新しい段 keepcone-352w
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.keepcone352w docs.keepcone352w"
# ==== 第352便w の塊(ここまで)====
# ==== 第352便x の塊(ここから)====
# 第352便x(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R461 —— 診断だけ・html は変えない): 枝 x の新設 2 本
#   (behavior.sunorigin352x —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・呼ぶだけ /
#   docs.sunorigin352x —— 原文と表と数の文が PHYSICS〔第352便x〕に逐語・文書)と、新しい段 sunorigin-352x
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.sunorigin352x docs.sunorigin352x"
# ==== 第352便x の塊(ここまで)====
# ==== 第352便y の塊(ここから)====
# 第352便y(原仮定者の整理(2026-11-24 —— 第148報)・統括の検証項目 R462 —— 診断だけ・html は変えない): 枝 y の新設 2 本
#   (behavior.bgwindow352y —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.bgwindow352y —— 原文と表と数の文が PHYSICS〔第352便y〕に逐語・文書)と、新しい段 bgwindow-352y
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bgwindow352y docs.bgwindow352y"
# ==== 第352便y の塊(ここまで)====
# ==== 第352便za の塊(ここから)====
# 第352便za(原仮定者の回答(2026-11-24 —— 第148報)・統括の検証項目 R463 —— 診断だけ・html は変えない): 枝 za の新設 2 本
#   (behavior.sconseq352za —— 零試験 14・器を走らせ直して第338便c の recheckRun で正本と照合・(P1) の式を QA の中で別に照合・呼ぶだけ /
#   docs.sconseq352za —— 原文と表と数の文が PHYSICS〔第352便za〕に逐語・文書)と、新しい段 sconseq-352za
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.sconseq352za docs.sconseq352za"
# ==== 第352便za の塊(ここまで)====
# ==== 第353便f の塊(ここから)====
# 第353便f(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R470 —— 診断だけ・html は変えない): 枝 f の新設 2 本
#   (behavior.ratesum353f —— 零試験 11・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.ratesum353f —— 原文と表と数の文が PHYSICS〔第353便f〕に逐語・文書)と、新しい段 ratesum-353f
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ratesum353f docs.ratesum353f"
# ==== 第353便f の塊(ここまで)====
# ==== 第352便z の塊(ここから)====
# 第352便z(統括の検証項目 R464 —— 文書と照合の鍵だけ・html は変えない): 枝 z の新設 1 本(docs.equations352z —— 計算式の一覧の EQ-130〜EQ-149)と、
#   EQ-129 までの写しで読む形にした既存の照合(docs.equations352m)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations352z docs.equations352m"
# ==== 第352便z の塊(ここまで)====
# ==== 第353便a の塊(ここから)====
# 第353便a(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R465 —— 文書だけ・html は変えない): 枝 a の新設 1 本
#   (docs.report151_353a —— 第151報の文書〔15 行・24 文の当たり所・主の列の切り替え 11 題・新しい句 13・訂正の鎖 3〕の戻り止め)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report151_353a"
# ==== 第353便a の塊(ここまで)====
# ==== 第353便b の塊(ここから)====
# 第353便b(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R466 —— 診断だけ・html は変えない): 枝 b の新設 2 本
#   (behavior.maincol353b —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・回る向きと率の式を QA の中で別に照合・呼ぶだけ /
#   docs.maincol353b —— 原文と表と数の文が PHYSICS〔第353便b〕に逐語・文書)と、新しい段 maincol-353b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.maincol353b docs.maincol353b"
# ==== 第353便b の塊(ここまで)====
# ==== 第353便c の塊(ここから)====
# 第353便c(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R467 —— 診断だけ・html は変えない): 枝 c の新設 2 本
#   (behavior.recvradius353c —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・等大の残りと cR★ の式を QA の中で別に照合・呼ぶだけ /
#   docs.recvradius353c —— 原文と表と数の文が PHYSICS〔第353便c〕に逐語・文書)と、新しい段 recvradius-353c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.recvradius353c docs.recvradius353c"
# ==== 第353便c の塊(ここまで)====
# ==== 第353便d の塊(ここから)====
# 第353便d(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R468 —— 診断だけ・html は変えない): 枝 d の新設 2 本
#   (behavior.srcoblate353d —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・一次の係数と σ の式を QA の中で別に照合・呼ぶだけ /
#   docs.srcoblate353d —— 原文と表と数の文が PHYSICS〔第353便d〕に逐語・文書)と、新しい段 srcoblate-353d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.srcoblate353d docs.srcoblate353d"
# ==== 第353便d の塊(ここまで)====
# ==== 第353便e の塊(ここから)====
# 第353便e(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R469 —— 診断だけ・html は変えない): 枝 e の新設 2 本
#   (behavior.focus098_353e —— 零試験 11・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.focus098_353e —— 原文と表と数の文が PHYSICS〔第353便e〕に逐語・文書)と、新しい段 focus098-353e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.focus098_353e docs.focus098_353e"
# ==== 第353便e の塊(ここまで)====
# ==== 第353便g の塊(ここから)====
# 第353便g(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R471 —— 診断だけ・html は変えない): 枝 g の新設 2 本
#   (behavior.venuslock353g —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.venuslock353g —— 原文と表と数の文が PHYSICS〔第353便g〕に逐語・文書)と、新しい段 venuslock-353g
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.venuslock353g docs.venuslock353g"
# ==== 第353便g の塊(ここまで)====
# ==== 第353便h の塊(ここから)====
# 第353便h(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R472 —— 診断だけ・html は変えない): 枝 h の新設 2 本
#   (behavior.ringdisk353h —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・率 ÷ 物差しの換算を QA の中で別に照合・呼ぶだけ /
#   docs.ringdisk353h —— 原文と表と数の文が PHYSICS〔第353便h〕に逐語・文書)と、新しい段 ringdisk-353h
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ringdisk353h docs.ringdisk353h"
# ==== 第353便h の塊(ここまで)====
# ==== 第353便i の塊(ここから)====
# 第353便i(統括の検証項目 R473 —— 道具だけ・html は変えない): 枝 i の新設 3 本(lint.qaTempCopy353i —— 事前検査の一時の写しを tests/ の走査が読んでも結果が変わらない /
#   lint.versionRegistry353i —— 版の番号の台帳 tests/data-w353i-versions.json と木と正本 / docs.tools353i —— 文書)と、触った道具を読む既存の鍵。
#   外からの点検で指摘された点: 道具の中で stderr を捨てて「落ちたら文だけ出す」形が 9 か所 → stderr を下の置き場のファイルへ流し、落ちたときの文にそのファイルの道を書く。
#   置き場: POST_MERGE_ERR_DIR(既定 ${TMPDIR:-/tmp}/post-merge-qa-<pid>/)・ファイルは <印>.XXXXXX(pmerr353i <印> が道を返す)。
#   終わるときに空のファイルを消し、置き場が空なら置き場も消す(--dry でも何も残さない —— 落ちたときのファイルだけが残る)。
#   関数の中の 5 か所は、pmerr353i が無いとき(既存の鍵が関数だけを切り出して走らせるとき)は今までどおり stderr を /dev/null へ。
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.qaTempCopy353i lint.versionRegistry353i docs.tools353i lint.changelogHeadRe351i lint.provisionalScope352b lint.preflightResume337h lint.tools352g"
PMERR_DIR="${POST_MERGE_ERR_DIR:-${TMPDIR:-/tmp}/post-merge-qa-$$}"
pmerr353i() { mkdir -p "$PMERR_DIR" || :; mktemp "$PMERR_DIR/$1.XXXXXX" || printf '%s/%s.err' "$PMERR_DIR" "$1"; }
pmerrclean353i() { if [ -d "$PMERR_DIR" ]; then find "$PMERR_DIR" -maxdepth 1 -type f -empty -delete; [ -n "$(ls -A "$PMERR_DIR")" ] || rmdir "$PMERR_DIR"; fi; return 0; }
trap pmerrclean353i EXIT
# ==== 第353便i の塊(ここまで)====
# ==== 第353便j の塊(ここから)====
# 第353便j(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R474 —— 診断だけ・html は変えない): 枝 j の新設 2 本
#   (behavior.venus098_353j —— 零試験 11・器を走らせ直して第338便c の recheckRun で正本と照合・k と残りの式を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.venus098_353j —— 原文と表と数の文が PHYSICS〔第353便j〕に逐語・文書)と、新しい段 venus098-353j
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.venus098_353j docs.venus098_353j"
# ==== 第353便j の塊(ここまで)====
# ==== 第353便k の塊(ここから)====
# 第353便k(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R475 —— 診断だけ・html は変えない): 枝 k の新設 2 本
#   (behavior.ringstd353k —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・呼ぶだけ /
#   docs.ringstd353k —— 原文と表と数の文が PHYSICS〔第353便k〕に逐語・文書)と、新しい段 ringstd-353k
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ringstd353k docs.ringstd353k"
# ==== 第353便k の塊(ここまで)====
# ==== 第353便l の塊(ここから)====
# 第353便l(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R476 —— 診断だけ・html は変えない): 枝 l の新設 2 本
#   (behavior.earthonvenus353l —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.earthonvenus353l —— 原文と表と数の文が PHYSICS〔第353便l〕に逐語・文書)と、新しい段 earthonvenus-353l
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.earthonvenus353l docs.earthonvenus353l"
# ==== 第353便l の塊(ここまで)====
# ==== 第353便m の塊(ここから)====
# 第353便m(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R477 —— 診断だけ・html は変えない): 枝 m の新設 2 本
#   (behavior.residsign353m —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.residsign353m —— 原文と表と数の文が PHYSICS〔第353便m〕に逐語・文書)と、新しい段 residsign-353m
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.residsign353m docs.residsign353m"
# ==== 第353便m の塊(ここまで)====
# ==== 第353便n の塊(ここから)====
# 第353便n(原仮定者の回答(2026-11-25 —— 第151報)AN1046・統括の検証項目 R478 —— 診断だけ・html は変えない): 枝 n の新設 2 本
#   (behavior.watch098_353n —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.watch098_353n —— 原文と表と数の文が PHYSICS〔第353便n〕に逐語・文書)と、新しい段 watch098-353n
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.watch098_353n docs.watch098_353n"
# ==== 第353便n の塊(ここまで)====
# ==== 第353便o の塊(ここから)====
# 第353便o(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R479 —— 診断だけ・html は変えない): 枝 o の新設 2 本
#   (behavior.suntiltmain353o —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.suntiltmain353o —— 原文と表と数の文が PHYSICS〔第353便o〕に逐語・文書)と、新しい段 suntiltmain-353o
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.suntiltmain353o docs.suntiltmain353o"
# ==== 第353便o の塊(ここまで)====
# ==== 第353便p の塊(ここから)====
# 第353便p(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R480 —— 診断だけ・html は変えない): 枝 p の新設 2 本
#   (behavior.cancelstd353p —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・x と残りを QA の中で別に照合・呼ぶだけ /
#   docs.cancelstd353p —— 原文と表と数の文が PHYSICS〔第353便p〕に逐語・文書)と、新しい段 cancelstd-353p
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.cancelstd353p docs.cancelstd353p"
# ==== 第353便p の塊(ここまで)====
# ==== 第353便q の塊(ここから)====
# 第353便q(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R481 —— 診断だけ・html は変えない): 枝 q の新設 2 本
#   (behavior.onek353q —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・値 ÷ 物差しと比を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.onek353q —— 原文と表と数の文が PHYSICS〔第353便q〕に逐語・文書)と、新しい段 onek-353q
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.onek353q docs.onek353q"
# ==== 第353便q の塊(ここまで)====
# ==== 第353便r の塊(ここから)====
# 第353便r(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R482 —— 診断だけ・html は変えない): 枝 r の新設 2 本
#   (behavior.residfit353r —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.residfit353r —— 原文と表と数の文が PHYSICS〔第353便r〕に逐語・文書)と、新しい段 residfit-353r
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.residfit353r docs.residfit353r"
# ==== 第353便r の塊(ここまで)====
# ==== 第353便s の塊(ここから)====
# 第353便s(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R483 —— 診断だけ・html は変えない): 枝 s の新設 2 本
#   (behavior.srcinterp353s —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.srcinterp353s —— 原文と表と数の文が PHYSICS〔第353便s〕に逐語・文書)と、新しい段 srcinterp-353s
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.srcinterp353s docs.srcinterp353s"
# ==== 第353便s の塊(ここまで)====
# ==== 第353便t の塊(ここから)====
# 第353便t(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R484 —— 診断だけ・html は変えない): 枝 t の新設 2 本
#   (behavior.dirmatch353t —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.dirmatch353t —— 原文と表と数の文が PHYSICS〔第353便t〕に逐語・文書)と、新しい段 dirmatch-353t
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.dirmatch353t docs.dirmatch353t"
# ==== 第353便t の塊(ここまで)====
# ==== 第353便u の塊(ここから)====
# 第353便u(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R485 —— 診断だけ・html は変えない): 枝 u の新設 2 本
#   (behavior.nearrecv353u —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・揺れの幅と率と要る c の式を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.nearrecv353u —— 原文と表と数の文が PHYSICS〔第353便u〕に逐語・文書)と、新しい段 nearrecv-353u
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.nearrecv353u docs.nearrecv353u"
# ==== 第353便u の塊(ここまで)====
# ==== 第353便v の塊(ここから)====
# 第353便v(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R486 —— 診断だけ・html は変えない): 枝 v の新設 2 本
#   (behavior.recvscale353v —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.recvscale353v —— 原文と表と数の文が PHYSICS〔第353便v〕に逐語・文書)と、新しい段 recvscale-353v
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.recvscale353v docs.recvscale353v"
# ==== 第353便v の塊(ここまで)====
# ==== 第353便w の塊(ここから)====
# 第353便w(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R487 —— 診断だけ・html は変えない): 枝 w の新設 2 本
#   (behavior.formstage353w —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.formstage353w —— 原文と表と数の文が PHYSICS〔第353便w〕に逐語・文書)と、新しい段 formstage-353w
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.formstage353w docs.formstage353w"
# ==== 第353便w の塊(ここまで)====
# ==== 第353便x の塊(ここから)====
# 第353便x(原仮定者の回答(2026-11-25 —— 第151報)AN1046・AN1052・統括の検証項目 R488 —— 診断だけ・html は変えない): 枝 x の新設 2 本
#   (behavior.twoaxis353x —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.twoaxis353x —— 原文と表と数の文が PHYSICS〔第353便x〕に逐語・文書)と、新しい段 twoaxis-353x
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.twoaxis353x docs.twoaxis353x"
# ==== 第353便x の塊(ここまで)====
# ==== 第353便y の塊(ここから)====
# 第353便y(原仮定者の回答(2026-11-25 —— 第151報)AN1045・統括の検証項目 R489 —— 診断だけ・html は変えない): 枝 y の新設 2 本
#   (behavior.ringsurf353y —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形を QA の中で別に照合・呼ぶだけ /
#   docs.ringsurf353y —— 原文と表と数の文が PHYSICS〔第353便y〕に逐語・文書)と、新しい段 ringsurf-353y
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ringsurf353y docs.ringsurf353y"
# ==== 第353便y の塊(ここまで)====
# ==== 第353便z の塊(ここから)====
# 第353便z(原仮定者の回答(2026-11-25 —— 第151報)AN1045・AN1039・統括の検証項目 R490 —— 診断だけ・html は変えない): 枝 z の新設 2 本
#   (behavior.obpower353z —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・n★ と冪と候補の n を QA の中で別に照合・呼ぶだけ /
#   docs.obpower353z —— 原文と表と数の文が PHYSICS〔第353便z〕に逐語・文書)と、新しい段 obpower-353z
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.obpower353z docs.obpower353z"
# ==== 第353便z の塊(ここまで)====
# ==== 第353便za の塊(ここから)====
# 第353便za(原仮定者の回答(2026-11-25 —— 第151報)AN1046・統括の検証項目 R491 —— 診断だけ・html は変えない): 枝 za の新設 2 本
#   (behavior.ktilt353za —— 零試験 12・器を走らせ直して第338便c の recheckRun で正本と照合・窓と達する年と 2 つの軸と寄る割合の窓を QA の中で別に照合・呼ぶだけ /
#   docs.ktilt353za —— 原文と表と数の文が PHYSICS〔第353便za〕に逐語・文書)と、新しい段 ktilt-353za
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ktilt353za docs.ktilt353za"
# ==== 第353便za の塊(ここまで)====
# ==== 第353便zb の塊(ここから)====
# 第353便zb(原仮定者の回答(2026-11-25 —— 第151報)AN1045・AN1039・統括の検証項目 R492 —— 診断だけ・html は変えない): 枝 zb の新設 2 本
#   (behavior.massradius353zb —— 零試験 7・器を走らせ直して第338便c の recheckRun で正本と照合・自分の重みと c_R と k の線を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.massradius353zb —— 原文と表と数の文が PHYSICS〔第353便zb〕に逐語・文書)と、新しい段 massradius-353zb
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.massradius353zb docs.massradius353zb"
# ==== 第353便zb の塊(ここまで)====
# ==== 第353便zc の塊(ここから)====
# 第353便zc(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R493 —— 診断だけ・html は変えない): 枝 zc の新設 2 本
#   (behavior.dirgeo353zc —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・QA の中で別に書いた式・仮の値の印・呼ぶだけ /
#   docs.dirgeo353zc —— 原文と表と数の文が PHYSICS〔第353便zc〕に逐語・文書)と、新しい段 dirgeo-353zc
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.dirgeo353zc docs.dirgeo353zc"
# ==== 第353便zc の塊(ここまで)====
# ==== 第353便ze の塊(ここから)====
# 第353便ze(原仮定者の整理(2026-11-24 —— 第148報)・原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R494 —— 診断だけ・html は変えない): 枝 ze の新設 2 本
#   (behavior.formwave353ze —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と組の数と揺れ 0 の行を QA の中で別に照合・呼ぶだけ /
#   docs.formwave353ze —— 原文と表と数の文が PHYSICS〔第353便ze〕に逐語・文書)と、新しい段 formwave-353ze
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.formwave353ze docs.formwave353ze"
# ==== 第353便ze の塊(ここまで)====
# ==== 第353便zg の塊(ここから)====
# 第353便zg(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・AN1045・AN1039・AN1034・統括の検証項目 R495 —— 診断だけ・html は変えない): 枝 zg の新設 2 本
#   (behavior.equalradius353zg —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・a★ の冪と閉じた形と見込みを QA の中で別に照合・呼ぶだけ /
#   docs.equalradius353zg —— 原文と表と数の文が PHYSICS〔第353便zg〕に逐語・文書)と、新しい段 equalradius-353zg
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.equalradius353zg docs.equalradius353zg"
# ==== 第353便zg の塊(ここまで)====
# ==== 第353便zf の塊(ここから)====
# 第353便zf(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・「銀河由来の背景軸引きずりの大きさ」・AN1046・AN1058・統括の検証項目 R496 —— 診断だけ・html は変えない): 枝 zf の新設 2 本
#   (behavior.threecols353zf —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・列の数と比と数を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.threecols353zf —— 原文と表と数の文が PHYSICS〔第353便zf〕に逐語・文書)と、新しい段 threecols-353zf
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.threecols353zf docs.threecols353zf"
# ==== 第353便zf の塊(ここまで)====
# ==== 第353便zh の塊(ここから)====
# 第353便zh(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R497 —— 診断だけ・html は変えない): 枝 zh の新設 2 本
#   (behavior.comove353zh —— 零試験 9・器を走らせ直して第338便c の recheckRun で正本と照合・閉じた形と窓の年数を QA の中で別に照合・仮の値の印・呼ぶだけ /
#   docs.comove353zh —— 原文と表と数の文が PHYSICS〔第353便zh〕に逐語・文書)と、新しい段 comove-353zh
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.comove353zh docs.comove353zh"
# ==== 第353便zh の塊(ここまで)====
# ==== 第353便zi の塊(ここから)====
# 第353便zi(原仮定者の回答(2026-11-25 —— 第151報)「向きと幾何」・AN1045・AN1039・統括の検証項目 R498 —— 診断だけ・html は変えない): 枝 zi の新設 2 本
#   (behavior.eqthird353zi —— 零試験 7・器を走らせ直して第338便c の recheckRun で正本と照合・照合の比と見込みと冪を QA の中で別に照合・呼ぶだけ /
#   docs.eqthird353zi —— 原文と表と数の文が PHYSICS〔第353便zi〕に逐語・文書)と、新しい段 eqthird-353zi
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.eqthird353zi docs.eqthird353zi"
# ==== 第353便zi の塊(ここまで)====
# ==== 第353便zj の塊(ここから)====
# 第353便zj(原仮定者の回答(2026-11-25 —— 第151報)・AN721・統括の検証項目 R499 —— 診断だけ・html は変えない): 枝 zj の新設 2 本
#   (behavior.orbitk353zj —— 零試験 14・器を走らせ直して第338便c の recheckRun で正本と照合・比と上限と寄る下限を QA の中で別に照合・呼ぶだけ /
#   docs.orbitk353zj —— 原文と表と数の文が PHYSICS〔第353便zj〕に逐語・文書)と、新しい段 orbitk-353zj
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.orbitk353zj docs.orbitk353zj"
# ==== 第353便zj の塊(ここまで)====
# ==== 第353便zz の塊(ここから)====
# 第353便zz(原仮定者の回答(2026-11-25 —— 第151報)・統括の検証項目 R500 —— 文書と照合の鍵だけ・html は変えない): 枝 zz の新設 1 本(docs.equations353zz —— 計算式の一覧の EQ-150〜EQ-182・主の列の印・訂正の文)と、
#   EQ-149 までの写しで読み・主の列の印を回答の印か未定の印で受ける形にした既存の照合(docs.equations352z)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations353zz docs.equations352z"
# ==== 第353便zz の塊(ここまで)====
# ==== 第353便zk の塊(ここから)====
# 第353便zk(原仮定者の補足(2026-11-25 —— 第152報)・AN1034・統括の検証項目 R501 —— 診断だけ・html は変えない): 枝 zk の新設 2 本
#   (behavior.lockdef353zk —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・X を QA の中で別に書いた式で照合・呼ぶだけ /
#   docs.lockdef353zk —— 原文と表と数の文が PHYSICS〔第353便zk〕に逐語・文書)と、新しい段 lockdef-353zk
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.lockdef353zk docs.lockdef353zk"
# ==== 第353便zk の塊(ここまで)====
# ==== 第353便zl の塊(ここから)====
# 第353便zl(原仮定者の補足(2026-11-25 —— 第152報)・原仮定者の回答(2026-11-25 —— 第153報)・統括の検証項目 R502 —— 文書と照合の鍵だけ・html は変えない): 枝 zl の新設 1 本
#   (docs.report153_353zl —— 第152報・第153報の文書と枝 zf の正本の列を (ウ)(ア)(イ) に並べる表)(第153報の印で受ける形に直した既存の照合 docs.equations353zz・docs.equations352z は第353便zz の塊が足す)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report153_353zl"
# ==== 第353便zl の塊(ここまで)====
# ==== 第354便a の塊(ここから)====
# 第354便a(原仮定者の指示(2026-11-25 —— 第156報)・統括の検証項目 R503 —— 論文 2・3 の前置きと検査の設定と戻り止めと文書だけ・html は変えない): 枝 a の新設 1 本(lint.paperTex354a ——
#   前置きの塊・論文の検査 4 本の job <名>-tl2025 と組版の行・頭の注・文書)と、宣言を更新した既存の lint.paperRunner348f・job の並びを更新した既存の lint.paperDispatch350i。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.paperTex354a lint.paperRunner348f lint.paperDispatch350i"
# ==== 第354便a の塊(ここまで)====
# ==== 第355便a の塊(ここから)====
# 第355便a(原仮定者の指示(2026-11-25)・原仮定者の回答(2026-11-25)・統括の検証項目 R504 —— 文書と照合の鍵だけ・html は変えない): 枝 a の新設 1 本
#   (docs.report155_355a —— 主の列の切り替え〔換算の係数 = 金星で等大になる値・背景の大きさ = 比 1 の線で分かれる範囲の内〕・訂正の鎖の継ぎ・計算式の一覧の印の置き直し)
#   (印を継いだ計算式の一覧を読む既存の照合 docs.equations353zz と、前の節を見る docs.report153_353zl は期待を変えていない —— 第353便zz・第353便zl の塊が足す)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.report155_355a"
# ==== 第355便a の塊(ここまで)====
# ==== 第355便b の塊(ここから)====
# 第355便b(原仮定者の指示(2026-11-25)・原仮定者の回答(2026-11-25)・統括の検証項目 R505 —— 診断だけ・html は変えない): 枝 b の新設 2 本
#   (behavior.bgrange355b —— 零試験 13・器を走らせ直して第338便c の recheckRun で正本と照合・範囲を QA の中で別に書いた式で照合・閉じた形と格子の照合・呼ぶだけ /
#   docs.bgrange355b —— 原文と表と数の文が PHYSICS〔第355便b〕に逐語・文書)と、新しい段 bgrange-355b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.bgrange355b docs.bgrange355b"
# ==== 第355便b の塊(ここまで)====
# ==== 第355便c の塊(ここから)====
# 第355便c(原仮定者の回答(2026-11-25)・統括の検証項目 R506 —— 診断だけ・html は変えない): 枝 c の新設 2 本
#   (behavior.rangecols355c —— 零試験 5・器を走らせ直して第338便c の recheckRun で正本と照合・形と数を QA の中で別に書いた式で照合・呼ぶだけ /
#   docs.rangecols355c —— 原文と表と数の文が PHYSICS〔第355便c〕に逐語・文書)と、新しい段 rangecols-355c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.rangecols355c docs.rangecols355c"
# ==== 第355便c の塊(ここまで)====
# ==== 第355便d の塊(ここから)====
# 第355便d(統括の検証項目 R507 —— 文書と照合の鍵だけ・html は変えない): 枝 d の新設 1 本(docs.equations355d —— 計算式の一覧の EQ-183〜EQ-189〔第353便zk の式〕・§3 の 7 行・§6 の件数の文)と、
#   EQ-182 までの写し(view353zzOf355d)で読む形にした既存の照合(docs.equations353zz)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations355d docs.equations353zz"
# ==== 第355便d の塊(ここまで)====
# ==== 第355便e の塊(ここから)====
# 第355便e(統括の検証項目 R508 —— 継ぎ目・計算式の一覧・診断だけ・html は変えない): 枝 e の新設(docs.equations355e —— 計算式の一覧の EQ-190〜EQ-194〔第355便b の式〕・冒頭の 1 行・§2a・§7 の規則 24)と、
#   EQ-189 までの写し(view355dOf355e)で読む形にした第355便d の照合(docs.equations355d)・範囲の数を正本から作る第355便a の照合(docs.report155_355a)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations355e docs.equations355d"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.kqopen355e docs.kqopen355e docs.report155_355a"
# ==== 第355便e の塊(ここまで)====
# ==== 第355便f の塊(ここから)====
# 第355便f(原仮定者の回答(2026-11-22 —— 回答 5・回答 6)・統括の検証項目 R509 —— 診断と文書だけ・html は変えない): 枝 f の新設 2 本
#   (behavior.g4cols355f —— 零試験 8・器を走らせ直して第338便c の recheckRun で正本と照合 / docs.g4cols355f —— 表 5c と PHYSICS〔第355便f〕の表が文書の lib の出力と逐語)と、新しい段 g4cols-355f
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.g4cols355f docs.g4cols355f"
# ==== 第355便f の塊(ここまで)====
# ==== 第355便g の塊(ここから)====
# 第355便g(統括の検証項目 R510 —— 診断と文書だけ・html は変えない): 枝 g の新設 2 本
#   (behavior.heat3d355g —— 零試験 10・器を走らせ直して第338便c の recheckRun で正本と照合・冪と保存の量を QA の中で別に書いた式で照合 /
#   docs.heat3d355g —— 原文と表と数の文が PHYSICS〔第355便g〕に逐語・プログラムの抜粋が html に在る・PAPER_PLAN の表 6b・文書)と、新しい段 heat3d-355g
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.heat3d355g docs.heat3d355g"
# ==== 第355便g の塊(ここまで)====
# ==== 第355便h の塊(ここから)====
# 第355便h(原仮定者の指示(2026-11-25)・統括の検証項目 R511 —— 文書と道具と検査だけ・html は変えない): 枝 h の新設 2 本(docs.aichat355h —— 対話の入口のページ・
#   仕様の頭の短いページと写しの守り・README と入口のページのプロンプト・高校生向けの解説・夜の CI の記録の段・文書/behavior.aichatIntake355h —— 返答の検査の器の自己試験 7 本)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.aichat355h behavior.aichatIntake355h"
# ==== 第355便h の塊(ここまで)====
# ==== 第355便i の塊(ここから)====
# 第355便i(統括の検証項目 R512 —— 診断と文書だけ・html は変えない): 枝 i の新設 2 本
#   (behavior.replaw355i —— 零試験 10・組 2 つと零試験の照合の行を第338便c の recheckRun で作り直して正本と照合・冪と印を QA の中で別に書いた式で照合 /
#   docs.replaw355i —— 原文と族の宣言と表と数の文が PHYSICS〔第355便i〕に逐語・PAPER_PLAN の表 6c・文書)と、新しい段 replaw-355i
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.replaw355i docs.replaw355i"
# ==== 第355便i の塊(ここまで)====
# ==== 第356便a の塊(ここから)====
# 第356便a(統括の検証項目 R513 —— 図のデータと文書だけ・html と論文の原稿と今の図のデータは変えない): 枝 a の新設 2 本
#   (behavior.p1figs356a —— 零試験 7・図 3 枚と門と照合を第338便c の recheckRun で作り直して正本と照合・図の門を QA の中で別に書いた式で照合 /
#   docs.p1figs356a —— 表と数の文が PHYSICS〔第356便a〕に逐語・PAPER_PLAN の表 2b と ⑧ の注・入力の表の写し・文書)と、新しい段 p1figs-356a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.p1figs356a docs.p1figs356a"
# ==== 第356便a の塊(ここまで)====
# ==== 第356便b の塊(ここから)====
# 第356便b(統括の検証項目 R514 —— 材料と文書だけ・html は変えない): 枝 b の新設 2 本
#   (behavior.p2figs356b —— 零試験 8・今の図のデータから器を作り直して第338便c の recheckRun で正本と照合 /
#   docs.p2figs356b —— 構成案の表 3a・表 3b と PHYSICS〔第356便b〕の表・数の文が文書の lib の出力と逐語・文書)と、新しい段 p2figs-356b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.p2figs356b docs.p2figs356b"
# ==== 第356便b の塊(ここまで)====
# ==== 第356便c の塊(ここから)====
# 第356便c(原仮定者の回答(2026-11-26)・統括の検証項目 R515 —— 文書と照合の鍵だけ・html は変えない): 枝 c の新設 1 本(docs.paper5ans356c —— 論文 5 の構成案の回答の後の形:
#   PHYSICS〔第356便c〕と PAPER_PLAN の ⑪ の表が文書の lib の出力と逐語)と、⑪ を読む既存の照合(docs.heat3d355g・docs.replaw355i)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.paper5ans356c docs.heat3d355g docs.replaw355i"
# ==== 第356便c の塊(ここまで)====
# ==== 第356便d の塊(ここから)====
# 第356便d(統括の検証項目 R516 —— 診断と文書だけ・html は変えない): 枝 d の新設 2 本
#   (behavior.drageos356d —— 零試験 12・零試験と対の表と門の 2 行と (T) の箱を第338便c の recheckRun で作り直して正本と照合・冪と印と d★ を QA の中で別に書いた式で照合 /
#   docs.drageos356d —— 原文と引きずりの口の表と表と数の文が PHYSICS〔第356便d〕に逐語・PAPER_PLAN の表 6d・文書)と、新しい段 drageos-356d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.drageos356d docs.drageos356d"
# ==== 第356便d の塊(ここまで)====
# ==== 第356便i の塊(ここから)====
# 第356便i(統括の検証項目 R521 —— 診断と文書だけ・html は変えない): 枝 i の新設 2 本
#   (behavior.dragbox356i —— 零試験 12・零試験と周期の箱の (T) と (T+S1) の 1 点と門の 2 行を第338便c の recheckRun で作り直して正本と照合・冪と比と印を QA の中で別に書いた式で照合 /
#   docs.dragbox356i —— 原文と表と数の文が PHYSICS〔第356便i〕に逐語・PAPER_PLAN の表 6e・文書)と、新しい段 dragbox-356i
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.dragbox356i docs.dragbox356i"
# ==== 第356便i の塊(ここまで)====
# ==== 第356便e の塊(ここから)====
# 第356便e(原仮定者の回答(2026-11-26)・統括の検証項目 R517 —— 道具と戻り止めと文書だけ・html は変えない): 枝 e の新設 3 本
#   (lint.pagesNoJekyll356e —— 根の空の .nojekyll・追跡・Jekyll の設定のファイルと頭に --- の塊を持つ追跡ファイルが 0・壊した写しで落ちる /
#   lint.tools356e —— box-setup.sh の値の無い引数・perf-allow-check の文字列・一時の写しの古さ / docs.tools356e —— PHYSICS〔第356便e〕・AI_SPEC §409・本塊)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.pagesNoJekyll356e lint.tools356e docs.tools356e"
# ==== 第356便e の塊(ここまで)====
# ==== 第356便f の塊(ここから)====
# 第356便f(統括の検証項目 R518 —— 検査の設定と戻り止めと文書だけ・html は変えない): 枝 f の新設 2 本(lint.ciSplit356f —— ci.yml の仕事 preflight・qa・perf の並び・上限・段・
#   必須で並べて走る形・変異の自己試験 / docs.ciSplit356f —— 文書)と、ci.yml を読む既存の鍵(lint.qaOrder・lint.paperRunner348f は新しい形に合わせた・lint.ciEngine345e・
#   lint.qaHeapDefault329c・lint.frozenBaseline は字を変えずに見る)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.ciSplit356f docs.ciSplit356f lint.qaOrder lint.paperRunner348f lint.ciEngine345e lint.qaHeapDefault329c lint.frozenBaseline"
# ==== 第356便f の塊(ここまで)====
# ==== 第356便g の塊(ここから)====
# 第356便g(統括の検証項目 R519 —— 文書と検査だけ・html は変えない): 枝 g の新設 1 本(docs.docfix356g —— 高校生向けの解説の水星の項を現象の状況一覧の字に・
#   CI の時間の上限の訂正の鎖の表と ci.yml の実物・🔥 gas の「達」の読み・本節と AI_SPEC §411・書かない語・変異の自己試験 8 種)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.docfix356g"
# ==== 第356便g の塊(ここまで)====
# ==== 第356便h の塊(ここから)====
# 第356便h(統括の検証項目 R520 —— 診断と文書だけ・html は変えない): 枝 h の新設 2 本
#   (behavior.corot356h —— 零試験 8・走りの見本を第338便c の recheckRun で作り直して正本と照合・効果と幅を正本の走りから作り直す /
#   docs.corot356h —— 原文と読みと量の定義と表と数の文が PHYSICS〔第356便h〕に逐語・構成案の論文 4 の ⑨)と、新しい段 corot-356h
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.corot356h docs.corot356h"
# ==== 第356便h の塊(ここまで)====
# ==== 第357便a の塊(ここから)====
# 第357便a(原仮定者の回答(2026-11-25)・統括の検証項目 R522 —— 説明文と注と取り込みの通知だけ・本の値は変えない): 枝 a の新設 3 本
#   (ai.gravitySign357a —— SYSTEM_PROMPT の一様重力の目安が符号つき・面の名の 1 文・AI_SPEC §5 と短いページに逐語 /
#   behavior.legacyViewNote357a —— 旧い封筒の見分けの表・取り込みの通知・本の値が新しい印の時と同じ・変異の自己試験 / docs.deferred357a —— PHYSICS〔第357便a〕・AI_SPEC §414・本塊)と、
#   SYSTEM_PROMPT と I18N を読む既存の鍵(prompt.spec-sync・params.i18n316・lint.uiText316)と、短いページの写しを見る docs.aichat355h。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ai.gravitySign357a behavior.legacyViewNote357a docs.deferred357a prompt.spec-sync params.i18n316 lint.uiText316 docs.aichat355h"
# ==== 第357便a の塊(ここまで)====
# ==== 第357便b の塊(ここから)====
# 第357便b(原仮定者の回答(2026-11-25)・統括の検証項目 R523 —— 画面と結線と文書と検査だけ・エンジンと本の値は変えない): 枝 b の新設 3 本
#   (lint.noApiRoute357b —— アプリの中の生成を外した版の戻り止め〔宛先・外へ送る呼び出し・保存領域の名・画面の口・HP の名・I18N・変異の自己試験 —— 持つ版の root では事実を書いて PASS〕 /
#   behavior.apiKeyCleanup357b —— 保存済みのキーの掃除〔固定の 10 個・beta の道では自動で走らない・公開版の道を模すと消える〕 / docs.apiRemoval357b —— PHYSICS〔第357便b〕・AI_SPEC §415・文書・本塊)と、
#   外した版で「無いことを見る」形に書き換えた既存の鍵 7 本と、I18N・文書を読む既存の鍵(params.i18n316・lint.uiText316・prompt.spec-sync・docs.aichat355h・behavior.aichatIntake355h)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.noApiRoute357b behavior.apiKeyCleanup357b docs.apiRemoval357b ai.modelList ai.schema-validation ai.ui-unified ai.payload-preview ai.help-collapsed behavior.xkClampShown327d behavior.xkExemptScope327d params.i18n316 lint.uiText316 prompt.spec-sync docs.aichat355h behavior.aichatIntake355h"
# ==== 第357便b の塊(ここまで)====
# ==== 第357便c の塊(ここから)====
# 第357便c(原仮定者の指示(2026-11-25)・統括の検証項目 R524 —— 画面と文と検査と文書だけ・エンジンと本の値は変えない): 枝 c の新設 3 本
#   (ai.chatButtons357c —— AI のタブの対話式の入口〔プロンプトの字 = README の節・リンク・並び・伝える文・クリップボードの無い所〕 /
#   behavior.intakeText357c —— 取り込みの画面の文 3 つと取り込む値〔Node の vm〕 / docs.chatButtons357c —— PHYSICS〔第357便c〕・AI_SPEC §416・README と入口のページの段・本塊)と、
#   書き換えた既存の鍵(ai.ui-unified・lint.noApiRoute357b)と、AI のタブを読む既存の鍵(ai.help-collapsed・ui.aitab-no-hscroll・ai.unified-prompt・prompt.spec-sync・params.i18n316・lint.uiText316・docs.aichat355h・behavior.aichatIntake355h)。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ai.chatButtons357c behavior.intakeText357c docs.chatButtons357c ai.ui-unified lint.noApiRoute357b ai.help-collapsed ui.aitab-no-hscroll ai.unified-prompt prompt.spec-sync params.i18n316 lint.uiText316 docs.aichat355h behavior.aichatIntake355h"
# ==== 第357便c の塊(ここまで)====
# ==== 第357便g の塊(ここから)====
# 第357便g(原仮定者の報告(2026-11-26)・統括の検証項目 R527 —— 観測レコードの道の組み立てだけ・エンジンと内蔵の本は変えない): 枝 g の新設 2 本
#   (behavior.obsGeo3_357g —— 観測レコードの道の既定が在位の惑星の本と同じ規則の形〔族の題材 8・鍵と値・受理器の拒否 0・自己診断・合わせた値 0・前の形の道・変異 6 —— Node だけ〕 /
#   docs.obsGeo3_357g —— PHYSICS〔第357便g〕・AI_SPEC §419・本塊・書かない語)と、前の形の道を名指しする形にした既存の鍵・観測レコードの道の既定を読む既存の鍵・SYSTEM_PROMPT の写しを見る鍵
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.obsGeo3_357g docs.obsGeo3_357g behavior.alphaCenAB behavior.siriusAB behavior.psrDoubleAB ai.obs-build ai.obs-freecenter ai.obs-binary ai.obs-schema ai.obs-name-unicode ai.obs-demote ai.obs-inclination behavior.aichatIntake355h behavior.intakeText357c prompt.spec-sync prompt.schema-sync"
# ==== 第357便g の塊(ここまで)====
# ==== 第357便h の塊(ここから)====
# 第357便h(原仮定者の報告(2026-11-26)・統括の検証項目 R528 —— 文と表示と検査と文書だけ): 枝 h の新設 2 本(ai.chatHints357h —— 出来た本の geoPN の 1 行・手順の 1 文 /
#   docs.chatHints357h —— PHYSICS〔第357便h〕・AI_SPEC §420・入口のページと README の足した行・本塊)と、AI のタブと入口のページを読む既存の鍵。段は足していない
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ai.chatHints357h docs.chatHints357h ai.chatButtons357c behavior.intakeText357c docs.chatButtons357c docs.aichat355h behavior.aichatIntake355h ai.ui-unified ui.aitab-no-hscroll params.i18n316 lint.uiText316"
# ==== 第357便h の塊(ここまで)====
# ==== 第357便d の塊(ここから)====
# 第357便d(統括の検証項目 R525 —— beta の html を変える: 内蔵の本を 1 本足す ☝️ boxone・既存の本の宣言とエンジンは変えない): 枝 d の新設 2 本
#   (behavior.boxone357d —— 対象の html で器の measure を作り直して正本と同じ・門 ①〜④ と自己試験 / docs.boxone357d —— 正本の門・本の文・PHYSICS〔第357便d〕・文書)と、新しい段 boxone-357d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.boxone357d docs.boxone357d"
# ==== 第357便d の塊(ここまで)====
# ==== 第357便e の塊(ここから)====
# 第357便e(統括の検証項目 R526 —— beta の html を変える: 内蔵の本を 1 本足す 👥 twoBodyOnly3d・既存の本の宣言とエンジンは変えない): 枝 e の新設 2 本
#   (behavior.twobody357e —— 対象の html で器の measure を作り直して正本と同じ・門と自己試験 / docs.twobody357e —— 正本の門・本の文・PHYSICS〔第357便e〕・文書)と、新しい段 twobody-357e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.twobody357e docs.twobody357e"
# ==== 第357便e の塊(ここまで)====
# ==== 第359便a の塊(ここから)====
# 第359便a(統括の検証項目 R529 —— html は変えない: 論文 5 の気体の圧力の主の列を標準の形の器 1 本に): 枝 a の新設 2 本
#   (behavior.gasline359a —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 / docs.gasline359a —— 正本の門・原文と表が PHYSICS〔第359便a〕と PAPER_PLAN に逐語)と、新しい段 gasline-359a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gasline359a docs.gasline359a"
# ==== 第359便a の塊(ここまで)====
# ==== 第359便b の塊(ここから)====
# 第359便b(統括の検証項目 R530 —— html は変えない: 論文 5 の気体の圧力・仮説の側の形と否定の結果の列を標準の形の器 1 本に): 枝 b の新設 2 本
#   (behavior.gasrule359b —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 / docs.gasrule359b —— 正本の門・原文と表が PHYSICS〔第359便b〕と PAPER_PLAN に逐語)と、新しい段 gasrule-359b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gasrule359b docs.gasrule359b"
# ==== 第359便b の塊(ここまで)====
# ==== 第359便c の塊(ここから)====
# 第359便c(統括の検証項目 R531 —— html は変えない: 論文 3 のジャイロトルクの採否の材料と検証の表を、標準の形の器 2 本に): 枝 c の新設 4 本
#   (behavior.gyroadopt359c・docs.gyroadopt359c —— 零試験と天体の行の一部を作り直して正本と同じ・節の表が逐語 / behavior.p3tables359c・docs.p3tables359c —— 表を作り直して正本と同じ・表が PAPER_PLAN と節に逐語)と、新しい段 gyroadopt-359c・p3tables-359c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyroadopt359c docs.gyroadopt359c"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.p3tables359c docs.p3tables359c"
# ==== 第359便c の塊(ここまで)====
# ==== 第359便d の塊(ここから)====
# 第359便d(統括の検証項目 R532 —— html は変えない: 論文 4 の銀河の円盤の和の形の列を、標準の形の器 1 本に): 枝 d の新設 2 本
#   (behavior.disksum359d —— 零試験と式の 1 枚と格子の一部を作り直して正本と同じ / docs.disksum359d —— 正本の門・記録の形・節の表が逐語)と、新しい段 disksum-359d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.disksum359d docs.disksum359d"
# ==== 第359便d の塊(ここまで)====
# ==== 第359便e の塊(ここから)====
# 第359便e(統括の検証項目 R533 —— html は変えない: 論文 5 の引きずりの数え直しを、標準の形の器 1 本に + 気体の圧力の探索の否定の結果の記録): 枝 e の新設 2 本
#   (behavior.pcols359e —— 零試験と表の一部を作り直して正本と同じ / docs.pcols359e —— 正本の門・記録の形・節の表が逐語)と、新しい段 pcols-359e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.pcols359e docs.pcols359e"
# ==== 第359便e の塊(ここまで)====
# ==== 第359便f の塊(ここから)====
# 第359便f(統括の検証項目 R534 —— 文書と道具の直し 5 つ・html は変えない): 枝 f の新設 2 本(docs.docfix359f —— 英語の仕様 §2 の文・短いページ・README・ci.yml・nightly.yml・文書 /
#   lint.readCache359f —— 検査の台本の読みの共有の上限まわり)(字の当て先を合わせた既存の鍵 docs.chatHints357h・lint.ciSplit356f・lint.qaHeapRelease310 は、それぞれの便の塊に在る)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.docfix359f lint.readCache359f"
# ==== 第359便f の塊(ここまで)====
# ==== 第360便a の塊(ここから)====
# 第360便a(統括の検証項目 R535 —— html は変えない: 論文 5 の気体の圧力・主の候補〔力の形・冪 12〕を与えられた値に当てる段〔古典の式の版〕を標準の形の器 1 本に): 枝 a の新設 2 本
#   (behavior.softgas360a —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 / docs.softgas360a —— 正本の門・原文と表が PHYSICS〔第360便a〕と PAPER_PLAN に逐語)と、新しい段 softgas-360a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.softgas360a docs.softgas360a"
# ==== 第360便a の塊(ここまで)====
# ==== 第360便b の塊(ここから)====
# 第360便b(統括の検証項目 R536 —— html は変えない: 論文 5 の気体の圧力・熱力学の関係と熱の補足を数えた箱の記録を標準の形の器 1 本に): 枝 b の新設 2 本
#   (behavior.thermorel360b —— 零試験と見込みを作り直して正本と同じ・別に書いた式 / docs.thermorel360b —— 正本の門・原文と表が PHYSICS〔第360便b〕と PAPER_PLAN に逐語)と、新しい段 thermorel-360b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.thermorel360b docs.thermorel360b"
# ==== 第360便b の塊(ここまで)====
# ==== 第360便c の塊(ここから)====
# 第360便c(統括の検証項目 R537 —— 道具の直し 2 つ・html は変えない): 枝 c の新設 2 本(lint.exitCode360c —— 第359便・第360便の標準の形の器が、正本を書いた後に
#   判定が落ちたら終了コード 1 を立てる行を持つ / docs.toolfix360c —— PHYSICS〔第360便c〕・AI_SPEC §429・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.exitCode360c docs.toolfix360c"
# ==== 第360便c の塊(ここまで)====
# ==== 第360便d の塊(ここから)====
# 第360便d(統括の検証項目 R538 —— html は変えない: 論文 2 の 6 組の共通部分を、天体ごとの k₂/Q の入力の列で数える候補の表を、標準の形の器 1 本に): 枝 d の新設 2 本
#   (behavior.kqbody360d —— 零試験と表を作り直して正本と同じ / docs.kqbody360d —— 正本の門・節の表が逐語・書かない語)と、新しい段 kqbody-360d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.kqbody360d docs.kqbody360d"
# ==== 第360便d の塊(ここまで)====
# ==== 第360便e の塊(ここから)====
# 第360便e(統括の検証項目 R539 —— html は変えない: 論文 5 の気体の圧力・主の候補〔力の形・冪 12〕に量子の効きを入れた段を標準の形の器 1 本に): 枝 e の新設 2 本
#   (behavior.softgasq360e —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 / docs.softgasq360e —— 正本の門・原文と節の全文が PHYSICS〔第360便e〕に・表 6k が PAPER_PLAN に逐語)と、新しい段 softgasq-360e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.softgasq360e docs.softgasq360e"
# ==== 第360便e の塊(ここまで)====
# ==== 第361便a の塊(ここから)====
# 第361便a(統括の検証項目 R540 —— html は変えない: 論文 5 の気体の圧力・並べる列〔押し返し 9 乗 + 引き合い 6 乗〕のヘリウムの表を標準の形の器 1 本に): 枝 a の新設 2 本
#   (behavior.r96he361a —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 / docs.r96he361a —— 正本の門・原文と節の全文が PHYSICS〔第361便a〕に・表 6l が PAPER_PLAN に逐語)と、新しい段 r96he-361a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.r96he361a docs.r96he361a"
# ==== 第361便a の塊(ここまで)====
# ==== 第361便b の塊(ここから)====
# 第361便b(統括の検証項目 R541 —— html は変えない: 論文 5 の気体の圧力・並べる列〔押し返し 9 乗 + 引き合い 6 乗〕の通常の水素の表を標準の形の器 1 本に): 枝 b の新設 2 本
#   (behavior.r96h2361b —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 / docs.r96h2361b —— 正本の門・原文と節の全文が PHYSICS〔第361便b〕に・表 6m が PAPER_PLAN に逐語)と、新しい段 r96h2-361b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.r96h2361b docs.r96h2361b"
# ==== 第361便b の塊(ここまで)====
# ==== 第361便c の塊(ここから)====
# 第361便c(統括の検証項目 R542 —— html は変えない: 論文 5 の気体の圧力・並べる列(押し返し 9 乗 + 引き合い 6 乗)の箱と、熱力学の関係の確かめの記録を標準の形の器 1 本に): 枝 c の新設 2 本
#   (behavior.r96box361c —— 見込みと記録の表を作り直して正本と同じ・別に書いた式 / docs.r96box361c —— 正本の門・頭の段と表が PHYSICS〔第361便c〕と PAPER_PLAN に逐語)と、新しい段 r96box-361c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.r96box361c docs.r96box361c"
# ==== 第361便c の塊(ここまで)====
# ==== 第361便d の塊(ここから)====
# 第361便d(統括の検証項目 R543 —— html は変えない・器と正本と段は作らない: 論文 5 の気体の圧力の、並べる列の 1 枚〔主の候補は替えない〕の文書): 枝 d の新設 1 本
#   (docs.maincand361d —— PHYSICS〔第361便d〕の全文が文書の lib の字・〔第360便b〕と構成案の ⑱ への第361便の更新・AI_SPEC §435・基点の指紋)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.maincand361d"
# ==== 第361便d の塊(ここまで)====
# ==== 第361便e の塊(ここから)====
# 第361便e(統括の検証項目 R544 —— html は変えない: 論文 5 の気体の圧力・圧縮の箱で、動く壁が受ける力を直に数える列を標準の形の器 1 本に): 枝 e の新設 2 本
#   (behavior.wallforce361e —— 記録の行から数え直して正本と同じ・別に書いた式 / docs.wallforce361e —— 正本の門・節と §436 と表 6o が文書の lib の字のまま)と、新しい段 wallforce-361e
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.wallforce361e docs.wallforce361e"
# ==== 第361便e の塊(ここまで)====
# ==== 第361便f の塊(ここから)====
# 第361便f(統括の検証項目 R545 —— 道具の直し・html は変えない・器と正本と段は作らない): 枝 f の新設 2 本(lint.exitUnstable361f —— 第359便から後の標準の形の器が、
#   正本を書いた後に、尺度の走り直しで構造が変わる葉が在れば終了コード 1 を立てる / docs.unstablefix361f —— PHYSICS〔第361便f〕・AI_SPEC §437・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.exitUnstable361f docs.unstablefix361f"
# ==== 第361便f の塊(ここまで)====
# ==== 第361便g の塊(ここから)====
# 第361便g(統括の検証項目 R546 —— html は変えない: 論文 5 の気体の圧力・パラ水素の押しの外れの、採る数と、パラ–パラの組の数を標準の形の器 1 本に): 枝 g の新設 2 本
#   (behavior.parah2361g —— 零試験と表を作り直して正本と同じ・別に書いた式 / docs.parah2361g —— 正本の門・節の全文が PHYSICS〔第361便g〕に・表 6p が PAPER_PLAN に逐語)と、新しい段 parah2-361g
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.parah2361g docs.parah2361g"
# ==== 第361便g の塊(ここまで)====
# ==== 第361便h の塊(ここから)====
# 第361便h(統括の検証項目 R547 —— html は変えない: 論文 2 の 6 組の共通部分の k₂/Q の候補の表に、イオの潮の種類と周期を入れた版を標準の形の器 1 本に): 枝 h の新設 2 本
#   (behavior.kqio361h —— 零試験と表を作り直して正本と同じ・別に書いた式 / docs.kqio361h —— 正本の門・節と構成案の塊と AI_SPEC §439 が文書の lib の字・書かない語)と、新しい段 kqio-361h
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.kqio361h docs.kqio361h"
# ==== 第361便h の塊(ここまで)====
# ==== 第362便a の塊(ここから)====
# 第362便a(統括の検証項目 R548 —— アプリの表示だけ: 「時空」の群の計算済みの行から、筆頭の行〔実効レンズ係数 —— これまで κ_D と書いた量〕を消して 2 行): 枝 a の新設 2 本
#   (lint.noLensRow362a —— 静的・beta と root の両方・変異の自己試験 / docs.noLensRow362a —— PHYSICS〔第362便a〕と AI_SPEC §440)と、2 行の版を見る形にした既存の ui.spacetimeDerived326c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.noLensRow362a docs.noLensRow362a ui.spacetimeDerived326c"
# ==== 第362便a の塊(ここまで)====
# ==== 第362便b の塊(ここから)====
# 第362便b(統括の検証項目 R549 —— 文書と検査だけ: 現行の記号の表〔計算式の一覧 §1 の表 1 と EQ-03〕から、これまで κ_D と書いた量の行を外し、X_k の行に実効レンズ係数 2X_k): 枝 b の新設 1 本
#   (docs.symbolTable362b —— 計算式の一覧 §1・EQ-03・置き直す前と同じ字の行・PHYSICS〔第362便b〕・AI_SPEC §441・変異)と、見る所を増やした既存の docs.symbols333e・docs.equations331d・lint.noLensRow362a と、抜き書きを差し替えた lint.equations331d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.symbolTable362b docs.symbols333e docs.equations331d lint.equations331d lint.noLensRow362a"
# ==== 第362便b の塊(ここまで)====
# ==== 第362便c の塊(ここから)====
# 第362便c(統括の検証項目 R550 —— html は変えない: 構成案の置き直し —— 論文 1 の ⑨・論文 3 の ⑩・論文 4 の ⑪・論文 5 の ㉕): 枝 c の新設 1 本
#   (docs.planReplace362c —— 足した塊と原仮定者の文と既存の見出しの列・PHYSICS〔第362便c〕と AI_SPEC §442 が文書の lib の字・変異)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.planReplace362c"
# ==== 第362便c の塊(ここまで)====
# ==== 第362便d の塊(ここから)====
# 第362便d(統括の検証項目 R551 —— 道具の直し・html は変えない・器と段は作らない): 枝 d の新設 2 本(lint.gateCover362d —— 表を持つ器 2 本の門 gatesOf が、
#   決まった一覧の全部をちょうど 1 回ずつ持つことを見る〔行が別の行の写しに替わると落ちる・順には依らない〕/ docs.gateCover362d —— PHYSICS〔第362便d〕・AI_SPEC §443・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.gateCover362d docs.gateCover362d"
# ==== 第362便d の塊(ここまで)====
# ==== 第363便a の塊(ここから)====
# 第363便a(統括の検証項目 R552 —— アプリの、在位の本 5 本の説明の欄の字だけ: 案 K の結合の係数を K_k・中心つき形状トイの中心重力の係数を C_k): 枝 a の新設 2 本
#   (lint.kSymbols363a —— Node だけ・beta と root の両方・変異の自己試験 / docs.kSymbols363a —— PHYSICS〔第363便a〕と AI_SPEC §444)と、世代で分けた既存の lint.presetText316b・lint.presetText316c・lint.appSymbols335a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.kSymbols363a docs.kSymbols363a lint.presetText316b lint.presetText316c lint.appSymbols335a"
# ==== 第363便a の塊(ここまで)====
# ==== 第363便b の塊(ここから)====
# 第363便b(統括の検証項目 R553 —— html は変えない: 構成案に、2026-11-30 の回答 3 本を継ぐ —— 論文 1 の ⑨・論文 3 の ⑩・論文 4 の ⑪ の後ろと §7〜§9): 枝 b の新設 1 本
#   (docs.planAnswers363b —— 継いだ塊と回答の字と材料の候補の表の本〔在位〕・PHYSICS〔第363便b〕と AI_SPEC §445 が文書の lib の字・変異)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.planAnswers363b"
# ==== 第363便b の塊(ここまで)====
# ==== 第364便a の塊(ここから)====
# 第364便a(統括の検証項目 R554 —— アプリの表示だけ: 「時空係数 X_k」の行の説明 stdXkDesc に実効レンズ係数との対応の 1 文・記号の 1 行の例の左の字を綴りのまま見せる印 `\_`): 枝 a の新設 3 本
#   (ui.xkDescLens364a —— ブラウザ・beta / lint.symLiteral364a —— 静的・beta と root の両方・零試験と変異 / docs.screenFix364a —— PHYSICS〔第364便a〕と AI_SPEC §446)と、世代で分けた既存の lint.noLensRow362a・docs.symbols315
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS ui.xkDescLens364a lint.symLiteral364a docs.screenFix364a lint.noLensRow362a docs.symbols315"
# ==== 第364便a の塊(ここまで)====
# ==== 第364便b の塊(ここから)====
# 第364便b(統括の検証項目 R555 —— 道具の直し・html は変えない・器と段は作らない): 枝 b の新設 2 本(lint.gateInner364b —— 表を持つ器 2 本の門 gatesOf の t1 が、
#   各行の中の出典の並びが lib の与えられた値の表の鍵の全部をちょうど 1 回ずつ持つことを見る〔写し・知らない名・空で落ちる・順には依らない〕/ docs.gateInner364b —— PHYSICS〔第364便b〕・AI_SPEC §447・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.gateInner364b docs.gateInner364b"
# ==== 第364便b の塊(ここまで)====
# ==== 第365便a の塊(ここから)====
# 第365便a(統括の検証項目 R556 —— html は変えない): 枝 a の新設 2 本(behavior.h2rot2365a —— 零試験と表の一部を作り直して正本と同じ・別に書いた式 /
#   docs.h2rot2365a —— 正本の門・記録の欄・PHYSICS〔第365便a〕と AI_SPEC §448 が文書の lib の字・書かない語)と、新しい段 h2rot2-365a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.h2rot2365a docs.h2rot2365a"
# ==== 第365便a の塊(ここまで)====
# ==== 第365便b の塊(ここから)====
# 第365便b(統括の検証項目 R557 —— html は変えない): 枝 b の新設 2 本(behavior.gasrows365b —— 零試験と酸素の行を作り直して正本と同じ・2 × 2 の効きを別に書いた式 /
#   docs.gasrows365b —— 正本の門・記録の欄と札・PHYSICS〔第365便b〕と AI_SPEC §449 が文書の lib の字・書かない語)と、新しい段 gasrows-365b
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gasrows365b docs.gasrows365b"
# ==== 第365便b の塊(ここまで)====
# ==== 第365便c の塊(ここから)====
# 第365便c(統括の検証項目 R558 —— html は変えない): 枝 c の新設 2 本(behavior.formgrid365c —— 零試験と格子の点 1 つの押しの外れを作り直して正本と同じ・別に書いた式 /
#   docs.formgrid365c —— 正本の門・記録の欄と札・PHYSICS〔第365便c〕と AI_SPEC §450 が文書の lib の字・書かない語)と、新しい段 formgrid-365c
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.formgrid365c docs.formgrid365c"
# ==== 第365便c の塊(ここまで)====
# ==== 第365便d の塊(ここから)====
# 第365便d(統括の検証項目 R559 —— html は変えない・器と段は作らない): 枝 d の新設 1 本(docs.twocol365d —— PHYSICS〔第365便d〕の 2 つの形を同じ大きさの 2 列で並べる表が
#   文書の lib の字・2 列の表の決まり・記録の葉と表の字の照らし・AI_SPEC §451・構成案の段落・書かない語)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.twocol365d"
# ==== 第365便d の塊(ここまで)====
# ==== 第367便a の塊(ここから)====
# 第367便a(統括の検証項目 R560 —— 道具の直し・html は変えない・器と段は作らない): 枝 a の新設 2 本(lint.changelogRowGuard367a —— tests/qa.mjs の CHANGELOG の行の検査の全部に、
#   公開版の節で行が無ければ FAIL の守り〔tools/qa-clrow-guard.mjs --check と同じ読み〕・見出しを探す式の版が固定の数字・変異の自己試験 / docs.changelogRowGuard367a —— PHYSICS〔第367便a〕・AI_SPEC §452・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.changelogRowGuard367a docs.changelogRowGuard367a"
# ==== 第367便a の塊(ここまで)====
# ==== 第367便b の塊(ここから)====
# 第367便b(統括の検証項目 R561 —— 道具の直し・html は変えない・段は作らない): 枝 b の新設 2 本(lint.gateRows367b —— 器 tests/exp-w361h-kqio.mjs の零試験が出典の行を鍵で引いて照らすこと・
#   lib 3 本の門 rec が行の鍵の組を宣言の全部とちょうど 1 対 1 で見て値が有限の数であること〔変異の自己試験つき〕/ docs.gateRows367b —— PHYSICS〔第367便b〕・AI_SPEC §453・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.gateRows367b docs.gateRows367b"
# ==== 第367便b の塊(ここまで)====
# ==== 第367便c の塊(ここから)====
# 第367便c(統括の検証項目 R562 —— 道具の直し・html は変えない・器と段は作らない): 枝 c の新設 2 本(lint.gateMut367c —— 第362便d の足した条件の片ごとの振る舞いの変異〔字の照らしは残す〕と、
#   第360便a の lib の門 5 行の、行の中の要素の温度が宣言の温度の一覧の全部をちょうど 1 回ずつ持つ条件 / docs.gateMut367c —— PHYSICS〔第367便c〕・AI_SPEC §454・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.gateMut367c docs.gateMut367c"
# ==== 第367便c の塊(ここまで)====
# ==== 第367便d の塊(ここから)====
# 第367便d(統括の検証項目 R563 —— 道具の直し・html は変えない・器と段は作らない): 枝 d の新設 2 本(lint.nightlyWait367d —— 夜の照合の、照合の前に配信の走行の終わりを待つ段
#   〔道具 tools/nightly-wait-pages.sh を偽の gh で 6 通り・nightly.yml の照合の 2 段と判定の段の字は基点と同じ・権限は actions: read だけを足した〕と、post-merge の塊の並び
#   〔WAVE_IDS= の行の直前の塊がいちばん新しい便の塊〕/ docs.nightlyWait367d —— PHYSICS〔第367便d〕・AI_SPEC §455・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.nightlyWait367d docs.nightlyWait367d"
# ==== 第367便d の塊(ここまで)====
# ==== 第367便e の塊(ここから)====
# 第367便e(統括の検証項目 R564 —— html は変えない・器と段は作らない): 枝 e の新設 1 本(docs.p5progress367e —— PHYSICS〔第367便e〕の論文 5 の熱と圧力の検証の経過が
#   文書の lib の字・原仮定者の文と引いた字が出どころにそのまま・E1 の 4 本のノブの表と検査の窓が本の宣言の字・札・AI_SPEC §456・構成案の段落・書かない語)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.p5progress367e"
# ==== 第367便e の塊(ここまで)====
# ==== 第367便f の塊(ここから)====
# 第367便f(統括の検証項目 R565 —— 道具の直し・html は変えない・器と段は作らない): 枝 f の新設 2 本(lint.nodePin367f —— workflows の node-version の値の全部が
#   lib の宣言 24.22.3 と同じ字・数 7・.nvmrc なし・零試験の、正本との差の幅を読む qa の 2 か所の字・変異 / docs.nodePin367f —— PHYSICS〔第367便f〕・AI_SPEC §457・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.nodePin367f docs.nodePin367f"
# ==== 第367便f の塊(ここまで)====
# ==== 第369便(統括)の塊(ここから)====
# 第369便(統括の検証項目 R574 —— 文書だけ): 新設 1 本(docs.dfmSummarySync369 —— docs/DFM_SUMMARY.md と .html の「」の中の字の数と字・版の字が同じ・変異)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.dfmSummarySync369"
# ==== 第369便(統括)の塊(ここまで)====
# ==== 第368便a の塊(ここから)====
# 第368便a(統括の検証項目 R566 —— beta の html の計算の核を変える: ジャイロトルク効果の本の鍵 spinDrag.gyro と天体の gyro:{g, rho}・本 🔄 twoBodyGyro3d を 1 本足す・鍵を宣言しない本は前と 1 bit も同じ):
#   枝 a の新設 2 本(behavior.gyro368a —— 門を正本から作り直して全部真・軽い部分〔g 0・写し・受けない 9 例〕を対象の html で測り直して正本と同じ・本の宣言と観測カードの数 /
#   docs.gyro368a —— PHYSICS〔第368便a〕・AI_SPEC §458・構成案の訂正の行・段の行・この塊)と、新しい段 gyro-368a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyro368a docs.gyro368a"
# ==== 第368便a の塊(ここまで)====
# ==== 第368便b の塊(ここから)====
# 第368便b(統括の検証項目 R567 —— 本 1 本〔📒 internalHeatBudget3d〕・器 2 本・段 2 つ〔heatbudget-368b・solar16table-368b〕): 新設 3 本(behavior.heatBudget368b —— 内部熱の収支の本の正本の門と
#   html の字 / behavior.solar16Table368b —— 太陽系 16 体の照合の表 / docs.heatBudget368b —— PHYSICS〔第368便b〕・AI_SPEC §459・構成案の表 4e の隣・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.heatBudget368b behavior.solar16Table368b docs.heatBudget368b"
# ==== 第368便b の塊(ここまで)====
# ==== 第368便c の塊(ここから)====
# 第368便c(統括の検証項目 R568 —— 文書と検査と head の字だけ・器と段は作らない): 枝 c の新設 2 本(docs.aiEntry368c —— beta の html の 2 行めのコメント・meta description・
#   link alternate が docs/DFM_SUMMARY.md を指す・前の名 0 か所・変異 / docs.diskdrag368c —— PHYSICS〔第368便c〕・AI_SPEC §460・構成案の論文 3 の ⑪・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.aiEntry368c docs.diskdrag368c"
# ==== 第368便c の塊(ここまで)====
# ==== 第369便p の塊(ここから)====
# 第369便p(統括の検証項目 R570): 枝 p の新設 2 本(behavior.paper1decl369p —— 零試験 8・器を走らせ直して正本と照合・6 本の宣言と走る法則・照合の表を QA の中で別に数える /
#   docs.paper1decl369p —— 今の原稿の照合の表と要旨の字・変異・段の行・.gitignore・この塊・書かない語)と、凍結の形へ替えた behavior.paper1prep352t・原稿を読む所を移した docs.p1figs356a
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.paper1decl369p docs.paper1decl369p"
# ==== 第369便p の塊(ここまで)====
# ==== 第369便q の塊(ここから)====
# 第369便q: 枝 q の新設 2 本(behavior.boxrot369q —— 回る背景の箱の本 🌀 の作り直し・受け手の受理と拒否・旧い置き場所と同じ指紋・保存が通る・変異の写し /
#   docs.boxrot369q —— 本の文・段の行・.gitignore・この塊)と、🌀 の添字を付け替えた box.rot-support
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.boxrot369q docs.boxrot369q box.rot-support"
# ==== 第369便q の塊(ここまで)====
# ==== 第369便m の塊(ここから)====
# 第369便m(統括の検証項目 R572 —— 🪞 の作り直し: 水平の面の回転台・定義の器 HP.dfmMMPhaseDef・比べる列の名 classicalMedium): 枝 m の新設 2 本
#   (behavior.mmPhaseDef369m —— 定義の器・正対照・別の道・到着の時刻の差・走っている本の 12 の方位・字 / docs.mmPhaseDef369m —— PHYSICS〔第369便m〕・AI_SPEC §463・この塊)と、
#   凍結の写し tests/data-w369m-mmphase-old.json を読む世代へ切り替えた behavior.mmPhase・解析器を同じ所で読む behavior.mmPhaseCount
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.mmPhaseDef369m docs.mmPhaseDef369m behavior.mmPhase behavior.mmPhaseCount"
# ==== 第369便m の塊(ここまで)====
# ==== 第369便r の塊(ここから)====
# 第369便r(字と UI —— 鍵の名・計算・受理の判定・既定の値は変えない・器と段は作らない): 枝 r の新設 2 本(docs.equations369r —— 計算式の一覧の EQ-195・EQ-196 と EQ-39 の 2 行の分け /
#   docs.text369r —— アプリの字: 鍵 rot の表示の名(HUD・受理の文)・分布の字・🛟 の句・ヘルプ・🔄 の向きの字・〈反比例〉の句)と、世代を足した ui.selEditXY326c(選択粒子の編集の並び)・lint.diskDragName346b(名の世代)・docs.equations355e(EQ-194 までの写し)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.equations369r docs.text369r ui.selEditXY326c lint.diskDragName346b docs.equations355e"
# ==== 第369便r の塊(ここまで)====
# ==== 第370便a の塊(ここから)====
# 第370便a: 枝 a の新設 1 本(behavior.carryforms370a —— 論文 2 の 2 つの検査の器: 2 つの書き方の差 6 群 × 2000 組・否定の対照・天体が 2 つ・公開の lib の列・全部の桁の記録・段の表と .gitignore と LIST とこの塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.carryforms370a"
# ==== 第370便a の塊(ここまで)====
# ==== 第370便b の塊(ここから)====
# 第370便b(統括の検証項目 R576): 枝 b の新設 1 本(behavior.twistdesk370b —— 〈捻れ〉の試しの形の机の器: 版・来歴・宣言・走らせ直し・門・別に書いた数・import と閉包・段と例外と終了コードの一覧)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.twistdesk370b"
# ==== 第370便b の塊(ここまで)====
# ==== 第370便c の塊(ここから)====
# 第370便c(統括の検証項目 R577 —— 歳差の向きの器・html を読まない): 枝 c の新設 2 本(behavior.gyrodir370c —— 器を走らせ直して正本と照合・零試験と否定の対照・門 /
#   docs.gyrodir370c —— PHYSICS〔第370便c〕・AI_SPEC §465・段の行・.gitignore・この塊・書かない語)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyrodir370c docs.gyrodir370c"
# ==== 第370便c の塊(ここまで)====
# ==== 第370便d の塊(ここから)====
# 第370便d(統括の検証項目 R578 —— ドップラーの式と、局所光速・重力赤方偏移の机: 器と正本と文書だけ・アプリは変えない): 枝 d の新設 2 本
#   (behavior.dopplershift370d —— 作り直しが正本と同じ・別に書いた式・門の作り直しと変異 / docs.dopplershift370d —— PHYSICS〔第370便d〕・AI_SPEC §466・主の列の入力・この塊)と、新しい段 dopplershift-370d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.dopplershift370d docs.dopplershift370d"
# ==== 第370便d の塊(ここまで)====
# ==== 第370便f の塊(ここから)====
# 第370便f(統括の検証項目 R580 —— 周期と長半径の関係の机の器・html を読まない・状態の札は変えない): 枝 f の新設 2 本
#   (behavior.keplerdesk370f —— 器を走らせ直して正本と同じ・QA の中で別に書いた式・門・呼ぶだけ・変異 / docs.keplerdesk370f —— PHYSICS〔第370便f〕・AI_SPEC §467・段の行・.gitignore・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.keplerdesk370f docs.keplerdesk370f"
# ==== 第370便f の塊(ここまで)====
# ==== 第371便e の塊(ここから)====
# 第371便e(統括の検証項目 R585 —— 光のドップラー効果の読み口・ドップラーの器の 2026-12-19 の列・回る箱の器の記録の欄・ダイモスの行): 枝 e の新設 2 本
#   (behavior.doppler1d371e —— 読み口 HP.dfmDoppler1d と器の正本の列がビットで同じ・零試験・拒否の文・計算の物理に繋がない / behavior.boxrotlong371e —— 記録の欄 long の形・門は今のまま)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.doppler1d371e behavior.boxrotlong371e"
# ==== 第371便e の塊(ここまで)====
# ==== 第372便a の塊(ここから)====
# 第372便a(統括の検証項目 R587 —— 自転 0 の受け手は gyro の入口を通らず、軸引きずりの回しでそのまま運ばれる): 枝 a の新設 2 本
#   (behavior.gyrozero372a —— html の入口の字・正本の Z9 の欄・軽い測り直しと否定の対照 / docs.gyrozero372a —— PHYSICS〔第372便a〕・この塊)と、器 gyro-368a の版上げ(Z9 の期待と軸の欄)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.gyrozero372a docs.gyrozero372a behavior.gyro368a"
# ==== 第372便a の塊(ここまで)====
# ==== 第372便b の塊(ここから)====
# 第372便b(統括の検証項目 R589 —— 本 🪞 の作り直しと、光ファイバージャイロ〈円周〉の本 ➿ ringFogToy・読み口 HP.dfmRingPhase): 枝 b の新設 3 本
#   (behavior.ring372b —— 器を作り直して正本と同じ・門・別に書いた閉じた式・本の形・段と例外と終了コードの一覧 / docs.ring372b —— PHYSICS〔第372便b〕・AI_SPEC・この塊・書かない語 /
#   behavior.mmDrag372b —— 干渉計の主の規約 fieldDistance・比べる列・取り下げた定義の列・割る波長の定数)と、期待を版上げした behavior.mmPhaseCount・behavior.mmPhaseDef369m・docs.mmPhaseDef369m
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.ring372b docs.ring372b behavior.mmDrag372b behavior.mmPhaseCount behavior.mmPhaseDef369m docs.mmPhaseDef369m"
# ==== 第372便b の塊(ここまで)====
# ==== 第372便c の塊(ここから)====
# 第372便c(回る箱の本 🌀 の作り直し —— 箱の運び universeBox.carry:"self"): 枝 c の新設 3 本(behavior.boxcarry372c —— 器を走らせ直して正本と同じ・受理と拒否・
#   鍵の無い本は新しい道を通らない・状態の契約・変異 / behavior.boxlight372c —— 空の箱の光・箱だけでない場の光は回さない・描画の光線の警告 /
#   docs.boxcarry372c —— 本の文・理論の文 T10・段の行・.gitignore・この塊・PHYSICS〔第372便c〕)。凍結の写しを読む世代へ切り替えた behavior.boxrot369q・docs.boxrot369q・
#   behavior.boxrotlong371e は、第369便q・第371便e の塊が既に足している(二重に足さない)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.boxcarry372c behavior.boxlight372c docs.boxcarry372c"
# ==== 第372便c の塊(ここまで)====
# ==== 第372便e の塊(ここから)====
# 第372便e(統括の検証項目 R588 —— 光のドップラー効果の読み口と器を 2026-12-14 の並びの式と 2026-12-16 の手順へ戻した): 枝 e の新設 1 本
#   (docs.doppler372e —— PHYSICS〔第372便e〕・この塊)と、版上げ(behavior.doppler1d371e —— 比べる相手を新しい列へ)・器 dopplershift-370d の版 -3
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.doppler372e behavior.doppler1d371e behavior.dopplershift370d"
# ==== 第372便e の塊(ここまで)====
# ==== 第372便h の塊(ここから)====
# 第372便h(統括の検証項目 R592 —— 名の改名〈並進引きずり → 運動引きずり 2026-12-14・パワーボール → ジャイロボール 2026-12-19〉): 新設 1 本
#   (lint.renameResidue372 —— 宣言 tests/data-w372h-rename.json の名指しの範囲に前の名が 0・除く物は原仮定者の文の行と字だけ・変異)。
#   照らす名を替えた在位の鍵(lint.terms334f・lint.terms335g・docs.report142_342f・lint.diskDragName346b・docs.report145ans10_348a・behavior.keplerdesk370f)は、各便の塊が既に足している
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS lint.renameResidue372"
# ==== 第372便h の塊(ここまで)====
# ==== 第373便a の塊(ここから)====
# 第373便a(検証項目 R593 —— 論文の結びの数の、標準の形の記録 5 本。html を読まない・アプリは変えない): 新設 6 本
#   (behavior.wholerot373a・behavior.pairk373a・behavior.planetk373a・behavior.ringhist373a・behavior.teleaberr373a —— 走らせ直して正本と同じ・別に書いた式・門・変異 /
#   docs.records373a —— PHYSICS〔第373便a〕・段の行・.gitignore・終了コードの一覧・この塊)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.wholerot373a behavior.pairk373a behavior.planetk373a behavior.ringhist373a behavior.teleaberr373a docs.records373a"
# ==== 第373便a の塊(ここまで)====
# ==== 第373便c の塊(ここから)====
# 第373便c(統括の検証項目 R594 —— 論文 1〜5 の計算の台本と記録 tests/repro/): 新設 2 本
#   (behavior.repro373 —— Node の速い 3 本を写しの階で走らせ直して記録と相対 1e-12・docs.repro373 —— 目録・説明・PHYSICS〔第373便b〕・変異)。
#   tests/repro/ のファイルを足した・替えた後は、先に node tools/repro-manifest.mjs --write で目録を作り直す
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.repro373 docs.repro373"
# ==== 第373便c の塊(ここまで)====
# ==== 第373便d の塊(ここから)====
# 第373便d(統括の検証項目 R595 —— 計算の核を変えない本): 本 1 冊ごとの behavior と、在る本だけを見る docs.books373d
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS docs.books373d"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.boxmove373d"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.pairsym373d"
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.psrshape373d"
# ==== 第373便d の塊(ここまで)====
# ==== 第374便a の塊(ここから)====
# 第374便a(検証項目 R598 —— 主の式の本 2 冊〔三次元の 2 体に 1PN の式を置いた本〕・前の置き方の本の印・時間の標準の宣言の道): 新設 2 本
#   (behavior.main1pn374a —— 走らせ直して正本と同じ・門・宣言・抜いた写し / docs.main1pn374a —— 印の字・橋の 1 句・段の行・.gitignore・終了コードの一覧・この塊・§6 の表)と、
#   置き直した鍵(preset.timeStd297・behavior.pn1x3d314・preset.coord3d298)
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.main1pn374a docs.main1pn374a preset.timeStd297 behavior.pn1x3d314 preset.coord3d298"
# ==== 第374便a の塊(ここまで)====
# ==== 第374便e の塊(ここから)====
# 第374便e(検証項目 R601 —— 論文の印字を、計算の核の値と公開の記録に当てる検査と、検証の経過の文書): 新設 2 本
#   (behavior.papernums374e —— 24 点を核で走らせ直す・変異 3 つ / docs.papernums374e —— 節・追補・AI_SPEC §475・箱の 7 冊の 1 句・この塊)と、字を足した所を読む在位の鍵。
DEFAULT_WAVE_IDS="$DEFAULT_WAVE_IDS behavior.papernums374e docs.papernums374e behavior.main1pn374a preset.status docs.repro373"
# ==== 第374便e の塊(ここまで)====
WAVE_IDS="${POST_MERGE_WAVE_IDS-$DEFAULT_WAVE_IDS}"
# ==== 第309便d の塊(ここから)====
# 第309便d(AN361・R221 —— 細目): 枝 d の新設 2 本(preset.fitRole309 —— 退役の 🌥️ の標的の役割の記録・docs.w309d —— 文書と post-merge の一式)と、
#   世代切替を受けた preset.fitRole307(役割の無い本が無い世代の DOM の確かめ)・preset.fitCond297(派生本の照合を pin308d の写しで)・規則を変えた lint.qaEvidenceStamp308
#   (POST_MERGE_WAVE_IDS で一覧を差し替えたときは足さない —— 他の枝の塊と同じ扱い)
[ -n "${POST_MERGE_WAVE_IDS+x}" ] || WAVE_IDS="$WAVE_IDS preset.fitRole309 docs.w309d preset.fitRole307 preset.fitCond297 lint.qaEvidenceStamp308"
# PHYSICS の全文(節から「## 7.」まで —— 新しい節が置かれる範囲)を否定の照合で読む QA の一式(第308便の教訓: 新しい節の速さの数が古い単位の照合に当たり、ゲートまで見つからなかった)。
#   統合の直後の ③′ で毎便走らせる(POST_MERGE_WAVE_IDS で一覧を差し替えても足す —— 外すときは POST_MERGE_PHYS_SCAN_IDS="" を明示)。
#   一覧は第309便d の走査(qa.mjs の否定の語の見本を PHYSICS の「## 7.」の直前に足した写しで、FAIL に変わったブロック)で見付けた範囲 —— PHYSICS〔第309便d〕⑤ の表と同じ
PHYS_SCAN_IDS="behavior.calauditStages docs.heavyCal docs.mercuryUnits docs.terminologyOpticalCamouflage preset.retired290b docs.ref3d299 docs.refit298 docs.synodic299 preset.spaceMeshRetired300"
WAVE_IDS="$WAVE_IDS ${POST_MERGE_PHYS_SCAN_IDS-$PHYS_SCAN_IDS}"
# ==== 第309便d の塊(ここまで)====
# ==== 第310便c の塊(ここから)====
# 第310便c(原仮定者の裁定(第107報・第108報・第109報)・R224 —— 文書と運用の直し): 枝 c の新設 2 本(docs.w310c —— 第107報の注記・AN365/AN372 の文言・凍結の参照の 3 か所・
#   再生成の順・lint.qaHeapRelease310 —— headless の写しを作るブロックの包み)と、節の末尾に注記を足した〔第301便a〕〔第309便a〕〔第309便b〕〔第309便c〕を読む
#   behavior.dragNorm301・docs.invSq309・docs.maintain309・docs.recheck309、表の版と自己試験 (s) の lint.regenChain、凍結の参照の lint.frozenBaseline・lint.perfAbJit、
#   ブロックの包みで最上位の文の形を見る lint.qaOrder(POST_MERGE_WAVE_IDS で一覧を差し替えたときは足さない —— 他の枝の塊と同じ扱い)
[ -n "${POST_MERGE_WAVE_IDS+x}" ] || WAVE_IDS="$WAVE_IDS docs.w310c lint.qaHeapRelease310 behavior.dragNorm301 docs.invSq309 docs.maintain309 docs.recheck309 lint.regenChain lint.frozenBaseline lint.perfAbJit lint.qaOrder"
# ==== 第310便c の塊(ここまで)====
# ==== 第311便c の塊(ここから)====
# 第311便c(統括の検証項目 R228・決断事項 AN393 —— 鎖の道具と器の型): 枝 c の新設 3 本(lint.readyQueue311 —— 予約つきの ready queue・見積りの上書き・
#   workers all の見直し・lint.h4Carry311 —— h/4 の転記の型と振り分けの一覧・docs.w311c —— 文書)と、表の版と自己試験 (g) の lint.regenChain・
#   samplestatus の原稿の qaTargets を読む docs.sampleStatus-sync・転記を当てた器の正本を読む docs.chainBurst301・docs.shell304b
#   (POST_MERGE_WAVE_IDS で一覧を差し替えたときは足さない —— 他の枝の塊と同じ扱い)
[ -n "${POST_MERGE_WAVE_IDS+x}" ] || WAVE_IDS="$WAVE_IDS lint.readyQueue311 lint.h4Carry311 docs.w311c lint.regenChain docs.sampleStatus-sync docs.chainBurst301 docs.shell304b"
# ==== 第311便c の塊(ここまで)====
# ==== 第312便c の塊(ここから)====
# 第312便c(統括の検証項目 R232・決断事項 AN400・AN394 —— 鎖の道具): 枝 c の新設 3 本(lint.regenTools312 —— --calibrate の再起動の型の直しと値の差の記録の道具・
#   lint.scopeAll312 —— REGEN_SCOPE の presets:"all" の段の理由の一覧・docs.w312c —— 文書)と、h/4 の既定(全部測る)と影の記録を見る lint.h4Carry311・
#   影の記録の除外の鍵を見る lint.stableHashPaths・転記を当てた 4 器の正本を読む docs.chainBurst301・docs.inertialR2_303・docs.shell304b・docs.an336_306
#   (POST_MERGE_WAVE_IDS で一覧を差し替えたときは足さない —— 他の枝の塊と同じ扱い)
[ -n "${POST_MERGE_WAVE_IDS+x}" ] || WAVE_IDS="$WAVE_IDS lint.regenTools312 lint.scopeAll312 docs.w312c lint.h4Carry311 lint.stableHashPaths docs.chainBurst301 docs.inertialR2_303 docs.shell304b docs.an336_306"
# ==== 第312便c の塊(ここまで)====
# ==== 第313便c の塊(ここから)====
# 第313便c(統括の検証項目 R236 —— 鎖の道具): 枝 c の新設 4 本(lint.valdiffDecl313 —— 値の差の除外の宣言と差の分類・lint.readyQueue313 —— 予約の前の
#   backfill の余裕 α・lint.sectionLookup313 —— PHYSICS の節の探し方・docs.w313c —— 文書)と、規則と道具の版を世代で読む lint.readyQueue311・lint.regenTools312、
#   ② の scope-all の一覧を見る lint.scopeAll312(POST_MERGE_WAVE_IDS で一覧を差し替えたときは足さない —— 他の枝の塊と同じ扱い)
[ -n "${POST_MERGE_WAVE_IDS+x}" ] || WAVE_IDS="$WAVE_IDS lint.valdiffDecl313 lint.readyQueue313 lint.sectionLookup313 docs.w313c lint.readyQueue311 lint.regenTools312 lint.scopeAll312"
# ==== 第313便c の塊(ここまで)====
BASE=""; FAILED=""; NOROOT=0; NOPRE=0
PMWAVE="${POST_MERGE_WAVE:-}"; ALLW=0   # 第324便c(R281): ③′ の便(--wave N・既定は CHANGELOG の最新の便)・--all-waves で第323便までの積み上げ
while [ $# -gt 0 ]; do
  case "$1" in
    --base) BASE="${2:-}"; shift 2 ;;
    --failed) FAILED="${2:-}"; shift 2 ;;
    --no-root) NOROOT=1; shift ;;
    --no-preflight) NOPRE=1; shift ;;
    --wave) PMWAVE="${2:-}"; shift 2 ;;
    --all-waves) ALLW=1; shift ;;
    --resume) RESUME_LOG="${2:-}"; shift 2 ;;   # 第337便h(R344): ① の済み印から続き
    --base-rev) BASE_REV="${2:-}"; shift 2 ;;   # 第337便h(R344): ④ の root に足す「本便で直した鍵」の基点
    --since) SINCE_REV="${2:-}"; shift 2 ;;   # 第352便g(R444): ③′ を <rev> から増えた鍵だけに
    --dry) PMDRY=1; shift ;;   # 第352便g(R444): ③′ の一覧を出して終わる
    -h|--help) sed -n '2,30p' "$0"; exit 0 ;;
    *) echo "post-merge-qa: 知らない引数 $1" >&2; exit 2 ;;
  esac
done
if [ -z "${PLAYWRIGHT_CORE_DIR:-}" ] && [ -d /opt/node22/lib/node_modules/playwright ]; then export PLAYWRIGHT_CORE_DIR=/opt/node22/lib/node_modules/playwright; fi
# ==== 第324便c の塊(ここから)====
# 第324便c(統括の検証項目 R281 —— 第323便の統括の手順で決めたこと「③′ は便の新設に絞る」): ③′ の既定を**便の塊だけ**に。
#   便 = --wave N か POST_MERGE_WAVE か CHANGELOG.md の最初の `## v…-b<便>(`。この脚本の `# ==== 第<便><枝> の塊(ここから)====` の中の
#   DEFAULT_WAVE_IDS / WAVE_IDS の名だけを集め(tests/lib-w324c-postmerge.mjs の waveIdsFromScript)、PHYSICS 全体を走査する一式(PHYS_SCAN_IDS)を足す。
#   過去の便の新設は積まない(第323便は過去の便の新設を積んだ 412 鍵で 30 min 前後)—— 過去の便の分はフルゲートと CI が見る。
#   POST_MERGE_WAVE_IDS を渡したときはそのまま(絞らない)・--all-waves で第323便までの積み上げ(全部の便の塊)。
S3W_SCOPE="指定の一覧(POST_MERGE_WAVE_IDS)"
if [ -z "${POST_MERGE_WAVE_IDS+x}" ]; then
  if [ $ALLW -eq 1 ]; then S3W_SCOPE="全部の便の積み上げ(--all-waves)"
  else
    E353I=$(pmerr353i wave-of); [ -n "$PMWAVE" ] || PMWAVE=$(node tests/lib-w324c-postmerge.mjs --wave-of CHANGELOG.md 2>"$E353I" || { echo "post-merge-qa: 便の番号が CHANGELOG.md から引けない(stderr は $E353I)" >&2; true; })
    if [ -n "$PMWAVE" ]; then
      NALLW=$(echo "$WAVE_IDS" | tr -s ' ' '\n' | sort -u | grep -c .)   # 重複を除いた名の数
      WAVE_IDS="$(node tests/lib-w324c-postmerge.mjs --wave-ids "$ROOT/tools/post-merge-qa.sh" "$PMWAVE" 2>/dev/null) ${POST_MERGE_PHYS_SCAN_IDS-$PHYS_SCAN_IDS}"
      S3W_SCOPE="第${PMWAVE}便の塊と PHYSICS の走査の一式(全部の便を積むと重複を除いて ${NALLW} 名)"
    else S3W_SCOPE="全部の便の積み上げ(便の番号が引けない)"
    fi
  fi
fi
# ③〜④ の数: qapart の `# qapart-summary` の行を読んで PASS・FAIL・SKIP・未実行の 4 つの数(未実行の鍵の名つき —— beta で root でだけ走る鍵の未実行は正常と注記)
qsum324c() { local e353i; e353i=$([ -z "$(type -t pmerr353i)" ] || pmerr353i sum); node tests/lib-w324c-postmerge.mjs --sum "$1" --target "${2:-beta}" ${3:+--requested "$3"} 2>"${e353i:-/dev/null}" || echo "要約が読めない(stderr は $e353i)"; }
# ==== 第324便c の塊(ここまで)====
# ==== 第352便g の塊(--since と --dry —— ここから)====
# 第352便g(R444): --since <rev> のときだけ ③′ の一覧を差し替える・--dry のときだけ一覧を出して終わる(どちらも付けなければ何もしない —— 既定の動きは不変)
if [ -n "$SINCE_REV" ]; then
  SINCE_IDS=$(node tools/qa-keys-since.mjs "$SINCE_REV" 2>"${TMPDIR:-/tmp}/post-merge-qa-since.$$.err"); rcs=$?
  SINCE_MSG=$(cat "${TMPDIR:-/tmp}/post-merge-qa-since.$$.err" 2>/dev/null); rm -f "${TMPDIR:-/tmp}/post-merge-qa-since.$$.err"
  if [ $rcs -ne 0 ]; then echo "post-merge-qa: --since $SINCE_REV が引けない —— $SINCE_MSG" >&2; exit 2; fi
  WAVE_IDS="$SINCE_IDS"
  S3W_SCOPE="基点 ${SINCE_REV} から tests/qa.mjs に増えた鍵 $(echo $SINCE_IDS | wc -w) 名(--since —— PHYSICS の走査の一式は足さない)"
fi
if [ $PMDRY -eq 1 ]; then
  echo "post-merge-qa --dry: ③′ 〔${S3W_SCOPE:-全部の便の積み上げ}〕 $(echo $WAVE_IDS | wc -w) 名(⓪ 以降は走らせない)"
  [ -n "$WAVE_IDS" ] && echo $WAVE_IDS | tr -s ' ' '\n'
  exit 0
fi
# ==== 第352便g の塊(--since と --dry —— ここまで)====
LOG="${POST_MERGE_LOG:-${TMPDIR:-/tmp}/post-merge-qa-$(date -u +%Y%m%dT%H%M%SZ)}"
[ -n "$RESUME_LOG" ] && LOG="$RESUME_LOG"   # 第337便h(R344): 前のログの置き場をそのまま使う(① の済み印 $LOG/1-ckpt)
mkdir -p "$LOG" || exit 2
T0=$(date +%s); fail=0
count() { grep -c "^$1 " "$2" 2>/dev/null || true; }
say() { echo "[post-merge-qa] $*"; }

# ==== 第323便a の塊(ここから)====
# 第323便a(統括の検証項目 R275 —— 原仮定者の指示(2026-11-01)「今後は、すぐに確認可能な規約を先に判定する」): ⓪ 規約の速い判定。
#   第322便は c₀ = 30 の規約の外(♊⚖️ の c₀ = 10)を鎖の後のゲートで初めて見つけた —— 統合の直後・① の前に数秒で見る。NG(rc ≠ 0)なら ① 以降を走らせない。
#   qapart(③〜④)は第323便a から要求した鍵の未実行を FAIL に数え、SKIP は PASS に数えない(終わりの行「PASS n・FAIL n・SKIP n・未実行 n」)。
S0="skip"
say "⓪ 規約の速い判定(conventions-check)→ $LOG/0-conventions.log"
CT="--target beta/index.html"; [ $NOROOT -eq 0 ] && CT="$CT --target index.html"
# shellcheck disable=SC2086
node tools/conventions-check.mjs $CT --json "$LOG/0-conventions.json" >"$LOG/0-conventions.log" 2>&1; rc0=$?
S0="conventions $([ $rc0 -eq 0 ] && echo ok || echo "NG(rc $rc0)")"
if [ $rc0 -ne 0 ]; then
  cat "$LOG/0-conventions.log"
  echo "post-merge-qa: ⓪ $S0 —— 規約の外か道具の誤り(① 以降を走らせない)所要 $(( $(date +%s) - T0 )) s → FAIL(ログ $LOG)"
  exit 1
fi
# ==== 第323便a の塊(ここまで)====

# ① 静的受理
S1="skip"
if [ $NOPRE -eq 0 ]; then
  say "① 静的受理(qa-preflight beta)→ $LOG/1-preflight.log"
  # 第305便e(決断事項 AN328): heap の上限 6144 MiB(第304便e の測定 —— 2048 MiB で heap out of memory・終了コード 134)
  # 第337便h(R344): 済み印 $LOG/1-ckpt(--resume で同じ置き場から続き —— 契約が同じときだけ)
  QA_TARGET=beta/index.html node --max-old-space-size=6144 tests/qa-preflight.mjs --resume "$LOG/1-ckpt" >"$LOG/1-preflight.log" 2>&1; rc=$?
  p=$(count PASS "$LOG/1-preflight.log"); f=$(count FAIL "$LOG/1-preflight.log")
  S1="preflight ${p}/$((p + f))"; [ $rc -eq 0 ] || { S1="$S1 FAIL(rc $rc)"; fail=1; }
  # ==== 第337便h の塊(ここから)====
  S1="$S1・$(head -1 "$LOG/1-preflight.log" | sed -n 's/^\[preflight\] 済み印 [^:]*: //p')"
  if ! grep -q '^\[preflight\] \(ALL PASS\|FAILED\)' "$LOG/1-preflight.log"; then
    node tests/qa-preflight.mjs --remaining "$LOG/1-ckpt" >"$LOG/1-remaining.txt" 2>"$LOG/1-remaining.log" || true
    S1="$S1・‼ ① が途中で止まった(残りの鍵 $(wc -w <"$LOG/1-remaining.txt") —— 一覧 $LOG/1-remaining.txt・--resume $LOG で続きから)"
  fi
  # ==== 第337便h の塊(ここまで)====
fi
# ==== 第320便d の塊(ここから)====
# 第320便d(統括の検証項目 R265 —— 第319便の見落とし): lint の違反を種類で数える(tests/lib-w320d-lintkinds.mjs の印 〔違反の種類 w320d: …〕 を拾う)。
#   刻印の型(targetSha256・meta.scope・「器を走らせ直す」—— 鎖で直る)とそれ以外を分け、**刻印の型以外が 1 件でもあれば ‼ で目立たせる**(判定は変えない —— fail は従来どおり)。
#   第335便(統括): **印のない FAIL も id で並べる**(種類の印 〔違反の種類 w320d: …〕 を出さない鍵の FAIL は上の数に入らない —— 第335便の ① は
#   FAIL 8 件のうち 6 件が印なしで、うち 1 件(AI_SPEC §5 の逐語の 1 箇所)は鎖で直らない型だった。ゲートの beta フルで初めて止まった)。
kinds320() {
  [ -f "$1" ] || { echo ""; return; }
  node --input-type=module -e 'import fs from "node:fs"; const L = await import(process.argv[1]); const r = L.summarizeLog(fs.readFileSync(process.argv[2], "utf8"));
const un = r.unmarked || [];
const unIds = un.slice(0, 12).map((z) => z[0] + (z[1] === "stamp" ? "〔刻印の文〕" : "")).join("・") + (un.length > 12 ? "・ほか " + (un.length - 12) + " 件" : "");
const unText = un.length ? "・‼ 印のない FAIL " + un.length + " 件(" + unIds + " —— 種類を数えていない・理由の文を読んで分ける)" : "";
if (!r.byLint.length) { console.log(unText); process.exit(0); }
const by = r.byLint.filter((z) => z[1] > 0).map((z) => z[0] + " " + z[1]).join("・");
console.log((r.other > 0 ? "・‼ 刻印の型以外の違反 " + r.other + " 件(" + by + ")・刻印の型 " + r.stamp + " 件" : "・刻印の型以外の違反 0 件(刻印の型 " + r.stamp + " 件 —— 鎖で直る)") + unText);' "$ROOT/tests/lib-w320d-lintkinds.mjs" "$1" 2>"${E353K:=$([ -z "$(type -t pmerr353i)" ] && echo /dev/null || pmerr353i kinds)}" || echo "・‼ 違反の種類が数えられない(道具の stderr は $E353K)"
}
[ "$S1" = "skip" ] || S1="$S1$(kinds320 "$LOG/1-preflight.log")"
# ==== 第320便d の塊(ここまで)====
# ==== 第336便b の塊(ここから)====
# 第336便b(R336): ① の印のない FAIL の一覧($LOG/1-unmarked.txt —— id・文に刻印の型の語があるか・理由の文の末尾 120 字)と、1 件でもあれば要約に「‼ 1 件ずつ読むこと」
[ "$S1" = "skip" ] || S1="$S1$(unmarked336b "$LOG/1-preflight.log" "$LOG/1-unmarked.txt" ①)"
# ==== 第336便b の塊(ここまで)====
# ==== 第344便f の塊(① の飛ばしの印字 —— ここから)====
# 第344便f(統括の検証項目 R390): --no-preflight で ① を飛ばしたことを結果の行に必ず印字する(新しい入口は足していない —— 既存の --no-preflight を使う)。
#   使い方の案: 統合の直後(鎖の前)は `--no-preflight` + Node 24 の事前検査を別に 1 回(刻印の型の FAIL は鎖で直る)・鎖の後の木で ① を含めて 1 回。
[ $NOPRE -eq 1 ] && S1="skip(① は飛ばした —— 事前検査は別に回す・--no-preflight)"
# ==== 第344便f の塊(① の飛ばしの印字 —— ここまで)====

# ② 接続契約
say "② 接続契約(regen-chain --audit / --self-test)→ $LOG/2-*.log"
node tools/regen-chain.mjs --audit >"$LOG/2-audit.json" 2>&1; ra=$?
node tools/regen-chain.mjs --self-test >"$LOG/2-selftest.json" 2>&1; rs=$?
S2="audit $([ $ra -eq 0 ] && echo ok || echo FAIL)・self-test $([ $rs -eq 0 ] && echo ok || echo FAIL)"
[ $ra -eq 0 ] && [ $rs -eq 0 ] || fail=1
# ==== 第313便c の塊(ここから)====
# 第313便c(統括の検証項目 R236): ② に REGEN_SCOPE の presets:"all" の段の理由の一覧(tests/data-w312c-scopeall.json —— 生成物)と今の器の照合を足した。
#   統合で器・段が増えると一覧が古くなる(第312便の統合の後に 2 段)—— 落ちたら「統合で段が増えた —— node tools/regen-chain.mjs --scope-all --write で引き直す」
node tools/regen-chain.mjs --scope-all --check >"$LOG/2-scopeall.log" 2>&1; rsa=$?
if [ $rsa -eq 0 ]; then S2="$S2・scope-all ok"
else
  S2="$S2・scope-all FAIL(統合で段が増えた —— node tools/regen-chain.mjs --scope-all --write で引き直す)"; fail=1
  say "② scope-all: 一覧と今の器が違う —— 統合で段が増えた。node tools/regen-chain.mjs --scope-all --write で引き直して、一覧の差を確かめてからコミットする"
fi
# ==== 第313便c の塊(ここまで)====
# ==== 第320便d の塊(ここから)====
# 第320便d(決断事項 AN478・R265): ② に本ごとに分けられる器の名簿(tests/data-w320d-perbook.json)の段の集合と版の照合 —— 統合で段が増えたら
#   node tools/regen-plan.mjs --roster --write で引き直す(QA docs.w320d ① と同じ照合)
node tools/regen-plan.mjs --roster --check >"$LOG/2-roster.log" 2>&1; rro=$?
if [ $rro -eq 0 ]; then S2="$S2・roster ok"
else S2="$S2・roster FAIL(統合で段が増えた —— node tools/regen-plan.mjs --roster --write で引き直す)"; fail=1; fi
# ==== 第320便d の塊(ここまで)====

# ③ 前回失敗項
if [ -z "$FAILED" ] && [ -f tests/out/qa-results-full-beta.json ]; then
  FAILED=$(node -e 'const j=JSON.parse(require("fs").readFileSync("tests/out/qa-results-full-beta.json","utf8"));const src=require("fs").readFileSync("tests/qa.mjs","utf8");console.log([...new Set((j.results||[]).filter(r=>!r.pass).map(r=>r.id))].filter(id=>src.includes("add(\x27"+id+"\x27")).join(" "))' 2>"${E353F:=$(pmerr353i failed)}" || { echo "post-merge-qa: 前回失敗項が読めない(stderr は $E353F)" >&2; true; })
fi
S3="前回失敗 0"
if [ -n "$FAILED" ]; then
  say "③ 前回失敗項 $FAILED → $LOG/3-failed.log"
  # shellcheck disable=SC2086
  node tests/exp-w258c-qapart.mjs $FAILED >"$LOG/3-failed.log" 2>&1; rc=$?
  S3="前回失敗 $(qsum324c "$LOG/3-failed.log" beta "$(echo $FAILED | wc -w)")"; [ $rc -eq 0 ] || { S3="$S3 FAIL"; fail=1; }   # 第324便c: 4 つの数
fi

# ③′ 本便の新設ブロック(名前 → qa.mjs の id: 完全一致か末尾一致。無い名は未統合として数える)
S3W="本便 なし"
if [ -n "$WAVE_IDS" ]; then
  RES=$(node -e 'const src=require("fs").readFileSync("tests/qa.mjs","utf8");const ids=[...new Set([...src.matchAll(/add\(\x27([\w.\-]+)\x27/g)].map(m=>m[1]))];const got=[],miss=[];for(const n of process.argv.slice(1)){if(ids.includes(n)){got.push(n);continue;}const h=ids.filter(i=>i.endsWith("."+n));if(h.length)got.push(...h);else miss.push(n);}console.log(got.join(" ")+"|"+miss.join(" "))' $WAVE_IDS 2>"${E353R:=$(pmerr353i wave-res)}" || { echo "post-merge-qa: ③′ の鍵の名を tests/qa.mjs と照らせない(stderr は $E353R)" >&2; echo "|$WAVE_IDS"; })
  WGOT="${RES%%|*}"; WMISS="${RES#*|}"
  nmiss=$(echo "$WMISS" | wc -w)
  if [ -n "$WGOT" ]; then
    say "③′ 本便の新設ブロック $WGOT → $LOG/3w-wave.log"
    # shellcheck disable=SC2086
    t3w=$(date +%s)
    node tests/exp-w258c-qapart.mjs $WGOT >"$LOG/3w-wave.log" 2>&1; rc=$?
    S3W="本便 $(echo $WGOT | wc -w) 鍵 $(qsum324c "$LOG/3w-wave.log" beta "$(echo $WGOT | wc -w)")・未統合 ${nmiss}・$(( $(date +%s) - t3w )) s"; [ $rc -eq 0 ] || { S3W="$S3W FAIL"; fail=1; }   # 第324便c: 4 つの数と所要
  else S3W="本便 0/0・未統合 ${nmiss}"
  fi
fi
S3W="$S3W〔${S3W_SCOPE:-全部の便の積み上げ}〕"   # 第324便c: ③′ の範囲

# ④ 常設集合(beta と root)
say "④ 常設集合 beta → $LOG/4-beta.log"
# shellcheck disable=SC2086
node tests/exp-w258c-qapart.mjs $IDS >"$LOG/4-beta.log" 2>&1; rb=$?
S4="beta $(qsum324c "$LOG/4-beta.log" beta "$(echo $IDS | wc -w)")"   # 第324便c: 4 つの数
[ $rb -eq 0 ] || { S4="$S4 FAIL"; fail=1; }
# ==== 第320便d の塊(ここから)====
S4="$S4$(kinds320 "$LOG/4-beta.log")"   # 第320便d(R265): 常設集合の lint.regenScope・lint.provenanceMeta の違反の種類
# ==== 第320便d の塊(ここまで)====
# ==== 第336便b の塊(ここから)====
S4="$S4$(unmarked336b "$LOG/4-beta.log" "$LOG/4-unmarked.txt" ④)"   # 第336便b(R336): ④ の印のない FAIL の一覧と「1 件ずつ読むこと」
# ==== 第336便b の塊(ここまで)====
if [ $NOROOT -eq 0 ]; then
  # ==== 第337便h の塊(ここから)====
  # 第337便h(R344・AN710): root の集合に本便で直した・足した QA の鍵を足す(第336便は docs.emgrid-sync が root の対象で落ちてゲートが止まった)
  RA337=$(rootadd337h "$BASE_REV"); RADD="$(echo "$RA337" | head -1)"; RSUM="$(echo "$RA337" | sed -n 2p)"
  IDS="$(echo $IDS $RADD | tr -s ' ' '\n' | awk 'NF && !seen[$0]++' | tr '\n' ' ')"
  # ==== 第337便h の塊(ここまで)====
  say "④ 常設集合 root → $LOG/4-root.log"
  # shellcheck disable=SC2086
  QA_TARGET=index.html node tests/exp-w258c-qapart.mjs $IDS >"$LOG/4-root.log" 2>&1; rr=$?
  S4="$S4・root $(qsum324c "$LOG/4-root.log" root "$(echo $IDS | wc -w)")"   # 第324便c: 4 つの数
  [ $rr -eq 0 ] || { S4="$S4 FAIL"; fail=1; }
  S4="$S4〔root の集合 $(echo $IDS | wc -w) 鍵 —— ${RSUM:-本便で直した鍵の句なし}〕"   # 第337便h(R344)
fi

# ⑤ 影響サンプルの短走(情報)
S5="bitsame なし(--base 無し)"
if [ -n "$BASE" ]; then
  case "$BASE" in /*) BASE="$(realpath --relative-to="$ROOT" "$BASE")" ;; esac
  if [ ! -f "$BASE" ]; then S5="bitsame FAIL(基点 $BASE が無い)"; fail=1
  else
    say "⑤ bitsame $BASE → beta/index.html → $LOG/5-bitsame.json"
    node tests/exp-w258c-bitsame.mjs "$BASE" beta/index.html >"$LOG/5-bitsame.json" 2>"$LOG/5-bitsame.err"; rc=$?
    if [ $rc -gt 1 ] || ! node -e 'JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"))' "$LOG/5-bitsame.json" 2>"${E353B:=$(pmerr353i bitsame-json)}"; then S5="bitsame FAIL(器 rc $rc —— 結果の JSON の読みの stderr は $E353B)"; fail=1
    else S5=$(node -e 'const j=JSON.parse(require("fs").readFileSync(process.argv[1],"utf8"));const ids=j.diff.map(s=>s.split(":")[0]);const pe=(j.pageErrorsBase||[]).length+(j.pageErrorsNow||[]).length;console.log("bitsame "+(j.n-ids.length)+"/"+j.n+(ids.length?"(差分 ID "+ids.slice(0,8).join(",")+(ids.length>8?" 他 "+(ids.length-8):"")+" —— 情報)":"")+(pe?" pageErrors "+pe:""))' "$LOG/5-bitsame.json")
    fi
  fi
fi

# ==== 第324便c の塊(ここから)====
# 第324便c(R281): **部分 QA で覆えない鍵の名簿**(tools/qa-keys.mjs --uncovered —— W5c の範囲・前文に写せない上流の名前・qapart の検索がコメントに当たる・
#   保存のフル QA に行の無い鍵〔何も印字せず飛ばすか対象で走らない〕)。数を ④ の後に出し、名簿は $LOG/uncovered.json(フルゲートが見る鍵)
node tools/qa-keys.mjs --uncovered --json "$LOG/uncovered.json" >"$LOG/uncovered.log" 2>&1 && S4="$S4・$(head -1 "$LOG/uncovered.log" | sed 's/^qa-keys --uncovered[^:]*: //')" || S4="$S4・覆えない鍵の名簿が引けない"
# ==== 第324便c の塊(ここまで)====
T1=$(date +%s)
echo "post-merge-qa: ⓪ $S0 ① $S1 ② $S2 ③ $S3 ③′ $S3W ④ $S4 ⑤ $S5 所要 $((T1 - T0)) s → $([ $fail -eq 0 ] && echo OK || echo FAIL)(ログ $LOG)"
exit $fail
