# 別に書いた計算の共通の所: 環の核を、角の積分を式で(p=2 は初等関数・p=1 は完全楕円積分)。粗視化は半径 h の軟化(1/r^p → 1/(r²+h²)^{p/2})。上の階の台本の字は使っていない
import json,csv,math,os,numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.abspath(os.path.join(HERE,'../../../../..'))
FIX=os.path.join(ROOT,'tests/fixtures/ngc3198-rotmod-w329b.json');CSV=os.path.join(ROOT,'paper/data/cluster-galaxy-observations.csv')
G=4.30091e-6;T=json.load(open(FIX))['rows'];R=np.array([t['R'] for t in T]);V=np.array([t['Vobs'] for t in T],float);E=np.array([t['errV'] for t in T],float)
gas=np.array([t['Vgas']*abs(t['Vgas']) for t in T]);dsk=np.array([t['Vdisk']**2 for t in T])
def N43(y):return gas+y*dsk
sg=[(float(r[1].split('r=')[1].split(' ')[0]),float(r[2])) for r in csv.reader(open(CSV)) if len(r)>2 and r[0]=='NGC 3198' and r[1].startswith('sigma_hi')]
sr,sv=np.array(sg).T
SIG=lambda y:(lambda x:3.828e10*y/(2*math.pi*3.14**2)*np.exp(-x/3.14)+1.33e6*np.interp(x,sr,sv,right=0.))
def KE(m):
  a=np.ones_like(m);b=np.sqrt(1-m);c2=m/2;f=.5
  for _ in range(12):
    c=(a-b)/2;a,b=(a+b)/2,np.sqrt(a*b);f*=2;c2=c2+f*c*c
  K=math.pi/(2*a);return K,K*(1-c2)
X=np.concatenate([np.linspace(.5,30,60),np.linspace(31,50,20)]);n=len(X);RM=50.
def interpM(x):  # 節の値 → x の値(区間線形・内側は R に比例)
  M=np.zeros((len(x),n));lo=x<X[0];M[lo,0]=x[lo]/X[0];h=~lo;j=np.clip(np.searchsorted(X,x[h])-1,0,n-2);t=(x[h]-X[j])/(X[j+1]-X[j]);i=np.where(h)[0];M[i,j]=1-t;M[i,j+1]+=t;return M
def derM(x):
  M=np.zeros((len(x),n));lo=x<X[0];M[lo,0]=1/X[0];h=~lo;j=np.clip(np.searchsorted(X,x[h])-1,0,n-2);i=np.where(h)[0];M[i,j]=-1/(X[j+1]-X[j]);M[i,j+1]=1/(X[j+1]-X[j]);return M
gx,gw=np.polynomial.legendre.leggauss(160)
def kern(sig,p,h):
  """返す: Wo, O(源の公転の角速度の重みの和 × 節の速さ), S_H, T_H(半渦度)"""
  Wo=np.zeros(n);O=np.zeros((n,n));SH=np.zeros((n,n));TH=np.zeros((n,n))
  for i,r in enumerate(X):
    xs=[];ws=[]
    for sgn,L in((-1,r),(1,RM-r)):
      if L<=1e-9:continue
      tm=math.asinh(L/h);t=(gx+1)*tm/2;d=h*np.sinh(t);xs.append(r+sgn*d);ws.append(gw*tm/2*h*np.cosh(t))
    x=np.concatenate(xs);w=np.concatenate(ws);k=x>1e-9;x=x[k];w=w[k];A=r*r+x*x+h*h;B=2*r*x
    if p==2:I0=2*math.pi/np.sqrt((A-B)*(A+B));I1=(A*I0-2*math.pi)/B
    else:
      K,Ee=KE(2*B/(A+B));q=np.sqrt(A+B);I0=4*K/q;I1=(A*I0-4*q*Ee)/B
    m=sig(x)*x*w;Wo[i]=(m*I0).sum();P=interpM(x);Q=derM(x);hh=(P/x[:,None]+Q)/2
    O[i]=(m*I0/x)@P;SH[i]=(m*I1)@P+(m*(r*I0-x*I1))@hh;TH[i]=(m*I0)@hh
  return Wo,O,SH,TH
def Nx(y):
  z=np.interp(np.log(np.clip(X,R[0],R[-1])),np.log(R),N43(y));return np.where(X>R[-1],z*R[-1]/X,np.where(X<R[0],z*(X/R[0])**2,z))
# d/dlnR: 局所の 2 次(5 点の最小二乗)
DL=np.zeros((n,n));lx=np.log(X)
for i in range(n):
  a=max(0,min(n-5,i-2));z=lx[a:a+5]-lx[i];DL[i,a:a+5]=np.linalg.pinv(np.vander(z,3))[1]
def solve(ker,Ws,N,form,kind,rot='O',V0=None):
  Wo,O,SH,TH=ker;den=(Ws+Wo)[:,None];a=Ws/(Ws+Wo);S=(X[:,None]*O if rot=='O' else SH)/den
  if form=='M' and rot=='O': # U=D=R<Ω>。線形
    v=np.linalg.solve(np.eye(n)-S,np.sqrt(np.maximum(N*(a if kind=='carry' else 1.),0)));return v
  if kind=='A':
    M=S;return np.linalg.solve(np.eye(n)-M,(a if True else 1)*np.sqrt(np.maximum(N,0)))
  q=N*(a if kind=='carry' else 1.)
  D={'M':X[:,None]*(O if rot=='O' else TH)/den,'L':DL@S,'W1':(S+DL@S)/2,'B':0*S}[form];I=np.eye(n);v=np.sqrt(np.maximum(q,1)) if V0 is None else V0.copy()
  for _ in range(60):
    p1=v-S@v;p2=v-D@v;F=p1*p2-q;J=p2[:,None]*(I-S)+p1[:,None]*(I-D);dx=np.linalg.solve(J,-F);t=1.;f0=np.abs(F).max()
    while t>1e-4 and not np.abs((v+t*dx-S@(v+t*dx))*(v+t*dx-D@(v+t*dx))-q).max()<f0:t/=2
    if t<=1e-4:return v if f0<1e-5 else None
    v=v+t*dx
    if np.abs(t*dx).max()<1e-8:
      return v if (v-S@v>0).all() and (v>0).all() else None
  return None
at=lambda v,x:np.interp(x,X,v)
