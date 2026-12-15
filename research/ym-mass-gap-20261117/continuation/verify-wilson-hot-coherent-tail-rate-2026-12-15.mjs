// Run: node verify-wilson-hot-coherent-tail-rate-2026-12-15.mjs
import assert from "node:assert/strict";
for(const t of [2,4,10,100,1000]){
 for(const rr of [0.75,1,1.4,2]){
  const k=t*t*rr;
  for(const s of [1e-7,0.01,0.2,1,5,k/2,k,2*k,1e6]){
   // stable log(e^-s+(1-e^-s)e^-k), without reconstructing a rounded uniform.
   const a=-s,b=Math.log(-Math.expm1(-s))-k,m=Math.max(a,b);
   const tk=Math.max(0,-m-Math.log(Math.exp(a-m)+Math.exp(b-m)));
   assert(Math.sqrt(s)-Math.sqrt(tk)<=3*(1+s)/t);
   const rate=1/t+Math.abs(rr-1);
   assert(Math.abs(t*Math.sqrt(tk/k)-Math.sqrt(s))<=8*rate*(1+s));
  }
 }
}
const phi=x=>x>=1?1:x*(1+Math.log(1/x));
for(let a=1;a<20;a++)for(let b=1;b<30;b++){
 const e=2**(-a), x=2**((b-15)/2);
 assert(phi(e*x)<=Math.max(1,x)*phi(e)+1e-14);
}
for(let a=2;a<=17;a++){
 const d=2**(-a);let val=0;
 // Independent 1-D direct quadrature in a log chart for a Gaussian axial norm.
 for(let j=0;j<8000;j++){
  const q=-30+(j+.5)*33/8000, x=Math.exp(q);
  val+=Math.sqrt(2/Math.PI)*Math.exp(-x*x/2)*x*Math.min(1,d/x)*33/8000;
 }
 assert(val<=1.6*phi(d));
 assert(val>=0.4*d*Math.log(1/d));
}
console.log("PASS: 180 compact exponential couplings, 551 logarithmic scaling checks, and 16 two-sided Gaussian integrals");
