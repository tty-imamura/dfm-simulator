# 別の書き方での出し直し(scan.py・extra.py は使わない): 光を短い合図 2 つとして座標で運ぶ・赤方偏移の上限・b と比の最良の外れ・箱の係数 K の桁 → 画面(redshift.txt)
# 読み: x = (ψ1−ψ2)/ln A(A = 膨張の倍率・ψ = 箱の決定力 = K a^−d)。ln(1+z) ÷ ln A が、R1 = 1/R2 = 1−x/R3 = 1+x/R4 = 1−2x。b = 時間の伸びの冪・p = 背景の放射の温度の冪・比 = 2 つの膨張率の比
# 仮定の計算の記録。膨張率・b・p・天文単位と月の距離の率・質量の変わりの率は、文献の値・原典は未照合。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p2/redshift-rate/second/redshift.py
import math
from math import log,exp,sqrt
K=2/3*log(4)
print('--- 光を、ごく短い合図 2 つとして、座標で運ぶ(RK4)。a=exp(Ht)・c=c0 exp(-2K/a)・時計 exp(-K/a)')
def carry(ae,ao,flow,H=1.,c0=1.,n=4000):
    # 受け手は原点(箱の中心)。後ろ向き: 着く時刻 T と T+e から、出る所の共動座標 χ に戻る
    T0,T1=log(ae)/H,log(ao)/H; c=lambda t:c0*exp(-2*K*exp(-H*t))
    def back(t1,t0):   # dr/dt = -c + flow*H r を、着く時刻から逆に
        r=0.;h=(t0-t1)/n;t=t1;f=lambda t,r:-c(t)+(H*r if flow else 0)
        for _ in range(n):
            a=f(t,r);b=f(t+h/2,r+h/2*a);g=f(t+h/2,r+h/2*b);q=f(t+h,r+h*g);r+=h/6*(a+2*b+2*g+q);t+=h
        return r
    chi=back(T1,T0)/ae; e=1e-3
    lo,hi=-50*e,50*e
    F=lambda d:back(T1+e,T0+d)/(ae*exp(H*d))-chi
    flo=F(lo)
    for _ in range(60):
        m=(lo+hi)/2;fm=F(m)
        if (fm>0)==(flo>0): lo=m
        else: hi=m
    ab=e/lo; return ab, ab*exp(-K/ao)/exp(-K/ae)
for ae in(1.5,1.,.92,.7,.5,.4):
    a,b=carry(ae,2.,1); a2,b2=carry(ae,2.,0)
    print('a %.2f->2: 波長の比(尺度) %.3f | 運ばれる光: 絶対時間 %.4f 受け手の時計 %.4f | 流れで運ばれない光: 絶対時間 %.4f 受け手の時計 %.4f'%(ae,2/ae,a,b,a2,b2))
print('--- 上限を、今の a を振って(d_P=1・K=0.9242)')
def zm(k,d):
    best=0;A=1.
    while A<200: best=max(best,log(A)-k*(A**d-1)); A*=1.0005
    return exp(best)-1
for a in(1,1.5,2,3,4,6): print('今 a=%.1f 今の係数 %.3f 瞬間の比 %.3f 上限 %.3f'%(a,K/a,2*K/a,zm(K/a,1)))
for d in(.25,.3,.5,1,2,3): print('比 0.923 の d_P %.2f 上限 %.3f'%(d,zm(.4615/d,d)))
print('--- b と比: x だけで、いちばん良い外れ(区間・d_P・K の選び方に依らない下の限り)')
bs=sqrt(.005**2+.01**2)
for tag,r,s in(('0.923',.923,.015),('0.958',.958,.027)):
  for nm,l,own in(('R1',lambda x:1,0),('R3',lambda x:1+x,0),('R4',lambda x:1-2*x,0),('R4 で、光の変化の長さも絶対時間で測る',lambda x:1-2*x,1)):
    b=1e9
    for i in range(0,49900):
        x=i*1e-5;T=(1-2*x) if own else 1-x;dv=max(abs(T/l(x)-1.003)/bs,abs(2*x-r)/s)
        if dv<b:b=dv;bx=x
    print(tag,nm,'最良の外れ %.1f (x %.3f)'%(b,bx))
    x=r/2;print('    比に合わせた x での b %.3f'%(((1-2*x) if own else 1-x)/l(x)))
print('--- 1 天文単位と K の桁')
yr=365.25*86400;Mpc=3.0856775814913673e22;H=70e3/Mpc*yr;AU=149597870700.;c=299792458.;G=6.6743e-11;Ms=1.98847e30
n=.12/(AU*H);need=2/n-1
print('n %.5f φ %.5f 近く/箱 %.1f'%(n,n/2,need))
for nm,v,sv in (('Krasinsky-Brumberg 15±4',15,4),('Standish 7±2',7,2)):
    print(nm,'3 幅だけ n<%.4f・中心+3 幅 n<%.4f'%(3*sv/100/(AU*H),(v+3*sv)/100/(AU*H)))
ps=G*Ms/AU/c**2; pg=(233e3/c)**2; pe=(550e3/c)**2/2; pv=G*1.2e15*Ms/(16.5*Mpc)/c**2
print('太陽 %.2e・銀河 v²/c² %.2e・銀河 脱出の速さ 550 km/s から %.2e・おとめ座銀河団 1.2e15 Msun/16.5 Mpc %.2e'%(ps,pg,pe,pv))
for nm,p in(('太陽だけ',ps),('太陽+銀河(v²/c²)',ps+pg),('太陽+脱出の速さ',ps+pe),('太陽+脱出の速さ+おとめ座',ps+pe+pv)):
    k=p/need;print(nm,'ψ箱< %.2e 離れ 0.4621/ψ = %.2e 倍'%(k,.4621/k))
print('--- 測る間隔(受け手の時計で、光の往復 = 2r e^{ψ})の伸び: 2φ − d_P ψ')
for psi in(.4621,.2310): print('ψ',psi,'φ≒1 で n(座標) 2・n(光の往復) %.3f'%(2-psi))
print('G の変わりの換算 (4/3)(5.0+28.8)e-15/H = %.5f'%(4/3*33.8e-15/H),' 水星 %.5f'%(4/3*4e-14/H))
