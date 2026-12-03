import assert from 'node:assert/strict';
let cancels=0,orient=0,selection=0;
for(let M=2;M<=11;M++)for(let k=0;k<10;k++){
 const mat=Array.from({length:M},(_,a)=>Array.from({length:M},(_,b)=>a===b?1+.1*a:((a*17+b*5+k)%15-7)/4));
 const A=Array.from({length:M},(_,i)=>((i*11+k)%23-10)/50);
 const B=Array.from({length:M},(_,i)=>((i*17+k)%29-13)/40);
 const s=.4/Math.sqrt(M);let score=0,zp=0,zm=0,max=0;
 for(let bits=0;bits<1<<M;bits++){
   const eps=A.map((_,i)=>(bits>>i)&1?-1:1);
   score+=eps.reduce((z,ea,i)=>z+eps.reduce((w,eb,j)=>w+ea*eb*mat[i][j],0),0);
   const plus=Math.exp(s*eps.reduce((z,e,i)=>z+e*(A[i]+B[i]),0));
   const minus=Math.exp(s*eps.reduce((z,e,i)=>z+e*(A[i]-B[i]),0));
   zp+=plus;zm+=minus;max=Math.max(max,plus/minus);
 }
 const tr=mat.reduce((v,row,i)=>v+row[i],0);
 assert(Math.abs(score/(1<<M)-tr)<1e-11);cancels++;
 const cp=A.reduce((v,a,i)=>v*Math.cosh(s*(a+B[i])),1),cm=A.reduce((v,a,i)=>v*Math.cosh(s*(a-B[i])),1);
 assert(Math.abs(zp/(1<<M)-cp)<1e-12&&Math.abs(zm/(1<<M)-cm)<1e-12);orient++;
 assert(max+1e-12>=zp/zm);selection++;
}
console.log({mixedDiagonalChecks:cancels,exactCoshChecks:orient,deterministicChoiceChecks:selection});
