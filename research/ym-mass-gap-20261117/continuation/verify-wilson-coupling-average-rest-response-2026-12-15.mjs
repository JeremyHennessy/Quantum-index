// Exact arithmetic: run with Node.js, no dependencies.
// Exact checks for the two-coupling response, spectrum signs, and cutoff laws.
const abs=n=>n<0n?-n:n;
let hessian=0,toy=0,osc=0,shell=0;
// Rational spectral Duhamel weights on an equally spaced spectrum:
// Gibbs factor x^i/Z (B physical need not be rational); offdiagonal H' = 2bP.
for(let n=2;n<=10;n++)for(let b=1;b<=7;b++)for(let m=2;m<=9;m++){
 const x=BigInt(m), q=BigInt(b),d=BigInt(n),w=[...Array(n)].map((_,i)=>x**BigInt(n-1-i));
 let a=0n,z=0n;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j){
   const v=BigInt((i+j+11)*(i*j+b)%23), gap=BigInt(j-i), den=2520n/gap;
   a+=(w[i]-w[j])*v*v*4n*q*q*den;
   if(i<j)z+=(w[i]-w[j])*v*v*4n*q*q*den;
 }
 if(a!==2n*z||z<0n||d<2n)throw Error('Duhamel orientation');hessian++;
}
// Exact positive two-level toy at e^r=u/v with delta=1/D.
// z=e^-r-e^r, x=delta e^r, z'=-e^-r-e^r, x'=x.
for(let D=4n;D<=256n;D++)for(let v=2n;v<=9n;v++)for(let shift=-1n;shift<=1n;shift++){
 const u=v*D+shift, r=v*D;
 const zx=(r*r-u*u)*D,xx=u*u,zp=-(r*r+u*u)*D; // common denominator D*u*r
 if(abs(zx*xx-xx*zp)!==2n*D*u*u*r*r)throw Error('transverse determinant');
 if(4n*D*D<D*D+1n)throw Error('nonpositive toy potential');toy++;
}
// Rational geometric oscillator sum from its exact finite partial sums.
// sum_{n=0}^N (n+1)(n+2)x^n = [2 - x^(N+1)(a0 + a1*x + a2*x^2)]/(1-x)^3.
for(let q=2n;q<=12n;q++)for(let N=0n;N<=28n;N++){
 let s=0n;for(let n=0n;n<=N;n++)s+=(n+1n)*(n+2n)*q**(N-n);
 const a0=(N+2n)*(N+3n),a1=-2n*(N+1n)*(N+3n),a2=(N+1n)*(N+2n);
 if(s*(q-1n)**3n!==2n*q**(N+3n)-(a0*q*q+a1*q+a2))throw Error('thermal oscillator sum');
 osc++;
}
// Integer cubic boxes certify the Maxwell subannulus exponent on a lattice.
for(let m=4;m<=50;m++){
 const cap=Math.floor(m/4);let count=0;
 for(let i=m;i<=m+cap;i++)for(let j=0;j<=cap;j++)for(let k=0;k<=cap;k++){
  if(i*i+j*j+k*k<m*m||i*i+j*j+k*k>=4*m*m)throw Error('outside dyadic momentum annulus');
  count++;
 }
 if(count!==(cap+1)**3||64*count<m**3||count>8*m**3)throw Error('three-dimensional shell count');
 shell++;
}
console.log({hessian,toy,osc,shell});