import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
const bit=(i,j)=>(i>>j)&1, range=n=>Array.from({length:n},(_,i)=>i);
// Exact product-vacuum conditional maps, including disjoint-supported commutation.
const compress=(M,n,S)=>M.map((row,i)=>row.map((_,j)=>S.every(k=>bit(i,k)===bit(j,k))?M[i&S.reduce((a,k)=>a&~(1<<k),(1<<n)-1)][j&S.reduce((a,k)=>a&~(1<<k),(1<<n)-1)]:0n));
const prod=(A,B)=>A.map((row,i)=>row.map((_,j)=>row.reduce((p,x,k)=>p+x*B[k][j],0n)));
for(let n=2;n<=4;n++)for(let seed=1;seed<=23;seed++){
 const d=1<<n,M=range(d).map(i=>range(d).map(j=>i*j?BigInt(((i+j)*seed+i*j)%7-3):0n));
 for(let r=0;r<=n;r++){
  let S=range(n).slice(r),F=compress(M,n,S),inmask=(1<<r)-1;
  for(let i=0;i<d;i++)for(let j=0;j<d;j++)if((i&inmask)===0||(j&inmask)===0)ok(F[i][j]===0n);
  if(r===n)ok(F.every((row,i)=>row.every((v,j)=>v===M[i][j])));
 }
 const A=compress(M,n,range(n).slice(1)),B=compress(M,n,[0]);
 const AB=prod(A,B),BA=prod(B,A);ok(AB.every((row,i)=>row.every((v,j)=>v===BA[i][j])));
}
// Dyadic norm envelopes and tail absorption for a 3D cone.
for(let R=1;R<=100;R++)for(let p=7;p<=12;p++){
 let sum=0,tail=0;
 for(let j=1;j<22;j++){
  const r=2**j*R;
  tail+=(r+1)**(1.5-p);
  sum+=(r+1)**(4.5-p);
 }
 ok(tail<=2*(1+R)**(1.5-p));
 ok(sum<=2*(1+R)**3);
}
for(let B=1;B<=90;B++)for(let gEta=0;gEta<24;gEta++){
 const N=64*(1+B),ratio=(1+N+gEta)/(1+gEta);
 ok(3*Math.log(ratio)-N/2+6*B<0);
}
console.log(JSON.stringify({checks}));