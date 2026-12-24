# sample_readings.py の非対称度の、刻みを 1/2・1/4・1/8 にした時の動きと、自転を 1/100 にした弱い所 → 画面(sample_steps.txt)
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/telescope-image/sample_steps.py
from sample_readings import run, HERE; import json
R=json.load(open(HERE+'/radii.json')); s=[(2000,0,0,1.5,R['spinlens'][0])]
for law in ('A','R1','R2'):
    print(law,[round(float(run(s,.005,law,90,sub=q)[0]+run(s,.005,law,-90,sub=q)[0]),4) for q in (1,2,4,8)])
# 自転を 1/100 にした、弱い所
s=[(2000,0,0,.015,R['spinlens'][0])]
for law in ('A','R1','R2'): print('自転 1/100',law,[float(run(s,.005,law,90,sub=q)[0]+run(s,.005,law,-90,sub=q)[0]) for q in (1,4)])
