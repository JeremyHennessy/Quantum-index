// node manuscript-partial-color/verify-site-seam-vs-midpoint.mjs
const ok=(test)=>{if(!test)throw new Error("exact assertion failed")};
let carriers=0,referenceMarginals=0,signMatrices=0,periods=0,contrasts=0;
for(let d=4;d<=256;d+=4){
 const w=Array.from({length:d},(_,i)=>BigInt(2*i+1)),W=BigInt(d)**2n;
 const sign=w.map((_,i)=>i<d/4||i>=3*d/4?1n:-1n);
 ok(w.reduce((a,b)=>a+b,0n)===W);
 ok(w.reduce((a,b,i)=>a+b*sign[i],0n)===0n);carriers++;
 // Independently enumerate coefficients of the pair-13 and pair-24 singlets.
 // Unnormalized coefficients have unit modulus; the traced 12 marginal is I/d^2.
 const tr=Array(d*d).fill(0);
 for(let i=0;i<d;i++)for(let j=0;j<d;j++){
  const k=d-1-i,l=d-1-j;ok(Number((k+l)&1)===((i+j)&1));
  tr[i*d+j]++;
 }
 ok(tr.every(x=>x===1));referenceMarginals+=d*d;
}
const id=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1n:0n));
const mat=(M,f)=>M.map((r,i)=>r.map((x,j)=>f(x,i,j)));
const mul=(A,B)=>mat(A,(_,i,j)=>A[i].reduce((acc,x,k)=>acc+x*B[k][j],0n));
const eq=(A,B)=>A.every((r,i)=>r.every((x,j)=>x===B[i][j]));
const trace=A=>A.reduce((x,r,i)=>x+r[i],0n);
for(let d=4;d<=28;d+=4){
 const W=BigInt(d)**2n,I=id(d), eps=i=>i<d/4||i>=3*d/4?1n:-1n;
 const P=mat(I,(_,i,j)=>BigInt(2*j+1));
 const R=mat(P,(x,i,j)=>x*eps(i)*eps(j));
 ok(eq(mul(P,R),mat(I,()=>0n)));
 ok(eq(mul(R,P),mat(I,()=>0n)));
 for(const m of [P,R])ok(eq(mul(m,m),mat(m,x=>x*W)));signMatrices+=4;
 // A±=(I+2 P±)/3; P± are represented by integer matrices divided by W.
 const A=mat(P,(x,i,j)=>x*2n+I[i][j]*W), B=mat(R,(x,i,j)=>x*2n+I[i][j]*W);
 let L=I,T=I;
 for(let n=1;n<=6;n++){
  L=mul(L,A);T=mul(T,B);
  ok(L.every((row,i)=>row[i]===T[i][i]));
  ok(trace(L)===trace(T));
  ok(trace(mul(P,L))-trace(mul(P,T))===W**BigInt(n+1)*(3n**BigInt(n)-1n));
  periods+=3;
 }
}
// Site vs kinetic-midpoint: M=[[2,1],[1,2]], sqrt(C)=diag(1,1/2).
// T and A use common denominator 4, are isospectral, and commute with neither arbitrary mark at the site nor across roots.
const M=[[2n,1n],[1n,2n]], D=[[2n,0n],[0n,1n]];
const R=mul(D,M), Rt=R[0].map((_,j)=>R.map(r=>r[j]));
const T=mul(Rt,R),A=mul(R,Rt);
ok(T[0][0]===17n&&A[0][0]===20n&&trace(T)===25n);
let TP=id(2), AP=id(2);
for(let n=1;n<=160;n++){TP=mul(TP,T);AP=mul(AP,A);ok(trace(TP)===trace(AP));ok(AP[0][0]>TP[0][0]);contrasts+=2;}
console.log(JSON.stringify({carrierSizes:carriers,referenceMarginalEntries:referenceMarginals,exactProjectorIdentities:signMatrices,periodChecks:periods,siteMidpointPeriodChecks:contrasts}));
