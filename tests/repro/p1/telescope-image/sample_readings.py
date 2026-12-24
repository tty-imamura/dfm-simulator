# アプリの本 🌗 spinlens と 💡 lensing の光線を、アプリの式の写し(share・自転 q = 2・背景 D0)で、3 つの読みで走らせる → sample_readings.json。アプリは変えていない
# 光線の読み: (A) 光の向きは場の傾きだけで回る/(R1) 境で、止まった枠の速度 c k + u を保ち、向きを取り直す/(R2) 波面の式 dk/ds = −∇(u·k)/c。
# 〈光線の向き〉と〈像の向き〉(同じ時刻に着く面に直角の向き)を、別々に出す。
# 半径は radii.json(app_rays.json の R)。走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/sample_readings.py <出力の階>
import numpy as np, json, sys, os
HERE=os.path.dirname(os.path.abspath(__file__))
def run(src,kap,law,y0,x0=-300.,dl=2.7,N=340,D0=2.,kF=1.,c0=30.,eps=2.,sub=1,RR=None):
    dl=dl/sub; p=np.array([x0,y0]); k=np.array([1.,0.])
    def f(p):
        g=np.zeros(2); u=np.zeros(2); W=D0
        for m,x,y,sp,R in src:
            d=p-np.array([x,y]); d2=d@d; inv=1/np.sqrt(d2+eps**2); g-=2*kap*m*d*inv**3; w=m*inv; W+=w
            tt=R/(R+np.sqrt(d2)); u+=kF*w*sp*tt*tt*np.array([-d[1],d[0]])
        return g,u/W,np.exp(2*kap*W)
    for i in range(N*sub):
        g,u,n=f(p); cl=c0/n; h=1e-3; J=np.array([(f(p+h*e)[1]-f(p-h*e)[1])/(2*h) for e in np.eye(2)])  # J[i,j]=d_i u_j
        if law=='A': q=0*k
        if law=='R1': q=-((k+u/cl)@J)/cl
        if law=='R2': q=-(J@k)/cl
        a=g+q; k=k+(a-(a@k)*k)*dl; k/=np.linalg.norm(k); p=p+k*dl+u*dl/cl
    v=k*(c0/f(p)[2])+f(p)[1]
    return np.arctan2(k[1],k[0]),np.arctan2(v[1],v[0])
if __name__=='__main__':
    R=json.load(open(HERE+'/radii.json')); o={}
    for nm,kap,src in (('spinlens',.005,[(2000,0,0,1.5,R['spinlens'][0])]),('lensing',1/150,[(1500,0,0,.25,R['lensing'][0]),(500,120,-90,0,R['lensing'][1])])):
        for y in (90,150,220):
            for law in ('A','R1','R2'):
                for kF in (1,0):
                    if kF==0 and law!='A' and y!=90: continue
                    a=run(src,kap,law,y,kF=kF); b=run(src,kap,law,-y,kF=kF); s=a[0]+b[0]; o[f'{nm}|{y}|{law}|kF{kF}']=dict(asym_dir=s,asym_move=a[1]+b[1],up=a[0],down=b[0]); print(nm,y,law,kF,f'非対称度(向き) {s:+.4f} 上 {a[0]:+.4f} 下 {b[0]:+.4f} ・場所を移る向き {a[1]+b[1]:+.4f}',flush=True)
    json.dump(o,open(sys.argv[1]+'/sample_readings.json','w'),indent=1)
