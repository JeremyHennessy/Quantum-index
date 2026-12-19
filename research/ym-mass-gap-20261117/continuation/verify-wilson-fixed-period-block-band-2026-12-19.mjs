// Exact finite-slot replay, no dependencies.
import assert from 'node:assert/strict';
let count=0;
function ok(x){assert.ok(x);count++}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const plus=(x,y)=>f(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const neg=x=>[-x[0],x[1]], sub=(x,y)=>plus(x,neg(y));
const mul=(x,y)=>f(x[0]*y[0],x[1]*y[1]);
const div=(x,y)=>f(x[0]*y[1],x[1]*y[0]);
const scale=(x,c)=>mul(x,f(BigInt(c)));
const pow=(x,n)=>f(x[0]**BigInt(n),x[1]**BigInt(n));
const eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const one=f(1n),zero=f(0n);
const weights=[[1,3],[2,-6],[3,1],[4,3],[6,-1]];
for(let i=0;i<=2;i++)ok(weights.reduce((s,[n,c])=>s+c*n**i,0)===0);
for(let n=1;n<=8;n++)for(let nu=0;nu<=7;nu++){
 const N=7*n+nu;
 for(let a=1n;a<=9n;a++)for(let b=a+1n;b<=11n;b++){
  const r=f(a,b),q=pow(r,n);
  const rpow=Array.from({length:N+1},(_,i)=>pow(r,i));
  const direct=(k)=>{let total=zero;
   for(let i=0;i<k;i++)for(let j=i+1;j<k;j++){
    const d=j-i;total=plus(total,plus(rpow[d],rpow[N-d]));
   }
   return total;
  };
  const raw=weights.reduce((s,[v,c])=>plus(s,scale(direct(v*n),c)),zero);
  const K=(m)=>mul(pow(sub(one,rpow[m]),3),sub(one,rpow[N-3*m]));
  const diff=sub(K(2*n),K(n));
  ok(eq(raw,mul(r,div(diff,pow(sub(one,r),2))))); // triangular slot sum
  ok(raw[0]>0n);ok(diff[0]>0n);
  if(!nu)ok(eq(diff,scale(mul(mul(q,plus(one,q)),pow(sub(one,q),4)),2)));
  // Compare positive kernel with independent, dimensionless upper envelope.
  ok(sub(scale(mul(q,pow(sub(one,q),3)),7),diff)[0]>=0n);
 }
}
console.log(count+' exact original-slot checks');

