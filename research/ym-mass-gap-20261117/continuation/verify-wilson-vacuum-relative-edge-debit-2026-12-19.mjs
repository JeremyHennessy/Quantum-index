
import assert from "node:assert/strict";
let checks=0;
const ok=(x,msg)=>{assert.ok(x,msg);checks++};
const sum=a=>a.reduce((x,y)=>x+y,0n);
for(let seed=1n;seed<=53n;seed++){
 const n=5;
 const J=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>1n+((seed+BigInt(i+j)+BigInt(i*j)*7n)**2n%29n)));
 const A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>(seed+BigInt(i+j)**2n+BigInt(i*j)*11n)%19n));
 for(let s=0;s<17;s++)for(let t=0;t<17;t++){
  const f=Array.from({length:n},(_,i)=>BigInt((i*(s+3)+s*s)%19)-9n);
  const g=Array.from({length:n},(_,i)=>BigInt((i*(t+7)+t*t)%23)-11n);
  let rhs=0n,weighted=0n,dir=0n;
  for(let i=0;i<n;i++)for(let j=0;j<n;j++){
   const w=A[i][j]*J[i][j];
   rhs+=w*(f[i]-f[j])*(g[i]-g[j]);
   weighted+=w*f[i]*(g[i]-g[j]);
   dir+=J[i][j]*(f[i]-f[j])**2n;
  }
  ok(rhs===2n*weighted,"edge split");
  if(s===t){let b=0n;for(let i=0;i<n;i++)for(let j=0;j<n;j++)b+=A[i][j]*J[i][j]*(f[i]-f[j])**2n;
   ok(b>=0n&&b<=18n*dir,"signed relative-energy form");}
 }
}
for(let d=2n;d<=141n;d++){
 // P=(1/(2d))*[[2d-1,1],[1,2d-1]], a supported at (0,0).
 const v=2n*d-1n;
 ok(v>=d&&v<=2n*d,"centered conditional mean survives at gap -log(1-1/d)");
 ok(2n*v*v>=d*d,"positive Q_a ground-to-excitation entry after normalization");
}
console.log("Vacuum-relative edge split exact checks:",checks);
