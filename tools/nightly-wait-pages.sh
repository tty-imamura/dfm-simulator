#!/usr/bin/env bash
# 第367便d(統括の検証項目 R563): 夜の照合(.github/workflows/nightly.yml の job pages-collate)の、照合の前に置く「配信の走行の終わりを待つ」段。
#
# 何が起きる型か: main に入った直後に、配信(GitHub Pages の走行「pages build and deployment」)が終わる前に照合が走ると、
#   配られているのは前の html なので、照合が「取得できて不一致」に成る。この段は、照合の前に、同じコミットの配信の走行が
#   終わる(status が completed)まで待つ。
#
# 動き:
#   gh api "repos/$GITHUB_REPOSITORY/actions/runs?head_sha=$GITHUB_SHA&per_page=100" を、同じ間隔で問う。
#   返った走行(新しい順)のうち、先頭の配信の走行を、workflow の名(name が "pages build and deployment")か
#   path("dynamic/pages/pages-build-deployment")で見分ける。その status が completed に成ったら、1 行出して終わる。
#   最長 15 分。走行が見付からない・待ち切れない・gh が失敗(読めない応答を含む)の、どれでも、その旨を 1 行出して、
#   **終了コード 0** で終わる —— 次の段は、いまと同じ 1 回の照合。**待ちは、判定に関わらない**(照合の段と判定の段は変えていない)。
#   不一致の後に、もう 1 回読み直すことは、しない。
#
# 環境の変数(試しのため —— 短くする向きだけ。既定より大きい値・数でない値・0 以下は、既定に戻す):
#   NIGHTLY_WAIT_INTERVAL  … 問う間隔の秒(既定 30)
#   NIGHTLY_WAIT_MAX       … 最長の秒(既定 900 = 15 分)
#   NIGHTLY_WAIT_CALL_MAX  … gh 1 回の上限の秒(既定 60)
#
# 出す行(最後の 1 行。頭は "nightly-wait-pages: wait=<型>"):
#   done-now   … 1 回目の問いで、もう終わっていた
#   done-after … 何回か待った後に、終わった
#   timeout    … 最長まで待っても終わらなかった
#   no-run     … 同じコミットの配信の走行が見付からない
#   gh-error   … gh が失敗した・応答が読めない
#   no-env     … GITHUB_REPOSITORY か GITHUB_SHA が無い
#
# 手元の試し: 偽の gh(PATH の頭に置く小さい台本)で回す —— tests/lib-w367d-nightlywait.mjs。GitHub へは出ない。
set -u

D_INTERVAL=30
D_MAX=900
D_CALL=60
PAGES_NAME='pages build and deployment'
PAGES_PATH='dynamic/pages/pages-build-deployment'
TAIL='判定は変えない。いまと同じ 1 回の照合へ進む'

# 短くする向きだけ受ける(1 以上・既定以下の整数)
shorten() { case "$1" in ''|*[!0-9]*) echo "$2" ;; *) if [ "$1" -ge 1 ] && [ "$1" -le "$2" ]; then echo "$1"; else echo "$2"; fi ;; esac; }
INTERVAL=$(shorten "${NIGHTLY_WAIT_INTERVAL-}" "$D_INTERVAL")
MAXS=$(shorten "${NIGHTLY_WAIT_MAX-}" "$D_MAX")
CALLS=$(shorten "${NIGHTLY_WAIT_CALL_MAX-}" "$D_CALL")

out() { echo "nightly-wait-pages: wait=$1 $2 —— $TAIL"; exit 0; }

[ -n "${GITHUB_REPOSITORY-}" ] && [ -n "${GITHUB_SHA-}" ] || out no-env "(GITHUB_REPOSITORY か GITHUB_SHA が無い —— 待たない)"

JQ='[.workflow_runs[] | select(.name == $n or .path == $p)] | if length == 0 then "none" else (.[0] | "\(.status) \(.conclusion // "-") \(.id)") end'
polls=0
waited=0
while :; do
  polls=$((polls + 1))
  if ! body=$(timeout "$CALLS" gh api "repos/$GITHUB_REPOSITORY/actions/runs?head_sha=$GITHUB_SHA&per_page=100" 2>/dev/null); then
    out gh-error "(gh api が失敗した・問い $polls 回目・待ち ${waited} s)"
  fi
  if ! st=$(printf '%s' "$body" | jq -r --arg n "$PAGES_NAME" --arg p "$PAGES_PATH" "$JQ" 2>/dev/null) || [ -z "$st" ]; then
    out gh-error "(gh api の応答が読めない・問い $polls 回目・待ち ${waited} s)"
  fi
  set -- $st
  status="${1-}"; concl="${2--}"; rid="${3-?}"
  if [ "$status" = none ]; then
    out no-run "(head_sha=$GITHUB_SHA の配信の走行が見付からない・問い $polls 回目・待ち ${waited} s)"
  fi
  if [ "$status" = completed ]; then
    if [ "$polls" -eq 1 ]; then out done-now "(配信の走行 $rid は、もう終わっていた・conclusion=$concl・待ち 0 s)"; fi
    out done-after "(配信の走行 $rid が終わった・conclusion=$concl・問い $polls 回・待ち ${waited} s)"
  fi
  if [ $((waited + INTERVAL)) -gt "$MAXS" ]; then
    out timeout "(配信の走行 $rid が ${MAXS} s の内に終わらない・最後の status=$status・問い $polls 回・待ち ${waited} s)"
  fi
  echo "nightly-wait-pages: poll $polls status=$status run $rid —— ${INTERVAL} s 待つ(待ち ${waited} s / 最長 ${MAXS} s)"
  sleep "$INTERVAL"
  waited=$((waited + INTERVAL))
done
