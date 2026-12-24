# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/mercury-coefficients/nb_k.py > tests/repro/p3/mercury-coefficients/nb_k.txt
# 多体(太陽 + 水金地火木土)・非線形の当て直し。部品は planet-table-range/second の nb.c と fit.py。M2 = 水金地火の質量も自由。横の nb_k.json を書き直す
import os,sys; HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'nb_k.json'); sys.path.insert(0,os.path.join(HERE,'../planet-table-range/second')); sys.argv=['x','0.5','1']
import fit as F, numpy as np, json
A3=['mercury','venus','mars'];out=[]
def go(*a,**k): out.append(F.fit(*a,**k))
CO={'K0 今':F.NOW,'K-a1':(-3,4.5,0,0),'K-a2':(-20/3,8/3,11/3,0),'K-a3':(8,10,-11,0)}
for t,c in CO.items(): go(t,A3,co=c); 
go('K-b κ=11/3',A3,xi=11/3)
for t,c in(('K-a1',CO['K-a1']),('K-a3',CO['K-a3'])): go('314 '+t,['mer314'],co=c)
# M2: 質量を自由にする
MS=[(i,0) for i in(1,2,3,4)]
def step(p):
    i,c=p; return (F.GM0*1e-9 if i in(1,2,3,4) else F.S0[i,0]*1e-7) if c==0 else (100. if c<4 else .2)
F.step=step
cols=[F.col(p) for p in MS]
for s in F.ALL: F.J[s]=np.c_[F.J[s][:,:25],np.stack([(c[s][0]-c[s][1])/2 for c in cols],1)]
F.AP=F.AP[:25]+MS
def fit2(tag,co,it=5,xi=0.,sets=A3):
    n=29;A=np.concatenate([F.J[s] for s in sets]);y0=np.concatenate([F.Y0[s] for s in sets]);lab=np.concatenate([[s]*len(F.SC[s]) for s in sets]);X=np.zeros(n);h=[]
    for k in range(it+1):
        S=F.S0.copy()
        for z in range(n): S[F.AP[z][0],F.AP[z][1]]+=X[z]*step(F.AP[z])
        y=F.obs(F.run(co,S),sets,xi=xi)-y0;h.append(float(np.sqrt((y**2).mean())))
        if k==it:break
        E=np.eye(n)*F.RDG;E[24:]*=1e-2;X-=np.linalg.lstsq(np.r_[A,E],np.r_[y,E@X],rcond=1e-14)[0]
    r=dict(tag=tag,rms=h[-1],iter=h,per={s:float(np.sqrt((y[lab==s]**2).mean())) for s in sets},dlnGMsun=float(X[24]*step(F.AP[24])/F.GM0),dGMplanet_over_GMsun=[float(X[25+j]*1e-9) for j in range(4)],over_own=[float(X[25+j]*1e-9*F.GM0/F.S0[j+1,0]) for j in range(4)]);print(json.dumps(r,ensure_ascii=False),flush=True);out.append(r)
fit2('M2 太陽 + 水金地火の質量も自由',F.NOW);fit2('M2 零試験(1PN)',F.PN,it=2)
json.dump(out,open(OUT,'w'),ensure_ascii=False,indent=1)
