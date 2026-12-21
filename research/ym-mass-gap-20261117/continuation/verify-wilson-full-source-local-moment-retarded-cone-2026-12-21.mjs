import assert from 'node:assert/strict';
const mv=(A,v)=>A.map(r=>r.reduce((s,x,k)=>s+x*v[k],0n));
const prod=(A,B)=>A.map(r=>r.map((_,j)=>r.reduce((s,x,k)=>s+x*B[k][j],0n)));
const minus=(A,B)=>A.map((r,i)=>r.map((v,j)=>v-B[i][j]));
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
const d=3;let checks=0;const ok=x=>{assert.ok(x);checks++};
const M=n=>{const x=Array.from({length:d},()=>Array(d).fill(0n));let k=0;for(let i=0;i<d;i++)for(let j=i;j<d;j++){let v=BigInt((n*(k+17)+k*k*37+Math.floor(n/3))%31-15);x[i][j]=v;x[j][i]=v;k++}return x};
for(let j=1;j<=96;j++)for(let k=1;k<=65;k++){
 const D=M(j),F=M(k+103),V=[BigInt(j%7-3),1n,BigInt(k%9-4)];
 const D2=prod(D,D),F2=prod(F,F),K=minus(prod(D,F),prod(F,D)),DV=mv(D,V),FV=mv(F,V);
 const FDV=mv(F,DV), DFV=mv(D,FV), KV=mv(K,V);
 ok(dot(FDV,FDV)+dot(DFV,DFV)===2n*dot(mv(D2,V),mv(F2,V))-2n*dot(DV,mv(K,FV))+dot(KV,KV));
 const L=minus(prod(D2,F2),prod(F2,D2)),CK=prod(prod(D,K),F),DK=prod(prod(D,F),K),KD=prod(prod(K,F),D),FK=prod(prod(F,K),D);
 for(let i=0;i<d;i++)for(let t=0;t<d;t++)ok(L[i][t]===CK[i][t]+DK[i][t]+KD[i][t]+FK[i][t]);
}
console.log({checks});
