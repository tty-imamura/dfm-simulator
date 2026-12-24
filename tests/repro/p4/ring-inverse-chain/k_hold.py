# 走らせ方(公開の木の根から): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/k_hold.py
# 留めの逆算: 源の速さ = 観測の曲線と置いた時、各半径で観測に合う留め W_s(R) は、いくらか(M 形の〈静止〉と、〈運ぶ〉読み A・Υ 0.5・公転の角速度)
from ringlib import *
x=R[OUT];v=V[OUT];vo=grid_vobs();res={};pr=[0,3,6,9,12,14,16,17,18]
print('R',x[pr].round(1))
for p in(1,2):
  g=gal('N0.5',p);n=vn2(.5)[OUT];Wo=at(g['Wo'],x);S=at((g['mov']+g['leverO'])@vo,x);T=at(RG*(g['angO']@vo),x)
  c=[]
  for i in range(len(x)):
    # (V-S/W)(V-T/W)=N, W=Ws+Wo → (V²-N)W² -V(S+T)W + ST=0。V が両方より速い根 = 大きい W
    A,B,C=v[i]**2-n[i],-v[i]*(S[i]+T[i]),S[i]*T[i];W=(-B+math.sqrt(B*B-4*A*C))/(2*A);c.append((W-Wo[i])/WREF[p])
  # 読み A: V W = Ws vN + S → Ws (V - vN) = S - V Wo
  k=(S-v*Wo)/(v-np.sqrt(n))/WREF[p]
  c=np.array(c);sl=lambda q:np.polyfit(np.log(x[q>0]),np.log(q[q>0]),1)[0] if (q>0).sum()>5 else None
  for nm,q in(('静止×M',c),('運ぶ A',k)):
    res[f'p{p}/{nm}']=dict(beta=q.round(4).tolist(),slope=None if sl(q) is None else float(sl(q)));print(f'p{p}',nm,'要る β(R)',q[pr].round(3),'冪(正の点だけ)',None if sl(q) is None else round(float(sl(q)),2),'最大/最小',round(float(q.max()/q.min()),1) if q.min()>0 else '負の点が在る')
json.dump(res,open(os.path.join(HERE,'k_hold.json'),'w'),ensure_ascii=False,indent=0)
