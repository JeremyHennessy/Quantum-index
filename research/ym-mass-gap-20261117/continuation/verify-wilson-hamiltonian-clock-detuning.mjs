// Independent coefficient and geometry checks for the Hamiltonian-clock Wilson control.
// Node >=18, no inputs. Floating quadrature is evidence only; analytic proof in companion.
import assert from "node:assert/strict";
const C=j=>j*(j+2);
let coeff=0;
for(let j=0;j<=64;j++){
 const z=4*(j+1)**2-1;
 const a=-z, bb=z*(z-8), cc=-z*(z-8)*(z-24);
 const log3Num=cc+3*z*bb+2*a**3;
 const ref=8*3*(3-24);
 assert.equal(log3Num-ref,64*C(j)*(2*C(j)-9));
 assert.equal(bb-a*a,-8*z);
 coeff++;
}
const ms=[];
for(let i1=0;i1<=8;i1++)for(let i2=0;i2<=3;i2++)for(let i3=0;i3<=1;i3++)for(let i4=0;i4<=1;i4++){
 const v=[i1,i2,i3,i4];
 if(v.reduce((s,k,j)=>s+k*C(j+1),0)!==24)continue;
 const inf=v.reduce((s,k,j)=>s+k*C(j+1)**2,0);
 ms.push({v,inf,split:(inf-72)/24});
}
assert.deepEqual(ms.map(x=>x.inf).sort((a,b)=>a-b),[72,192,252,576]);
// Full fixed-volume color-support geometry of the two paths around p,r,q.
const L=7,id=(x,y,z)=>((x+L)%L)+L*((y+L)%L)+L*L*((z+L)%L);
const x=(i,a)=>{const z=[i%L,Math.floor(i/L)%L,Math.floor(i/(L*L))];z[a]++;return id(...z)};
const face=(i,a,b)=>[3*i+a,3*x(i,a)+b,3*x(i,b)+a,3*i+b];
const toggle=(set,edges)=>{for(const e of edges){if(set.has(e))set.delete(e);else set.add(e);}return set};
const faces=Array.from({length:L**3},(_,i)=>[[0,1],[0,2],[1,2]].map(([a,b])=>face(i,a,b))).flat();
let faceChecks=0,orbitChecks=0;
const key=s=>[...s].sort((a,b)=>a-b).join(",");
const oa=new Set(),ob=new Set();
for(let i=0;i<L**3;i++)for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){
 const p=face(i,a,b),r=face(x(i,a),a,b),q=face(x(x(i,a),a),a,b);
 const A=toggle(new Set(p),q),B=toggle(new Set(A),r);
 assert(A.size===8&&B.size===8);
 oa.add(key(A));ob.add(key(B));
 for(const [first,other] of [[A,B],[B,A]]){
   const c=[];
   for(const f of faces){const intersections=f.filter(e=>first.has(e)).length;
     if(intersections===2)c.push(key(toggle(new Set(first),f)));
     faceChecks++;
   }
   assert.deepEqual(c,[key(other)]);
 }orbitChecks++;
}
assert.equal(oa.size,6*L**3);assert.equal(ob.size,6*L**3);assert(![...oa].some(k=>ob.has(k)));
// The Q8 average integrates all degree-2 coordinate polynomials on S^3 exactly.
// Test the strip coefficient (1/2) ∫χ1(U)χ1(V)χ1(W)χ1(UVW).
const Q=Array.from({length:8},(_,j)=>Array.from({length:4},(_,i)=>i===(j>>1)?(j&1?-1:1):0));
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
let sum=0;
for(const U of Q)for(const V of Q)for(const W of Q)sum+=16*U[0]*V[0]*W[0]*mul(mul(U,V),W)[0];
assert.equal(sum/(2*8**3),1/8);
const wardAdj=4/8-1/4;assert.equal(wardAdj,1/4);
// Quadrature checks third-order separation for the two closest alternative Casimir-shell patterns.
function logs(b){
 const n=4096,step=14/n,sum=Array(6).fill(0);
 for(let i=0;i<=n;i++){
   const y=i*step,w=(i===0||i===n?1:(i&1?4:2))*Math.exp(-2*b*Math.sin(y/(2*Math.sqrt(b)))**2);
   for(let f=1;f<=5;f++)sum[f]+=w*Math.cos(f*y/Math.sqrt(b));
 }
 return Array.from({length:5},(_,j)=>Math.log(sum[j+1]/sum[1]));
}
const numeric=[];
for(const b of [128,256,512,1024]){
 const r=logs(b);
 for(const m of ms)if(m.split){
   const diff=b**3*(m.v.reduce((s,k,j)=>s+k*r[j+1],0)-8*r[1]);
   assert(Math.abs(diff-m.split)<0.08*m.split,[b,diff,m.split]);numeric.push([b,m.split,diff]);
 }
}
console.log(JSON.stringify({coeff,casimirPartitions:ms,orbitChecks,faceChecks,quadrature:numeric}));

