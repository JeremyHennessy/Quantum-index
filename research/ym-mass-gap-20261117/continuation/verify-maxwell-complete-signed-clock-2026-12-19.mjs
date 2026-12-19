// Exact rational replay of the two independent Gaussian clock-mark calculations.
import assert from 'node:assert/strict';
const R=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);return [n,d];};
const a=(x,y)=>R(x[0]*y[1]+x[1]*y[0],x[1]*y[1]);
const m=(x,y)=>R(x[0]*y[0],x[1]*y[1]);
const inv=x=>R(x[1],x[0]);
const f=(x,y)=>m(x,inv(y));
const neg=x=>R(-x[0],x[1]); const s=(x,y)=>a(x,neg(y));
const pow=(x,n)=>{let z=R(1); for(let i=0;i<n;i++)z=m(z,x);return z;};
let checks=0;const eq=(x,y)=>{assert.equal(x[0]*y[1],x[1]*y[0]);checks++;};
for(let d=2;d<=100;d++) for(let i=1;i<d;i++){
 const t=R(i,d), t2=pow(t,2), one=R(1), om=s(one,t), x2=f(pow(om,2),t);
 const v=f(t,s(one,t2)); // h=1, stationary variance
 const b=m(f(x2,R(2)),v); // B20/sqrt(2)
 const tangent=f(x2,a(R(4),x2));
 const deriv=m(R(1,8),m(s(inv(t2),t2),tangent));
 const center=m(R(-1,4),m(s(a(inv(t2),t2),R(2)),b));
 const bridge=f(m(v,a(m(R(-1,4),m(pow(om,2),a(one,t2))),m(R(1,2),m(x2,t2)))),t2);
 eq(a(deriv,center),bridge);
 eq(bridge,m(R(-1,2),m(x2,b)));
 eq(bridge,f(neg(pow(om,3)),m(R(4),m(t,a(one,t)))));
 assert(bridge[0]*bridge[1]<0n);
 if(d<25)for(let N=4;N<=9;N++){
   const q=pow(t,N);
   // Differentiate a finite geometric series: all occupations 0,...,k.
   const k=7; let sum=R(0);
   for(let n=0;n<=k;n++)sum=a(sum,m(R((n+1)*(n+2)/2),pow(q,n)));
   const residual=a(a(m(R((k+2)*(k+3)/2),pow(s(one,q),2)),m(R(k+3),m(q,s(one,q)))),pow(q,2));
   eq(m(pow(s(one,q),3),sum),s(one,m(pow(q,k+1),residual)));
   eq(f(m(s(one,q),s(one,pow(q,2))),pow(s(one,q),3)),f(a(one,q),s(one,q)));
 }
}
console.log(checks+' exact rational checks passed');
