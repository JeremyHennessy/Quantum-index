import assert from "node:assert/strict";
// Finite exact integer checks of the positive insertion and covariance decomposition.
const M=200n, A=x=>x<0n?-x:x;
let identities=0, comparisons=0, lipschitz=0;
for(let seed=0;seed<80;seed++){
 const D=4;
 const H=Array.from({length:D},(_,i)=>Array.from({length:D},(_,j)=>BigInt(1+(seed*5+i*13+j*7+i*j*31)%97)));
 const w=H.flat().reduce((a,b)=>a+b,0n);
 for(let x=0;x<5;x++)for(let y=0;y<4;y++){
  const e=Array.from({length:D},(_,i)=>BigInt((seed+x*11+i*7)%17-8));
  const f=Array.from({length:D},(_,i)=>BigInt((seed+y*5+i*9)%19-9));
  let l=0n,r=0n,lr=0n,actual=0n;
  for(let i=0;i<D;i++)for(let j=0;j<D;j++){
   l+=H[i][j]*e[i]; r+=H[i][j]*f[j];lr+=H[i][j]*e[i]*f[j];
   actual+=H[i][j]*(M+e[i])*(M+f[j]);
  }
  const a=M*w+l,b=M*w+r;
  assert.equal(w*actual-a*b,w*lr-l*r);identities++;
  assert(A(w*lr-l*r)<=8n*9n*w*w);
  assert(A(w*actual-a*b)*(M-8n)*(M-9n)<=8n*9n*a*b);comparisons++;
 }
}
// Independent-copy Lipschitz covariance formula for exact character polynomials.
const cs=(j,x)=>{let p=1n,c=x; for(let i=2;i<=j;i++){const y=x*c-p;p=c;c=y;}return j===0?1n:c;};
for(let s=0;s<50;s++){
 const x=[-2n,-1n,0n,1n,2n], w=x.map((_,i)=>BigInt(1+(s+7*i)%33));
 const W=w.reduce((a,b)=>a+b,0n);
 for(let l=1;l<=6;l++)for(let r=1;r<=6;r++){
  let a=0n,b=0n,c=0n,copy=0n,variance=0n;
  for(let i=0;i<x.length;i++){
   a+=w[i]*cs(l,x[i]);b+=w[i]*cs(r,x[i]);c+=w[i]*cs(l,x[i])*cs(r,x[i]);
   for(let j=0;j<x.length;j++){
    copy+=w[i]*w[j]*(cs(l,x[i])-cs(l,x[j]))*(cs(r,x[i])-cs(r,x[j]));
    variance+=w[i]*w[j]*(x[i]-x[j])**2n;
   }
  }
  assert.equal(copy,2n*(W*c-a*b));
  assert(A(copy)<=BigInt(l*l*(l+1)*r*r*(r+1))*variance);
  lipschitz++;
 }
}
console.log({identities,comparisons,lipschitz});
