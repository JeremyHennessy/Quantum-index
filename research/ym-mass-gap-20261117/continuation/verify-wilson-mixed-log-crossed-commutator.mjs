// Numeric finite corroboration; proofs in the same directory do not rely on it.
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const near=(a,b,t,m)=>assert(Math.abs(a-b)<=t*(1+Math.max(Math.abs(a),Math.abs(b))),m+": "+a+" vs "+b);
const pi=Math.PI, sinh=Math.sinh;
function simpson(f,a,b,n){
 const h=(b-a)/n;let z=f(a)+f(b);for(let k=1;k<n;k++)z+=(k%2?4:2)*f(a+k*h);
 return z*h/3
}
const ratio=x=>Math.abs(x)<1e-8?1-x*x/6:x/sinh(x);
function g(w,z){
 const u=(w+z)/2,v=(w-z)/2;
 return simpson(y=>Math.tanh((y+v)/2)/(4*(Math.cosh(y)+Math.cosh(u))),-34,34,1440)
}
function gf(w,z){
 const u=(w+z)/2,v=(w-z)/2;
 return simpson(t=>t===0?ratio(u)*v/pi:pi*(Math.abs(u)<1e-10?t*ratio(u):Math.sin(t*u)/sinh(u))*Math.sin(t*v)/sinh(pi*t)**2,0,7,1400)
}
const mul=(a,b)=>a.map(r=>b[0].map((_,i)=>r.reduce((s,x,k)=>s+x*b[k][i],0)));
const tt=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const diag=a=>a.map((x,i)=>a.map((_,j)=>i===j?x:0));
const scale=(a,t)=>a.map(r=>r.map(x=>x*t));
const sum=(a,b)=>a.map((r,i)=>r.map((x,j)=>x+b[i][j]));
const dot=(u,v)=>u.reduce((s,x,k)=>s+x*v[k],0);
const outer=(u,v)=>u.map(x=>v.map(y=>x*y));
const tr=a=>a.reduce((s,r,i)=>s+r[i],0);
const kron=(a,b)=>a.flatMap(r=>b.map(s=>r.flatMap(x=>s.map(y=>x*y))));
const rot=(p,q,a,n=3)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>{
 if(i===j)return i===p||i===q?Math.cos(a):1;
 return i===p&&j===q?-Math.sin(a):i===q&&j===p?Math.sin(a):0
}));
function logmat(a){
 const n=a.length;let U=diag(Array(n).fill(1));
 for(let c=0;c<100;c++){
   let p=0,q=1,m=0;
   for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(Math.abs(a[i][j])>m){p=i;q=j;m=Math.abs(a[i][j]);}
   if(m<8e-16)break;
   const theta=.5*Math.atan2(2*a[p][q],a[p][p]-a[q][q]);
   const O=rot(p,q,theta,n);a=mul(mul(tt(O),a),O);U=mul(U,O)
 }
 return mul(mul(U,diag(a.map((r,i)=>Math.log(r[i])))),tt(U))
}
function exact(l,F,G){
 return l.map((x,i)=>l.map((y,j)=>l.reduce((s,z,k)=>s+g(x-z,z-y)*(F[i][k]*G[k][j]+G[i][k]*F[k][j]),0)))
}
let s0=67279;
const rand=()=>((s0=(Math.imul(s0,1664525)+1013904223)>>>0)/2**32);
let scalar=0,hessian=0,spectator=0,nearNull=0,thermal=0;
for(const w of [-18,-7,-1.5,-.2,0,.15,3.8,12])for(const z of [-w,-6,-.4,0,1.8,9.5]){
 near(g(w,z),gf(w,z),6e-8,"relative resolvent vs double commutator transform");
 near(g(w,z),-g(z,w),1e-12,"center reflection antisymmetry");scalar++;
}
for(let n=0;n<21;n++){
 const l=[-3.5*rand(),-3.5*rand(),-3.5*rand()];
 const A=mul(mul(rot(0,1,6*rand()),rot(1,2,6*rand())),rot(0,2,6*rand()));
 const F0=[2*rand()-1,2*rand()-1,2*rand()-1],G0=[2*rand()-1,2*rand()-1,2*rand()-1];
 const F=mul(mul(tt(A),diag(F0)),A),G=mul(mul(tt(A),diag(G0)),A),a=exact(l,F,G),D=diag(l.map(e=>Math.exp(e/2)));
 function L(x,y){return logmat(mul(mul(mul(mul(D,tt(A)),diag(F0.map((v,i)=>Math.exp(x*v+y*G0[i])))),A),D))}
 function stencil(t){return scale(sum(sum(L(t,t),L(-t,-t)),scale(sum(L(t,-t),L(-t,t)),-1)),1/(4*t*t))}
 const q=.006,m=scale(sum(scale(stencil(q/2),4),scale(stencil(q),-1)),1/3);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)near(a[i][j],m[i][j],1e-7,"whole mixed log derivative");
 near(tr(a),0,2e-12,"independent trace log determinant check");
 hessian++;
}
for(let j=0;j<10;j++){
 const a=rand()*4,b=rand()*3, l=[0,-b,-a,-a-b],I=diag([1,1]);
 const F=kron([[.2,1],[1,.3]],I),G=kron(I,[[.7,.55],[.55,-.2]]);
 assert(exact(l,F,G).flat().every(x=>Math.abs(x)<2e-12),"exact disjoint dynamical factors");spectator++;
}
const p=Array(3).fill(1/Math.sqrt(3)),u=[1/Math.sqrt(2),-1/Math.sqrt(2),0],v=[1/Math.sqrt(6),1/Math.sqrt(6),-2/Math.sqrt(6)];
const w=u.map((x,i)=>(x+v[i])/Math.sqrt(2)),q=u.map((x,i)=>(x-v[i])/Math.sqrt(2)),U=tt([p,w,q]),F=mul(mul(tt(U),diag([1,0,0])),U),G=mul(mul(tt(U),diag([0,1,0])),U);
for(const eps of [1e-2,1e-5,1e-9,0]){
 const l=[0,-1+eps,-1], T=mul(mul(U,diag(l.map(Math.exp))),tt(U));
 assert(T.flat().every(x=>x>0),"strictly positive near-resonant heat");
 assert(Math.abs(exact(l,F,G)[1][2])>.015,"disjoint position marks keep a nonzero near-resonant matrix entry");nearNull++;
}
for(const b of [.1,.4,1.5,3]){
 const wt=Array.from({length:4},(_,i)=>Math.exp((i===0||i===3?1:-1)*b)),Z=wt.reduce((u,v)=>u+v,0);
 near((wt[0]-wt[1]-wt[2]+wt[3])/Z,Math.tanh(b),1e-14,"classical response survives zero mixed log");thermal++;
}
console.log(JSON.stringify({scalar,hessian,spectator,nearNull,thermal}));
