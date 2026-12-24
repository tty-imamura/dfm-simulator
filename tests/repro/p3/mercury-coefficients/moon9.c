// 元: moon-range/moon.c。mode 9(受け手)・10(対称)で q・C・mu・lambda を外から入れ、KAP で動径のずらしを測る時に足す
// 3 体(点・一次)。mode: 0 ニュートン 1 受け手 n2+引きずり 2 対称 n4+引きずり 3 EIH 4 引きずりだけ 5 受け手の局所重力だけ 6 受け手だが ψ に太陽だけ+引きずり 7 〈割る〉: 8 参照
#include <math.h>
#include <string.h>
typedef long double R; 
#define NB 3
static const R C=299792458.0L;
static R Q=10.0L,CC=4,MU=0,LA=0,KAP=0; void setk(double c,double m,double l,double k){CC=c;MU=m;LA=l;KAP=k;}
static int MODE; static R GM[NB]; static R EP; // EP=1/c^2 倍率
static R XT[NB]; // 体ごとの余分の落ち方(太陽の引力にだけ)
static void acc(const R*x,const R*v,R*a,int newt){
  R r[NB][NB],d[NB][NB][3];
  for(int i=0;i<NB;i++)for(int j=0;j<NB;j++)if(i!=j){R s=0;for(int k=0;k<3;k++){d[i][j][k]=x[3*j+k]-x[3*i+k];s+=d[i][j][k]*d[i][j][k];}r[i][j]=sqrtl(s);}
  R ps[NB];for(int i=0;i<NB;i++){ps[i]=0;for(int j=0;j<NB;j++)if(j!=i)ps[i]+=EP*GM[j]/r[i][j];}
  R an[9]; for(int i=0;i<NB;i++)for(int k=0;k<3;k++){an[3*i+k]=0;for(int j=0;j<NB;j++)if(j!=i)an[3*i+k]+=GM[j]*d[i][j][k]/(r[i][j]*r[i][j]*r[i][j]);}
  if(newt||MODE==0||MODE==4){for(int k=0;k<9;k++)a[k]=an[k];
    if(!newt)for(int i=0;i<NB;i++)for(int k=0;k<3;k++)a[3*i+k]+=XT[i]*(i?GM[0]*d[i][0][k]/(r[i][0]*r[i][0]*r[i][0]):0);return;}
  if(MODE==3){
    for(int i=0;i<NB;i++){for(int k=0;k<3;k++)a[3*i+k]=an[3*i+k];
      R vi2=0;for(int k=0;k<3;k++)vi2+=v[3*i+k]*v[3*i+k];
      for(int j=0;j<NB;j++)if(j!=i){R vj2=0,vij=0,nv=0,xa=0,dv=0;
        for(int k=0;k<3;k++){vj2+=v[3*j+k]*v[3*j+k];vij+=v[3*i+k]*v[3*j+k];nv+=-d[i][j][k]*v[3*j+k];xa+=d[i][j][k]*an[3*j+k];dv+=-d[i][j][k]*(4*v[3*i+k]-3*v[3*j+k]);}
        nv/=r[i][j];R g=GM[j]/(r[i][j]*r[i][j]*r[i][j]);
        R b=-4*ps[i]-ps[j]+EP*(vi2+2*vj2-4*vij-1.5L*nv*nv+0.5L*xa);
        for(int k=0;k<3;k++)a[3*i+k]+=g*d[i][j][k]*b+EP*g*dv*(v[3*i+k]-v[3*j+k])+3.5L*EP*GM[j]/r[i][j]*an[3*j+k];}}
    return;}
  for(int i=0;i<NB;i++)for(int k=0;k<3;k++){a[3*i+k]=0;for(int j=0;j<NB;j++)if(j!=i){R f;
      if(MODE==9||MODE==10){R w2=0;for(int c=0;c<3;c++){R z=v[3*i+c]-v[3*j+c];w2+=z*z;}w2*=EP;f=1-CC*(MODE==9?ps[i]:ps[i]+ps[j])+MU*w2+LA*(2*EP*(GM[i]+GM[j])/r[i][j]-w2);} else if(MODE==1||MODE==5)f=1-4*ps[i]; else if(MODE==2)f=1-4*(ps[i]+ps[j]); else f=1-4*(i?EP*GM[0]/r[i][0]:0);
      a[3*i+k]+=f*GM[j]*d[i][j][k]/(r[i][j]*r[i][j]*r[i][j]);}}
}
static void vel(const R*x,const R*w,R*v){
  for(int k=0;k<9;k++)v[k]=w[k];
  if(MODE==0||MODE==3||MODE==5)return;
  for(int i=0;i<NB;i++)for(int j=0;j<NB;j++)if(i!=j){R s=0;for(int k=0;k<3;k++){R q=x[3*j+k]-x[3*i+k];s+=q*q;}R b=Q*EP*GM[j]/sqrtl(s);for(int k=0;k<3;k++)v[3*i+k]+=b*(w[3*j+k]-w[3*i+k]);}
}
static void f(const R*y,R*o){vel(y,y+9,o);acc(y,y+9,o+9,0);}
#define K 8
static void gbs(R*y,R H){R T[K][18],d0[18];f(y,d0);static const int n[K]={2,4,6,8,10,12,14,16};
  for(int q=0;q<K;q++){R h=H/n[q],a[18],b[18],c[18],d[18],z_[18];for(int i=0;i<18;i++){a[i]=0;b[i]=h*d0[i];}
    for(int s=1;s<=n[q];s++){for(int i=0;i<18;i++)z_[i]=y[i]+b[i];f(z_,d);if(s==n[q])break;for(int i=0;i<18;i++){c[i]=a[i]+2*h*d[i];a[i]=b[i];b[i]=c[i];}}
    for(int i=0;i<18;i++)T[q][i]=0.5L*(a[i]+b[i]+h*d[i]);
    for(int p=q-1;p>=0;p--){R z=(R)n[q]/n[p];z=z*z-1;for(int i=0;i<18;i++)T[p][i]=T[p+1][i]+(T[p+1][i]-T[p][i])/z;}}
  static R cc[18];static int dummy;(void)dummy;for(int i=0;i<18;i++){y[i]+=T[0][i];}(void)cc;}
