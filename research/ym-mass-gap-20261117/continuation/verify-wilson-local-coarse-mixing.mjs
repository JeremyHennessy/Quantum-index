// Exact finite fixtures for algebra and support, not compact Wilson dynamics or a continuum simulation.
function run() {
 const I=[0,1], sum=z=>z.reduce((a,b)=>a+b,0n);
 const ar=n=>Array.from({length:n},(_,i)=>i);
 const eq=(a,b,label)=>{if(a!==b)throw Error(label+" "+a+" != "+b)};
 const check=(x,l)=>{if(!x)throw Error(l)};
 const c={seamAccounting:0, bridgePolymer:0, densityRatio:0, activityScale:0};
 // Two-step independent Z2 edge bridges with a genuine independent fluctuating
 // vertex twist. Plaquette terms may share links. Compare the direct weighted
 // hidden path sum, expanded subsets, and connected-polymer factorization.
 const edges=[[0,1],[1,2],[2,3],[0,3],[3,4],[4,5],[2,5]];
 const ps=[[0,1,2,3],[2,4,5,6]];
 const K=(a,b,k)=>a===b?BigInt(k+1):BigInt(k);
 const bit=(x,j)=>(x>>j)&1;
 const group=(mask,p)=>p.reduce((n,j)=>n^bit(mask,j),0);
 for(let seed=0;seed<38;seed++)for(let twist=0;twist<64;twist++){
  if(twist%7!==seed%7)continue;
  const a=(seed*17)%128,b=(seed*31+7)%128,k=2+seed%5;
  const r=edges.map(([v,w],e)=>bit(b,e)^bit(twist,v)^bit(twist,w));
  const Z=edges.map((_,e)=>sum(I.map(u=>K(bit(a,e),u,k)*K(u,r[e],k))));
  const free=Z.reduce((p,n)=>p*n,1n);
  let exact=0n, s0=0n, s1=0n, s01=0n, seen=0n;
  for(let mid=0;mid<128;mid++){
   let weight=1n;
   for(let e=0;e<7;e++)weight*=K(bit(a,e),bit(mid,e),k)*K(bit(mid,e),r[e],k);
   const p=group(mid,ps[0])===0?5n:1n, q=group(mid,ps[1])===0?7n:2n;
   seen+=weight;exact+=weight*p*q;s0+=weight*(p-1n);s1+=weight*(q-1n);s01+=weight*(p-1n)*(q-1n);
  }
  eq(free,seen,"temporal endpoint factors including closing gauge");
  eq(exact,free+s0+s1+s01,"overlapping-face summed polymers");
  eq(exact*free,(free+s0)*(free+s1)+(s01*free-s0*s1),"connected correction, no spurious component independence");
  c.seamAccounting++;c.bridgePolymer+=2;
 }
 // Classical rational denominator arithmetic to independently validate the
 // claimed (small row norm) comparison for conditionally pinned coarsened sites.
 // One-dimensional Ising Markov chain, with a signed F, extended pinned B,
 // and conditional-on-earlier-A restriction; this is a logical comparator.
 for(let m=3;m<=9;m++)for(let k=2;k<=7;k++){
  const W=(a,b)=>BigInt(a===b?k+1:k), total=2n*BigInt(2*k+1)**BigInt(m-1);
  for(let a=0;a<m-2;a++)for(let b=a+2;b<m;b++){
   let fsum=0n,gsum=0n,fgsum=0n,norm=0n;
   const y=BigInt(2*k+1), d=b-a;
   for(let mask=0;mask<(1<<m);mask++){
    let wt=1n;
    for(let t=1;t<m;t++)wt*=W(bit(mask,t-1),bit(mask,t));
    const F=bit(mask,a)?-1n:1n,G=bit(mask,b)?-1n:1n;
    fsum+=wt*F;gsum+=wt*G;fgsum+=wt*F*G;norm+=wt;
   }
   eq(norm,total,"original normalized chain");
   eq(fsum,0n,"true signed mean of F");eq(gsum,0n,"true signed mean of G");
   eq(fgsum*y**BigInt(d),total,"exact finite two-site relative covariance");
   // A conditional comparison where site a is revealed before a+1 and B fixes b.
   const t=b-a-1,nSame=y**BigInt(t)+1n,nOpp=y**BigInt(t)-1n;
   for(const i of I)for(const j of I){
    const expectedN= W(i,j)*(j===0?nSame:nOpp);
    let den=0n,num=0n;
    for(let mask=0;mask<(1<<m);mask++){
     if(bit(mask,a)!==i||bit(mask,b)!==0)continue;
     let wt=1n;for(let q=1;q<m;q++)wt*=W(bit(mask,q-1),bit(mask,q));
     den+=wt;if(bit(mask,a+1)===j)num+=wt;
    }
    const denom= W(i,0)*nSame+W(i,1)*nOpp;
    eq(num*denom,den*expectedN,"revealed A coordinate keeps exact pinned law");
    c.densityRatio++;
   }
   c.densityRatio+=4;
  }
 }
 // Minimax constant rescaling of (1/u,u), and monotonicity toward 1.
 for(let t=2;t<88;t++){
  const u=BigInt(t), cnum=2n*u, cden=u*u+1n;
  eq(cnum*u-cden,cden-cnum/u,"center exponential extremes");
  check((u*u-1n)*(u*u+2n*u+2n)<((u+1n)*(u+1n)-1n)*(u*u+1n),"minimax relative norm grows");
  c.activityScale+=2;
 }
 return c;
}
console.log(JSON.stringify(run()));
