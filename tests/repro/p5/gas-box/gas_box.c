/* 3 次元の気体の箱: 自転する粒どうしの〈近付けない力〉だけで圧力を立てる計算(仮定の計算。実在の気体の計算ではない)。
   単位: 粒の質量 m = 1・粒の長さ R = 1・始めの自転の速さ sR = 1。長さは全部 R の倍で書く。
   対 i・j の力(離す向き)  F = (s_i² + s_j²)/3 · d/(1+d)² · c     s² = 2E/I(E = 自転の蔵のエネルギー)
   隣どうしの網の重み      c = Π(1 − S(u))   u = 1 − 4(中点からほかの粒までの距離)²/d²   S は 0.5 まで滑らかに 0 → 1
   戻る道(横すべりへの抵抗) g · c · √((s_i²+s_j²)/2)/(1+d) × 相対の速さの、線に直交する分。失った並進の分は 2 粒の蔵へ半分ずつ
   隣の蔵の均し            κ · c · 4d/(1+d)² · (E_j − E_i)
   対の力の仕事は、s² の割合で 2 粒の蔵から払う。位置・速さ・蔵・仕事・熱・壁の力積を 1 つの常微分方程式として、4 次のルンゲ・クッタで積む。
   エネルギーの帳簿は合わせ込まず、外れを led に出す。箱を縮める時は、連続の膨張項 H(t)。乱数は C の rand()(種は引数)。
   組み方: gcc -O3 -march=native -ffast-math gas_box.c -o gas_box -lm
   引数: mode(box/wall/adi/iso/heat) d0 g I kappa n rcut(÷d0) fixcut start(0 格子 1 乱数 2 乱数+並進 30%) seed T factor dtf
     d0 = 粒の間隔(÷R)・n = 一辺の粒の数・rcut = 対を数える範囲(間隔の倍)・fixcut 1 = 縮めても範囲を長さで止める・dtf = 刻みの倍
   box: T·d0 の後ろ 2/3 を読む。adi/iso/heat: 慣らし 20・測り T・変え T・慣らし 10・測り T(どれも ×d0 の時間)。factor = 体積の倍(adi・iso)・エネルギーの倍(heat)。
   wall: x の両端に平らな壁・y と z は周期。慣らし 20 の後、T を 8 つに割って、壁の力積の平均 w と、壁から離れた中の圧力 N(壁に直交)・T(沿う)を別々に出す。 */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define NM 800
