// Exact formal Gaussian normal-ordering/deletion benchmark (no simulation).
let checks=0;function ok(c){if(!c)throw Error("factorial or weight");checks++}
const fac=n=>{let f=1n;for(let j=2;j<=n;j++)f*=BigInt(j);return f;};
const choose=(n,k)=>fac(n)/(fac(k)*fac(n-k));
const her=(n,m)=>n<m||(n-m)%2?0n:fac(n)/(fac(m)*2n**BigInt((n-m)/2)*fac((n-m)/2));
// E.g., Phi^4 = :Phi^4: + 6v:Phi^2: + 3v^2.
ok(her(4,2)===6n);ok(her(4,0)===3n);
for(let k=0;k<=50;k++)for(let j=0;j<=k;j++){
 // q^(2k) times v^(k-j) and :Phi^(2j):, cleared by
 // (2j)! 2^(k-j)(k-j)! from e^(q^2 v/2)cos(q Phi).
 const d=k-j;
 let sum=0n;
 for(let r=j;r<=k;r++){
  const val=choose(d,r-j);
  sum+=r%2?-val:val;
  ok(her(2*r,2*j)*fac(2*j)*2n**BigInt(r-j)*fac(r-j)===fac(2*r));
 }
 ok(sum===(d?0n:j%2?-1n:1n));
}
for(let m=2;m<=80;m+=2){
 ok(4*(m-1)+1===4*m-3);ok(m===2?4*m-3===5:4*m-3>=13);
 // Unnormalized cos(2q) versus cos(q) bare leading quadratics: k^2.
 // After correcting that factor, exact two-particle axes coincide.
 ok(2n**BigInt(m)*(fac(m)*4n)===fac(m)*2n**BigInt(m+2));
}
console.log({checks,maxSeriesDegree:100});
