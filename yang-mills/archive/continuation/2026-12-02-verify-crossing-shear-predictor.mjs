import assert from "node:assert/strict";
let count=0, state=129392;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++};
const one=[1,0,0,0], inv=q=>[q[0],-q[1],-q[2],-q[3]];
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const d=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]));
function su(){const q=Array.from({length:4},()=>2*rnd()-1),r=d(q,[0,0,0,0]);return q.map(x=>x/r);}
for(let z=0;z<256;z++){
 const [U,V,B,C]=Array.from({length:4},su);
 const crossUp=mul(mul(U,C),inv(C));
 ck(d(crossUp,U)<1e-12);
 const crossDown=mul(mul(B,V),inv(C));
 const face=mul(crossDown,inv(U));
 ck(Math.abs(d(crossDown,U)-d(face,one))<1e-12);
 ck(Math.abs(U[0]-crossDown[0])<=.5*d(crossDown,U)*(d(U,one)+d(crossDown,one))+1e-12);
}
for(const L of [3,5,7,11])for(let it=0;it<32;it++){
 const J=4+it%5, half=(L-1)/2, weights=new Map([[0,1]]);
 for(let j=0;j<J;j++){
  const w2=new Map();
  for(const [z,p] of weights)for(let k=-half;k<=half;k++)w2.set(z+k,(w2.get(z+k)||0)+p/L);
  weights.clear(); for(const row of w2)weights.set(...row);
 }
 const step=it-16;
 let total=0,target=0;
 for(const [z,p] of weights){
  const frames=[0,1,2,3].map(k=>Math.sin(k+z));
  const s0=+(z>=step), s1=+(z+L>=step);
  const straight=[0,L*(z+s1),0,-L*(z+s0)];
  const terms=frames.map((h,j)=>straight[j]+h-frames[(j+1)%4]);
  total+=p*terms.reduce((a,b)=>a+b,0);target+=p*L*(s1-s0);
 }
 ck(Math.abs(total-target)<1e-11);
 ck(Math.abs(total)<=L+1e-11);
}
console.log(count+" compact shear and exact frame-cancellation checks passed");
