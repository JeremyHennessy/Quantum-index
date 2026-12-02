import assert from "node:assert/strict";
const add=(u,v)=>[u[0]+v[0],u[1]+v[1]],neg=u=>[-u[0],-u[1]],mul=(u,v)=>[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0]],prod=(u,v,s)=>Array.from({length:4},(_,i)=>{
 const table=[[[0,0,1],[1,1,-1],[2,2,-1],[3,3,-1]],[[0,1,1],[1,0,1],[2,3,1],[3,2,-1]],[[0,2,1],[2,0,1],[3,1,1],[1,3,-1]],[[0,3,1],[3,0,1],[1,2,1],[2,1,-1]]];
 return table[i].reduce((z,[j,k,d])=>add(z,d===1?mul(u[j],v[k]):neg(mul(u[j],v[k]))),[0,0]);
});
const conj=q=>q.map((u,i)=>i===0?u:neg(u));
const id=[[1,0],[0,0],[0,0],[0,0]];
let seed=72821;function R(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function nv(d){const x=Array.from({length:d},()=>2*R()-1);const z=Math.hypot(...x);return x.map(v=>v/z);}
let checks=0;
for(let m=0;m<160;m++){
 const hs=Array.from({length:4},()=>nv(4).map(x=>[x,0]));
 const as=Array.from({length:4},()=>({u:nv(3),v:R()*2}));
 const dirs=Array.from({length:4},()=>R()<.5);
 const lift=(s,e)=>{const q=prod([[Math.cosh(s*as[e].v),0],...as[e].u.map(x=>[0,x*Math.sinh(s*as[e].v)])],hs[e]);return dirs[e]?q:conj(q);};
 const trace=s=>[0,1,2,3].map(e=>lift(s,e)).reduce((x,y)=>prod(x,y),id)[0][0];
 const v=as.reduce((h,a)=>h+a.v*a.v,0),k=Math.max(...as.map(a=>a.v));
 for(const s of [.002,.05,.2,.8]){
  assert.ok(Math.abs(trace(s)-trace(0))<=2*s*s*v*Math.exp(4*s*k)+1e-13);
  assert.ok(Math.abs(trace(s)-trace(-s))<1e-12);checks+=2;
 }
}
const N=512,loop=f=>Array.from({length:N},(_,j)=>f(j*2*Math.PI/N));
const c=(x,y)=>[x,y];
const norm=u=>u[0]*u[0]+u[1]*u[1];
const avg=a=>a.reduce((s,v)=>s+v,0)/a.length;
for(const b of [.2,1,3,6]){
 const g=(x,s)=>{const w=c(b*Math.cos(x)*Math.cosh(s)/2,-b*Math.sin(x)*Math.sinh(s)/2);const z=c(b*Math.sin(x)*Math.cosh(s),b*Math.cos(x)*Math.sinh(s));
 return mul([Math.exp(w[0])*Math.cos(w[1]),Math.exp(w[0])*Math.sin(w[1])],[Math.sinh(z[0])*Math.cos(z[1]),Math.cosh(z[0])*Math.sin(z[1])]);};
 const samples=loop(x=>g(x,0)[0]);
 const coeff=Array.from({length:81},(_,i)=>i-40).map(k=>[k,avg(loop((x)=>0).map((_,j)=>samples[j]*Math.cos(k*j*2*Math.PI/N)))**2+avg(loop((x)=>0).map((_,j)=>samples[j]*Math.sin(k*j*2*Math.PI/N)))**2]);
 for(const s of [.02,.17,.3]){
  const mom=coeff.reduce((r,[k,v])=>r+Math.exp(-2*s*k)*v,0);
  const imag=avg(loop(x=>norm(g(x,s))));
  assert.ok(Math.abs(mom-imag)<1e-10*Math.max(1,imag));checks++;
 }
}
console.log(checks+" compact face complex-shift and exact signed half-score Fourier sanity checks");
