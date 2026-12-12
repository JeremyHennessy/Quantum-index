import assert from "node:assert/strict";
let boundaries=0,relations=0,tests=0,identities=0;
let seed=24681357;
const rng=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed>>>8;};
for(const L of [5,6,8]){
 const S=[0,1,2],ps=[],es=[],coords=[];
 for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let k=0;k<L;k++)coords.push([i,j,k]);
 const ed=(p,d)=>p.join(",")+":"+d,step=(p,d)=>p.map((x,i)=>i===d?(x+1)%L:x);
 const bis=(p,d,e)=>[ed(p,d),ed(step(p,e),d),ed(p,e),ed(step(p,d),e)];
 for(const p of coords){for(const d of S)es.push(ed(p,d));for(const [d,e] of [[0,1],[0,2],[1,2]])ps.push(bis(p,d,e));}
 const incident=new Map(es.map(e=>[e,[]]));
 for(let i=0;i<ps.length;i++)for(const e of ps[i])incident.get(e).push(i);
 const loop=new Map(),seen=new Set(),key=(i,j)=>[i,j].sort((a,b)=>a-b).join(",");
 for(const [e,a] of incident){
  assert.equal(a.length,4);
  for(let x=0;x<a.length;x++)for(let y=x+1;y<a.length;y++){
   const i=a[x],j=a[y],k=key(i,j);
   const boundary=ps[i].filter(p=>!ps[j].includes(p)).concat(ps[j].filter(p=>!ps[i].includes(p)));
   assert.equal(boundary.length,6);assert.ok(!loop.has(k));
   const by=boundary.slice().sort().join("|");assert.ok(!seen.has(by));seen.add(by);loop.set(k,boundary);boundaries++;
  }
 }
 const fields=[
  es.map(()=>rng()%27-13),es.map((_,i)=>(i%5)-2),es.map((_,i)=>i%8===0?1:0)
 ];
 for(const arr of fields){
  const w=new Map(es.map((e,i)=>[e,arr[i]]));
  const ss=xs=>xs.reduce((a,x)=>a+w.get(x),0);
  let bound=0,ener=0;
  for(let i=0;i<ps.length;i++){
   let residualTotal=0;
   for(const e of ps[i]){
    const [j,k]=incident.get(e).filter(t=>t!==i);
    const delta2=ss(loop.get(key(i,j)))+ss(loop.get(key(i,k)))-ss(loop.get(key(j,k)));
    assert.equal(delta2,2*(ss(ps[i])-w.get(e)));residualTotal+=delta2;relations++;
   }
   assert.equal(residualTotal,6*ss(ps[i]));
  }
  for(const e of es)ener+=w.get(e)**2;
  for(const r of loop.values())bound+=ss(r)**2;
  assert.ok(ener<=128*bound);tests++;
 }
}
// Algebraic fixture with an exact positive Perron pair constructed by
// T=M C M, M_ii^2=phi_i/(C phi)_i. No small-beta or lattice assumption.
const dot=(a,b)=>a.reduce((t,x,i)=>t+x*b[i],0),mv=(A,x)=>A.map(r=>dot(r,x)),diag=(a,b)=>a.map((x,i)=>x*b[i]),same=(x,y)=>assert.ok(Math.abs(x-y)<=1e-10*Math.max(1,Math.abs(x),Math.abs(y)),[x,y].join(" vs "));
for(let t=0;t<512;t++){
 const n=3+t%5,I=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
 const C=I.map((row,i)=>row.map((v,j)=>v*(5+i)+1+(i+1)*(j+1)));
 const D=I.map((row,i)=>row.map((v,j)=>v-0.1*C[i][j]));
 let phi=I.map(()=>1+rng()%7);const cphi=mv(C,phi),M=phi.map((x,i)=>Math.sqrt(x/cphi[i]));
 let Om=phi.map((x,i)=>x/M[i]),norm=Math.sqrt(dot(Om,Om));Om=Om.map(x=>x/norm);phi=phi.map(x=>x/norm);
 const V=I.map(()=>rng()%16-8),Jx=diag(M,mv(C,mv(D,phi))).map(x=>-x);
 const Jy=diag(V,Om).map((x,i)=>(x+diag(M,mv(C,diag(phi,V)))[i])/2);
 const JT=Jx.map((x,i)=>x+Jy[i]),b=dot(Om,JT),q=JT.map((x,i)=>x-b*Om[i]);
 const cf=mv(C,phi),cV=mv(C,diag(phi,V)),cd=mv(C,mv(D,phi));
 const Y=q.map((x,i)=>x/M[i]);
 Y.forEach((x,i)=>same(x,-cd[i]+(V[i]*cf[i]+cV[i])/2-b*cf[i]));
 same(dot(Y,phi),0);identities+=n+1;
}
console.log(JSON.stringify({unique_actual_six_edge_boundaries:boundaries,exact_local_frame_identities:relations,signed_full_frame_cases:tests,ground_conjugated_identities:identities}));
