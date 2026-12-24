# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/precession/avg.py > tests/repro/p3/precession/avg.txt
# 局所(太陽)の Ω の形 −(A/r³)(ŝ − k (n·ŝ) n) の k を omega_app.json の数から当て、公転で平均した合成を出す。横の avg.json を書き直す
import os; HERE=os.path.dirname(os.path.abspath(__file__))
import json,sys,numpy as np
A=json.load(open(os.path.join(HERE,'omega_app.json'))); L=np.array(A['L']); st=np.array(A['none']['st']); s0=np.array(A['none']['s0']); sp=np.array(A['none']['sp']); N=A['NAME']
u=lambda a:a/np.linalg.norm(a); nn=np.linalg.norm; ang=lambda a,b:float(np.degrees(np.arccos(np.clip(u(a)@u(b),-1,1)))); S=s0[0]*np.sign(sp[0]); gal=np.array(A['main']['W'][2])-np.array(A['none']['W'][2]); K=nn(gal); out={}
for i in (1,2,3,5,6,11,13,14):
    d=st[i,:3]-st[0,:3]; r=nn(d); n=d/r; W=np.array(A['sunonly']['W'][i])
    M=np.array([-S,(n@S)*n]).T/r**3; (a,b),res,_,_=np.linalg.lstsq(M,W,rcond=None); k=b/a; err=nn(M@[a,b]-W)/nn(W)
    host={6:[6,7,8,9,10],3:[3,4],11:[11,12],14:[14,15]}.get(i,[i]); m=st[host,6]; x=(st[host,:3]*m[:,None]).sum(0)/m.sum()-st[0,:3]; v=(st[host,3:6]*m[:,None]).sum(0)/m.sum()-st[0,3:6]; p=u(np.cross(x,v))
    G=6.674; mu=G*(st[0,6]+m.sum()); aa=1/(2/nn(x)-v@v/mu); e=nn(np.cross(v,np.cross(x,v))/mu-u(x)); 
    # 数値の平均(時間平均 —— 楕円)
    ev=u(np.cross(v,np.cross(x,v))/mu-u(x)); q=np.cross(p,ev); f=(np.arange(20000)+.5)*2*np.pi/20000; R=aa*(1-e*e)/(1+e*np.cos(f)); nv=np.outer(np.cos(f),ev)+np.outer(np.sin(f),q); w=R*R
    Wl=a*(-S[None,:]+k*(nv@S)[:,None]*nv)/R[:,None]**3; av=(Wl*w[:,None]).sum(0)/w.sum(); C=Wl+gal; av2=av+gal; sg=np.sign(sp[i])*s0[i]; mag=np.linalg.norm(C,axis=1)
    def az(P): sd=-np.cross(av2,sg); z=np.cross(P,sg); return float(z@sd/(z@z))/K
    o=out[N[i]]=dict(A=a,k=k,fitErr=err,avgLoc=nn(av)/K,ang_avgLoc_minusP=ang(av,-p),avgComp=nn(av2)/K,compMin=mag.min()/K,compMax=mag.max()/K,ang_comp_L=ang(av2,L),ang_comp_p=ang(av2,p),ang_s_comp=ang(sg,av2),orbitSense='同' if -av2@p>0 else '逆',spinSense='同' if -av2@sg>0 else '逆',rateL=az(L),rateP=az(p),ang_pL=ang(p,L))
    print(N[i],{x:(float('%.5g'%y) if not isinstance(y,str) else y) for x,y in o.items()})
json.dump(out,open(os.path.join(HERE,'avg.json'),'w'),ensure_ascii=False,indent=1)
