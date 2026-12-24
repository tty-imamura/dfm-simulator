# 留め 1 つを振って合わせる(大きい留めから続きの解を追う)—— b_ring.py と e_chain.py が使う
from ringlib import *
o=OUT;x=R[o];v=V[o];e=E[o];n=len(x);res={};N=grid_N(.5);vn=np.sqrt(np.maximum(N,0));vo=grid_vobs()
def sc(z,idx):d=at(z,x)[idx]-v[idx];return float(((d/e[idx])**2).sum()),dict(rms=round(float(np.sqrt((d**2).mean())),2),bias=round(float(d.mean()),2),chi2n=round(float(((d/e[idx])**2).mean()),2))
IN=np.arange(0,9);EX=np.arange(9,n);AL=np.arange(n);bs=np.exp(np.linspace(math.log(.02),math.log(300),61))
bs=np.exp(np.linspace(math.log(300),math.log(.02),121)) # 大きい留め(引きずり 0)から下げて、続きの解を追う
def scan(tag,F):
  Z=[];prev=None
  for b in bs:
    try:z=F(b,prev)
    except Exception:z=None
    if z is None or not np.isfinite(z).all() or (z<=0).any():Z.append(None);break # 続きが切れたら止める
    Z.append(z);prev=z
  r={'min_beta':round(float(bs[len(Z)-1]),4),'cut':Z[-1] is None};Z=[z for z in Z if z is not None]
  for nm,fi,pr in(('T2',IN,EX),('T3',AL,AL)):
    c=[sc(z,fi)[0] for z in Z];k=int(np.argmin(c));lo,hi=math.log(bs[min(len(Z)-1,k+1)]),math.log(bs[max(0,k-1)]);p0=Z[max(0,k-1)]
    def q(t):
      z=F(math.exp(t),p0);return (1e99,None) if z is None or not np.isfinite(z).all() else (sc(z,fi)[0],z)
    for _ in range(18):
      a,b=lo+(hi-lo)/3,hi-(hi-lo)/3
      if q(a)[0]<q(b)[0]:hi=b
      else:lo=a
    t=(lo+hi)/2;z=q(t)[1]
    if z is None:t=math.log(bs[k]);z=Z[k]
    vv=at(z,np.array(T5,float));r[nm]=dict(beta=round(math.exp(t),4),edge=bool(k in(0,len(Z)-1)),fit=sc(z,fi)[1],pred=sc(z,pr)[1],V5=[round(float(q),1) for q in vv],V19=[round(float(q),1) for q in at(z,x)])
  res[tag]=r;show(tag,r)
def show(tag,r):
  print(tag,'続きの下端β',r['min_beta'],'切れた' if r['cut'] else '',*[f"| {k} β {z['beta']}{'(端)' if z['edge'] else ''} 合わせ rms {z['fit']['rms']} χ²/点 {z['fit']['chi2n']} → 外した点 rms {z['pred']['rms']} 偏り {z['pred']['bias']} χ²/点 {z['pred']['chi2n']} V5 {z['V5']}" for k,z in r.items() if k[0]=='T'],flush=True)
