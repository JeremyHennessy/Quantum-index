import assert from "node:assert/strict";
let count=0, state=654321;
const ck=x=>{assert.ok(x);count++};
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const len=a=>Math.hypot(...a), chord=(a,b)=>len(a.map((x,i)=>x-b[i]));
const inv=a=>[a[0],-a[1],-a[2],-a[3]];
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
function q(){const a=Array.from({length:4},()=>2*rnd()-1),r=len(a);return a.map(x=>x/r);}
const one=[1,0,0,0];
for(let rep=0;rep<256;rep++){
 const n=Array.from({length:4},q), a=Array.from({length:4},q), h=Array.from({length:4},q);
 const b=h.map((v,i)=>mul(mul(n[i],v),inv(n[(i+1)%4])));
 const side=a.map((v,i)=>mul(v,inv(b[i])));
 const U=a.reduce(mul,one), V=b.reduce(mul,one), H=h.reduce(mul,one), A=chord(U,V);
 ck(Math.abs(V[0]-H[0])<1e-12);
 for(let i=0;i<4;i++)ck(Math.abs(chord(a[i],b[i])-chord(side[i],one))<1e-12);
 ck(A<=side.reduce((s,v)=>s+chord(v,one),0)+1e-12);
 ck(Math.abs(U[0]-V[0])<=chord(U,one)*A+A*A/2+1e-12);
}
for(let j=0;j<64;j++){
 const k=j===0?0:Math.exp(j/6-3), K=1+k, end=Math.min(2*K,50), n=24000;
 let norm=0,s1=0,s2=0,t=0,left=0,right=0;
 for(let i=0;i<n;i++){
   const y=(i+.5)*end/n,x=y/K, w=Math.exp(-k*x)*Math.sqrt(x*(2-x));
   norm+=w;s1+=w*y;s2+=w*y*y;t+=w*y*(2-x)/3;
   if(.125<=y&&y<=.25)left+=w;
   if(.5<=y&&y<=.75)right+=w;
 }
 ck(s2/norm-(s1/norm)**2>.1);
 ck(t/norm>.1);
 ck(left/norm>.001);
 ck(right/norm>.001);
}
console.log(count+" compact-prism and radial checks passed");
