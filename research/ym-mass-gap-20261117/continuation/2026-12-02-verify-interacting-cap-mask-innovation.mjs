import assert from "node:assert/strict";
let checks=0;
const d=(x,y)=>x.reduce((z,w,i)=>z+w*y[i],0),s=(x,y)=>x.map((w,i)=>w-y[i]);
let seed=1121;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
const unit=(a)=>{const n=Math.hypot(...a);return a.map(v=>v/n);};
for(let j=0;j<400;j++){
 const q=unit([1,.01*r(),.01*r(),.01*r()]),p=unit([1,-.01*r(),-.01*r(),-.01*r()]);
 const a=[r(),r(),r(),r()],b=[r(),r(),r(),r()];
 const v=a.map((w,i)=>w-d(a,q)*q[i]),w=b.map((z,i)=>z-d(b,p)*p[i]);
 const m=d(v,v)+d(w,w),lhs=d(q,p)*m-2*d(v,w),z=s(v,w);
 assert.ok(Math.abs(lhs-(d(z,z)-(1-d(q,p))*m))<1e-13);
 assert.ok(lhs>=-(1-d(q,p))*m-1e-13);
 checks+=2;
}
for(let t=0;t<50;t++){
 const n=32;const bad=Array.from({length:n},()=>r()<.08);
 const freeze=bad.map((v,i)=>v||bad[(i+n-1)%n]||bad[(i+1)%n]);
 assert.ok(freeze.filter(Boolean).length<=3*bad.filter(Boolean).length);
 for(let i=0;i<n;i++)if(!freeze[i])assert.ok(!bad[(i+n-1)%n]&&!bad[i]&&!bad[(i+1)%n]);checks++;
}
console.log(checks+" paired Hessian and retained-mask arithmetic checks");
