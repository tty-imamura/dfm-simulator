# 回る環の、2 方向の光の位相の差: 閉じた式・波の山の別の数え・並進と回転を重ねた環(8 つの角・発射/受けで揃える)・動く環の 1 次の形 → ring_motion.json
# 1925 年の環の数は、ここに書かない(標準の形の記録 ringhist-w373a を見る)。
# 単位は R = c = 1・f = 20。割る波長の列: c/f1(発光体の時計の周期で割る)と、λ0(場に対する速さで引き直した波長)
# 走らせ方(公開の木の根から): python3 -B tests/repro/p1/ring-and-arm/ring_motion.py <出力の階>
import sys,json
from decmath import setdps,mpf,pi,sqrt,sin,cos,quad,findroot,ellipe,radians
setdps(30)
out={}
R=c=mpf(1);f=mpf(20)
def closed(b,q=0,f=f,L=2*pi,c=1):
    b=mpf(b)*(1-mpf(q)); g=sqrt(1-b*b)
    E=2*L*f*b/(c*(1-b*b)); return dict(emit=E,held=2*E/g,proper=E*g)
out['closed']={f"b{b}_q{q}":{k:float(v) for k,v in closed(b,q).items()} for b in ('0.1','0.01','0.0001') for q in (0,'0.5',1)}
b=mpf('0.1'); out['ratio_1st']={str(x):[float(closed(x)[k]/(4*pi*mpf(x)*f)) for k in('emit','held','proper')] for x in('0.1','0.01','0.001','0.0001')}
# 波の山を、発光体の時計で 1 周期ごとに出し、場の中を c で運び、受け手が数える(閉じた式を使わない別の数え)
def crest(b):
    # 受けの時刻 T(大)で読む山の番号 n± = 発光時の発光体の時計 × f。時計は sqrt(1-b²)
    b=mpf(b);T=mpf(1000);res=[]
    for d in(1,-1):
        te=findroot(lambda te: (T-te)*1-(2*pi+d*b*(T-te)),T-6)   # 場の中を c で進んだ道 = 2πR ± 縁の動き
        res.append(te*sqrt(1-b*b)*f)
    return res[1]-res[0]
out['crest_count_b0.1']=float(crest('0.1'))
# ある瞬間に、環の素材の上に並ぶ山の数 = 2πR/λ0±
lam=lambda d,b:(1/f)*(1-d*b)/sqrt(1-b*b)
out['snapshot_L_over_lam0']=float(2*pi/lam(1,b)-2*pi/lam(-1,b))
# --- 移動 W(x 向き)+回転 w、角 α、揃え方
def ring(W,w,al,recv):
    W=mpf(W);w=mpf(w);r={}
    e=-1 if recv else 1
    for d in(1,-1):
        s=lambda th,d=d: W*sin(th)+d*sqrt(1-W*W*cos(th)**2)
        F=lambda T,d=d: e*quad(lambda th:1/s(th),[al+k*(e*(2*pi*d+w*T))/8 for k in range(9)])-T
        T=findroot(F,(6.5+d*.5,7+d*.5))
        ae=al if not recv else al-w*T      # 発光の角
        t=(-sin(ae),cos(ae)); S=s(ae); n=(W+S*t[0],S*t[1]); v=(W+w*t[0],w*t[1])
        v1=v[0]*n[0]+v[1]*n[1]; v2=v[0]**2+v[1]**2
        # 発光体の時計の進み(発光→受け)
        a0,sg=(al,1) if not recv else (al,-1)
        tau=quad(lambda x:sqrt(1-(W*W+w*w-2*W*w*sin(a0+sg*w*x))),[0,T/2,T])
        # λ0 を通る所ごとに引き直す
        def z(th):
            tt=(-sin(th),cos(th));SS=s(th);nn=(W+SS*tt[0],SS*tt[1]);vv=(W+w*tt[0],w*tt[1]);return vv[0]*nn[0]+vv[1]*nn[1]
        loc=e*quad(lambda th:f*sqrt((1+z(th))/(1-z(th)))/s(th),[al+k*(e*(2*pi*d+w*T))/8 for k in range(9)])
        r[d]=(f*T,f*T*sqrt(1-v1**2)/(1-v1),f*T*sqrt(1-v2)/(1-v1),f*tau,loc)
    return [r[1][i]-r[-1][i] for i in range(5)]
tab=[]
for recv in(False,True):
    for k in range(8):
        a=pi*k/4; x=ring('0.5','0.1',a,recv); tab.append(['recv' if recv else 'emit',45*k]+[float(v) for v in x])
out['transrot_cols']=['align','deg','c/f1','lam0(comp)','lam0(full speed)','proper clock','lam0 local']
out['transrot']=tab
# 並進だけ(回転 0)でも λ0(発射で 1 回)の列に出る差: 1 次の形 2·2πR f W_t/c²
out['trans_only_lam0']=[[45*k]+[float(v) for v in ring('0.5','0',pi*k/4,False)[:2]] for k in range(8)]
# 縁の速さの 1 次の閉じた形(W は任意): Δt = 2ω·4E(W²)·sqrt(1-W²cos²α)/(1-W²)²
chk=[]
for W in('0.5','0.01'):
    for k in(0,1,2,3):
        a=pi*k/4;w=mpf('1e-6');x=ring(W,w,a,False)[0]/f
        fo=2*w*4*ellipe(mpf(W)**2)*sqrt(1-mpf(W)**2*cos(a)**2)/(1-mpf(W)**2)**2
        chk.append([W,45*k,float(x/w),float(fo/w),float(x/fo-1)])
out['first_order_any_W']=chk
# ------ 観測の側の数(面積・波長・比は、文献の値・原典は未照合)
C=mpf(299792458);Om=mpf('7.292115e-5')
S=8*pi*715/(mpf('1546e-9')*C); n=mpf('1.444')
out['FOG2024']=dict(S_emit=float(S),S_held=float(2*S),q_emit=float(1-mpf('38.8')/S),q_held=float(1-mpf('38.8')/(2*S)),sig=float(mpf('.1')/S),mrad=float(S*mpf('7.29e-5')*1000),S_naive_glass_n2=float(S*n*n),n=float(n),q_if_n2=float(1-1/n**2))
Ag=mpf(16);P=mpf(16);lg=mpf('632.8e-9');ph=radians(mpf('49.144'))
fG=4*Ag*Om*sin(ph)/(lg*P)
out['Gring']=dict(f_emit=float(fG),f_held=float(2*fG))
# 台(10 kg・1 m)の質量の取り分(重み m/r²)
Me,Re=mpf('5.972e24'),mpf('6.371e6')
out['table_share_10kg_1m']=float(10/(Me/Re**2))
json.dump(out,open(sys.argv[1]+'/ring_motion.json','w'),ensure_ascii=False,indent=1)
print(json.dumps(out,ensure_ascii=False,indent=0))
