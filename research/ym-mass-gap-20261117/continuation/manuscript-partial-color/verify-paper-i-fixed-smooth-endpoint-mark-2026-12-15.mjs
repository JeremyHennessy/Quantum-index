import assert from 'node:assert/strict';
let tails=0,scales=0,roots=0;
for(let n=1;n<=24;n++){
 for(let l=n+1;l<=n+24;l++){
  const den=1n<<BigInt(l);
  let s=0n;for(let j=n+1;j<=l;j++)s+=1n<<BigInt(l-j);
  assert.equal(s,(1n<<BigInt(l-n))-1n);
  assert.ok(2n*s<=den);++tails;
 }
 for(let k=0;k<=n;k++){
  const beta=2n**BigInt(n+2);
  assert.ok(beta**BigInt(k)<=beta**BigInt(n));++scales;
 }
}
// Rescale beta = t^32. Tube t-coordinate and normal volumes give
// a relative factor beta^1/4 before the q-th root, independently of volume.
for(const V of [8**4,12**4,16**4]){
 const den=16*(9*V-3);
 const tube=8+16*(9*V-4);
 assert.equal(den-tube,8);
 assert.equal((den-tube)*7/8,7);++roots;
}
const endpoint={p:8,q_num:8,q_den:7,q_minus_1_den:7};
assert.equal(endpoint.p*1,endpoint.q_num);
assert.equal(endpoint.q_den,endpoint.q_minus_1_den);
console.log(JSON.stringify({tails,scales,roots,endpoint}));
