// Independent finite geometry and exact Haar integrals. Run under Node as .mjs.
import assert from 'node:assert/strict';
const L=7, axes=[0,1,2], signs=[1,-1];
const move=(p,i,s)=>p.map((x,j)=>(x+(j===i?s:0)+L)%L);
const key=(p,i,s)=>[...(s===1?p:move(p,i,-1)),i].join(',');
const face=(p,i,si,j,sj)=>[
 key(p,i,si),key(move(p,i,si),j,sj),key(move(p,j,sj),i,si),key(p,j,sj)
];
const xor=(...aa)=>{let s=new Set;for(const a of aa)for(const e of a)s.has(e)?s.delete(e):s.add(e);return s};
const base=[0,0,0],p=face(base,0,1,1,1),r=face([1,0,0],0,1,1,1),q=face([2,0,0],0,1,1,1);
const A=xor(p,q),B=xor(p,q,r);
let checks=0;
function geometry(support){
 let temporalIncrement=0,adjacentSpatialCopies=0;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)
  for(const i of axes)for(const j of axes)if(i!==j)for(const si of signs)for(const sj of signs){
    const o=[x,y,z],e=key(o,i,si),f=key(move(o,j,sj),i,si),c=key(o,j,sj);
    for(const side of signs)for(let order=0;order<2;order++){
      checks++;if([e,f,c].every(v=>support.has(v)))temporalIncrement++;
    }
    // The chosen root abuts the one unoccupied edge iff the dual
    // path around the shared three occupied edges has an endpoint there.
    const corners=face(o,i,si,j,sj);
    for(const side of signs){
      checks++;
      if(corners.filter(v=>support.has(v)).length===3&&(!support.has(e)||!support.has(c)))adjacentSpatialCopies++;
    }
  }
 return [temporalIncrement,adjacentSpatialCopies];
}
const a=geometry(A),b=geometry(B);
assert.deepEqual(a,[64,0]);assert.deepEqual(b,[16,16]);
const Q=[];
for(let j=0;j<4;j++)for(const sign of signs)Q.push([0,1,2,3].map(i=>i===j?2*sign:0));
for(let bits=0;bits<16;bits++)Q.push([0,1,2,3].map(i=>bits&(1<<i)?1:-1));
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=a=>a.map((v,i)=>i===0?v:-v);
const N=Q.length;let angular=0,energy=0,norm64=0;
for(const h of Q)for(const j of Q){
 const expected=mul(inv(h),j);
 const sum=[0,0,0,0];
 for(const g of Q){
  const gh=mul(g,h),gj=mul(g,j);
  for(let c=1;c<4;c++)sum[c]+=gh[c]*gj[0];
  angular++;
 }
 for(let c=1;c<4;c++)assert.equal(sum[c]+N*expected[c],0);
 norm64+=expected.slice(1).reduce((n,x)=>n+x*x,0);
}
assert.equal(norm64,12*N*N); // 12/64 = 3/16.
for(const g of Q)energy+=g.slice(1).reduce((s,x)=>s+x*x,0);
assert.equal(energy,3*N);
// Normalize the total sum over 192 signed ordered triples. In the
// past/future plaquette product lambda*k1^6 / lambda^2 = 1/k1^2 ~ 16/b^2.
const forceNumerator=-2*3*(b[0]-a[0]);
const spatialNumerator=-2*3*(b[1]-a[1]); // denominator 192*16 before Bessel ratio
assert.equal(forceNumerator,288);assert.equal(spatialNumerator,-96);
assert.equal(forceNumerator+spatialNumerator,192);
console.log(JSON.stringify({checks,angular,rootContractions:3*N*N,a,b,coefficient:(forceNumerator+spatialNumerator)/192}));
