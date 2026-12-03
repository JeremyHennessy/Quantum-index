import assert from 'node:assert/strict';
const key=(x,i)=>x.join(',')+':'+i;
const shift=(x,i)=>x.map((z,k)=>z+ +(k===i));
const faces=(x,i,j)=>[key(x,i),key(x,j),key(shift(x,j),i),key(shift(x,i),j)];
const plus=(s,k)=>s.has(k)?s.delete(k):s.add(k);
let checks=0,seed=17;const rng=()=>{seed=(1664525*seed+1013904223)>>>0;return seed;};
for(let trial=0;trial<512;trial++){
 const u=new Set(),v=new Set();for(let j=0;j<30;j++){
   const x=[rng()%4,rng()%4,rng()%4],i=rng()%3,k=(i+1+rng()%2)%3;
   const p=faces(x,Math.min(i,k),Math.max(i,k));
   for(const e of p)plus(u,e);
   if(j%2===0)for(const e of p)plus(v,e);
 }
 const w=new Set(u);for(const e of v)plus(w,e);
 const div=new Set();
 for(const e of w){const [x,i]=e.split(':');plus(div,x);plus(div,shift(x.split(',').map(Number),Number(i)).join(','));}
 assert.equal(div.size,0);checks++;
}
// Every periodic elementary cut face sees a flat sign seam on zero or two edges.
for(let L=3;L<=9;L++)for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
 for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let axis=0;axis<3;axis++){
  const n=faces([x,y,z],i,j).filter(e=>{
    const [u,k]=e.split(':');return Number(k)===axis&&Number(u.split(',')[axis])%L===L-1;
  }).length;
  assert.ok(n===0||n===2);checks++;
 }
}
console.log(checks);
