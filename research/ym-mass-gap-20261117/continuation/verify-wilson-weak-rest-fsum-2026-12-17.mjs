import assert from 'node:assert/strict';
let seed=27331,checks=0;
const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const mult=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
for(let j=0;j<8192;j++){
 const r=Array.from({length:4},()=>2*rnd()-1),q=r.map(x=>x/Math.hypot(...r)),s=1-q[0], its=[];
 for(let k=1;k<=3;k++){
   const u=[0,0,0,0];u[k]=1;
   its.push(mult(u,q)[0]**2);assert(Math.abs(mult(u,q)[0]**2-mult(q,u)[0]**2)<1e-14);checks++;
 }
 assert(Math.abs(its.reduce((x,y)=>x+y,0)-(2*s-s*s))<1e-14);checks++;
}
for(let e=-24;e<=24;e++)for(let j=1;j<=127;j++){
 const r=2**e,w=(j/32)*r,K=w/((w*w+r*r)*(w*w+4*r*r)*(w*w+9*r*r));
 assert(K<=w/(36*r**6)*(1+1e-13));assert(K<=w**(-5)*(1+1e-13));
 // K/w decreases with w, attaining 1/(36*r^6) only at zero.
 const v=2*w,F=1/((v*v+r*r)*(v*v+4*r*r)*(v*v+9*r*r));
 assert(F<=K/w);checks+=3;
}
console.log(checks+" checks passed");