import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
let seed=786312;
const q=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return units[Math.floor(seed/2**32*24)];};
const char=(n,x)=>{let u=1,v=2*x;if(!n)return u;for(let j=1;j<n;j++) [u,v]=[v,2*x*v-u];return v;};
let haar=0,rep=0,cov=0;
for(let a=0;a<=5;a++)for(let b=0;b<=5-a;b++)for(let c=0;c<=5-a-b;c++)for(let d=0;d<=5-a-b-c;d++){
 const ex=[a,b,c,d],s=ex.reduce((u,v)=>u+v,0),sum=units.reduce((u,x)=>u+x.reduce((v,z,k)=>v*(2*z)**ex[k],1),0);
 if(ex.some(e=>e%2))assert.equal(sum,0);
 else {
  const numer=ex.reduce((u,e)=>{for(let k=1;k<e;k+=2)u*=k;return u;},1);
  let denom=1;for(let i=0;i<s/2;i++)denom*=4+2*i;
  assert.equal(sum*denom,24*2**s*numer);
 }
 haar++;
}
for(let j=0;j<450;j++){
 const l=q(),r=q(),L=q(),R=q();
 const lbar=mul(inv(l),L)[0],rbar=mul(inv(r),R)[0];
 for(let n=0;n<=5;n++)for(let m=0;m<=5-n;m++){
  let sum=0;
  for(const x of units) for(const y of units)
   sum+=char(n,path(l,y,inv(r),inv(x))[0])*char(m,path(L,y,inv(R),inv(x))[0]);
  assert.equal(sum*(n+1)**2,(n===m?576*char(n,lbar)*char(n,rbar):0));rep++;
 }
}
for(let j=0;j<15000;j++){
 const arr=Array.from({length:5},(_,n)=>[n?1n+rnd(9):1n,n?rnd(9)-4n:1n,rnd(15)-7n]);
 function rnd(m){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt(Math.floor(seed/2**32*m));}
 const Z=arr.reduce((s,[w,m])=>s+w*m*m,0n),N=arr.reduce((s,[w,m,v])=>s+w*v*v,0n),H=arr.reduce((s,[w,m,v])=>s+w*m*v,0n);
 let sums=0n;for(let a=0;a<5;a++)for(let b=a+1;b<5;b++){const [w,m,v]=arr[a],[W,M,V]=arr[b];sums+=w*W*(m*V-M*v)**2n;}
 assert.equal(Z*N-H*H,sums);
 assert(sums>=arr[1][0]*(arr[1][2]-arr[1][1]*arr[0][2])**2n);cov++;
}
console.log(JSON.stringify({haar,rep,cov}));
