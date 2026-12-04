import assert from 'node:assert/strict';
let count=0;
const eq=(a,b)=>{assert.equal(a,b);count++};
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const bar=([a,b,c,d])=>[a,-b,-c,-d];
const E=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1n:0n));
const U=[...E,[3n,4n,0n,0n],[3n,0n,4n,0n],[3n,0n,0n,4n],[0n,3n,0n,4n]];
let state=20261204n;
const draw=()=>{state=(1103515245n*state+12345n)%(1n<<31n);return U[Number((state>>12n)%BigInt(U.length))];};
let nonzero=0;
for(let k=0;k<256;k++){
 const x=Array.from({length:4},draw),y=Array.from({length:4},draw);
 let observed=0n;
 for(const a of E)for(const b of E)for(const c of E)for(const d of E){
  const g=[a,b,c,d];
  let v=1n;
  for(let j=0;j<4;j++)v*=mul(mul(mul(x[j],g[(j+1)%4]),bar(y[j])),bar(g[j]))[0];
  observed+=v;
 }
 const expected=4n*x.reduce(mul)[0]*y.reduce(mul)[0];
 eq(observed,expected);
 if(expected!==0n)nonzero++;
}
assert.ok(nonzero>=5);count++;
eq(6n*2500n/(2500n-100n),6n); // integer check of coarse rooted upper
assert.ok(2n*6n<2500n-100n);count++;
console.log(count+" exact Haar-square and rooted-majorant checks passed ("+nonzero+" nonzero square witnesses).");