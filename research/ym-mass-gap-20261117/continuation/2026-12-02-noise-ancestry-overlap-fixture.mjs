// Exact local-polynomial covariance row bound with overlap (1D check).
let cases=0;
for(let R=2;R<=9;R++)for(let seed=1;seed<=24;seed++){
  const n=37;
  const F=Array.from({length:n},(_,x)=>{
    const a=new Map();
    for(let i=0;i<R;i++)for(let j=i+1;j<R;j++){
      const p=[(x+i)%n,(x+j)%n].sort((a,b)=>a-b).join(",");
      a.set(p,BigInt((seed*13+x*11+i*7+j*3)%15-7));
    }
    return a;
  });
  const c=Array.from({length:n},(_,x)=>BigInt((seed*17+x*7)%11-5));
  const dot=(a,b)=>[...a].reduce((s,[p,v])=>s+v*(b.get(p)??0n),0n);
  const V=F.map(a=>dot(a,a)).reduce((a,b)=>a>b?a:b);
  let v=0n;
  for(let x=0;x<n;x++)for(let y=0;y<n;y++){
    const g=dot(F[x],F[y]), d=Math.min(Math.abs(x-y),n-Math.abs(x-y));
    if(d>=R&&g!==0n) throw Error("disjoint support covariance");
    v+=c[x]*c[y]*g;
  }
  if(v>BigInt(2*R-1)*V*c.reduce((s,x)=>s+x*x,0n))throw Error("covariance degree");
  cases++;
}
console.log(cases+" exact local-overlap covariance fixtures passed.");
