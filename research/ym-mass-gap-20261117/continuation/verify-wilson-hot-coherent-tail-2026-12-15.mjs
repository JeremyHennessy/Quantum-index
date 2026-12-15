// Run: node verify-wilson-hot-coherent-tail-2026-12-15.mjs
import assert from "node:assert/strict";
let seed=7654321;
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const from=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const dp=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const sub=(a,b,k=1)=>a.map((x,i)=>x-k*b[i]);
const un=a=>{let b=Math.sqrt(dp(a,a));assert(b>1e-8);return a.map(x=>x/b)};
const proj=(a,Q)=>{for(const v of Q)a=sub(a,v,dp(v,a));return a};
const basis=xs=>{let Q=[];for(const a of xs)Q.push(un(proj(proj(a,Q),Q)));return Q};
const ez=[0,0,1], z=(v,t)=>[Math.cos(t)*v[0]-Math.sin(t)*v[1],Math.sin(t)*v[0]+Math.cos(t)*v[1],v[2]];
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
function rot(v,a,t){
 const n=Math.hypot(...a), p=a.map(x=>x/n), x=t*n, k=cross(p,v);
 return v.map((y,i)=>Math.cos(x)*y+Math.sin(x)*k[i]+(1-Math.cos(x))*dp(p,v)*p[i]);
}
const L=3,N=L**3, E=3*N;
const edges=from(N,x=>[1,L,L*L].map((s,i)=>[x,x+(Math.floor(x/s)%L===L-1?-(L-1)*s:s),i])).flat();
const w=from(3*N,i=>i%3===2?1:0);
const b=from(3*N-1,i=>from(3*N,j=>(i===j?1:0)-(i%3===2&&j===3*N-1?1:0)));
for(let sample=0;sample<6;sample++){
 const a=from(E,()=>[rnd()+0.2,rnd()-0.5,0]), angle=from(E,()=>4*rnd()-2);
 const D=(v,t)=>edges.flatMap(([x,y],e)=>sub(v.slice(3*x,3*x+3),rot(z(v.slice(3*y,3*y+3),angle[e]),a[e],t)));
 const hard=basis(b.map(v=>D(v,0)));
 const eta=un(proj(a.flatMap(axis=>cross(axis,ez).map(x=>-x)),hard));
 for(let e=0;e<E;e++)assert(Math.abs(eta[3*e+2])<1e-12);
 const initial=from(3*E,()=>rnd()-0.5);
 const flat=proj(initial,hard);
 const limit=proj(initial,[...hard,eta]);
 assert(Math.sqrt(dp(sub(flat,limit),sub(flat,limit)))>0.005);
 for(const t of [1e-5,1e-7]){
  const actual=proj(initial,basis([...b.map(v=>D(v,t)),D(w,t).map(x=>x/t)]));
  const err=sub(actual,limit);
  assert(Math.sqrt(dp(err,err))<80*t);
  const loop=from(3*E,i=>i%3===2&&edges[(i-2)/3][2]===0&&Math.floor(edges[(i-2)/3][0]/L)===0?1:0);
  assert(Math.abs(dp(eta,loop))<1e-12);
  assert(Math.sqrt(dp(D(w,t),D(w,t)))>t);
 }
}
for(const t of [4,8,16,32,64]){
 const rx=t-0.3, ry=t+0.5, k=rx*ry, u=0.4387;
 const bSq=-Math.log1p(-u*(-Math.expm1(-k)))/k;
 assert(Math.abs(t*t*bSq+Math.log1p(-u))<0.08);
}
console.log("PASS: six periodic charged charts, twelve nonflat projections retain the correct rank loss, five exact radial draws");
