import assert from 'node:assert/strict';
let state=1717,checks=0;
const next=()=>{state=(1664525*state+1013904223)>>>0;return (state+0.5)/2**32;};
const unit=v=>{const n=Math.hypot(...v);return v.map(w=>w/n);};
const dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i],0);
const ck=x=>{assert.ok(x);checks++;};
const mat=([w,x,y,z])=>[1-2*(y*y+z*z),1-2*(x*x+z*z),1-2*(x*x+y*y)];
for(let k=0;k<160;k++){
 const eps=k%2?.05:.72;
 const q=Array.from({length:6},()=>{
   const p=unit(Array.from({length:3},()=>2*next()-1)),theta=eps*next();
   return [Math.cos(theta),...p.map(x=>Math.sin(theta)*x)];
 });
 let u=0,adj=0;
 for(let i=0;i<6;i++)for(let j=0;j<i;j++){
   const x=q[i],y=q[j],r=dot(x,y);
   ck(r>0); ck(1-r<=2*(2-x[0]-y[0])+1e-13);
   ck(Math.abs(Math.abs(dot(x.map(v=>-v),y))-Math.abs(r))<1e-13);
   u+=1-Math.abs(r);adj+=4*(1-r*r);
 }
 const s=Math.sqrt(36-2*u);
 ck(Math.abs(6-s-adj/48)<=u*u/3+1e-13);
 const q0=q[0];ck(Math.abs(mat(q0).reduce((s,v)=>s+v,0)-(4*q0[0]*q0[0]-1))<1e-13);
}
function radial(k){
 let a=0,b=0;
 const top=Math.min(2*k,60),n=24000;
 for(let i=0;i<n;i++){
   const z=top*(i+0.5)/n, w=Math.exp(-z)*Math.sqrt(z*(2-z/k));
   a+=w;b+=z*w;
 }
 return b/a;
}
for(const k of [8,16,32,64,128,256,512])ck(Math.abs(radial(k)-1.5)<1/k);
console.log(checks+" compact checks passed");
