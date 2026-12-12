import assert from "node:assert/strict";
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const sc=(s,a)=>a.map(x=>s*x);
const wedge=(a,b)=>[a[0]*b[1]-a[1]*b[0],a[0]*b[2]-a[2]*b[0],a[0]*b[3]-a[3]*b[0],a[1]*b[2]-a[2]*b[1],a[1]*b[3]-a[3]*b[1],a[2]*b[3]-a[3]*b[2]];
let geometry=0,wedgeChecks=0,tangentChecks=0,selector=0,radial=0;
for(const L of [4,5,6,8])for(const T of [4,8]){
 const size=[T,L,L,L],points=[];
 for(let t=0;t<T;t++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)points.push([t,x,y,z]);
 const id=(p,d)=>p.join(",")+"/"+d;
 const shift=(p,d)=>p.map((v,i)=>i===d?(v+1)%size[d]:v);
 const per=new Map(),pairs=[];
 for(const p of points)for(let j=1;j<4;j++){
    const ids=[id(p,0),id(shift(p,j),0),id(p,j),id(shift(p,0),j)];
    pairs.push(ids);
    for(const e of ids.slice(0,2)){const a=per.get(e)??[];a.push(ids);per.set(e,a);}
 }
 const colors=new Map();
 for(const [e,faces] of per){
  assert.equal(faces.length,6);
  assert.equal(new Set(faces.flatMap(f=>f.slice(2))).size,12);
  geometry+=faces.length;
  const neigh=faces.map(f=>f[0]===e?f[1]:f[0]);const used=new Set(neigh.map(x=>colors.get(x)));
  let c=0;while(used.has(c))c++;assert.ok(c<7);colors.set(e,c);
 }
 for(const f of pairs){assert.ok(colors.get(f[0])!==colors.get(f[1]));selector++;}
}
let state=987612;
const rng=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state};
const v=()=>Array.from({length:4},()=>Number(rng()%19)-9);
for(let i=0;i<4096;i++){
 const a=v(),C=v(),D=v(),w=Number(rng()%13)-6,A=add(C,a),B=add(D,sc(w,a)),W=add(D,sc(-w,C));
 assert.deepEqual(wedge(A,B),add(wedge(C,D),wedge(a,W)));
 assert.equal(dot(wedge(A,B),wedge(A,B)),dot(A,A)*dot(B,B)-dot(A,B)**2);wedgeChecks++;
 // Exactly bound the transverse trace for each coordinate tangent plane; rotation invariance gives all orientations.
 for(let j=0;j<4;j++){
   const units=[0,1,2,3].filter(k=>k!==j).map(k=>Array.from({length:4},(_,l)=>Number(l===k)));
   const sum=units.reduce((s,u)=>s+dot(wedge(u,W),wedge(u,W)),0);
   assert.equal(sum,2*dot(W,W)+W[j]**2);tangentChecks++;
 }
}
for(const k of [0,0.05,0.25,0.5,0.75,1,2,4,8,16,32,64,128,256,512,1024,2048]){
 const R=1+k,n=32768,S=Math.min(2*R,64),ds=S/n;
 let z=0,x=0,y=0,t=0;
 for(let j=0;j<n;j++){
   const s=(j+0.5)*ds,u=s/R,L=Math.exp(-k*u)*Math.sqrt(s*(2-u));
   z+=L;x+=L*s;y+=L*s*s;t+=L*(2*s-s*s/R)/3;
 }
 assert.ok(y/z-(x/z)**2>0.15);assert.ok(t/z>0.15);radial++;
}
console.log(JSON.stringify({exact_geometry:geometry,exact_selector:selector,exact_wedge_cases:wedgeChecks,exact_transverse_trace:tangentChecks,radial_tangent_quadrature:radial}));
