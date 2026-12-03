import assert from "node:assert/strict";
const sumSquares=n=>n<0?0:(n+1)*(n+2)*(2*n+3)/6;
const size=(a,b)=>sumSquares(b)-sumSquares(a-1);
const cap=x=>{const t=Math.acos(1-x);return (t-Math.sin(t)*Math.cos(t))/Math.PI;};
let count=0;
for(let j=0;j<=34;j++){
 const beta=2**j, q=Math.round(Math.sqrt(beta));
 for(const power of [.1,.25,.4]){
  const R=Math.ceil(beta**power),lo=Math.max(0,q-R),hi=q+R;
  const d=size(lo,hi);
  assert.equal(d,Array.from({length:hi-lo+1},(_,i)=>(i+lo+1)**2).reduce((a,b)=>a+b,0));
  const rho=d/beta**1.5;
  assert.ok(rho<65*(R+1)/Math.sqrt(beta));count++;
  for(const K of [1,2,4,8,16,2*Math.log(1+beta),Math.sqrt(beta)]){
   if(K>beta)continue;
   const prob=cap(K/beta);
   assert.ok(prob>=0&&prob<=3*(K/beta)**1.5);
   const diagRoot=Math.sqrt(d*prob);
   assert.ok(diagRoot<=Math.sqrt(3)*K**.75*Math.sqrt(rho)+1e-13);
   count++;
  }
 }
}
const mats=[[.1,.3,.2],[.3,.8,.4],[.2,.4,.1]];
// Endpoint masks on a signed kernel: identity decomposition and triangle bound.
let chk=0;
for(let a=0;a<8;a++)for(let b=0;b<8;b++){
 const x=[0,1,2].map(i=>a&(1<<i)?1:0), y=[0,1,2].map(i=>b&(1<<i)?1:0);
 const h=(r)=>Math.sqrt(r.flat().reduce((z,v)=>z+v*v,0));
 const left=mats.map((row,i)=>row.map(u=>u*x[i]));
 const good=mats.map((row,i)=>row.map((u,j)=>u*x[i]*y[j]));
 const bad=mats.map((row,i)=>row.map((u,j)=>u*x[i]*(1-y[j])));
 assert.ok(h(left)<=h(good)+h(bad)+1e-12);chk++;
}
console.log("PASS: "+count+" exact shell and Haar-cap controls, "+chk+" finite endpoint mask tests.");
