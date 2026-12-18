import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++;};
const tuples=(s,k,p=[])=>k===0?(s===0?[p]:[]):Array.from({length:s+1},(_,j)=>tuples(s-j,k-1,[...p,j])).flat();
for(let k=2;k<=4;k++)for(let s=0;s<=9;s++){
 const a=tuples(s,k);for(let i=0;i<a.length;i++)for(let j=0;j<i;j++)
 ok(a[i].filter((x,m)=>x!==a[j][m]).length>=2);
}
// Exact boundedness of (N+1)^7 * 4^(-(N-5)) for N>=6:
// its ratio falls below one already at N=6.
for(let n=6n;n<150n;n++)ok((n+2n)**7n<4n*(n+1n)**7n);
// Majorant ratios for coefficients weighted by k and split at N.
for(let n=6n;n<=384n;n++)for(let k=4n;k<n;k++)ok((k+1n)**2n<=2n*k*(n+1n));
console.log(checks+' exact assertions');
