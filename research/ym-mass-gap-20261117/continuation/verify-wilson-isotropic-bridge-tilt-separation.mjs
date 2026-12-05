import assert from 'node:assert/strict';
let checks=0;
const ok=x=>{assert.ok(x);checks++};
const eq=(a,b)=>{assert.equal(a,b);checks++};
for(let m=32;m<=2048;m+=3){
 const lo=Math.ceil(m/4),hi=Math.floor(3*m/4),n=hi-lo+1;
 for(const s of [1,2,7,Math.ceil(Math.sqrt(m)),Math.ceil(2*Math.sqrt(m)),Math.ceil(4*Math.sqrt(m))]){
  const sizes=Array(s).fill(0);for(let t=lo;t<=hi;t++)sizes[t%s]++;
  eq(sizes.reduce((a,b)=>a+b),n);
  ok(Math.max(...sizes)-Math.min(...sizes)<=1);
  for(const v of sizes)ok(v===Math.floor(n/s)||v===Math.ceil(n/s));
  ok(16*Math.floor(m/16)<=m);ok(4*Math.floor(m/16)<=n);
 }
}
for(let n=1n;n<=512n;n++){
 const k=(3n*n+3n)/4n;
 ok((2n**n)*(32n**n)<=(64n**k)*(32n**(n/2n+1n)));
 ok((2n**n)*(4n**n)<=64n**k);
}
console.log(checks+' exact residue-class, threshold and binomial-budget checks');
