// Exact graph/axis checks. Run with node.
import assert from 'node:assert/strict';
const E=['Xa','Xb','Xc','Xd','Ya','Yb','Yc','Yd','ab','ac','XY'];
const key=e=>E.find(f=>f===e||f===e[1]+e[0]);
const swap=(e,a,b)=>key([...e].map(x=>x===a?b:x===b?a:x).join(''));
const z={X:3,Y:1,a:1,b:-3,c:-3,d:1};
assert.deepEqual(E.filter(x=>![...x].some(y=>'Xb'.includes(y))).sort(),['Ya','Yc','Yd','ac'].sort());
let checks=1;
for(let m=0;m<2048;m++){
 let sel=E.filter((_,j)=>(m>>j)&1);
 let match=new Set(sel.join('')).size===2*sel.length;
 for(const [a,b] of [['X','Y'],['b','c']]){
  let w=sel.map(e=>swap(e,a,b));assert.ok(w.every(Boolean));
  assert.equal(new Set(w.join('')).size===2*w.length,match);checks+=2;
 }
}
for(let n=8;n<=120;n++){
 const q=Math.floor(n/8);
 for(const e of ['Ya','Yc','Yd','ac']){
  assert.equal(Math.abs(z[e[0]]+z[e[1]]),2);
  let dist=[1n],den=1n;
  for(const x of e)for(let j=0;j<n;j++){
   const a=BigInt(3+z[x]),b=6n-a;
   dist=Array.from({length:dist.length+1},(_,i)=>b*(dist[i]||0n)+a*(dist[i-1]||0n));den*=6n;
  }
  assert.equal(dist.reduce((a,b)=>a+b,0n),den);
  const w=dist.slice(n-q,n+q+1).reduce((a,b)=>a+b,0n);
  assert.ok(Number(w)/Number(den)<=Math.exp(-25*n/576)*(1+1e-13));
  checks+=3;
 }
 let f=1;for(let i=0;i<=q;i++)f*=(n-i)/(n+i+1);
 assert.ok(f<=Math.exp(-n/128));checks++;
}
console.log({checks});
