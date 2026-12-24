# 月までの往復の光の、空間の動きの 2 次の分(1 か月に 2 回変わる成分の振れ [mm])→ moon_round_trip.json
# 地球と一緒に動く枠で、空間が w で動く時、片道の長さに直して (w∥² + w⊥²/2)/c² を道に沿って足す。mean = 重みつき平均・irr = 渦の無い形・sharp = 境がはっきりした形。数字は重みの冪
# 条件: 速さの一次の形・決める空間が、境で 1 回で切り替わる置き方。質量・距離・速さは、文献の値・原典は未照合。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/moon_round_trip.py <出力の階>
import numpy as np, json, sys
c=299792458.; V0=29784.7; out={}
L=3.844e8; s=np.linspace(6.371e6,L,4001)
for n,Rb in ((2,2.5926e8),(3,2.1584e9)):
    for kind in ('mean','irr','sharp'):
        v=[]
        for D_ in np.linspace(0,2*np.pi,25)[:-1]:
            e=np.array([np.cos(D_),np.sin(D_)]); V=np.array([0,1.])*V0; r=s/Rb
            ch=(r<1)*1. if kind=='sharp' else 1/(1+r**n); w=(ch[:,None]-1)*V
            if kind=='irr': w=w+((V@e)*(-n*r**n/(1+r**n)**2))[:,None]*e
            wl=w@e; w2=(w**2).sum(1); v.append(np.trapezoid((wl**2+(w2-wl**2)/2)/c**2,s))
        v=np.array(v); DD=np.linspace(0,2*np.pi,25)[:-1]; out[f'moon_{kind}{n}_amp_mm']=float(abs((v*np.cos(2*DD)).mean()*2)*1e3)
json.dump(out,open(sys.argv[1]+'/moon_round_trip.json','w'),indent=1,ensure_ascii=False,default=float)
for k,v in out.items(): print(k,v)
