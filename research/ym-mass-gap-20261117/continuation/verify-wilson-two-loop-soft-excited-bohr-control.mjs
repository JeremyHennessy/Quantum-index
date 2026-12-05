import assert from 'node:assert/strict';
// Exact local perturbation coefficient identity, common denominator 16*(x-y).
let algebra=0;
for(let x=1n;x<=80n;x++)for(let y=1n;y<=80n;y++)if(x!==y){
 assert((x+y)*(x-y)+(x+y)**2n===2n*x*(x+y));algebra++;
}
assert(5n-(-2n)===7n); // 1/24 and -1/60, denominator 120
function besselRatios(beta){
 const N=8192, v=[0,0,0];
 for(let k=0;k<N;k++){
  const t=2*Math.PI*k/N, w=Math.exp(-2*beta*Math.sin(t/2)**2);
  for(let j=1;j<=3;j++)v[j-1]+=w*Math.cos(j*t);
 }
 return v.map(z=>(z/v[0])**4);
}
const gapCoefficients=[];
for(const beta of [64,128,256,512,1024,2048]){
 const [l0,l1,l2]=besselRatios(beta), e0=(l0+l1)/(8*(l0-l1)), e1=(l1+l0)/(8*(l1-l0))+(l1+l2)/(8*(l1-l2));
 gapCoefficients.push((e0-e1)/beta);
}
assert(Math.abs(gapCoefficients.at(-1)-7/120)<0.0002);
function logResponse(beta,N){
 const h=2,M=N/h, delta=(7/40)*beta**-3, x=h*delta;
 const r=Math.exp(-x), u=-Math.expm1(-x);
 const q=[1,2,3,4].map(j=>4*Math.sin(Math.PI*j/M)**2);
 const K=h**7*(-Math.expm1(-M*x))*(-Math.expm1(-2*x))*r*r/(2*q.reduce((y,z)=>y*(u*u+r*z),1));
 return Math.log(K)-6*(N-2*h)/beta;
}
let scalings=0;
for(const beta of [128,256,512,1024]){
 const a=logResponse(beta,beta), b=logResponse(beta,2*beta);
 const inferred=(logResponse(2*beta,2*beta)-a)/Math.log(2);
 assert(Math.abs(inferred-3)<25/beta);
 assert(logResponse(beta,beta**3)<Math.min(a,b)-beta);scalings+=2;
}
console.log({algebra,gapCoefficients,scalings});
