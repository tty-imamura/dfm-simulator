# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/main.py 8 > tests/repro/p3/moon-range/main_8.txt
# 3 体・地球の中心と月の中心の間の、光の往復。1PN の列で作った距離へ、初めの状態・GM・一定のずれを決め直して当てた残り。引数 = 弧の年数(8 か 3)
from lib import *
import json,sys
NAME={0:'ニュートン',1:'受け手n2+引き',2:'対称n4+引き',4:'引きだけ',5:'受け手n2だけ',6:'受け手(ψは太陽だけ)+引き'}
out=[];YL=[float(z) if '.' in z else int(z) for z in sys.argv[1].split(',')]
def one(m,o,yrs,J,free,bias,mask=None,shift=0,tag='',every=1.0):
    R_=fit(m,o,yrs,every,free=free,J=J,bias=bias,mask=mask,shift=shift,iters=12);a,l=harm(R_['res'],every,mask)
    s,gm=base(shift);top=sorted(a.items(),key=lambda z:-z[1])[:6]
    d=dict(mode=NAME[m],light='BE'[o],years=yrs,free=free,bias=bias,tag=tag,rms=R_['rms'],max=float(abs(R_['res'][mask] if mask is not None else R_['res']).max()),dGM=[float(z) for z in R_['p'][12:]/gm-1],b=float(R_['b']),dEMB=[float(np.linalg.norm(R_['p'][:3]-s[:3])),float(np.linalg.norm(R_['p'][6:9]-s[6:9]))],amp=a,left=l,conv=R_['hist'][-3:]);out.append(d)
    print(f"{tag:10}{d['mode']:14}光{d['light']} {yrs}年 {free:5} ずれ{int(bias)} rms {d['rms']:.3f} 最大 {d['max']:.2f} dGM {d['dGM'][0]:.1e} {d['dGM'][1]:.1e} {d['dGM'][2]:.1e} b {d['b']:.1f} 月の位置 {d['dEMB'][1]:.0f} m 重心 {d['dEMB'][0]:.0f} m |",' '.join(f'{k}:{v:.3f}' for k,v in top),f"| 他 {l:.3f} 収束 {d['conv'][-1]-d['conv'][0]:.1e}",flush=True)
    return R_
for yrs in YL:
    s,gm=base();J=jac(s,gm,yrs,1.0);t=np.arange(len(J));D=(297.85+12.19074912*t)%360
    print('==',yrs)
    for m in ((1,2,0,4,5,6) if yrs==8 else (1,2)):
        for o in (0,1):
            for free,bias in (('all',True),('sgS',False),('sg',False),('moon',False)):
                if yrs!=8 and free in('sgS','moon'):continue
                if m in(0,4,5,6) and free in('sgS','moon'):continue
                one(m,o,yrs,J,free,bias,tag='弧')
    if yrs==8:
        # 月と太陽の向きの差を、実の軌道から数えて新月 ±40 度を外す
        _,S=run(3,s,gm,yrs,st=True);u=S[:,:3];e=-S[:,6:9];ang=np.degrees(np.arccos((u*e).sum(1)/np.linalg.norm(u,axis=1)/np.linalg.norm(e,axis=1)));mk=ang>40
        for m in(1,2):
            for o in(0,1):one(m,o,yrs,J,'all',True,mask=mk,tag='新月外')
for sh in ((100.,1000.) if YL==[8] else ()):
    s,gm=base(sh);J=jac(s,gm,8,1.0)
    for m in(1,2):one(m,1,8,J,'all',True,shift=sh,tag=f'始点{sh:.0f}')
json.dump(out,open(os.path.join(HERE,'main_'+sys.argv[1]+'.json'),'w'),ensure_ascii=False,indent=0)
