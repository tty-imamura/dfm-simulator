# polygon.py の続き: (1) 発射の時に 1 回だけ波長を決める列(外挿の次数が 1)(2) 環と一緒に動く時計で数える列 (3) 地球を層で足した時の、自転の取り分 q と重み → polygon2.json
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/ring-and-arm/second/polygon2.py <出力の階>
import sys,json
import numpy as np
from polygon import poly,Om
def brentq(F,a,b,xtol):   # 二分法で挟んでから、割線で締める
    fa,fb=F(a),F(b)
    for _ in range(40):
        m=(a+b)/2;fm=F(m)
        if (fm>0)==(fa>0): a,fa=m,fm
        else: b,fb=m,fm
    return a-fa*(b-a)/(fb-fa) if fb!=fa else a
o={}
for al in(0,45,90,180,225):
    for rv in(False,True):
        x=[poly(N,.5,.1,np.radians(al),recv=rv)[1] for N in(800,1600,3200)]
        y=[2*x[1]-x[0],2*x[2]-x[1]];o[f'once_{al}_{"recv" if rv else "emit"}']=(4*y[1]-y[0])/3
def T(al,d,recv,W=.5,w=.1):  # 角速度の常微分を台形で
    e=-1 if recv else 1
    f=lambda th:-(-W*np.sin(th))+0*th
    lo,hi=5.,14.
    def F(T):
        th=np.linspace(al,al+e*(2*np.pi*d+w*T),20001);s=W*np.sin(th)+d*np.sqrt(1-W*W*np.cos(th)**2)
        g=1/s;h=th[1]-th[0];return e*h*(g[0]+g[-1]+4*g[1:-1:2].sum()+2*g[2:-1:2].sum())/3-T
    lo,hi=2.,30.;return brentq(F,lo,hi,xtol=1e-13)
def clock(al,recv,W=.5,w=.1):
    r=[]
    for d in(1,-1):
        t=T(al,d,recv);tt=np.linspace(0,t,20001);a=al+(-1 if recv else 1)*w*tt;g=np.sqrt(1-(W*W+w*w-2*W*w*np.sin(a)));h=tt[1]
        r.append(20*h*(g[0]+g[-1]+4*g[1:-1:2].sum()+2*g[2:-1:2].sum())/3)
    return r[0]-r[1]
for al in(0,45,90,225):
    for rv in(False,True): o[f'clock_{al}_{"recv" if rv else "emit"}']=clock(np.radians(al),rv)
# 層の地球: 球殻 a(R=1)の 1/s^2 の平均 = ln((1+a)/(1-a))/(2a)、向き付きの平均 = ((1+a^2)<1/s^2>-1)/2
def earth(rho):
    n=400000;a=(np.arange(n)+.5)/n;m=rho(a)*a*a;m/=m.sum()
    k=np.log((1+a)/(1-a))/(2*a);W=(m*k).sum();Q=(m*((1+a*a)*k-1)/2).sum()
    return dict(weight_factor=W,q=Q/W,I=(2/3*m*a*a).sum())
o['earth_uniform']=earth(lambda a:np.ones_like(a))
rc=3480/6371
for k,(c,mn) in {'2layer_11000_4450':(11000,4450)}.items(): o['earth_'+k]=earth(lambda a:np.where(a<rc,c,mn)*1.)
o['earth_3layer']=earth(lambda a:np.where(a<rc,11000,np.where(a<5701/6371,4900,np.where(a<6346/6371,3600,2800)))*1.)
for k in('earth_uniform','earth_2layer_11000_4450','earth_3layer'):
    o[k]['u_sun']=17.974922968129047/o[k]['weight_factor']
json.dump(o,open(sys.argv[1]+'/polygon2.json','w'),ensure_ascii=False,indent=1);print(json.dumps(o,ensure_ascii=False,indent=0))
