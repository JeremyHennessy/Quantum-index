// Exact rational cone and induced two-form reflection checks, not Wilson sampling.
const e=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)e.push([i,j]);
let total=0; const ck=(v)=>{if(!v)throw Error("check "+total);total++};
for(let t=8;t<=128;t+=8)for(let i=-t/8;i<=t/8;i++)for(let j=-t/8;j<=t/8;j++)for(let k=-t/8;k<=t/8;k++){
 const x=[t,i,j,k].map(BigInt),q=x.reduce((a,y)=>a+y*y,0n),r=q*q;
 const R=Array.from({length:4},(_,a)=>Array.from({length:4},(_,b)=>(a===b?q:0n)-2n*x[a]*x[b]));
 const P=e.map(([a,b])=>e.map(([c,d])=>R[a][c]*R[b][d]-R[a][d]*R[b][c]));
 for(let a=0;a<6;a++){
  let sum=0n;
  for(let b=0;b<6;b++){
   const [u,v]=e[a],[w,z]=e[b];
   const D=(a,b)=>((a===b?q:0n)-4n*x[a]*x[b]);
   const H=((v===z?D(u,w):0n)-(v===w?D(u,z):0n)-(u===z?D(v,w):0n)+(u===w?D(v,z):0n));
   ck(2n*P[a][b]===q*H);ck(P[a][b]===P[b][a]);sum+=P[a][b]**2n;
  }
  const dp=P[a][a]**2n;
  ck(sum===r*r);ck(4n*dp>=3n*r*r);
  if(i===0&&j===0&&k===0)ck(P[a][a]===(e[a][0]===0?-r:r));
 }
 const c=[1n,-2n,3n,-4n,5n,-6n];
 const norm=c.reduce((a,b)=>a+b*b,0n);
 let b=0n;for(let a=0;a<6;a++)for(let i=0;i<6;i++)b+=c[a]*c[i]*P[a][i]**2n;
 ck(2n*b>=norm*r*r&&b<=norm*r*r);
}
ck(8/64<1/5); ck(4/64<1/5);
console.log(total+" exact cone, tensor and signed quadratic assertions");

