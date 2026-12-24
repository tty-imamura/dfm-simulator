# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/thirdcoef.py > tests/repro/p3/planet-table-range/thirdcoef.txt
# 近点の比 1・k が 1PN と同じ、の 2 つを満たす組 (Lambda,B,mu)=(-4,4,1)+s(-2,-1,2) の、s=1 あたりの、測距の残り(光はそのまま・全要素+GM)
import rangefit3d as R,numpy as np
f0=R.force
def f(x,v):
    F=f0(x,v); r=np.linalg.norm(x,axis=1)[:,None];n=x/r;rd=(n*v).sum(1)[:,None];v2=(v*v).sum(1)[:,None];g=R.rg/r**2
    F[:,:,6]=g*(-n*(-2*R.GM/r+2*v2)-1*rd*v); return F
R.force=f; d=R.Dense(R.yr(1999.),R.yr(2021.2),0.25)
for s in(['mer314'],['mer4y'],['ven'],['mars'],['mer4y','ven','mars']):
    o=R.solve(d,sets=s,target='null');print(s,'s=1 あたり m:',{k:round(v['rms']*1e3,2) for k,v in o['per'].items()},'最大',round(o['maxKm']*1e3,1))
