# 桁の多い計算の、小さな道具(標準の decimal だけ): 三角関数・求積(ガウス・ルジャンドル)・割線の根・第 2 種の完全楕円積分(算術幾何平均)
from decimal import Decimal, getcontext
class mp: pass
def setdps(n): getcontext().prec=n+8; globals()['pi']=_pi()
def mpf(x): return +Decimal(x)
def sqrt(x): return Decimal(x).sqrt()
def _pi():   # ガウス・ルジャンドルの反復
    a=Decimal(1);b=1/Decimal(2).sqrt();t=Decimal(1)/4;p=Decimal(1)
    for _ in range(8): an=(a+b)/2;b=(a*b).sqrt();t-=p*(a-an)**2;a=an;p*=2
    return (a+b)**2/(4*t)
def _ser(x,s):   # sin(s=1)/cos(s=0)のべき級数。x は小さく折ってから
    t=x if s else Decimal(1);r=t;n=1 if s else 0;e=Decimal(10)**(-getcontext().prec-3)
    while abs(t)>e: t=-t*x*x/((n+1)*(n+2));r+=t;n+=2
    return r
def _red(x):
    x=Decimal(x);h=pi/2;k=int((x/h).to_integral_value());return x-k*h,k%4
def sin(x):
    y,k=_red(x);return (_ser(y,1),_ser(y,0),-_ser(y,1),-_ser(y,0))[k]
def cos(x):
    y,k=_red(x);return (_ser(y,0),-_ser(y,1),-_ser(y,0),_ser(y,1))[k]
def radians(d): return Decimal(d)*pi/180
_GL={}
def _gl(n):
    key=(n,getcontext().prec)
    if key in _GL: return _GL[key]
    o=[]
    for i in range(n):
        x=cos(pi*(4*i+3)/(4*n+2))
        for _ in range(12):
            a,b=Decimal(1),x
            for k in range(2,n+1): a,b=b,((2*k-1)*x*b-(k-1)*a)/k
            dp=n*(x*b-a)/(x*x-1);dx=b/dp;x-=dx
            if abs(dx)<Decimal(10)**(-getcontext().prec+4): break
        a,b=Decimal(1),x
        for k in range(2,n+1): a,b=b,((2*k-1)*x*b-(k-1)*a)/k
        dp=n*(x*b-a)/(x*x-1);o.append((x,2/((1-x*x)*dp*dp)))
    _GL[key]=o;return o
def quad(f,pts,n=32):
    r=Decimal(0)
    for a,b in zip(pts,pts[1:]):
        a,b=Decimal(a),Decimal(b);h=(b-a)/2;m=(a+b)/2;r+=h*sum(w*f(m+h*x) for x,w in _gl(n))
    return r
def findroot(f,x0,x1=None,tol=Decimal('1e-26')):
    a,b=(x0 if isinstance(x0,tuple) else (x0,x0+Decimal('0.25')));a,b=Decimal(a),Decimal(b);fa,fb=f(a),f(b)
    for _ in range(80):
        if fb==fa or abs(b-a)<tol: break
        a,b,fa=b,b-fb*(b-a)/(fb-fa),fb;fb=f(b)
    return b
def ellipe(m):   # E(m) = K(m)·(1 − Σ 2^(n−1) c_n²)
    a=Decimal(1);b=(1-Decimal(m)).sqrt();s=Decimal(m)/2;p=Decimal(1)/2
    for _ in range(10):
        a,b,c=(a+b)/2,(a*b).sqrt(),(a-b)/2;p*=2;s+=p*c*c
    return pi/(2*a)*(1-s)
setdps(30)
