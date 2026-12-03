// Finite Z2 mirror convolution arithmetic, and a discrete information-channel check.
// Not an SU(2) path integration.
let exact=0, info=0;
const pc=x=>{let n=0;for(;x;x>>=1)n+=x&1;return n;};
for(let seed=1;seed<=36;seed++)for(const t of [2n,3n,4n]){
 const n=4,L=1<<n;
 const a=Array.from({length:L},(_,i)=>BigInt(1+(seed*11+i*i*7+seed*i)%23));
 for(let s=1;s<L;s++){
  let B=0n,D=0n;
  for(let i=0;i<L;i++)for(let j=0;j<L;j++){
   const d=pc(i^j), u=pc((i^j)&s), q=a[i]*a[j];
   B+=q*t**BigInt(2*(n-d)); D+=q*t**BigInt(2*(n-d)+u);
  }
  const m=BigInt(pc(s));
  // Multiply by exact normalized-kernel denominators. After thinning the
  // changed edges from beta to beta/2 their Fourier multiplier decreases.
  if(D*(1n+t*t)**m>B*(t*(1n+t))**m)throw Error("reflected thinning");
  exact++;
 }
}
for(let seed=1;seed<=180;seed++){
 const w=[seed%13+1,seed%17+3,seed%7+5], z=w.reduce((a,b)=>a+b,0), p=w.map(x=>x/z);
 const f=[-1,.25,1], q=[.17+seed%9*.007,.3+seed%11*.009,.73+seed%8*.006];
 const ref=.31;
 const r=p.reduce((s,v,i)=>s+v*q[i],0);
 const m=p.reduce((s,v,i)=>s+v*f[i],0);
 const m1=p.reduce((s,v,i)=>s+v*f[i]*q[i],0)/r;
 const m0=(m-r*m1)/(1-r);
 const KL=(x,y)=>x*Math.log(x/y)+(1-x)*Math.log((1-x)/(1-y));
 const I=p.reduce((s,v,i)=>s+v*KL(q[i],r),0);
 const penalty=p.reduce((s,v,i)=>s+v*KL(q[i],ref),0);
 if(Math.abs(penalty-I-KL(r,ref))>1e-12||r*(m1-m)**2+(1-r)*(m0-m)**2>2*I+1e-12)throw Error("radial info analogy");
 info++;
}
console.log(JSON.stringify({exact,info}));
