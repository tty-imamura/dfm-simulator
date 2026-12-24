# 年周・日周の光行差、直交する腕に残る速さ、1925 年の形の水平の環を、27 通りの置き方で並べる → main.json
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/residual-speed/main.py <出力の階> [置き方の名 …](名を書かなければ全部 —— 約 8 分)
# 置き方の名 = 光線の形 | n と重みの冪 | 地球の中身(pt 1 点・uni 一様な球・3lay 3 層)| 銀河を入れるか。pot = 渦の無い動き。
# annual の並び [K, S, 残りの最大](秒角)・diurnal の並び [Kd, 自転の速さ/c, 残りの最大, 点の数](秒角)・local の ring は縞、arm は [並進だけ, 自転も](m/s)
from field import *
import json,sys,time
YR=365.25636*86400; out={'inputs':dict(V0=V0,kappa=V0/c/AS,rho_core=float(ro*rb),rho_mantle=float(rm*rb),Vg=Vg)}
OBL=np.radians(23.4393)
def basis(s):
    a=np.array([0,0,1.]) if abs(s[2])<.9 else np.array([1.,0,0]); e=np.cross(a,s); e/=np.linalg.norm(e); return e,np.cross(s,e)
stars={'pole':ecl(0,90.),'plane':ecl(0,0.)}
def annual(m,N):
    r={}
    for nm,s in stars.items():
        t=(np.arange(24)+.5)/24*YR; E,V=orbit(t)
        if nm=='plane': ok=(-E@s)/AU<0.5; t=t[ok];E=E[ok];V=V[ok]
        e1,e2=basis(s); dirs=[(0,0)]+[(z,az) for z in (30,60) for az in (0,90,180,270)]
        T=np.repeat(t,len(dirs)); nh=[]
        for z,az in dirs: nh.append(np.cos(np.radians(z))*s+np.sin(np.radians(z))*(np.cos(np.radians(az))*e1+np.sin(np.radians(az))*e2))
        nh=np.tile(np.array(nh),(len(t),1)); a=seen(m,s,nh,T,N=N).reshape(len(t),len(dirs),3)
        perp=lambda v:v-(v@s)[:,None]*s
        p=perp(V)/V0; q=perp(-E)/AU       # 望遠鏡が進む向きへ、星は寄って見える → +V⊥
        for j,(z,az) in enumerate(dirs):
            d=np.stack([a[:,j]@e1,a[:,j]@e2],1)/AS; P=np.stack([p@e1,p@e2],1);Q=np.stack([q@e1,q@e2],1)
            M=np.concatenate([np.stack([P[:,i],Q[:,i],1.*(i==0)+0*P[:,0],1.*(i==1)+0*P[:,0]],1) for i in (0,1)]); b=np.concatenate([d[:,0],d[:,1]])
            use=[i for i in range(4) if np.abs(M[:,i]).max()>1e-9]; x=np.linalg.lstsq(M[:,use],b,rcond=None)[0]; res=b-M[:,use]@x
            f=dict(zip(use,x)); r[f'{nm}|{z}|{az}']=[float(f.get(0,0)),float(f.get(1,0)),float(np.abs(res).max())]
    return r
def eq2ecl(v): x,y,z=v[...,0],v[...,1],v[...,2]; return np.stack([x,np.cos(OBL)*y+np.sin(OBL)*z,-np.sin(OBL)*y+np.cos(OBL)*z],-1)
def site(lat,th): la=np.radians(lat); return eq2ecl(np.stack([np.cos(la)*np.cos(th),np.cos(la)*np.sin(th),0*th+np.sin(la)],-1)), eq2ecl(np.stack([-np.sin(th),np.cos(th),0*th],-1))
def diurnal(m,N):
    r={}
    for nm,lat in (('plane',0.),('pole',52.)):
        s=stars[nm]; th=(np.arange(48)+.5)/48*2*np.pi; n,e=site(lat,th); ok=(n@s)>=0.5; n,e=n[ok],e[ok]
        vr=Om*R*np.cos(np.radians(lat)); t=np.full(len(n),.75*YR)
        a=seen(m,s,n,t,Vrot=vr*e,N=N); e1,e2=basis(s); pr=e-(e@s)[:,None]*s
        d=np.concatenate([a@e1,a@e2])/AS; M=np.concatenate([np.stack([pr@v,1.*(i==0)+0*pr[:,0],1.*(i==1)+0*pr[:,0]],1) for i,v in enumerate((e1,e2))])
        x=np.linalg.lstsq(M,d,rcond=None)[0]; r[nm]=[float(x[0]),float(vr/c/AS),float(np.abs(d-M@x).max()),int(ok.sum())]
    return r
