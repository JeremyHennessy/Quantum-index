import assert from 'node:assert/strict';
let checks=0;
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const R=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]};
const plus=(a,b)=>R(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>R(a[0]*b[0],a[1]*b[1]);
const scale=(p,k)=>p.map(a=>mul(a,k));
const sum=(a,b)=>Array.from({length:Math.max(a.length,b.length)},(_,i)=>plus(a[i]||R(0n),b[i]||R(0n)));
const evalP=(p,x)=>p.reduceRight((a,c)=>plus(mul(a,x),c),R(0n));
const moment=(p,j)=>p.reduce((a,c,i)=>(i+j)%2?a:plus(a,mul(c,R(1n,BigInt(i+j+1)))),R(0n));
const eq=(a,b)=>{assert.deepEqual(a,b);checks++};
const L=[[R(1n)],[R(0n),R(1n)]];
for(let n=1n;n<16n;n++)L.push(sum(scale([R(0n),...L[Number(n)]],R(2n*n+1n,n+1n)),scale(L[Number(n-1n)],R(-n,n+1n))));
for(let lo=1n;lo<=9n;lo++)for(let hi=lo+1n;hi<=lo+5n;hi++){
 // Squared momentum endpoints lo^2, hi^2; exact outside point and conformal radius.
 const x=R(-(hi*hi+lo*lo),hi*hi-lo*lo),rad=R(hi+lo,hi-lo);
 const inv=R(rad[1],rad[0]);eq(plus(rad,inv),mul(x,R(-2n)));
 let k=[R(0n)];
 for(let n=0;n<15;n++){
  k=sum(k,scale(L[n],mul(R(BigInt(2*n+1)),evalP(L[n],x))));
  let pow=R(1n);
  for(let i=0;i<=n;i++){eq(moment(k,i),pow);pow=mul(pow,x)}
  const at=evalP(k,x),norm=k.reduce((acc,t,i)=>plus(acc,mul(t,moment(k,i))),R(0n));eq(at,norm);
 }
}
eq(plus(R(3n),R(1n,3n)),R(10n,3n));
console.log({checks});
