import assert from 'node:assert/strict';
const N3=k=>k<0?0:(k+1)*(k+2)*(k+3)/6;
const N2=k=>k<0?0:(k+1)*(k+2)/2;
function check(n, K2, K3, brute){
 const q=K2>>1,k=K3-((K3-n)&1);
 if(k<0)return null;
 const A=n-q,b=(n-k)/2,m=Math.min(Math.floor(b/2),A-b);
 if(!(b>=k+2&&A-b>=k+1&&b+m>=2*k+2&&K2+k<n))return null;
 let bonus=0,tests=0;
 for(let l=m;l<=k;l++){
   const d=Math.max(0,2*l-b+2),side=l-d+1;
   if(side<=0)continue;
   const t=l-2*d;
   const rank=side*side-(t>0?t*(t+1)/2:0);
   // l-2d <= side-1 (d>=0), so omitted region is a full integer triangle.
   assert(rank>=0&&rank<=N2(l));
   if(brute){
    let c=0;for(let i=0;i<=l;i++)for(let j=0;j<=l;j++)if(i>=d&&j>=d&&i+j>=l)c++;
    assert.equal(rank,c);
   }
   const boot=Math.min(A-b,b,Math.floor((b+Math.max(0,l+m-k))/2));
   assert(boot>=l+1); // one-corner recursion can reach any reserved grade l
   assert(2*(l+1)+side<=b+l+1); // Hermite dual lengths at three distinct points
   bonus+=rank;tests++;
 }
 const raw=N3(k)-N3(m-1),defect=raw-bonus;
 assert(defect>=0);return {n,k,b,m,raw,bonus,defect,tests};
}
let cnt=0,steps=0,examples=[];
for(let n=32;n<=512;n++){
 const q=n>>2;
 for(const K2 of [q-1,q,q+1])for(const K3 of [q-1,q,q+1]){
  const x=check(n,K2,K3,n<=100);if(x){cnt++;steps+=x.tests;}
 }
 if(n%64===0)examples.push(check(n,q,q,false));
}
for(const n of [1024,2048,4096,8192,16384])examples.push(check(n,n>>2,n>>2,false));
for(let u=2;u<=512;u++){
 const q=check(16*u,4*u,4*u,false);
 assert.equal(3*q.defect,4*u**3+21*u**2+35*u);
}
const z=examples.at(-1);
assert(Math.abs(z.bonus/z.n**3-29/24576)<2e-6);
assert(Math.abs(z.defect/z.n**3-1/3072)<2e-6);
console.log({cnt,steps,examples});
