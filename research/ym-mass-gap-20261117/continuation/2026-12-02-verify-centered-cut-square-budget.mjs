import assert from "node:assert/strict";
const integral=(fn,N=8192)=>{let s=0;for(let i=0;i<N;i++)s+=fn(2*Math.PI*i/N);return s/N;};
let checks=0;
for(const b of [.2,1,2,4,7])for(const A of [-1,-.47,.2,.61,1]){
 const q=x=>Math.exp(b*Math.cos(x))*Math.cosh(b*Math.sin(x))**2;
 const ell=x=>A*(-b*Math.sin(x)+2*b*Math.cos(x)*Math.tanh(b*Math.sin(x)));
 const xp=x=>A*A*(-b*Math.cos(x)-2*b*Math.sin(x)*Math.tanh(b*Math.sin(x))+2*b*b*Math.cos(x)**2/Math.cosh(b*Math.sin(x))**2);
 const g=x=>Math.tanh(b*Math.sin(x));
 const xg=x=>A*b*Math.cos(x)/Math.cosh(b*Math.sin(x))**2;
 const xxg=x=>A*A*(-b*Math.sin(x)-2*b*b*Math.cos(x)**2*g(x))/Math.cosh(b*Math.sin(x))**2;
 const z=integral(q);
 const exp=f=>integral(x=>q(x)*f(x))/z;
 const d2=x=>xxg(x)+ell(x)*xg(x)+xp(x)*g(x)/2+ell(x)**2*g(x)/4;
 const tg=x=>xg(x)+ell(x)*g(x);
 const xtg=x=>xxg(x)+xp(x)*g(x)+ell(x)*xg(x);
 const t2=x=>xtg(x)+ell(x)*tg(x);
 assert.ok(exp(x=>(d2(x)-t2(x)+ell(x)*tg(x)-(ell(x)**2/4-xp(x)/2)*g(x))**2)<1e-20);
 const coerc=exp(x=>(xtg(x)+ell(x)*tg(x)/2)**2+ell(x)**2*tg(x)**2/4-xp(x)*tg(x)**2/2);
 assert.ok(Math.abs(exp(x=>t2(x)**2)-coerc)<1e-9);
 const budget=exp(x=>d2(x)**2);
 assert.ok(budget<=150*b*b*A**4+1e-12);
 checks+=3;
 const u=(x,t)=>Math.sqrt(q(x+t*A)/q(x))*g(x+t*A);
 for(const t of [.005,.035,.12,.44]){
  const loss=exp(x=>((u(x,t)+u(x,-t))/2-g(x))**2);
  assert.ok(loss<=t**4*budget/4+1e-12);checks++;
 }
}
console.log(checks+" compact reflected-score and symmetric finite-shift checks; not a Wilson simulation");
