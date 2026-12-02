import assert from "node:assert/strict";
const qmul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qc=a=>[a[0],-a[1],-a[2],-a[3]];
const u=(x,y)=>[x+y, x-y];
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
let seed=75843;function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function nv(d){const x=Array.from({length:d},()=>2*r()-1);const n=Math.hypot(...x);return x.map(v=>v/n);}
const qp=(t,n)=>[Math.cos(t),...n.map(v=>v*Math.sin(t))];
const phi=(w,t)=>{
 const d=Math.cosh(t)-w[0]*Math.sinh(t);
 return [(w[0]*Math.cosh(t)-Math.sinh(t))/d,...w.slice(1).map(v=>v/d)];
};
let checks=0;
for(let m=0;m<200;m++){
 const center=nv(4),theta=m%2===0?Math.PI*r():.02*r(), n=nv(3);
 const w=qp(theta,n),U=qmul(w,center);
 const q=qp(m%3===0?.02*r():Math.PI*r(),nv(3)),V=qmul(qc(U),q);
 for(const s of [.004,.03,.14,.42]){
   const c=Math.cos(s),den=c*c+w[0]*w[0]*Math.sin(s)**2;
   const re=[w[0]/den,...w.slice(1).map(v=>v*c/den)];
   const err=Math.abs(qmul(qmul(re,center),V)[0]-q[0]);
   assert.ok(err<=5*s*s*((1-w[0])+(1-q[0]))+1e-12);
   const a=phi(w,s),b=phi(a,-s);
   assert.ok(b.every((v,i)=>Math.abs(v-w[i])<1e-12));
   const rho=Math.tan(theta/2),j=(Math.exp(s)*(1+rho*rho)/(1+Math.exp(2*s)*rho*rho))**3;
   assert.ok(Math.abs(j-1/(Math.cosh(s)-w[0]*Math.sinh(s))**3)<1e-12);
   checks+=3;
 }
}
console.log(checks+" radial compact Möbius, action-chord and Haar Jacobian checks");
