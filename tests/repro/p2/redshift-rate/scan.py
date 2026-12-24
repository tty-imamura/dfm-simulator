# (1) 距離の率の幅 → 束縛された間隔の指数 n の上限 → 箱の決定力の分け前 φ の上限/軽い粒 1 つと止めた源の間隔の伸び(RK4)/(2) 赤方偏移の 4 つの読みの走査 → scan.json と画面(scan.txt)
# 読み: x = (ψ1−ψ2)/ln A(A = 膨張の倍率・ψ = 箱の決定力 = K a^−d)。ln(1+z) ÷ ln A が、R1 = 1/R2 = 1−x/R3 = 1+x/R4 = 1−2x。b = 時間の伸びの冪・p = 背景の放射の温度の冪・比 = 2 つの膨張率の比
# 仮定の計算の記録。膨張率・b・p・天文単位と月の距離の率・質量の変わりの率は、文献の値・原典は未照合。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p2/redshift-rate/scan.py <出力の階>
import math, json, sys
from math import log,exp
out={}
yr=365.25*86400; Mpc=3.0856775814913673e22; AU=149597870700.; aM=384399e3; c=299792458.
def H(h): return h*1e3/Mpc*yr   # 1/年
print('H0 1/yr', {h:H(h) for h in (67.4,70,73.04)})
rows=[]
for h in (67.4,70,73.04):
    m=aM*H(h)*1e3; e=AU*H(h)
    rows.append(dict(H0=h,moon_mm=m,au_m=e,
      n_moon_all=38.08/m, n_moon_1pct=0.01*38.08/m, n_moon_1pct_x3=0.03*38.08/m,
      n_au_c=.15/e, n_au_s=.04/e, n_au_3s=.12/e, n_au_top=.27/e,
      n_LLRG=4/3*(5.0+3*9.6)*1e-15/H(h), n_LLRG_r=(5.0+3*9.6)*1e-15/H(h), n_Merc=4/3*4e-14/H(h), n_Merc_r=4e-14/H(h)))
    print({k:float('%.4g'%v) for k,v in rows[-1].items()})
out['n_limits']=rows
# 分け前 φ=n/2(薄まる箱は、今の瞬間の値)。要る〈箱以外の重み ÷ 箱の重み〉= 1/φ-1
GMs=1.32712440018e20; GMe=3.986004418e14
psi_1AU=GMs/AU/c**2; psi_moon=GMe/aM/c**2; psi_gal=(233e3/c)**2
print('psi: sun@1AU %.3g earth@moon %.3g gal(v^2/c^2,233km/s) %.3g'%(psi_1AU,psi_moon,psi_gal))
lim=[]
for name,n in [('AU 3width',.12/(AU*H(70))),('AU top',.27/(AU*H(70))),('Moon 1%x3',.03*38.08/(aM*H(70)*1e3)),('LLR Gdot',4/3*33.8e-15/H(70)),('Mercury',4/3*4e-14/H(70))]:
    f=n/2; need=1/f-1
    lim.append(dict(name=name,n=n,phi=f,need=need,K_sun=psi_1AU/need,K_moon=(psi_1AU+psi_moon)/need,K_gal=(psi_1AU+psi_gal)/need))
    print(name,'n<%.4g phi<%.4g local/box>%.4g  K< %.3g (sun only) %.3g (with gal)'%(n,f,need,lim[-1]['K_sun'],lim[-1]['K_gal']))
