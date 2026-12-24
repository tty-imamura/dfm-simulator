# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/precession/sat_scan.py > tests/repro/p3/precession/sat_scan.txt
# 土星の環の粒の公転のずれが、土星の自転の倍率に対して単調でない帯が、刻み・時間・q・D0・重み・緩衝で残るか。sat_run.mjs(核は変えない)を条件を替えて走らせ、粒ごとに数える。
# 横の sat_scan.json を書き直す。
import json,sys,subprocess,os
import numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); W=os.path.abspath(os.path.join(HERE,'../../../..')); FS=[round(.05*i,2) for i in range(21)]; B=dict(kFrame=1,geoPN=2,lambdaPN=0,frameWeight='share',q=3)
def run(cfg,dt,TT):
    e=dict(os.environ,CFG=json.dumps(cfg),FS=json.dumps(FS),DT=str(dt),TT=str(TT)); return json.loads(subprocess.run(['nice','-n','10','node',os.path.join(HERE,'sat_run.mjs'),'beta/index.html'],cwd=W,env=e,capture_output=True,check=True,text=True).stdout)
def cnt(d,tol=1e-3):
    R=d['runs']; b=R[0]; r0=np.array([x['r0'] for x in b['rows']]); Ok=np.array([x['OmK0'] for x in b['rows']]); g=lambda r:np.array([x['OmMean'] for x in r['rows']])
    M=np.array([(g(r)-g(b))/Ok for r in R]); dd=np.diff(M,axis=0); t=tol*abs(M).max(); nm=((dd>t).any(0))&((dd<-t).any(0)); s=np.sort(r0[nm])
    ut=max(abs(x['uT']-y['uT'])/x['vT0'] for x,y in zip(R[-1]['rows'],b['rows']))
    # 折り返しの f(帯の粒ごと)
    j=np.where(nm)[0]; fs=[FS[int(np.argmax(abs(M[1:-1,k])))+1] for k in j]
    return dict(grains=len(r0),nonmono=int(nm.sum()),lo=float(s[0]) if len(s) else None,hi=float(s[-1]) if len(s) else None,maxAbs=float(abs(M).max()),flowOverV=float(ut),fturn=[min(fs),max(fs)] if fs else None,idx=[int(x) for x in j],D0=b['D0'],q=b['q'],fw=b['fw'],soft=b['soft'])
out={}
def go(n,p,dt=.5,TT=624,id='saturnRingReal',qset=None):
    c={'id':id,'mode':'spin'}
    if p is not None: c['patch']=dict(B,**p) if id=='saturnRingReal' else p
    if qset: c['qset']=qset
    r=cnt(run(c,dt,TT)); out[n]=dict(r,dt=dt,T=TT); print(n,'dt',dt,'T',TT,{k:r[k] for k in ('grains','nonmono','lo','hi','fturn','maxAbs','flowOverV')},flush=True)
for dt in (1,.5,.25,.125,.0625): go('q3 share D0.1 dt%g'%dt,{},dt)
for dt in (.5,.25,.125): go('q3 pull dt%g'%dt,{'frameWeight':'pull','D0pull':3.24204e-5},dt)
for T in (312,1248,2496): go('q3 share T%d'%T,{},.5,T)
for q in (1,2,2.5,3.5,4,6,20.1238): go('q%g'%q,{'q':q})
for D0 in (.006,.03,.3,1): go('D0 %g'%D0,{'D0':D0})
for s in (.5,5): go('soft %g'%s,{'softening':s})
go('💿 本のまま',None,id='saturnRingRealKF1'); go('💿 本のまま dt.25',None,.25,id='saturnRingRealKF1'); go('💿 q3',None,id='saturnRingRealKF1',qset=3)
json.dump(out,open(os.path.join(HERE,'sat_scan.json'),'w'),ensure_ascii=False,indent=1)
