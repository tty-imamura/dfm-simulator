// 検証版の頁の rayField(光線の所の、空間の動きの重みつき平均)を、字のまま切り出して呼ぶ。式は写し直していない。
// 走らせ方(公開の木の根から): node tests/repro/p1/ring-and-arm/rayfield.mjs <html> <出力の階>
//   → <出力の階>/rayfield.json。地球と太陽の 2 体。noSpin = 地表での空間の動きの残り [m/s]・spin = 地球の自転の取り分
import fs from 'node:fs'; import vm from 'node:vm';
const h=fs.readFileSync(process.argv[2],'utf8');
const fn=(n)=>{const i=h.indexOf('function '+n+'(');let d=0,j=h.indexOf('{',h.indexOf(')',i));for(let k=j;;k++){if(h[k]==='{')d++;if(h[k]==='}'&&--d===0)return h.slice(i,k+1);}};
const src=`const DRAG_REF_KEY="dragRef",DRAG_CONTACT="contact",FRAME_WEIGHT_KEY="frameWeight";const _RF={},_DG={};
${fn('frameWeightPow')}\n${fn('frameWeightIsPull')}\n${fn('dragTransG')}\n${fn('rayField')}\nthis.rf=rayField;this._RF=_RF;`;
const cx={Math,Infinity};vm.createContext(cx);vm.runInContext(src,cx);
const AU=1.495978707e11,Re=6.371e6,Ms=1.98841e30,Me=5.9722e24,V=29784.7,Om=7.292115e-5;
const run=(fw,spin,px,py)=>{const S={params:{frameWeight:fw,q:2},m:[Me,Ms],x:[0,-AU],y:[0,0],vx:[0,0],vy:[0,-V],R:[Re,6.957e8],spin:[spin,0],shellGas:[0,0],frameSrc:[1,1],dragQ:null,dragQT:[0,0],coreMd:[0,0],RcV:[0,0],coreMF:[0,0],coreDQT:[0,0],hasFrameOff:false};
 cx.rf(S,[0,1],px,py,0,0,2,1,null,0,0);const r=cx._RF;return {ux:r.ux/r.wu,uy:r.uy/r.wu};};
const out={note:'地球の枠(地球の速さ 0・太陽の速さ −V)。D0 = 0・箱なし・kF = 1',noSpin:{},spin:{}};
for(const f of ['share',undefined,'pull3','pull4']){const k=f??'pull(既定)';out.noSpin[k]=run(f,0,Re,0);const a=run(f,Om,Re,0),b=run(f,0,Re,0);out.spin[k]={du:a.uy-b.uy,q_surface:(a.uy-b.uy)/(Om*Re)};}
fs.writeFileSync(process.argv[3]+'/rayfield.json',JSON.stringify(out,null,1));console.log(JSON.stringify(out,null,1));
