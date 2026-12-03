import assert from "node:assert/strict";
let count=0, seed=64231;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++}, I=[1,0,0,0];
const add=(a,b)=>a.map((v,i)=>v+b[i]), sc=(q,s)=>q.map(x=>s*x), inv=q=>[q[0],-q[1],-q[2],-q[3]], dot=(a,b)=>a.reduce((r,v,j)=>r+v*b[j],0);
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const cross=(u,v)=>[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];
const adj=(q,v)=>mul(mul(q,[0,...v]),inv(q)).slice(1);
const prod=a=>a.reduce(mul,I), norm=q=>sc(q,1/Math.hypot(...q));
const exp=a=>{const r=Math.hypot(...a);return[Math.cos(r),...sc(a,r?Math.sin(r)/r:1)];};
const z3=[0,0,0];
const W=[.16,.21,.29,.34];
const mean=(xs,w=W)=>xs.reduce((r,v,j)=>add(r,sc(v,w[j])),Array(xs[0].length).fill(0));
const randv=()=>Array.from({length:3},()=>2*rnd()-1);
const arr=()=>Array.from({length:4},()=>W.map(()=>randv()));
for(let j=0;j<160;j++){
 const m=Array.from({length:4},()=>exp(sc(randv(),.7))), a=arr(), b=arr(), c=arr();
 const Q=prod(m), TT=[...z3], TC=[...z3];let tf=TT,mf=TC;
 const aa=a.map(row=>row.map(v=>add(v,sc(mean(row),-1))));
 for(let i=0;i<4;i++){
  const r=(i+1)%4,P=prod(m.slice(0,i));
  tf=add(tf,adj(P,mean(W.map((_,z)=>cross(aa[i][z],adj(m[i],aa[r][z]))))));
  mf=add(mf,adj(P,mean(W.map((_,z)=>cross(add(aa[i][z],adj(m[i],aa[r][z])),b[i][z])))));
 }
 const val=(t,s)=>prod(m.map((q,i)=>{
   const r=(i+1)%4;
   const words=W.map((_,z)=>{
    const g1=exp(add(sc(a[i][z],t),sc(c[i][z],t*t/2)));
    const g2=exp(add(sc(a[r][z],t),sc(c[r][z],t*t/2)));
    return mul(mul(mul(g1,exp(sc(b[i][z],s))),q),inv(g2));
   });
   return norm(mean(words));
 }))[0];
 const h=0.00016;
 const tt=(val(h,0)+val(-h,0)-2*Q[0])/(h*h);
 const tc=(val(h,h)-val(h,-h)-val(-h,h)+val(-h,-h))/(4*h*h);
 ck(Math.abs(tt-2*dot(Q.slice(1),tf))<8e-7);
 ck(Math.abs(tc+dot(Q.slice(1),mf))<8e-7);
}
const t=.31,i=[1,0,0],j=[0,1,0];
ck(2*dot(exp([0,0,t]).slice(1),cross(i,j))>0.5);
console.log(count+" coherent compact mixed and pure-frame checks passed");
