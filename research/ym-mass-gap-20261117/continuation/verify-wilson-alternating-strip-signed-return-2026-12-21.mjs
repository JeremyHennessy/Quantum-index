
import assert from 'node:assert/strict';
let exact=0,floats=0;
const mul=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const add=(a,b)=>a.map((v,i)=>v+b[i]);
const tr=a=>[a[0],a[2],a[1],a[3]];
for(let u=1n;u<=30n;u++)for(let v=1n;v<=30n;v++)for(let a=1n;a<=20n;a++){
 const A=[a,u,v,a],B=mul(A,tr(A)), dh=[0n,u,-v,0n],dq=[0n,u,v,0n];
 const X=B[1], z=B[0]-B[3];
 assert.equal(B[0]*B[3]-X*X,(a*a-u*v)**2n);exact++;
 for(const [deriv, expected] of [[dh,X*X*(u+v)],[dq,X*X*(u-v)]]){
 const dB=add(mul(deriv,tr(A)),mul(A,tr(deriv)));
 assert.equal(a*(X*(dB[0]-dB[3])-z*dB[1]),expected);exact++;
 }
}
for(let j=4;j<=100;j++)for(const h of [.15,.6,1,1.5,-.5,-2]){
 const J=j/5,q=Math.exp(-2*J),c=Math.cosh(h),s=Math.sinh(h),x=2*q*c,z=q*s*x,C=1+q*q*Math.cosh(2*h),D=Math.hypot(x,z);
 const omg=2*Math.atanh(D/C);
 assert(omg>0);
 if(j>30){assert(Math.abs(omg/(4*q*c)-1)<1e-9);floats++;}
 const theta=Math.atan2(x,z)/2, v=[Math.cos(theta),Math.sin(theta)], w=[-v[1],v[0]];
 const derivative=[2*q*q*Math.exp(2*h),2*q*s,2*q*s,-2*q*q*Math.exp(-2*h)];
 const m=v[0]*(derivative[0]*w[0]+derivative[1]*w[1])+v[1]*(derivative[2]*w[0]+derivative[3]*w[1]);
 assert(Math.abs(m+x*x*q*c/D)<1e-14*q);floats+=2;
}
console.log(JSON.stringify({exact,floats}));
