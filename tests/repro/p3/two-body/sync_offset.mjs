// 走らせ方(公開の木の根から): node tests/repro/p3/two-body/sync_offset.mjs [木の根] → 横の sync_offset.json を書き直す。引数が無ければ、この台本の在る木。
// 潮汐ロックで消える引きずりは、自転を同期から 0.99・1・1.01 倍に外すと戻るか。公開の lib 2 本(tests/lib-w334d-binarylaw.mjs・tests/lib-w337c-tidelock.mjs)を呼ぶだけ。
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
const T=path.resolve(process.argv[2]||fileURLToPath(new URL('../../../../',import.meta.url))), imp=(f)=>import(pathToFileURL(path.join(T,'tests',f)).href); const B=await imp('lib-w334d-binarylaw.mjs'), L=await imp('lib-w337c-tidelock.mjs');
const out={unit:'d は公転の速さ n a で割った相対・β = 相手の重み ÷(自分の重み + 相手の重み)',drag:[],orbit:[],lock:[],mutual:[]};
// (A) 座標変換の引きずり d(源の移動 + 源の自転。円・軸一致)
const cross=(v)=>v; for(const s of [0.99,0.999,1,1.001,1.01]) { let mx=0,rep=null,sgn=null; for(const q of [.122,1/3,1]) for(const phase of [0,.7,2.1]) for(const recv of [0,1]) for(const sr of [1e-3,1,1e3]) { const c=B.syncCase({q,phase,recv,selfRatio:sr,op:s===1?{}:{async:s}}); mx=Math.max(mx,c.dNorm); if(q===.122&&phase===0&&recv===1&&sr===1){rep=c.dNorm; sgn=c.d[1];} }
  out.drag.push({spin_over_n:s,maxD:mx,rep_beta_half_d:rep,rep_d_tangential:sgn}); }
// (B) 同時発展: K1 だけ(サンプルの運動引きずり —— 源の自転を入れない)/ K1 + 源の自転の分(宣言・未接続)で、引きずりが公転の率と近点に残す量
const eps=1e-6, eta=.0974; for(const e of [0,.1]) { const base=B.twoBody({eta,e,eps,g:{pair:'receiver',n:2},k1:false}); for(const [key,sp] of [['K1 だけ(サンプル)',null],['K1 + 自転 0.99',.99],['K1 + 自転 1',1],['K1 + 自転 1.01',1.01]]) { const r=B.twoBody({eta,e,eps,g:{pair:'receiver',n:2},k1:true,spins:sp?[[0,0,sp],[0,0,sp]]:null}); out.orbit.push({e,key,dlam_drag_per_eps:(r.dlam-base.dlam)/eps/(2*Math.PI),aps_drag_over_q1PN:r.share===null?null:r.share-base.share}); } }
// (C) 引き込む力: 引きずりだけ(潮汐 0)・潮汐あり(復元 K・減衰 Γ —— 宣言の最小の型)・外の軸引きずりのトルク N つき。初めの自転 0.99・1・1.01
for(const s0 of [.99,1,1.01]) for(const [K,G,N,ja] of [[1,1,0,'潮汐あり・外の軸引きずり 0'],[1,1,.5,'潮汐あり・外の軸引きずり 0.5 K'],[1,1,-.99,'潮汐あり・逆向き 0.99 K'],[1,1,-1.01,'潮汐あり・逆向き 1.01 K'],[1,.01,0,'減衰が弱い']]) { const r=L.lockRow({K,G,N,s0}); out.lock.push({s0,K,G,N,ja,locked:r.locked,meanSlip:r.meanSlip,dStar:r.dStar,swing:r.swing}); }
for(const s0 of [.99,1,1.01]) { const r=L.spinCirc({K:0,G:0,N:0,s0,T:800,h:.01}); out.lock.push({s0,K:0,G:0,N:0,ja:'潮汐なし・外 0',locked:s0===1,meanSlip:r.s-1}); }
// (D) 引きずりだけの相互の作用: 自転の目標は互いの自転の重みつきの平均(受け手の自転 → 相手の自転)。公転の率は入らない
for(const [a,b] of [[.99,.99],[1.01,1.01],[.99,1.01],[.99,1]]) { const w=.5; out.mutual.push({spin1:a,spin2:b,slip_on_1:w*(b-a),slip_on_2:w*(a-b),note:'相手の自転との差だけ —— 公転の率 1 へは戻さない'}); }
fs.writeFileSync(new URL('./sync_offset.json',import.meta.url),JSON.stringify(out,null,1)); console.log(JSON.stringify(out,null,0).replace(/\},/g,'},\n'));
