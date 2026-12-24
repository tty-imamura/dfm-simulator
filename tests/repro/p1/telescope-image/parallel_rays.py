# 1 次に落とさない計算(2 次元・c = 1・V = β = 1e-3): 平らな波を −z へ打ち、並んだ 5 本の光線を追い、着いた面での〈光線の向き〉と〈同じ時刻の面の向き〉を別々に読む → parallel_rays.json
# 光線の読み: (A) 光の向きは場の傾きだけで回る/(R1) 境で、止まった枠の速度 c k + u を保ち、向きを取り直す/(R2) 波面の式 dk/ds = −∇(u·k)/c。
# 〈光線の向き〉と〈像の向き〉(同じ時刻に着く面に直角の向き)を、別々に出す。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/parallel_rays.py <出力の階>
import numpy as np, json, sys
b=1e-3
def chi(r,kind):
    if kind=='sharp': f=.5*(1-np.tanh((r-1)/.05)); return f,-.5/.05/np.cosh(np.clip((r-1)/.05,-300,300))**2
    f=1/(1+r*r); return f,-2*r*f*f
def U(x,z,t,V,kind,irr):
    X=x-V[0]*t; Z=z-V[1]*t; r=np.hypot(X,Z)+1e-12; f,df=chi(r,kind); q=irr*(V[0]*X+V[1]*Z)*df/r
    return f*V[0]+q*X, f*V[1]+q*Z
def rhs(y,t,law,V,kind,irr):
    x,z,kx,kz=y; h=1e-4; a=(t,V,kind,irr); ux,uz=U(x,z,*a)
    xp=U(x+h,z,*a); xm=U(x-h,z,*a); zp=U(x,z+h,*a); zm=U(x,z-h,*a); tp=U(x,z,t+h,V,kind,irr); tm=U(x,z,t-h,V,kind,irr)
    uxx,uzx=(xp[0]-xm[0])/2/h,(xp[1]-xm[1])/2/h; uxz,uzz=(zp[0]-zm[0])/2/h,(zp[1]-zm[1])/2/h
    vx,vz=kx+ux,kz+uz
    if law=='A': gx=gz=0*x
    if law=='R1': gx=-(vx*uxx+vz*uxz+(tp[0]-tm[0])/2/h); gz=-(vx*uzx+vz*uzz+(tp[1]-tm[1])/2/h)
    if law=='R2': gx=-(uxx*kx+uzx*kz); gz=-(uxz*kx+uzz*kz)
    d=gx*kx+gz*kz; return np.array([vx,vz,gx-d*kx,gz-d*kz])
out={}
for kind in ('sharp','mean2'):
  for irr in (0,1):
    for vn,V in (('横',(b,0)),('45度',(b/2**.5,b/2**.5))):
      for x0 in (0.,.4):
        for law in ('A','R1','R2'):
          L=400. if kind=='mean2' else 4.; T=L-0.1
          xs=x0+np.linspace(-.02,.02,5); t=-T; y=np.array([xs,0*xs+L-T*0,0*xs,0*xs-1]); y[1]=0.0+T
          while t<0:
              r=np.hypot(y[0],y[1]).min(); dt=min(-t,.02*max(r,.15) if kind=='mean2' else .004)
              if -t<1e-12: break
              k1=rhs(y,t,law,V,kind,irr);k2=rhs(y+dt/2*k1,t+dt/2,law,V,kind,irr);k3=rhs(y+dt/2*k2,t+dt/2,law,V,kind,irr);k4=rhs(y+dt*k3,t+dt,law,V,kind,irr)
              y=y+dt/6*(k1+2*k2+2*k3+k4); t+=dt
          # 同時刻 t=0 の波面: 点 (x,z) の並び。面に直角の向き
          sl=np.polyfit(y[0]-x0,y[1],1)[0]; ray=y[2][2]/-y[3][2]; img=sl   # 面 z=sl*x → 進む向き (sl,-1)
          key=f'{kind}|{"渦なし" if irr else "そのまま"}|V{vn}|x0={x0}|{law}'; out[key]=dict(ray=ray/b,front=img/b)
          print(f'{key:44s} 光線の折れ {ray/b:+.4f}  面の折れ {img/b:+.4f} (β 単位。満額 = {-V[0]/b:+.4f})')
json.dump(out,open(sys.argv[1]+'/parallel_rays.json','w'),indent=1,ensure_ascii=False)
