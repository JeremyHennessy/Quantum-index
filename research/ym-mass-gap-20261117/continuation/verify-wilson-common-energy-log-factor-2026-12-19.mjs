import assert from "node:assert/strict";
let count=0;
function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b){const x=a%b;a=b;b=x}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}const z=gcd(a,b);return [a/z,b/z]}
const add=(a,b)=>q(a[0]*b[1]+a[1]*b[0],a[1]*b[1]), sub=(a,b)=>q(a[0]*b[1]-a[1]*b[0],a[1]*b[1]), mul=(a,b)=>q(a[0]*b[0],a[1]*b[1]), div=(a,b)=>q(a[0]*b[1],a[1]*b[0]);
const one=q(1),two=q(2),zero=q(0), inv=a=>div(one,a), eq=(a,b)=>{assert.deepEqual(a,b);count++}, yes=x=>{assert.ok(x);count++};
const trans=a=>a[0].map((_,i)=>a.map(r=>r[i])),diag=a=>a.map((v,i)=>a.map((_,j)=>i===j?v:zero));
const prod=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((s,x,i)=>add(s,mul(x,b[i][j])),zero)));
const scale=(a,x)=>a.map(r=>r.map(y=>mul(y,x)));
const mat=(a,b,f)=>a.map((r,i)=>r.map((v,j)=>f(v,b[i][j])));
const ms=(a,b)=>mat(a,b,sub), ma=(a,b)=>mat(a,b,add);
const R=[[q(3,5),q(-4,5),zero],[q(4,5),q(3,5),zero],[zero,zero,one]];
const W=[[one,zero,zero],[zero,q(5,13),q(-12,13)],[zero,q(12,13),q(5,13)]];
const V=prod(R,W), Vt=trans(V);
for(let j=4n;j<=36n;j++)for(let k=3n;k<=8n;k++){
 const m=[q(3,4),q(2,3),q(4,5)], r=[q(1,j),q(1,j+1n),q(1,j+k)];
 const Aminus=prod(Vt,prod(diag(m.map(v=>mul(v,v))),V));
 const Aplus=prod(Vt,prod(diag(m.map(v=>inv(mul(v,v)))),V));
 const Bplus=prod(diag(r.map(inv)),prod(Aminus,diag(r.map(inv))));
 const Bminus=prod(diag(r),prod(Aplus,diag(r)));
 const a=q(k,2);
 for(let i=0;i<3;i++)for(let f=0;f<3;f++){
  const common=mul(r[i],r[f]),b=inv(mul(a,common));
  const P=add(div(Aplus[i][f],a),div(Bplus[i][f],b));
  const M=add(mul(Aminus[i][f],a),mul(Bminus[i][f],b));
  eq(P,M);
  const chosen=q(2);
  const Q=add(div(Aplus[i][f],a),div(Bplus[i][f],chosen));
  const N=add(mul(Aminus[i][f],a),mul(Bminus[i][f],chosen));
  const ratio=mul(mul(a,chosen),common);
  eq(N,mul(ratio,Q));
  eq(mul(sub(Q,N),add(one,ratio)),mul(add(Q,N),sub(one,ratio)));
 }
 const K=prod(diag(m.map(inv)),prod(V,prod(diag(r.map(v=>mul(v,v))),prod(Vt,diag(m.map(inv))))));
 // All eigen radii are < min(m) and hence K is a contraction by its factor norm.
 yes(r.every(x=>sub(q(2,3),x)[0]>0n));
 // Confirm this test is not a commuting or diagonal-factor case.
 yes(K[0][1][0]!==0n);
}
console.log(count+" exact rational checks");
