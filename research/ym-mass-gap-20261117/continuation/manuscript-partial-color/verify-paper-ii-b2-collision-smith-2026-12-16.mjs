import assert from 'node:assert/strict';
let checks=0,minorCount=0;
function eq(a,b){assert.equal(a,b);checks++}
const rr=(a,b)=>Array.from({length:Math.max(0,b-a+1)},(_,i)=>i+a);
function* sets(list,k,i=0,chosen=[]){
 if(k===0){yield chosen;return}
 for(let j=i;j<=list.length-k;j++)yield*sets(list,k-1,j+1,[...chosen,list[j]]);
}
function bin(n,k){if(k<0||k>n)return 0n;let z=1n;for(let a=1;a<=k;a++)z=z*BigInt(n-a+1)/BigInt(a);return z}
function det(M){
 const A=M.map(row=>row.slice());let den=1n,sign=1n,n=A.length;
 for(let k=0;k<n-1;k++){
  let i=k;while(i<n&&A[i][k]===0n)i++;
  if(i===n)return 0n;
  if(i!==k){[A[i],A[k]]=[A[k],A[i]];sign=-sign}
  let p=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++){
   const d=A[i][j]*p-A[i][k]*A[k][j];if(d%den!==0n)throw Error("inexact Bareiss division");A[i][j]=d/den;
  }den=p;
 }return sign*A[n-1][n-1];
}
const sum=x=>x.reduce((a,b)=>a+b,0);
for(let n=1;n<=15;n++)for(let a=1;a<=n;a++)for(let b=1;b<=Math.min(a,n+1-a);b++){
 const cols=rr(0,b-1),rows=rr(a,n);
 let last=0;
 for(let h=1;h<=b;h++){
  let best=Infinity;
  for(const ii of sets(rows,h))for(const jj of sets(cols,h)){
   const val=sum(ii)-sum(jj);
   const D=det(ii.map(i=>jj.map(j=>bin(n-j,i-j))));
   minorCount++;
   if(D!==0n)best=Math.min(best,val);
  }
  eq(best,h*(a-b+h));eq(best-last,a-b+2*h-1);last=best;
 }
 eq(last,b*a);
}
console.log(JSON.stringify({checks,minorCount}));