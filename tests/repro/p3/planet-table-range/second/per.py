# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/planet-table-range/second/per.py > tests/repro/p3/planet-table-range/second/per.txt
import os,tempfile
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.abspath(os.path.join(HERE,'../../../../..'))
import json,subprocess,numpy as np
W=os.path.join(tempfile.mkdtemp(),'per'); subprocess.run(['gcc','-O2','-o',W,os.path.join(HERE,'per.c'),'-lm'],check=True)
B=json.load(open(os.path.join(ROOT,'tests/data-w318c-solar16-input.json')))['bodies'];GM0=1.32712440018e11*86400**2
ix=[[0],[1],[2],[3,4],[5],[6,7,8,9,10],[11,12],[13],[14,15]];s=''
for q in ix:
    M=sum(B[i]['m'] for i in q);s+=' '.join(repr(z) for z in [M/B[0]['m']*GM0]+[sum(B[i]['m']*B[i][k] for i in q)/M*(1e6 if k[0]!='v' else 864000.) for k in('x','y','z','vx','vy','vz')])+'\n'
o=subprocess.run([W],input=s,capture_output=True,text=True).stdout
# 文献の周期(日)—— 文献の値・原典は未照合
obs=[87.969,224.701,365.256,686.98,4332.589,10759.22,30685.4,60189]
print('窓(年・負は逆向き)| 水 金 地 火 木 土 天 海 の 周期 ÷ 文献(最小二乗の傾き / 端から端)')
for l in o.splitlines():
    a=l.split();print(a[0],' '.join('/'.join('%.5f'%(float(z)/obs[i]) for z in c.split('/')) for i,c in enumerate(a[1:])))
