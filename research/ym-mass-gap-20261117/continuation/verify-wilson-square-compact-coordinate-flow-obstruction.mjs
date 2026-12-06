// Positive quadrature for the genuine SU(2) fourfold density at the two centers.
// Analytic proof is in the companion markdown; these are numerical diagnostics.
function j(beta,c){
 const z=(beta*c)**2;
 let q=1,s=1,h=0;
 for(let k=1;k<2048;k++){
   q*=z/(k*(k+1));s+=q;h+=k*q;
   if(k>Math.sqrt(z)&&q<1e-16*s)return [s*Math.exp(-2*beta),2*h/(beta*s)];
 }
 throw Error('series cap');
}
function calc(b,N){
 let A=0,B=0,dA=0,dB=0;
 for(let i=1;i<N;i++){
  const t=Math.PI*i/N,w=Math.sin(t)**2;
  const [u,du]=j(b,Math.cos(t/2)),[v,dv]=j(b,Math.sin(t/2));
  A+=w*u*u;B+=w*u*v;dA+=w*u*u*2*du;dB+=w*u*v*(du+dv);
 }
 return [2*Math.log(A/B),2*(dA/A-dB/B)];
}
let n=0;function check(ok){if(!ok)throw Error('check '+n);n++}
const L=8-4*Math.SQRT2;
for(const b of [.1,1,4,8,16,32,64,128,256]){
 const a=calc(b,1024),c=calc(b,2048),d=calc(b+.00001,2048),e=calc(b-.00001,2048);
 check(a.every(Number.isFinite)&&c.every(Number.isFinite));
 check(a.every((x,i)=>Math.abs(x-c[i])<1e-10));
 check(Math.abs((d[0]-e[0])/.00002-c[1])<1e-7);
 if(b>=16)check(c[1]>0);
 if(b===256)check(Math.abs(c[1]-L)<.01);
 console.log(b,...c);
}
// Geodesic pair bound on the closed simplex; a fixture, not the extremum proof.
for(let a=0;a<=64;a++)for(let b=0;b<=64-a;b++)for(let c=0;c<=64-a-b;c++){
 const d=64-a-b-c;
 check([a,b,c,d].reduce((s,k)=>s+Math.cos(Math.PI*k/64),0)<=2*Math.SQRT2+1e-13);
}
console.log({checks:n,theoreticalDerivative:L});
