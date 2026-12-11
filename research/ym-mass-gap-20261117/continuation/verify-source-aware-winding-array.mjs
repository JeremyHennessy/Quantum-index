import assert from 'node:assert/strict';
const color=(x,n)=>n%2===1&&x===n-1?2:x%2;
const grid=ds=>ds.reduce((a,n)=>a.flatMap(u=>Array.from({length:n},(_,j)=>[...u,j])),[[]]);
let testedEdges=0,testedConflictPatterns=0;
for(const ds of [[3,3,3],[4,5,6],[7,4,5],[4,6,8],[5,7,9]]){
 const g=grid(ds), M=81;
 const c=z=>z.reduce((s,x,i)=>s+color(x,ds[i]),0)%3;
 for(const z of g) for(let j=0;j<3;j++){
  const w=z.slice();w[j]=(w[j]+1)%ds[j];assert.notEqual(c(z),c(w));testedEdges++;
  for(let x=0;x<M;x++){assert.ok(!(c(z)===x%3&&c(w)===x%3));testedConflictPatterns++;}
 }
}
function rng(s){return ()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/2**32;};}
let maskChecks=0, selected=0;
for(let caseNo=1;caseNo<=20;caseNo++){
 const R=rng(caseNo),ds=[5,6,7],g=grid(ds),M=540;
 const free=g.map((z,i)=>Array.from({length:M},(_,j)=>((j+7*i)%31)<24&&R()>.25));
 const labels=Array.from({length:M},()=>Math.floor(R()*3));
 for(const [i,z] of g.entries()){
  const k=z.reduce((s,x,i)=>s+color(x,ds[i]),0)%3;
  const f=free[i],count=f.filter(Boolean).length,marked=f.filter((e,t)=>e&&labels[t]===k).length;
  assert.ok(marked>=count/6);maskChecks++;selected+=marked;
 }
}
const cap=r=>r>=Math.PI/2?1:(Math.abs(r)<.01?4/Math.PI*r**3*(1/3-r*r/15+2*r**4/315):(2*r-Math.sin(2*r))/Math.PI);
let capComparisons=0;
const c=4/(3*Math.PI);
const data=[];
for(const K of [100,1000,10000,100000,1000000]){
 for(const s of [.1,.3,.5,1,1.5,2,2.5]){
  const exact=Math.exp(K*Math.log1p(-cap(s/K**(1/3))));
  assert.ok(Math.abs(exact-Math.exp(-c*s**3))<.04);capComparisons++;
 }
 // For Y=K^(-2/3) D_min^(-2), integrate P(Y>t) using t=e^x.
 let mom=0;
 const step=.01;
 for(let j=-2800;j<4400;j++){
  const t=Math.exp((j+.5)*step), r=1/(K**(1/3)*Math.sqrt(t));
  const v=cap(r), p=v>=1?1:-Math.expm1(K*Math.log1p(-v));
  mom+=t*p*step;
 }
 const limit=(c**(2/3))*2.678938534707747;
 assert.ok(Math.abs(mom/limit-1)<.025);
 data.push({K,scaledInverseSquareMoment:mom,limit});
}
console.log(JSON.stringify({testedEdges,testedConflictPatterns,maskChecks,selected,capComparisons,data},null,2));
