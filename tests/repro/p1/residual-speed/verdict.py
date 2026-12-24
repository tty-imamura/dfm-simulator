# main.json を、走らせる前に宣言した幅で読む → 画面(verdict.txt)
# 幅: i 年周 K が 20.4955 秒角の ±1 %・S と残りが 0.205 以下/ii 日周 ±5 %・残り 0.032 以下/iii 腕 1887 年の 0.02 縞(古)・相対差 3.06e-18(今)/iv 環 0.230 ± 0.015
# 観測の値は、文献の値・原典は未照合。走らせ方: python3 -B tests/repro/p1/residual-speed/verdict.py <main.json の在る階>
import json,sys
d=json.load(open(sys.argv[1]+'/main.json')); c=299792458.
for k,v in d.items():
    if k=='inputs': print(v); continue
    a=v['annual'].values(); K=[x[0] for x in a]; S=max(abs(x[1]) for x in a); r=max(x[2] for x in a)
    i=max(abs(x-20.4955) for x in K)<=.205 and S<=.205 and r<=.205
    ii=all(abs(x[0]/x[1]-1)<=.05 and x[2]<=.032 for x in v['diurnal'].values())
    l=v['local']; t,w=l['arm0']; fr=2*11/550e-9*(l['arm41.5'][1]/c)**2; m=(w/c)**2/2; mt=(t/c)**2/2
    iv=abs(l['ring'][0]-.23)<=.015
    print(f"{k:18s} i {i!s:5} ii {ii!s:5} iii古 {fr<=.02!s:5} {fr:.2g}縞 iii今(並進だけ) {mt<=3.06e-18!s:5} {mt:.3g} iii今(全部) {m<=3.06e-18!s:5} {m:.4g} iv {iv} | 4つ(古) {i and ii and fr<=.02 and iv} 4つ(今) {i and ii and m<=3.06e-18 and iv}")
