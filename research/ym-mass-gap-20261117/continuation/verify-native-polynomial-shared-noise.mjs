import assert from 'node:assert/strict';
const c=(j,l)=>{let a=0,b=0;const n=8192;for(let k=0;k<n;k++){const t=Math.PI*(k+.5)/n,w=Math.exp(l*(Math.cos(t)-1))*Math.sin(t);a+=w*Math.sin((j+1)*t);b+=w*Math.sin(t);}return a/(b*(j+1));};
let n=0;for(const l of [100,200,400,800,1600]){const s=c(2,l),t=c(4,l);for(let j=0;j<=64;j++){
 const x=j/64,a=4*x*x-1,b=16*x**4-12*x*x+1,m=(1+s*a)/4,m4=(2+3*s*a+t*b)/16;
 const dd=(m4-m*m)/(s*s),lead=4*x*x*(1-x*x)/l;
 assert.ok(dd>=-1e-12&&Math.abs(dd-lead)<25/l**2);n++;
}}
console.log(n+" repeated-link covariance and positive gradient checks passed");
