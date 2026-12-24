# 共通: 入力(公開の転写 fixture —— 文献の値・原典は未照合)・4 つの式・場の形・小さな LM
import json,math,os,sys
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.abspath(os.path.join(HERE,'../../../..'))
FIX=os.path.join(ROOT,'tests/fixtures/ngc3198-rotmod-w329b.json')
G=4.30091e-6
_r=json.load(open(FIX))['rows']
R=np.array([x['R'] for x in _r]);V=np.array([x['Vobs'] for x in _r],float);E=np.array([x['errV'] for x in _r],float)
def vn2(y):return np.array([x['Vgas']*abs(x['Vgas'])+y*x['Vdisk']*abs(x['Vdisk'])+x['Vbul']*abs(x['Vbul']) for x in _r])
OUT=R>=10.03
FORMS=['M','W1','L','B']
def D(fm,U,RU):return {'M':U,'W1':(U+RU)/2,'L':RU,'B':0*U}[fm]
def Vcirc(fm,U,RU,N):
  d=D(fm,U,RU);return ((U+d)+np.sqrt((U-d)**2+4*N))/2      # (V-U)(V-D)=N の順回りの根
class Spl: # 自然な 3 次の補間(x = ln R)
  def __init__(s,x,y):
    s.x=np.array(x,float);s.y=np.array(y,float);n=len(x);h=np.diff(s.x);A=np.eye(n);b=np.zeros(n)
    for i in range(1,n-1):
      A[i,i-1]=h[i-1];A[i,i]=2*(h[i-1]+h[i]);A[i,i+1]=h[i];b[i]=6*((s.y[i+1]-s.y[i])/h[i]-(s.y[i]-s.y[i-1])/h[i-1])
    s.m=np.linalg.solve(A,b)
  def __call__(s,t):
    t=np.atleast_1d(np.asarray(t,float));i=np.clip(np.searchsorted(s.x,t)-1,0,len(s.x)-2);h=s.x[i+1]-s.x[i];a=(s.x[i+1]-t)/h;b=(t-s.x[i])/h;m=s.m
    y=a*s.y[i]+b*s.y[i+1]+((a**3-a)*m[i]+(b**3-b)*m[i+1])*h*h/6
    d=(s.y[i+1]-s.y[i])/h+((-(3*a*a-1))*m[i]+(3*b*b-1)*m[i+1])*h/6
    return y,d
# 場の形: params -> (U, dU/dlnR)
def f_C1(p,x):O,c=p;s=(x/c)**2;U=O*x/(1+s);return U,U*(1-s)/(1+s)
def f_FL(p,x):A,c=p;q=np.sqrt(x*x+c*c);return A*x/q,A*x*c*c/q**3
def f_LN(p,x):A,B=p;return A+B*np.log(x/20),B+0*x
def f_PW(p,x):A,n=p;U=A*(x/20)**n;return U,n*U
def f_P3(p,x):O,c,n=p;s=(x/abs(c))**n;U=O*x/(1+s);return U,U*(1+s-n*s)/(1+s)
def f_C2(p,x):a=f_C1(p[:2],x);b=f_C1(p[2:],x);return a[0]+b[0],a[1]+b[1]
def f_CS(p,x):a=f_C1(p[:2],x);return a[0]+p[2]*x,a[1]+p[2]*x      # 芯の在る渦 + 剛体
FAM={'C1':(f_C1,[(6,30),(15,8),(10,20),(4,60)]),'FL':(f_FL,[(90,10),(100,20),(80,5)]),'LN':(f_LN,[(80,10)]),'PW':(f_PW,[(80,.3)]),
 'P3':(f_P3,[(8,20,1.5),(15,10,1),(7,30,2),(20,8,1.1)]),'C2':(f_C2,[(30,4,4,60),(15,8,3,60),(20,5,5,40)]),'CS':(f_CS,[(15,8,1),(10,15,.5)])}
def knots(k,lo=None,hi=None):
  xk=np.linspace(math.log(lo),math.log(hi),k)
  return (lambda p,x:tuple(np.asarray(a) for a in Spl(xk,p)(np.log(x)))),[tuple(np.linspace(60,85,k))]
def lm(res,p0,it=300):
  p=np.array(p0,float);r=res(p);l=1e-2;c=(r@r)
  for _ in range(it):
    J=np.empty((len(r),len(p)))
    for j in range(len(p)):
      h=1e-6*max(1e-2,abs(p[j]));q=p.copy();q[j]+=h;J[:,j]=(res(q)-r)/h
    if not np.isfinite(J).all():break
    A=J.T@J;g=J.T@r;ok=False
    for _ in range(12):
      try:dp=np.linalg.solve(A+l*np.diag(np.diag(A)+1e-14),-g)
      except Exception:l*=10;continue
      q=p+dp;rq=res(q)
      if np.isfinite(rq).all() and rq@rq<=c:
        done=c-rq@rq<1e-13*(1+c);p,r,c=q,rq,rq@rq;l=max(l/10,1e-12);ok=True;break
      l*=10
    if not ok or done:break
  return p,c
def fit(ff,starts,fm,x,v,e,N):
  best=None
  with np.errstate(all='ignore'):
    for s in starts:
      p,c=lm(lambda p:(Vcirc(fm,*ff(p,x),N)-v)/e,s)
      if np.isfinite(c) and (best is None or c<best[1]):best=(p,c)
  return best
