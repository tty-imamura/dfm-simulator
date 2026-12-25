// 第374便a: **三次元で geoPN=1 を宣言する在位の本の、名の一覧**(検査の側に字で持つ定数 —— 頁や正本から作らない)。
//   読む所: tests/qa.mjs の behavior.pn1x3d314・preset.coord3d298・behavior.main1pn374a と、器 tests/exp-w314d-pn1x3d.mjs・tests/exp-w374a-main1pn.mjs。
//   世代の印は、対象の html の定数 MAIN1PN_BOOKS_VERSION(本が抜けても残る)。印の無い html(公開版 v1.49.0 まで)では、三次元の geoPN=1 の本は 0 本。
export const MAIN1PN_3D_IDS = Object.freeze(['mainEqual1pn3d', 'mainPulsarShape1pn3d']);
export const MAIN1PN_BOOKS_VERSION = 'w374a-main1pn-1';
/** html の字から世代の印を読む(無ければ null) */
export const genOfText = (tx) => { const m = /\nconst MAIN1PN_BOOKS_VERSION="([^"]+)";/.exec(tx); return m ? m[1] : null; };
/** その世代で、三次元の geoPN=1 の本として在って良い名の一覧 */
export const wantIdsOf = (gen) => (gen === null || gen === undefined ? [] : MAIN1PN_3D_IDS.slice());
/** 名の一覧が、並べ替えて字のとおり同じ(増えても減っても偽) */
export const sameIds = (ids, want) => Array.isArray(ids) && JSON.stringify(ids.slice().sort()) === JSON.stringify(want.slice().sort());
/** 頁(読み込んだ html)の世代の印。印の無い頁は null */
export const genOfPage = (H) => { try { const v = H.evalExpr('typeof MAIN1PN_BOOKS_VERSION === "string" ? MAIN1PN_BOOKS_VERSION : null'); return v === undefined ? null : v; } catch (e) { return null; } };
/** 三次元で geoPN=1 を宣言する内蔵の本の id(本の宣言から数える) */
export const builtin3dPn1Of = (HP) => HP.allPresets().filter((p) => HP.coord3d.coordOf(p.physics) === '3d' && (p.physics || {}).geoPN === 1).map((p) => p.id);
/** 検査の変異の写し(頁の字を替える —— 書き出すのは呼ぶ側の一時の置き場)。plus = 名の一覧に無い 3 冊めを足す・minus1 = 2 冊めを抜く・minus2 = 2 冊とも抜く */
export function mutantText(tx, kind) {
  const cut = (t, id) => { const a = t.indexOf('\n{ id:"' + id + '",'), b = t.indexOf('trail:true} },\n', a); if (a < 0 || b < 0) throw new Error('本の塊が無い: ' + id); return [a + 1, b + 'trail:true} },\n'.length]; };
  if (kind === 'plus') { const [a, b] = cut(tx, MAIN1PN_3D_IDS[0]); return tx.slice(0, b) + tx.slice(a, b).replace('{ id:"' + MAIN1PN_3D_IDS[0] + '",', '{ id:"unlisted1pn3d",') + tx.slice(b); }
  let t = tx; for (const id of (kind === 'minus1' ? [MAIN1PN_3D_IDS[1]] : MAIN1PN_3D_IDS)) { const [a, b] = cut(t, id); t = t.slice(0, a) + t.slice(b); }
  return t;
}
