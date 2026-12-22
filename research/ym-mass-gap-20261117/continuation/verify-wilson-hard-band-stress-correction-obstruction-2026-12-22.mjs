let n=0;const ok=x=>{if(!x)throw Error('failed '+n);n++};
for(let j=0;j<4096;j++){const K=j=>4*j*(j+2);ok(K(j+1)-K(j)===8*j+12);}
for(let d=0;d<=10;d++)for(let trial=0;trial<300;trial++){
 // Independent rational samples: all hard nodes can move separately within one electric unit.
 const x=Array.from({length:d+1},(_,j)=>384n+256n*BigInt(j)+BigInt((trial*(j+1)*13)%65)-32n);
 const z=BigInt(trial%33);
 const den=x.map((a,i)=>x.reduce((v,b,j)=>i===j?v:v*(a-b),1n));
 const num=x.map((a,i)=>x.reduce((v,b,j)=>i===j?v:v*(z-b),1n));
 const all=den.reduce((a,b)=>a*b,1n);let observed=0n;
 const coeff=x.map((_,i)=>BigInt((trial*11+i*i)%37-18));
 const at=u=>coeff.reduceRight((a,b)=>a*u+b,0n);
 for(let i=0;i<x.length;i++){
   ok(den[i]!==0n);observed+=num[i]*(all/den[i])*at(x[i]);
 }
 ok(observed===all*at(z));
}
console.log(n+' exact character-energy and moving-node interpolation checks');
