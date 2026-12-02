/* Reflection/shift arithmetic in a compact conditional-product fixture; not SU(2) simulation. */
const assert=(v,m)=>{if(!v)throw Error(m);};let checks=0;
for(const beta of [.1,.7,2,5,10])for(const p of [.2,.4,.65,.9]){
 const h=2e-4,t=.12,n=4096;
 const evals=(s,deriv=0)=>{let K=0,V2=0,Q4=0,M2=0;
  for(const [base,weight] of [[-.4,p],[.7,1-p]]){let a=0,v=0,v2=0,z=0;
   for(let i=0;i<n;i++){
    const x=-Math.PI+(i+.5)*2*Math.PI/n;
    const d=x-base-s, w0=Math.exp(beta*(Math.cos(x-base)-1));
    const rot=Math.exp(beta*(Math.cos(d)-Math.cos(x-base)));
    const sc=deriv===2?beta**2*Math.sin(d)**2-beta*Math.cos(d):1;
    const A=(Math.sin(x)+.2)*Math.cos(2*x);
    const W=x>.29&&Math.cos(3*x)<.4?Math.sin(x):0;
    z+=w0;a+=w0*A;v+=w0*rot*sc*W;v2+=w0*(rot*sc*W)**2;
   }
   M2+=weight*a/z;Q4+=weight*(a/z)**2;V2+=weight*v2/z;K+=weight*a*v/(z*z);
  }
  return {K,V2,Q4,M2};
 };
 const centre=evals(t),second=evals(t,2),j=(evals(t+h).K-2*centre.K+evals(t-h).K)/(h*h);
 assert(Math.abs(j-second.K)<1e-6,"frozen local derivative in signed weighting");
 assert(Math.abs(second.K)<=Math.sqrt(second.V2*second.Q4)+1e-12,"orthogonal conditional square");
 checks++;
}
console.log(checks+" localized signed response and reflection checks passed");
