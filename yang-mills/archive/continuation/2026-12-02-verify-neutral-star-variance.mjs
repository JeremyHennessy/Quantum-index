import assert from "node:assert/strict";
let count=0,state=53828;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++};
const add=(a,b)=>a.map((v,i)=>v+b[i]), sc=(q,s)=>q.map(x=>s*x), n=q=>Math.hypot(...q);
for(let i=0;i<512;i++){
 const u=Array.from({length:6},()=>{const q=Array.from({length:4},()=>2*rnd()-1);return sc(q,1/n(q));});
 const S=u.reduce(add,[0,0,0,0]), sq=u.map(q=>n(add(S,sc(q,-1)))**2);
 ck(Math.abs(sq.reduce((a,b)=>a+b,0)/6-1-(2/3)*n(S)**2)<1e-12);ck(Math.max(...sq)>=1-1e-12);
}
function radial(k){
 let Z=0,x=0,x2=0,y1=0,y2=0;
 const N=32000, end=Math.min(2*(1+k),55);
 for(let i=0;i<N;i++){
  const y=(i+.5)*end/(N*(1+k)), z=1-y;
  const w=Math.exp(-k*y)*Math.sqrt(y*(2-y));
  Z+=w;x+=w*z;x2+=w*z*z;y1+=w*y;y2+=w*y*y;
 }
 return [x/Z,y2/Z-(y1/Z)**2,(2*y1-y2)/(3*Z)];
}
for(const k of [0,.05,.2,.6,1,2,4,8,16,32,64,128,256,512]){
 const [r,v,t]=radial(k);
 ck(v*(1+k)**2>.1);ck(v*(1+k)**2<4);
 ck(t*(1+k)>.15);ck(k===0||r/(k/(1+k))>.19);
}
for(const s0 of [1,1.2,2,3,4,5])for(const beta of [1,2,10,30])
 for(const x of [-.999,-.95,-.5,0,.5,.999]){
  const s=Math.sqrt(1+s0*s0+2*s0*x), [r,v]=radial(beta*s);
  const deriv=s0/s*(r+beta*s*v);
  ck(deriv>.1);
 }
console.log(count+" six-staple and compact angular-variance checks passed");
