import assert from 'node:assert/strict';
function* points(n,d){if(!d){yield [];return}for(const p of points(n,d-1))for(let i=0;i<n;i++)yield [...p,i];}
const pairs=Array.from({length:4},(_,i)=>Array.from({length:3-i},(_,k)=>[i,i+k+1])).flat();
const complement=ii=>[0,1,2,3].filter(j=>!ii.includes(j));
const key=(x,ii)=>ii.join('')+':'+x.join(',');
function lower(n,w,ii,off){const x=w.slice();for(const [i,j] of complement(ii).entries())x[j]=(w[j]+(w[j]%2?1-off[i]:off[i]))%n;return x;}
let disseminations=0,anchorRows=0,starChecks=0,chains=0;
for(const n of [4,6,8]){
 const xs=[...points(n,4)],V=n**4;
 for(const ii of pairs)for(const off of points(2,2)){
  const c=new Map();
  for(const w of xs){const p=key(lower(n,w,ii,off),ii);c.set(p,(c.get(p)||0)+1);}
  assert.equal(c.size,V/4);assert([...c.values()].every(v=>v===4));disseminations++;
 }
 const e=new Map();
 for(const x of xs)for(const ii of pairs){
  const off=complement(ii).map(j=>x[j]%2);
  assert.deepEqual(lower(n,x,ii,off),x);anchorRows++;
  const [i,j]=ii;const z=x.slice(),y=x.slice();z[i]=(z[i]+1)%n;y[j]=(y[j]+1)%n;
  const b=[key(x,[i]),key(z,[j]),key(y,[i]),key(x,[j])];assert.equal(new Set(b).size,4);
  for(const k of b)e.set(k,(e.get(k)||0)+1);
 }
 assert.equal(e.size,4*V);
 for(const count of e.values()){assert.equal(count,6);starChecks++;}
 const c=new Map();
 for(const x of xs)for(let j=1;j<4;j++)if(x[0]<n-1){
  const k=key(x.slice(1),[j]);if(!c.has(k))c.set(k,[]);c.get(k).push(x[0]);
 }
 assert.equal(c.size,3*n**3);
 for(const arr of c.values()){arr.sort((a,b)=>a-b);assert.deepEqual(arr,[...Array(n-1).keys()]);chains++;}
 assert.equal(3*V+1-(n-1)*c.size,3*n**3+1);
}
console.log(JSON.stringify({disseminations,anchorRows,starChecks,chains}));
