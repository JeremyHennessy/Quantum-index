// Numeric independent quadrature on the original SU(2) Haar angle. No dependencies.
const ks=[0,.125,.5,1,2,4,8,16,32,64,128,256], N=16384;
let count=0;
function law(k){
 const z=[], f=[], F=[0], Y=[0], tailF=Array(N+1).fill(0),tailY=Array(N+1).fill(0), h=Math.PI/N;
 for(let i=0;i<=N;i++){const a=i*h,x=2*Math.sin(a/2)**2;z.push(x);f.push(Math.sin(a)**2*Math.exp(-k*x));}
 for(let i=1;i<=N;i++){F.push(F[i-1]+(f[i-1]+f[i])*h/2);Y.push(Y[i-1]+(z[i-1]*f[i-1]+z[i]*f[i])*h/2);}
 for(let i=N-1;i>=0;i--){tailF[i]=tailF[i+1]+(f[i]+f[i+1])*h/2;tailY[i]=tailY[i+1]+(z[i]*f[i]+z[i+1]*f[i+1])*h/2;}
 const norm=F[N],m=Y[N]/norm; let vz=0,vr=0,prev=Infinity;
 for(let i=10;i<N-10;i++){
  if(f[i]/norm<1e-12)continue;
  const x=z[i],k0=(Math.sin(i*h)*Math.exp(-k*x)), tau=(F[i]/norm<.5?m*F[i]-Y[i]:tailY[i]-m*tailF[i])/k0;
  if(tau< -1e-9||k>=1&&tau>1.003*x/k+1e-10||x>=1&&tau>2.003*(2-x)+1e-10)throw Error("Stein bound "+[k,x,tau]);
  vz+=tau*tau*f[i]*h/norm;vr+=tau*tau*((1-x)**2/(x*(2-x)))*f[i]*h/norm;count++;
 }
 if(vz*(1+k)**4>15||vr*(1+k)**3>6)throw Error("velocity scaling");
 function quantile(u){let lo=0,hi=N;while(hi-lo>1){const j=(hi+lo)>>1; if(F[j]/norm<u)lo=j;else hi=j;}
  return z[lo]+(z[hi]-z[lo])*(u*norm-F[lo])/(F[hi]-F[lo]);}
 return {quantile,m,e:[vz,vr]};
}
const a=ks.map(law);let pairs=0;
const r=z=>Math.sqrt(z*(2-z));
for(let i=0;i<ks.length;i++)for(let j=i+1;j<ks.length;j++){
 let dz=0,dr=0; const k=ks[i], d=ks[j]-k;
 for(let x=0;x<1024;x++){const u=(x+.5)/1024,v=a[i].quantile(u),w=a[j].quantile(u);if(w>v+1e-8)throw Error("wrong tilt order");dz+=(v-w)**2/1024;dr+=(r(v)-r(w))**2/1024;}
 if(Math.sqrt(dz)>4*d/(1+k)**2||Math.sqrt(dr)>3*d/(1+k)**1.5)throw Error("transport bound");
 pairs++;
}
// Independent exact tensorized identity on centered two-point residuals.
let tensor=0;for(let a0=-2;a0<=2;a0++)for(let a1=-2;a1<=2;a1++)for(let b=-3;b<=3;b++){
 const exact=[-1,1].flatMap(x=>[-1,1].map(y=>(b+a0*x+a1*y)**2)).reduce((u,v)=>u+v)/4;
 if(exact!==b*b+a0*a0+a1*a1)throw Error("block decomposition");tensor++;
}
console.log(JSON.stringify({stein_checks:count,pairs,quantile_points:pairs*1024,tensor}));
