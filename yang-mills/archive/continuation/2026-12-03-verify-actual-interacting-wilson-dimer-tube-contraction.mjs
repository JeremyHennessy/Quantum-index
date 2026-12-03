import assert from "node:assert/strict";
const dot=(x,y)=>x.reduce((s,a,i)=>s+a*y[i],0);
let seed=80148;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const unit=()=>{const z=[0,0,0,0].map(()=>2*r()-1),d=Math.sqrt(dot(z,z));return z.map(x=>x/d);};
for(let j=0;j<4096;j++){
 const n=unit(),x=unit(),y=unit(),u=unit(),v=unit();
 const h1=dot(n,u)<0?u.map(a=>-a):u,h2=dot(n,v)<0?v.map(a=>-a):v;
 const lift=z=>z.map((a,i)=>a-2*Math.min(dot(n,z),0)*n[i]), X=lift(x),Y=lift(y);
 const E=(a,b)=>dot(h1,a)+dot(h2,b)+dot(a,b);
 assert.ok(dot(X,Y)+1e-12>=dot(x,y));
 assert.ok(E(X,Y)+1e-12>=E(x,y));
}
const delta=1e-4;
assert.ok(Math.asin(2/2.95)+2*delta<.76);
let cap=.85;
for(let j=0;j<8;j++){
 const th=Math.atan(3*Math.sin(cap+2*delta)/(2.95+3*Math.cos(cap+2*delta)));
 assert.ok(th<.62*cap);cap*=.75;
}
assert.ok(cap<=.1);
const Hess=2.95*Math.cos(.1)+3*Math.cos(.2+2*delta);
assert.ok(Hess>5 && 3/Hess<.6);
console.log("PASS: 4096 compact dimer cone reflections and eight cap-shrink/strong-convexity margins.");
