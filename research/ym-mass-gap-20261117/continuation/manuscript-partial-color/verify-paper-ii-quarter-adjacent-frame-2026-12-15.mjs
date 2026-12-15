// Run with Node. No dependencies.
const ok=(b,m)=>{if(!b)throw Error(m)};
const f=[1n]; for(let i=1;i<=401;i++)f[i]=f[i-1]*BigInt(i);
const w=(n,k,d)=>BigInt(2*k+1)*f[n]**2n*(d/(f[n-k]*f[n+k+1]));
let moments=0,tails=0,coupled=0;
for(let n=1;n<=44;n++){
  const d=f[2*n+1], a=Array.from({length:n+1},(_,k)=>w(n,k,d));
  let v=Array(n+1).fill(0n);v[0]=1n;
  for(let s=0;s<=n;s++){
    const m=a.reduce((z,q,k)=>z+q*BigInt(k*(k+1))**BigInt(s),0n);
    ok(m===d*v[0],"independent Casimir moment");moments++;
    v=v.map((x,i)=>BigInt(n+2*i*(n-i))*x
      +(i?BigInt(i*(n-i+1))*v[i-1]:0n)
      +(i<n?BigInt((i+1)*(n-i))*v[i+1]:0n));
  }
}
for(let n=8;n<=100;n++){
  const d=f[2*n+1], e=f[4*n+1], q=Math.floor(n/8), j=q+1;
  const a=Array.from({length:n+1},(_,k)=>w(n,k,d));
  const h=a.map((x,k)=>BigInt(3*n+1)*x*w(2*n,k,e)/BigInt(2*k+1));
  ok(h.reduce((x,y)=>x+y,0n)===d*e,"projected normalization");coupled++;
  const raw=a.slice(j).reduce((x,y)=>x+y,0n);
  const cut=h.slice(j).reduce((x,y)=>x+y,0n);
  ok(raw*f[n-j]*f[n+j]===d*f[n]**2n,"telescoping tail");
  ok(cut<=BigInt(3*n+1)*e*raw,"normalized tail bound");tails++;
}
console.log(JSON.stringify({moments,tails,coupled}));
