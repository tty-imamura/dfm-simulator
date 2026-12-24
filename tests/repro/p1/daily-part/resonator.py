# 地面に置いた、東西と南北の 2 本の共振器の差 (βE²−βN²)/2 の、地面に固定の分と 1 日の成分(β = 地面と空間の動きの差 ÷ c)→ resonator.json と画面(resonator.txt)
# C = 東西 − 南北の差、S = 斜めの成分。重み 1.5 倍・21.5 倍は、地球を一様な球と見た時の地表の重みの倍率(1/r²・1/r³)
# 質量・距離・速さ・観測の値は、文献の値・原典は未照合。仮定の計算の記録で、観測との一致の主張ではない。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/daily-part/resonator.py <出力の階>
import numpy as np, json, sys
from ring_daily import *
ts=np.arange(0,366*24)*3600.; out={}
def run(name,lat,n,boost=1.,inside=None):
    la=np.radians(lat); C=[];S=[]
    for t in ts:
        p=pos(la,Om*t); up,E,N=dirs(la,Om*t)
        if n is None: u=np.zeros(3)
        else:
            f=(lambda p,n:(lambda a:(a[0]*boost,a[1]))(pt(p,n))); u=field(p,t,n,True,f)[0]
        b=(np.cross([0,0,Om],p)-u)/c; C.append(((b@E)**2-(b@N)**2)/2); S.append((b@E)*(b@N))
    oc,os=lines(ts,np.array(C)),lines(ts,np.array(S)); out[name]=dict(C=oc,S=os)
    print(f"{name:34s} 固定={oc['0']:.3e} C:日(太陽)={oc['日(太陽)']:.2e} 日(恒星)={oc['日(恒星)']:.2e} +1={oc['日(恒星+年)']:.2e} 半日={oc['半日(太陽)']:.1e} | S:0={os['0']:.1e} 日(太陽)={os['日(太陽)']:.2e} +1={os['日(恒星+年)']:.2e}",flush=True)
for nm,lat in (('赤道',0),('Boulder 40.0',40.),('Berlin 52.5',52.5)):
    run(f'q=0・空間は地球と一緒 {nm}',lat,None)
    run(f'1/r2・1点 {nm}',lat,2); run(f'1/r2・重み1.5倍 {nm}',lat,2,1.5); run(f'1/r3・1点 {nm}',lat,3); run(f'1/r3・重み21.5倍 {nm}',lat,3,21.5)
b0=Om*R/c
print('beta0^2',b0**2,'回す共振器 1 本 / 等方の基準: 2 倍角の振幅 beta^2/4 at 40deg',(b0*np.cos(np.radians(40)))**2/4)
print('kZZ 相当: E−N の差 beta0^2 cos^2/2 = g*(3/2) k cos^2 → k = beta0^2/(3g); g=1/2,1:',b0**2/1.5,b0**2/3)
json.dump(out,open(sys.argv[1]+'/resonator.json','w'),ensure_ascii=False,indent=1)
