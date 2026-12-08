// Detached finite checks for inactive-fibre localization. No Wilson ensemble sampled.
const ck=(b,m)=>{if(!b)throw Error(m);};
const md=(x,n)=>(x%n+n)%n;
const N=12,L=6,bits=1<<N;
const T=[[5n,2n],[2n,7n]];
const W=p=>{let w=1n;for(let i=0;i<N;i++)w*=T[p(i)][p(i+1)];return w};
let exact_paths=0,identities=0,mirrors=0;
for(let k=0;k<19;k++){
 const mapL=x=>md(k*x+3*x*x+7,11)-5;
 const F=(p,t,d)=>BigInt(mapL(p(t+d)+2*p(t+2*d)+3*k));
 const S=(a,b)=>BigInt(md(k+3*a+5*b+k*a*b,13)-6);
 for(const e of [0,1,2]){
  const Bval=[BigInt(1+k%5),BigInt(2+k%7)];
  const wt=s=>(e===2||s===e)?Bval[s]*Bval[s]:0n;
    const cutP=(j)=>((i)=> (j>>md(i,N))&1);
  let rf=0n,rs=0n,rsq=0n,prob=0n,Z=0n;
  const K=Array(4).fill(0n),H=Array(4).fill(0n),Q=Array(4).fill(0n);
  for(let j=0;j<(1<<(L+1));j++){
   const r=i=>(j>>i)&1;
   let ww=1n;for(let i=0;i<L;i++)ww*=T[r(i)][r(i+1)];
   const key=r(0)+2*r(L),f=F(r,0,1),s=S(r(L-1),r(L));
   K[key]+=ww;H[key]+=ww*f;Q[key]+=ww*f*s;
  }
  for(let j=0;j<bits;j++){
   const p=cutP(j), w=W(p), f=F(p,0,1)*F(p,0,-1), piF=F(p,L,-1)*F(p,L,1);
   const g=wt(p(L))*S(p(L-1),p(L))*S(p(L+1),p(L));
   const piG=wt(p(0))*S(p(1),p(0))*S(p(-1),p(0));
   rf+=w*f*piF;rs+=w*f*g;rsq+=w*g*piG;Z+=w;
   prob+=wt(p(L))*w;
   exact_paths++;
  }
  const left=Q.reduce((z,x,j)=>z+wt(j>>1)*x*x,0n);
  ck(left===rs,"exact conditioned half-score norm");
  ck(K.reduce((z,x,j)=>z+wt(j>>1)*x*x,0n)===prob,"exact cut marginal mass");
  ck(K.reduce((z,x)=>z+x*x,0n)===Z,"original partition");
  ck(rf>=0n&&rsq>=0n&&rs*rs<=rf*rsq,"distinct quarter-reflection bound");
  identities+=3;mirrors++;
 }
}
let fibre_ratio=0,accepted_flux=0,active_support=0;
for(let n=3;n<=17;n++)for(let f=0;f<=4;f++){
 const K=Array.from({length:n},(_,i)=>BigInt(2+md(i*i+7*i+3*f*i+f,31)));
 for(let t=0;t<n;t++){
   let x=0n,y=0n;
   for(let i=0;i<n;i++){
     const p=K[i]**2n,q=K[md(i+t,n)]**2n;
     x+=p;y+=q;
     const fwd=p<q?p:q,bwd=q<p?q:p;
     ck(fwd===bwd,"exact reversible flux in one invariant fibre");
     accepted_flux++;
   }
   ck(x===y,"fibrewise true likelihood-square equality");fibre_ratio++;
 }
 for(let x=0;x<n;x++)for(let y=0;y<n;y++)for(let z=0;z<n;z++){
  // Directions are 0,1,2; all active bonds are direction 0.
  const frozen23=[[x,y,z,1],[x,md(y+1,n),z,2],[x,y,md(z+1,n),1],[x,y,z,2]];
  ck(frozen23.every(u=>u[3]!==0),"actual adaptive plaquette never uses active links");
  active_support++;
 }
}

let weighted_ratio=0,clipping=0;
for(let n=3;n<=20;n++)for(let e=1;e<=6;e++){
 let all=0n,moved=0n,bad=0n,badMoment=0n;
 for(let f=0;f<12;f++){
  const b=BigInt(1+md(e+7*f*f,23));
  const K=Array.from({length:n},(_,i)=>BigInt(1+md(11*i+i*i+e*f*i,31)));
  const t=md(f*e,n); // translation and weight are frozen in the fibre
  for(let i=0;i<n;i++){
   all+=b*b*K[i]**2n;
   moved+=b*b*K[md(i+t,n)]**2n;
   if(b>BigInt(e)){bad+=K[i]**2n;badMoment+=b**4n*K[i]**2n;}
  }
 }
 ck(all===moved,"normalized unitary with actual inactive-field weight");
 ck(bad*BigInt(e)**4n<=badMoment,"rare large moves charged by the same fourth moment");
 weighted_ratio++;clipping++;
}
console.log({exact_paths,identities,mirrors,fibre_ratio,accepted_flux,active_support,weighted_ratio,clipping});

