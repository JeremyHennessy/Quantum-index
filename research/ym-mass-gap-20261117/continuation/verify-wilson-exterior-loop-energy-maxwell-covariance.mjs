import assert from "node:assert/strict";
let n=0;const sub=(a,b)=>a.map((u,i)=>u-b[i]), sq=a=>a.reduce((s,x)=>s+x*x,0n);
function check(x) {assert(x);n++;}
const S=[[1n,0n,0n,0n],[0n,1n,0n,0n],[0n,0n,1n,0n],[0n,0n,0n,1n],[-1n,0n,0n,0n],[0n,-1n,0n,0n],[0n,0n,-1n,0n],[0n,0n,0n,-1n]];
for(const a of S)for(const b of S)for(const c of S)for(const d of S){
 const v=[a,b,c,d],sum=a.map((_,i)=>a[i]+b[i]+c[i]+d[i]);
 let u=0n;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)u+=sq(sub(v[i],v[j]));
 check(u===16n-sq(sum));
}
for(let N=3;N<=30;N++)for(let seed=0;seed<64;seed++){
 const z=Array.from({length:N},(_,i)=>BigInt((i*31+seed*(i+3))%47-23));
 const f=Array.from({length:N},(_,i)=>Array.from({length:4},(_,j)=>BigInt((i*19+j*17+(j+1)*seed)%61-30)));
 const T=Array.from({length:N},(_,i)=>BigInt((i*17+seed*(i+2))%57-15));
 for(let i=0;i<N;i++){
   const j=(i+1)%N,S=f[i].reduce((s,x)=>s+x,0n),S1=f[j].reduce((s,x)=>s+x,0n);
   const d=S-S1-4n*T[i];
   const SP=S+4n*z[i],SP1=S1+4n*z[j],TP=T[i]+z[i]-z[j];
   check(SP-SP1-4n*TP===d);
   check(f[i].reduce((s,x)=>s+(4n*x-S)**2n,0n)===f[i].reduce((s,x)=>s+(4n*(x+z[i])-SP)**2n,0n));
 }
}
console.log(n+" exact assertions");
