// Exact two-state analogue of alternating slab dissemination; no Wilson data.
const tr=A=>A[0][0]+A[1][1], I=[[1n,0n],[0n,1n]];
const mul=(A,B)=>Array.from({length:2},(_,i)=>Array.from({length:2},(_,j)=>A[i][0]*B[0][j]+A[i][1]*B[1][j]));
const adj=A=>[[A[0][0],A[1][0]],[A[0][1],A[1][1]]];
function power(A,n){let X=I;for(let i=0;i<n;i++)X=mul(X,A);return X;}
let z=6401;const sample=()=>BigInt(1+((z=(Math.imul(z,1664525)+1013904223)>>>0)%9));
let checks=0;
for(const q of [2,4,6,10,14,18])for(let i=0;i<64;i++){
 const arr=Array.from({length:q},()=>[[sample(),sample()],[sample(),sample()]]);
 const lhs=tr(arr.reduce(mul,I))**BigInt(q);
 const rhs=arr.reduce((a,A)=>a*tr(power(mul(A,adj(A)),q/2)),1n);
 if(lhs>rhs)throw Error("slab inequality");
 checks++;
}
console.log({checks,evenCounts:[2,4,6,10,14,18]});
