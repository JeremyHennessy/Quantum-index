// Exact cyclic momentum-zero calibration + independent thermal quadrature.
let checks=0;const ok=x=>{if(!x)throw Error("check "+checks);checks++};
for(let n=2;n<=31;n++)for(let t=1;t<=89;t++){
 const g=Array.from({length:n},(_,i)=>BigInt((i*i*(t+5)+13*i+t)%53-27));
 const w=Array.from({length:n},(_,i)=>BigInt(((3*i+t)*(i+11))%21-10));
 const s=w.reduce((a,b)=>a+b,0n), sumG=g.reduce((a,b)=>a+b,0n);
 const f=g.map((_,i)=>w.reduce((z,c,j)=>z+c*g[(i+j)%n],0n));
 const projected=s*sumG;
 const residual=f.map(x=>BigInt(n)*x-projected);
 ok(residual.reduce((a,b)=>a+b,0n)===0n);
 ok(f.reduce((a,b)=>a+b*b,0n)*BigInt(n)**2n===residual.reduce((a,b)=>a+b*b,0n)+BigInt(n)*projected**2n)
}
function bose(B,x){return 1/Math.expm1(B*x)}
function simpson(f,a,b,M=1600){const q=(b-a)/M;let s=f(a)+f(b);for(let i=1;i<M;i++)s+=(i%2?4:2)*f(a+i*q);return q*s/3}
const logs=(B,l,u)=>Math.log1p(Math.exp(-B*l)*(-Math.expm1(-B*(u-l)))/(-Math.expm1(-B*l)));
let maxRel=0;
for(const B of [.125,.5,1,2,8])for(const omega of [.125,.25,.5,1,2,4])for(const ratio of [.05,.2,.6,.85,1.17,1.5,2,3,6]){
 const P=ratio*omega, l=Math.abs(omega-P)/2,u=(omega+P)/2;
 const pred=(1+bose(B,omega))*(omega>P?P+2/B*logs(B,l,u):2/B*logs(B,l,u));
 let raw;
 if(omega>P)raw=simpson(a=>(1+bose(B,a))*(1+bose(B,omega-a)),l,u);
 else {
  // Integrate the genuine scattering product with a geometrically refined first interval.
  let a=l;raw=0;
  while(a<l+42/B){let z=Math.min(2*a,a+1/B,l+42/B);raw+=2*simpson(b=>bose(B,b)*(1+bose(B,b+omega)),a,z,160);a=z;}
 }
 const rel=Math.abs(raw-pred)/Math.max(raw,pred);maxRel=Math.max(rel,maxRel,rel);ok(rel<2e-7);
}
for(let i=1;i<47;i++)for(let j=1;j<19;j++){
 const B=.1*i,P=.07*j,w=1e-5*Math.min(P,1/B);
 const exact=(P*P-w*w)**2*(1+bose(B,w))*2/(B*P)*logs(B,(P-w)/2,(P+w)/2);
 const lim=2/B*P**3*bose(B,P/2);
 ok(Math.abs(exact/lim-1)<2e-5);
}
console.log(JSON.stringify({checks,maxRel}));
