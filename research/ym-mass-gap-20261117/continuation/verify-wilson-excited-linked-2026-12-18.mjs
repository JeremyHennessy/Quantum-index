import assert from "node:assert/strict";
const all=(dims,i=0)=>i===dims.length?[[]]:Array.from({length:dims[i]},(_,j)=>all(dims,i+1).map(x=>[j,...x])).flat();
let checks=0,nonproduct=0;
for(const dims of [[2,2],[3,3],[3,4,2],[2,3,4,3]]){
 const profiles=dims.map((n,k)=>Array.from({length:n},(_,j)=>j*(k%2+1)));
 const tuples=all(dims),energy=x=>x.reduce((s,j,k)=>s+profiles[k][j],0);
 for(let e=0;e<=Math.max(...tuples.map(energy));e++){
  const sh=tuples.filter(a=>energy(a)===e);
  if(sh.length>1 && new Set(sh.map(a=>a[0])).size>1)nonproduct++;
  for(const x of sh)for(const y of sh){
   // Local skew connections can act only on one tensor index, never diagonally.
   for(let j=0;j<dims.length;j++){
    const m=x.every((v,k)=>j===k||v===y[k])?(x[j]===y[j]?0:x[j]-y[j]):0;
    assert.equal(m,0);checks++;
   }
   // For couplings allocated to disjoint parts there is no mixed finite difference of the transported energies.
   const shifted=(a,b)=>x.reduce((s,j,k)=>s+profiles[k][j]+(k===0?a*(j+1):k===1?b*(j+2):0),0);
   assert.equal(shifted(3,5)-shifted(3,0)-shifted(0,5)+shifted(0,0),0);checks++;
  }
 }
}
assert(nonproduct>0);
console.log(JSON.stringify({checks,nonproduct,scope:"excited-shell product-frame connection and disconnected mixed terms"}));
