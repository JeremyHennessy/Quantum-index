// Exact BigInt audit of the two-buffer exterior-square inequality.
// Run: node verify-wilson-quiet-gap-connected-wedge.mjs
// Matrix fixtures test algebra, not a compact Wilson integration.
import assert from 'node:assert/strict';
const n=4, ij=Array.from({length:16},(_,k)=>[k>>2,k%4]);
const mat=f=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const H=mat((i,j)=>((i&j)===1||(i&j)===2)?-1n:1n);
const mul=(A,B)=>mat((i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0n));
const trans=A=>mat((i,j)=>A[j][i]);
const kNum=p=>mul(mul(H,mat((i,j)=>i===j?2n**BigInt((3-i)*p):0n)),H);
const ev=A=>mul(mul(H,A),H).flat(); // four times the orthonormal conjugate
function dot(A,B,u,v) {
  return ij.reduce((s,[i,j],k)=>s+A[k]*B[k]*2n**BigInt((3-i)*u+(3-j)*v),0n);
}
function physical(A,B,u,v) {
  const tr=mul(mul(mul(kNum(u),A),kNum(v)),trans(B));
  return tr.reduce((s,row,j)=>s+row[j],0n);
}
function wedgeRaw(D,B,E,C,u,v) {
  const w=ij.map(([i,j])=>2n**BigInt((3-i)*u+(3-j)*v));
  let out=0n;
  for(let i=0;i<16;i++)for(let j=i+1;j<16;j++)
    out+=w[i]*w[j]*(D[i]*B[j]-D[j]*B[i])*(E[i]*C[j]-E[j]*C[i]);
  return out;
}
const det=(d,b,e,c,u,v)=>dot(d,e,u,v)*dot(b,c,u,v)-dot(d,c,u,v)*dot(b,e,u,v);
const twice=(p)=>2n**BigInt(2*p);
let rng=7112026, checks=0, neg=0, positive=0;
const draw=m=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)>>>13)%m;
for(let t=0;t<128;t++){
  const B=mat(()=>BigInt(1+draw(97))), C=mat(()=>BigInt(1+draw(89)));
  const D=mat(()=>BigInt(draw(369)-175)), E=mat(()=>BigInt(draw(415)-183));
  const [b,c,d,e]=[B,C,D,E].map(ev);
  const w=2+draw(5),u=w+1+draw(8),v=w+1+draw(9),m=Math.min(u,v)-w;
  for(const [X,Y,x,y] of [[B,C,b,c],[D,E,d,e],[D,C,d,c],[B,E,b,e]]){
    assert.equal(physical(X,Y,u,v),dot(x,y,u,v));checks++;
  }
  const M=det(d,b,e,c,u,v);
  assert.equal(M,wedgeRaw(d,b,e,c,u,v));checks++;
  const NB=det(d,b,d,b,w,w),NC=det(e,c,e,c,w,w);
  assert(NB>=0n&&NC>=0n);checks++;
  const dL=2n**BigInt(3*(u+v)), dW=2n**BigInt(6*w);
  assert(M*M*twice(m)*dW**4n<=NB*NC*dL**4n);checks++;
  // Prove the finite kernel pointwise bound used for each true partition.
  for(const k of [w,u,v]){
    const a=kNum(k), q=2n**BigInt(k),dt=2n**BigInt(3*k);
    for(const row of a) for(const z of row){
      assert(z<=dt+q*q+q+1n);assert(z>=dt-q*q-q-1n);checks+=2;
    }
  }
  // Adding a physically irrelevant constant to either signed source changes nothing.
  assert.equal(M,det(d.map((x,i)=>x+19n*b[i]),b,e.map((x,i)=>x-13n*c[i]),c,u,v));checks++;
  if(M<0n)neg++;if(M>0n)positive++;
}
assert(neg>0&&positive>0);
// Fundamental-only off-diagonal mark: unchanging one gap leaves an unsuppressed
// one-orientation contribution; equal gaps pay exactly the slower-gap power.
const single=[0n,1n,0n,0n,1n,0n,0n,0n,0n,0n,0n,0n,0n,0n,0n,0n];
for(let u=1;u<=12;u++)for(let v=1;v<=12;v++){
  const dt=2n**BigInt(3*(u+v));
  assert.equal(dot(single,single,u,v),dt/(2n**BigInt(u))+dt/(2n**BigInt(v)));checks++;
}
console.log(`${checks} exact checks; ${neg} negative and ${positive} positive mixed signed numerators; 144 slower-gap controls.`);
