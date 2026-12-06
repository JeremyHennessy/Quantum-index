import assert from 'node:assert/strict';
let n=0;const eq=(a,b)=>{assert.equal(a,b);n++};
for(let a=1n;a<35n;a++)for(let b=a+1n;b<65n;b++){
 // l=a/b, f_l(1) and f_l(l²) have same magnitude opposite denominators.
 const f1=[a+b,a-b], f2=[a*(a+b),a*(b-a)];
 eq(f1[0]*f2[1]+f2[0]*f1[1],0n);
}
// f leading units: 1/4 times [-1/6 +(1/4)/3 +(3/4)/7].
eq(-14n+7n+9n,2n);eq(2n*168n,84n*4n);
// Vacuum-normalized diagonal: -2/24+1/40=-7/120.
eq(-2n*5n+3n,-7n);
const C=(a,b)=>{let z=1n;for(let j=1n;j<=b;j++)z=z*(a+1n-j)/j;return z};
for(let m=3;m<=120;m++) {
 const apply=v=>v.map((x,i)=>BigInt(i>0?1:0)*x+BigInt(i<m-1?1:0)*x+(v[i-1]??0n)+(v[i+1]??0n));
 const ones=Array(m).fill(1n);
 eq(apply(ones).reduce((s,x)=>s+(x-4n)**2n,0n),8n);
 for(let i=Math.floor(m/3);i<=Math.floor(m*2/3);i++){
  let v=ones.map((_,j)=>BigInt(j===i));
  const kMax=Math.min(12,i,m-1-i);
  for(let k=0;k<=kMax;k++) {eq(v[i],C(BigInt(2*k),BigInt(k)));v=apply(v);}
 }
}
console.log(n+' exact checks');