gx,gw=np.polynomial.legendre.leggauss(8)
def local(m):
    r={}; lam=5700e-10; la=41+46/60; a,b=2010*.3048,1113*.3048
    Ns=[]
    for sn in range(4):
        t0=np.array([sn/4*YR]); E,V=orbit(t0)
        for th0 in np.arange(24)/24*2*np.pi:
            n0,e0=site(la,np.array([th0])); n0,e0=n0[0],e0[0]; no=np.cross(n0,e0); I=0
            cs=[(-a/2,-b/2),(a/2,-b/2),(a/2,b/2),(-a/2,b/2)]
            for i in range(4):
                p,q=np.array(cs[i]),np.array(cs[(i+1)%4]); w=(gx+1)/2
                pts=p+(q-p)*w[:,None]; X=R*n0+pts[:,:1]*e0+pts[:,1:]*no
                X=X/np.linalg.norm(X,axis=1,keepdims=True)*(R+1); dl=(q-p)[0]*e0+(q-p)[1]*no
                u=m.u(X+E,np.repeat(E,8,0),np.repeat(V,8,0)); om=Om*eq2ecl(np.array([0,0,1.]))
                I+=((V-u+np.cross(om,X))@dl*gw/2).sum()
            Ns.append(2*I/(lam*c))
    r['ring']=[float(np.mean(Ns)),float(np.min(Ns)),float(np.max(Ns))]
    for lat in (0.,41.5):
        wt=[];wa=[]
        for sn in range(4):
            E,V=orbit(np.array([sn/4*YR])); th=np.arange(48)/48*2*np.pi; n,e=site(lat,th); X=(R+1)*n
            w=V-m.u(X+E,np.repeat(E,48,0),np.repeat(V,48,0)); h=w-(w*n).sum(1)[:,None]*n; wt.append(np.linalg.norm(h,axis=1)); wa.append(np.linalg.norm(h+Om*R*np.cos(np.radians(lat))*e,axis=1))
        r[f'arm{lat:g}']=[float(np.max(wt)),float(np.max(wa))]
    return r
cases=[(f'{L}|n{n}|{l}|{"gal" if g else "nogal"}',dict(law=L,n=n,lay=l,gal=g)) for L in 'AB' for n in (1,2,3) for l in (('pt',) if n==1 else ('pt','uni','3lay')) for g in ((True,False) if l=='pt' else (True,))]
cases+=[(f'Bpot|n{n}|pt|gal',dict(law='B',n=n,kind='p')) for n in (1,2,3)]+[('Bpot0|F|',dict(law='B',kind='p0')),('Apot|n2|pt|gal',dict(law='A',n=2,kind='p')),('C|sun|',dict(law='C')),('C|gal|',dict(law='C',frame='gal'))]
if __name__=='__main__':
    only=sys.argv[2:]
    for nm,kw in cases:
        if only and nm not in only: continue
        T=time.time(); m=Mod(**kw); o=dict(annual=annual(m,1000),diurnal=diurnal(m,1000),local=local(m))
        if nm in ('A|n2|pt|gal','B|n1|pt|gal','B|n2|pt|gal','B|n3|3lay|gal','B|n3|uni|gal','Bpot|n2|pt|gal','Bpot0|F|','B|n2|3lay|gal'):
            o['annual_2N']=annual(m,2000); o['diurnal_2N']=diurnal(m,2000)
        out[nm]=o; an=o['annual']; w=lambda k,f:f([v[k] for v in an.values()])
        print(f"{nm:20s} K {w(0,min):.4f}..{w(0,max):.4f} |S|max {max(abs(v[1]) for v in an.values()):.4f} res {w(2,max):.4f} | diur {[[round(x,4) for x in v] for v in o['diurnal'].values()]} | ring {[round(x,5) for x in o['local']['ring']]} | arm {o['local']['arm0']} {o['local']['arm41.5']} {time.time()-T:.0f}s",flush=True)
        json.dump(out,open(sys.argv[1]+'/main.json','w'),indent=0,ensure_ascii=False)
