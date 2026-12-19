import assert from "node:assert/strict";
let checks=0, maxRatio=0;
function test(x,msg){assert.ok(x,msg);checks++;}
function bessel(m,z){
 let logt=0,sh=0,mass=1,sum=0,sum2=0;
 for(let k=1;k<=Math.ceil(2*z)+180;k++){
  logt+=2*Math.log(z/2)-Math.log(k)-Math.log(m+k);
  if(logt>sh){const fac=Math.exp(sh-logt);mass*=fac;sum*=fac;sum2*=fac;sh=logt}
  const v=Math.exp(logt-sh);mass+=v;sum+=k*v;sum2+=k*k*v;
 }
 let l=m*Math.log(z/2);for(let k=2;k<=m;k++)l-=Math.log(k);
 const mu=sum/mass,v=sum2/mass-mu*mu;
 return [l+sh+Math.log(mass),m+2*mu,4*v,mu,v];
}
for(let a=0;a<=90;a++){
 const z=2**(-8+a/6), b=bessel(1,z);
 for(let m=2;m<=48;m++){
  const c=bessel(m,z),u=c[1]+b[1],d=c[1]-b[1],L=b[0]-c[0],ds=c[2]-b[2],D=m*m-1;
  const tol=2e-8*(1+u);
  test(c[4]>=-tol&&c[4]<=c[3]+tol,"count variance");
  test(d>0&&L>0&&d<=2*L+tol,"positive log control");
  test(d+tol>=D/u&&d<=D/(u-2)+tol,"Riccati barriers");
  test(ds<=tol&&ds>=-2*d-tol,"curvature bounds");
  test(Math.abs(ds-(D-u*d))<tol*10,"series/Riccati agreement");
  maxRatio=Math.max(maxRatio,d/L);
 }
}
for(let a=1n;a<=64n;a++)for(let b=1n;b<=64n;b++){
 // On D=diag(a,a+b), A=a*(1,1)^T(1,1), 0<=A<=2D even as the relative gap becomes small.
 const det=(2n*a-a)*(2n*(a+b)-a)-a*a;
 test(det===2n*a*b && det>0n,"positive form with surviving off-diagonal");
 test(a*a<=4n*a*(a+b),"relative-to-absolute band bound");
}
console.log("Wilson form-control checks",checks,"sampled max score/log",maxRatio);
