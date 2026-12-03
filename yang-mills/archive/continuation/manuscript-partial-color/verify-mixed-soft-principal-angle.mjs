import assert from 'node:assert/strict';

// Twice a magnetic quantum number has the same parity as highest weight q.
let levels=0, placements=0;
for(let q=4;q<=300;q++)for(let K=4;K<q;K++){
 let selected=0;
 for(let m2=-q;m2<=q;m2+=2) if(2*Math.abs(m2)>=K) selected++;
 assert.ok(4*selected>=q+1);levels++;
}
// Check compatibility of the two claims at the inclusive quarter cutoffs.
for(let n=4;n<=300;n++){
 const K=Math.floor(n/4), L=K, p=n-Math.floor(K/2);
 assert.ok(p>L);
 for(const cosine of [-1,-0.5,0,0.5,1]){
   const t=0.5/Math.sqrt(n);
   // A spin-half matrix coefficient squared at rotation t; three pairs at least cos(t)^(6n).
   const amp=Math.cos(t)**2+(cosine*Math.sin(t))**2;
   assert.ok(amp**(3*n)>0.4);
   placements++;
 }
}
console.log(JSON.stringify({levels,placements}));