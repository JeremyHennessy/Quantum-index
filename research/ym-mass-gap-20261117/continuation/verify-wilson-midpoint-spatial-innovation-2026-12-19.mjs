let checks=0;
const eq=(x,y)=>{if(x!==y)throw Error(String(x)+" != "+String(y));checks++};
for(let N=4;N<=22;N++)for(let l=1;2*l<=N;l++){
 for(let den=2;den<=14;den++)for(let num=0;num<=den;num++){
  const a=BigInt(num),b=BigInt(den),n=BigInt(N),k=BigInt(l),x=(j)=>a**j*b**(n-j);
  const expanded=3n*(x(0n)+x(n))-4n*(x(k)+x(n-k))+(x(2n*k)+x(n-2n*k));
  const A=a**k,B=b**k,C=a**(n-2n*k),D=b**(n-2n*k);
  eq(expanded,(B-A)*(3n*B-A)*(D-C)+4n*(B-A)**2n*C);
  eq(expanded>=0n,true);
  // Show the claimed upper bound with coefficient 7/2 in original units.
  const min=b<n*(b-a)?b:n*(b-a);
  eq(expanded*b<=7n*(B-A)*min*b**(n-k),true);
 }
}
// Check the exact one-endpoint and two-endpoint quadratic Gaussian budgets.
// r is the one-step linear eigenvalue; quadratic frequency has eigenvalue r².
for(let den=2;den<=45;den++)for(let num=0;num<=den;num++){
 const a=BigInt(num),b=BigInt(den),A=a*a,B=b*b;
 const sN=B-A,sD=B+A;
 const qV=2n*sN*sD-sN*sN;
 eq(qV>=(B-A)*sD,true); // qV compares with 1-r² after clearing same factors
 eq(qV<=2n*(B-A)*sD,true);
 // Exact ratio to 1-r² lies in [1,2] (and tends to 1 at zero frequency).
 eq(qV*B>=(B-A)*sD*sD,true);
 eq(qV*B<=2n*(B-A)*sD*sD,true);
}
console.log(checks+" exact assertions");
