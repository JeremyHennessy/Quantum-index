import assert from 'node:assert/strict';
let exact=0,numeric=0;
const eq=(a,b)=>{assert.equal(a,b);exact++;};
const ok=x=>{assert.ok(x);exact++;};
const M=(a,b)=>[a[0]*b[0]+a[1]*b[2],a[0]*b[1]+a[1]*b[3],a[2]*b[0]+a[3]*b[2],a[2]*b[1]+a[3]*b[3]];
const bil=(u,A,v)=>u[0]*(A[0]*v[0]+A[1]*v[1])+u[1]*(A[2]*v[0]+A[3]*v[1]);
const P=[1n,1n,1n,1n];
for(let z=1n;z<=22n;z++)for(let w=0n;w<z;w++){
 const A=[z+w,z-w,z-w,z+w],B=[-2n,3n,3n,8n+z],D=[w,5n,5n,-z];
 const I=[1n,0n,0n,1n];let U=I;
 for(let r=0;r<18;r++){
  const u=[z+w,2n*z],v=[z+2n*w,z];
  const Z=(X,T,Y)=>bil(u,M(M(X,T),Y),v);
  eq(Z(B,P,D)*Z(A,P,A),Z(B,P,A)*Z(A,P,D));
  eq(U[0]+U[1],(2n*z)**BigInt(r));eq(U[0]-U[1],(2n*w)**BigInt(r));
  ok(Z(A,U,A)>0n);U=M(U,A);
 }
}
for(let m=1;m<=40;m++) for(let k=1;k<=m;k++){
 const c=4-2*Math.cos(k*Math.PI/(m+1)),rho=2/(c+2+Math.sqrt(c*(c+4)));
 const s=Math.sqrt(.25+1/c),overlap=Math.sqrt(2*Math.sqrt(.5*s)/(.5+s));
 assert.ok(rho**2<.075 && overlap<.997);numeric++;
}
console.log(exact+' exact transfer-factorization checks; '+numeric+' numerical Gaussian mode checks');
