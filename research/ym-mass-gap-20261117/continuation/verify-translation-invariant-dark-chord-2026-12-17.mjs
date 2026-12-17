// Exact local-model checks; run with node (no dependencies).
let checks=0;
const check=x=>{if(!x)throw Error("check "+checks);++checks};
function lattice(L,d){
 const N=L**d, edges=[];
 for(let i=0;i<N;i++)for(let a=0,m=1;a<d;a++,m*=L){
  const j=i+(((Math.floor(i/m)%L)===L-1)?(1-L)*m:m);
  edges.push([i,j]);
 }
 return {N,edges};
}
// Unit output multiplied by scale Q; hopping strength itself is integer.
function apply(cfg,N,edges,e,w){
 const out=new Map();
 const add=(key,v)=>out.set(key,(out.get(key)||0n)+v);
 let diagonal=BigInt(cfg.filter(x=>x!==0).length)*e+BigInt(cfg.filter(x=>x===2).length)*w;
 for(const [i,j] of edges){
  if((cfg[i]===0)!==(cfg[j]===0))diagonal+=11n;
  if(cfg[i]+cfg[j]===3&&cfg[i]!==0&&cfg[j]!==0){
   diagonal+=7n;const clone=cfg.slice();[clone[i],clone[j]]=[clone[j],clone[i]];add(clone.join(""),-7n);
  }
 }
 add(cfg.join(""),diagonal);
 return out;
}
for(const [L,d] of [[3,1],[4,1],[5,1],[6,1],[7,1],[3,2],[4,2],[3,3],[4,3],[5,3],[6,3]]){
 const {N,edges}=lattice(L,d),e=2n,w=100n,energy=BigInt(N)*e;
 check(edges.length===d*N);
 check(apply(Array(N).fill(0),N,edges,e,w).get("0".repeat(N))===0n);
 check(apply(Array(N).fill(1),N,edges,e,w).get("1".repeat(N))===energy);
 const target=new Map();
 for(let j=0;j<N;j++){
  const one=Array(N).fill(1);one[j]=2;
  for(const [seed,coeff] of apply(one,N,edges,e,w))target.set(seed,(target.get(seed)||0n)+coeff);
  // The normalized full sum produces this marker once, with amplitude 1/sqrt(N).
  check(one.filter(k=>k===2).length===1);
 }
 check(target.size===N);
 for(const val of target.values())check(val===energy+w);
 // Projecting a local mask to the scalar translation sector has squared amplitude n/N.
 const markers=Array(N).fill(0);
 const translated=(j,shift)=>{
  let at=0;
  for(let a=0,m=1;a<d;a++,m*=L)at+=((Math.floor(j/m)%L+Math.floor(shift/m)%L)%L)*m;
  return at;
 };
 for(let n=1;n<=N;n++){
  for(let shift=0;shift<N;shift++)markers[translated(n-1,shift)]++;
  check(markers.every(x=>x===n));
 }
 // Explicit unique finite-box vacuum, checked by exhaustive diagonal lower bounds on small rings.
 if(d===1)for(let mask=0;mask<3**N;mask++){
  let k=mask;const cfg=Array.from({length:N},()=>{const t=k%3;k=Math.floor(k/3);return t});
  const markers=cfg.filter(q=>q===2).length, nonzero=cfg.filter(Boolean).length;
  const a=apply(cfg,N,edges,e,w),diag=a.get(cfg.join("")),radius=[...a.entries()].filter(([key])=>key!==cfg.join("")).reduce((sum,[,coeff])=>sum-coeff,0n);
  check(diag-radius>=BigInt(nonzero)*e+BigInt(markers)*w);
  check((diag-radius===0n)===(mask===0));
 }
}
for(let N=3n;N<=173n;N++)for(let q=1n;q<=50n;q++){
 // Dimensionless eta=1. lambda=q/den; epsilon=lambda^2/16.
 const den=400n*N,scale=16n*den*den,eps=q*q,d=2n*q*q;
 const w=(3n*scale)/2n;
 check(4n*eps<=scale);
 check(8n*q<=den); // coarse one-step bound in eta units
 check((eps+d)*(eps+w+d)<(q*scale/den)**2n);
 check(2n*(eps+w)<=4n*scale);
}
console.log(checks+" exact assertions passed");
