import assert from 'node:assert/strict';
let packed=0,faces=0,laplace=0;
for(const N of [4,6,8,10])for(const L of [4,8,12]){
 const dims=[N,L,L,L];
 const step=(x,d)=>x.map((v,k)=>k===d?(v+1)%dims[k]:v);
 const key=(x,d)=>x.join(',')+':'+d;
 const pivots=new Set(),chosen=new Set();
 for(let t=0;t<N;t+=2)for(let x=0;x<L;x+=4)for(let y=0;y<L;y+=4)for(let z=0;z<L;z+=4){
  const a=[t,x,y,z];pivots.add(key(a,1));packed++;
  for(const e of [key(a,1),key(a,2),key(step(a,1),2),key(step(a,2),1)]){
   assert(!chosen.has(e));chosen.add(e);
  }
 }
 for(let t=0;t<N;t++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  const a=[t,x,y,z],e=[key(a,i),key(a,j),key(step(a,i),j),key(step(a,j),i)];
  assert(e.reduce((k,b)=>k+Number(pivots.has(b)),0)<=1);faces++;
 }
}
for(const λ of [.1,.3,1,2,4,7,12,18,27,60]){
 let v=0,N=10000;
 for(let j=0;j<N;j++){
  const t=(j+.5)*Math.PI/N;
  v+=Math.sin(t)**2*Math.exp(-λ*2*Math.sin(t/2))*2/N;
 }
 assert(v<20/(1+λ)**3);laplace++;
}
console.log({packedPivots:packed,noConflictingPlaquettes:faces,radialLaplaceChecks:laplace});
