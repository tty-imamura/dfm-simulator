# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/two-body/second/fourth_coef.py → 横の fourth_coef.json を書き直す。
# 一次の係数に、上の階の台本に無い 4 つめ ν(n·v)² を足した時、近点・k・速い物質がどう成るか。標準の python だけ。
# 相対の式: x' = w(1-q ε/r)・w' = -(x/r^3)(1 - C ε/r + μ ε w² + ν ε (n·w)²)。Λ=-q-C・B=q
import math, json, os
pi=math.pi
def rk(f,s,h):
    a=f(s); b=f([u+h/2*w for u,w in zip(s,a)]); c=f([u+h/2*w for u,w in zip(s,b)]); d=f([u+h*w for u,w in zip(s,c)])
    return [u+h/6*(p+2*q+2*r+z) for u,p,q,r,z in zip(s,a,b,c,d)]
def orb(q,C,mu,nu,e,ec,ns):
    def f(s):
        x,y,a,b=s; r=math.hypot(x,y); k=1-q*e/r; g=-(1-C*e/r+mu*e*(a*a+b*b)+nu*e*((x*a+y*b)/r)**2)/r**3; return (a*k,b*k,g*x,g*y)
    s=[1-ec,0,0,math.sqrt((1+ec)/(1-ec))/(1-q*e/(1-ec))]; h=2*pi/ns; t=0; ev=[(0,1-ec,0)]; D=lambda s:s[0]*s[2]+s[1]*s[3]; g0=1e-300
    while len(ev)<3:
        n=rk(f,s,h); g1=D(n)
        if t>.1 and (g0<0)!=(g1<0):
            lo,hi=0,h
            for _ in range(50):
                m=(lo+hi)/2
                if (D(rk(f,s,m))<0)==(g0<0): lo=m
                else: hi=m
            z=rk(f,s,lo); ev.append((t+lo,math.hypot(z[0],z[1]),math.atan2(z[1],z[0])))
        s=n; g0=g1; t+=h
    a=.5*(ev[0][1]+ev[1][1]); return ev[2][2],((2*pi+ev[2][2])/ev[2][0])**2*a**3-1,a
out=[]
for nm,q,C,mu,nu in (('1PN と同じ μ1 ν0',4,0,1,0),('候補 μ0 ν0',4.5,-1.5,0,0),('ν を足した組 μ-1 ν3',5,-3,-1,3),('ν だけ 1',0,0,0,1)):
    for ec in (.2,.5):
        z=orb(0,0,0,0,0,ec,8000); r=[]
        for e in (1e-5,2e-5): o=orb(q,C,mu,nu,e,ec,8000); r.append(((o[0]-z[0])/(6*pi*e/(1-ec*ec)),(o[1]-z[1])/e,(o[2]-z[2])/e))
        p,k,da=[2*a-b for a,b in zip(*r)]; row=dict(組=nm,q=q,C=C,mu=mu,nu=nu,e=ec,近点=p,k=k,k_1PN=(-3+9*ec*ec)/(1-ec*ec),長半径のずれ割るε=da,光速での曲がり割る光=(1+mu+nu/3)/2,光速での遅れの対数の係数=q-1-mu-nu); out.append(row); print(row)
# 強さを変えた走りの代わりの手計算: 重心の自己加速が、到着時刻に残す振れ(向きが一様に回る加速 A の位置の振幅 A/Ω²)
A=2.9537e-6; r={}
for w in (16.899,22.523): Om=math.radians(w)/(365.25*86400); r[str(w)]=A/Om**2/299792458
print('到着時刻の振れ(秒)',r)
json.dump(dict(rows=out,到着時刻の振れ_秒=r),open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'fourth_coef.json'),'w'),ensure_ascii=False,indent=1)
