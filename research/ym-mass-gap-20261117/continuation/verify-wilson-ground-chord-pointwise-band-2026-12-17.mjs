// Exact tests of the finite-chord Schur debit (integer-scaled rational inputs).
let checks=0;const ok=b=>{if(!b)throw Error("assertion "+checks);checks++};
for(let j=2n;j<=80n;j++)for(let u=2n;u<=30n;u++){
 // With c=(u²+1)/(2u), s=(u²−1)/(2u), d=s/j,
 // common denominator 2uj: (cn,sn,dn,Ln) below and L=2c eps.
 const cn=(u*u+1n)*j,sn=(u*u-1n)*j,dn=u*u-1n,Ln=(u*u-1n)*(j*j-1n);
 ok(cn*cn-sn*sn===4n*u*u*j*j);
 ok(dn*(dn+Ln)===sn*sn);
 for(const V of [1n,2n,7n,101n]){
  const D=V*dn;
  ok(D*(D+Ln)-V*sn*sn===V*(V-1n)*dn*dn);
  ok(D*(D+Ln)>=V*sn*sn);
 }
}
// Finite family of form blocks. Pairing under J cancels every excited-excited
// entry of the signed perturbation, including non-diagonal ones.
for(let k=1n;k<=140n;k++){
 const E=[0n,k,2n*k,5n*k],A=E.map((_,i)=>E.map((_,j)=>BigInt((i+j+1)*(i*j+2))-k));
 const J=[1n,-1n,-1n,-1n],c=5n,s=4n,D=9n;
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const x=(i===j?c*E[i]+D:0n)+s*A[i][j];
  const y=(i===j?c*E[i]+D:0n)-s*A[i][j];
  const rhs=(i===j?2n*(c*E[i]+D):0n)+(J[i]!==J[j]?2n*s*A[i][j]:0n);
  ok(x+J[i]*J[j]*y===rhs);
 }
}
console.log(checks+" exact assertions");
