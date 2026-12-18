import assert from "node:assert/strict";
let checks=0;
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
const q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return[n/g,d/g]};
const add=([a,b],[c,d])=>q(a*d+c*b,b*d),mul=([a,b],[c,d])=>q(a*c,b*d), scale=(x,a,b=1)=>mul(x,q(a,b));
const sum=v=>v.reduce(add,q(0)), neg=x=>scale(x,-1), sub=(a,b)=>add(a,neg(b));
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const mat=f=>Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>f(i,j)));
const M=(a,b)=>mat((i,j)=>sum(a[i].map((v,k)=>mul(v,b[k][j]))));
const plus=(a,b)=>mat((i,j)=>add(a[i][j],b[i][j]));
const minus=(a,b)=>mat((i,j)=>sub(a[i][j],b[i][j]));
const T=a=>mat((i,j)=>a[j][i]);
const tr=a=>sum(a.map((v,i)=>v[i]));const norm=a=>sum(a.flat().map(z=>mul(z,z)));
const axis=Array.from({length:6},(_,k)=>Array.from({length:3},(_,i)=>i===Math.floor(k/2)?(k%2?1:-1):0));
const sphere=[...axis.map(v=>[v,q(1,15)]),...Array.from({length:8},(_,k)=>[Array.from({length:3},(_,i)=>k&(1<<i)?1:-1),q(3,40)])];
const ren=(a,t)=>mat((i,j)=>i===j?sub(a[i][j],t):a[i][j]);
function check(A,B){
 const a=scale(tr(A),1,3),b=scale(tr(B),1,3),d=sub(a,b),X=ren(A,a),Y=ren(B,b);
 const rhs=add(scale(mul(d,d),2),scale(add(scale(norm(plus(X,Y)),6),norm(minus(X,Y))),1,15));
 const lhs=sum(sphere.map(([v,w])=>{
  const r=v.reduce((s,x)=>s+x*x,0),P=mat((i,j)=>q(Number(i===j)*r-v[i]*v[j],r)),[x,y,z]=v;
  const V=[[0,-z,y],[z,0,-x],[-y,x,0]].map(row=>row.map(k=>q(k)));
  const F=minus(M(M(P,A),P),M(M(T(V),B),V).map(row=>row.map(k=>scale(k,1,r))));
  const Q=plus(A,B), bP=tr(M(P,B)), Fol=minus(M(M(P,Q),P),P.map(row=>row.map(k=>mul(bP,k))));
  F.flat().forEach((k,i)=>eq(k,Fol.flat()[i]));
  return mul(w,norm(F));
 }));
 eq(lhs,rhs);
}
let z=2166136261;
const rnd=()=>{z=(Math.imul(z,1664525)+1013904223)>>>0;return (z>>>16)%31-15};
for(let k=0;k<192;k++){
 const get=()=>{const v=mat(()=>q(rnd(),1+(z%7)));return plus(v,T(v));};
 check(get(),get());
}
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)check(mat((i,j)=>q(i===j?a:0)),mat((i,j)=>q(i===j?b:0)));
console.log("Exact Maxwell matrix and angular assertions: "+checks);