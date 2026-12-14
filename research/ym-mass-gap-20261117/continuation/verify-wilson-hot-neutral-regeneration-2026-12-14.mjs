import assert from "node:assert/strict";
const assertNear=(a,b,d=1e-9)=>assert.ok(Math.abs(a-b)<d,[a,b].join(" vs "));
const add=(p,i,h,L)=>p.map((v,j)=>i===j?(v+h+L)%L:v);
const code=(x,i)=>x.join(",")+":"+i;
function face(x,i,j,s,L) {
 const y=add(x,i,1,L),z=add(x,j,s,L),w=add(y,j,s,L);
 return [[x,i,1],[s===1?y:w,j,s],[z,i,-1],[s===1?x:z,j,-s]];
}
let geometry=0,closedLoops=0;
for(const L of [8,12])for(let a=0;a<L;a++)for(let b=0;b<L;b++)for(let c=0;c<L;c++)
 for(const [i,j] of [[0,1],[0,2],[1,2]]){
  const ell=3-i-j,p=face([a,b,c],i,j,1,L);
  for(let edge=0;edge<4;edge++){
   const [x,axis]=p[edge];
   for(const s of [-1,1]){
    const w=face(x,axis,ell,s,L);
    assert.deepEqual(w.filter(([u,d])=>p.some(([v,e])=>code(u,d)===code(v,e))),[[x,axis,1]]);
    const div=new Map();
    const inc=(q,v)=>div.set(q.join(","),(div.get(q.join(","))??0)+v);
    for(const [q,d,v] of w){inc(q,v);inc(add(q,d,1,L),-v);}
    assert.ok([...div.values()].every(v=>v===0));
    closedLoops++;
   }
  }
  geometry++;
}
const modes=Array.from({length:16},(_,n)=>Array.from({length:4},(_,j)=>(n>>j)&1?1:-1));
const r=[1,4,2,3],m=[1,1,-1,-1];
const dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0);
const freq=modes.map(n=>2*dot(n,r));
assert.equal(freq.filter(x=>x===0).length,2);
assert.equal(freq[modes.findIndex(n=>dot(n,m)===4)],0);
assert.equal(Math.min(...freq.filter(Boolean).map(Math.abs)),4);
const abs=s=>Math.abs(s);
function simpson(fun,a,b,N=1600){
 let v=fun(a)+fun(b);for(let i=1;i<N;i++)v+=(i%2===0?2:4)*fun(a+(b-a)*i/N);
 return v*(b-a)/(3*N);
}
const form=s=>s===0?1/6:-(1+Math.cos(s))/s**2+2*Math.sin(s)/s**3;
let transforms=0, core=0, tails=0;
for(const s of [0,.05,.1,.25,.7,1,1.5,2,3,4,10,20,40,80]){
 const x=simpson(t=>t*(1-t)*Math.cos(s*t),0,1,6400);
 assertNear(form(s),x,5e-10);transforms++;
 for(const T of [1,2,8,17,50,200,1000]){
  const y=simpson(t=>t*(1-t/T)*Math.cos(s*t/T),0,T,6400);
  assertNear(y/T**2,form(s),5e-10);
  if(s<=1){
   // Coherent amplitude 1/2 per mode, pair size -4 |n|^2 |c_n|^2 Im(-h').
   assert.ok(-4*y<=-T*T/3);
   core++;
  }
  if(s>=1){
   assert.ok(abs(y)<=4/(s/T)**2+1e-4);
   tails++;
  }
 }
}
// The positive and negative lobes have comparable height; cancellations cannot bound L2.
const density=C=>x=>(0.5/C)*(Math.abs(x)<C?1:0);
let squareGrowth=0;
for(const T of [4,10,30,100,160]){
 const A=x=>T*T*form(T*x);
 const inside=simpson(x=>A(x)**2,-1/T,1/T,1600);
 const coefficient=simpson(t=>form(t)**2,-1,1,1600);
 assertNear(inside/T**3,coefficient,2e-10);
 assert.ok(inside>T**3/40 && inside<T**3/10);
 assert.ok(density(2)(0)>0);
 squareGrowth++;
}
let balances=0;
for(let e=0;e<14;e++)for(let j=0;j<14;j++){
 const z=2**-e,l=2**-j,T=Math.min(z**-.5,l**(-2/3));
 assert.ok(z*T**1.5<=z**.25+1e-12&&l*T<=l**(1/3)+1e-12);
 assertNear(T**(-.5),Math.max(z**.25,l**(1/3)));balances++;
}
let nonself=0;
const seen=new Set([0,1,2,3]);
for(let q=-1;q<4;q++)for(const n of modes)for(const k of [-1,1]){
 assert.ok([...seen].some(e=>n[e]+(e===q?k:0)!==0));
 nonself++;
}
console.log({geometry,closedLoops,transforms,core,tails,squareGrowth,balances,nonself});
