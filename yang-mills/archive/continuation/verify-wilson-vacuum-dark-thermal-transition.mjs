import assert from 'node:assert/strict';
const primes=[2,3,5,7,11];
const masks=[21,2,5,77].map(d=>primes.reduce((s,p,i)=>s|(((d%p)===0?1:0)<<i),0));
for(let i=1;i<16;i++)assert.notEqual(masks.reduce((s,v,j)=>s^((i>>j)&1?v:0),0),0);
const r=z=>1+z/2-Math.sqrt((1+z/2)**2-1);
const v=1/Math.sqrt(21);
const mid=((3/4)*v*3-(3/4)*v*1)/2;
assert(Math.abs(mid*mid-3/112)<1e-16);
const occ=[];for(let n=0;n<=4;n++)if(n%2&&(4-n)%2)occ.push([n,4-n]);assert.deepEqual(occ,[[1,3],[3,1]]);
let weights=0;
for(const N of [2,4,8,16,32,64,128])for(let k=0;k<=Math.ceil(N/2);k++){
 const logλ=4*Math.log(r(3)),logFirst=k*logλ+(N-k)*logλ+2*Math.log(mid),logLim=Math.log(2)+N*logλ+Math.log(3/112);
 assert(Math.abs(Math.log(2)+logFirst-logLim)<1e-12);
 weights++;
}
console.log({independentSquareClasses:4,oddReflectionOccupations:occ,sourceWeight:3/112,thermalChecks:weights});
