// 薄い極限の気体の箱: 自転する粒どうしの〈近付けない力〉だけで圧力を立てる計算を、粒の長さ ÷ 間隔 = 0 でも、外挿せずに走らせる(仮定の計算。実在の気体の計算ではない)。
// 単位: 粒の間隔 d0 = 1・質量 m = 1・始めの自転の速さ sR = 1。a = 粒の長さ R ÷ 間隔。I は m R² の倍。
// 対の力 F = (s_i²+s_j²)/3 · d/(a+d)² · c・戻る道 g·c·√((s_i²+s_j²)/2)/(a+d)・隣の蔵の均し kap·c·4d/(a+d)²。c = 隣どうしの網の重み。積分は中点法。
// 組み方: g++ -O3 -march=native -ffast-math thin_limit.cpp -o thin_limit
// 引数(名=値): nx ny nz = 粒の並び・a・g・cut = 力を数える範囲(÷ 間隔)・kap・I・T・h = 刻み・seed
//   cmp=1: 時刻 30〜50 で体積を半分に(断熱)。wave=1: 時刻 tw で横の波(振れ A)を入れる。wave=2: 縦の波
// 標準出力の列: 時刻・並進のエネルギー/N・自転の蔵/N・力の分の PV/N・並進の分の PV/N・箱の長さの倍・横の波の sin と cos・縦の波の sin と cos。標準エラー: 帳簿の外れ・Σc s²(d0/d)^n の平均・対の距離の分布
#include <cstdio>
#include <cstdlib>
#include <cmath>
#include <vector>
#include <random>
#include <map>
#include <string>
#include <algorithm>
using namespace std; typedef vector<double> V;
int n,N,M[3]; double HG=0,L[3],a,g,I=3.771,cut,kap,PF,PK; 
double S(double u){double t=u/.5; if(t<=0)return 0; if(t>=1)return 1; return t*t*(3-2*t);}
double mi(double z,double l){return z-l*floor(z/l+.5);}
double gr[400],mom[12],msum; bool samp=false; double scl=1;
void F(const V&x,const V&v,const V&e,V&fx,V&fe){ fill(fx.begin(),fx.end(),0);fill(fe.begin(),fe.end(),0);PF=0;PK=0;
 double rc=cut*scl; struct Q{double r2;int j;double d[3];}; static vector<Q> q;
 for(int i=0;i<N;i++){q.clear();
  for(int j=0;j<N;j++)if(j!=i){Q w;w.r2=0;w.j=j;for(int k=0;k<3;k++){w.d[k]=mi(x[3*j+k]-x[3*i+k],L[k]);w.r2+=w.d[k]*w.d[k];}if(w.r2<rc*rc)q.push_back(w);}
  sort(q.begin(),q.end(),[](const Q&A,const Q&B){return A.r2<B.r2;});
  for(size_t p=0;p<q.size();p++){if(q[p].j<i)continue;double c=1;
   for(size_t b=0;b<p&&c>0;b++){double dt=0;for(int k=0;k<3;k++)dt+=q[b].d[k]*q[p].d[k];
     // 中点からの距離 h: u = 1-(2h/d)^2
     double h2=q[b].r2-dt+q[p].r2/4; c*=1-S(1-4*h2/q[p].r2);}
   if(c<=0)continue;int j=q[p].j;double d=sqrt(q[p].r2),A=max(0.,2*e[i]/I),B=max(0.,2*e[j]/I);
   double f=(A+B)/3*d/((a+d)*(a+d))*c,G=g*c*sqrt((A+B)/2)/(a+d);double vr=0,dv[3],qq=0;
   for(int k=0;k<3;k++){dv[k]=v[3*j+k]-v[3*i+k];vr+=dv[k]*q[p].d[k]/d;}
   for(int k=0;k<3;k++){double t=dv[k]-vr*q[p].d[k]/d;qq+=t*t;double ff=f*q[p].d[k]/d-G*t;fx[3*j+k]+=ff;fx[3*i+k]-=ff;}
   PF+=f*d/3;double W=f*(vr+HG*d),h=A+B>0?A/(A+B):.5;double ex=kap*c*4*d/((a+d)*(a+d))*(e[j]-e[i]);
   fe[i]+=-W*h+G*qq/2+ex;fe[j]+=-W*(1-h)+G*qq/2-ex;
   if(samp){int b=int(d/scl/.02);if(b<400)gr[b]+=1;double w=c*(A+B)/2;msum+=w;for(int m=1;m<12;m++)mom[m]+=w*pow(scl/d,m);}
  }}
 for(double z:v)PK+=z*z/3;}
