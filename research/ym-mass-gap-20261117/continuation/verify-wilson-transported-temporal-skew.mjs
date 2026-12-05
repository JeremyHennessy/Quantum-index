import assert from 'node:assert/strict';
let nck=0;
function W(n,b){return n*(n+2)/(b+n+1);}
for(const b of [1,2,3,5,10,30,100,1000]){
 for(let n=0;n<=400;n++)for(let d=0;d<12;d++){
  const w=W(n,b),h=W(n+d,b);
  assert(1+h<=(d+1)**2*(1+w)+1e-12);nck++;
  const a=n+d+2,ratio=(a+Math.hypot(b,a))/b;
  assert(ratio<=(6+2*d)*(1+w)+1e-11);nck++;
 }
}
const N=21, S=3;
let seed=541131;
const rnd=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>9)%m;
let ex=0;
for(let u=0;u<500;u++){
 const j=rnd(N);
 for(let n=0;n<N;n++)for(let m=0;m<N;m++){
  const b=Math.abs(n-m)<=S?BigInt(rnd(13)-6):0n;
  const Q=+(n<=j),Qright=+(m<=j),Eright=+(m<=j+S),dQ=+(j<n&&n<=j+S);
  const p=n<7?2n:3n, t=m<7?2n:3n; // arbitrary exact local spectral dress factors
  const dressedNumerator=p*b; const denominator=t;
  assert(denominator!==0n);
  assert.equal(BigInt(Q)*dressedNumerator,BigInt(Q*Eright)*dressedNumerator); ex++;
  assert.equal(BigInt(1-(1-Q)*(1-Qright))*dressedNumerator,BigInt(Q*Eright+dQ*Qright)*dressedNumerator);ex++;
 }
}
console.log(ex+" exact dressed-band checks and "+nck+" numerical coefficient-envelope controls");
