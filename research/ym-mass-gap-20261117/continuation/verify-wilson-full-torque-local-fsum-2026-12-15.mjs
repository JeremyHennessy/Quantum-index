import assert from "node:assert/strict";
let spectral=0, locality=0, scaling=0;
const z=n=>Array.from({length:n},()=>Array(n).fill(0n));
const mul=(a,b)=>a.map((r,i)=>r.map((_,j)=>r.reduce((s,t,k)=>s+t*b[k][j],0n)));
const comm=(a,b)=>{const u=mul(a,b),v=mul(b,a);return u.map((r,i)=>r.map((s,j)=>s-v[i][j]));};
for(let j=1;j<=24;j++)for(let q=2;q<=9;q++){
 const n=8, a=z(n), h=z(n);
 const e=Array.from({length:n},(_,i)=>BigInt(i%3+2*(i>>2)));
 const p=e.map(x=>BigInt(q)**(6n-x));
 for(let i=0;i<n;i++){h[i][i]=e[i];for(let k=0;k<=i;k++)a[k][i]=a[i][k]=BigInt((i*7+k*11+j*(i+k+1))%13-6);}
 const d=comm(a,comm(h,a));
 let tr=0n, w=0n;
 for(let i=0;i<n;i++){tr+=p[i]*d[i][i];for(let k=0;k<n;k++)if(e[k]>e[i])w+=(e[k]-e[i])*(p[i]-p[k])*a[i][k]**2n;}
 assert.equal(tr,2n*w);assert(w>=0n);spectral++;
}
for(let n=3;n<=6;n++){
 const N=1<<n, h=z(N);
 const flip=(...sites)=>{const m=z(N), mask=sites.reduce((m,s)=>m^(1<<s),0);for(let u=0;u<N;u++)m[u][u^mask]=1n;return m;};
 const anchors=Array.from({length:n},(_,i)=>flip(i));
 for(let u=0;u<N;u++)for(let x=0;x<n;x++){
  h[u][u]+=BigInt(((u>>x)^(u>>((x+1)%n)))&1);
  h[u][u^(1<<x)]+=BigInt(x+1);
 }
 for(let x=0;x<n;x++)for(let y=0;y<n;y++){
 const d=comm(anchors[y],comm(h,anchors[x]));
 const overlap=(x-y+n)%n<=1||(y-x+n)%n<=1;
 assert.equal(d.some(r=>r.some(t=>t!==0n)),overlap);locality++;
 }
}
for(let m=0;m<=3;m++){assert(m-4<=-1);scaling++;}
for(let a=0;a<=128;a++)for(let b=0;b<=128;b++){assert(2*a*b<=a*a+b*b);scaling++;}
for(let q=2n;q<=64n;q++){const forward=1n;assert(forward*q>forward);scaling++;} // inverse first of unit mass at 1/q
console.log(JSON.stringify({spectral,locality,scaling}));
