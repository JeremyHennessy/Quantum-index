import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
const mm=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((s,v,k)=>s+v*B[k][j],0)));
const tr=A=>A.map((r,i)=>r[i]).reduce((x,y)=>x+y,0);
const tt=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const prod=L=>L.reduce(mm);
const top=([[a,b],[c,d]])=>(a+d+Math.hypot(a-d,b+c))/2;
const norm=A=>Math.sqrt(top(mm(A,tt(A))));
function traceCycle(steps){
 const n=steps.length;let Z=0;
 for(let w=0;w<(1<<n);w++){
  let term=1;
  for(let j=0;j<n;j++)term*=steps[j][(w>>j)&1][(w>>((j+1)%n))&1];
  Z+=term;
 }
 return Z;
}
for(let k=1;k<=40;k++){
 const U=[[.7+k/150,.01+k/200],[.26-k/250,.8-k/200]];
 const V=[[.63,.07+k/120],[.18+k/300,.6+k/150]];
 const W=[[.55+k/200,.21+k/300],[.11+k/220,.78-k/150]];
 const steps=[U,V,W], A=prod(steps), reverse=steps.slice().reverse().map(tt), C=mm(A,tt(A));
 for(const N of [1,2,3]){
  const all=Array.from({length:N},()=>steps.concat(reverse)).flat();
  const rhs=tr(prod(Array.from({length:N},()=>C))), lhs=traceCycle(all);
  ck(Math.abs(rhs-lhs)<=1e-11*Math.max(1,rhs));
  ck(rhs**(1/(2*N))>=norm(A)-1e-12);
 }
 const h=3+k/20,e=Math.exp(-h);
 const B=A.map((r,i)=>r.map((x,j)=>e*x*(.65+.15*(i+j))));
 ck(norm(B)<=e*norm(A)+1e-12);
 for(const m of [1,2,7])for(const N of [2,4]){
  const marks=new Map(),T=2*m*N;
  for(let i=0;i<2*N;i++){
   const reflected=(i%2===1);
   for(const j of Array.from({length:m+1},(_,j)=>j)){
    const t=(i*m+(reflected?m-j:j))%T;
    marks.set(t,(marks.get(t)||0)+1);
   }
  }
  ck([...marks.values()].every(x=>x<=2));
  ck([...marks.values()].reduce((a,b)=>a+b,0)===2*N*(m+1));
 }
}
const a=[0,1,2,3], sums=new Map(), N=4;
for(let x=0;x<N;x++)for(let y=0;y<N;y++)for(let z=0;z<N;z++)for(let t=0;t<N;t++){
 const p=[x,y,z,t], local=new Set();
 for(const i of a)for(const j of a.filter(j=>j>i)){
  const [k,l]=a.filter(v=>v!==i&&v!==j);
  for(const b of [0,1])for(const c of [0,1]){
   const q=p.slice();q[k]=(q[k]+b)%N;q[l]=(q[l]+c)%N;
   const label=[i,j,...q].join(',');
   local.add(label);sums.set(label,(sums.get(label)||0)+1);
  }
 }
 ck(local.size===24);
}
ck([...sums.values()].every(v=>v===4));
console.log(checks+" slab, seam and plaquette-incidence checks passed");
