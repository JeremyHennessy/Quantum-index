
import assert from 'node:assert/strict';
// Exact Laurent representation after setting e^{ix}=z and replacing ∂x by z∂z;
// this is the complexified flat-coordinate identity (∂x=i z∂z is a substitution).
const add=(...ps)=>{const r=new Map();for(const p of ps)for(const [k,x] of p)r.set(k,(r.get(k)??0n)+x);return new Map([...r].filter(([,v])=>v!==0n).sort(([a],[b])=>a-b));};
const scale=(p,a)=>new Map([...p].map(([k,x])=>[k,a*x]));
const mul=(p,q)=>add(...[...p].map(([k,a])=>new Map([...q].map(([j,b])=>[k+j,a*b]))));
const der=p=>add(new Map([...p].map(([k,x])=>[k,BigInt(k)*x])));
let checks=0;
for(let j=1;j<=32;j++)for(let k=1;k<=7;k++){
 const W=add(new Map([[j,1n],[-j,1n],[0,5n]]),new Map([[k,2n],[-k,2n]]));
 const X=der(W), d=der(X), S=d;
 const T=f=>add(scale(der(der(f)),-2n),mul(W,f));
 // D2 is twice D; scale the whole predicted operator by four.
 const D2=f=>add(scale(mul(X,der(f)),2n),mul(d,f));
 const comm=f=>add(T(D2(f)),scale(D2(T(f)),-1n));
 const B=add(scale(mul(S,S),2n),scale(mul(X,der(S)),-1n));
 const v=add(scale(der(mul(S,der(d))),-2n),mul(X,der(der(der(d)))),scale(mul(X,mul(X,der(X))),2n));
 for(let m=-13;m<=13;m++){
  const f=new Map([[m,1n]]);
  const lhs=add(comm(D2(f)),scale(D2(comm(f)),-1n));
  const rhs=scale(add(scale(der(mul(B,der(f))),-4n),mul(v,f)),4n);
  assert.deepEqual(lhs,rhs);checks++;
 }
}
console.log(checks+' exact Laurent operator comparisons passed');
