// Exact ratio identities for the two-domain original-step oscillator.
import assert from 'node:assert/strict';
let checks=0; function ok(x){assert.ok(x);checks++}
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const f=(a,b=1n)=>{if(b<0n){a=-a;b=-b}const g=gcd(a,b);return[a/g,b/g]};
const A=(x,y)=>f(x[0]*y[1]+y[0]*x[1],x[1]*y[1]);
const S=(x,y)=>A(x,[-y[0],y[1]]);
const M=(x,y)=>f(x[0]*y[0],x[1]*y[1]);
const D=(x,y)=>f(x[0]*y[1],x[1]*y[0]);
const P=(x,n)=>f(x[0]**BigInt(n),x[1]**BigInt(n));
const sq=x=>M(x,x),eq=(x,y)=>x[0]===y[0]&&x[1]===y[1];
const one=f(1n),two=f(2n),half=f(1n,2n);
const hv=(r)=>[M(half,S(D(one,r),r)), M(half,A(D(one,r),r))];
const mix=(r,s)=>{const [su,cu]=hv(r),[sv,cv]=hv(s);
return D(M(su,sv),S(A(M(cu,cv),M(su,sv)),one));};
for(let num=1n;num<20n;num++)for(let den=num+1n;den<=22n;den++){
 const r=f(num,den);
 for(let n=1;n<=8;n++){
 const v=P(r,n),u=v,q=mix(u,v),b=mix(u,sq(v));
 ok(eq(q,half));ok(S(q,b)[0]>0n);
 const [sv,cv]=hv(v),[s3,c3]=hv(P(v,3)); // Independent single-ratio expression.
 ok(eq(S(q,b),D(S(cv,one),M(two,S(c3,one)))));
 ok(S(mix(sq(v),sq(v)),mix(sq(v),v))[0]>0n);
 for(const z of [f(2n,3n),f(5n,4n),f(11n,3n)]){
 const [su,cu]=hv(v),[sw,cw]=hv(sq(v));
 const raw=S(sq(A(D(cu,su),M(z,D(cw,sw)))),sq(A(D(one,su),D(z,sw))));
 const rawInvSq=D(M(raw,M(su,sw)),z);
 const other=S(A(M(cu,cw),M(su,sw)),one);
 const qinvSq=D(rawInvSq,M(two,other));
 ok(eq(qinvSq,A(one,M(S(M(half,A(z,D(one,z))),one),b))));
 const tau2=sq(D(S(z,one),A(z,one)));
 const rhs=D(S(one,M(tau2,sq(v))),S(one,tau2));
 const direct=A(one,M(S(M(half,A(z,D(one,z))),one),M(half,S(one,sq(v)))));
 ok(eq(rhs,direct));
 }
 // The exact source Gram factor: M/sinh(h Omega) = D/(lambda_0-lambda_b)
 // where v=lambda_b/lambda_0 and test matrix derivative D/lambda_0=1.
 const [,cosh]=hv(v),[sinh]=hv(v);
 ok(eq(D(D(A(one,v),M(two,v)),sinh),D(one,S(one,v))));
 for(const e of [f(1n,3n),f(2n,7n),f(4n,9n)]){
 // Compare separated-period contrast after eigenvector-rotation expansion:
 // |<0,psi_high>|^2=s^2 e, positive plateau terms cancel exactly.
 const i1=A(one,M(e,S(v,one)));
 const i2=A(one,M(e,S(sq(v),one)));
 ok(eq(S(i1,i2),M(e,S(v,sq(v)))));
 }
 }}
console.log(checks+' exact rational checks');

