import assert from "node:assert/strict";
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-10,[a,b]);
let seed=33217;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const s=x=>x.reduce((a,b)=>a+b,0);
for(let c=0;c<160;c++){
 const rho=.83,k=2+c%5,n=2**k;
 const q=[], b=[], rev=[], outp=[], inp=[];
 for(let i=0;i<k;i++) {
  // Symmetric Bernoulli test pair with a genuine positive row law and centered eigenvalue.
  const qi=rho*(2*r()-1),p=[[1+qi,1-qi],[1-qi,1+qi]].map(row=>row.map(x=>x/4));
  const f=p.map(row=>row.map(()=>3*r()-1)),mu=s(f.flatMap((row,x)=>row.map((z,y)=>z*p[x][y])));
  const sig=(x,a)=>a?(2*x-1):1;
  const bb=[[0,0],[0,0]];
  for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let j=0;j<2;j++)for(let l=0;l<2;l++)bb[j][l]+=p[x][y]*(f[x][y]-mu)*sig(y,j)*sig(x,l);
  close(bb[0][0],0);
  const vy=2*s([0,1].map(x=>f[x][1]*p[x][1]))-mu;
  const ux=2*s([0,1].map(y=>f[1][y]*p[1][y]))-mu;
  close(bb[1][0],vy);close(bb[0][1],ux);
  q.push(qi);b.push(bb);outp.push(vy);inp.push(ux);
 }
 const w=b.map(()=>2*r()-1), x=Array.from({length:n},()=>2*r()-1);
 let maxCreate=0;
 for(let ell=0;ell<=k;ell++){
  const pop=i=>Array.from({length:k},(_,j)=>(i>>j)&1).reduce((a,b)=>a+b,0);
  const up=Array(n).fill(0);let norm=0;
  for(let S=0;S<n;S++)if(pop(S)===ell){
   norm+=x[S]**2;
   for(let i=0;i<k;i++)if(!(S&(1<<i))){
    const prod=q.reduce((a,v,j)=>S&(1<<j)?a*v:a,1);
    up[S|(1<<i)]+=w[i]*outp[i]*prod*x[S];
   }
  }
  assert.ok(s(up.map(t=>t*t))<=(ell+1)*rho**(2*ell)*s(outp.map((v,j)=>(v*w[j])**2))*norm+1e-10);
  if(!ell)close(s(up.map(t=>t*t)),x[0]**2*s(outp.map((v,j)=>(v*w[j])**2)));
 }
}
console.log("PASS: 160 centered conditional form examples, all support levels and constant-input sharpness.");
