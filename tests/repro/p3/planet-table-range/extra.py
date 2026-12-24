# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/extra.py > tests/repro/p3/planet-table-range/extra.txt
# rangefit3d.py の条件を替えた時の数(続き): 打ち切り rcond・離角・惑星 1 つずつに光を一緒に替えた時・本当に 1/r 型の光で合う係数
import numpy as np,rangefit3d as R,json
d=R.Dense(R.yr(1999.),R.yr(2021.2),0.25);A3=['mer4y','ven','mars']
sv=np.linalg.lstsq
for rc in(1e-9,1e-10,1e-12,1e-13):
    np.linalg.lstsq=lambda A,b,rcond=None,rc=rc:sv(A,b,rcond=rc)
    a=R.solve(d,sets=A3);b=R.solve(d,sets=A3,lightxi=-11/3);e=R.solve(d,sets=['mer314']);print('rcond',rc,a['rank'],a['rmsKm'],b['rank'],b['rmsKm'],e['rank'],e['rmsKm'])
np.linalg.lstsq=sv
for s in(['mer314'],['mer4y'],['ven'],['mars'],A3,A3+['jup','sat']):
    for lx in(0,-11/3):
        o=R.solve(d,sets=s,lightxi=lx);print(s,'光も' if lx else '光そのまま',{k:(round(v['rms']*1e3,1),round(v['mean']*1e3,2),round(v['max']*1e3,1)) for k,v in o['per'].items()},'全体 m',round(o['rmsKm']*1e3,1))
# 残りの波形: 水星 4 年(3 惑星の当て)の、内合〜外合の位相ごとの平均
o=R.solve(d,sets=A3,ret=True);t,lab,r,y=o['_r'];tm=t[lab=='mer4y'];rm=r[lab=='mer4y'];xE=R.kep(2,tm)[0];xP=R.kep(0,tm)[0]
ph=np.degrees(np.arccos((xE*xP).sum(1)/np.linalg.norm(xE,axis=1)/np.linalg.norm(xP,axis=1)))
for lo in range(0,180,30): k=(ph>=lo)&(ph<lo+30); print('水星 日心の角 %d-%d: n %d 平均 %.3f km 散らばり %.3f'%(lo,lo+30,k.sum(),rm[k].mean() if k.any() else 0,rm[k].std() if k.any() else 0))