out['phi_limits']=lim
for K in (.4621,.9242,1.5): print('K_now',K,'phi@1AU: 1-phi=%.3g'%(1/(1+K/(psi_1AU+psi_gal))))
# 軽い粒の解: v' = -GM r/|r|^3 + d/dt(φ H r)、φ=D a^-dP/(D a^-dP+M/r)
def ode(phi0,H0,dP=0,GM=1.,r0=1.,aEnd=1.2,dt=.01):
    D=phi0/(1-phi0)*GM/r0
    def u(t,x,y):
        W=D*exp(-dP*H0*t); r=math.hypot(x,y); f=W/(W+GM/r); return f*H0*x,f*H0*y
    # w=v-u: w' = 重力, x' = w+u
    def F(t,s):
        x,y,p,q=s; ux,uy=u(t,x,y); r3=(x*x+y*y)**1.5; return (p+ux,q+uy,-GM*x/r3,-GM*y/r3)
    s=(r0,0.,-phi0*H0*r0,1.); s=(r0,0.,0-phi0*H0*r0*0,1.); t=0;T=log(aEnd)/H0;N=int(T/dt);dt=T/N
    per=int(2*math.pi/dt); rs=[]
    for k in range(N):
        a=F(t,s);b=F(t+dt/2,[s[i]+dt/2*a[i] for i in range(4)]);cc=F(t+dt/2,[s[i]+dt/2*b[i] for i in range(4)]);d=F(t+dt,[s[i]+dt*cc[i] for i in range(4)])
        s=[s[i]+dt/6*(a[i]+2*b[i]+2*cc[i]+d[i]) for i in range(4)];t+=dt;rs.append(math.hypot(s[0],s[1]))
    r1=sum(rs[:per])/per
    # 終わりは、今の半径の 1 周で平均
    per2=min(N//2,int(2*math.pi*rs[-1]**1.5/dt)); r2=sum(rs[-per2:])/per2
    tt=(T-per2*dt/2)-per*dt/2
    return log(r2/r1)/(H0*tt)
sol=[]
for phi in (.01,.05,.2,.5,.9):
    for H0 in (1e-3,3e-4):
        n=ode(phi,H0); sol.append((phi,H0,n)); print('ode phi',phi,'H/omega',H0,'n %.5f'%n,'n/2phi %.4f'%(n/2/phi))
out['ode']=sol
# (2) 読み。x = (ψ1-ψ2)/ln A, A=a_obs/a_emit。今 a=1・K=今の ψ_B。ψ1=K A^d
rho_obs=[('0.923',.923,.015),('0.958',.958,.027)]; b_o,b_s=1.003,math.hypot(.005,.010); p_o,p_s=.994,.013
def rd(x):  # 読み: ln(1+z)/lnA, b, p(受け手の時計で読む温度), 比(定義どおり), 比(1+z を膨張の物差しに使う)
    L={'R1':1.,'R2':1-x,'R3':1+x,'R4':1-2*x}; r={}
    for k,l in L.items():
        T=1-x   # 間隔・温度の倍率 = A/g
        r[k]=dict(l=l,b=T/l if l else float('nan'),p=T/l if l else float('nan'),rho=2*x,rho2=2*x/l if l else float('nan'))
    return r
As=[1.1,1.5,2,3,4]; ds=[.25,.3,.4,.5,.6,.75,1,1.25,1.5,2,2.5,3]
Ks=[10**(-5+i*.01) for i in range(601)]
f=lambda K,d,A: K*(A**d-1)/log(A)
def zmax(K,d): # R2: 1+z=A/g の最大
    s=K*d
    return exp((-log(s)-1+s)/d) -1 if s<1 else 0.
res=[]
for tag,r0,rs in rho_obs:
  for rk in ('rho','rho2'):
    for R in ('R1','R2','R3','R4'):
      best=None; ok=[]; ok1=[]
      for d in ds:
        for K in Ks:
          xs=[f(K,d,A) for A in As]; q=[rd(x)[R] for x in xs]
          if any(v['l']<=0 for v in q): continue
          dev_b=max(abs(v['b']-b_o)/b_s for v in q); dev_p=max(abs(v['p']-p_o)/p_s for v in q)
          dr=[abs(v[rk]-r0)/rs for v in q]
          m1=max(dev_b,dev_p,min(dr)); m5=max(dev_b,dev_p,max(dr))
          if best is None or m1<best[0]: best=(m1,K,d,dev_b,dev_p,min(dr),max(dr))
          if m1<3: ok1.append((d,K,m5,zmax(K,d)))
          if m5<3: ok.append((d,K,m5,zmax(K,d)))
      res.append(dict(ratio=tag,ratio_def=rk,reading=R,n_one=len(ok1),n_all5=len(ok),best=best,
         zmax_ok1=max([o[3] for o in ok1],default=None), d_z12=sorted({o[0] for o in ok1 if o[3]>=1.2}), d_all5_z=sorted({o[0] for o in ok if o[3]>=1.2}), d_all5=sorted({o[0] for o in ok})))
      print(tag,rk,R,'どれか1区間',len(ok1),'5区間とも',len(ok),'best %.1f (K %.3g d %.2f: b %.1f p %.1f 比min %.1f max %.1f)'%best,'z>=1.2 d:',res[-1]['d_z12'],'5区間 d:',res[-1]['d_all5'])
out['scan']=res
# 読みごとに、2 つを当てた時の、3 つめの外れ
print('--- x を比で決めた時の b・p')
tab=[]
for tag,r0,rs in rho_obs:
  for R,inv in (('R1',lambda r:r/2),('R2',lambda r:r/(2+r)),('R3',lambda r:r/(2-r)),('R4',lambda r:r/(2+2*r))):
    for nm,x in (('定義どおり',r0/2),('1+z を物差し',inv(r0))):
      v=rd(x)[R]; tab.append((tag,R,nm,x,v['b'])); print(tag,R,nm,'x %.4f b=p %.3f  外れ b %.0f p %.0f'%(x,v['b'],abs(v['b']-b_o)/b_s,abs(v['p']-p_o)/p_s))
out['fixed_ratio']=tab
print('--- b の 3 倍の幅が許す x と比')
for R,lo in (('R1',lambda b:1-b),('R3',lambda b:(1-b)/(1+b)),('R4',lambda b:(b-1)/(2*b-1))):
    x=[lo(b_o-3*b_s),lo(b_o+3*b_s)]; print(R,'x',x,'比',[2*y for y in x])
print('--- R2 の上限 z(今の比 rho0=2Kd)')
for nm,s in (('比 0.923 定義',.4615),('比 0.923 物差し',.923/2.923),('比 0.958 定義',.479),('比0.958 物差し',.958/2.958)):
    r=[(d,round(zmax(s/d,d),3)) for d in (.25,.5,1,2,3)]
    c0=-log(s)-1+s; print(nm,r,'d_P 上限: z1.2 %.3f z2.5 %.3f z6.3 %.3f z1089 %.4f'%tuple(c0/log(1+z) for z in (1.2,2.5,6.3,1089)))
    out['zmax '+nm]=r
# 較正 K=(2/3)ln4, a=2 を今と読む -> K_now=.4621
s=2/3*log(4)/2; print('較正の箱 a=2 が今: K_now %.4f zmax(R2) %.4f A* %.3f'%(s,zmax(s,1),1/s))
print('較正の箱 a=4 が今: K_now %.4f zmax(R2) %.4f A* %.3f'%(s/2,zmax(s/2,1),2/s))
for a1,a2 in ((1,1.5),(1,2),(1.5,2),(2,3),(2,4),(1,4)):
    K=2/3*log(4);x=K*(1/a1-1/a2)/log(a2/a1);v=rd(x); print('較正',a1,a2,'x %.4f'%x,{k:(round(v[k]['b'],3),round((a2/a1)**v[k]['l']-1,3)) for k in v})
json.dump(out,open(sys.argv[1]+'/scan.json','w'),ensure_ascii=False,indent=1)
