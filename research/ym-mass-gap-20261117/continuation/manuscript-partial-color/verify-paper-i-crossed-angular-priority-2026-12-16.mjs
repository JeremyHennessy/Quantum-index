// Exact integer Casimir interpolation on Sym^n of four fundamental factors.
import assert from 'node:assert/strict';
const choose=(n,k)=>{let p=1n;for(let i=1;i<=k;i++)p=p*BigInt(n-i+1)/BigInt(i);return p};
const plus=(m,k,v)=>{const z=(m.get(k)||0n)+v;if(z)m.set(k,z);else m.delete(k)};
function shifted(n,pair,terms,k){
 const out=new Map(), [u0,v0]=pair, d=n+1;
 for(const [id,j] of terms){
  const u=Math.floor(id/d**u0)%d, v=Math.floor(id/d**v0)%d;
  plus(out,id,j*BigInt(2*n*(n+2)+2*(n-2*u)*(n-2*v)-4*k*(k+1)));
  if(u>0&&v<n)plus(out,id-d**u0+d**v0,j*BigInt(4*u*(n-v)));
  if(v>0&&u<n)plus(out,id+d**u0-d**v0,j*BigInt(4*v*(n-u)));
 }
 return out;
}
function project(n,pair,q,vec){
 let ds=[],ms=[];
 for(let ell=0;ell<=q;ell++){
  let den=1n,res=vec;
  for(let k=0;k<=n;k++)if(k!==ell){
   res=shifted(n,pair,res,k);den*=BigInt(4*(ell*(ell+1)-k*(k+1)));
  }
  ds.push(den);ms.push(res);
 }
 const mul=ds.reduce((a,b)=>a*b,1n),out=new Map();
 for(let i=0;i<ds.length;i++)for(const [id,v] of ms[i])plus(out,id,v*(mul/ds[i]));
 return [out,mul];
}
function scaled(map,v){return new Map([...map].map(([k,x])=>[k,x*v]))}
function inner(n,a,b){
 // common denominator multiplying every tensor monomial norm.
 const d=n+1, C=Array.from({length:d},(_,i)=>choose(n,i)), L=C.reduce((a,b)=>a*b,1n);
 let sum=0n;
 for(const [id,x] of a){
  let p=L**4n;
  for(let i=0;i<4;i++)p/=C[Math.floor(id/d**i)%d];
  sum+=p*x*(b.get(id)||0n);
 }
 return [sum,L**4n];
}
let checks=0;
for(let n=1;n<=13;n++){
 const d=n+1,V=new Map(),d2=BigInt(d*d);
 for(let r=0;r<d;r++)for(let s=0;s<d;s++){
  plus(V,r+d*(n-r)+d*d*s+d*d*d*(n-s),choose(n,r)*choose(n,s)*(-1n)**BigInt(r+s));
 }
 assert.equal(inner(n,V,V)[0],d2*inner(n,V,V)[1]);
 for(let q=0;q<=n;q++){
  const [Q,k]=project(n,[0,2],q,V);
  const [PQ,l]=project(n,[0,1],0,Q);
  const q2=BigInt((q+1)**2);
  const left=scaled(PQ,d2),right=scaled(V,k*l*q2);
  assert.equal(left.size,right.size);
  for (const [key,val] of left)assert.equal(val,right.get(key));
  if(q<n){
   const comm=scaled(Q,l);
   for(const [id,x] of PQ)plus(comm,id,-x);
   const [v,factor]=inner(n,comm,comm);
   assert.equal(v*d2, factor*(k*l)**2n*q2*(d2-q2));
  }
  const [num,den]=inner(n,V,Q);
  assert.equal(num,den*k*q2);
  checks+=3;
 }
}
console.log({checks,max_label:13,method:"integer total-Casimir interpolation and exact invariant tensor inner products"});
