// One-node Gauss and two-node Radau exact-form checks on deterministic probability measures.
let checked=0;
for(let j=1;j<=512;j++){
 const x=[0,(j%83)/83,((7*j)%97)/97,1],w=[.1,.2,.3,.4];
 const M=n=>x.reduce((s,z,i)=>s+w[i]*(z**n),0);
 const m=M(1),b=(m-M(2))/(1-m),a=(1-m)/(1-b);
 for(const n of [1,2,3,12,64]){
  const lo=m**n,hi=a*b**n+1-a,v=M(n);
  if(!(lo<=v+1e-13&&hi>=v-1e-13))throw Error("quadrature bracket");
  checked++;
 }
}
console.log(JSON.stringify({signedQuadratureChecks:checked}));
