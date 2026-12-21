// Numerical sanity checks only, not an enclosure.
import assert from 'node:assert/strict';
function S(f,b,n=12000){let v=f(0)+f(b);for(let i=1;i<n;i++)v+=(i%2?4:2)*f(i*b/n);return v*b/(3*n)}
const J=(z,k)=>S(v=>{let u=Math.exp(v-40);return Math.exp((k+1)*(v-40)-u-z*z/(4*u));},48);
const A=(z,k)=>2*(z/2)**(k+1)*S(v=>Math.exp(-z*Math.cosh(v))*Math.cosh((k+1)*v),45);
const Z=[.0005,.001,.003,.01,.03,.1,.3,.6,1,2,4,8,16,32], E=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]], d=(a,b)=>+(a===b);
let checks=0;function ok(x){assert.ok(x);checks++}
for(const z of Z){
  const a=J(z,1),b=J(z,2);
  for(const [k,m,f] of [[1,a,1],[2,b,2]]){
    const n=A(z,k);
    ok(Math.abs(m-n)<=2e-10*Math.max(m,n));ok(m<=f+1e-11);
    ok(f-m<=z*z/4+1e-11);ok(m<=2**(k+1)*f*Math.exp(-z/Math.SQRT2)+1e-11);
  }
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
    const x=[32,i,j,k],r2=x.reduce((s,w)=>s+w*w,0);
    const h=(a,b,p,q)=>a*d(p,q)/2-b*x[p]*x[q]/r2;
    const G=(i,j,k,l,a,b)=>d(j,l)*h(a,b,i,k)-d(j,k)*h(a,b,i,l)-d(i,l)*h(a,b,j,k)+d(i,k)*h(a,b,j,l);
    for(const [i,j] of E)for(const [k,l] of E){
      const L=(a,b)=>d(a,b)-2*x[a]*x[b]/r2;
      const free=L(i,k)*L(j,l)-L(i,l)*L(j,k);
      ok(Math.abs(G(i,j,k,l,1,2)-free)<5e-15);
      ok(Math.abs(G(i,j,k,l,a,b)-free)<2*z*z+1e-12);
    }
  }
}
console.log({checks});
