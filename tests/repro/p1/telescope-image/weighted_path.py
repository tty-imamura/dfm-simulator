# 年周の光行差を、視線を遡る 1 次(u/c)の積分で、3 つの読みで出す → weighted_path.json(並び [K, 残りの最大] 秒角・鍵 z = 天頂角・p = 重みの冪)
# 読み: 甲 = 境で光の向きが速度の差 ÷ c だけ変わる/乙 = 波の面が境で途切れずに繋がり、面で運ばれる(振動数 c|k| + u·k)/丙 = 位置は運ばれ、向きは回らない
# 条件: 速さの一次の形・決める空間が、境で 1 回で切り替わる置き方。質量・距離・速さは、文献の値・原典は未照合。
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/weighted_path.py <出力の階>
import numpy as np, json, sys
c=299792458.; AS=206264.806; AU=1.495978707e11; RE=6.371e6
V=29784.; GMs=1.32712e20; GMe=3.986e14; GMg=1.32712e20*1e11; Rg=8.2*3.0857e19; Vg=232e3
out={}
Z=0.
# 銀河の中心の枠で書く: 遠方の u = 0(銀河)・太陽 Vg・地球 Vg+V
def flow(p,x,ph,tilt=60.2):
    """重みつき平均 u(x)。原点 = 地球。p = 次数。galaxy は一様な重み"""
    e=np.array([np.cos(ph),np.sin(ph),0.]); ve=V*np.array([-np.sin(ph),np.cos(ph),0.])
    t=np.radians(tilt); vs=Vg*np.array([np.cos(t),0,np.sin(t)])
    rs=np.linalg.norm(x+AU*e,axis=-1); re=np.linalg.norm(x,axis=-1)
    we=GMe/re**p; ws=GMs/rs**p; wg=GMg/Rg**p
    return ((we+ws)[:,None]*vs+we[:,None]*ve)/(we+ws+wg)[:,None], vs+ve
def path(k,n=60000,far=1e17,h=0.):
    s=np.concatenate([[0],np.logspace(2,np.log10(far),n)]); up=-k  # 観測点は、星の側の地表(RE)から
    return s, RE*(np.cos(Z)*up+np.sin(Z)*np.cross(up,[.6,.48,.64])/np.linalg.norm(np.cross(up,[.6,.48,.64])))+np.outer(s,up)
def run(p,rule,h=0.):
    """年周の当てはめ。返り: 星 2 つで (sin,cos) 成分の大きさ K と、V に直角・逆位相の残り"""
    res={}
    for name,star in (('極',np.array([0,0,1.])),('黄道面',np.array([1.,0,0]))):
        k=-star; T=[];M=[]
        a=np.array([1.,0,0]) if name=='極' else np.array([0,1.,0]); b=np.cross(star,a)
        for ph in np.arange(0,2*np.pi,2*np.pi/24):
            s,x=path(k,h=h); u,vobs=flow(p,x,ph)
            perp=lambda w: np.array([w@a,w@b])
            geo=perp(vobs-u[0])/c           # 丙: 受け手が空間に対して動く分だけ
            if rule=='丙': d=geo
            elif rule=='甲': # 向きが、道に沿った u_perp の変わりだけ変わる。数値で足す
                du=np.diff(u,axis=0); d=geo+perp(u[0]-u[-1])/c
                chk=np.array([-(du@a).sum(),-(du@b).sum()])/c; assert np.allclose(chk,perp(u[0]-u[-1])/c,atol=1e-12)
            elif rule=='乙': # 位相を場に対する距離で数える: 横の傾き = ∂_perp ∫ u_par ds /c
                eps=(1e-3*np.linalg.norm(x,axis=1))[:,None]; g=[]
                for q in (a,b):
                    up_,_=flow(p,x+eps*q,ph); um_,_=flow(p,x-eps*q,ph)
                    f=((up_-um_)@k)/(2*eps[:,0]); g.append(np.sum(.5*(f[1:]+f[:-1])*np.diff(s)))
                d=geo+np.array(g)/c  # 着く時刻の横の傾き → 面の向き
            T.append(d); 
        T=np.array(T)*AS; ph=np.arange(0,2*np.pi,2*np.pi/24)
        ideal=np.array([[ (V*np.array([-np.sin(q),np.cos(q),0]))@a,(V*np.array([-np.sin(q),np.cos(q),0]))@b] for q in ph])/V
        T0=T-T.mean(0); K=(T0*ideal).sum()/(ideal**2).sum(); r=T0-K*ideal
        res[name]=(round(float(K),4),round(float(np.sqrt((r**2).sum(1)).max()),4))
    return res
for zd in (0,60):
  Z=np.radians(zd)
  for p in (1,2,3):
    for rule in ('丙','甲','乙'):
        out[f'z{zd}_p{p}_{rule}']=run(p,rule); print(zd,p,rule,out[f'z{zd}_p{p}_{rule}'])
json.dump(out,open(sys.argv[1]+'/weighted_path.json','w'),ensure_ascii=False,indent=1)
