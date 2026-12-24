# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/rates37.py > tests/repro/p3/moon-range/rates37.txt
# 37.2 年の、近点・交点の率と、当て直した後の 2 つの式の差
from lib import *
import json
def el(S):
    x,v=S[:,:3],S[:,3:6];h=np.cross(x,v);R=np.linalg.norm(x,axis=1)[:,None];mu=GMEM
    ev=np.cross(v,h)/mu-x/R;Om=np.unwrap(np.arctan2(h[:,0],-h[:,1]))
    n=np.array([np.cos(Om),np.sin(Om),0*Om]).T;hh=h/np.linalg.norm(h,axis=1)[:,None];m=np.cross(hh,n)
    w=np.unwrap(np.arctan2((ev*m).sum(1),(ev*n).sum(1)));lon=np.unwrap(np.arctan2((x*m).sum(1),(x*n).sum(1)))
    return Om,Om+w,Om+lon
def slope(y,every):
    t=np.arange(len(y))*every;c=[np.ones_like(t),t]
    for a in ARGS.values():
        w=r(1)*sum(F[k]*v for k,v in a.items());c+=[np.cos(w*t),np.sin(w*t)]
    for k in(1,2):
        for w in(2*math.pi/(8.85*YR/2),2*math.pi/(18.6*YR/2),2*math.pi/205.9,2*math.pi/173.31):c+=[np.cos(k*w*t),np.sin(k*w*t)]
    return float(np.linalg.lstsq(np.array(c).T,y,rcond=None)[0][1])*YR
yrs=37.2;s,gm=base();o={};EV=2.0
_,S0=run(0,s,gm,yrs,every=EV,st=True);O,P,Lm=el(S0);w=np.hanning(len(O))
sl=[slope(z,EV) for z in(O,P,Lm)];print('ニュートン・太陽だけ: 交点 %.4f 年・近点 %.4f 年・恒星月 %.6f 日'%(-2*math.pi/sl[0],2*math.pi/sl[1],2*math.pi/sl[2]*YR));o['newton']=dict(node=-2*math.pi/sl[0],peri=2*math.pi/sl[1])
MAS=math.degrees(1)*3600e3
# 位置の 3 成分(月は地球から・地球は太陽から)を、ニュートンの道へ当てる。太陽と月の GM は固定。1/c² を 100 分の 1 にして一次だけを取る
eps=0.01;idx=list(range(12))+[13];N=len(O)
def vec(S):return np.concatenate([S[:,:3].ravel(),S[:,6:9].ravel()*0.01])
p0=np.concatenate([s,gm]);A=[]
for k in idx:
    a=p0.copy();b=p0.copy();a[k]+=STEP[k]*.1;b[k]-=STEP[k]*.1
    A.append((vec(run(0,a[:12],a[12:],yrs,every=EV,st=True)[1])-vec(run(0,b[:12],b[12:],yrs,every=EV,st=True)[1]))/.2)
A=np.array(A).T;sc=np.sqrt((A**2).mean(0));y=vec(S0)
for m,q in((3,10.),(1,10.),(2,10.),(4,10.),(4,6.),(4,4.),(5,10.)):
    p=p0.copy()
    for it in range(4):
        S=run(m,p[:12],p[12:],yrs,every=EV,st=True,epf=eps,q=q)[1];res=y-vec(S);c=np.linalg.lstsq(A/sc,res,rcond=None)[0]/sc
        rm=np.sqrt((res**2).mean())
        if it<3:
            for j,k in enumerate(idx):p[k]+=c[j]*STEP[k]
    O1,P1,L1=el(S);d=[slope(a-b,EV)*MAS/eps for a,b in((O1,O),(P1,P),(L1,Lm))];e=[slope((a-b)[:N//2],EV)*MAS/eps for a,b in((O1,O),(P1,P),(L1,Lm))]
    o[f'{m}/q{q}']=dict(node=d[0],peri=d[1],lon=d[2],half=e,rms=rm/eps);print('q',q,{3:'1PN',1:'受け手',2:'対称',4:'引きだけ',5:'局所重力だけ'}[m],'足し(ミリ秒角/年): 交点 %.2f 近点 %.2f 平均経度 %.3f'%tuple(d),'前の半分',np.round(e,2),'rms/ε %.3f m'%(rm/eps),flush=True)
json.dump(o,open(os.path.join(HERE,'rates37.json'),'w'),indent=1)
