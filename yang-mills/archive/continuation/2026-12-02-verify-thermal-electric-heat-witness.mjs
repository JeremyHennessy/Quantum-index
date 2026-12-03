import assert from "node:assert/strict";
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const times=(x,y)=>x.map((v,i)=>v*y[i]);
const scale=(x,c)=>x.map(v=>c*v);
function bess(n,b){let t=1;for(let k=1;k<=n;k++)t*=b/(2*k);let s=t;for(let k=1;k<=500;k++){t*=b*b/(4*k*(n+k));s+=t;if(t<1e-16*s)break;}return s;}
let checks=0;
for(const b of [2,6,15,30,60,100]){
const N=48,n=Array.from({length:N},(_,i)=>i);
const index=n.map(i=>bess(i+1,b)/bess(1,b));
const C=x=>times(x,index.map(v=>v**4));
const root=x=>times(x,index.map(v=>v*v));
const d=n.map(i=>i+b*(bess(i+2,b)/bess(i+1,b)-bess(2,b)/bess(1,b)));
const expM=(x,sgn=1)=>{let y=x, z=x.slice();for(let k=1;k<=300;k++){y=n.map(i=>sgn*b/(4*k)*((y[i-1]||0)+(y[i+1]||0)));z=z.map((v,i)=>v+y[i]);}return z;};
const R=x=>expM(C(expM(x)));
let o=n.map(i=>i===0?1:0);
for(let j=0;j<1600;j++){const y=R(o);o=scale(y,1/Math.sqrt(dot(y,y)));}
const r=dot(o,R(o));const g=expM(o);const xi=scale(root(g),1/Math.sqrt(r));
const m=dot(xi,times(xi,d));const diff=d.map(v=>v-m);
const w=times(xi,diff);
const q=scale(expM(C(times(g,diff))),1/r);
for(const t of [.02,.09,.3]){
 const p=n.map(i=>Math.exp(-t*i*(i+2)/b));
 const f=times(xi,p);
 const cov=dot(w,f);
 const sums=xi.map(v=>v*v);
 let pair=0;
 for(let i=0;i<N;i++)for(let j=0;j<i;j++){const v=sums[i]*sums[j]*(d[i]-d[j])*(p[i]-p[j]);assert.ok(v<=0);pair+=v;checks++;}
 assert.ok(cov<0 && Math.abs(pair-cov)<1e-11);
 // Exact identity after projection exponentiation, numerically sensitive at very large b:
 if(b<=30){
  const inverseVec=expM(times(g,p),-1);
  assert.ok(dot(q,q)*dot(inverseVec,inverseVec)>=cov*cov-1e-9);checks++;
 }
 checks++;
}
}
console.log(checks+" compact one-square heat-witness checks passed; not a continuum simulation");
