import assert from "node:assert/strict";
// Integer checks of the raising/lowering factorization on rational ratios.
let clocks=0,powers=0;
const pow=(x,n)=>x**BigInt(n);
for(let i=1;i<18;i++)for(let j=1;j<18;j++){
 const m=BigInt(i),n=BigInt(j),d=19n;
 for(const sm of [-1,1])for(const sn of [-1,1]){
  const [a,b]=sm===1?[m,d]:[d,m], [c,e]=sn===1?[n,d]:[d,n];
  assert.equal(b*e+a*c-a*e-b*c,(b-a)*(e-c));clocks++;
 }
 for(let N=6;N<=16;N+=2){
  const h=N/2;
  // Exchange starts with one quantum in the lowered mode: multiply u_n.
  assert.equal(pow(n,N)*pow(m,h)*pow(d,h),pow(n,h)*pow(m,h)*pow(n,h)*pow(d,h));
  // Original period with two marked steps: compare the powers after clearing denominators.
  assert.equal(pow(n,N)*pow(m,h-1),pow(m,h-1)*pow(n,h-1)*pow(n,h+1));
  powers+=2;
 }
}
console.log({clocks,powers});
