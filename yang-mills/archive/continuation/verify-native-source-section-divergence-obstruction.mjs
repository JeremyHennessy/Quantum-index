import assert from 'node:assert/strict';
const coefficients=[1n,1n,-1n,-1n], displacement=[0n,0n,1n,-1n];
const moments=Array.from({length:4},(_,k)=>coefficients.reduce((s,c,j)=>s+c*displacement[j]**BigInt(k),0n));
assert.deepEqual(moments,[0n,0n,-2n,0n]);
// Exact commuting subgroup links represented as Gaussian integers divided by 5.
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c], conjugate=([a,b])=>[a,-b];
let checked=0;
for(const L of [4,6,8,10,12,16,32,64]){
 let sum=0n;
 for(let x=0;x<L;x++){
  const U=[3n,x%2?-4n:4n], V=[3n,x%2?4n:-4n];
  const h=mul(U,conjugate(V)), hp=mul(V,conjugate(U));
  sum+=(h[1]-hp[1])**2n;checked++;
 }
 assert.equal(sum,2304n*BigInt(L));
}
console.log(JSON.stringify({momentCases:moments.length,configurationSites:checked}));