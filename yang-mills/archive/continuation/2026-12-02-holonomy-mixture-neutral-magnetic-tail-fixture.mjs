import assert from 'node:assert/strict';
let n=0;
function ok(v){assert.ok(v);n++;}
const pi=Math.PI;
for(const P of [.25,1,8])for(const z of [.0625,.5,1,1.25,2,5,20,70]){
 const r=z*P;
 let image=0;
 const K=Math.max(Math.floor(z), 5000);
 for(let j=-K;j<=K;j++)image+=1/(r*r+j*j*P*P)**2;
 const u=pi*z,cth=1/Math.tanh(u),csch2=Math.exp(-2*u)*4/((1-Math.exp(-2*u))**2);
 const exact=pi/(2*P*r**3)*cth+pi*pi/(2*P*P*r*r)*csch2;
 ok(image>=1/r**4);
 ok(Math.abs(image/exact-1)<2e-6);
 if(z>=1)ok(image>=1/(4*P*r**3));
 if(z>=20)ok(Math.abs(P*r**3*exact-pi/2)<1e-12);
}
const staticVector=[-1,-1,2];
const variance=staticVector.reduce((s,x)=>s+x*x,0)/2;
ok(variance===3);ok(variance/16===3/16);
ok(variance*(1-2**(-6))===189/64);
for(let i=0;i<=60;i++){
 const theta=pi*i/60;
 for(const z of [1,5,50,200]){
  let sum=0;
  for(let j=-80;j<=80;j++){const u=Math.abs(2*pi*j+2*theta)*z;sum+=(1+u+u*u)*Math.exp(-u);}
  ok(sum<8);
  if(i>=3&&i<=57&&z===200)ok(sum<1e-20);
 }
}
console.log(n+' holonomy covariance and Matsubara checks passed');
