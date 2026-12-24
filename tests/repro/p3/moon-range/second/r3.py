# 走らせ方(公開の木の根から): for n in y18 y37; do echo $n; python3 -B tests/repro/p3/moon-range/second/r3.py $n <r1.py が書いた階>; done > tests/repro/p3/moon-range/second/r3.txt
# 近点・交点の回りの足し(18.6 年と 37.2 年・線形)。位置 3 成分を当てる
import numpy as np,sys
from r2 import Y,MN,nM,t,np
GEM=4.0350323550e5;x0=Y[:,0,2]-Y[:,0,1];v0=Y[:,0,5]-Y[:,0,4]
def el(x,v):
    h=np.cross(x,v);e=np.cross(v,h)/GEM-x/np.linalg.norm(x,axis=1)[:,None];Om=np.unwrap(np.arctan2(h[:,0],-h[:,1]));n=np.array([np.cos(Om),np.sin(Om),0*Om]).T;m=np.cross(h/np.linalg.norm(h,axis=1)[:,None],n);w=np.unwrap(np.arctan2((e*m).sum(1),(e*n).sum(1)));return Om,Om+w
rel=lambda k:Y[:,1+k,2]-Y[:,1+k,1]
rv=lambda k:Y[:,1+k,5]-Y[:,1+k,4]
sun=lambda k:Y[:,1+k,1]-Y[:,1+k,0]
stack=lambda k:np.r_[rel(k).ravel(),1e-2*sun(k).ravel()]
idx=list(range(12))+[13];A=np.array([stack(nM+k) for k in idx]).T;s=np.sqrt((A**2).mean(0))
o0=el(x0,v0);rate=[12.19074912,.98560028,13.06499295,13.2293502]
C=[np.ones_like(t),t]
for a in((2,0,0,0),(2,0,-1,0),(0,0,1,0),(0,1,0,0),(1,0,0,0),(2,-1,-1,0),(2,-1,0,0),(4,0,-2,0),(0,0,2,0),(0,0,0,2),(2,0,-2,0),(2,0,0,-2),(0,0,-2,2),(2,1,-2,0),(2,-1,-2,0),(2,0,1,0),(4,0,-1,0),(2,-1,0,-2),(0,2,0,0)):
    w=np.radians(np.dot(a,rate));C+=[np.cos(w*t),np.sin(w*t)]
C=np.array(C).T
i={m:k for k,m in enumerate(MN)}
def rates(comb,q=None):
    y=sum(c*stack(i[m]) for m,c in comb.items());p=np.linalg.lstsq(A/s,y,rcond=None)[0]/s
    X=sum(c*rel(i[m]) for m,c in comb.items())-sum(p[j]*rel(nM+k) for j,k in enumerate(idx))
    # 見かけの速さ: δẋ は位置の微分(引きずりは速さの式にも入る)。中心差分で取る
    Vv=np.gradient(X,86400.,axis=0,edge_order=2);Vv0=np.gradient(x0,86400.,axis=0,edge_order=2)
    f=1e-3;a=el(x0+f*X,v0+f*Vv);b=el(x0-f*X,v0-f*Vv);out=[]
    for u,w in zip(a,b):
        z=(u-w)/2/f;out.append(np.linalg.lstsq(C[5:-5],z[5:-5],rcond=None)[0][1]*365.25*np.degrees(1)*3600e3)
    return out
rec=dict(dragS=1,dragEM=1,locS=1,locEM=1)
for nm,c in(('1PN',{'1PN':1}),('受け手',rec),('対称',{**rec,'symX':1}),('引きずりだけ',dict(dragS=1,dragEM=1)),('太陽の引きずりだけ',dict(dragS=1)),('局所だけ',dict(locS=1,locEM=1)),('時の分だけ',dict(dragT=1)),('傾きの分だけ',dict(dragG=1)),('回り 15.7 だけ',dict(rot=1))):
    r=rates(c);print('%-20s 交点 %.2f 近点 %.2f ミリ秒角/年'%(nm,*r))
pS=1.32712440018e11/1.495978707e8/299792.458**2;npr=360*3600e3
print('ψ_S n′ = %.3f・(3/2) %.2f・(10/4) %.2f'%(pS*npr,1.5*pS*npr,2.5*pS*npr))
