import assert from 'node:assert/strict';
let periodic=0,blocks=0,rank=0;
for(const u of [.04,.1,.3,.5,.8])for(const N of [2,3,4,7,12,21]){
 const r=(1-u)/(1+u),tr=1+r**N,A01=u/(1+u),A10N=(1-r**(N-1))/2;
 const p=2*A01*A10N/tr;
 assert(p>0&&p<1&&Math.abs(p-u/(1+u)*(1-r**(N-1))/(1+r**N))<1e-14);
 periodic++;
 for(let l=1;l<=26;l++){
  const a=(1+r**l)/2,b=(1-r**l)/2,Z=a*a+b*b,aff=2*a*b/Z;
  assert(Math.abs(aff-(1-r**(2*l))/(1+r**(2*l)))<1e-14);
  blocks++;
 }
 for(const m of [1,5,8,14]){
  const x=(1+r)**(-m),z=((1+r**N)/(1+r)**N)**m;
  assert(z**(1/N)>=x-1e-14);rank++;
 }
}
console.log({periodicMismatchChecks:periodic,blockHellingerChecks:blocks,positiveEntropyChecks:rank});
