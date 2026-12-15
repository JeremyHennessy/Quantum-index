import assert from 'node:assert/strict';
// Exact debit exponents: T=z^-1/2, tail <= C*T^-N,
// after dividing the signed O(z) source by z^2.
let exact=0;
for(let n=4;n<=20;n++){
 assert.ok(n-2>=2); // doubled exponent N/2-1 >= 1
 ++exact;
}
for(let m=1;m<=16;m++)for(let j=0;j<=m;j++){
 // z=2^-m, x=d/z=2^j. Split T=min(z^-1/2,x)
 // T^-2=max(z,x^-2) <= z+x^-1 for x>=1.
 const den=1n<<BigInt(2*m), zz=den>>BigInt(m), inverse=den>>BigInt(j);
 const square=den>>BigInt(2*j);
 assert.ok((zz>square?zz:square)<=zz+inverse); ++exact;
}
// Independently illustrate the analytical pendulum selection and first coefficient.
// In recurrence units y'=+kappa sin(phi), stable phase pi.
// Midpoints in angle: this quadrature is not used by the theorem.
function rot(E,k,N) {
 let T=0,C=0,t=0;const h=2*Math.PI/N;
 let intervals=[];
 for(let j=0;j<N;j++){
  const a=(j+.5)*h,dt=h/Math.sqrt(2*(E+k*Math.cos(a)));
  intervals.push([Math.cos(a),dt]);T+=dt;
 }
 for(const [c,dt] of intervals){C+=c*Math.cos(2*Math.PI*(t+.5*dt)/T)*dt;t+=dt;}
 return [2*Math.PI/T,C/T];
}
let numerical=0;
for(const k of [.1,1,12,24]) {
 let prev=0;
 for(const r of [1.01,1.1,1.5,2,4,16,64]){
  const [w,c]=rot(r*k,k,4096), [w2,c2]=rot(r*k,k,8192);
  assert.ok(w>prev && c>0 && Math.abs(w-w2)<1e-8 && Math.abs(c-c2)<2e-6);
  prev=w; numerical++;
 }
 for(const target of [.17,1,4,13]){
  let lo=k,hi=k+256;
  // Avoid numerical claims exponentially close to the separatrix.
  if(rot(k*(1+1e-8),k,4096)[0]>=target)continue;
  for(let i=0;i<44;i++){const mid=(hi+lo)/2;if(rot(mid,k,2048)[0]>target)hi=mid;else lo=mid;}
  assert.ok(Math.abs(rot((lo+hi)/2,k,8192)[0]-target)<2e-5);
  numerical++;
 }
}
console.log(JSON.stringify({exact,numerical}));
