// Finite spectral/closed-form numerical checks plus exact scale arithmetic. Run with Node.js.
const verify=()=>{
 const check=(x,m)=>{if(!x)throw Error(m)};
 const sinhc=x=>x===0?1:Math.sinh(x)/x;
 const F=x=>x===0?0:Math.sin(x)**4/(x*x);
 let weights=0, filters=0, differences=0, powers=0;
 for(const B of [.03,.25,1,4,12])for(const common of [0,.2,4,10])for(const w of [.01,.1,1,2,4]){
  const Z=Math.exp(-B*common)*(1+Math.exp(-B*w));
  const exact=Math.exp(-B*common/2)*(-Math.expm1(-B*w/2))/w/Math.sqrt(Z);
  const derived=(-Math.expm1(-B*w/2))/w/Math.sqrt(1+Math.exp(-B*w));
  check(Math.abs(exact-derived)<1e-13*Math.max(1,derived),"orientation / common thermal weight");
  weights++;
  for(const step of [1e-5,.0003,.005,.02]){
   // Exact off-diagonal of exp[-(B/2)*(diag(0,w)+step sigma_x)].
   const t=B/2, r=Math.hypot(w/2,step);
   const quotient=t*Math.exp(-t*w/2)*sinhc(t*r)/Math.sqrt(1+Math.exp(-B*w));
   const bound=t**3*step**2*Math.exp(t*step)/6;
   check(Math.abs(quotient-exact)<=bound+1e-13,"central-difference error");
   differences++;
  }
 }
 const c=Math.sin(1)**4/4;
 for(let j=0;j<=1000;j++){
  const x=j/1000+1;check(F(x)>=c,"passband");
  const y=j/70+.02;check(F(y)<=Math.min(y*y,1/y**2)*(1+1e-12),"both filter tails");filters++;
 }
 for(let k=1n;k<=20n;k++){
  // eta=2^-k, delta=eta^2; squared FD error scales eta^8,
  // and a shell factor eta^-5/2 is bounded above by eta^-3.
  check((1n<<(8n*k))/(1n<<(3n*k))===(1n<<(5n*k)),"summable weighted step debit");
  powers++;
 }
 return {weights,filters,differences,powers};
};
console.log(JSON.stringify(verify()));
