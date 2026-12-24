# 種・摂動の有無を替えた時の当て直し(fit.py を読み込む)。引数: 刻みの日数・惑星どうしの引力(1/0)・使わない字・種…
# 縛り 1e-4 は、解けない向きへ飛んで止まったので外した(1 行だけ出た: 3 惑星 1.4248 km)
import sys; seeds=[int(x) for x in sys.argv[4:]]
import fit as F, numpy as np, json
s0=F.sched
for sd in seeds:
    F.SC.update(s0(sd))
    for k in F.SC: F.SC[k]=F.SC[k][F.mask('mercury' if k=='mer314' else k,F.SC[k])]
    cols=[F.col(p) for p in F.AP[:25]]
    for s in F.ALL: F.J[s]=np.stack([(c[s][0]-c[s][1])/2 for c in cols],1)
    F.Y0.update({s:F.obs(F.base,[s]) for s in F.ALL})
    A3=['mercury','venus','mars']
    for r in(1e-2,): F.RDG=r; F.fit('種 %d 縛り %g'%(sd,r),A3,it=5);F.fit('mer314 種 %d 縛り %g'%(sd,r),['mer314'],it=6)
    F.RDG=1e-2;F.fit('光も一緒 種 %d'%sd,A3,xi=11/3)
# 同じ初めの状態からの周期の差(20 年の、日心の黄経の進み)
if F.PERT:
    d=F.run(F.NOW,F.S0);t=np.arange(0,7600.,1.)
    for i in(1,2,3,4):
        P=[]
        for o in(F.base,d):
            z=F.at(o,i,t)-F.at(o,0,t);l=np.unwrap(np.arctan2(z[:,1],z[:,0]));P.append(np.polyfit(t,l,1)[0])
        print(F.NM[i],'周期の相対の差(今 - 1PN・同じ初めの状態) %.3e'%(P[0]/P[1]-1))
