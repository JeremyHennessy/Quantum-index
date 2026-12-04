// Exact arithmetic checks for the seam clock bound. Not a Wilson simulation.
import assert from "node:assert/strict";
const pow=(a,n)=>a**BigInt(n);
const choose=(n,k)=>{let c=1n;for(let i=1;i<=k;i++)c=c*BigInt(n-i+1)/BigInt(i);return c;};
let checks=0;
for(let n=1;n<=9;n++)for(const [u,v] of [[1n,2n],[2n,3n],[3n,4n]])for(let q=1;q<=5;q++){
 // A stationary sign chain with correlation u/v. Its even products have
 // exactly the sorted parity-gap expression. Evaluate both sides independently.
 const d=2n*pow(2n*v,n-1), k=2*q;
 let lhs=0n, rhs=0n;
 for(let mask=0;mask<(1<<n);mask++){
   let wt=1n, s=0;
   for(let i=0;i<n;i++){s+=(mask>>i)&1?1:-1;if(i)wt*=((mask>>i)&1)===((mask>>(i-1))&1)?v+u:v-u;}
   lhs+=wt*pow(BigInt(s),k);
 }
 const fact=(i)=>{let f=1n;for(let x=2;x<=i;x++)f*=BigInt(x);return f;};
 function visit(idx,gap){
   if(idx.length===k){
     let mult=fact(k), start=0;
     for(let i=1;i<=k;i++)if(i===k||idx[i]!==idx[start]){mult/=fact(i-start);start=i;}
     rhs+=mult*pow(u,gap)*pow(v,n-1-gap);
     return;
   }
   for(let t=idx.at(-1)??0;t<n;t++)visit([...idx,t],gap+(idx.length%2?t-idx.at(-1):0));
 }
 visit([],0);
 assert.equal(lhs,rhs*2n*pow(2n,n-1));checks++;
 // Upper certificate: overcount starts as multisets and extend all gaps.
 assert(rhs*pow(v-u,q)<=fact(k)*choose(n+q-1,q)*pow(v,n-1+q));checks++;
}
// Explicit four-matching check for even periodic transverse seam sizes.
for(let m=4;m<=30;m+=2)for(let n=4;n<=30;n+=2){
 let seen=Array.from({length:4},()=>new Set());
 for(let i=0;i<m;i++)for(let j=0;j<n;j++)for(const [di,dj,c] of [[1,0,i%2],[0,1,2+j%2]]){
   for(const [x,y] of [[i,j],[(i+di)%m,(j+dj)%n]]){
     const key=x*n+y;assert(!seen[c].has(key));seen[c].add(key);checks++;
   }
 }
}
console.log(checks+" exact checks");
