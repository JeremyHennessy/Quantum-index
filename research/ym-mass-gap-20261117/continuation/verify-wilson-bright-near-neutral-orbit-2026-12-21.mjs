
import assert from 'node:assert/strict';
// Integer-scaled transfer A(U^2,1,Q*U), made common for rational exp(h) and q.
let exact=0,numeric=0;
for(let u=1n;u<=19n;u++)for(let v=1n;v<=19n;v++)for(let s=1n;s<16n;s++)for(let a=-2n;a<=2n;a++)for(let b=-2n;b<=2n;b++){
const x=16n*u*u,z=16n*v*v,y=s*u*v;
// A = [[x,y],[y,z]]; B matches twice the derivative mark, with its scalar part retained.
const bx=2n*(a+b)*x,bz=2n*(b-a)*z,by=-2n*b*y;
const comm=x*by+y*bz-bx*y-by*z, closed=-2n*y*(a*(x+z)+2n*b*(x-z));
assert.equal(comm,closed);assert.equal(x*z-y*y, (256n-s*s)*u*u*v*v);exact+=2;
}
for(let j=4;j<=80;j++)for(const t of [-3,-1,-.5,0,.5,1,3]){
 let J=j/4,q=Math.exp(-2*J),h=Math.asinh(t*q),s=Math.sinh(h),c=Math.cosh(h),D=Math.hypot(s,q);
 let omega=2*Math.atanh(D/c),mag=-q*h*c/(D*Math.sqrt(1-q*q)),bond=-2*q*J*s/(D*Math.sqrt(1-q*q));
 let theta=Math.atan2(q,s)/2;const a=Math.cos(theta),b=Math.sin(theta);
 const expectedMag=h*c*(-2*a*b)/Math.sqrt(1-q*q);
 const expectedBond=-2*q*J*(a*a-b*b)/Math.sqrt(1-q*q);
 assert(Math.abs(mag-expectedMag)<=1e-12*q);assert(Math.abs(bond-expectedBond)<=1e-12*(1+J)*q);numeric+=2;
 if(t===1&&j>=16){assert(omega>=2*q&&omega<=3*q);assert(Math.abs(mag-bond)>=J*q*.5);numeric+=2;}
}
console.log(JSON.stringify({exact,numeric}));
