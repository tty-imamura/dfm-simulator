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
