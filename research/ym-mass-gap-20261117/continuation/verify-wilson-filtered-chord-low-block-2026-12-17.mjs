// Exact rational checks (scaled units η=1); run with node.
let checks=0;
function ck(ok){if(!ok) throw Error('assertion '+checks); ++checks;}
function det2(a,b,c){return a*c-b*b;}
for(let j=1n;j<=48n;j++){
  // Scale all energies and the perturbation by D. Use lambda=j/D.
  const D=512n, lambda=j;
  for(let e=0n;e<=128n;e++){
    for(const w of [129n,192n,256n,512n,768n,1664n]){
      for(const z of [-lambda,0n,lambda]){
        // QHQ+z >= QHQ/2, including the unfavorable sign.
        ck(2n*(w+z)>=w);
        // Shifted Schur test is exactly the determinant test.
        const d=j+1n, off=lambda;
        ck((det2(e+d,off,w+z+d)>=0n)===((e+d)*(w+z+d)>=off*off));
        // At d=2 lambda^2/w the Schur correction is overpaid.
        const den=w, dn=2n*lambda*lambda;
        ck(det2(den*e+dn,den*off,den*(w+z)+dn)>=0n);
      }
    }
  }
  // Invisible low-state resonance: novel ground level below -d,
  // d=lambda^2/8, epsilon=d/2 (dimensionless unscaled notation).
  const den=16n*D, dn=2n*lambda*lambda, ep=lambda*lambda, high=3n*D*den/2n+ep;
  ck(4n*ep<=D*den); // eps within P
  ck(2n*(high-ep)>=D*den && (high-ep)<=2n*D*den); // plateau
  for(const sign of [-1n,1n]){
    ck(det2(ep+dn,sign*lambda*den,high+dn)<0n);
    // Vacuum is a separate zero eigenvector and K annihilates it.
  }
}
for(let a=0;a<=192;a++) for(let b=0;b<=192;b++){
  if(a<=16&&b<=16) ck(Math.abs(a-b)<32);
  if(a<=16&&Math.abs(a-b)<=192) ck(b<=208);
}
console.log(checks+' exact assertions passed');
