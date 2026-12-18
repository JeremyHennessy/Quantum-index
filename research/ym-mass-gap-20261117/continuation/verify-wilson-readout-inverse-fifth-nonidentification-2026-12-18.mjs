// Exact finite transfer-time and inverse-fourth matching; no Wilson simulation.
import assert from "node:assert/strict";
let checks=0; const ok=x=>{assert(x);checks++};
const abs=x=>x<0n?-x:x;
const gcd=(a,b)=>b?gcd(b,a%b):abs(a);
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}let d=gcd(a,b);return [a/d,b/d]}
const add=([a,b],[c,d])=>q(a*d+c*b,b*d);
const neg=([a,b])=>[-a,b];
const mul=([a,b],[c,d])=>q(a*c,b*d);
const div=([a,b],[c,d])=>q(a*d,b*c);
const pow=([a,b],n)=>q(a**BigInt(n),b**BigInt(n));
const eq=([a,b],[c,d])=>a===c&&b===d;
const sum=v=>v.reduce(add,q(0));
const basis=(w,k)=>k===0?q(1):mul(pow(w,4),pow(add(q(1),neg(w)),k-1));
function solve(M,b){
 let a=M.map((r,i)=>[...r,b[i]]), n=b.length;
 for(let j=0;j<n;j++){let p=a.findIndex((r,i)=>i>=j&&r[j][0]);if(p<0)throw Error("singular patch");[a[j],a[p]]=[a[p],a[j]];const d=a[j][j];a[j]=a[j].map(x=>div(x,d));for(let i=0;i<n;i++)if(i!==j){const v=a[i][j];a[i]=a[i].map((x,k)=>add(x,neg(mul(v,a[j][k]))))}}
 return a.map(r=>r[n]);
}
const target=(ws,cs,k)=>sum(ws.map((w,i)=>mul(cs[i],basis(w,k))));
for(let n=1;n<=8;n++){
 const hard=Array.from({length:n},(_,i)=>q(n+i+1,2*n+2));
 const baseline=hard.map(()=>q(1,n));
 const M=Array.from({length:n},(_,k)=>hard.map(w=>basis(w,k)));
 const inverseColumns=Array.from({length:n},(_,j)=>solve(M,Array.from({length:n},(_,i)=>q(i===j?1:0))));
 const cap=sum(inverseColumns.flat().map(([a,b])=>q(abs(a),b)));
 const lambda=div(q(1,4*n),add(q(1),cap));
 let previous=q(0);
 for(let end=12;end<=36;end+=4){
  const soft=Array.from({length:end-3},(_,i)=>q(1,2n**BigInt(i+4)));
  const nu=soft.map((w,i)=>div(w,q(i+4)));
  const d=solve(M,Array.from({length:n},(_,k)=>target(soft,nu,k)));
  const mod=baseline.map((c,i)=>add(c,neg(mul(lambda,d[i]))));
  const tail=nu.map(c=>mul(lambda,c));
  ok(mod.every(([a])=>a>0n));ok(soft.every(w=>w[0]*hard[0][1]<hard[0][0]*w[1]));
  for(let k=0;k<n;k++)ok(eq(target(hard,baseline,k),add(target(hard,mod,k),target(soft,tail,k))));
  // Bare low inverse fifth divided by the seed amplitude is exactly the harmonic sum.
  const H=sum(soft.map((w,i)=>div(nu[i],w)));ok(eq(H,sum(soft.map((_,i)=>q(1,i+4)))));
  ok(add(H,neg(previous))[0]>0n);previous=H;
 }
}
console.log("Exact rational spectral checks: "+checks);