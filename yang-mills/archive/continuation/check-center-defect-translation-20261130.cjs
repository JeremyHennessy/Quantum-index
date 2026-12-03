// Exact parity and origin-count checks; node, no dependencies.
const assert = require("node:assert/strict");
const tuples = n => Array.from({length:n**4},(_,i)=>Array.from({length:4},(_,j)=>Math.floor(i/n**j)%n));
const key=(x,d)=>[...x,d].join(",");
const sh=(x,d,k,L)=> x.map((v,j)=>j===d?(v+k)%L:v);
const plaq=(links,x,i,j,L)=>Number(links.has(key(x,i)))^Number(links.has(key(sh(x,i,1,L),j)))^Number(links.has(key(sh(x,j,1,L),i)))^Number(links.has(key(x,j)));
const fs=(links,L)=>tuples(L).reduce((t,x)=>{for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)t+=plaq(links,x,i,j,L);return t},0);
function step(links,L,o) {
 const result=new Set();
 for(const y of tuples(L/2))for(let d=0;d<4;d++) {
  const x=y.map((v,i)=>(2*v+o[i])%L);
  if(links.has(key(x,d))!==links.has(key(sh(x,d,1,L),d)))result.add(key(y,d));
 }
 return result;
}
for(const L of [8,16])for(const b of [2,4]) {
 const fixtures=[new Set([key([0,0,0,0],0)]), new Set(tuples(L).filter(x=>x[0]===0&&x[1]<b).map(x=>key(x,0)))];
 for(const [t,links] of fixtures.entries()){
  let sum=0; const m=fs(links,L);
  for(const a of tuples(b)){
   let next=links;
   for(let q=1;q<b;q*=2) next=step(next,L/q,a.map(v=>Math.floor(v/q)%2));
   sum+=fs(next,L/b);
  }
  assert.equal(sum,t===0?6*b:m*b*b);
  assert(sum<=Math.min(m*b*b,6*links.size*b));
  console.log({L,b,fixture:t,m,s:links.size,sum});
 }
}
