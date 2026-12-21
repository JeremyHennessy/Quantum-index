import assert from "node:assert/strict";
let exact=0,numeric=0;
function e(x){assert.ok(x);++exact}
function n(a,b,tol=2e-10){assert.ok(a<=b+tol*Math.max(1,Math.abs(a),Math.abs(b)),a+" > "+b);++numeric}
for(let d=2n;d<=130n;d++)for(let c=-d;c<=d;c++){
 // Round SU(2) four-link normalized sqrt-deficit gradient bound for eps=1/d.
 e(d*d-c*c<=2n*d*(d-c+1n));
}
for(let a=-30n;a<=30n;a++)for(let b=-30n;b<=30n;b++){
 e(a*a<=2n*b*b+2n*(a-b)**2n);
}
function mat(d,u,k,t){
 const m=(d+u)/2,q=Math.hypot((d-u)/2,k),c=Math.cosh(t*q),s=q?Math.sinh(t*q)/q:t,fac=Math.exp(-t*m);
 return [fac*(c-s*(d-m)),fac*s*k,fac*s*k,fac*(c-s*(u-m))];
}
function prod(A,B){return [A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]]}
const trace=A=>A[0]+A[3];
for(const d of [0,0.3,1,2])for(const u of [0,0.1,0.9,3])for(const k of [0,0.2,0.8,1.2])for(const B of [0.7,1,3])for(const frac of [0.1,0.35,0.5,0.8,0.9])for(const lam of [-1,-0.2,0.4,1]){
 const t=B*frac,p=B/t,U=mat(d,u,k,t),S=[U[0],U[1]*Math.exp(lam),U[2]*Math.exp(-lam),U[3]],P=[S[0],S[2],S[1],S[3]],A=prod(P,S), sp=Math.hypot(A[0]-A[3],2*A[1]),s1=Math.sqrt(Math.max(0,(trace(A)+sp)/2)),s2=Math.exp(-(d+u)*t)/s1;
 const c=k*(Math.cosh(lam)-1),Z=trace(mat(d,u,k,B)), lhs=trace(prod(mat(d,u,k,B-t),S))/Z;
 n(s1,Math.exp(c*t)*Math.exp(t*(Math.hypot((d-u)/2,k)-(d+u)/2)));
 n(Math.abs(Math.log(s1*s2)+(d+u)*t),0);
 n((s1**p+s2**p)**(1/p),Math.exp(c*t)*Z**(1/p));
 n(lhs,Math.exp(c*t));
}
console.log({exact,numerical_smoke:numeric});
