import assert from "node:assert/strict";
const factorial=n=>Array.from({length:n},(_,j)=>j+1).reduce((a,b)=>a*b,1);
const choose=(n,k)=>factorial(n)/(factorial(k)*factorial(n-k));
function gPrimeLeft(t,m){const n=2*m,x=n*(t+.5);let q=0;for(let j=0;j<=Math.min(n,Math.floor(x));j++)q+=(-1)**j*choose(n,j)*Math.max(0,x-j)**(n-2);return n*n/factorial(n-2)*q;}
function simpson(f,a,b,N){const d=(b-a)/N;let s=f(a)+f(b);for(let j=1;j<N;j++)s+=(j%2?4:2)*f(a+j*d);return s*d/3;}
const sinc=x=>x===0?1:Math.sin(x)/x;
const near=(a,b,t)=>assert.ok(Math.abs(a-b)<t*(1+Math.abs(b)),[a,b,t].join(" "));
let kernels=0, floors=0, tails=0, distances=0, floors2=0;
for(const m of [2,3,4,5,8]){
 for(const s of [-31,-10,-3,-2,-1,-.3,0,.1,.8,1,1.25,1.5,2,3,9,27,40]){
  let q=0;for(let j=0;j<m;j++){const a=-.5+j/(2*m);q+=simpson(t=>-2*gPrimeLeft(t,m)*Math.sin(s*t),a,a+1/(2*m),400);}
  const h=s*sinc(s/(4*m))**(2*m);
  near(q,h,8e-9);kernels++;
  if(s>=1&&s<=2){assert.ok(h>=Math.cos(.5)**2);floors++;}
  if(s>0){assert.ok(h<=s*Math.min(1,(4*m/s)**(2*m))+1e-12);tails++;}
 }
 for(let j=0;j<=400;j++){const s=1+j/400;assert.ok(s*sinc(s/(4*m))**(2*m)>=Math.cos(.5)**2);floors2++;}
}
for(const beta of [.5,1,2,3]){
 for(let N=1;N<=11;N++){
  const p=1/(1+Math.exp(-beta));let d=0;
  for(let i=0;i<2**N;i++){
   let ones=0,k=i;while(k){ones+=k&1;k>>=1;}
   d+=Math.abs((i===0?1:0)-(1-p)**ones*p**(N-ones));
  }
  near(d,2*(1-p**N),1e-11);distances++;
 }
}
console.log(JSON.stringify({Fourier_kernel_integrals:kernels,explicit_majorant_values:floors,leakage_bounds:tails,grid_floor_checks:floors2,enumerated_trace_distances:distances}));
