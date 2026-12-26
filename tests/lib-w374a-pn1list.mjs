// 第374便a(検証項目 R598): 三次元で geoPN=1 を宣言する在位の本の一覧を、頁から読む関数と、検査の変異の写し(器 tests/exp-w314d-pn1x3d.mjs と検査が同じ関数を使う)
import { MAIN1PN_3D_IDS } from './lib-w374a-ids.mjs';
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
