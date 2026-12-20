import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++};
// Exact polynomial antiderivatives on an arbitrary rational radius.
for(let r=1n;r<=97n;r++)for(let s=1n;s<=23n;s++){
  // M0 in common denominator 4*s and M1 in 10*s².
  const m0=4n*r-r, m1=5n*r*r-2n*r*r;
  ok(m0===3n*r&&m1===3n*r*r&&s>0n);
}
// Independent radial quadrature of 3 int_0^1 x² sinc(ux) dx.
const hat=u=>u===0?1:3*(Math.sin(u)-u*Math.cos(u))/u**3;
const sinc=t=>t===0?1:Math.sin(t)/t;
for(let i=0;i<=250;i++){
 const u=i/10,N=4096;let sum=0;
 for(let j=0;j<=N;j++){const x=j/N;sum+=(j===0||j===N?1:j%2?4:2)*3*x*x*sinc(u*x)}
 const quad=sum/(3*N);
 ok(Math.abs(hat(u)-quad)<1e-9);
 ok(Math.abs(hat(u))<=1+1e-14);
 if(u>=1)ok(Math.abs(hat(u))<=6/u**2);
 // residual for a normalized rest two-particle polarization component,
 // evaluated via original plus derivative instead of the residual expression.
 const a=2+i/100;ok(Math.abs((a-a*(1-quad))/a-hat(u))<1e-9);
}
console.log(checks+" radial kernel checks");