#define NB 260
static int N,n,nx,fixcut,start,mode; static double d0,g,I,kap,rcut,L0,H,Hh,Lx,Ly,xR,Hs,tau; static int thermo; 
typedef struct{double x[NM][3],v[NM][3],E[NM],W,Q,JL,JR,L;}St;
static double pf,pk,z,rmin,vmax,sN,sT,mid;static int nout;
static double S(double u){u/=0.5;if(u<=0)return 0;if(u>=1)return 1;return u*u*(3-2*u);}
static double mi(double d,double L){return d-L*rint(d/L);}
static double U01(void){return (rand()+0.5)/(RAND_MAX+1.0);}
static int nb[NM][NB],nn[NM];
static void rhs(const St*y,St*k,int diag){
  double lx=mode==1?Lx:y->L, ly=mode==1?Ly:y->L, dloc=mode==1?d0:y->L/n, rc=fixcut?rcut*d0:rcut*dloc;
  memset(k,0,sizeof(St)); double s2[NM];
  double wf=0,cs=0;rmin=1e9; double sxx=0,syy=0;
  for(int i=0;i<N;i++){s2[i]=2*y->E[i]/I;if(s2[i]<0)s2[i]=0;nn[i]=0;}
  for(int i=0;i<N;i++)for(int j=i+1;j<N;j++){
    double a=mi(y->x[j][0]-y->x[i][0],lx),b,c;if(fabs(a)>rc)continue;b=mi(y->x[j][1]-y->x[i][1],ly);if(fabs(b)>rc)continue;c=mi(y->x[j][2]-y->x[i][2],ly);
    if(a*a+b*b+c*c<rc*rc){if(nn[i]>=NB||nn[j]>=NB){puts("NB");exit(1);}nb[i][nn[i]++]=j;nb[j][nn[j]++]=i;}}
  double xa=2.25*d0,xb=xR-2.25*d0;
  for(int i=0;i<N;i++)for(int a=0;a<nn[i];a++){int j=nb[i][a];if(j<i)continue;
    double r[3];for(int q=0;q<3;q++)r[q]=mi(y->x[j][q]-y->x[i][q],q?ly:lx);
    double d2=r[0]*r[0]+r[1]*r[1]+r[2]*r[2],d=sqrt(d2);if(d<1e-9)d=1e-9;if(d<rmin)rmin=d;
    double c=1;for(int b=0;b<nn[i]&&c>0;b++){int m=nb[i][b];if(m==j)continue;double e=0;
      for(int q=0;q<3;q++){double w=mi(y->x[m][q]-y->x[i][q]-0.5*r[q],q?ly:lx);e+=w*w;}
      double u=1-4*e/d2;if(u>0)c*=1-S(u);}
    if(c<=0)continue;
    double F=(s2[i]+s2[j])/3*d/((1+d)*(1+d))*c; wf+=F*d;cs+=c;
    double ur=0,du[3];for(int q=0;q<3;q++){du[q]=y->v[i][q]-y->v[j][q];ur+=du[q]*r[q]/d;}
    double gm=g*c*sqrt(0.5*(s2[i]+s2[j]))/(1+d),up2=0;
    for(int q=0;q<3;q++){double rh=r[q]/d,up=du[q]-ur*rh;up2+=up*up;k->v[i][q]+=-F*rh-gm*up;k->v[j][q]+=F*rh+gm*up;}
    /* 対の仕事率(離れる時 正): F_i·(v_i−v_j) = −F ur、膨張項の分 = +F H d */
    double P=-F*ur+F*H*d,tot=s2[i]+s2[j],sh=tot>0?s2[i]/tot:0.5;
    k->E[i]-=P*sh;k->E[j]-=P*(1-sh);k->W-=F*H*d;
    k->E[i]+=0.5*gm*up2;k->E[j]+=0.5*gm*up2;
    double ex=kap*c*4*d/((1+d)*(1+d))*(y->E[j]-y->E[i]);k->E[i]+=ex;k->E[j]-=ex;
    if(mode==1&&diag){double x0=mi(y->x[i][0]-0.5*xR,lx)+0.5*xR,x1=x0+r[0],lo=fmin(x0,x1),hi=fmax(x0,x1),fr=hi-lo>1e-12?fmax(0,fmin(hi,xb)-fmax(lo,xa))/(hi-lo):(x0>xa&&x0<xb);
      sxx+=F*r[0]*r[0]/d*fr;syy+=F*(r[1]*r[1]+r[2]*r[2])/d/2*fr;}
  }
  double K=0;vmax=0;nout=0;mid=0;
  for(int i=0;i<N;i++){double v2=0;for(int q=0;q<3;q++){v2+=y->v[i][q]*y->v[i][q];k->x[i][q]=y->v[i][q]+H*y->x[i][q];k->v[i][q]-=H*y->v[i][q];}
    K+=v2;if(v2>vmax)vmax=v2;
    if(mode==1){double x0=mi(y->x[i][0]-0.5*xR,lx)+0.5*xR;
      if(diag&&x0>xa&&x0<xb){mid+=1;sxx+=y->v[i][0]*y->v[i][0];syy+=(y->v[i][1]*y->v[i][1]+y->v[i][2]*y->v[i][2])/2;}
      for(int sd=0;sd<2;sd++){double hs=sd?xR-x0:x0,h=fabs(hs),nr=sd?-1:1;if(h>=rc)continue;if(h<1e-9)h=1e-9;if(hs<0)nout++;
        double c=1;for(int b=0;b<nn[i]&&c>0;b++){int m=nb[i][b];double w0=mi(y->x[m][0]-y->x[i][0],lx)+nr*hs*0.5,w1=mi(y->x[m][1]-y->x[i][1],ly),w2=mi(y->x[m][2]-y->x[i][2],ly);
          double u=1-4*(w0*w0+w1*w1+w2*w2)/(h*h);if(u>0)c*=1-S(u);}
        double F=2./3*s2[i]*h/((1+h)*(1+h))*c*(hs<0?-nr:nr),gm=g*c*sqrt(s2[i])/(1+h),up2=y->v[i][1]*y->v[i][1]+y->v[i][2]*y->v[i][2];
        k->v[i][0]+=F;k->v[i][1]-=gm*y->v[i][1];k->v[i][2]-=gm*y->v[i][2];k->E[i]+=gm*up2-F*y->v[i][0];if(sd)k->JR-=F;else k->JL-=F;}}
  }
  k->W-=H*K;
  if(thermo){double m=0;for(int i=0;i<N;i++)m+=s2[i];m/=N;double q=(1-m)/tau;for(int i=0;i<N;i++){k->E[i]+=q*y->E[i];k->Q+=q*y->E[i];}}
  if(Hh!=0)for(int i=0;i<N;i++){k->E[i]+=Hh/N;k->Q+=Hh/N;}
  k->L=H*y->L;pf=wf/(3*N);pk=K/(3*N);z=2*cs/N;vmax=sqrt(vmax);
  if(mode==1){double V=Ly*Ly*(xb-xa);sN=sxx/V;sT=syy/V;}
}
static void ax(St*o,const St*a,double h,const St*k){double*O=(double*)o;const double*A=(const double*)a,*K=(const double*)k;for(size_t i=0;i<sizeof(St)/8;i++)O[i]=A[i]+h*K[i];}
static St y,k1,k2,k3,k4,t1;static double tt,dtf=1;static long ns;
static double step(double h){ /* k1 は計算済み */
  ax(&t1,&y,h/2,&k1);rhs(&t1,&k2,0);ax(&t1,&y,h/2,&k2);rhs(&t1,&k3,0);ax(&t1,&y,h,&k3);rhs(&t1,&k4,0);
  double*Y=(double*)&y,*a=(double*)&k1,*b=(double*)&k2,*c=(double*)&k3,*d=(double*)&k4;for(size_t i=0;i<sizeof(St)/8;i++)Y[i]+=h/6*(a[i]+2*b[i]+2*c[i]+d[i]);tt+=h;ns++;return h;}
