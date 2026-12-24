// 走らせ方(公開の木の根から・実行の物は一時の階に): D=$(mktemp -d) && gcc -O2 -o $D/tb tests/repro/p3/planet-table-range/twobody_k.c -lm && $D/tb > tests/repro/p3/planet-table-range/twobody_k.csv
// 天体が 2 つ: 今の計算の規則そのもの(個々の天体の慣性の速さ w_i・位置の進み w_i+10 G m_j/(c^2 r)(w_j-w_i)・キック G_i=G exp(-2n psi_i) か 対称 G exp(-n(psi_i+psi_j)))
// を積分し、近点→遠点→近点で a=(rp+ra)/2・近点の間の角・時間から n を作り、近点の比 p と k を数える。eps=GM/(c^2) を半減して外挿。long double・RK4。
#include <stdio.h>
#include <math.h>
typedef long double D;
static D m1,m2,c2i; static int typ;
static void f(const D*y,D*g){ // y: x1 y1 x2 y2 u1 v1 u2 v2 (typ 0,1) ; typ 2 = EIH の相対の式(調和座標) x y vx vy
 if(typ==2){D x=y[0],Y=y[1],vx=y[2],vy=y[3],r=sqrtl(x*x+Y*Y),nx=x/r,ny=Y/r,rd=nx*vx+ny*vy,v2=vx*vx+vy*vy,M=m1+m2,et=m1*m2/(M*M);
  D A=(4+2*et)*M/r-(1+3*et)*v2+1.5L*et*rd*rd,B=(4-2*et)*rd,k=M/(r*r);
  g[0]=vx;g[1]=vy;g[2]=-k*nx+k*c2i*(A*nx+B*vx);g[3]=-k*ny+k*c2i*(A*ny+B*vy);return;}
 D x=y[0]-y[2],Y=y[1]-y[3],r=sqrtl(x*x+Y*Y),r3=r*r*r; D p1=m2*c2i/r,p2=m1*c2i/r;
 D du=y[6]-y[4],dv=y[7]-y[5]; g[0]=y[4]+10*p1*du;g[1]=y[5]+10*p1*dv;g[2]=y[6]-10*p2*du;g[3]=y[7]-10*p2*dv;
 D G1,G2; if(typ==0){G1=expl(-4*p1);G2=expl(-4*p2);}else{G1=G2=expl(-4*(p1+p2));}
 g[4]=-G1*m2*x/r3;g[5]=-G1*m2*Y/r3;g[6]=G2*m1*x/r3;g[7]=G2*m1*Y/r3;}
static int N;
static void step(D*y,D h){D a[8],b[8],c[8],d[8],t[8];int i;f(y,a);for(i=0;i<N;i++)t[i]=y[i]+h/2*a[i];f(t,b);for(i=0;i<N;i++)t[i]=y[i]+h/2*b[i];f(t,c);for(i=0;i<N;i++)t[i]=y[i]+h*c[i];f(t,d);for(i=0;i<N;i++)y[i]+=h/6*(a[i]+2*b[i]+2*c[i]+d[i]);}
static void rel(const D*y,D*x,D*Y,D*s){D g[8];f(y,g); if(typ==2){*x=y[0];*Y=y[1];*s=y[0]*g[0]+y[1]*g[1];}else{*x=y[0]-y[2];*Y=y[1]-y[3];*s=*x*(g[0]-g[2])+*Y*(g[1]-g[3]);}}
static void run(D q,D e,D eps,D*pr,D*k){D M=1;m2=q/(1+q);m1=1-m2;c2i=eps;D r0=1-e,v=sqrtl((1+e)/(1-e));D y[8]={0};N=typ==2?4:8;
 if(typ==2){y[0]=r0;y[3]=v;}else{y[0]=m2*r0;y[2]=-m1*r0;y[5]=m2*v;y[7]=-m1*v;}
 int ns=20000;D h=2*acosl(-1)/ns,t=0,x,Y,s,sp;D tt[2],an[2],rr[2];int got=0;rel(y,&x,&Y,&s);D x0=x,Y0=Y;(void)Y0;
 // 出発点は、r.v=0 の近点(速さが横だけ)。遠点と次の近点を探す
 int i;for(i=0;got<2&&i<3*ns;i++){D z[8];for(int j=0;j<N;j++)z[j]=y[j];step(y,h);rel(y,&x,&Y,&s);D sg=got==0?1:-1;static D prev;if(i==0){prev=s;}
  if(i>ns/10&&prev*sg>0&&s*sg<=0){D lo=0,hi=h;for(int it=0;it<70;it++){D mi=(lo+hi)/2,w[8];for(int j=0;j<N;j++)w[j]=z[j];step(w,mi);rel(w,&x,&Y,&sp);if(sp*sg>0)lo=mi;else hi=mi;}
   D w[8];for(int j=0;j<N;j++)w[j]=z[j];step(w,lo);rel(w,&x,&Y,&sp);tt[got]=t+lo;an[got]=atan2l(Y,x);rr[got]=sqrtl(x*x+Y*Y);got++;rel(y,&x,&Y,&s);}
  prev=s;t+=h;}
 D pi=acosl(-1),a=(rr[0]+rr[1])/2,phi=2*pi+an[1],n=phi/tt[1];D ee=(rr[0]-rr[1])/(rr[0]+rr[1]);*pr=an[1]/(6*pi*eps*M/(a*(1-ee*ee)));*k=(n*n*a*a*a/M-1)/(eps/a);(void)x0;}
int main(){const char*nm[]={"recv2","sym4","EIH"};D qs[]={0,0.01L,0.1L,1.0L/3,1},es[]={0.05L,0.2L,0.20563593L,0.5L,0.906765L};
 printf("type,q,eta,e,p_num,p_formula,k_num,k_formula,dk_num(recv-EIH),dk_formula\n");
 for(int iq=0;iq<5;iq++)for(int ie=0;ie<5;ie++){D kk[3],pp[3];D q=qs[iq],e=es[ie],et=q/((1+q)*(1+q));
  for(typ=0;typ<3;typ++){D p[3],k[3],ep=2e-7L*(1-e);for(int l=0;l<3;l++)run(q,e,ep/(1<<l),&p[l],&k[l]);
   D a1=2*p[1]-p[0],a2=2*p[2]-p[1],b1=2*k[1]-k[0],b2=2*k[2]-k[1];pp[typ]=(4*a2-a1)/3;kk[typ]=(4*b2-b1)/3;}
  D g=1-e*e,F[3]={(6+8*et)/g-20,6/g-20,6/g-9+et},P[3]={1+4*et/3,1,1};
  for(int y=0;y<3;y++)printf("%s,%.6Lf,%.6Lf,%.6Lf,%.6Lf,%.6Lf,%.6Lf,%.6Lf,%.6Lf,%.6Lf\n",nm[y],q,et,e,pp[y],P[y],kk[y],F[y],y==0?kk[0]-kk[2]:kk[y]-kk[2],y==0?-11-et+8*et/g:(y==1?-11-et:0));}
 return 0;}
