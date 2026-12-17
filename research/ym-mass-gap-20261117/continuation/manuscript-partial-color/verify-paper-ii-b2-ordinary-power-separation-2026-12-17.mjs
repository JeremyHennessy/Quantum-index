import assert from 'node:assert/strict';
const dims=(a,b,c)=>Math.max(0,Math.min(c,a+b)-Math.abs(a-b)+1);
function byWeights(a,b,c) {
  const coeff=(t)=>{let count=0; for(let i=-a;i<=a;i++)for(let j=-b;j<=b;j++)count+=Math.max(0,c-Math.abs(t-i-j)+1);return count};
  return coeff(0)-coeff(1);
}
function split(n,m) {
  let full=0,indiv=0,ordinary=0,mixed=0;
  for(let r=0;r<=n;r++)for(let s=0;s<=n;s++){
    const u=dims(n-r,n-s,n);
    full+=u;
    if(r>=m||s>=m)indiv+=u;
    if(r+s>=m)ordinary+=u;
    if(r<m&&s<m&&r+s>=m)mixed+=u;
  }
  return {full,indiv,ordinary,mixed};
}
let checks=0;
const eq=(a,b)=>{assert.equal(a,b);checks++};
for(let n=8;n<=19;n++){
  const m=n-Math.floor(n/8);
  let missed=0;
  for(let r=0;r<=n;r++)for(let s=0;s<=n;s++){
    const w=byWeights(n-r,n-s,n);
    eq(dims(n-r,n-s,n),w);
    const powers=Array.from({length:m+1},(_,k)=>[k,m-k]);
    eq(powers.some(([k,l])=>k<=r&&l<=s),r+s>=m);
    if(r<m&&s<m&&r+s>=m)missed+=w;
  }
  const a=split(n,m);
  eq(a.mixed,missed);eq(a.ordinary-a.indiv,missed);
  eq(a.full,((n+1)**3+n+1)/2);
}
const q1=split(8,7);eq(q1.mixed,125);eq(q1.indiv,60);eq(q1.ordinary,185);
console.log(JSON.stringify({checks,q1,large:[8,32,128].map(q=>{const a=split(8*q,7*q);return [q,a.mixed,a.mixed/a.full]})}));
