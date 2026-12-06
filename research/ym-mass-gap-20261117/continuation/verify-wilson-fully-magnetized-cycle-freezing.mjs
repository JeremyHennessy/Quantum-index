import assert from "node:assert/strict";
// Exact character tridiagonal identity with rational spectra (common denominator).
let cases=0, differences=0;
for(let seed=1;seed<=110;seed++){
  const n=3+seed%12,m=2+seed%9;
  const k=[100n];
  for(let j=1;j<n;j++)k.push(k[j-1]*BigInt(71+(seed+j*13)%28)/100n);
  k.push(0n);
  const p=k.map(x=>x**BigInt(m-1));
  const d=k.reduce((z,x,j)=>z+(j===0?1n:2n)*x*p[j],0n);
  let mixed=0n,telescoping=0n;
  for(let j=0;j<n;j++){
    mixed+=k[j]*p[j+1]+k[j+1]*p[j];
    telescoping+=(k[j]-k[j+1])*(p[j]-p[j+1]);
    differences++;
  }
  assert.equal(d-mixed,telescoping);
  const big=k.slice(0,-1).reduce((a,x,j)=>x-k[j+1]>a?x-k[j+1]:a,0n);
  assert(telescoping>=0n&&telescoping<=big*p[0]);
  cases++;
}
console.log({cases,differences});
