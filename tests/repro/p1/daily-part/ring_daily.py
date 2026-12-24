# 傾いた環・水平の環が読む回りの速さの、1 日で変わる分。空間の動き u = Σ w_i v_i(地球の枠・地球は 0・重み w = 質量 ÷ 距離^n)。渦 curl u を、w_i の傾きから解析で出す → ring_daily.json と画面(ring_daily.txt)
# 数は 2Ω(Ω = 地球の自転)で割った値。own = その環が読む自転の分。S1 = 太陽日・K1 = 恒星日の成分。銀河 = 銀河の中心の重みを入れるか
# 質量・距離・速さ・観測の値は、文献の値・原典は未照合。仮定の計算の記録で、観測との一致の主張ではない。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/daily-part/ring_daily.py <出力の階>
import numpy as np, json, sys
c=299792458.; Om=7.292115e-5; R=6.378137e6; e2=0.00669438; eps=np.radians(23.4393)
Me=5.972e24; Ms=1.98847e30; Mm=7.342e22; AU=1.495978707e11; V=29784.7
rm=3.844e8; Vm=1023.; Mg=1e11*Ms; rg=8.2*3.0857e19; Vg=232e3
yr=365.25636*86400; nE=2*np.pi/yr; nM=2*np.pi/(27.321661*86400)
Rx=np.array([[1,0,0],[0,np.cos(eps),-np.sin(eps)],[0,np.sin(eps),np.cos(eps)]])
def dirs(lat,th):
    cl,sl=np.cos(lat),np.sin(lat)
    up=np.array([cl*np.cos(th),cl*np.sin(th),sl]); E=np.array([-np.sin(th),np.cos(th),0]); N=np.cross(up,E)
    return up,E,N
def pos(lat,th,h=0):
    up,E,N=dirs(lat,th); Nn=R/np.sqrt(1-e2*np.sin(lat)**2)
    return np.array([(Nn+h)*up[0],(Nn+h)*up[1],(Nn*(1-e2)+h)*up[2]])
gd=np.array([np.cos(0)*0,0,0])
lg,bg=np.radians(266.4),np.radians(-28.9)
gdir=np.array([np.cos(bg)*np.cos(lg),np.cos(bg)*np.sin(lg),np.sin(bg)])
lv,bv=np.radians(318.0),np.radians(48.3)
vdir=np.array([np.cos(bv)*np.cos(lv),np.cos(bv)*np.sin(lv),np.sin(bv)]); vdir-=gdir*(vdir@gdir); vdir/=np.linalg.norm(vdir)
def sources(t):
    L=nE*t; s=Rx@np.array([np.cos(L),np.sin(L),0])*AU; vs=Rx@np.array([-np.sin(L),np.cos(L),0])*V
    l=nM*t; m=Rx@np.array([np.cos(l),np.sin(l),0])*rm; vm=Rx@np.array([-np.sin(l),np.cos(l),0])*Vm
    # 銀河の中心の、地球に対する速度 = -(太陽の速さ) + 太陽の地球に対する速度
    return [(Ms,s,vs),(Mm,m,vm),(Mg,gdir*rg,-Vg*vdir+vs)]
def field(p,t,n,gal,earth):
    W,gW=earth(p,n); num=np.zeros(3); curl=np.zeros(3); src=sources(t); src=src if gal else src[:2]
    ws=[];gs=[];vs=[]
    for M,x,v in src:
        d=p-x; r=np.linalg.norm(d); w=M/r**n; ws.append(w);gs.append(-n*w*d/r**2);vs.append(v)
    T=W+sum(ws); gT=gW+sum(gs)
    for w,g,v in zip(ws,gs,vs):
        num+=w*v; curl+=np.cross((g*T-w*gT)/T**2,v)
    return num/T,curl
def pt(p,n):
    r=np.linalg.norm(p); return Me/r**n,-n*Me*p/r**(n+2)
def lines(ts,y):
    fs={'0':0,'日(太陽)':Om-nE,'日(恒星)':Om,'日(恒星+年)':Om+nE,'年':nE,'半日(太陽)':2*(Om-nE),'半日(恒星)':2*Om,'半日(恒星+太陽)/2':2*Om-nE}
    A=[];k=[]
    for a,f in fs.items():
        A.append(np.cos(f*ts));k.append(a)
        if f: A.append(np.sin(f*ts))
    A=np.array(A).T; q=np.linalg.lstsq(A,y,rcond=None)[0]; o={};j=0
    for a,f in fs.items():
        o[a]=float(q[j]) if not f else float(np.hypot(q[j],q[j+1])); j+=1 if not f else 2
    o['1日の振れ(半幅・最大)']=float(max((y[i:i+48].max()-y[i:i+48].min())/2 for i in range(0,len(y)-48,48)))
    return o
if __name__=='__main__':
    ts=np.arange(0,366*48)*1800.; out={}
    sites={'水平 G 49.144':(49.144,(0,0,1)),'鉛直・法線北 48.16':(48.16,(0,1,0)),'鉛直・法線東 48.16':(48.16,(1,0,0)),'鉛直・法線北 赤道':(0,(0,1,0)),
       '四面体の傾いた面・北 48.16':(48.16,(0,np.sin(np.radians(70.5288)),np.cos(np.radians(70.5288)))),
       '四面体の傾いた面・北から120 48.16':(48.16,(np.sin(np.radians(70.5288))*np.sin(np.radians(120)),np.sin(np.radians(70.5288))*np.cos(np.radians(120)),np.cos(np.radians(70.5288)))),
       '自転軸に平行 48.16':(48.16,(0,np.cos(np.radians(48.16)),np.sin(np.radians(48.16))))}
    for n in (1,2,3):
        for gal in ((False,True) if n==1 else (True,)):
            C=[]
            for lat in sorted({s[0] for s in sites.values()}):
                la=np.radians(lat); C.append((lat,np.array([ [field(pos(la,Om*t),t,n,gal,pt)[1]@d for d in (dirs(la,Om*t)[1],dirs(la,Om*t)[2],dirs(la,Om*t)[0])] for t in ts])))
            C=dict(C)
            for s,(lat,nv) in sites.items():
                nv=np.array(nv); la=np.radians(lat); y=-(C[lat]@nv)/(2*Om); o=lines(ts,y)
                own=nv[1]*np.cos(la)+nv[2]*np.sin(la); o['自分の自転の分 / 2Ω']=float(own); out[f'n={n} 銀河={gal} {s}']=o
                print(f'n={n} gal={gal} {s:26s} own={own:.4f} const={o["0"]:.3e} S1={o["日(太陽)"]:.3e} K1={o["日(恒星)"]:.3e} +1={o["日(恒星+年)"]:.3e} 半日={o["半日(太陽)"]:.1e} max={o["1日の振れ(半幅・最大)"]:.3e}  /own={o["1日の振れ(半幅・最大)"]/own if abs(own)>1e-6 else float("nan"):.3e}',flush=True)
    json.dump(out,open(sys.argv[1]+'/ring_daily.json','w'),ensure_ascii=False,indent=1)
