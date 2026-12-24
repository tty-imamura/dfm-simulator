# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/second/hand.py > tests/repro/p3/planet-table-range/second/hand.txt
# 近点の比と k の、別の出し方。(a) 二体の一次の係数を、近点・遠点の間の動径の求積(保存量なしで、軌道を角で積む別の積分)ではなく、偏分の式(ガウス)の平均で出す。
# 相対の加速度 = -GM n/r^2 + (GM/(c^2 r^2))[-n(L GM/r + mu v^2 + rho rd^2) + B rd v]。単位 GM=1・p=1・eps=1/c^2。
from fractions import Fraction as Fr
import numpy as np, math
def pk(L,B,mu,rho,e,eps=1e-7):
    # u(phi) と t(phi) を、角の式で 4 次ルンゲ=クッタ + 倍刻み。状態: u, u', h, t。出発は近点(u'=0)。eps と eps/2 で外挿
    def one(eps):
        def f(y):
            u,w,h,t=y; r=1/u; rd=-h*w; vt=h*u; v2=rd*rd+vt*vt; g=eps*u*u
            aR=-u*u+g*(-(L*u+mu*v2+rho*rd*rd)+B*rd*rd); aT=g*B*rd*vt
            hp=aT*r/(h*u*u); # dh/dphi
            # rdd = aR + h^2 u^3;  rd=-h w -> rdd=-(h' w + h w') h u^2
            return np.array([w,-(aR+h*h*u**3)/(h*h*u*u)-hp*w/h,hp,1/(h*u*u)],dtype=np.longdouble)
        y=np.array([1+e,0,1,0],dtype=np.longdouble);n=6000;d=2*np.longdouble(math.pi)/n;ph=np.longdouble(0);ev=[]
        for i in range(n+40):
            z=y;k1=f(y);k2=f(y+d/2*k1);k3=f(y+d/2*k2);k4=f(y+d*k3);y=y+d/6*(k1+2*k2+2*k3+k4)
            if i>100 and z[1]*y[1]<=0:
                s=-z[1]*d/(y[1]-z[1])
                for _ in range(6):
                    q=z;dd=s;k1=f(q);k2=f(q+dd/2*k1);k3=f(q+dd/2*k2);k4=f(q+dd*k3);q=q+dd/6*(k1+2*k2+2*k3+k4);s=s-q[1]/f(q)[1]
                ev.append((ph+s,q))
                if len(ev)==2:break
            ph+=d
        P=2*np.longdouble(math.pi);a=(1/ev[0][1][0]+1/(1+np.longdouble(e)))/2;ph1,q=ev[1];n1=P+(ph1-P);n_=ph1/q[3];ee=e
        return (ph1-P)/(6*P/2*eps),(n_*n_*a**3-1)*a/eps,((P/q[3])**2*a**3-1)*a/eps
    A=one(eps);C=one(eps/2);return [float(2*c-a) for a,c in zip(A,C)]
print('組 (L,B,mu,rho) | e | 近点の比 | k(恒星) | k(近点から近点)')
for nm,c in(('今 -14,10,0,0',(-14,10,0,0)),('1PN -4,4,1,0',(-4,4,1,0)),('ずらしだけ足した 1PN',(-4-22/3,4+22/3,1-11/3,11)),('rho だけ +1 を 1PN に',(-4,4,1,1)),('(-2,-1,2) を 1PN に',(-6,3,3,0))):
    for e in(0.05,0.2056,0.5): print(nm,e,['%.6f'%x for x in pk(*c,e)])
# (b) 有限の質量比: 規則を一次で相対の式へ手で直した係数。受け手型 xi_i=m_i/M:
#  dx_i/dt=w_i+10 psi_ij (w_j-w_i), dw_i/dt=-g_i(1-4 psi_ij) 等 -> 相対 x'=(1-10 psi)w (psi=GM/(c^2 r) の和: 10(m2+m1)/r) ; w'=-(GM/r^2)n[1-4 psi*s], 受け手 s=(m2*m2+m1*m1)/M^2=1-2eta・対称 s=1
def two(eta,typ): 
    s=1-2*eta if typ=='r' else 1; return (-(10+4*s),10,0,0)
def pn2(eta): return (-(4+2*eta),4-2*eta,1+3*eta,-1.5*eta)
print('二体: eta e 型 | 近点の比 | k恒星の差 | k近点の差 | 式')
for eta in(10/121,.1875,.25):
    for e in(.2,.5):
        E=pk(*pn2(eta),e)
        for t in 'rs':
            K=pk(*two(eta,t),e);print(round(eta,5),e,t,'%.5f'%K[0],'%.5f'%(K[1]-E[1]),'%.5f'%(K[2]-E[2]),'%.5f'%(-11-eta+(8*eta/(1-e*e) if t=='r' else 0)))
rg=1.32712440018e20/299792458**2/1e3;print('11/3 rg km',11/3*rg,'倍',22/3*rg,'往復 us',4*11/3*rg/299792.458*1e6)
print('離心率 0.906765(角で積む式): 等質量・受け手 / 1PN / 差');K=pk(*two(.25,'r'),.906765);E=pk(*pn2(.25),.906765);print(K,E,'k の差 %.6f'%(K[1]-E[1]))
