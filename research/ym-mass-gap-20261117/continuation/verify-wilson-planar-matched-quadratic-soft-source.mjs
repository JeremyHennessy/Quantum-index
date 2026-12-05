// Exact fourth-degree Gaussian quadrature and planar scaling diagnostics.
import assert from "node:assert/strict";
const ns=[-Math.sqrt(3),0,Math.sqrt(3)], ws=[1/6,2/3,1/6];
let wick=0, mesh=0, weights=0, spectral=0;
const close=(a,b,t=2e-12)=>assert.ok(Math.abs(a-b)<t*(1+Math.abs(b)));
for(let i=1;i<=1800;i++){
 const k=8*i/1800,w=2*Math.asinh(Math.sqrt(k)/2),r=Math.exp(-w),v=Math.sqrt(k/(k+4));
 let a=0,d=0;
 for(let j=0;j<3;j++)for(let l=0;l<3;l++){
  const x=Math.sqrt(v)*ns[j],y=Math.sqrt(v)*(r*ns[j]+Math.sqrt(1-r*r)*ns[l]);
  const H=(y*y/v-1)/Math.sqrt(2);
  a+=ws[j]*ws[l]*H*(x*x+y*y)/4;
  d+=ws[j]*ws[l]*H*(y-x)**2/(2*k);
 }
 close(a,v*(1+r*r)/(2*Math.sqrt(2)));close(d,v*r/Math.sqrt(2));
 close(d-a,-v*(1-r)**2/(2*Math.sqrt(2)));wick++;
}
for(const b of [5000,13000,50000]){
 for(let p=1;p<=18;p++)for(let q=1;q<=18;q++){
  const al=Math.PI**2*(p*p+q*q);
  const k=4*(Math.sin(Math.PI*p/(2*(b+1)))**2+Math.sin(Math.PI*q/(2*(b+1)))**2);
  const w=2*Math.asinh(Math.sqrt(k)/2),r=Math.exp(-w),v=Math.sqrt(k/(k+4));
  close(b*2*w,2*Math.sqrt(al),0.0015);
  close(b*(-Math.expm1(-2*w)),b*2*w,0.02);spectral++;
  close(b**4*3*v*v/(2*b*b),3*al/8,0.002);
  close(b**8*3*v*v*(1-r)**4/(8*b*b),3*al**3/32,0.07);weights+=2;mesh++;
 }
}
console.log(JSON.stringify({wick,mesh,weights,spectral}));
