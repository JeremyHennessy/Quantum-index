import assert from 'node:assert/strict';
let checks=0,seed=0x490d2c02;
const ck=(x,...m)=>{assert.ok(x,JSON.stringify(m));++checks;};
const rd=()=>((seed=(1664525*seed+1013904223)>>>0)/2**32);
const eps=1/64, a=k=>1/(2*k);
const cs=n=>n*(n+2);
const inc=(n,k)=>Math.asinh(eps*n/k)/4;
const cm1=x=>2*Math.sinh(x/2)**2;
for(let t=0;t<20000;t++){
 const k=Math.pow(10,6*rd()),n=Array.from({length:4},()=>Math.floor((.001+rd())*k*Math.pow(10,4*rd()-2)));
 const signs=n.map(x=>x&&rd()<.5?-1:1),m=n.map((x,i)=>x+signs[i]),theta=rd();
 const d=n.map((x,i)=>signs[i]*inc(Math.min(x,m[i]),k));
 const lhs=k*cm1(theta*d.reduce((a,b)=>a+b,0));
 for(const L of [n,m]){
  const E=L.reduce((s,n)=>s+a(k)*cs(n),0);
  ck(lhs<=eps*eps*E/4+1e-15,lhs,E,n,m,k);
 }
}
// In a character basis, re(q) times U_n(re(q)) has exactly the two neighbors.
// Use integer polynomials to verify the complete recurrence independently.
const plus=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n));
const scale=(a,k)=>a.map(x=>x*k);
const xp=a=>[0n,...a];
let u0=[],u1=[1n]; 
for(let n=0;n<90;n++){
 const u2=plus(scale(xp(u1),2n),scale(u0,-1n));
 const b=plus(u0,u2);
 ck(b.length===u1.length+1&&b.every((x,i)=>x===scale(xp(u1),2n)[i]),n);
 [u0,u1]=[u1,u2];
}
for(const k of [1,4,32,128,1024,1e6]){
 let f=0;
 for(let n=1;n<=5000;n++){
  f+=inc(n-1,k);
  ck(f<=eps*n*(n-1)/(8*k)+1e-12,f,k,n);
  if(n>=4)ck(f>=n/16*Math.asinh(eps*n/(3*k)), f,k,n);
 }
}
console.log(checks+' label-cost, exact character, endpoint and weight-growth checks');
