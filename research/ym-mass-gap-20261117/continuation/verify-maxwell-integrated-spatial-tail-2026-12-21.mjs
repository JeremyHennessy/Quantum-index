// Independent direct radial quadrature versus the twice integrated sharp-cut formula.
let checks=0;
function check(a,b,t=1e-7){if(!Number.isFinite(a)||!Number.isFinite(b)||Math.abs(a-b)>t)throw Error(JSON.stringify({a,b,t}));checks++;}
function q(f,a,b,n=16384){let c=f(a)+f(b);for(let i=1;i<n;i++)c+=(i%2?4:2)*f(a+(b-a)*i/n);return c*(b-a)/(3*n);}
function sinc(x){return x===0?1:Math.sin(x)/x;}
function f(p){return -Math.log(p)-.75+p*p-.25*p**4;}
function g(p){return p===0?0:p*f(p);}
for(let j=1;j<=240;j++){
  let u=j/2;
  let direct=u*u*q(p=>g(p)*Math.sin(u*p),0,1);
  let ibp=q(p=>u*sinc(u*p)-(6*p-5*p**3)*Math.sin(u*p),0,1);
  check(direct,ibp,3e-6);
}
check(q(p=>p*p*(1-p*p)**2,0,1),8/105,1e-13);
check(q(x=>Math.sin(x)**4*Math.cos(x)**2,0,Math.PI/2),Math.PI/32,1e-13);
// Covariance constant from positive on-axis phase-space integral and gamma recursion.
let factorial=1;for(let k=1;k<=7;k++)factorial*=k;
check((8/105)*factorial/(2*Math.PI),192/Math.PI,1e-13);
for(let k=1;k<=24;k++){
  let R=2**(k/3);
  // Shifted Euclidean response times R^3, after u=tan(theta), shift T=1.
  let scaled=(8/Math.PI)*q(x=>Math.max(0,Math.sin(x)-Math.cos(x)/R)**4*Math.cos(x)**2,0,Math.PI/2,4096);
  if(!(scaled>0&&scaled<.25&&.25-scaled<=1/R))throw Error('Euclidean bound');checks++;
}
console.log(checks+" quadrature and normalization checks passed");
