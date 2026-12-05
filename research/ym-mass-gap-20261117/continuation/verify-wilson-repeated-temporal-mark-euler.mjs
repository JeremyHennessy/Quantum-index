import assert from 'node:assert/strict';
const fall=(n,k)=>{let h=1n;for(let j=0;j<k;j++)h*=n-BigInt(j);return h;};
const choose=(n,k)=>fall(BigInt(n),k)/fall(BigInt(k),k);
let checks=0;
let A=[1n];
// A_l holds 2^j times the scaled derivative recurrence coefficient.
for(let j=0;j<=12;j++){
 for(let alpha=j;alpha<=j+30;alpha++)for(let m=0;m<=alpha;m++){
  let coeff=0n,expected=choose(alpha,m)*((-1n)**BigInt(m));
  for(let z=0;z<j;z++)expected*=BigInt(-3-2*m-2*z);
  for(let l=0;l<=Math.min(m,j);l++)coeff+=A[l]*fall(BigInt(alpha),l)*choose(alpha-l,m-l)*((-1n)**BigInt(m-l));
  assert.equal(coeff,expected);checks++;
 }
 A=Array.from({length:j+2},(_,l)=>BigInt(-3-2*j-2*l)*(A[l]??0n)+2n*(A[l-1]??0n));
}
console.log(checks+" exact scaled Euler derivative coefficient checks");
