// Checks sharp power-counting fixtures, not an interacting Wilson measurement.
import assert from 'node:assert/strict';
const fact=n=>n<2?1:n*fact(n-1);
// radial part of m(k)^2 d^3k, at exp(-2|k|), and angular part /4.
const radial=fact(4)/2**5;
const angularOverPi=(4-2*4/3+4/5)/4;
assert.ok(Math.abs(2*radial*angularOverPi/8-0.1)<1e-15);
const sum=(N,p)=>{let v=0;for(let m=2;m<=N;m++){
  let i=0;for(let j=1;j<m;j++)i+=j**p*(m-j)**p/m**5;
  v+=i;
}return v*N**(3-2*p);};
const table=[1,1.5,2].map(p=>[p,...[32,64,128,256,512].map(N=>sum(N,p))]);
assert.ok(table[0][5]/table[0][4]>1.90);
assert.ok(table[1][5]>table[1][4]+0.01);
assert.ok(Math.abs(table[2][5]-table[2][4])<0.001);
for(const e of [0.01,0.001,0.0001]){
  const G=Math.exp(-e)*(-Math.expm1(-e))**2/e;
  assert.ok(Math.abs(G/e-1)<2.1*e);
}
console.log(JSON.stringify(table));
