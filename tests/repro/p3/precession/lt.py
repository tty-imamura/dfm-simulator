# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/precession/lt.py > tests/repro/p3/precession/lt.txt
# 〈昇交点の回り ÷ GR の枠の引きずり〉が、傾きと離心率に依るか。式は α (v·∇)W + β ∇(v·W)、W = κ J×x/r³。
# 解析: 円・軌道平均で交点の率を出し(下の quad)、直に積んだ数と並べる。横の lt.json を書き直す
import os; HERE=os.path.dirname(os.path.abspath(__file__))
import numpy as np, json, sys
def acc(x,v,kJ,al,be):
    r=np.linalg.norm(x); Jx=np.array([-x[1],x[0],0.]); Jv=np.array([-v[1],v[0],0.])
    t1=kJ*(Jv/r**3-3*(x@v)*Jx/r**5); Lz=x[0]*v[1]-x[1]*v[0]
    return al*t1+be*kJ*(np.array([v[1],-v[0],0.])/r**3-3*Lz*x/r**5)
def rate_avg(al,be,inc,e=0.,w=0.,N=4000):
    # 一次の平均: dΩ/dt = <r sin(u) (a·h)> /(h_len sin i); GR = 2J' /(a^3(1-e²)^1.5) (κJ=1 → 4κJ)
    p=1-e*e; h=np.sqrt(p); Q=np.array([[1,0,0],[0,np.cos(inc),-np.sin(inc)],[0,np.sin(inc),np.cos(inc)]]); hh=Q@np.array([0,0,1.])
    f=(np.arange(N)+.5)*2*np.pi/N; tot=0; pk=np.zeros(2); totw=0
    for fi in f:
        r=p/(1+e*np.cos(fi)); u=fi+w; x=Q@(r*np.array([np.cos(u),np.sin(u),0])); vr=e*np.sin(fi)/h; vt=(1+e*np.cos(fi))/h
        er=Q@np.array([np.cos(u),np.sin(u),0]); et=Q@np.array([-np.sin(u),np.cos(u),0]); a=acc(x,vr*er+vt*et,1.,al,be); dt=r*r/h
        tot+=r*np.sin(u)*(a@hh)/(h*np.sin(inc))*dt; totw+=dt
    return tot/totw/(4/(p**1.5))
def rhs(y,kJ,al,be): x,v=y[:3],y[3:]; return np.concatenate([v,-x/np.linalg.norm(x)**3+acc(x,v,kJ,al,be)])
def direct(al,be,inc,kJ=1e-6,norb=10,ns=1000):
    y=np.array([1.,0,0,0,np.cos(inc),np.sin(inc)]); dt=2*np.pi/ns; nd=lambda y:(lambda L:np.arctan2(L[0],-L[1]))(np.cross(y[:3],y[3:])); n0=nd(y)
    for _ in range(norb*ns):
        k1=rhs(y,kJ,al,be);k2=rhs(y+dt/2*k1,kJ,al,be);k3=rhs(y+dt/2*k2,kJ,al,be);k4=rhs(y+dt*k3,kJ,al,be);y=y+dt*(k1+2*k2+2*k3+k4)/6
    return (nd(y)-n0)/(norb*2*np.pi)/(4*kJ)
SAT={'先の計算の条件(60°)':(60,0),'LAGEOS':(109.84,.0045),'LAGEOS 2':(52.64,.0135),'LARES':(69.5,.0008),'LARES 2':(70.16,.0003),'試し e=0.5':(52.64,.5),'試し 10°':(10,0),'試し 90°':(90,0)}  # 傾き・離心率 = 文献の値・原典は未照合
out={}
for k,(i,e) in SAT.items():
    I=np.radians(i); a,b=rate_avg(1,0,I,e,.7),rate_avg(0,1,I,e,.7); m=rate_avg(10,0,I,e,.7); g=rate_avg(4,-4,I,e,.7)
    d=direct(10,0,I) if e<.1 else None; dg=direct(4,-4,I) if e<.1 else None
    out[k]=dict(inc=i,e=e,alpha=a,beta=b,model=m,gr=g,direct_model=d,direct_gr=dg); print(k,i,e,'α %+.6f β %+.6f | 模型 α10 %.6f GR 形 %.6f | 直に %s %s'%(a,b,m,g,d,dg),flush=True)
# 衛星ごとの GR の数と模型の数(mas/年)—— J_地球 5.86e33 kg m²/s・a は、文献の値・原典は未照合
G,c=6.674e-11,299792458.; J=5.86e33; mas=np.degrees(1)*3.6e6*3.15576e7
for k,a in (('LAGEOS',12.270e6),('LAGEOS 2',12.163e6),('LARES',7.820e6),('LARES 2',12.266e6)):
    e=SAT[k][1]; g=2*G*J/(c*c*a**3*(1-e*e)**1.5)*mas; out[k].update(a=a,gr_mas_yr=g,model_mas_yr=g*out[k]['model'],diff=g*(out[k]['model']-1)); print(k,'GR %.2f mas/年・模型 %.2f・差 %+.2f'%(g,g*out[k]['model'],g*(out[k]['model']-1)))
# 測り(文献の値・原典は未照合)からの離れ
for n,mu,sd in (('Ciufolini 2016(0.994 ± 0.002 ± 0.05)',.994,.05),('2019(系統の幅 ±0.02 —— 中心を 1 と置いた時)',1.,.02),('2026(相対の幅 0.001 —— 中心を 1 と置いた時)',1.,.001)): print(n,'1.25 との差 %.3f = 幅の %.0f 倍'%(1.25-mu,(1.25-mu)/sd))
json.dump(out,open(os.path.join(HERE,'lt.json'),'w'),ensure_ascii=False,indent=1)
