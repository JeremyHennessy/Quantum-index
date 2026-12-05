import assert from 'node:assert/strict';
function match(a){if(!a.length)return [[]];return a.slice(1).flatMap(j=>match(a.filter(k=>k!==a[0]&&k!==j)).map(m=>[[a[0],j],...m]));}
const P=match([0,1,2,3,4,5]);assert.equal(P.length,15);
function choices(a,k){if(k===0)return [[]];return a.flatMap((x,i)=>choices(a.slice(i+1),k-1).map(c=>[x,...c]));}
const N=choices([1,2,3,4,5],2).map(plus=>Array.from({length:6},(_,i)=>i===0||plus.includes(i)?1:-1));
const sumPow=(x,n)=>x.reduce((a,b)=>a+BigInt(b)**BigInt(n),0n);
let sections=0,incidence=0,formula=0;
for(const pairs of P){
 for(let l=1;l<=80;l++){
  const x=Array(6);pairs.forEach(([i,j],k)=>{x[i]=(k+1)*l+k*k+1;x[j]=-x[i];});
  assert.equal(sumPow(x,1),0n);assert.equal(sumPow(x,3),0n);assert.equal(sumPow(x,5),0n);
  assert.equal(x.slice(1).reduce((p,y)=>p*BigInt(x[0]+y),1n),0n);sections++;
 }
}
for(const p of N){
 const incident=P.filter(m=>m.every(([i,j])=>p[i]+p[j]===0));assert.equal(incident.length,6);
 const non=P.filter(m=>!incident.includes(m));assert.equal(non.length,9);
 const faces=non.map(m=>m.find(([i,j])=>p[i]+p[j]===0).join(','));
 assert.equal(new Set(faces).size,9);assert.equal(p.slice(1).filter(x=>x+p[0]===0).length,3);incidence++;
}
function D(n){return n<0?0n:((BigInt(n+1)**3n)+BigInt(n+1))/2n;}
for(let n=1;n<=1200;n++){
 const K=Math.floor(n/4),k=K-(K+n)%2,q=Math.floor(K/2);
 const r=Math.floor(q/4)+1;
 assert.ok(q-4*r<0&&k-9*r<0);
 for(const s of [0,r,Math.floor(n/5),Math.floor(n/5)+1]){
  const m=n-5*s;assert.ok(D(n)-D(m)>=0n);
  assert.equal(m-(k-9*s)-(n-k),4*s);
  assert.equal(m-(q-4*s),n-q-s);formula++;
 }
}
assert.equal(155n*256n-13085n*3n,425n);
console.log({sections,incidence,formula});
