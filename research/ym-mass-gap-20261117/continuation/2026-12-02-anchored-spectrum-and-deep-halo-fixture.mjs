// Exact q-moment readout algebra and refined physical-halo checks.
let checks=0;
for(const n of [2,3,5,7])for(let m=0;m<=20;m++){
 const Q=[1n,2n,3n], w=[2n,3n,5n], j=3*m+2*n;
 const F=k=>Q.reduce((s,q,i)=>s+w[i]*q**BigInt(k)*4n**BigInt(j-k),0n);
 let g=0n;
 for(let i=0;i<Q.length;i++){const x=Q[i];g+=w[i]*x**BigInt(m)*(4n**BigInt(m+n)-x**BigInt(m+n))**2n;}
 if(g!==F(m)-2n*F(2*m+n)+F(j))throw Error("anchored q moment");
 checks++;
}
for(let seed=0;seed<64;seed++){
 let L=1n, r=0n;const j0=4+(seed%21), count=1+(seed%15);
 for(let k=0;k<count;k++){
  const ell=BigInt(3+(seed+k)%6), J=BigInt(j0+(k>>1));
  r=ell*r+ell*(J+5n);L*=ell;
  if(r>2n*L*BigInt(j0+6))throw Error("geometric halo");
  checks++;
 }
}
console.log(checks+" exact anchored moment identities and geometric ancestry checks passed.");
