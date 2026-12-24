# 走らせ方(公開の木の根から): RING_TABLE=<ring_dump.mjs の出力> python3 -B tests/repro/p4/ring-inverse-chain/f_two.py > tests/repro/p4/ring-inverse-chain/f_two.txt
# (1 の仕上げ)前向き・連鎖つき・合わせる数 2(留め β と 質量と光の比 Υ)。合わせた点の外を当てるか。
from ringlib import *
j0=3 # 1.28 kpc から
X=R[j0:];VV=V[j0:];EE=E[j0:];n=len(X) # 40 点
SETS={'P(10〜24 → 26〜44)':((X>=10.03)&(X<25),X>25),'Q(1.3〜24 → 26〜44)':(X<25,X>25),'S(40 点に合わせた残り)':(X>0,X>0)}
def mk(p):
  a,b=gal('N0.3',p),gal('N0.7',p);return lambda y:{k:a[k]+(y-.3)/.4*(b[k]-a[k]) for k in a}
g5=gal('N0.5',1);m=mk(1)(.5);print('照らし: Υ の線形の混ぜ',max(float(np.abs(m[k]/g5[k]-1).max()) for k in('Wo',)))
res={}
kinds=[('静止×式',fm,rot,p) for p in(1,2) for rot in('O','H') for fm in FORMS]+[('運ぶ×式',fm,rot,p) for p in(1,2) for rot in('O','H') for fm in FORMS]+[('運ぶA','A',rot,p) for p in(1,2) for rot in('O','H')]
ys=np.arange(.1,1.01,.1);bs=np.exp(np.linspace(math.log(300),math.log(.02),90))
IS=np.log(X)
def model(kind,fm,rot,g,b,N,p,z0):
  Ws=b*WREF[p]
  if kind=='静止×式':return field_forward(g,Ws,N,fm,rot,V0=z0)[0]
  if kind=='運ぶ×式':return field_forward(g,Ws,N*Ws/(Ws+g['Wo']),fm,rot,V0=z0)[0]
  z,rho=carry(g,Ws,np.sqrt(np.maximum(N,0)),rot);return z if rho<.9999 else None
for kind,fm,rot,p in kinds:
  G=mk(p);C={}
  best={s:(1e99,) for s in SETS};store={}
  for y in ys:
    g=G(y);N=grid_N(y);z=None
    for b in bs:
      try:z=model(kind,fm,rot,g,b,N,p,z)
      except Exception:z=None
      if z is None or not np.isfinite(z).all():break
      d=(at(z,X)-VV)/EE
      for s,(a,_) in SETS.items():
        c=float((d[a]**2).sum())
        if c<best[s][0]:best[s]=(c,float(y),float(b),z)
  r={}
  for s,(a,q) in SETS.items():
    c,y,b,z=best[s];l0=np.array([y,math.log(b)]);hold=[z]
    def rs(t):
      if not .02<=t[0]<=1.5:return np.full(a.sum(),1e6)
      z=model(kind,fm,rot,G(t[0]),math.exp(t[1]),grid_N(t[0]),p,hold[0]);return np.full(a.sum(),1e6) if z is None or not np.isfinite(z).all() else (at(z,X[a])-VV[a])/EE[a]
    try:t,c=lm(rs,l0,25)
    except Exception:t=l0
    z=model(kind,fm,rot,G(t[0]),math.exp(t[1]),grid_N(t[0]),p,hold[0])
    if z is None:t=l0;z=hold[0]
    d=at(z,X)-VV;f=lambda k:(round(float(np.sqrt((d[k]**2).mean())),2),round(float(d[k].mean()),2),round(float(((d[k]/EE[k])**2).mean()),2))
    r[s]=dict(Y=round(float(t[0]),3),beta=round(math.exp(t[1]),4),fit=f(a),pred=f(q),V=[round(float(k),1) for k in at(z,X)])
  tag=f'{kind}/p{p}/{rot}/{fm}';res[tag]=r
  print(tag,*[f"| {s[0]} Υ {k['Y']} β {k['beta']} 合わせ rms/偏り/χ² {k['fit']} 外 {k['pred']}" for s,k in r.items()],flush=True)
# 基準(引きずりを使わない・合わせる数 2〜3)
for nm,f,st in(('pISO+Υ',lambda t,x:np.sqrt(np.maximum(vn2(t[2])[j0:][x]+t[0]**2*(1-abs(t[1])/X[x]*np.arctan(X[x]/abs(t[1]))),1)),(130,3,.5)),('見える質量だけ(Υ)',lambda t,x:np.sqrt(np.maximum(vn2(t[0])[j0:][x],1)),(.5,)),
  ('RAR(Υ・1.2e-10)',lambda t,x:(lambda gN:np.sqrt(X[x]*gN/(1-np.exp(-np.sqrt(gN/3702.8)))))(np.maximum(vn2(t[0])[j0:][x],1)/X[x]),(.4,))):
  for s,(a,q) in SETS.items():
    t,c=lm(lambda t:(f(t,a)-VV[a])/EE[a],st);d=f(t,q)-VV[q];d0=f(t,a)-VV[a];res[nm+'/'+s]=dict(p=[float(k) for k in t])
    print('基準',nm,s,np.round(t,3),'合わせ',np.sqrt((d0**2).mean()).round(2),((d0/EE[a])**2).mean().round(2),'外 rms/偏り/χ²',np.sqrt((d**2).mean()).round(2),d.mean().round(2),((d/EE[q])**2).mean().round(2))
json.dump(res,open(os.path.join(HERE,'f_two.json'),'w'),ensure_ascii=False,indent=0)
