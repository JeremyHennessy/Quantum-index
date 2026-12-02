import assert from "node:assert/strict";
const integral=(fn,N=8192)=>{let s=0;for(let i=0;i<N;i++)s+=fn(2*Math.PI*i/N);return s/N;};
let checks=0;
for(const b of [.2,1,2,4,7])for(const A of [-1,-.47,.2,.61,1]){
 const q=x=>Math.exp(b*Math.cos(x))*Math.cosh(b*Math.sin(x))**2;
 const ell=x=>A*(-b*Math.sin(x)+2*b*Math.cos(x)*Math.tanh(b*Math.sin(x)));
 const xp=x=>A*A*(-b*Math.cos(x)-2*b*Math.sin(x)*Math.tanh(b*Math.sin(x))+2*b*b*Math.cos(x)**2/Math.cosh(b*Math.sin(x))**2);
 const g=x=>Math.tanh(b*Math.sin(x));
 const xg=x=>A*b*Math.cos(x)/Math.cosh(b*Math.sin(x))**2;
 const z=integral(q);
 const exp=f=>integral(x=>q(x)*f(x))/z;
 const d2=exp(x=>(xg(x)+ell(x)*g(x)/2)**2);
 const algebra=exp(x=>xg(x)**2-xp(x)*g(x)**2/2-ell(x)**2*g(x)**2/4);
 assert.ok(Math.abs(algebra-d2)<1e-10);
 assert.ok(exp(x=>xg(x)**2)<=3*b*A*A+1e-12);
 assert.ok(d2<=4.5*b*A*A+1e-12);
 checks+=3;
 for(const t of [.005,.035,.12,.44]){
  const u=x=>Math.sqrt(q(x+t*A)/q(x))*g(x+t*A);
  const loss=exp(x=>(u(x)-g(x))**2);
  assert.ok(loss<=t*t*d2+1e-11);
  assert.ok(Math.abs(loss-2*exp(x=>g(x)*(g(x)-u(x))))<1e-10);
  checks+=2;
 }
}
console.log(checks+" smooth compact reflected-score and finite-unitary checks; not a Wilson simulation");
