// Node >=18, no dependencies. Independent radial diagnostics for three scales.
import assert from "node:assert/strict";
const m=1;
function simp(f,lo,hi,n=8192){
 if(lo>=hi)return 0;const h=(hi-lo)/n;let s=f(lo)+f(hi);
 for(let i=1;i<n;i++)s+=(i%2?4:2)*f(lo+i*h);
 return s*h/3;
}
// Scaled exact Bose calculation for a Gaussian *test* spatial multiplier.
function direct(B,R,v){
 const D=Math.hypot(Math.sqrt(B),R),d=Math.sqrt(B)/D,r=R/D;
 const tau=v*d,lower=v/Math.sqrt(B),limit=48;
 return simp(z=>{
   if(z<=lower)return 0;
   const q=z/D,a=(v/Math.sqrt(B)/z)**2;
   const inc=(q*q/4)+m*m*a/(1-a);
   const gap=inc/(Math.sqrt(m*m+inc)+m);
   const E=m+gap-tau/(2*B),e=Math.exp(-B*E);
   let thermal=1,p=e;
   for(let k=2;k<60&&p>1e-18;k++){
     thermal+=p*(tau===0?1:-Math.expm1(-k*tau)/(-k*Math.expm1(-tau)));p*=e;
   }
   return z*Math.exp(-B*gap+tau/2-(r*z)**2)*thermal;
 },lower,limit);
}
function shape(d,v){
 return simp(z=>z===0?0:z*Math.exp(-d*d*z*z/(8*m)-m*v*v/(2*z*z)+v*d/2-(1-d*d)*z*z),0,48);
}
let records=[],largest=0;
for(const B of [512,2048,8192,32768])for(const R of [1,Math.sqrt(B),B**.8,B**1.2])for(const v of [0,1,3,6]){
 const d=Math.sqrt(B)/Math.hypot(Math.sqrt(B),R);
 const f=direct(B,R,v),g=shape(d,v),err=Math.abs(f/g-1);
 assert(err<.12,[B,R,v,f,g,err]);largest=Math.max(largest,err);records.push({B,R,v,err});
}
for(const d of [0,.125,.5,.75,1]){
 const exact=1/(2*(d*d/(8*m)+1-d*d));
 assert(Math.abs(shape(d,0)/exact-1)<2e-9);
}
const moderate=(B,k)=>{const R=B**k,D=Math.hypot(Math.sqrt(B),R);return direct(B,R,0)/(B*D*D);};
for(const k of [0,.3,.5,.75,1.25]){
 const g=moderate(1048576,k),h=moderate(4194304,k),power=-Math.log(h/g)/Math.log(4);
 assert(Math.abs(power-(1+Math.max(1,2*k)))<.021,[k,power]);
}
const high=[0,8,16,32,64].map(v=>direct(4096,4096**1.5,v));
assert(high.every((x,i)=>i===0||x<high[i-1]));
console.log(JSON.stringify({cases:records.length,largestRelativeError:largest,exactZeroTests:5,widthPowerTests:5,highCrossover:high,largestB:records.filter(q=>q.B===32768).reduce((x,y)=>Math.max(x,y.err),0)}));