int main(int c,char**ar){map<string,double>o={{"nx",6},{"ny",6},{"nz",6},{"a",1./30},{"g",.1},{"cut",2.2},{"kap",.05},{"T",80},{"h",.01},{"seed",1},{"cmp",0},{"wave",0},{"A",.25},{"tw",30},{"I",3.771}};
 for(int i=1;i<c;i++){string s=ar[i];auto p=s.find('=');o[s.substr(0,p)]=atof(s.c_str()+p+1);}
 M[0]=o["nx"];M[1]=o["ny"];M[2]=o["nz"];a=o["a"];g=o["g"];cut=o["cut"];kap=o["kap"];I=o["I"];N=M[0]*M[1]*M[2];double L0[3];for(int k=0;k<3;k++)L0[k]=L[k]=M[k];
 mt19937_64 R(1000+(int)o["seed"]);uniform_real_distribution<double>U(-.05,.05);V x(3*N),v(3*N,0.),e(N,I/2),f(3*N),fe(N),x1,v1,e1;
 for(int i=0;i<N;i++){int q[3]={i%M[0],i/M[0]%M[1],i/M[0]/M[1]};for(int k=0;k<3;k++)x[3*i+k]=q[k]+.5+U(R);}
 double t=0,h=o["h"],T=o["T"],W=0,E0=N*I/2,led=0;int cmp=o["cmp"],wave=o["wave"];bool wd=false;double k=2*M_PI/L[0];
 double ac[4]={0};int na=0;double acc=0;int st=0;
 while(t<T-1e-9){double H=cmp&&t>=30&&t<50?-(1-cbrt(.5))/20/scl:0; // dL/L
  if(wave&&!wd&&t>=o["tw"]-1e-9){double k0=0,k1=0;for(double z:v)k0+=z*z/2;for(int i=0;i<N;i++){double s=sin(k*x[3*i]),cc=cos(k*x[3*i]);if(wave==1){v[3*i+1]+=o["A"]*s;v[3*i+2]+=o["A"]*cc;}else v[3*i]+=o["A"]*s;}
    double m[3]={0};for(int i=0;i<3*N;i++)m[i%3]+=v[i]/N;for(int i=0;i<3*N;i++)v[i]-=m[i%3];for(double z:v)k1+=z*z/2;W+=k1-k0;wd=true;}
  samp=(st%50==0&&t>40&&!wave&&!cmp);HG=H;F(x,v,e,f,fe);samp=false;
  if(st%10==0){double K=0,Es=0;for(double z:v)K+=z*z/2;for(double z:e)Es+=z;led=max(led,fabs(K+Es-E0-W)/E0);ac[0]+=K/N;ac[1]+=Es/N;ac[2]+=PF/N;ac[3]+=PK/N;na++;
   if(st%(wave?20:100)==0){double s1=0,c2=0,l1=0,l2=0;for(int i=0;i<N;i++){double s=sin(k*x[3*i]),cc=cos(k*x[3*i]);s1+=v[3*i+1]*s;c2+=v[3*i+2]*cc;l1+=v[3*i]*s;l2+=v[3*i]*cc;}
    printf("%.4f %.7g %.7g %.7g %.7g %.6g %.6g %.6g %.6g %.6g\n",t,ac[0]/na,ac[1]/na,ac[2]/na,ac[3]/na,scl,2*s1/N,2*c2/N,2*l1/N,2*l2/N);for(double&z:ac)z=0;na=0;}}
  // 中点法。箱は半歩・全歩へ。v は固有の速さ
  double s0=scl,sh=scl*(1+H*h/2),s2=scl*(1+H*h);x1=x;v1=v;e1=e;
  for(int i=0;i<3*N;i++){x1[i]+=h/2*(v[i]+H*x[i]);v1[i]+=h/2*(f[i]-H*v[i]);}for(int i=0;i<N;i++)e1[i]+=h/2*fe[i];
  scl=sh;for(int q=0;q<3;q++)L[q]=L0[q]*scl;double Hm=H*s0/sh;HG=Hm;F(x1,v1,e1,f,fe);W+=-3*Hm*(PF+PK)*h;
  for(int i=0;i<3*N;i++){x[i]+=h*(v1[i]+Hm*x1[i]);v[i]+=h*(f[i]-Hm*v1[i]);}for(int i=0;i<N;i++)e[i]+=h*fe[i];
  scl=s2;for(int q=0;q<3;q++)L[q]=L0[q]*scl;t+=h;st++;}
 fprintf(stderr,"ledger %.2e\nmom",led);for(int m=1;m<12;m++)fprintf(stderr," %.5g",mom[m]/max(msum,1e-30));fprintf(stderr,"\ngr");for(int b=0;b<70;b++)fprintf(stderr," %.0f",gr[b]);fprintf(stderr,"\n");}
