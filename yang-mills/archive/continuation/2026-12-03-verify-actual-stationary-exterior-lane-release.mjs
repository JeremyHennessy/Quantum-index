import assert from "node:assert/strict";
const dot=(u,v)=>u.reduce((s,x,j)=>s+x*v[j],0);
let seed=13302;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const unit=()=>{let z=[0,0,0,0].map(()=>2*r()-1);let n=Math.sqrt(dot(z,z));return z.map(x=>x/n)};
let cases=0;
for(let k=2;k<=12;k++)for(let j=0;j<100;j++){
 const d=[...Array(k)].map((_,i)=>i===0||i===k-1?1:2),n=[1,0,0,0];
 const x=d.map(()=>unit()),h=d.map(n0=>{const a=unit(),b=unit();return n.map((v,i)=>(4-n0)*v+a[i]+b[i]);});
 const pos=x.map(y=>[Math.abs(y[0]),...y.slice(1)]);
 const E=y=>y.reduce((s,u,i)=>s+dot(u,h[i])+(i?dot(u,y[i-1]):0),0);
 assert.ok(h.every((v,i)=>v[0]>=2-d[i]-1e-12));
 assert.ok(E(pos)>=E(x)-1e-12);cases++;
}
for(let B=1;B<=10;B++){
 let u=Math.acos(6**(-B)/2),count=0;
 while(u>.1&&count<36){
  const v=Math.atan2(4*Math.sin(u),2+4*Math.cos(u));
  assert.ok(v<u);u=(u+v)/2;count++;
 }
 assert.ok(u<=.1);
}
assert.ok(2*Math.cos(.1)+4*Math.cos(.2)>5);
console.log("PASS: "+cases+" spatial path energy reflections and ten finite-width cap refinements.");