// 光: opt 0 = 重心の枠・1 = 地球(体1)と一緒に動く枠・2 = 瞬間の座標の距離のまま
static R rho(const R*y0,int opt){R y[18];memcpy(y,y0,sizeof y);if(KAP!=0)for(int b=1;b<3;b++){R z=0;for(int k=0;k<3;k++){R q=y0[3*b+k]-y0[k];z+=q*q;}z=KAP*EP*GM[0]/sqrtl(z);for(int k=0;k<3;k++)y[3*b+k]+=z*(y0[3*b+k]-y0[k]);}R v[9],a[9];vel(y,y+9,v);acc(y,y+9,a,1);
  R d0=0;for(int k=0;k<3;k++){R q=y[6+k]-y[3+k];d0+=q*q;}d0=sqrtl(d0);if(opt==2)return d0;
  // シャピロ: 経路の上の 2ψ の積分(太陽は 5 点ガウスの代わりに log 式・地球と月は端の半径から外側の log)
  R rE=0,rM=0;for(int k=0;k<3;k++){R q=y[3+k]-y[k],p=y[6+k]-y[k];rE+=q*q;rM+=p*p;}rE=sqrtl(rE);rM=sqrtl(rM);
  R sh=2*EP*(GM[0]*logl((rE+rM+d0)/(rE+rM-d0))+GM[1]*logl(d0/6.371e6L)+GM[2]*logl(d0/1.7374e6L));
  R t2=d0/C,t3=2*d0/C;
  R om=opt?0:1; // 枠の速さ u = V_E(opt 1)
  for(int it=0;it<8;it++){R s=0;for(int k=0;k<3;k++){R q=y[6+k]+v[6+k]*t2+0.5L*a[6+k]*t2*t2-y[3+k]-(om?0:v[3+k]*t2+0.5L*a[3+k]*t2*t2);s+=q*q;}t2=(sqrtl(s)+sh)/C;}
  for(int it=0;it<8;it++){R s=0,dt=t3-t2;for(int k=0;k<3;k++){R xm=y[6+k]+v[6+k]*t2+0.5L*a[6+k]*t2*t2,xe=y[3+k]+v[3+k]*t3+0.5L*a[3+k]*t3*t3;
      if(!om)xm+=(v[3+k]*t3+0.5L*a[3+k]*t3*t3)-(v[3+k]*t2+0.5L*a[3+k]*t2*t2);R q=xe-xm;s+=q*q;}(void)dt;t3=t2+(sqrtl(s)+sh)/C;}
  R ck=EP*(GM[0]/rE+GM[2]/d0);if(om){R v2=0;for(int k=0;k<3;k++)v2+=v[3+k]*v[3+k];ck+=0.5L*EP*v2;}
  return 0.5L*C*t3*(1-ck);}
// 入: s[9..]: 太陽に対する重心の状態6(EMB)・月の相対の状態6(位置, w)。gm: 太陽, 地球+月, 月。出: rho と、相対の状態(6)・地球の太陽に対する状態(6)
int run(int mode,double q,const double*s,const double*gm,const double*xt,double H,int nstep,int every,int opt,double*out,double*st,double epf){
  MODE=mode;Q=q;EP=epf/(C*C);GM[0]=gm[0];GM[2]=gm[2];GM[1]=(R)gm[1]-gm[2];for(int i=0;i<3;i++)XT[i]=xt?xt[i]:0;
  R y[18];R fr=GM[2]/(GM[1]+GM[2]),tot=GM[0]+GM[1]+GM[2];
  for(int b=0;b<2;b++)for(int k=0;k<3;k++){R E=s[6*0+3*b+k],m=s[6+3*b+k];y[9*b+k]=0;y[9*b+3+k]=E-fr*m;y[9*b+6+k]=E+(1-fr)*m;R cm=(GM[1]*y[9*b+3+k]+GM[2]*y[9*b+6+k])/tot;for(int i=0;i<3;i++)y[9*b+3*i+k]-=cm;}
  int n=0;for(int t=0;t<=nstep;t++){if(t%every==0){out[n]=(double)rho(y,opt);if(st){R v[9];vel(y,y+9,v);for(int k=0;k<3;k++){st[12*n+k]=y[6+k]-y[3+k];st[12*n+3+k]=v[6+k]-v[3+k];st[12*n+6+k]=y[3+k]-y[k];st[12*n+9+k]=v[3+k]-v[k];}}n++;}gbs(y,H);}
  return n;}
