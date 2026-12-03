import assert from "node:assert/strict";
// Deterministic compact quadrature checks, not simulations of upstream Wilson fields.
let n=0;
const ok=x=>{assert.ok(x);n++;};
const lsum=(a,b)=>{const m=Math.max(a,b);return m+Math.log1p(Math.exp(-Math.abs(a-b)));};
const lcosh=x=>Math.abs(x)+Math.log1p(Math.exp(-2*Math.abs(x)))-Math.log(2);
function integrate(l, g, angular){
  const N=2700, M=angular?60:1; let v=0,w=0;
  for(let i=0;i<N;i++){
    const t=Math.PI*(i+.5)/N, c=Math.cos(t), s=Math.sin(t);
    const p=s*s*Math.exp(l*(c-1));
    for(let j=0;j<M;j++){ const x=2*(j+.5)/M-1;v+=p*g(c,s,x); }
    w+=M*p;
  }
  return v/w;
}
for(const l of [45,90,180,360,720]){
  const p=l**(-3), got=integrate(l,c=>-lsum(Math.log1p(-p),Math.log(p)-2*l*c),false);
  ok(Math.abs(got/p-1)<.02);
}
for(const l of [10,32,90,180,360,720]) {
  for(const h of [.12,.18,.26,.33,.45,.55]) {
    const theta=h/Math.sqrt(l), e=2*Math.sin(theta/2)**2;
    const got=integrate(l,(c,s,x)=>l*e*c-lcosh(l*Math.sin(theta)*s*x),true);
    ok(got>0 && got/(l*e)**2 < 1.2);
    if(l>=90)ok(got/(l*e)**2>.6);
  }
}
// For likelihood ratio z, squared one-sided deficit is paid by reverse entropy.
for(let j=0;j<1000;j++) {
  const u=(j+.5)/1000,z=Math.exp(12*(2*u-1));
  ok(Math.max(1-z,0)**2 <= 2*(Math.expm1(Math.log(z))-Math.log(z))+1e-14);
}
console.log(n+" compact quadrature and likelihood checks");
