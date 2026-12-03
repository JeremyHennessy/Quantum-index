import assert from 'node:assert/strict';
let checks=0;
for(const a of [1,.25,.01,.001])for(const c of [.2,1,2,5])for(const e of [.001,.01,.03,.08]){
 const E1=c-e,E2=c+e,z=[1,Math.exp(-a*E1),Math.exp(-a*E2)];
 assert.equal(Number(E1<=c)-Number(E2<=c),1);
 const zDiff=Math.abs(z[1]-z[2]);
 assert.ok(zDiff<=2*a*e*(1+1e-12));
 const f=x=>1/(1+x);
 assert.ok(Math.abs(f(E1)-f(E2))<=2*e*(1+1e-12));
 const m=Math.ceil(1/a);
 assert.ok(Math.abs(z[1]**m-z[2]**m)<=m*zDiff*(1+1e-10)+1e-15);
 for(const eta of [.005,.02,.1]){
  const low=x=>x>c?0:Math.min(1,(c-x)/eta);
  const high=x=>x<=c?1:Math.max(0,1-(x-c)/eta);
  for(const x of [0,E1,c,E2,c+2*eta])assert.ok(low(x)<=Number(x<=c)&&Number(x<=c)<=high(x));
  checks++;
 }
}
console.log(JSON.stringify({matrixCases:64,brackets:checks}));