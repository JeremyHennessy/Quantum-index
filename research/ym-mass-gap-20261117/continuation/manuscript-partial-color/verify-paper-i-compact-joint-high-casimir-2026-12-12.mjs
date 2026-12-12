// node verify-paper-i-compact-joint-high-casimir-20261212.mjs
import assert from 'node:assert/strict';
const C=(r=0,i=0)=>[r,i], plus=(a,b)=>C(a[0]+b[0],a[1]+b[1]), times=(a,b)=>C(a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]);
const adj=a=>a[0].map((_,i)=>a.map(r=>C(r[i][0],-r[i][1])));
const mul=(a,b)=>a.map(r=>b[0].map((_,i)=>r.reduce((z,x,j)=>plus(z,times(x,b[j][i])),C())));
const diag=a=>a.map((r,i)=>a.map((_,j)=>i===j?r:C()));
const reTr=a=>a.reduce((z,r,i)=>z+r[i][0],0)/a.length;
const close=(a,b)=>assert(Math.abs(a-b)<1e-10*(1+Math.abs(b)),a+' != '+b);
let seed=42;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
function mix(n){
 let a=diag(Array(n).fill(C(1)));
 for(let j=0;j<2*n-1;j++){
  const k=j%n,l=(j+1)%n,t=6*rand(),p=6*rand(),c=Math.cos(t),s=Math.sin(t);
  const b=diag(Array(n).fill(C(1)));
  b[k][k]=b[l][l]=C(c);b[k][l]=C(s*Math.cos(p),s*Math.sin(p));b[l][k]=C(-s*Math.cos(p),s*Math.sin(p));a=mul(a,b);
 }return a;
}
let words=0,jensen=0,costs=0,rates=0;
for(const n of [2,3,4]) for(let i=0;i<320;i++){
 const a=mix(n),b=mix(n),x=mix(n),y=mix(n);
 const t=1.7*rand(),s=1.7*rand();
 const spectrum=Array.from({length:n},(_,j)=>j===0?1:j===n-1?-1:0);
 const ex=t=>diag(spectrum.map(v=>C(Math.exp(t*v))));
 const chain=(...a)=>a.reduce(mul);
 const args=(u,v)=>[x,ex(u),adj(x),a,y,ex(v),adj(y),b];
 const invArgs=(u,v)=>[adj(b),y,ex(-v),adj(y),adj(a),x,ex(-u),adj(x)];
 const face=(u,v)=>.5*(reTr(chain(...args(u,v)))+reTr(chain(...invArgs(u,v))));
 close(face(t,s),face(-t,-s));
 assert(Math.abs(face(t,s)-face(0,0))<=Math.cosh(t+s)-1+1e-12);
 assert(Math.cosh(t+s)-1<=.5*(Math.cosh(2*t)+Math.cosh(2*s)-2)+1e-12);
 words++;costs++;
}
for(let j=0;j<=35;j++)for(const t of [0,.1,.25,.6]){
 const v=Array.from({length:j+1},(_,i)=>j-2*i);
 close(v.reduce((a,x)=>a+x*x,0)/v.length,j*(j+2)/3);
 assert(v.reduce((a,x)=>a+Math.cosh(t*x),0)/v.length>=Math.cosh(t*Math.sqrt(j*(j+2)/3))-1e-12);jensen++;
}
for(let m=0;m<=30;m++)for(const t of [0,.13,.35]){
 let s2=0,z=0,M=0;
 for(let k=0;k<=m;k++)for(let l=0;l<=m-k;l++){
  const n=m-k-l, u=(k-l)/Math.SQRT2,v=(k+l-2*n)/Math.sqrt(6);
  s2+=7*u*u+v*v;M+=7*Math.cosh(t*u)+Math.cosh(t*v);z+=8;
 }
 close(s2/z,m*(m+3)/12);
 assert(M/z+1e-12>=Math.cosh(t*Math.sqrt(m*(m+3)/12)));jensen++;
}
for(let j=-48;j<=84;j++){
 const r=2**(j/4), val=r*Math.asinh(r)-r*r/(Math.hypot(1,r)+1);
 assert(val>=.25*r*Math.log1p(r));rates++;
}
console.log(JSON.stringify({words,jensen,costs,rates}));
