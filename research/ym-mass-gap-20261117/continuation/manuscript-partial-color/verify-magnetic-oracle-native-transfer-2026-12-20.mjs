import assert from "node:assert/strict";
// Integer check of 8 times the coefficient of s^2.
// States 0..2 are retained; 3..4 are deleted, including vacuum 3.
// K is a positive diagonal rational matrix after common rescaling.
const m=(A,B)=>A.map((r,i)=>B[0].map((_,j)=>r.reduce((v,x,k)=>v+x*B[k][j],0)));
const a=(A,B)=>A.map((r,i)=>r.map((v,j)=>v+B[i][j]));
const s=(c,A)=>A.map(r=>r.map(x=>c*x));
const sub=(A,B)=>a(A,s(-1,B)), cut=A=>A.slice(0,3).map(r=>r.slice(0,3));
const t=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const coef=(V,K)=>a(a(m(m(V,V),K),m(m(K,V),V)),s(2,m(m(V,K),V)));
let checks=0;
for(let seed=0;seed<8192;seed++){
  const ks=Array.from({length:5},(_,i)=>1+(seed*(2*i+3)+i+Math.floor(seed/(i+1)))%19);
  ks[3]=23;
  const K=ks.map((v,i)=>ks.map((_,j)=>i===j?v:0));
  const V=K.map((r,i)=>r.map((_,j)=>(seed*(1+i+j)+i*i+j*j+Math.floor(seed/4)*(i*j+1))%11-5));
  V[0][3]=V[3][0]=1;
  const diff=sub(cut(coef(V,K)),coef(cut(V),cut(K)));
  const U=V.slice(0,3).map(r=>r.slice(3));
  const Kp=K.slice(3).map(r=>r.slice(3));
  const G=m(U,t(U));
  const want=a(a(m(G,cut(K)),m(cut(K),G)),s(2,m(m(U,Kp),t(U))));
  assert.deepEqual(diff,want); checks++;
  assert.ok(diff[0][0]>=2*(ks[0]+ks[3])); checks++;
  const block=V.map((r,i)=>r.map((v,j)=>(i<3)===(j<3)?v:0));
  assert.deepEqual(sub(cut(coef(block,K)),coef(cut(block),cut(K))),s(0,G)); checks++;
}
console.log(checks+" exact second-order matrix, vacuum-floor and negative-control assertions");
