import assert from 'node:assert/strict';
const graphs=[
 {v:4,e:[[0,1],[1,2],[2,3],[3,0]]},
 {v:5,e:[[0,1],[1,2],[2,3],[3,0],[3,4]]},
 {v:6,e:[[0,1],[1,2],[2,0],[3,4],[4,5]]},
];
let orbit=0,masks=0;
function sign(m,j){return o(m,j)?-1:1}
function o(m,j){return (m>>j)&1}
for(const {v,e} of graphs){
 const parent=Array.from({length:v},(_,j)=>j),root=x=>parent[x]===x?x:root(parent[x]);
 for(const [u,w] of e) parent[root(u)]=root(w);
 const c=new Set(parent.map((_,i)=>root(i))).size;
 for(const j0 of [.1,.35,.9,2,7,15])for(let i=0;i<1<<v;i++){
  const J=e.map(([u,w],j)=>(j0+.19*(j+1))*sign(i,u)*sign(i,w));
  const max=J.reduce((s,x)=>s+Math.abs(x),0);
  let Z=0,R=0;
  for(let sig=0;sig<1<<v;sig++){
   const t=e.reduce((s,[u,w],j)=>s+J[j]*sign(sig,u)*sign(sig,w),0);
   Z+=Math.exp(t-max); if(Math.abs(t-max)<1e-12)R++;
  }
  assert.equal(R,2**c);
  assert(Z/R<=Math.exp((v-c)*Math.log1p(Math.exp(-2*j0)))+1e-12);
  assert(1-R/Z<=Math.expm1((v-c)*Math.log1p(Math.exp(-2*j0)))+1e-12);
  orbit++;
 }
}
for(const N of [8,12,16,20,24])for(let d=1;d<=N/4;d++){
 const L=N/4-d,remaining=N-2*(d+L);
 assert(remaining>=1&&Math.abs(.5+1/N+(remaining-1)/N-1)<1e-13);
 masks++;
}
console.log({finiteIsingOrbits:orbit,originalPageAllocations:masks});
