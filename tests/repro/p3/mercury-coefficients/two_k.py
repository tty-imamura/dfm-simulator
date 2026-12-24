# 走らせ方(公開の木の根から): python3 -B tests/repro/p3/mercury-coefficients/two_k.py > tests/repro/p3/mercury-coefficients/two_k.txt
# 規則そのものの積分(2 体)で、読みごとの近点の比・k・κ を、閉じた式と比べる。8 惑星の表も。横の two_k.json を書き直す。gcc を使う(twobody_kc.c を一時の階で組む)
import os,subprocess,json,math,tempfile
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.abspath(os.path.join(HERE,'../../../..'))
EXE=os.path.join(tempfile.mkdtemp(),'tb');subprocess.run(['gcc','-O2','-o',EXE,os.path.join(HERE,'twobody_kc.c'),'-lm'],check=True)
B=json.load(open(os.path.join(ROOT,'tests/data-w318c-solar16-input.json')))['bodies']
RG=1.32712440018e11/299792.458**2;GMS=1.32712440018e11
G=[('今 受け手',0,10,4,0,0),('今 対称',1,10,4,0,0),('a1 受け手',0,4.5,-1.5,0,0),('a1 対称',1,4.5,-1.5,0,0),('a2 受け手',0,8/3,4,11/3,0),('a2 対称',1,8/3,4,11/3,0),('a3 受け手',0,10,4,0,11),('a3 対称',1,10,4,0,11),('a4',1,4,0,1,0)]
def form(t,q,C,mu,la,eta,e):
    Ce=C*(1-2*eta) if t==0 else C; L=-(q+Ce)+2*la;b=q;m=mu-la;p=(L+2*b+2*m)/6;return p,6*p/(1-e*e)-(2*b+m)
def pn(eta,e): return 1.0,6/(1-e*e)-9+eta
def run(rows):
    s='\n'.join(' '.join(repr(float(z)) if i else str(z) for i,z in enumerate(r)) for r in rows)
    return [tuple(map(float,l.split())) for l in subprocess.run([EXE],input=s,text=True,capture_output=True,check=True).stdout.split('\n') if l]
out={'pair':[],'planet':[]}
rows=[];key=[]
for n,t,*c in G:
    for mr in(0.,1e-3,.1,1/3,1.):
        for e in((.2,.5) if mr in(0.,1.) else (.2,)): rows.append((t,*c,mr,e));key.append((n,t,c,mr,e))
wp=wk=0
for (n,t,c,mr,e),(p,k) in zip(key,run(rows)):
    et=mr/(1+mr)**2;fp,fk=form(t,*c,et,e);P,K=pn(et,e);kap=-(k-K)/3 
    wp=max(wp,abs(p-fp));wk=max(wk,abs(k-fk));out['pair'].append(dict(col=n,ratio=mr,e=e,p=p,k=k,pform=fp,kform=fk,dk=k-K,kappa=kap))
    if e==.2: print('%-9s 質量比 %.4f 近点 %.5f (式 %.5f) k %.4f (式 %.4f) 1PN との k の差 %.4f 長半径の差 ÷ rg %.4f'%(n,mr,p,fp,k,fk,k-K,(k-K)/3))
print('式と積分の最大の差: 近点 %.1e・k %.1e'%(wp,wk))
# 8 惑星
def st(i):b=B[i];return b['m'],[b[k]*1e6 for k in'xyz'],[b['v'+k]*10 for k in'xyz']
IX=[('水星',[1]),('金星',[2]),('地球と月',[3,4]),('火星',[5]),('木星',[6,7,8,9,10]),('土星',[11,12])]
names=[b.get('name') or b.get('nameJa') for b in B]
def ba(ix):
    s=[st(i) for i in ix];M=sum(q[0] for q in s);return M,[sum(q[0]*q[1][k] for q in s)/M for k in range(3)],[sum(q[0]*q[2][k] for q in s)/M for k in range(3)]
S=ba([0]);IX+= [(str(names[i]),[i]) for i in range(13,len(B)) if B[i]['m']>B[2]['m']]
print('入力の体',names)
XT=dict(q=0);sumfix=[]
for n,ix in IX:
    m,x,v=ba(ix);mr=m/S[0];et=mr/(1+mr)**2;mu=GMS*(1+mr);d=[x[k]-S[1][k] for k in range(3)];w=[v[k]-S[2][k] for k in range(3)]
    r=math.sqrt(sum(z*z for z in d));a=1/(2/r-sum(z*z for z in w)/mu);h=[d[1]*w[2]-d[2]*w[1],d[2]*w[0]-d[0]*w[2],d[0]*w[1]-d[1]*w[0]];e=math.sqrt(max(0,1-sum(z*z for z in h)/(mu*a)))
    P=2*math.pi*math.sqrt(a**3/mu);row=dict(name=n,a=a,e=e,mr=mr,P_day=P/86400,peri_1pn=6*math.pi*RG*(1+mr)/(a*(1-e*e))*(36525*86400/P)*206264.806)
    for cn,t,*c in G:
        p,k=form(t,*c,et,e);PP,K=pn(et,e);row[cn]=dict(p=p,k=k,da_km=(k-K)/3*RG*(1+mr),dP_s=-(k-K)/2*RG/a*P) # 同じ平均運動での長半径の差・同じ長半径での周期の差
    need=11*RG/a;row['need_dGM_over_GMsun']=need;row['need_over_mass']=need/mr
    out['planet'].append(row);print('%-8s a %.4e km e %.4f P %.3f 日 1PN 近点 %.4f 秒角/世紀 | '%(n,a,e,row['P_day'],row['peri_1pn'])+' '.join('%s p%.5f k%.3f Δa%.4f ΔP%.3fs'%(cn,row[cn]['p'],row[cn]['k'],row[cn]['da_km'],row[cn]['dP_s']) for cn in('今 受け手','今 対称','a1 受け手','a1 対称','a3 受け手'))+' | 要る GM の足し ÷ 太陽 %.3e ÷ その天体 %.3g'%(need,need/mr))
# 1 つの GM で一定の長さを吸う(同じ平均運動: Δa/a = ΔlnGM/3)
A=[r['a'] for r in out['planet']];L=11/3*RG
for lab,ix in(('水金地火',range(4)),('8 惑星',range(len(A))),('水金地火・相対で',range(4))):
    aa=[A[i] for i in ix];x=3*L*sum(aa)/sum(z*z for z in aa) if '相対' not in lab else 3*L*sum(1/z for z in aa)/len(aa)
    print(lab,'dlnGM %.3e 残る長半径の差(km)'%x,['%s %.2f'%(out['planet'][i]['name'],-L+A[i]*x/3) for i in ix]);sumfix.append([lab,x,[-L+A[i]*x/3 for i in ix]])
out['one_gm']=sumfix;json.dump(out,open(os.path.join(HERE,'two_k.json'),'w'),ensure_ascii=False,indent=1)
