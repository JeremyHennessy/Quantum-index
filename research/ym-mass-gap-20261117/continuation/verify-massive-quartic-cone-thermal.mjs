import assert from "node:assert/strict";
const simpson=(f,lo,hi,n)=>{
 let s=f(lo)+f(hi),h=(hi-lo)/n;
 for(let j=1;j<n;j++)s+=(j%2?4:2)*f(lo+j*h);
 return h*s/3;
};
// Independent factorization: first integrate the incoming pair at fixed
// invariant mass M and lab momentum. E is a variable, not fixed by Omega.
function scaled(B,m,u,r,n=150){
 return simpson(x=>simpson(z=>{
   const y=z*z, M=2*m+y/B, P=Math.sqrt(m/B)*x, E=Math.hypot(M,P);
   const inc=y*(M+2*m)/(M*M);
   const avg=simpson(t=>{
     const dst=y*(M+2*m)+2*u*(E-P*r*t)+(1-r*r)*u*u/B;
     const mass2=4*m*m+dst/B;
     return Math.sqrt(Math.max(0,inc*dst/mass2));
   },-1,1,4)/2;
   return m*x*x*2*z*(M/E)*Math.exp(-y-m*x*x/(E+M))*avg;
 },0,7,n),0,18,n);
}
function predicted(u){
 const radial=simpson(z=>2*z*z*Math.sqrt(z*z+u)*Math.exp(-z*z),0,7,600);
 return 2*Math.sqrt(Math.PI)*radial;
}
function latticeVelocity(){
 let n=0,mx=0;
 for(const a of [0.02,0.1,0.7,3])for(const m of [0.2,1,2.3])
  for(let i=0;i<20;i++)for(let j=0;j<20;j++){
   const p=[0.21*i,0.17*j,-0.15*(i+j)];
   const x=(a*m)**2+p.reduce((w,z)=>w+4*Math.sin(z/2)**2,0);
   const s=p.reduce((w,z)=>w+Math.sin(z)**2,0)/(x*(1+x/4));
   assert(s>=0&&s<1);mx=Math.max(mx,s);n++;
  }
 return {velocityChecks:n,largestSquaredGradient:mx};
}
export function run(){
 let pages=0,maxFine=0,maxAnalytic=0;
 assert(Math.abs(predicted(0)/(2*Math.sqrt(Math.PI))-1)<2e-8);
 for(const m of [0.7,1.4])for(const u of [0,0.1,1,4])for(const r of [0,0.5,1]){
   const p=predicted(u), fine=scaled(8192,m,u,r), coarse=scaled(256,m,u,r);
   const e=Math.abs(fine/p-1), slow=Math.abs(coarse/p-1);
   assert(e<.003&&e<slow);maxFine=Math.max(maxFine,e);pages+=2;
   const again=scaled(8192,m,u,r,200);
   maxAnalytic=Math.max(maxAnalytic,Math.abs(again/fine-1));assert(Math.abs(again/fine-1)<3e-6);
 }
 return {pages,maxFine,maxRefinementDifference:maxAnalytic,...latticeVelocity()};
}
if(typeof process!=="undefined" && process.argv[1]?.endsWith("verify-massive-quartic-cone-thermal.mjs")) console.log(JSON.stringify(run()));
