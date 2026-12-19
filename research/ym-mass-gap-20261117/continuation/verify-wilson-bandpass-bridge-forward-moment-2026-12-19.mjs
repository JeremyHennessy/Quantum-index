// Integer checks: two-state periodic transfer and complete short bridge paths.
const plus=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const scale=(A,c)=>A.map(r=>r.map(x=>x*c));
const mul=(A,B)=>A.map(r=>B[0].map((_,j)=>r[0]*B[0][j]+r[1]*B[1][j]));
const sq=A=>A.flat().reduce((s,e)=>s+e*e,0n);
let n=0;const ck=(t,m)=>{if(!t)throw Error(m);n++};
const cs=[1n,-3n,3n,-1n];
for(let L=7;L<=35;L++)for(let k=1;5*k+2<=L;k++)for(let a=2n;a<=9n;a++)for(let b=1n;b<a;b++){
 const T=[[a,b],[b,a]],D=[[2n,0n],[0n,-3n]],J=mul(mul(T,D),T);
 const Q=[[[1n,0n],[0n,1n]]];for(let i=1;i<=L;i++)Q.push(mul(Q[i-1],T));
 const ell=L-2;
 let C=[[0n,0n],[0n,0n]];
 for(let j=0;j<4;j++){
  const x=k*(1+j), S=mul(mul(Q[x],J),Q[ell-x]), U=mul(mul(Q[ell-x],J),Q[x]);
  C=plus(C,scale(plus(S,scale(U,-1n)),cs[j]));
 }
 ck(C[0][0]===0n&&C[1][1]===0n&&C[0][1]===-C[1][0],'antisym');
 const r=a+b,v=a-b,beta=ell-4*k,K=BigInt(k),B=BigInt(beta);
 const W=r**BigInt(ell-k)*v**K+r**BigInt(ell-beta)*v**B;
 const t=(r**K-v**K)**3n*W;
 ck(4n*sq(C)===2n*(5n*r*v)**2n*(t/r**(3n*K))**2n,'forward squared');
 ck(t%r**(3n*K)===0n,'cleared denominators');
 if(L<=9&&a<=3n){
  const E=[[0n,0n],[0n,0n]];
  for(let mask=0;mask<2**(L+1);mask++){
   const z=Array.from({length:L+1},(_,i)=>(mask>>i)&1);
   let p=1n;for(let j=0;j<L;j++)p*=T[z[j]][z[j+1]];
   let delta=0n;for(let j=0;j<4;j++){const x=k*(1+j);delta+=cs[j]*(D[z[x+1]][z[x+1]]-D[z[L-x-1]][z[L-x-1]])}
   E[z[0]][z[L]]+=p*delta;
  }
  ck(E.flat().every((x,i)=>x===C.flat()[i]),'enumerated native bridge score');
 }
}
console.log(n+" exact assertions");
