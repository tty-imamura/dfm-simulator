# (a) 宇宙全体を回した時の、ある時刻の相対の量を、分数(丸めなし)で比べる(300 組・自転も回す/公転だけ回す)(b) 時計の率が 0 に切られた天体の数(4000 配置)
# (c) アプリの本 👥 の初めの速度に Ω×r を足した時の間隔の変わりを、引きずりの無いニュートンの二体だけで出す → exact_fractions.json。乱数の種は 277
# 走らせ方(公開の木の根から): python3 -B tests/repro/p2/whole-rotation/second/exact_fractions.py <出力の階>
import json,random,sys
from fractions import Fraction as F
from math import *
out={}
random.seed(277); R=lambda s:F(random.randint(-1000*s,1000*s),997)
rot=lambda p:( (3*p[0]-4*p[1])/F(5),(4*p[0]+3*p[1])/F(5),p[2])   # z まわりの有理の回転
crs=lambda a,b:(a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0])
ad=lambda *v:tuple(map(sum,zip(*v))); sb=lambda a,b:tuple(x-y for x,y in zip(a,b)); ml=lambda a,k:tuple(x*k for x in a); dt=lambda a,b:sum(x*y for x,y in zip(a,b))
def rd(b,e2=F(1,4)):
    o=[]
    for i,(m,x,v,s) in enumerate(b):
        W=F(0);S=(F(0),)*3
        for j,(M,X,V,Z) in enumerate(b):
            if j!=i: w=M/(dt(sb(x,X),sb(x,X))+e2); W+=w; S=ad(S,ml(ad(V,crs(Z,sb(x,X))),w))
        U=ml(ad(S,ml(v,m/e2)),1/(W+m/e2)); o.append((U,sb(U,ml(S,1/W))))
    return o
ok={True:0,False:0};N=300
for _ in range(N):
    b=[(F(random.randint(1,5000),50),tuple(R(10) for _ in 'xyz'),tuple(R(3) for _ in 'xyz'),tuple(R(1) for _ in 'xyz')) for _ in range(random.randint(2,6))]
    om=(F(0),F(0),R(1)+F(1,3));V=tuple(R(3) for _ in 'xyz');a=rd(b)
    for spin in (True,False):
        B=[(m,rot(x),ad(rot(v),crs(om,rot(x)),V),ad(rot(s),om) if spin else rot(s)) for m,x,v,s in b];z=rd(B)
        good=all(z[i][1]==rot(a[i][1]) for i in range(len(b))) and all(dt(sb(z[i][0],z[j][0]),sb(B[i][1],B[j][1]))==dt(sb(a[i][0],a[j][0]),sb(b[i][1],b[j][1])) for i in range(len(b)) for j in range(i))
        ok[spin]+=good
out['exact']=dict(N=N,all_rot_equal=ok[True],orbit_only_equal=ok[False]); print(out['exact'])
# (b)
u=lambda s:(random.random()*2-1)*s; cl=0;tot=0;conf=0
for _ in range(4000):
    n=2+int(random.random()*5);b=[(10**(random.random()*6-3),[u(10) for _ in 'xyz'],[u(3) for _ in 'xyz'],[u(.5) for _ in 'xyz']) for _ in range(n)];hit=0
    for i,(U,q) in enumerate(rd(b,.25)):
        psi=sum(1e-3*b[j][0]/sqrt(dt(sb(b[i][1],b[j][1]),sb(b[i][1],b[j][1]))+.25) for j in range(n) if j!=i)
        c=exp(-2*psi)-exp(2*psi)*dt(q,q)/900<=0; cl+=c; hit|=c; tot+=1
    conf+=hit
out['clamped']=dict(bodies=tot,zero=cl,configs_with_zero=conf); print(out['clamped'])
# (c) ケプラー: 遠点 150・GM 1・v=0.0577350・T=2pi 1000
def kep(v,t,r0=150.):
    a=1/(2/r0-v*v); e=abs(r0*v*v-1); apo=r0*v*v<1; n=a**-1.5; Mm=n*t+(pi if apo else 0); E=Mm
    for _ in range(60): E-=(E-e*sin(E)-Mm)/(1-e*cos(E))
    return a*(1-e*cos(E))
v0=0.0524863881081478+0.005248638810814781;T=2*pi*1000
out['kepler']={f'Om={o}':abs(kep(v0+150*o,T)-kep(v0,T))/kep(v0,T) for o in (1e-4,1e-3)} if (v0+.15)**2<2/150 else {'Om=1e-4':abs(kep(v0+.015,T)-kep(v0,T))/kep(v0,T)}
# 向き: v_y<0(軽い星が x<0)は反時計回り = Om>0 と同じ向き → 速さは足し算
print(out['kepler'])
json.dump(out,open(sys.argv[1]+'/exact_fractions.json','w'),ensure_ascii=False,indent=1)
