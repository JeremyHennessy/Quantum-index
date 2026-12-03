import assert from "node:assert/strict";
let count=0, state=80121;
const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++}, one=[1,0,0,0];
const len=q=>Math.hypot(...q), diff=(a,b)=>len(a.map((x,j)=>x-b[j])), scale=(q,k)=>q.map(x=>k*x);
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const mean=(q,w)=>one.map((_,j)=>q.reduce((s,t,k)=>s+t[j]*w[k],0));
for(let j=0;j<256;j++){
 const c=Array.from({length:18},()=>.001+.1*rnd()), s=c.reduce((a,b)=>a+b,0), K=.49/s;
 let x=K, sum=0;
 for(const u of c){const z=x+u*x*x;ck(1/z>=1/x-u-1e-12);x=z;sum+=u;ck(x<=2*K&&1/x>=1/K-sum-1e-12);}
 const W=Array.from({length:9},()=>rnd()+.01), a=W.reduce((s,z)=>s+z,0), w=W.map(t=>t/a);
 const X=Array.from({length:4},()=>w.map(()=>{const q=[1,2*rnd()-1,2*rnd()-1,2*rnd()-1];return scale(q,1/len(q))}));
 const mu=X.map(x=>mean(x,w)), v=mu.map(x=>1-len(x)**2);
 let r=0;
 for(let u=0;u<4;u++)for(let vj=u+1;vj<4;vj++)r+=Math.sqrt(v[u]*v[vj]);
 const P=X[0].map((_,i)=>X.map(x=>x[i]).reduce(mul,one));
 ck(diff(mean(P,w),mu.reduce(mul,one))<=r+1e-12);
 ck(diff(mean(P,w),mu.map(x=>scale(x,1/len(x))).reduce(mul,one))<=r+mu.reduce((s,x)=>s+1-len(x),0)+1e-12);
}
console.log(count+" nonlinear majorant and quaternion cancellation checks passed");
