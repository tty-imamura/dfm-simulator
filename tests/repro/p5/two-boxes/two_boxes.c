/* 触れ合う 2 つの箱: 2 つの周期の箱の粒を、粒の通らない薄い仕切りで隔てた様に重ね、違う箱の粒どうしに弱い作用を持たせて、熱がどこで止まるかを見る(仮定の計算。実在の気体の計算ではない)。
   箱の中の式は p5/gas-box の gas_box.c と同じ(近付けない力・戻る道 g・隣の蔵の均し kap)。箱の間の道は 3 つ: 対の力(強さ eF)・戻る道(eF)・蔵の受け渡し(eK)。どれも箱の中の強さに対する比。
   位置と速さは速度ベルレの法。戻る道と受け渡しは、対ごとに順ぐりに指数で解く(始めの対を毎歩ずらす)。温度は、どの式にも入れない。長さは粒の長さ R、速さは始めの自転の速さ。
   組み方: gcc -O3 -march=native -ffast-math two_boxes.c -o two_boxes -lm
   引数(名=値): nA nB = 一辺の粒の数・d0 = 箱 A の間隔・gA gB = 戻る道・IA IB・eA eB = 始めのエネルギーの倍・fA fB = 始めの並進の割合・eF eK・tc = 触れさせる時刻・T・
     eq(触れさせる時に、箱 B を 1 = 全部のエネルギー/2 = 自転の蔵が、1 粒あたり A と等しく成る様に合わせる)・scaleB(その上の倍)・w rc = 仕切りの厚さと届く距離(÷30R)・dtf = 刻みの倍・seed
   標準出力の列(1 粒あたり): 時刻・A の並進・蔵・スピンの 2 乗・PV・B の同じ 4 つ・A が受け取ったエネルギー(力・戻る道・受け渡し)・帳簿の外れ */
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#define NM 600
static double L,kap=.05,eF=.3,eK=.1,dtf=.5; static double w_,rc_;
typedef struct{int n,N;double d0,g,I;double x[NM][3],v[NM][3],a[NM][3],E[NM];int np;int (*p)[2];double *d,*c,*f,(*r)[3];double vir;}Box;
static Box A,B; typedef struct{int i,j;double d,c,f,r[3];}CP; static CP *cp; static int ncp; static double QF,QD,QK;
static double mi(double q){return q-L*rint(q/L);}
static double U(){return drand48();} static double ga(){return sqrt(-2*log(1-U()))*cos(2*M_PI*U());}
static double gd(double d){return d/((1+d)*(1+d));} static double gh(double d){return 4*d/((1+d)*(1+d));}
static double s2(Box*b,int i){return b->E[i]>0?2*b->E[i]/b->I:0;}
static void geo(Box*b){ /* 網の重み c と対 */
 int N=b->N;double rc=2.2*b->d0,rn=rc; b->np=0; static double R[NM][3],r2[NM];static int nb[NM];
 for(int i=0;i<N;i++){int m=0;for(int k=0;k<N;k++)if(k!=i){double q[3],s=0;for(int e=0;e<3;e++){q[e]=mi(b->x[k][e]-b->x[i][e]);s+=q[e]*q[e];}
   if(s<rn*rn){memcpy(R[m],q,24);r2[m]=s;nb[m++]=k;}}
  for(int a=0;a<m;a++)if(nb[a]>i&&r2[a]<rc*rc){double c=1;for(int k=0;k<m&&c>0;k++)if(k!=a){double u=4*(R[k][0]*R[a][0]+R[k][1]*R[a][1]+R[k][2]*R[a][2]-r2[k])/r2[a];
     if(u>0){double t=u/.5;if(t>=1)c=0;else c*=1-t*t*(3-2*t);}}
   if(c<=0)continue;int p=b->np++;b->p[p][0]=i;b->p[p][1]=nb[a];b->d[p]=sqrt(r2[a]);b->c[p]=c;memcpy(b->r[p],R[a],24);}}
}
static void force(Box*b){for(int i=0;i<b->N;i++)b->a[i][0]=b->a[i][1]=b->a[i][2]=0;b->vir=0;
 for(int p=0;p<b->np;p++){int i=b->p[p][0],j=b->p[p][1];double f=(s2(b,i)+s2(b,j))/3*gd(b->d[p])*b->c[p];b->f[p]=f;b->vir+=f*b->d[p];
  for(int e=0;e<3;e++){double q=f/b->d[p]*b->r[p][e];b->a[i][e]-=q;b->a[j][e]+=q;}}}
static void cgeo(){ncp=0;for(int i=0;i<A.N;i++)for(int j=0;j<B.N;j++){double q[3],s=0;for(int e=0;e<3;e++){q[e]=mi(B.x[j][e]-A.x[i][e]);s+=q[e]*q[e];}
  if(s<rc_*rc_){CP*c=cp+ncp++;c->i=i;c->j=j;c->d=sqrt(s+w_*w_);c->c=(1-s/rc_/rc_);c->c*=c->c;memcpy(c->r,q,24);}}}
