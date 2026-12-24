# scan.py の続き: 2 つの合図を箱の中で運び、受け手の時計で読む/比が 5 区間とも 3 倍の幅に入る d の上限/特異速度の冪 → 画面(extra.txt)
# 読み: x = (ψ1−ψ2)/ln A(A = 膨張の倍率・ψ = 箱の決定力 = K a^−d)。ln(1+z) ÷ ln A が、R1 = 1/R2 = 1−x/R3 = 1+x/R4 = 1−2x。b = 時間の伸びの冪・p = 背景の放射の温度の冪・比 = 2 つの膨張率の比
# 仮定の計算の記録。膨張率・b・p・天文単位と月の距離の率・質量の変わりの率は、文献の値・原典は未照合。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p2/redshift-rate/extra.py
import math
from math import log,exp
def sig(K,ae,ao,H=1.0,c0=4000.,d=1):  # 今 a=ao。絶対時間 t、a=ae e^{Ht}。dr/dt=Hr+c0 e^{-2K a^-d}: 共動で dχ=c/a dt
    # 1 つめ: ae で出て ao で着く。2 つめ: dt 後に出る。着く時刻を二分法
    T=log(ao/ae)/H; e=1e-4
    F=lambda t0,t1,n=20000: sum(exp(-2*K*(ae*exp(H*(t0+(i+.5)*(t1-t0)/n)))**-d)/(ae*exp(H*(t0+(i+.5)*(t1-t0)/n))) for i in range(n))*(t1-t0)/n
    # χ(0->T)=χ(e->T+δ) → ∫0^e = ∫_T^{T+δ}
    L=F(0,e,50); lo,hi=0,1e3*e
    for _ in range(80):
        m=(lo+hi)/2
        if F(T,T+m,50)<L: lo=m
        else: hi=m
    N=lambda a: exp(-K*a**-d)
    return lo/e, lo/e*N(ao)/N(ae)
K=2/3*log(4)
for ae in (1.5,1,.7,.5,.4):
    a,b=sig(K,ae,2.); print('較正の箱 a_emit %.2f→2: A %.3f 受け手の時計の倍率 1+z(R2) %.4f 式 %.4f'%(ae,2/ae,b,(2/ae)*exp(-(K/ae-K/2))))
As=[1.1,1.5,2,3,4]
f=lambda K,d,A: K*(A**d-1)/log(A)
b_s=math.hypot(.005,.01)
for tag,r0,rs in (('0.923',.923,.015),('0.958',.958,.027)):
  for nm,g in (('定義',lambda x:2*x),('物差し',lambda x:2*x/(1-x) if x<1 else 9e9)):
    m=0
    for i in range(5,400):
      d=i*.005
      if any(all(abs(g(f(10**(-2+j*.005)/d,d,A))-r0)<=3*rs for A in As) for j in range(420)): m=d
    print('R2 で比が 5 区間とも 3 倍の幅に入る d_P の上限',tag,nm,m)
# 特異速度の冪: w/c ∝ a^{-2x}・時計で測った w ∝ a^{-x}
for K_ in (.4621,.2667/2,.5,):
  print('K_now',K_,[ (A,round(-2*f(K_,1,A),3),round(-f(K_,1,A),3)) for A in (1.5,2,2.5)])
