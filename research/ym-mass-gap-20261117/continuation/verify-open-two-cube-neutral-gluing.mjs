import assert from 'node:assert/strict';
function geom(l){
 const vs=[];for(let x=0;x<=l[0];x++)for(let y=0;y<=l[1];y++)for(let z=0;z<=l[2];z++)vs.push([x,y,z]);
 const edges=[],index=new Map(),faces=[];
 const step=(v,i)=>v.map((x,j)=>x+Number(i===j));
 for(const v of vs)for(let i=0;i<3;i++)if(v[i]<l[i]){index.set(v.join(',')+':'+i,edges.length);edges.push([v,i]);}
 for(const v of vs)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)if(v[i]<l[i]&&v[j]<l[j])faces.push({v,i,j});
 const B=faces.map(({v,i,j})=>{
  const b=Array(edges.length).fill(0);
  for(const [w,d,s] of [[v,i,1],[step(v,i),j,1],[step(v,j),i,-1],[v,j,-1]])b[index.get(w.join(',')+':'+d)]=s;
  return b;
 });
 return {vs,edges,faces,B};
}
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const prod=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
const shift=(A,t)=>A.map((r,i)=>r.map((x,j)=>x-t*Number(i===j)));
let moments=0;
for(const l of [[1,1,1],[2,1,1],[3,1,1],[2,2,1],[2,2,2],[3,2,2]]){
 const {vs,edges,faces,B}=geom(l),G=B.map(r=>B.map(q=>dot(r,q))),z=[];
 for(let a=0;a<=l[0];a++)for(let b=0;b<=l[1];b++)for(let c=0;c<=l[2];c++){
  const idx=[a,b,c],r=idx.filter(Boolean).length;
  const zeta=idx.reduce((s,x,i)=>s+2-2*Math.cos(Math.PI*x/(l[i]+1)),0);
  for(let j=1;j<r;j++)z.push(zeta);
 }
 assert.equal(z.length,edges.length-vs.length+1);
 let pow=G;
 for(let n=1;n<=7;n++){
  const expected=z.reduce((s,x)=>s+x**n,0);
  assert(Math.abs(trace(pow)-expected)<1e-10*(1+expected));
  pow=prod(pow,G);moments++;
 }
 if(l.join()==='2,1,1'){
  const P=prod(prod(prod(G,shift(G,4)),shift(G,5)),shift(G,7)).map(r=>r.map(x=>x/-24));
  for(let i=0;i<P.length;i++)for(let j=0;j<P.length;j++){
   const a=faces[i],b=faces[j],same=a.i===b.i&&a.j===b.j;
   assert.equal(Math.abs(P[i][j]),same&&a.i===0?0.25:0);
  }
  assert.equal(trace(P),2);
  assert(Math.abs(1.5*(3/(4*Math.sqrt(21)))**2-9/224)<1e-15);
 }
}
console.log({boxSpectrumMoments:moments,exactGluedCurlProjector:true,sourceWeight:9/224});
