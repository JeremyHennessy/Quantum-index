import assert from 'node:assert/strict';
let n=0;
const f=k=>{let z=0;for(let j=1;j<160;j++)z+=2**(-6*j)*Math.exp(-k*2**(-j))/j**2;return z;};
for(let J=3;J<85;J++)for(const a of [1,1.15,1.6,1.99]){
 const k=a*2**J,w=k**6*(Math.log2(k))**2*f(k);
 assert.ok(w>.1&&w<20000);n++;
}
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],I=[1,0,0,0];
const W=(t,k)=>[Math.cos(t),...[0,1,2].map(i=>i===k%3?Math.sin(t)*(k<3?1:-1):0)];
for(let j=1;j<=48;j++){
 const h=Math.cos(.31*j),v=[h,Math.sqrt(1-h*h),0,0],a=.03*j,r=Math.cos(a);
 let s=0;for(let k=0;k<6**4;k++){
  let b=k,P=I;
  for(let e=0;e<4;e++){P=p(P,p(W(a,b%6),e===2?v:I));b=Math.floor(b/6);}
  s+=P[0];
 }
 assert.ok(Math.abs(s/(6**4)-r**4*h)<1e-12);n++;
}
console.log(n+" logarithmic-tail arithmetic and compact noisy-cycle moment checks passed");
