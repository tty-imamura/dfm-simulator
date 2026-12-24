# 走らせ方(公開の木の根から・f_two.py の後): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/j_mw.py > tests/repro/p4/ring-inverse-chain/j_mw.txt
# 同じ列を天の川(MW1 —— 〔文献の値・原典は未照合〕の質量の型・R₀ 8.2・v₀ 230)へ。NGC 3198 で (Υ, β) を 10〜24 kpc で合わせた留めと、天の川で 230 に要る留めを比べ、曲線の傾きを見る
from ringlib import *
F={t:{k[0]:q for k,q in r.items()} for t,r in json.load(open(os.path.join(HERE,'f_two.json'))).items() if '基準' not in t}
vm=np.array(DUMP['gal']['MW1']['vN']);x=np.array([5.,8.2,15.,25.]);res={}
print('天の川の見える質量だけの V(5・8.2・15・25)',at(vm,x).round(1),' 観測(〔文献の値・原典は未照合〕Eilers ほか 2019): 229.0±0.2・傾き −1.7±0.1 km/s/kpc(約 5〜25 kpc)')
for tag,r in F.items():
  if tag.count('/')!=3:continue
  kind,p,rot,fm=tag.split('/');p=int(p[1])
  if p==2 and not(kind=='運ぶA'):continue
  g=gal('MW1',p)
  def V_(b,z0):
    Ws=b*WREF[p]
    if kind=='運ぶA':
      z,rho=carry(g,Ws,vm,rot);return z if rho<.9999 else None
    a=Ws/(Ws+g['Wo']) if kind=='運ぶ×式' else 1.
    return field_forward(g,Ws,vm**2*a,fm,rot,V0=z0)[0]
  bN=r['P']['beta'];z=None;need=None;prev=None;same=None
  for b in np.exp(np.linspace(math.log(1000),math.log(min(bN,.5)),260)):
    z=V_(b,z)
    if z is None:break
    q=at(z,[8.2])[0]
    if need is None and q>=230:
      t=(230-prev[1])/(q-prev[1]);bb=math.exp(math.log(prev[0])*(1-t)+math.log(b)*t);zz=V_(bb,z);w=at(zz,x);need=(bb,w,[(at(zz,[k+.5])-at(zz,[k-.5]))[0] for k in(8.2,12,18)],float((w[3]-w[0])/20))
    if same is None and b<=bN:same=q
    prev=(b,q)
  if need is None:print(tag,'230 に届かない');continue
  res[tag]=dict(beta_NGC=bN,beta_MW=need[0],ratio=need[0]/bN,V=need[1].round(1).tolist(),slope=np.round(need[2],2).tolist(),mean_slope=need[3],same_V82=same)
  print(tag,'β NGC',round(bN,2),'β 天の川',round(need[0],2),'比',round(need[0]/bN,1),'V(5・8.2・15・25)',need[1].round(0),'傾き(8.2・12・18)',np.round(need[2],1),'平均 5→25',round(need[3],2),'| NGC の留めのままの V(8.2)',None if same is None else round(float(same)))
json.dump(res,open(os.path.join(HERE,'j_mw.json'),'w'),ensure_ascii=False,indent=0,default=float)
