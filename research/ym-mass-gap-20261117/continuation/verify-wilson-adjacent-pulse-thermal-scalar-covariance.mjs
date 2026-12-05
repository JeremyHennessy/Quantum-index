import assert from 'node:assert/strict';

// Numerical compact class kernel versus derived local Gaussian class average.
function compact(beta) {
  const nmax=Math.ceil(10*Math.sqrt(beta))+2, M=4096;
  const w=[];
  for(let j=1;j<=nmax;j++) {
    let a=0;
    for(let k=0;k<M;k++) {
      const t=2*Math.PI*k/M;
      a+=Math.exp(-2*beta*Math.sin(t/2)**2)*Math.cos(j*t);
    }
    w.push(a);
  }
  const norm=w[0];
  const q=w.map(x=>(x/norm)**4);
  const z=q.reduce((s,x,i)=>s+x*(i+1)**2,0);
  const ch=(j,t)=>t===0?j:Math.sin(j*t)/Math.sin(t);
  return (r,s)=>q.reduce((acc,x,i)=>acc+x*ch(i+1,r/Math.sqrt(beta))*ch(i+1,s/Math.sqrt(beta)),0)/z;
}
function limit(r,s) {
  const u=r*s/4;
  return Math.exp(-(r*r+s*s)/8)*(u===0?1:Math.sinh(u)/u);
}
const betas=[32,128,512,2048], maxima=[];
for(const b of betas) {
  const fn=compact(b);
  let max=0;
  for(let i=0;i<=16;i++)for(let j=0;j<=16;j++){
    const r=i/4,s=j/4,z=fn(r,s);
    assert(z>0 && z<=1+1e-12);
    max=Math.max(max,Math.abs(z-limit(r,s)));
  }
  maxima.push(max);
}
assert(maxima.every((m,i)=>i===0||m<maxima[i-1]/2));
assert(maxima.at(-1)<0.0004);
// Exact Gram check after clearing denominators 4^k(2k+1)!, k<=2.
// Consider the reference measure after absorbing the one-body exponential.
let checked=0;
for(let n=2;n<=9;n++)for(let seed=0;seed<50;seed++) {
  const h=[1920n,80n,1n];
  const m=Array.from({length:5},(_,j)=>Array.from({length:n},(_,i)=>
    BigInt(1+(i*13+seed*3)%11)*BigInt(i+seed%3)**BigInt(j)).reduce((a,b)=>a+b,0n));
  let z=0n,b=0n,c=0n, rhs=0n;
  for(let i=0;i<3;i++){
    z+=h[i]*m[i]**2n;b+=h[i]*m[i]*m[i+1];c+=h[i]*m[i+1]**2n;
    for(let j=i+1;j<3;j++)rhs+=h[i]*h[j]*(m[i]*m[j+1]-m[j]*m[i+1])**2n;
  }
  assert(c*z-b*b===rhs);
  assert(rhs>=h[0]*h[1]*(m[0]*m[2]-m[1]**2n)**2n && rhs>0n);
  checked++;
}
console.log({radialKernel:betas.length*17**2,maxima,exactGram:checked});