static double en(double*K,double*E){*K=*E=0;for(int i=0;i<N;i++){for(int q=0;q<3;q++)*K+=0.5*y.v[i][q]*y.v[i][q];*E+=y.E[i];}return *K+*E;}
typedef struct{double PV,pf,s2,phi,U,PVU,z,se;}M;
static double smax=1;
static double pickh(void){double e=fmax(rmin,1.0),h=0.05*d0/smax;if(vmax>0)h=fmin(h,0.12*e/vmax);return h*dtf;}
static M adv(double T,int meas){double te=tt+T;M m={0};double w=0,B[8]={0},Bw[8]={0},ts=tt;
  while(tt<te-1e-9*T){rhs(&y,&k1,1);double h=fmin(pickh(),te-tt);
    if(meas){double K,E,U=en(&K,&E);double P=pf+pk;m.PV+=P*h;m.pf+=pf*h;m.s2+=2*E/N/I*h;m.phi+=K/U*h;m.U+=U/N*h;m.z+=z*h;w+=h;int b=(int)(8*(tt-ts)/T);if(b>7)b=7;B[b]+=P*h;Bw[b]+=h;}
    step(h);}
  if(meas){m.PV/=w;m.pf/=w;m.s2/=w;m.phi/=w;m.U/=w;m.z/=w;m.PVU=m.PV/m.U;double a=0,v=0;for(int b=0;b<8;b++)a+=B[b]/Bw[b]/8;for(int b=0;b<8;b++)v+=pow(B[b]/Bw[b]-a,2);m.se=sqrt(v/7/8);}
  return m;}
