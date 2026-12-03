import assert from 'node:assert/strict';
const fact=n=>Array.from({length:n},(_,i)=>BigInt(i+1)).reduce((a,b)=>a*b,1n);
const choose=(n,k)=>fact(n)/(fact(k)*fact(n-k));
let moments=0,reindex=0;
for(let d=1;d<=15;d++){
 const c=Array.from({length:d+1},(_,j)=>(j%2?-1n:1n)*choose(d,j));
 for(let q=0;q<=d;q++){
  const v=c.reduce((s,x,j)=>s+x*BigInt(j)**BigInt(q),0n);
  assert.equal(v,q<d?0n:(d%2?-1n:1n)*fact(d));moments++;
 }
 for(let per=17;per<=40;per++){
  const u=Array.from({length:per},(_,i)=>BigInt((i*i+d*i+7)%31)-15n);
  const f=Array.from({length:per},(_,i)=>BigInt((i*i*i+11*d+i)%23)-11n);
  const a=u.reduce((v,s,i)=>v+f[i]*c.reduce((r,y,j)=>r+y*u[(i+j)%per],0n),0n);
  const b=u.reduce((v,s,i)=>v+s*c.reduce((r,y,j)=>r+y*f[(i+per-j)%per],0n),0n);
  assert.equal(a,b);reindex++;
 }
}
console.log(JSON.stringify({moments,reindex}));