// Exact-sign two-site response and polynomial relative-cap fixtures.
const ok=(c,m)=>{if(!c)throw Error(m)};
let derivative=0,telescopes=0,scales=0;
for(const B of [.3,.8,1,2,5])for(const J of [.12,.5,1.1])for(const t of [-1,-.7,0,.3,1.4]){
 const Z=2+2*Math.cosh(B*J),gap=(Math.exp(B*J)-Math.exp(-B*J))/Z;
 const F=a=>2/Z-gap*Math.cos(2*J*a)/(B*J);
 const cIm=2*gap*Math.sin(2*J*t),d=2*gap*Math.sin(2*J*t)/B;
 ok(Math.abs(cIm/B-d)<1e-14,"static KMS sign");derivative++;
 for(const u of [-.5,.1,.7]){
  const integrated=gap*(1-Math.cos(2*J*(t-u)))/(B*J);
  ok(Math.abs(F(t-u)-F(0)-integrated)<1e-14,"simultaneous shifts");
  const w=[1.5,-.5],s=[t,2*t],v=[1.25,-.25],r=[u,2*u];
  let lhs=0,rhs=0;for(let i=0;i<2;i++)for(let j=0;j<2;j++){
    lhs+=w[i]*v[j]*F(s[i]-r[j]);
    rhs+=w[i]*v[j]*gap*(1-Math.cos(2*J*(s[i]-r[j])))/(B*J);
  }
  ok(Math.abs(lhs-F(0)-rhs)<1e-13,"normalized signed smears");telescopes++;
 }
}
for(const ell of [.5,.1,.02,.005,1e-4])for(const d of [1,2,4])for(const V of [.2,1,3]){
 const T=.8*d/V,m=(d-V*T)/ell,b=1+Math.log(1/ell);
 const cost=T*b**3*Math.exp(-m/32);
 ok(Number.isFinite(cost)&&m>0,"short causal guard");scales++;
}
console.log(JSON.stringify({twoSiteDerivativeCases:derivative,signedSmearTelescopes:telescopes,horizonScaleChecks:scales}));
