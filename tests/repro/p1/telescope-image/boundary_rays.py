# 境が鋭い球。外の空間 A は止まり、球の中の空間 B は V で動く。光線を境で折って走らせ、向きと、同じ時刻に着く面の傾きを読む → 画面(boundary_rays.txt)
# 読み 甲・乙・丙は weighted_path.py と同じ。終わりの行は、短い式の値(天体の速さ・距離は、文献の値・原典は未照合)
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/boundary_rays.py
import numpy as np
c=299792458.;AS=206264.806;V=29784.;L=2.6e8
def go(rule,x0,k=np.array([0,-1.]),U=np.array([V,0.]),Lr=L,back=2e9):
    # 発射: y=back の平面(同時)から。座標は、着く時刻に B の中心が原点に来る様に置く(境の移動は 2 次なので止める)
    p=np.array([x0,back]); b=p@k; d=np.sqrt(b*b-(p@p-Lr*Lr)); s=-b-d; q=p+s*k; t=s/c
    n=q/Lr
    if rule=='丙': kb=k.copy()
    if rule=='甲': kb=k-(U-(U@k)*k)/c
    if rule=='乙': # 振動数と、境に沿う波数を保つ: |k'| = w-k'.U
        tt=np.array([-n[1],n[0]]); kt=k@tt; K=1.
        # k'=kt*tt+kn*n, |k'|=1-k'.U/c
        f=lambda kn: np.hypot(kt,kn)-(1-(kt*(tt@U)+kn*(n@U))/c)
        kn=k@n
        for _ in range(50): kn=kn-f(kn)/((f(kn+1e-6)-f(kn-1e-6))/2e-6)
        kb=kt*tt+kn*n; kb=kb/np.linalg.norm(kb)
    v=c*kb+U; tb=-q[1]/v[1]   # 望遠鏡は y=0(B の中心の近く)
    return q[0]+v[0]*tb, t+tb, kb
for dirn,U in (('横',np.array([V,0.])),('斜め45度',V*np.array([1,-1.])/2**.5)):
  for rule in ('丙','甲','乙'):
    for xc in (0.,6.371e6):
        xs=xc+np.linspace(-5e4,5e4,5); r=[go(rule,x,U=U) for x in xs]
        X=np.array([a[0] for a in r]);T=np.array([a[1] for a in r]); kb=r[2][2]
        w=r[2][2]*c+U
        ray=np.arctan2(kb[0],-kb[1])*AS     # B で見た光線の向き
        slope=np.polyfit(X-X.mean(),T-T.mean(),1)[0]*c*AS  # 同じ時刻に着く面の傾き
        full=-U[0]/c*AS
        print(f'{dirn} {rule} 中心から{xc/1e3:.0f}km: 光線の向き {ray:8.4f}  位相の面 {slope:8.4f} 満額 {full:8.4f} 秒角')
print('--- 短い式')
print('口径1m・λ550nm の縞',V/c/550e-9,' 時刻の差 ps/m',V/c**2*1e12,' 6000km の差 us',6e6*V/c**2*1e6)
print('水 n=1.333: 静止空間・水が運ばないとき n^2 倍',20.4955*1.333**2,'自転だけ(北緯51.5)の増し',465.1*np.cos(np.radians(51.48))/c*AS*(1.333**2-1))
for n,v in (('低い軌道 7.6',7.6e3),('NH 13.97',13970.),('自転465.1',465.1),('太陽の銀河内 232',232e3),('CMB 369',369e3)): print(n,v/c*AS,'秒角')
print('Mizar 70秒角に当たる速さ km/s',70/AS*c/1e3)
g=2.32e-10; print('加速 2.32e-10 → uas/yr',g*3.15576e7/c*AS*1e6)
pc=3.0857e16
print('連星 k_eff: a=6.3e9 m, D=6.6kpc',6.3e9/(6.6e3*pc),' 星の範囲 1/r2: pc',(1e-11)**.5*8.2e3, '割合 D=1.3pc',(1e-11)**.5*8.2e3/1.3)
lat=np.radians(52.5); v=465.1*np.cos(lat); print('腕 v^2/2c^2 赤道',465.1**2/2/c**2,' 52.5度',v*v/2/c**2,' x 2.82e14Hz =',v*v/2/c**2*2.82e14)
print('曲がり×v/c 秒角',1.75*V/c)
