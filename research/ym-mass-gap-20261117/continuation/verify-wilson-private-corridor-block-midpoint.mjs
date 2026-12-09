import assert from "node:assert/strict";
let geometry=0,faces=0,exactTransfers=0,forwardPairs=0,haarFeatures=0,biasedFeatures=0,hiddenSpectator=0;
const mod=(t,N)=>(t%N+N)%N;
for(let N=4;N<=21;N++)for(let l=2;2*l<=N;l++)for(let s=0;2*l+s<=N;s++)for(let r=1;r<l;r++){
 const times=new Set([r,2*l+s-r].map(t=>mod(t,N)));
 assert.equal(times.size,2);
 assert([...times].every(t=>!times.has(mod(t+1,N))));
 // Six away from wrap at either spatial end. Every spatial face has at most one
 // selected x-link; temporal faces need two identical oriented x-links.
 const g=9, selected=(t,x,y,z,d)=>d===0&&times.has(mod(t,N))&&x>=2&&x<=6&&y===3&&z===4;
 for(let t=0;t<N;t++)for(let x=0;x<g;x++)for(let y=0;y<g;y++)for(let z=0;z<g;z++){
  assert(+selected(t,x,y,z,0)+ +selected(t+1,x,y,z,0)<=1);
  assert(+selected(t,x,y,z,0)+ +selected(t,x,(y+1)%g,z,0)<=1);
  assert(+selected(t,x,y,z,0)+ +selected(t,x,y,(z+1)%g,0)<=1);
  faces+=3;
 }
 geometry++;
}
const pow=(b,e)=>BigInt(b)**BigInt(e);

for(let N=4;N<=20;N++)for(let l=2;2*l<=N;l++)for(let s=0;2*l+s<=N;s++)for(const es of [[0,1,2,3],[0,0,4,5],[0,6,7,8],[0,8,11,13]]){
 // lambda_m=2^(-2 E_m), so midpoint factors and all exact weights
 // are dyadic. The modulus square of complex signs is tested via integer coordinates.
 const common=2*N*Math.max(...es), exponent=e=>pow(2,common-e);
 let c=0n, full=0n, spectral=0n;
 for(let m=0;m<es.length;m++)for(let n=0;n<es.length;n++){
  const a=BigInt(((m*3+n*N+s)%11)-5),b=BigInt(((n*7+m*l-s+101)%9)-4),sq=a*a+b*b;
  const traceExp=2*((N-2*l-s)*es[m]+s*es[n]+l*(es[m]+es[n]));
  const midExp=2*((N-l-s)*es[m]+(l+s)*es[n]);
  assert.equal(traceExp,midExp); c+=sq*exponent(traceExp);full+=sq*exponent(midExp);
  const d=es[n]-es[m];if(d>0&&d<=2){
   const thermalExp=2*N*es[m];assert.equal(traceExp,thermalExp+2*(l+s)*d);
   spectral+=sq*exponent(thermalExp);forwardPairs++;
  }
 }
 assert.equal(c,full);assert(spectral<=pow(2,4*(l+s))*c);exactTransfers++;
}
for(let k=3;k<=9;k++){
 const full=(1<<k)-1, pop=s=>s.toString(2).replaceAll("0","").length;
 for(const means of [Array(k).fill(0),Array.from({length:k},(_,j)=>(j%2?-(1+j)/(2*k+2):(1+j)/(2*k+2)))]){
  const prod=means.reduce((acc,z)=>acc*z,1);let norm=0;
  // For W=product X_i and E X_i=mu_i, exact product ANOVA is
  // sum_S product_{i outside S} mu_i product_{i inside S}(X_i-mu_i).
  for(let q=1;q<k;q++){
   let sum=0,count=0;const maxMean=Math.max(...means.map(Math.abs));
   for(let S=1;S<=full;S++){
    const factors=means.map((m,j)=>(S&(1<<j))?1-m*m:m*m);
    const a=factors.reduce((x,y)=>x*y,1);
    if(pop(S)<=q){sum+=a;count++;if(maxMean===0){assert.equal(a,0);haarFeatures++;}else{assert(a<=maxMean**(2*(k-q))+1e-14);biasedFeatures++;}}
    if(q===1)norm+=a;
   }
   assert(sum<=count*maxMean**(2*(k-q))+1e-13);
   assert(norm>0&&Math.abs(norm-(1-prod*prod))<1e-12);
  }
 }
}
for(let N=4;N<=12;N++)for(let l=2;2*l<=N;l++)for(let gap=1;gap<=4;gap++){
 // Inserting an identity factor in an independent spectator multiplies numerator
 // and Z by the same (2^(N*gap)+1)/2^(N*gap). A spectator probe can excite its gap.
 const energies=[0,gap], Zden=pow(2,N*gap), z=Zden+1n, num=BigInt(1+l+gap),base=BigInt(2+N+l);
 let norm=0n,weighted=0n,excited=0n;
 for(let a=0;a<2;a++)for(let b=0;b<2;b++){
  if(a===b){norm+=pow(2,N*(gap-energies[a]));weighted+=num*pow(2,N*(gap-energies[a]));}
  if(energies[b]-energies[a]===gap)excited+=pow(2,N*(gap-energies[a]));
 }
 assert.equal(norm,z);assert.equal(weighted*base,num*base*norm);assert.equal(excited,Zden);hiddenSpectator++;
}
console.log(JSON.stringify({periodicPages:geometry,orientedFaceChecks:faces,dyadicMidpointTransferIdentities:exactTransfers,forwardPairs,haarLowOrderFeatures:haarFeatures,biasedLowOrderFeatures:biasedFeatures,hiddenSpectator},null,2));
