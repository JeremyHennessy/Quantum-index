import assert from 'node:assert/strict';
const A=[[9n,2n,1n,1n],[2n,7n,2n,1n],[1n,2n,6n,2n],[1n,1n,2n,5n]];
const I=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>BigInt(i===j)));
const mat=(f)=>I.map((row,i)=>row.map((_,j)=>f(i,j)));
const mul=(a,b)=>mat((i,j)=>a[i].reduce((s,x,k)=>s+x*b[k][j],0n));
const sc=(x,b)=>mat((i,j)=>x*b[i][j]);
const add=(a,b)=>mat((i,j)=>a[i][j]+b[i][j]);
function pow(a,n){
 let v=I;for(;n;n>>=1,a=mul(a,a))if(n&1)v=mul(v,a);return v;
}
const tr=(A)=>A.reduce((s,r,i)=>s+r[i],0n);
const ap=Array.from({length:41},(_,i)=>pow(A,i));
const same=(P,r,s,k)=>tr(pow(mul(mul(mul(P,ap[r]),P),ap[s]),k));
const p1=mat((i,j)=>BigInt(i===j&&i!==3));
const p2=mat((i,j)=>BigInt(i===j&&(i===0||i===2)));
const p3=mat((i,j)=>BigInt(i===j&&(i===1||i===3)));
let sorted=0, balancedEven=0, oddNearest=0, cyclic=0;
for(const P of [p1,p2,p3,I]){
 for(let n=2;n<=32;n++){
  for(let k=1;k<=5;k++){
   const m=Math.floor(n/2);let w=same(P,m,n-m,k);
   for(let r=m;r>=1;r--){
    const x=same(P,r,n-r,k);assert(x>=w&&x>0n);sorted++;
    assert.equal(x,same(P,n-r,r,k));cyclic++;
    w=x;
   }
   if(n%2===0){assert.equal(same(P,m,m,k),tr(pow(mul(P,ap[m]),2*k)));balancedEven++;}
   else{assert.equal(same(P,m,m+1,k),same(P,m+1,m,k));oddNearest++;}
  }
 }
}
// Integer common scaling D0 cancels between interpolation times, including identity factors.
const N=24,D0=24n;
const q=mat((i,j)=>i<=1&&j<=1?1n:i===j&&i===2?2n:0n); // Q scaled by 2
const r=mat((i,j)=>i>=2&&j>=2?1n:i===j&&i===1?2n:0n); // another fixed PSD projection scaled by 2
const P=sc(2n,p1),Q=q;
const smallP=sc(2n,mat((i,j)=>BigInt(i===0&&j===0)));
const smallQ=mat((i,j)=>BigInt(i===2&&j===2)*2n);
const H={1:q,23:q,2:r,22:r,5:q,19:q,10:r,14:r};
function letat(t,alpha,beta){
 if(t===0)return add(sc(alpha,P),sc(12n-alpha,smallP));
 if(t===12)return add(sc(beta,Q),sc(12n-beta,smallQ));
 return H[t]?sc(12n,H[t]):sc(D0,I);
}
function word(a,b){
 let X=I;
 for(let i=0;i<N;i++)X=mul(X,mul(letat(i,a,b),A));
 return tr(X);
}
let reflectionDerivative=0;
for(let i=0n;i<=12n;i++)for(let j=0n;j<=12n;j++){
 const x=word(i,j);assert(x>0n);
 if(i<12n){assert(word(i+1n,j)>=x);reflectionDerivative++;}
 if(j<12n){assert(word(i,j+1n)>=x);reflectionDerivative++;}
}
console.log(JSON.stringify({alternatingOrderedComparisons:sorted,adjointPairs:cyclic,evenExactBalance:balancedEven,oddNearestIntegerOnly:oddNearest,irregularFixedWitnessMonotonicComparisons:reflectionDerivative}));
