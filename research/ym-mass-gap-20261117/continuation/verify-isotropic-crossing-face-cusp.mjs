// Gaussian limit only: cross-check a spectral decomposition against the Stieltjes integral.
const a=6/(32**1.5), b=Math.sqrt(3.5)/32, v=x=>Math.sqrt(x/(x+4));
function spectral(l){
 const delta=Math.hypot(4*(1-l),Math.sqrt(8*l)), hi=(4+4*l+delta)/2, lo=14*l/hi;
 const w=(2*l)/(delta*(hi-4*l));
 return ((1-w)*v(hi)+w*v(lo)-v(4))/2;
}
function quadrature(l,n){
 let c=0,d=0;
 for(let k=0;k<n;k++){
  const t=4*Math.sin((k+0.5)*Math.PI/(2*n))**2, q=(t+4)**-2, D=4-2/(t+4);
  c+=q*t/(t+l*D);d+=q*l*D/(t+l*D);
 }
 return [c/n,d/n];
}
function check(x,msg){if(!x)throw Error(msg)}
const rows=[];let probes=0;
for(let k=0;k<=256;k++){
 const l=10**(-4*k/256), n=2048, [c,d]=quadrature(l,n), s=spectral(l);probes+=n;
 check(s<0 && Math.abs(s+l*c)<1e-13,"matrix");
 check(Math.abs(a-c-d)<1e-13,"zero slope");
 if(k%64===0)rows.push([l,s,1.5*s*s,d/Math.sqrt(l)]);
}
for(const l of [1e-5,1e-6,1e-7,1e-8]){
 const [c,d]=quadrature(l,131072);probes+=131072;
 check(Math.abs(d/Math.sqrt(l)-b)<0.2*Math.sqrt(l),"nonanalytic term");
 rows.push([l,1.5*(l*c)**2,d/Math.sqrt(l)]);
}
console.log({a,b,covarianceSlope:1.5*a*a,probes,rows});
