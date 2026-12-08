// Independent geometry and exact Haar moments for the compact force example.
// Run: node verify-full-lattice-force-soft-bohr.mjs
import assert from "node:assert/strict";
const L=7, D=[0,1,2];
const shift=(p,i)=>p.map((x,j)=>(x+(i===j))%L);
const move=(p,q)=>p.map((x,j)=>(x+q[j])%L);
const eid=(p,i)=>(((p[0]*L+p[1])*L+p[2])*3+i);
const face=(p,i,j)=>[eid(p,i),eid(p,j),eid(shift(p,i),j),eid(shift(p,j),i)];
const xor=(...ss)=>{
  const x=new Set;for(const s of ss)for(const v of s)x.has(v)?x.delete(v):x.add(v);return x
};
const key=(s)=>[...s].sort((a,b)=>a-b).join(",");
const sites=[];for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++)sites.push([x,y,z]);
const faces=sites.flatMap(p=>[[0,1],[0,2],[1,2]].map(([i,j])=>face(p,i,j)));
const ab=[];
for(const o of sites)for(const i of D)for(const j of D)if(i!==j){
 const p=face(o,i,j), r=face(shift(o,i),i,j), q=face(shift(shift(o,i),i),i,j);
 ab.push({A:xor(p,q),B:xor(p,r,q),p,q,r});
}
const A=new Set(ab.map(t=>key(t.A))), B=new Set(ab.map(t=>key(t.B)));
assert.equal(A.size,6*L**3);assert.equal(B.size,A.size);
assert.ok([...A].every(x=>!B.has(x)));
const a=ab[0];let geometry=0,symmetry=0;
for(const t of [a.A,a.B]){
  const toggles=faces.filter(f=>{geometry++;return xor(t,f).size===8});
  assert.deepEqual(toggles,[a.r]);
}
assert.equal(key(xor(a.A,a.r)),key(a.B));
for(const x of ab){
 for (const f of ["A","B"]){
   const diff=xor(a[f],x[f]);symmetry++;
   // Distinct adjacent face marks can change exactly six parities.
   assert.notEqual(diff.size,6);
 }
}
// Fully cubic- and translation-invariant sums; one representative suffices by symmetry.
// A tensor-product ball moment check and geodesic orientation-independent Haar integration.
const Q=[];
for(const i of [0,1,2,3])for(const sign of [-1,1])Q.push([0,0,0,0].map((_,j)=>i===j?2*sign:0));
for(let bits=0;bits<16;bits++)Q.push([0,1,2,3].map(j=>bits&(1<<j)?1:-1));
const n=Q.length;
const dfodd=(k)=>Array.from({length:k},(_,i)=>2*i+1).reduce((x,y)=>x*y,1);
let moments=0;
for(let s=0;s<=4;s++)for(let t=0;t<=4-s;t++)for(let u=0;u<=4-s-t;u++)for(let v=0;v<=4-s-t-u;v++){
 const m=[s,t,u,v],d=s+t+u+v,lhs=Q.reduce((a,x)=>a+x.reduce((q,z,j)=>q*z**m[j],1),0);
 if(m.some(j=>j%2)) assert.equal(lhs,0);
 else {const denom=[4,6].slice(0,d/2).reduce((a,z)=>a*z,1);
   assert.equal(lhs*denom,n*2**d*m.reduce((a,z)=>a*dfodd(z/2),1));}
 moments++;
}
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
let a2=0,b216=0,over32=0,zA=[0,0,0],zB16=[0,0,0],cubature=0;
for(const u of Q)for(const v of Q)for(const w of Q){
 const A=u[0]*w[0], B4=mul(mul(u,v),w)[0], r=[u[0],v[0],w[0]];
 a2+=A*A;b216+=B4*B4;over32+=4*A*B4*v[0]; // accumulates 32 times the integrand
 for(let j=0;j<3;j++){zA[j]+=A*A*(4-r[j]**2);zB16[j]+=B4*B4*(4-r[j]**2);}
 cubature++;
}
assert.equal(a2,n**3);assert.equal(b216,16*n**3);
assert.equal(over32,4*n**3); // coefficient 1/8
assert.deepEqual(zA,[2,3,2].map(x=>x*n**3));
assert.deepEqual(zB16,[3,3,3].map(x=>16*x*n**3));
assert.equal(((zB16[0]+zB16[2])/16-zA[0]-zA[2])*over32,n**6*8); // detuning commutator 1/4
console.log(JSON.stringify({geometry,symmetry,moments,cubature,commutator:"1/4"}));