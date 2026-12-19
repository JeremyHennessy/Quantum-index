let checks=0;
const eq=(a,b)=>{if(a!==b)throw Error(String(a)+" != "+String(b));checks++};
for(let B=2n;B<=41n;B++)for(let A=0n;A<B;A++){
 // Row sums of T^L(x,y)^2 in unnormalized Hadamard kernel, then (I-K) gap.
 const diag=(B+A)**2n,off=(B-A)**2n,row=diag+off,Z=2n*row;
 for(let c=1n;c<=7n;c++){
  // C/T^L: values ±cB/(B-A). E, q² and the inverse form are compared by cross multiplication.
  const Snum=c*B,Sden=B-A;
  const eNum=2n*off*Snum*Snum,eDen=Z*Sden*Sden;
  const qNum=off*off*Snum*Snum,qDen=row*row*Sden*Sden;
  eq(2n*qNum*eDen*(B*B+A*A), eNum*qDen*(B-A)**2n);
  eq(2n*qNum*eDen*row,eNum*qDen*2n*off);
  eq(qNum*eDen<=eNum*qDen/2n,true);
 }
}
// Construct the full paired sum independently, including arbitrary warm energies.
// Use H/2 Hadamard eigenvectors; entries of transformed C and T are 4 times physical.
const I=[0,1,2,3],H=[[1n,1n,1n,1n],[1n,-1n,1n,-1n],[1n,1n,-1n,-1n],[1n,-1n,-1n,1n]];
const conjugate=A=>I.map(i=>I.map(j=>I.reduce((s,a)=>s+I.reduce((q,b)=>q+H[i][a]*A[a][b]*H[j][b],0n),0n)));
for(let k=1n;k<=100n;k++){
 const t=[15n,6n+k%3n,2n,k%2n+1n];
 const C=I.map(a=>I.map(b=>BigInt(b-a)*(1n+(BigInt(a+b)+k)%17n)));
 const F=I.map(a=>k+BigInt(a*a+2));
 const K=conjugate(I.map(a=>I.map(b=>a===b?t[a]:0n)));
 const N=conjugate(C);
 const lhs=I.reduce((s,i)=>s+I.reduce((u,j)=>u+N[i][j]*K[i][j]*F[i],0n),0n);
 let rhs=0n,E=0n,sumF=0n,lossScaled=0n,gradient=0n;
 const pairs=I.flatMap(a=>I.filter(b=>b>a).map(b=>[a,b]));
 const D=pairs.reduce((s,[a,b])=>s*(t[a]**2n+t[b]**2n),1n);
 const M=conjugate(I.map(a=>I.map(b=>a===b?F[a]:0n)));
 for(const [a,b] of pairs){
  const delta=t[b]-t[a],den=t[a]**2n+t[b]**2n;
  rhs+=C[a][b]*delta*M[a][b];
  E+=C[a][b]**2n;
  sumF+=den*M[a][b]**2n;
  gradient+=delta**2n*M[a][b]**2n;
  lossScaled+=C[a][b]**2n*delta**2n*(D/den);
 }
 eq(lhs,4n*rhs);
 eq(rhs*rhs*D<=lossScaled*sumF,true);
 eq(rhs*rhs<=E*gradient,true);
}
console.log(checks+" exact rational assertions");
