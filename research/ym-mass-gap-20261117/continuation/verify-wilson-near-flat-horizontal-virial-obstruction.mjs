import assert from "node:assert/strict";
const I=[1,0,0,0], neg=x=>x.map(v=>-v);
const conj=([w,x,y,z])=>[w,-x,-y,-z];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const exp=(t,j)=>[Math.cos(t),...[1,2,3].map(k=>k===j?Math.sin(t):0)];
const adj=(U,V)=>mul(U,mul(V,conj(U)));
const norm=(A,B)=>Math.hypot(...A.map((v,i)=>v-B[i]));
const round=(x,N)=>(x%N+N)%N;
const plus=(x,j,s,L)=>x.map((v,i)=>i===j?round(v+s,L[i]):v);
const key=x=>x.join(",");
let geo=0,faces=0,stabilizers=0,returns=0,periodic=0;
for(const L of [[6,6,6],[7,8,6],[8,7,9]])for(const dir of [0,1,2])for(const eps of [.01,.0002]){
 const tr=[0,1,2].filter(x=>x!==dir),[j,k]=tr,orient=[0,1,2], Q=[0,0,1,0];
 const defects=[[j,1,1,exp(eps,1)],[k,4,4,exp(eps,3)]];
 const U=(x,e,t)=>{if(e===dir)return exp(t,2);const v=defects.find(([axis,a,b])=>e===axis&&x[j]===a&&x[k]===b);return v?v[3]:I;};
 const face=(x,i,l,t)=>mul(U(x,i,t),mul(U(plus(x,i,1,L),l,t),mul(conj(U(plus(x,l,1,L),i,t)),conj(U(x,l,t)))));
 let prev;
 for(const t of [0,Math.PI/9,.43*Math.PI,Math.PI,1.83*Math.PI,2*Math.PI]){
  const base=[0,0,0];const ref=defects.map(([,a,b])=>{const x=base.map((v,i)=>i===j?a:i===k?b:v);let y=base;
   for(const axis of [j,k])for(let ix=0;ix<x[axis];ix++){assert(norm(U(y,axis,t),I)<1e-14);y=plus(y,axis,1,L)}
   assert.equal(key(x),key(y));return face(x,j,k,t);
  });
  assert(norm(mul(ref[0],ref[1]),mul(ref[1],ref[0]))>eps*eps);
  if(prev){for(let i=0;i<2;i++)assert(norm(prev[i],ref[i])<1e-14)}prev=ref;stabilizers++;
  let action=0;
  for(let a=0;a<L[0];a++)for(let b=0;b<L[1];b++)for(let c=0;c<L[2];c++){
   const x=[a,b,c];const inX=plus(x,dir,-1,L),jrot=adj(conj(U(inX,dir,t)),Q);
   assert(norm(jrot,Q)<5e-16);geo++;
   if(t===2*Math.PI){assert(norm(U(x,dir,t),U(x,dir,0))<3e-16);returns++;}
   for(const i of orient)for(const h of orient)if(i<h){const W=face(x,i,h,t);
     const p=.5*norm(W,I)**2;assert(p<=8*eps**2+1e-18);action+=p;faces++;}
  }
  // Each of the two repeated defect edges touches at most four faces.
  assert(action<=64*L[dir]*eps**2+1e-12);
 }
 const timed=(t,A)=>2*A*Math.sin(2*t)+.7*Math.cos(t)-.3*Math.cos(3*t);
 for(const w of [.25,1,3])for(const A of [.2,1,8]){
  const samples=Array.from({length:80},(_,j)=>w-timed(2*Math.PI*j/80,A));
  assert(Math.max(...samples)>=w);assert(Math.abs(samples.reduce((a,b)=>a+b,0)/80-w)<5e-14);periodic++;
 }
}
const pairs=[[.2,1],[-1,3],[2,2]];for(const [a,b] of pairs)for(const lambda of [-3,-1,0,.5,2,6])assert(Math.max(Math.abs(a-lambda),Math.abs(b-lambda))>=Math.abs(a-b)/2);
console.log(JSON.stringify({geo,faces,stabilizers,returns,periodic,energyOffsets:18}));
