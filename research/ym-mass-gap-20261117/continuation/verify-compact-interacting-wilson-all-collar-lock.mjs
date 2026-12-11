import assert from "node:assert/strict";
const gcd=(n,d)=>d?gcd(d,n%d):n<0n?-n:n;
const Q=(n,d=1)=>{n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return[n/g,d/g];};
const mul=([a,b],[c,d])=>Q(a*c,b*d),add=([a,b],[c,d])=>Q(a*d+b*c,b*d),neg=([a,b])=>[-a,b],sub=(a,b)=>add(a,neg(b)),le=([a,b],[c,d])=>a*d<=b*c,pow=([a,b],n)=>Q(a**BigInt(n),b**BigInt(n));
let seams=0,fourier=0,exchange=0;
for(let length=3;length<=15;length++)for(let seed=1;seed<=11;seed++){
 const lambda=Array.from({length},(_,i)=>Q(110+i*(seed%3)-Math.floor(i*i/2)-i*4,110)).filter(x=>le(Q(0),x));
 lambda.push(Q(0));
 for(let N=2;N<=14;N++)for(let ell=1;ell<N;ell++){
  let val=Q(0),budget=Q(0);
  for(let n=0;n<lambda.length-1;n++){
   const a=lambda[n],b=lambda[n+1],step=sub(pow(a,N),pow(b,N));
   const cross=add(mul(pow(a,N-ell),pow(b,ell)),mul(pow(b,N-ell),pow(a,ell)));
   const diff=sub(add(pow(a,N),pow(b,N)),cross);
   assert(le(Q(0),diff)&&le(diff,step));
   val=add(val,diff);budget=add(budget,step);
  }
  assert.deepEqual(budget,Q(1));assert(le(val,Q(1)));seams++;
 }
}
const bin=(n,k)=>{if(k<0||k>n)return 0n;let a=1n;for(let i=1;i<=k;i++)a=a*BigInt(n-i+1)/BigInt(i);return a;};
for(let n=0;n<=32;n++)for(let k=0;k<=35;k++){
 const c=j=>(k+j)%2===0?bin(k,(k+j)/2):0n;
 const absPath=Q(c(0)-c(2*(n+1)),2n**BigInt(k)); // angular chi_n² Haar
 if(2*(n+1)>k)assert.deepEqual(absPath,Q(c(0),2n**BigInt(k)));
 if(k===2)assert.deepEqual(absPath,n===0?Q(1,4):Q(1,2));
 fourier++;
}
for(let i=-8;i<=9;i++)for(let j=-8;j<=9;j++)for(let k=1;k<=12;k++){
 const x=BigInt(i),y=BigInt(j),g=z=>z**BigInt(k);
 const lhs=g(x)*(y-x)+g(y)*(x-y),rhs=-(g(x)-g(y))*(x-y);
 assert.equal(lhs,rhs);exchange++;
}
console.log({telescoping_same_period_cases:seams,character_angular_moment_cases:fourier,exchange_centering_cases:exchange});
