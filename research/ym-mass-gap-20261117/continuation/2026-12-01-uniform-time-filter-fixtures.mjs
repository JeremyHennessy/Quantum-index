// Exact filter formulas with finite-precision sanity checks.
import assert from 'node:assert/strict';
const L=1, delta=0.25;
for(const n of [1,2,4,8,16,32,64]){
  const ratio=e=>Math.exp(delta*(2-e)+n*(Math.log(-Math.expm1(-L*e/n))-Math.log(-Math.expm1(-2*L/n))));
  const sharpenedBound=Math.exp(2*delta)*Math.pow(1/(1+Math.exp(-L/n)),n);
  assert.equal(ratio(2),1);
  for(let j=0;j<=100;j++)assert.ok(ratio(j/100)<=sharpenedBound*(1+1e-12));
  assert.ok(n*Math.log(2)+2*delta-n*Math.log(-Math.expm1(-2*L/n))>=n*Math.log(2));
}
console.log('7 orders, 707 low-energy bounds; atom anchor unchanged');