static void pr(const char*t,M m){double K,E,U=en(&K,&E);printf("{\"st\":\"%s\",\"PVN\":%.5f,\"se\":%.5f,\"pf\":%.5f,\"s2\":%.5f,\"phi\":%.5f,\"U\":%.6f,\"PVU\":%.5f,\"z\":%.3f,\"L\":%.4f,\"Q\":%.4f,\"W\":%.4f,\"E\":%.4f,\"ns\":%ld}\n",t,m.PV,m.se,m.pf,m.s2,m.phi,m.U,m.PVU,m.z,y.L,y.Q,y.W,U,ns);fflush(stdout);}
int main(int c,char**a){
  mode=!strcmp(a[1],"wall")?1:!strcmp(a[1],"box")?0:!strcmp(a[1],"adi")?2:!strcmp(a[1],"iso")?3:4;
  d0=atof(a[2]);g=atof(a[3]);I=atof(a[4]);kap=atof(a[5]);n=atoi(a[6]);rcut=atof(a[7]);fixcut=atoi(a[8]);start=atoi(a[9]);srand(atoi(a[10])*7919+13);double T=atof(a[11]),f=atof(a[12]);dtf=atof(a[13]);
  Ly=n*d0;nx=mode==1?9:n;xR=nx*d0;Lx=mode==1?(nx+3)*d0:Ly;N=nx*n*n;y.L=Ly;L0=Ly;
  int q=0;for(int i=0;i<nx;i++)for(int j=0;j<n;j++)for(int k=0;k<n;k++,q++){double p[3]={i+.5,j+.5,k+.5};
    if(start==0)for(int s=0;s<3;s++)y.x[q][s]=d0*(p[s]+0.1*(U01()-.5));
    else for(;;){for(int s=0;s<3;s++)y.x[q][s]=(s?Ly:xR)*(mode==1&&!s?0.02+0.96*U01():U01());int ok=1;for(int m=0;m<q&&ok;m++){double e=0;for(int s=0;s<3;s++){double w=mi(y.x[q][s]-y.x[m][s],s?Ly:Lx);e+=w*w;}if(e<0.09*d0*d0)ok=0;}if(ok)break;}
    y.E[q]=.5*I;}
  if(start==2){double m[3]={0},K=0;for(int i=0;i<N;i++)for(int s=0;s<3;s++){y.v[i][s]=U01()+U01()+U01()-1.5;m[s]+=y.v[i][s]/N;}
    for(int i=0;i<N;i++)for(int s=0;s<3;s++){y.v[i][s]-=m[s];K+=.5*y.v[i][s]*y.v[i][s];}double r=sqrt(.3*.5*I*N/K);for(int i=0;i<N;i++){y.E[i]*=.7;for(int s=0;s<3;s++)y.v[i][s]*=r;}}
  double K,E,U0=en(&K,&E);
  if(mode==0){adv(T*d0/3,0);M m=adv(T*d0*2/3,1);pr("box",m);double U=en(&K,&E);printf("{\"led\":%.2e}\n",(U-U0)/U0);return 0;}
  if(mode==1){adv(20*d0,0);double A=Ly*Ly;int nB=8;for(int b=0;b<nB;b++){double te=tt+T*d0/nB,ts=tt,jl=y.JL,jr=y.JR,sn=0,st=0,no=0,md=0;while(tt<te-1e-7){rhs(&y,&k1,1);double h=fmin(pickh(),te-tt);sn+=sN*h;st+=sT*h;no+=nout*h;md+=mid*h;step(h);}
      double D=tt-ts,w=.5*(-(y.JL-jl)+(y.JR-jr))/A/D;/* JL = 壁 L が受けた力積(−x) */printf("{\"t\":%.0f,\"w\":%.6e,\"N\":%.6e,\"T\":%.6e,\"w_N\":%.4f,\"w_tr\":%.4f,\"nout\":%.2f,\"mid\":%.4f,\"led\":%.1e}\n",tt,w,sn/D,st/D,w/(sn/D),w/((sn+2*st)/D/3),no/D,md/D/(N*4.5/9),(en(&K,&E)-U0)/U0);fflush(stdout);}return 0;}
  double lam=cbrt(f);tau=2*d0;thermo=mode==3;adv(20*d0,0);thermo=0;M m1=adv(T*d0,1);pr("pre",m1);
  if(mode==4)smax=fmax(1,sqrt(f));
  double Tr=T*d0;H=mode==4?0:log(lam)/Tr;if(mode==4)Hh=(f-1)*en(&K,&E)/Tr;if(mode==2&&f<1)smax=1.3;thermo=mode==3;adv(Tr,0);H=0;Hh=0;adv(10*d0,0);thermo=0;M m2=adv(T*d0,1);pr("post",m2);
  double U=en(&K,&E);double F=mode==4?1:f;printf("{\"P\":%.5f,\"Urat\":%.5f,\"s2rat\":%.5f,\"expP\":%.4f,\"expU\":%.4f,\"led\":%.1e}\n",m2.PV/m1.PV/F,m2.U/m1.U,m2.s2/m1.s2,F==1?0:-log(m2.PV/m1.PV/F)/log(F),F==1?0:1-log(m2.U/m1.U)/log(F),(U-U0-y.W-y.Q)/U0);return 0;}
