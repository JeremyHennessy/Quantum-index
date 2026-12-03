import assert from "node:assert/strict";
let count=0;
const ck=x=>{assert.ok(x);count++};
const add=(a,b)=>a.map((v,i)=>v+b[i]), scal=(a,t)=>a.map(v=>t*v);
const norm=x=>Math.hypot(...x);
const seed=(u,z,i)=>Math.sin((u+2)*(z+1)+i)+Math.cos((u-1)*(i+3));
for(let trial=0;trial<384;trial++){
 const J=4+trial%9, L=[3,5,7,9,11,13][trial%6], h=(L-1)/2;
 let w=new Map([[0,1]]);
 for(let j=0;j<J;j++){
  const next=new Map();
  for(const [z,p] of w)for(let x=-h;x<=h;x++)next.set(z+x,(next.get(z+x)||0)+p/L);
  w=next;
 }
 let a=[0,0,0], b=[0,0,0], raw=[0,0,0], v=new Map();
 for(const [z,p] of w){
  const X=Array.from({length:4},(_,j)=>Array.from({length:3},(_,i)=>seed(j,z,i)));
  const h1=Array.from({length:4},(_,j)=>Array.from({length:3},(_,i)=>seed(j+2,z,i)));
  const h2=Array.from({length:4},(_,j)=>Array.from({length:3},(_,i)=>seed(j+4,z,i)));
  for(let j=0;j<4;j++){
   raw=add(raw,scal(X[j],p));
   a=add(a,scal(add(X[j],add(h1[j],scal(h1[(j+1)%4],-1))),p));
   b=add(b,scal(add(X[j],add(h2[j],scal(h2[(j+1)%4],-1))),p));
  }
  for(let k=0;k<L;k++)v.set(z+k,(v.get(z+k)||0)+p);
 }
 ck(norm(add(a,scal(raw,-1)))<1e-11);
 ck(norm(add(b,scal(raw,-1)))<1e-11);
 ck(Math.abs(norm(a)**2-norm(b)**2)<1e-10);
 const w2=[...w.values()].reduce((r,x)=>r+x*x,0), v2=[...v.values()].reduce((r,x)=>r+x*x,0);
 ck(v2<=L*L*w2+1e-12);ck(v2*w2**3<10/(L*L*J*J));
 const lambda=20+trial*3, variance=1/lambda, r=1-1.5*variance+.2*variance*variance;
 ck(Math.abs(r**(4*L)+6*L*variance-1)<100*(L*L+L)/(lambda*lambda));
}
console.log(count+" roll, frame-jet, and attenuation checks passed");
