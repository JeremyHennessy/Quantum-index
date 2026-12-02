import assert from "node:assert/strict";
let checks=0; const ok=x=>{assert.ok(x);checks++;};
// A compact positive joint density on two circle variables, with one exterior.
for(const b of [1,2,4,8,13]){
  const N=256;let z0=0,g0=0,lhs=0,rhs=0,ab=0;
  for(let i=0;i<N;i++){
    const x=2*Math.PI*i/N;let m=0,m1=0,m2=0,f=0,f1=0,f2=0;
    for(let j=0;j<N;j++){
      const t=2*Math.PI*j/N,d=x-t;
      const p=Math.exp(-b*(1-Math.cos(d))-1.4*(1-Math.cos(t)));
      const u=-b*Math.sin(d),v=u*u-b*Math.cos(d);
      const F=Math.cos(t);
      m+=p;m1+=p*u;m2+=p*v;f+=F*p;f1+=F*p*u;f2+=F*p*v;
    }
    const D2g=f2/m-(2*f1*m1+f*m2)/m**2+2*f*m1*m1/m**3;
    z0+=m; g0+=f;lhs+=D2g*m;rhs+=f*m2/m;ab+=m2;
  }
  ok(Math.abs(lhs-rhs)<1e-12*z0);
  ok(Math.abs(ab)<1e-12*z0);
  ok(Math.abs(lhs)>1e-4*z0);
  ok(g0/z0>0&&g0/z0<1);
}
console.log(checks+" compact conditional-score/contact checks");
