// Node >=18, exact rational arithmetic, no dependencies.
import assert from "node:assert/strict";
const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a};
const F=(n,d=1)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);if(d<0n){n=-n;d=-d}const k=gcd(n,d);return[n/k,d/k]};
const add=(a,b)=>F(a[0]*b[1]+a[1]*b[0],a[1]*b[1]),mul=(a,b)=>F(a[0]*b[0],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]), div=(a,b)=>F(a[0]*b[1],a[1]*b[0]),pow=(a,k)=>F(a[0]**BigInt(k),a[1]**BigInt(k));
const sum=a=>a.reduce(add,F(0));
const dot=(a,b)=>sum(a.map((x,i)=>mul(x,b[i])));
const eq=(a,b)=>assert.deepEqual(a,b);
const ij=Array.from({length:16},(_,i)=>[i>>2,i&3]);
const eta=(a,b)=>F(a===b?(a===0?1:-1):0), ev=(i,j)=>F(i===j?1:0);
const e00=ij.map(([a,b])=>F(a===0&&b===0?1:0)), nTrace=ij.map(([a,b])=>mul(F(-1),eta(a,b)));
function full(p,s){
 const M=(a,b)=>sub(mul(p[a],p[b]),mul(s,eta(a,b)));
 const B0=ij.map(([a,b])=>ij.map(([c,d])=>div(mul(M(a,b),M(c,d)),F(3))));
 const B2=ij.map(([a,b],i)=>ij.map(([c,d],j)=>
   sub(div(add(mul(M(a,c),M(b,d)),mul(M(a,d),M(b,c))),F(2)),B0[i][j])));
 return [B0,B2];
}
const mv=(B,x)=>B.map(row=>dot(row,x));
const inner=(A,B)=>sum(A.map((r,i)=>dot(r,B[i])));
const scale=(a,t)=>a.map(x=>mul(t,x));
function fixture(num,den,q0){
 const t=F(num,den), u=pow(t,2), q=F(q0,3),
       w=mul(q,div(add(F(1),u),sub(F(1),u))), s=sub(pow(w,2),pow(q,2));
 const p=[w,F(0),F(0),q], ell=div(add(pow(w,2),pow(q,2)),s), U=pow(ell,2);
 const [B0,B2]=full(p,s), h00=pow(q,4), fourth=pow(s,4);
 const tt=[q,F(0),F(0),w], Es=ij.map(([a,b])=>div(mul(tt[a],tt[b]),add(pow(q,2),pow(w,2))));
 const bt=ij.map(([a,b])=>F(a===b&&(a===1||a===2)?1:0));
 const u0=bt.map((v,i)=>mul(s,add(v,mul(ell,Es[i]))));
 const u2=bt.map((v,i)=>mul(s,sub(v,mul(F(2),mul(ell,Es[i])))));
 const projection=dot(u2,u0), uu=dot(u2,u2);
 const c=u0.map((v,i)=>sub(v,mul(div(projection,uu),u2[i])));
 assert(mv(B2,c).every(x=>x[0]===0n));
 eq(div(dot(c,mv(B0,c)),dot(c,c)),div(mul(F(3),mul(pow(s,2),U)),add(F(1),mul(F(2),U))));
 const aa=inner(B0,B0),bb=inner(B2,B2),ab=inner(B0,B2);
 eq(mul(F(9),aa),mul(fourth,pow(add(U,F(2)),2)));
 const Q=add(add(mul(F(4),pow(U,2)),mul(F(22),U)),F(19));
 eq(mul(F(9),bb),mul(fourth,Q));
 eq(mul(F(9),ab),mul(mul(F(2),fourth),pow(sub(U,F(1)),2)));
 const opt=B0.map((r,i)=>r.map((v,j)=>sub(v,mul(div(ab,bb),B2[i][j]))));
 eq(inner(opt,B2),F(0));eq(inner(opt,B0),inner(opt,opt));
 const numer=add(add(mul(F(6),pow(U,3)),mul(F(11),pow(U,2))),add(mul(F(20),U),F(8)));
 eq(inner(opt,opt),mul(fourth,div(numer,Q)));
 eq(dot(e00,mv(B0,nTrace)),mul(s,pow(q,2)));
 eq(dot(e00,mv(B2,nTrace)),F(0));
 eq(dot(nTrace,mv(B0,nTrace)),mul(F(3),pow(s,2)));
 eq(dot(e00,mv(B0,e00)),div(h00,F(3)));
 eq(dot(e00,mv(B2,e00)),div(mul(F(2),h00),F(3)));
 const diff=B0.map((r,i)=>r.map((v,j)=>sub(v,div(B2[i][j],F(2)))));
 eq(inner(diff,diff),mul(div(F(3),F(4)),mul(fourth,add(F(1),mul(F(2),U)))));
 const nullP=[q,F(0),F(0),q], [A,D]=full(nullP,F(0));
 eq(inner(A,A),div(inner(D,D),F(4)));eq(inner(A,D),mul(F(2),inner(A,A)));
 assert(mv(A,nTrace).every(x=>x[0]===0n));assert(mv(D,nTrace).every(x=>x[0]===0n));
 for(let b=0;b<4;b++){
   const safety=ij.map(([a,c])=>c===b?mul(p[a],eta(a,a)):F(0));
   assert(mv(B0,safety).every(x=>x[0]===0n));assert(mv(B2,safety).every(x=>x[0]===0n));
 }
}
export function run(){
 let frames=0;
 for(const den of [2,5,11,100,10000])for(const q of [1,2,3,7])for(let n=1;n<Math.min(den,6);n++){fixture(n,den,q);frames++;}
 return {frames,fullTensorEntries:frames*16*16, exactNullChecks:frames*4, conservationTests:frames*8};
}
if(typeof process!=="undefined" && process.argv[1]?.endsWith("verify-annular-stress-spin-separation.mjs"))console.log(JSON.stringify(run()));
