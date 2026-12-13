// Node-compatible exact arithmetic controls for the short-arc quotient comparison.
const assert=(x,m)=>{if(!x)throw Error(m);};
const sq=x=>x*x, abs=x=>x<0n?-x:x;
const pow2=k=>{assert(Number.isInteger(k)&&k>=0,"negative dyadic exponent"); return 1n<<BigInt(k);};
const arr=n=>Array.from({length:n},(_,i)=>i);
const dot=(w,A,B)=>w.reduce((s,x,i)=>s+x*A[i]*B[i],0n);
let traceChecks=0, orientationChecks=0, maskChecks=0, mixedChecks=0, contactChecks=0, geomChecks=0, incidence=0, windingChecks=0, shortestBound=0;
const fixtureSets=[[0,1],[0,0,2],[0,4,4,7],[1,3,9,10],[0,5,5,5,8,12],[0,11,11,12,13,13,14]];
for(const z of fixtureSets){
 const f=Array.from({length:z.length},(_,i)=>Array.from({length:z.length},(_,j)=>BigInt(((i+2)*(j+3)+7*i)%13-6))).flat();
 const g=Array.from({length:z.length},(_,i)=>Array.from({length:z.length},(_,j)=>BigInt(((i+4)*(j+1)+5*j)%17-8))).flat();
 const c=f.map((x,i)=> i%5===0?x+2n:x), d=g.map((x,i)=>i%7===0?x-1n:x);
 const A=f.map((x,i)=>x-c[i]), B=g.map((x,i)=>x-d[i]), n=z.length;
 for(const H of [1,2,4,7])for(const ell of [6*H,7*H,8*H])for(const N of [2*ell,2*ell+1,3*ell+5]){
  const Zmax=Math.max(...z)*N;
  const modes=arr(n*n).map(k=>[Math.floor(k/n),k%n]);
  const cold=modes.map(([i,j])=>pow2(Zmax-N*Math.min(z[i],z[j])-ell*Math.abs(z[i]-z[j])));
  const score=(v,swap)=>{
   // Keep the two explicit unmarked arcs and the two inserted paddings.
   const tn=modes.map(([i,j])=>{
    const l=swap?j:i,r=swap?i:j, pad=H*(z[l]+z[r]), short=ell-2*H,long=N-ell-2*H;
    const exact=pow2(Zmax-2*pad-long*z[l]-short*z[r]);
    assert(exact===pow2(Zmax-(N-ell)*z[l]-ell*z[r]),"pad did not cancel");
    traceChecks++;
    return exact;
   });
   return dot(tn,v,v);
  };
  for(const v of [f,g,c,d,A,B]) {
   assert(dot(cold,v,v)<=score(v,false)+score(v,true),"both orientation domination");
   orientationChecks++;
  }
  for(const k of [0,1,3,8,20]){
   const mask=modes.map(([i,j])=>Math.abs(z[i]-z[j])<=k);
   const unweighted=modes.map(([i,j],l)=>mask[l]?pow2(Zmax-N*Math.min(z[i],z[j])):0n);
   assert(dot(unweighted,A,A)<=pow2(ell*k)*dot(cold,A,A),"mask removal");
   maskChecks++;
   const tv=(w)=>w.reduce((s,x,i)=>s+x*abs(f[i]*g[i]-c[i]*d[i]),0n);
   const delta1=cold.reduce((s,x,i)=>s+x*abs(A[i]*g[i]),0n);
   const delta2=cold.reduce((s,x,i)=>s+x*abs(c[i]*B[i]),0n);
   assert(tv(unweighted)<=pow2(ell*k)*tv(cold),"mixed removal");
   assert(tv(cold)<=delta1+delta2,"exact mixed difference");
   assert(sq(delta1)<=dot(cold,A,A)*dot(cold,g,g)&&sq(delta2)<=dot(cold,c,c)*dot(cold,B,B),"mixed Cauchy");
   if(k===0){assert(tv(unweighted)===tv(cold.map((x,i)=>mask[i]?x:0n)),"equal energy orientation");contactChecks++;}
   mixedChecks++;
  }
 }
}
// A real, time-asymmetric packet is represented by a nonsymmetric matrix.
// For a packet with only the hot-row/cold-column entry, one pairing misses
// almost the entire cold-normalized absolute weight.
const N=96, ell=12, diff=16;
const reverseOnly=pow2((N-2*ell)*diff);
assert(reverseOnly>pow2(1000),"failure of single orientation should be large");
// At the antipodal pairing the corresponding cold norm unweighting costs
// 2^{N*diff/2}; short arc changes that to 2^{ell*diff}.
assert(pow2(N*diff/2)/pow2(ell*diff)===pow2((N/2-ell)*diff),"short clock gain");
for(let q=1;q<=64;q++){
 // s=2^{-2q}, mass 2^{-2q}, weight s^{-5/2}=2^{5q}.
 assert(pow2(5*q)/pow2(2*q)===pow2(3*q),"hidden soft line");
}
for(const N of [72,84,96,128,256,512])for(let r=0;r<=4;r++)for(let R=5;R<=20;R++){
 const H=r+R+4,l=6*H;
 if(2*l>N)continue;
 const circ=(a,b)=>Math.min(Math.abs(a-b),N-Math.abs(a-b));
 const refl=a=>(a+N)%N;
 let best=N;
 for(let j=-r-1;j<=r+1;j++)for(let k=-r-1;k<=r+1;k++){best=Math.min(best,circ(refl(j),refl(l+k)));geomChecks++;}
 assert(best>=R&&l-2*H>0&&N-l-2*H>0&&l<=N/2,"oriented geometry");
 shortestBound=Math.max(shortestBound,best);
}
// The primal shared-cube graph can change a face's time lower corner
// by at most one; reflect and translate incidences across an actual torus.
const L=12, ds=[0,1,2,3], step=(x,d,u)=>x.map((s,j)=>j===d?(s+u+L)%L:s);
for(const u of ds)for(const v of ds)for(const w of ds)if(u<v&&v<w) {
 const span=[u,v,w];
 for(const t of [0,1,L-1]){
  const base=[t,0,0,0], faces=[];
  for(const normal of span){
   for(const o of [0,1])faces.push([step(base,normal,o),span.filter(x=>x!==normal)]);
  }
  for(const [p,pu] of faces)for(const [q,qu] of faces) {
   const dt=Math.abs(p[0]-q[0]);
   assert(Math.min(dt,L-dt)<=1,"face graph displacement");incidence++;
  }
 }
}
// A nonexact closed two-cochain: coordinate cocycle on one fixed
// u,v lower corner and all complementary translates. Every parallel
// coordinate plane contains exactly one of its marked faces.
for(const d of [4,5,7,9])for(const u of ds)for(const v of ds)if(u<v){
 const selected=x=>x[u]===1&&x[v]===2;
 const others=ds.filter(j=>j!==u&&j!==v);
 let count=0;
 for(let i=0;i<d;i++)for(let j=0;j<d;j++){
  let plane=0;
  for(let k=0;k<d;k++)for(let l=0;l<d;l++){const x=Array(4).fill(0);x[u]=k;x[v]=l;x[others[0]]=i;x[others[1]]=j;if(selected(x))plane++;}
  assert(plane===1,"nonexact two-cochain meets every disjoint plane");count+=plane;windingChecks++;
 }
 assert(count===d*d,"minimum winding face scale");
}
console.log(JSON.stringify({traceChecks,orientationChecks,maskChecks,mixedChecks,contactChecks,geomChecks,incidence,windingChecks,shortestBound,singleOrientationLossPower: (N-2*ell)*diff}));
