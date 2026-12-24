# 走らせ方(公開の木の根から): python3 -B tests/repro/p4/ring-inverse-chain/second/r1_forward.py 0.0001(厚み h。もう 1 本は 0.3)→ 横の r1_h<厚み>.json
# 前向きを出し直す。合わせ: 10〜24 の 9 点(P)/1.28〜24 の 30 点(Q)→ 外 26〜44 の 10 点。Υ の幅・厚み h を振る
from ringk import *
import sys
W={1:3.081e9,2:1.582e9};out={};EX=R>25
def run(p,h,form,kind,rot):
  a,b=KER[(p,h)];r={};tab=[]
  ys=np.unique(np.round(np.concatenate([[.02,.04,.07],np.arange(.1,1.31,.1)]),3));bs=np.exp(np.linspace(math.log(300),math.log(.01),60))
  for y in ys:
    k=tuple(u+(y-.3)/.4*(w-u) for u,w in zip(a,b));N=Nx(y);v=None
    for be in bs:
      v=solve(k,be*W[p],N,form,kind,rot,v)
      if v is None or not np.isfinite(v).all() or (v<=0).any() or v.max()>2000:break
      d=at(v,R)-V;tab.append((y,be,d))
  Y=np.array([t[0] for t in tab]);BB=np.array([t[1] for t in tab]);Dd=np.array([t[2] for t in tab]);cc=(Dd/E)**2
  for w,sel in(('P',(R>10)&(R<25)),('Q',(R>1.2)&(R<25))):
    c=cc[:,sel].sum(1)
    for nm,m in(('自由',Y>0),('.3-.8',(Y>.29)&(Y<.81)),('.5',abs(Y-.5)<1e-6)):
      i=np.where(m)[0][np.argmin(c[m])]
      # 仕上げ: 細かい網で 3 回
      y0,b0=Y[i],BB[i];best=(c[i],y0,b0,Dd[i]);sy,sb=(.025 if nm!='.5' else 0),.05;v0=None
      for _ in range(6):
        imp=False
        for dy in(-sy,0,sy):
          for db in(-sb,0,sb):
            y=best[1]+dy;be=best[2]*math.exp(db)
            if (dy==0 and db==0) or y<.02 or (nm=='.3-.8' and not .3<=y<=.8):continue
            k=tuple(u+(y-.3)/.4*(w-u) for u,w in zip(a,b));v=None
            if kind!='A' and not (form=='M' and rot=='O' ):
              for q in np.exp(np.linspace(math.log(max(100,3*be)),math.log(be),9)):
                v=solve(k,q*W[p],Nx(y),form,kind,rot,v)
                if v is None:break
            else:v=solve(k,be*W[p],Nx(y),form,kind,rot,None)
            if v is None or (v<=0).any():continue
            d=at(v,R)-V;cn=((d/E)[sel]**2).sum()
            if cn<best[0]:best=(cn,y,be,d);imp=True
        if not imp:sy/=2;sb/=2
      d=best[3];f=lambda s:round(float(np.sqrt((d[s]**2).mean())),2);r[f'{w}/{nm}']=dict(Y=round(float(best[1]),3),beta=round(float(best[2]),4),fit=f(sel),out=f(EX),bias=round(float(d[EX].mean()),2),chi=round(float(((d/E)[sel]**2).mean()),2))
  out[f'p{p}/h{h}/{kind}/{form}/{rot}']=r;print(f'p{p} h{h} {kind} {form} {rot}',*[f"| {k} Υ{q['Y']} β{q['beta']} 合{q['fit']} 外{q['out']}({q['bias']})" for k,q in r.items()],flush=True)
KER={}
hs=[1e-4,.3] if len(sys.argv)<2 else [float(sys.argv[1])]
for h in hs:
  for p in(1,2):
    KER[(p,h)]=(kern(SIG(.3),p,h),kern(SIG(.7),p,h));k=kern(SIG(.5),p,h);print('p',p,'h',h,'W_o(10)=%.4g'%at(k[0],10.));
    for kind,form,rot in(('A','A','O'),('carry','M','O'),('static','M','O'),('carry','B','O'),('static','B','O'),('carry','L','O'),('static','L','O'),('carry','M','H')):run(p,h,form,kind,rot)
json.dump(out,open(os.path.join(HERE,f'r1_h{hs[0]}.json'),'w'),ensure_ascii=False,indent=0)
