import assert from 'node:assert/strict';
const n=6;
let seed=51353;
const rnd=m=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>7)%m;
let exact=0;
for(let rep=0;rep<4000;rep++){
 const d=Array.from({length:n},()=>BigInt(rnd(25)-12)),q=Array.from({length:n},()=>BigInt(rnd(2)));
 const U=Array.from({length:n},()=>BigInt(rnd(19)-9)),V=Array.from({length:n},()=>BigInt(rnd(19)-9));
 const R=Array.from({length:n},()=>Array.from({length:n},()=>BigInt(rnd(13)-6)));
 const cutoff=BigInt(rnd(13));
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   let b=0n, p=0n, low=0n, high=0n;
   for(let k=0;k<n;k++){
     const x=U[i]*R[k][i]*d[k]*R[k][j]*V[j];
     b+=x;p+=(1n-q[k])*x;
     if(d[k]>=-cutoff&&d[k]<=cutoff)low+=q[k]*x;
     else high+=q[k]*x;
   }
   assert(b-p===low+high); exact++;
 }
}
let powers=0;
for(const a of [0.5,0.1,1e-2,1e-4,1e-6,1e-10]){
 const L=1+Math.log(1/a);
 for(let s=0;s<=12;s++)for(let t=0;t<=12;t++){
   const left=Math.sqrt((1+L)**t)*((1+L)**s*a+Math.exp(-L));
   assert(left<=2*a*(1+L)**(s+t/2)); powers++;
 }
}
console.log(exact+" exact mixed-slot checks and "+powers+" numerical cutoff-balancing checks");
