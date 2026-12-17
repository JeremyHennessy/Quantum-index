import assert from "node:assert/strict";
let checks=0;
const close=(a,b)=>{assert.ok(Math.abs(a-b)<2e-9*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);checks++};
const le=(a,b)=>{assert.ok(a<=b+1e-9*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);checks++};
// Independently use covariance inversion and the physical quadratic OU action.
for(let i=1;i<=1536;i++){
 const eps=2**(-1-i/122), s=(1/eps+1)/2,c=(1/eps-1)/2;
 const q=c/s, cond=s-c*c/s;
 close(cond,2/(1+eps));
 close(2*cond,(1-q*q)*2*s);
 const scale=eps/Math.sqrt(2);
 const fLow=scale*scale*2*(s+c)**2;
 close(fLow,1);
 close((1-q*q)**2*fLow,16*eps**2/(1+eps)**4);
 close(scale*scale*2*((s+c)**2+(s-c)**2),1+eps**2);
 const d=(1+eps)/2,b=(eps-1)/2;
 close(2*(d+b),2*eps); // z² centered
 close(2*(d-b),2);     // v² centered
}
// Finite-dimensional form test: scalar observations arise from overlapping currents,
// all active links integrated against one vector in the exact joint gradient norm.
for(let j=1;j<=300;j++){
 const dim=8, edges=7,eta=.8, rates=Array.from({length:dim},(_,k)=>(k+.3)/(j%9+2));
 const z=Array.from({length:edges},(_,e)=>Array.from({length:dim},(_,k)=>Math.sin(3*e+2*k+j)*(1+(e+k)%3)));
 const gradient=(w,e,k)=>Math.sqrt(rates[k]/edges)*w[k];
 const pair=w=>z.reduce((s,row,e)=>s+row.reduce((t,x,k)=>t+x*gradient(w,e,k),0),0);
 const cs=Array.from({length:dim},(_,k)=>pair(Array.from({length:dim},(_,l)=>Number(l===k))));
 const low=cs.map((x,k)=>rates[k]<=eta?x:0);
 const weight=low.reduce((s,x)=>s+x*x,0),budget=z.flat().reduce((s,x)=>s+x*x,0);
 const energy=z.reduce((s,row,e)=>s+row.reduce((t,_,k)=>t+gradient(low,e,k)**2,0),0);
 close(pair(low),weight);le(energy,eta*weight);
 le(weight**2,budget*energy);le(weight,eta*budget);
}
console.log(JSON.stringify({checks,gaussianRows:1536,formControls:300}));
