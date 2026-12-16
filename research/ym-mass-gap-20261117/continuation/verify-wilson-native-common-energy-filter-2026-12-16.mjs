import assert from "node:assert/strict";
const add=(p,q)=>Array.from({length:Math.max(p.length,q.length)},(_,i)=>(p[i]??0n)+(q[i]??0n));
const scale=(p,s)=>p.map(x=>s*x);
const mul=(p,q)=>p.reduce((a,v,i)=>add(a,[...Array(i).fill(0n),...scale(q,v)]),[]);
const abs=x=>x<0n?-x:x;
const ev=(p,x)=>p.reduceRight((v,c)=>v*x+c,0n);
const cheb=(n,x)=>{let p=[1n],q=x;for(let i=2;i<=n;i++)[p,q]=[q,add(scale(mul(x,q),2n),scale(p,-1n))];return n===0?p:q;};
let checks=0, edges=0;
for(let n=1;n<=12;n++)for(let reciprocal=2;reciprocal<=11;reciprocal++){
 const d=BigInt(reciprocal),p=cheb(n,[-1n,2n*d]),f=mul(p,p),Z=ev(f,1n), c=ev(f,-1n);
 assert.equal(f.reduce((a,x)=>a+abs(x),0n),c);
 assert.equal(f.every((x,i)=>x*(i%2?-1n:1n)>0n),true);
 const dbl=cheb(2*n,[-1n,2n*d]);
 assert.deepEqual(scale(f,2n),add(dbl,[1n]));
 // Literal native trace check: diagonal T with eigenvalues proportional to tau.
 // Use uncalibrated integer trial eigenvalues divided by 12 and period length B+m.
 for(const tau of [[12n,4n,3n],[12n,9n,1n],[12n,12n,4n],[12n,8n,7n]]){
   const A=[[2n,3n,-1n],[3n,0n,2n],[-1n,2n,1n]];
   // stride one, raw native powers N-j-1 + j-1 = N-2, N=7, j=2.
   const d=12n;
   const lhs=f.reduce((sum,fm,m)=>{
     let tr=0n;
     for(let i=0;i<3;i++)for(let j=0;j<3;j++)tr+=tau[i]**BigInt(4+m)*tau[j]*A[j][i]*A[i][j];
     return sum+fm*d**BigInt(f.length-1-m)*tr;
   },0n);
   let rhs=0n;
   for(let i=0;i<3;i++){
     const cf=f.reduce((z,fm,m)=>z+fm*tau[i]**BigInt(m)*d**BigInt(f.length-1-m),0n);
     rhs+=cf*tau[i]**4n*tau.reduce((sum,v,j)=>sum+v*A[j][i]**2n,0n);
   }
   assert.equal(lhs,rhs);checks++;
 }
 edges++;
}
console.log(JSON.stringify({coefficientAndDoubleAngle:edges, exactNativeSignedTrace:checks}));
