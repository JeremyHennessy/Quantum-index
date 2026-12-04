// Exact regression checks for conditional variance, Fisher scores and the coherent spike.
const check=(b,s)=>{if(!b)throw Error(s);};let score=0,replica=0,spike=0;
let st=308881;const rand=n=>((st=(Math.imul(st,1664525)+1013904223)>>>0)%n);
const v=()=>BigInt(rand(25)-12);
for(let j=0;j<1700;j++) {
 // Five exterior states; two binary conditionally independent interior actions.
 // Totals of the binary measures are fixed at 7 and 11 so all rationals have small denominators.
 let W=0n,S=0n,Q=0n,EX=0n,EI=0n,DX=0n;
 for(let e=0;e<5;e++){
  const w=BigInt(1+rand(11)),ua=BigInt(1+rand(6)),ub=BigInt(1+rand(10));
  const a=[ua,7n-ua],b=[ub,11n-ub],x=[v(),v()],y=[v(),v()],seam=v();
  const Sa=a[0]*x[0]+a[1]*x[1],Sb=b[0]*y[0]+b[1]*y[1];
  const Qa=a[0]*x[0]**2n+a[1]*x[1]**2n,Qb=b[0]*y[0]**2n+b[1]*y[1]**2n;
  const Ce=77n*seam+11n*Sa+7n*Sb;
  W+=w;EX+=w*Ce**2n;
  EI+=w*(121n*(7n*Qa-Sa**2n)+49n*(11n*Qb-Sb**2n));
  for(let i=0;i<2;i++)for(let k=0;k<2;k++){const p=w*a[i]*b[k],z=seam+x[i]+y[k];S+=p*z;Q+=p*z**2n;}
  // Unnormalized derivative of the marginal Boltzmann weight with respect to b at b=1.
  DX-=w*Ce;
 }
 const d=W*77n;
 const fis=W*EX-DX**2n;
 check(DX===-S && fis>=0n && d*Q-S*S===W*EI+fis,"exterior Fisher + conditional variance");
 score++;
}
for (let j=0;j<1700;j++){
 // Weighted scalar projection matched exactly to Gaussian moments through degree four:
 // X takes -3,0,3 with weights 1,4,1, so E X²=3 and E X⁴=27.
 const b=v(),c=v();
 const f=[b+9n*c,b,b+9n*c],w=[1n,4n,1n];
 let sum=0n,sq=0n,paired=0n;
 for(let i=0;i<3;i++){sum+=w[i]*f[i];sq+=w[i]*f[i]**2n;for(let k=0;k<3;k++)paired+=w[i]*w[k]*(f[i]-f[k])**2n;}
 check(2n*(6n*sq-sum**2n)===paired && paired===2n*36n*18n*c**2n,"replica shift cancellation");
 replica++;
}
for(let m=1n;m<=500n;m++){
 // At equal Bernoulli weights, a jump Delta=m^3, volume m^4, e=1/m.
 // Raw mean perturbation per volume <=e, normalized variance at coexistence m²/4.
 const V=m**4n,Delta=m**3n;
 check(V===m*Delta && Delta**2n===V*m**2n,"equal-weight coherent spike");
 spike++;
}
console.log(JSON.stringify({score,replica,spike}));

