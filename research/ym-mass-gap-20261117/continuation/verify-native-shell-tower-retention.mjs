import assert from 'node:assert/strict';
let towers=0,clips=0;
for(let n=4;n<=11;n++)for(let seed=1;seed<=12;seed++){
 const N=1<<n, c=Array.from({length:n},(_,i)=>1+(seed*(i+1)*7+i*i)%11);
 const levels=Array.from({length:n},(_,j)=>Array.from({length:N},(_,x)=>{
   let v=0;for(let i=j;i<n;i++)v+=c[i]*((x>>i)&1?1:-1);return v;
 }));
 const norm=v=>v.reduce((s,x)=>s+x*x,0);
 const diff=(u,v)=>u.map((x,i)=>x-v[i]);
 let loss=0,clippedLoss=0;
 for(let j=0;j<n-1;j++){
  const A=levels[j],B=levels[j+1],V=diff(A,B);
  assert.equal(norm(A)-norm(B),norm(V));
  assert.equal(V.reduce((s,x,i)=>s+x*B[i],0),0);
  assert(A.every((x,i)=>x+A[i^(1<<j)]===2*B[i]));
  loss+=norm(V);
  const ct=x=>Math.max(-9,Math.min(9,x));
  const a=A.map(ct),b=B.map(ct); // odd functions of the joint signs have exactly zero mean.
  assert.equal(a.reduce((s,x)=>s+x,0),0);
  assert.equal(b.reduce((s,x)=>s+x,0),0);
  const e=norm(diff(a,b));
  assert(e<=norm(V));
  const ab=a.reduce((s,x,i)=>s+x*b[i],0),scale=Math.sqrt(norm(a)*norm(b));
  assert(ab/scale+1e-14>=1-e/(2*scale));
  clippedLoss+=e;
  towers++;clips++;
 }
 assert.equal(loss,norm(levels[0])-norm(levels[n-1]));
 assert(clippedLoss<=loss);
}
console.log({towers,clips});

