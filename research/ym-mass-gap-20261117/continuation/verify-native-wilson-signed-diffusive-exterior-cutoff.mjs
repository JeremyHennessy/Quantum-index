import assert from 'node:assert/strict';
function gcd(n,d){return d?gcd(d,n%d):n<0n?-n:n}
function q(n,d=1){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}
const add=([a,b],[c,d])=>q(a*d+b*c,b*d),sub=(a,[c,d])=>add(a,[-c,d]),mul=([a,b],[c,d])=>q(a*c,b*d);
const le=([a,b],[c,d])=>a*d<=c*b,abs=([a,b])=>q(a<0n?-a:a,b);
const sum=x=>x.reduce(add,q(0));
const power=(n,d)=>d>=0?[n**BigInt(d),1n]:[1n,n**BigInt(-d)];
let forms=0,ou=0,cutoffs=0;
for(let side=2;side<=10;side++)for(let seed=1;seed<=24;seed++)for(const r of [2n,3n,5n]){
 const ix=(i,j)=>i*side+j;
 const v=Array.from({length:side**2},(_,k)=>BigInt((k*17+seed*11+k*seed)%13-6));
 const phase=Array.from({length:side**2},(_,k)=>Math.floor(k/side)+k%side);
 const es=[];
 for(let i=0;i<side;i++)for(let j=0;j<side;j++){
  if(i+1<side)es.push([ix(i,j),ix(i+1,j)]);
  if(j+1<side)es.push([ix(i,j),ix(i,j+1)]);
 }
 let degrees=Array(v.length).fill(0n);
 const kn=q((r-1n)**2n,2n*r);
 const real=es.map(([i,j],k)=>{
  const value=BigInt((k*13+seed)%7-3);degrees[i]+=abs(q(value))[0];degrees[j]+=abs(q(value))[0];
  return sub(mul(q(value*v[i]*v[j]),add(power(r,phase[i]-phase[j]),power(r,phase[j]-phase[i]))),q(2n*value*v[i]*v[j]));
 });
 const sym=es.map(([i,j],k)=>mul(q(2n*BigInt((k*13+seed)%7-3)*v[i]*v[j]),kn));
 assert.deepEqual(sum(real),sum(sym));
 assert(le(abs(sum(sym)),mul(kn,q(degrees.reduce((a,b)=>a>b?a:b)*v.reduce((a,b)=>a+b*b,0n)))));
 forms++;
}
for(let n=1;n<=12;n++)for(let k=1;k<=32;k++){
 const wt=Array.from({length:n},(_,j)=>q(j+1,n*(n+1)/2));
 const heat=Array.from({length:n},(_,j)=>q(k,k+j+1));
 assert.deepEqual(sum(wt),q(1));
 const linear=sum(wt.map((w,j)=>mul(w,heat[j])));
 const terms=[];
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){
  terms.push(mul(q(i===j?1:2),mul(mul(wt[i],wt[j]),mul(heat[i],heat[j]))));
 }
 assert.deepEqual(sum(terms),mul(linear,linear));ou++;
}
for(let r=400;r<=6000;r+=100)for(let B=2;B<12;B++)for(let M=1;M<=9;M++){
 const k=18*B,l=3,T=r*r/(4*k*M*l),theta=r/(2*k*T),cut=M*l/T;
 assert(theta<=1);
 assert(-theta*r+k*T*(Math.cosh(theta)-1)<=-M*l+1e-10);
 assert(Math.abs(T*cut-M*l)<1e-9);cutoffs++;
}
console.log({signed_forms:forms,gaussian_second_chaos:ou,optimized_cutoff_cases:cutoffs});
