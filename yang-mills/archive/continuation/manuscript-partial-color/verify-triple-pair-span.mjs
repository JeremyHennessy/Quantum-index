import assert from 'node:assert/strict';
const p=1000000007n,mod=x=>(x%p+p)%p;
function pow(x,n){let a=1n;for(;n;n>>=1n){if(n&1n)a=a*x%p;x=x*x%p;}return a}
function rank(A,L){let r=0;for(let j=0;j<L;j++){
 let q=A.findIndex((v,i)=>i>=r&&v[j]!==0n);if(q<0)continue;
 [A[r],A[q]]=[A[q],A[r]];
 const c=pow(A[r][j],p-2n);A[r]=A[r].map(x=>x*c%p);
 for(let i=r+1;i<A.length;i++){const t=A[i][j];if(t)A[i]=A[i].map((x,k)=>mod(x-t*A[r][k]));}r++;
}return r}
const bin=(n,k)=>{let z=1n;for(let i=0;i<k;i++)z=z*BigInt(n-i)/BigInt(i+1);return z;};
let fixtures=0;
for(let L=0;L<=17;L++)for(let seed=0;seed<75;seed++){
 const u=seed%(L+3),v=(seed*5+2)%(L+3),w=(seed*13+1)%(L+3);
 const span=[];
 for(let i=0;i<=L;i++)if(i>=u||L-i>=v){const a=Array(L+1).fill(0n);a[i]=1n;span.push(a);}
 for(let i=0;i+w<=L;i++){
  const a=Array(L+1).fill(0n);
  for(let j=0;j<=w;j++)a[i+j]=mod((j%2?-1n:1n)*bin(w,j));
  span.push(a);
 }
 const h=d=>d<0?0:Math.max(0,Math.min(u-1,d)-Math.max(0,d-v+1)+1);
 assert.equal(rank(span,L+1),(L+1)-Math.max(0,h(L)-h(L-w)));fixtures++;
}
console.log({exactBinarySpanFixtures:fixtures});
