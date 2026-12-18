// Deterministic independent quaternion checks for the seven-face two-link update.
let checks=0,cases=0,rare=0,cancelled=0,seed=2274017;
const ck=(v,m)=>{if(!v)throw Error(m);checks++};
function prng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32*2-1}
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const unit=a=>{const r=Math.hypot(...a);return a.map(x=>x/r)};
const conj=x=>[x[0],-x[1],-x[2],-x[3]];
const E=(x,t)=>[Math.cos(t),...x.slice(1).map(y=>y*Math.sin(t))];
for(let i=0;i<20000;i++){
 const P=i%753===0?[1,0,0,0]:i%903===0?[-1,0,0,0]:unit(Array.from({length:4},prng)),v=P.slice(1);
 const pidx=v.reduce((u,w,i,a)=>Math.abs(w)<Math.abs(a[u])?i:u,0),axis=[0,0,0];axis[pidx]=1;
 const Y=v.every(x=>x===0)?[0,0,1,0]:[0,...unit([v[1]*axis[2]-v[2]*axis[1],v[2]*axis[0]-v[0]*axis[2],v[0]*axis[1]-v[1]*axis[0]])];
 const X=mul(P,Y);
 ck(Math.abs(X[0])<1e-12,"mixed singular unit axis");
 ck(Math.abs(Math.hypot(...X)-1)<1e-12,"mixed vector norm");
 ck(Math.abs(mul(mul(X,P),Y)[0]+1)<1e-12,"maximal negative mixed coefficient");
 const A=i%19===0?[conj(P).map(x=>-x),[1,0,0,0],[-1,0,0,0]]:Array.from({length:3},()=>unit(Array.from({length:4},prng)));
 const B=Array.from({length:3},()=>unit(Array.from({length:4},prng)));
 const ze=P[0]+A.reduce((s,x)=>s+x[0],0),zf=P[0]+B.reduce((s,x)=>s+x[0],0);
 const r=Math.hypot(...P.map((v,j)=>v+A.reduce((s,x)=>s+x[j],0)));
 if(i%19===0){ck(Math.abs(ze)<1e-12,"zero staple longitudinal projection");if(r<1e-12)cancelled++}
 const W=t=>7-mul(mul(E(X,t),P),E(Y,-t/4))[0]-A.reduce((s,x)=>s+mul(E(X,t),x)[0],0)-B.reduce((s,x)=>s+mul(E(Y,t/4),x)[0],0);
 const h=.0003, dd=(W(h)+W(-h)-2*W(0))/h**2;
 ck(Math.abs(dd-(ze+zf/16-.5))<2e-7,"independent symmetric curvature check");
 if(ze<.25){
  const d=.25-ze, step=Math.sqrt(6*d/32);
  ck(W(0)-Math.min(W(step),W(-step))+3e-12>=3*d*d/64,"explicit energy reduction");cases++;
  if(ze<=.125){ck(W(0)-Math.min(W(step),W(-step))+3e-12>=3/4096,"uniform threshold");rare++;}
 }
}
console.log({checks,cases,rare,cancelled});
