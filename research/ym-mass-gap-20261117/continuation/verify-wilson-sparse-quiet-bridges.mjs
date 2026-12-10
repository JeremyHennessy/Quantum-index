// Run: node verify-wilson-sparse-quiet-bridges.mjs
// Exact rational ordered products and signed reflected tests on a finite comparator.
import assert from 'node:assert/strict';
const n=3, one=[1n,1n], F=(a,b=1)=>[BigInt(a),BigInt(b)];
const times=(a,b)=>[a[0]*b[0],a[1]*b[1]];
const plus=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
const minus=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
const inv=a=>[a[1],a[0]], sq=a=>times(a,a);
const le=(a,b)=>a[0]*b[1]<=b[0]*a[1], ratio=(a,b)=>[a,b];
const mat=f=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(A,B)=>mat((i,j)=>A[i].reduce((s,x,k)=>s+x*B[k][j],0n));
const tr=(A,B)=>A.flat().reduce((s,x,i)=>s+x*B.flat()[i],0n);
const sum=A=>A.flat().reduce((a,b)=>a+b,0n);
const K=d=>mat((i,j)=>BigInt(2*d+(i===j?2:-1)));
const det=(a,b,c,d)=>tr(a,c)*tr(b,d)-tr(a,d)*tr(b,c);
let rng=10122026, checks=0, neg=0, pos=0;
const draw=m=>((rng=(Math.imul(rng,1664525)+1013904223)>>>0)>>>13)%m;
const bnd=d=>[F(d-1,d),F(d+1,d)], key=(a,b)=>le(a,b)?b:a;
const mats=()=>mat(()=>BigInt(1+draw(41))*10n**BigInt(draw(14)));
const signed=()=>mat(()=>BigInt(draw(2001)-1000)*10n**BigInt(draw(7)));
function path(t){
  const d=Array.from({length:t+1},()=>8+draw(25));
  let J=K(d[t]);for(let i=t-1;i>=0;i--)J=mul(mul(K(d[i]),mats()),J);
  const [l0,u0]=bnd(d[0]),[lm,um]=bnd(d[t]);
  const lo=times(l0,lm),up=times(u0,um),rm=times(lm,inv(um));
  const err=d.slice(0,t).reduce((s,x)=>times(s,F(2,x+1)),minus(inv(sq(rm)),one));
  const js=sum(J);const row=J.map(r=>r.reduce((a,b)=>a+b,0n));
  const col=Array.from({length:n},(_,j)=>J.reduce((s,r)=>s+r[j],0n));
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
    const a=ratio(9n*J[i][j],js), p=ratio(J[i][j]*js,row[i]*col[j]);
    assert(le(lo,a)&&le(a,up));assert(le(inv(plus(one,err)),p)&&le(p,plus(one,err)));checks+=4;
    for(let x=0;x<n;x++)for(let y=0;y<n;y++){
      assert(le(ratio(J[i][j]*J[x][y],J[i][y]*J[x][j]),plus(one,err)));checks++;
    }
  }
  return {J,lo,up,err};
}
const guard=K(9), dw=F(1,162), bridge=()=>path(1+draw(8));
for(let q=0;q<120;q++){
  const L=bridge(), R=bridge(), [B,C,D,E]=[mats(),mats(),signed(),signed()].map(A=>mul(mul(guard,A),guard));
  const apply=X=>mul(mul(L.J,X),R.J);
  const Z=tr(apply(B),C);
  const N=tr(apply(D),E)*Z-tr(apply(D),C)*tr(apply(B),E);
  assert(Z>0n);checks++;
  if(N<0n)neg++; else if(N>0n)pos++;
  const NB=det(D,B,D,B), NC=det(E,C,E,C);
  assert(NB>=0n&&NC>=0n);checks++;
  const a=times(times(L.up,inv(L.lo)),times(R.up,inv(R.lo)));
  const G=times(sq(a),sq(sq(plus(one,dw))));
  const Q=times(G,key(L.err,R.err));
  const lhs=ratio((N*tr(B,B)*tr(C,C))**2n,Z**4n);
  assert(le(lhs,times(sq(Q),ratio(NB*NC,1n))));checks++;
}
assert(neg>0&&pos>0);
console.log(`${checks} exact rational checks, 240 ordered bridges, ${neg} negative and ${pos} positive signed covariance fixtures.`);
