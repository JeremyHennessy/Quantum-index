import assert from 'node:assert/strict';
const pi=Math.PI,nx=720;
let q=0;
for(const b of [.25,1,4,16,32,64]) {
 const lf=x=>Math.log(Math.exp(b*(Math.cos(x)-1))+Math.exp(b*(-Math.cos(x)-1)));
 const s=x=>-b*Math.sin(x)*Math.tanh(b*Math.cos(x));
 const r=1/Math.sqrt(b);
 for(let i=0;i<nx;i++){
   const x=2*pi*i/nx;
   const dx=lf(x+r*Math.sign(s(x)))-lf(x);
   assert.ok(dx>=Math.abs(s(x))/Math.sqrt(b)-1.01);
   for(let j=1;j<=8;j++){
     const t=2*pi*j/nx,d=lf(x+t)-lf(x);
     assert.ok(d>=t*s(x)-b*t*t-1e-12&&d<=t*s(x+t)+b*t*t+1e-12);q++;
   }
 }
 const rho=Array.from({length:nx},(_,i)=>Math.exp(2*lf(2*pi*i/nx)));
 const val=Array.from({length:nx},(_,i)=>1+.5*Math.sin(4*pi*i/nx));
 for(let j=1;j<=16;j++){
   let reverse=0,original=0;
   for(let i=0;i<nx;i++){
     const k=(i+j)%nx;
     original+=val[k]**2*(Math.sqrt(rho[i])-Math.sqrt(rho[k]))**2;
     reverse+=val[i]**2*rho[i]*(Math.sqrt(rho[(i-j+nx)%nx]/rho[i])-1)**2;
   }
   assert.ok(Math.abs(reverse-original)<1e-10);q++;
 }
}
console.log(q);
