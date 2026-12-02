import assert from 'node:assert/strict';
let n=0;const ck=v=>{assert.ok(v);n++;};
// Nonzero signed real test profile represented by a smooth model Fourier
// modulus for the scalar kernel check; not a simulated Wilson source.
function f(y){
 let x=0,z=0;const N=1800;
 for(let j=0;j<N;j++){
  const q=(j+.5)*10/N,E=Math.hypot(q,y);
  const a=Math.exp(-.4*E)*(-Math.expm1(-.6*E))/(.6*E);
  const w=q**6*Math.exp(-q*q)*a*a/(2*E);
  x+=q*q*w; z+=w;
 }
 return [y*y*x/3,y**4*z];
}
for(const y of [.0001,.001,.008,.035,.1,.25,.45,.7,1,1.2,2,3,6,12,25,50]){
 const [a,b]=f(y);
 let p=0;
 for(let j=0;j<=18;j++)p+=4**(-j)*f(2**j*y)[1];
 ck(a<=20*p); ck(b<=80*f(y/2)[0]);
}
for(const M of [4,8,12,16]) {
 const Y=Array.from({length:M},(_,i)=>1/(i+1)**4);
 let x=0,y=0;
 for(let j=0;j<M;j++){y+=2**j*Y[j];for(let k=j;k<M;k++)x+=2**j*4**(j-k)*Y[k];}
 ck(x>=y&&x<=y/(1-1/8));
}
console.log(n+" scalar versus mixed shell checks passed");
