# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/checks.py → 横の checks.json を書き直す。
# rangefit3d.py の条件を替えた時の数: 刻み 0.25 日と 0.5 日・種・打ち切り(rcond)・光のずらし xi の走査・惑星ごとの、日心の位置で見た残り(座標のずらしで消えない分)
import os, numpy as np, json, rangefit3d as R
HERE=os.path.dirname(os.path.abspath(__file__))
A3=['mer4y','ven','mars']; out={}
d1=R.Dense(R.yr(1999.),R.yr(2021.2),0.25); d2=R.Dense(R.yr(1999.),R.yr(2021.2),0.5)
f=lambda d,**k:R.solve(d,**k)['rmsKm']
out['step']={'h0.25':[f(d1,sets=A3),f(d1,sets=A3,lightxi=-11/3)],'h0.5':[f(d2,sets=A3),f(d2,sets=A3,lightxi=-11/3)]}
out['xi']=[[x,f(d1,sets=A3,lightxi=-x)] for x in (0,1,2,3,3.5,11/3,4,5)]
s0=R.sched; o=[]
for k in range(2,7):
    R.sched=lambda s,seed=k:s0(s,seed); o.append([f(d1,sets=A3),f(d1,sets=A3,lightxi=-11/3),f(d1,sets=['mer314']),f(d1,sets=['mer314'],lightxi=-11/3)])
R.sched=s0; out['seeds']=o
# 日心: 残りの分(null)を、初期状態 6 つだけで当てた後の、動径と進む向き
h=[]
for i,nm in enumerate(R.NM):
    P=2*np.pi/R.EL[i][5]; t=np.linspace(R.yr(1999.1),min(R.yr(2021.),R.yr(1999.1)+6*P),1500); D=d1.at(i,t); x,v=R.kep(i,t); n=x/np.linalg.norm(x,axis=1)[:,None]
    hh=np.cross(x,v);hh/=np.linalg.norm(hh,axis=1)[:,None]; tt=np.cross(hh,n)
    Y=lambda c:np.concatenate([(n*D[:,:,c]).sum(1),(tt*D[:,:,c]).sum(1)])
    A=np.stack([Y(c) for c in range(6)],1); s=np.linalg.norm(A,axis=0);s[s==0]=1
    row=dict(name=nm,aAU=R.EL[i][0]/R.AU,e=R.EL[i][1])
    for c,l in((10,'DFM'),(11,'shift'),(12,'null')):
        y=Y(c); 
        if c==10: y=y.copy()
        r=y-A@(np.linalg.lstsq(A/s,y,rcond=1e-11)[0]/s); m=len(t); row[l]=dict(rRms=float(r[:m].std()),rMean=float(r[:m].mean()),rMax=float(abs(r[:m]).max()),tRms=float(np.sqrt((r[m:]**2).mean())),tMax=float(abs(r[m:]).max()))
    h.append(row); print(nm,row)
out['helio']=h; print(json.dumps({k:out[k] for k in('step','xi','seeds')},indent=0)); json.dump(out,open(os.path.join(HERE,'checks.json'),'w'),indent=1)
