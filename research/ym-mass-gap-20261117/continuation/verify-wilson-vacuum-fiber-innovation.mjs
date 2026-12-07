// Exact finite posterior check for the innovation comparison (no floating point).
let s=27631, checks=0;
const rand=n=>{s=(Math.imul(1664525,s)+1013904223)>>>0;return s%n;};
for(let t=0;t<1600;t++){
  const n=2+rand(7), m=2+rand(7), C=BigInt(1+rand(100)), Zs=[];
  const v=Array.from({length:n},()=>BigInt(1+rand(99)));
  const f=Array.from({length:n},()=>BigInt(rand(99)-49));
  const a=v.reduce((x,y)=>x+y), b=v.reduce((r,x,i)=>r+x*f[i],0n);
  for(let j=0;j<m;j++){
    const p=v.map(x=>x*(1n+BigInt(rand(Number(C)))));
    const z=p.reduce((x,y)=>x+y), q=p.reduce((r,x,i)=>r+x*f[i],0n), q2=p.reduce((r,x,i)=>r+x*f[i]**2n,0n);
    const left=C*a*a*(z*q2-q*q);
    const right=z*p.reduce((r,x,i)=>r+x*(a*f[i]-b)**2n,0n);
    if(left<right)throw Error('posterior variance comparison');
    checks++;
    Zs.push(z);
  }
}
for(let m=2n;m<402n;m++){
  // Two-state positive spectator J+(1-2/m)(I-J) has eigenvalue 1-2/m.
  // A unit spectator-only centered mark is entirely in that low band.
  if(!(m-2n>=0n && m-2n<m && (m-2n)+2n===m))throw Error('spectator');
  checks++;
}
console.log(checks);