static void cforce(){for(int p=0;p<ncp;p++){CP*c=cp+p;c->f=eF/3*(s2(&A,c->i)+s2(&B,c->j))*gd(c->d)*c->c/c->d;for(int e=0;e<3;e++){A.a[c->i][e]-=c->f*c->r[e];B.a[c->j][e]+=c->f*c->r[e];}}}
static double KE(Box*b){double s=0;for(int i=0;i<b->N;i++)for(int e=0;e<3;e++)s+=b->v[i][e]*b->v[i][e];return s/2;}
static double Es(Box*b){double s=0;for(int i=0;i<b->N;i++)s+=b->E[i];return s;}
static double uu(Box*b){return KE(b)+Es(b);}
static void kick(double h,int on){static double va[NM][3],vb[NM][3],sa[NM],sb[NM];
 Box*bb[2]={&A,&B};double (*vv[2])[3]={va,vb};double*ss[2]={sa,sb};double ua=uu(&A);
 for(int z=0;z<2;z++){Box*b=bb[z];for(int i=0;i<b->N;i++){ss[z][i]=s2(b,i);for(int e=0;e<3;e++){vv[z][i][e]=b->v[i][e]+.5*h*b->a[i][e];b->v[i][e]+=h*b->a[i][e];}}
  for(int p=0;p<b->np;p++){int i=b->p[p][0],j=b->p[p][1];double w=0;for(int e=0;e<3;e++)w-=b->f[p]/b->d[p]*b->r[p][e]*(vv[z][i][e]-vv[z][j][e]);w*=h;
   double q=ss[z][i]/(ss[z][i]+ss[z][j]);b->E[i]-=w*q;b->E[j]-=w*(1-q);}}
 if(on&&eF>0)for(int p=0;p<ncp;p++){CP*c=cp+p;double w=0;for(int e=0;e<3;e++)w-=c->f*c->r[e]*(va[c->i][e]-vb[c->j][e]);w*=h;double q=sa[c->i]/(sa[c->i]+sb[c->j]);A.E[c->i]-=w*q;B.E[c->j]-=w*(1-q);}
 if(on)QF+=uu(&A)-ua;}
/* 対の戻る道: 指数で解く。失った並進のエネルギーは、2 粒の蔵へ半分ずつ */
static void pd(double*vi,double*vj,double*Ei,double*Ej,const double*r,double d,double gm,double h){double u[3],n=0,l=0;for(int e=0;e<3;e++){u[e]=vi[e]-vj[e];n+=u[e]*r[e]/d;}
 double q=.5*(1-exp(-2*gm*h));for(int e=0;e<3;e++){double up=u[e]-n*r[e]/d;l+=up*up;vi[e]-=q*up;vj[e]+=q*up;}
 l*=q*(1-q);*Ei+=.5*l;*Ej+=.5*l;}
static void drag(Box*b,double h){int s=b->np?(int)(U()*b->np):0;for(int k=0;k<b->np;k++){int p=(k+s)%b->np,i=b->p[p][0],j=b->p[p][1];
  if(b->g>0)pd(b->v[i],b->v[j],b->E+i,b->E+j,b->r[p],b->d[p],b->g*b->c[p]*sqrt(.5*(s2(b,i)+s2(b,j)))/(1+b->d[p]),h);
  double q=.5*(1-exp(-2*kap*b->c[p]*gh(b->d[p])*h))*(b->E[j]-b->E[i]);b->E[i]+=q;b->E[j]-=q;}}
static void init(Box*b,int n,double g,double I,double e,double f){b->n=n;b->N=n*n*n;b->d0=L/n;b->g=g;b->I=I;int M=b->N*40;b->p=malloc(M*8);b->d=malloc(M*8);b->c=malloc(M*8);b->f=malloc(M*8);b->r=malloc(M*24);
 double u0=e*.5*3.771,m[3]={0,0,0};int k=0;for(int x=0;x<n;x++)for(int y=0;y<n;y++)for(int z=0;z<n;z++,k++){int q[3]={x,y,z};for(int e2=0;e2<3;e2++){b->x[k][e2]=(q[e2]+.5+.1*(U()-.5))*b->d0;b->v[k][e2]=ga();m[e2]+=b->v[k][e2]/b->N;}b->E[k]=u0*(1-f);}
 for(int i=0;i<b->N;i++)for(int e2=0;e2<3;e2++)b->v[i][e2]-=m[e2];double s=f>0?sqrt(u0*f*b->N/KE(b)):0;for(int i=0;i<b->N;i++)for(int e2=0;e2<3;e2++)b->v[i][e2]*=s;}
static double dtc(Box*b){double r=1e9,v=0,a=0,G=0;for(int p=0;p<b->np;p++)if(b->d[p]<r)r=b->d[p];for(int i=0;i<b->N;i++){double q=0,z=0;for(int e=0;e<3;e++){q+=b->v[i][e]*b->v[i][e];z+=b->a[i][e]*b->a[i][e];}if(q>v)v=q;if(z>a)a=z;}
 double l=r>1?r:1,h=.025*b->d0;if(v>0)h=fmin(h,.05*l/sqrt(v));if(a>0)h=fmin(h,sqrt(.05*l/sqrt(a)));return h*dtf;}
