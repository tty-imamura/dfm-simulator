# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/moon-range/two.py > tests/repro/p3/moon-range/two.txt
# 地球と月だけ(太陽の GM = 0)。光は今のまま・往復の時間・8 年・1 日 1 点(+0.37 日刻みの確かめ)
import lib
from lib import *
import json
o={}
g0=np.array([1e-20,GMEM,GMM]);s,_=base();yrs=8
lib_base=lib.base
lib.base=lambda shift=0.0:(s,g0)
kk=[6,7,8,9,10,11,13]
def J_():
    p=np.concatenate([s,g0]);J=np.zeros((int(yrs*365.25)+1,15))
    for k in kk:
        a=p.copy();b=p.copy();a[k]+=STEP[k]*.1;b[k]-=STEP[k]*.1
        J[:,k]=(run(0,a[:12],a[12:],yrs,opt=0)-run(0,b[:12],b[12:],yrs,opt=0))/.2
    return J
J=J_()
for m in(1,2,5,4):
    for free,bias,t in(('state',False,'月の状態だけ(GM は固定)'),('moon',False,'月の状態と GM(地球と月)'),('moon',True,'さらに距離の一定のずれ')):
        R_=lib.fit(m,0,yrs,free=free,J=J,bias=bias,iters=8);d=dict(rms=R_['rms'],max=float(abs(R_['res']).max()),dGM=float(R_['p'][13]/GMEM-1),mean=float(R_['res'].mean()),b=float(R_['b']));o[f'{m}/{t}']=d
        print(m,t,'残り rms %.4f mm 最大 %.4f mm 平均 %.4f mm・GM の動き %.3e・ずれ %.3f mm'%(d['rms']*1e3,d['max']*1e3,d['mean']*1e3,d['dGM'],d['b']*1e3))
print('GM_E/c² = %.4f mm・11/3 倍 %.3f mm・GM の相対 11 GM/(c²a) = %.3e'%(GMEM/C/C*1e3,GMEM/C/C*1e3*11/3,11*GMEM/C/C/AM))
print('人工衛星(軌道 12270 km)で同じ式: 11 GM/(c²a) = %.3e・月との差 %.3e(地球の GM の幅 2e-9〔文献の値・原典は未照合〕)'%(11*GMEM/C/C/1.227e7,11*GMEM/C/C*(1/1.227e7-1/AM)))
json.dump(o,open(os.path.join(HERE,'two.json'),'w'),ensure_ascii=False,indent=1)
