import assert from 'node:assert/strict';
let checks=0;
for(let r=2;r<=64;r++){
 const rank=r-1, positive=r*(r-1)/2, dim=r*r-1;
 assert.equal(rank+2*positive,dim);checks++;
 for(const L of [6,12,30])for(const N of [6,20,80]){
   const V=L**3*N;
   assert.equal((3*V+1)-3*L**3*(N-1),3*L**3+1);checks++;
 }
}
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0);
const power=(A,n)=>{let p=A;for(let i=1;i<n;i++)p=mul(p,A);return p;};
for(let i=1;i<=40;i++)for(let n=2;n<=16;n++){
 const s=i/80,Q=[[1,s],[s,1]],A=mul(Q,Q),D=[[1,0],[0,0]];
 const DAD=mul(mul(D,A),D),QDQ=mul(mul(Q,D),Q);
 assert.ok(Math.abs(trace(power(DAD,n))-trace(power(QDQ,n)))<1e-8);checks++;
}
console.log(checks);
