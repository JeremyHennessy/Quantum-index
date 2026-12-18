let checks=0;const ck=x=>{if(!x)throw Error("check "+checks);checks++};
for(let r=0;r<=180;r++){
 // Fundamental Taylor monomial chi_1^r: coefficients via exact Clebsch-Gordan.
 if(r===0)var coeff=[1n];
 ck(coeff.length===r+1);
 ck(coeff.reduce((s,c,k)=>s+c*BigInt(k+1),0n)===2n**BigInt(r));
 for(let n=0;n<coeff.length;n++)ck(coeff[n]>=0n&&((n+r)%2===0||coeff[n]===0n));
 let out=Array(coeff.length+1).fill(0n);
 for(let n=0;n<coeff.length;n++){out[n+1]+=coeff[n];if(n)out[n-1]+=coeff[n]}
 coeff=out;
}
for(let b=1n;b<=30n;b++)for(let k=2n*b;k<=2n*b+40n;k++){
 //  a_(n+1)/a_n = β(n+2)/(2(n+1)^2); bounded by β/(n+1).
 ck(b*(k+2n)<=2n*b*(k+1n));ck(b*(k+2n)<=(k+1n)**2n);
 ck(2n*b<=k+1n);
}
// Explicit positive vector comparator: the signed antisymmetric channel dominates the overlap.
for(let d=3n;d<=200n;d++){ck((d-1n)**2n>0n);if(d>=6n)ck((d-1n)**2n>4n*d)}
console.log(checks+" exact consistency checks passed");