static double arg(int c,char**v,const char*k,double d){size_t n=strlen(k);for(int i=1;i<c;i++)if(!strncmp(v[i],k,n)&&v[i][n]=='=')return atof(v[i]+n+1);return d;}
static double pv(Box*b){return b->vir/3/b->N+2*KE(b)/3/b->N;}
int main(int c,char**v){
#define P(k,d) arg(c,v,k,d)
 int nA=P("nA",6),nB=P("nB",6);L=nA*P("d0",30);double tc=P("tc",0),T=P("T",600);eF=P("eF",.3);eK=P("eK",.1);dtf=P("dtf",.5);int eq=P("eq",0);double sc=P("scaleB",1);
 srand48((long)P("seed",1));w_=P("w",.5)*30;rc_=P("rc",1.5)*30;cp=malloc(sizeof(CP)*NM*NM);
 init(&A,nA,P("gA",.3),P("IA",3.771),P("eA",1),P("fA",0));init(&B,nB,P("gB",.3),P("IB",3.771),P("eB",1),P("fB",0));
 double t=0,U0=0,ts=0,dts=(T)/400;int on=0;geo(&A);geo(&B);force(&A);force(&B);long ns=0;
 while(t<T){
  if(!on&&t>=tc-1e-9){on=1;double lam=1;if(eq==1)lam=(uu(&A)/A.N)/(uu(&B)/B.N);if(eq==2)lam=(Es(&A)/A.N)/(Es(&B)/B.N);lam*=sc;
   for(int i=0;i<B.N;i++){B.E[i]*=lam;for(int e=0;e<3;e++)B.v[i][e]*=sqrt(lam);}force(&A);force(&B);cgeo();if(eF>0)cforce();U0=uu(&A)+uu(&B);ts=t;}
  if(t>=ts&&on){double va=0,vb=0;va=pv(&A);vb=pv(&B);printf("%.4f,%.7g,%.7g,%.7g,%.7g,%.7g,%.7g,%.7g,%.7g,%.7g,%.7g,%.7g,%.2e\n",t,KE(&A)/A.N,Es(&A)/A.N,2*Es(&A)/A.N/A.I,va,KE(&B)/B.N,Es(&B)/B.N,2*Es(&B)/B.N/B.I,vb,QF/A.N,QD/A.N,QK/A.N,(uu(&A)+uu(&B))/U0-1);ts+=dts;}
  double h=fmin(dtc(&A),dtc(&B));if(!on)h=fmin(h,tc-t+1e-9);
  double ua0=on?uu(&A):0;(void)ua0;
  /* 箱の中の払いは箱で閉じるので、QF = 箱の間の対の力の分 */
  kick(h/2,on);for(int z=0;z<2;z++){Box*b=z?&B:&A;for(int i=0;i<b->N;i++)for(int e=0;e<3;e++){b->x[i][e]+=h*b->v[i][e];b->x[i][e]-=L*floor(b->x[i][e]/L);}geo(b);force(b);}
  if(on){cgeo();if(eF>0)cforce();}
  kick(h/2,on);
  drag(&A,h);drag(&B,h);
  if(on&&ncp){int s=(int)(U()*ncp);double u=uu(&A),gx=sqrt(A.g*B.g);
   if(eF>0&&gx>0)for(int k=0;k<ncp;k++){CP*p=cp+(k+s)%ncp;double q[3];memcpy(q,p->r,24); /* 線の向きは r̂ = ρ/d(仕切りの厚さの分だけ、長さは 1 より短い) */
     double *a=A.v[p->i],*b=B.v[p->j],uv[3],n=0;for(int e=0;e<3;e++){uv[e]=a[e]-b[e];n+=uv[e]*q[e]/p->d;}double gm=eF*gx*p->c*sqrt(.5*(s2(&A,p->i)+s2(&B,p->j)))/(1+p->d);
     double k0=0,k1=0;for(int e=0;e<3;e++)k0+=a[e]*a[e]+b[e]*b[e];for(int e=0;e<3;e++){double J=gm*h*(uv[e]-n*q[e]/p->d);a[e]-=J;b[e]+=J;}for(int e=0;e<3;e++)k1+=a[e]*a[e]+b[e]*b[e];
     A.E[p->i]+=.25*(k0-k1);B.E[p->j]+=.25*(k0-k1);}
   double u1=uu(&A);QD+=u1-u;
   if(eK>0)for(int k=0;k<ncp;k++){CP*p=cp+(k+s)%ncp;double q=.5*(1-exp(-2*eK*kap*p->c*gh(p->d)*h))*(B.E[p->j]-A.E[p->i]);A.E[p->i]+=q;B.E[p->j]-=q;}
   QK+=uu(&A)-u1;}
  t+=h;ns++;}
 fprintf(stderr,"steps %ld\n",ns);return 0;}
