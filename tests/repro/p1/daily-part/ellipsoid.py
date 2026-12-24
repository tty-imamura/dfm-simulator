# (1) 一様な楕円体の地球(要素ごとの和)の、地表の近くの重みと、その傾きの大きさ・向き(1 点の地球との比)(2) 環の法線を、重みの傾きの向きに丁度そろえた時に残る、1 日で変わる分 → ellipsoid.json と画面(ellipsoid.txt)
# 質量・距離・速さ・観測の値は、文献の値・原典は未照合。仮定の計算の記録で、観測との一致の主張ではない。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/daily-part/ellipsoid.py <出力の階>
import numpy as np, json, sys
from ring_daily import *
out={}
# (1) 一様な楕円体: 外の点 p から見た W_n = rho ∮∫ l^(2-n) dl dOmega
A2=np.array([1/R**2,1/R**2,1/(R**2*(1-e2))]); vol=4/3*np.pi*R**3*np.sqrt(1-e2); rho=Me/vol
def W(p,n,NT=400,NA=64):
    # 天底の向き(楕円体の中心ではなく、足元の法線)の回りの極座標。縁は二分で。
    g=p*A2; k=-g/np.linalg.norm(g); a=np.cross(k,[0,0,1.]); a/=np.linalg.norm(a); b=np.cross(k,a)
    xs,ws=np.polynomial.legendre.leggauss(NT); s=(xs+1)/2; ws=ws/2
    tot=0.
    C=(p*p*A2).sum()-1
    for j in range(NA):
        f=2*np.pi*(j+.5)/NA; q=np.cos(f)*a+np.sin(f)*b
        # 判別式 0: (B^2 - A C)=0, d=cos t k + sin t q → tan t の 2 次式
        kk=(k*k*A2).sum();qq=(q*q*A2).sum();kq=(k*q*A2).sum();pk=(p*k*A2).sum();pq=(p*q*A2).sum()
        a2=pq*pq-C*qq;a1=2*(pk*pq-C*kq);a0=pk*pk-C*kk
        r=np.roots([a2,a1,a0]); r=r[np.isreal(r)].real; tm=np.min([np.arctan(x) if x>0 else np.arctan(x)+np.pi for x in r])
        # 縁へ寄せる: t = tm(1-y^4), 判別式の根号と縁の対数の両方に効く
        y=s; t=tm*(1-y**4); jac=tm*4*y**3
        d=np.cos(t)[:,None]*k+np.sin(t)[:,None]*q
        Aq=(d*d*A2).sum(1);B=(d*p*A2).sum(1);D=np.sqrt(np.maximum(B*B-Aq*C,0))
        l2=(-B+D)/Aq; l1=C/(Aq*l2)
        I={2:l2-l1,3:np.log(l2/l1),1:(l2**2-l1**2)/2}[n]
        tot+=np.sum(ws*jac*np.sin(t)*I)*2*np.pi/NA
    return rho*tot
def grad(lat,n,h,**kw):
    p=pos(lat,0,h); up,E,N=dirs(lat,0); s=h*0.05
    w0=W(p,n,**kw); gu=(W(p+s*up,n,**kw)-W(p-s*up,n,**kw))/(2*s); gn=(W(p+s*N,n,**kw)-W(p-s*N,n,**kw))/(2*s); return w0,gu,gn
la=np.radians(49.144); Rl=np.linalg.norm(pos(la,0))
for n in (2,3):
    for h in (1.,30.):
        r=[grad(la,n,h,NT=NT,NA=24) for NT in (200,400)]
        w0,gu,gn=r[1]; w1=W(pos(la,0,h),1) if n==1 else None
        o=dict(W比=w0/(Me/np.linalg.norm(pos(la,0,h))**n),傾き比=-gu*Rl**(n+1)/(n*Me),向きのずれ_rad=gn/gu,向きのずれ_粗い刻み=r[0][2]/r[0][1]); out[f'ellipsoid n={n} h={h}']=o; print(n,h,{k:float(v) for k,v in o.items()},flush=True)
# (2) 法線をどこへ向けても消えない分: 日ごとに、w の傾きの地球側だけに丁度そろえる(点の地球・地心の向き)
ts=np.arange(0,366*12)*7200.
for n in (2,3):
    y=[]
    for t in ts:
        p=pos(la,Om*t); y.append(-(field(p,t,n,True,pt)[1]@(p/np.linalg.norm(p)))/(2*Om))
    o=lines(ts,np.array(y)); out[f'地心の向きの法線 n={n}']=o; print('geoc n',n,{k:f'{v:.2e}' for k,v in o.items()})
json.dump(out,open(sys.argv[1]+'/ellipsoid.json','w'),ensure_ascii=False,indent=1)
