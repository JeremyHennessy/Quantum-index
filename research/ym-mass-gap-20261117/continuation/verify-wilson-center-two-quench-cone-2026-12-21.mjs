import assert from "node:assert/strict";
function witness(n,a,g){
 const d=1<<n,zero=()=>Array.from({length:d},()=>Array(d).fill(0n));
 const diag=k=>{const m=zero();for(let i=0;i<d;i++)m[i][i]=(i&(1<<k))?-1n:1n;return m};
 const xx=(k,l)=>{const m=zero();for(let i=0;i<d;i++)m[i][i^(1<<k)^(1<<l)]=1n;return m};
 const H=zero(),sum=(A,B,c)=>A.forEach((r,i)=>r.forEach((v,j)=>{A[i][j]+=c*B[i][j]}));
 for(let k=0;k<n;k++){sum(H,diag(k),BigInt(a));if(k<n-1)sum(H,xx(k,k+1),BigInt(g))}
 const D=(A,B)=>{const C=zero();for(let i=0;i<d;i++)for(let k=0;k<d;k++)if(A[i][k]||B[i][k])for(let j=0;j<d;j++)if(A[k][j]||B[k][j])C[i][j]+=A[i][k]*B[k][j]-B[i][k]*A[k][j];return C};
 const notZero=A=>A.some(r=>r.some(v=>v!==0n));
 const first=(A,B)=>{for(let k=0;k<2*n+3;k++){if(notZero(D(A,B)))return k;A=D(H,A)}throw Error("first not found")};
 const U=diag(0),Z=diag(n-1),V=xx(0,1),W=xx(n-2,n-1);
 const b=[first(V,W),first(U,W),first(U,Z)];
 assert.deepEqual(b,[2*n-5,2*n-4,2*n-3]);
 return [n,a,g,...b];
}
console.log(Array.from({length:3},(_,i)=>i+3).flatMap(n=>[1,2].flatMap(a=>[1,3].map(g=>witness(n,a,g)))));
