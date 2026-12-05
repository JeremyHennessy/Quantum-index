// Run: node verify-wilson-original-period-bridge-weight.mjs
// Positive-temperature diagnostics only: finite character cutoff plus radial quadrature.
const J=48, coeffs=32, theta=Array.from({length:J},(_,j)=>Math.PI*(j+.5)/J);
const wt=theta.map(t=>(2/J)*Math.sin(t)**2);
const chi=theta.map(t=>Array.from({length:coeffs},(_,n)=>Math.sin((n+1)*t)/Math.sin(t)));
const mult=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((s,a,i)=>s+a*B[i][j],0)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0);
const data=[];
for(const beta of [1,2,4,8]){
 const multiplier=(b)=>Array.from({length:coeffs},(_,n)=>theta.reduce((a,t,i)=>
  a+wt[i]*Math.exp(-b*(1-Math.cos(t)))*chi[i][n]/(n+1),0));
 const coeff=multiplier(beta), r=.6, weak=multiplier(r*beta);
 const D=theta.map((t,i)=>Math.sqrt(wt[i])*Math.exp(-beta*(1-Math.cos(t))/2));
 const mat=weights=>D.map((d,i)=>D.map((e,j)=>d*e*weights.reduce((a,w,n)=>a+w*chi[i][n]*chi[j][n],0)));
 const T=mat(coeff.map(c=>(c/coeff[0])**4));
 const W=mat(coeff.map((c,n)=>(c/coeff[0])**3*(weak[n]/coeff[0])));
 const caps=[theta.map(t=>t<.35),theta.map(t=>Math.PI-t<.35)];
 let R=T, row=[];
 for(let N=2;N<=16;N++){
  if([2,4,8,16].includes(N)){
   const Z=tr(mult(R,T));
   let P=0,F=0;
   for(let i=0;i<J;i++)for(let j=0;j<J;j++) if(caps[0][i]&&caps[1][j]){
     P+=T[i][j]*R[j][i]/Z; F+=W[i][j]*R[j][i]/Z;
   }
   if(!(P>0 && F>=P && F<1))throw Error("positive marked endpoint evidence");
   row.push({N,conditionalAmplification:F/P,markedEndpointWeight:F});
  }
  R=mult(R,T);
 }
 data.push({beta,row});
}
console.log(JSON.stringify(data));
