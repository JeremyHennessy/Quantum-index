import assert from "node:assert/strict";
let count=0;
const ck=x=>{assert.ok(x);count++};
for(const n of [8,10,12]) for(const beta of [.1,.4,.9,1.6]){
 const N=1<<n, spins=(x,i)=>((x>>((i+n)%n))&1)?1:-1;
 const mu=Array.from({length:N},(_,x)=>{
  let H=0;for(let i=0;i<n;i++)H+=spins(x,i)*spins(x,i+1);
  return Math.exp(beta*H);
 });
 const Z=mu.reduce((a,b)=>a+b,0);
 const F=Array.from({length:N},(_,x)=>spins(x,0));
 const G=Array.from({length:N},(_,x)=>spins(x,n/2));
 function apply(g){
  return g.map((z,x)=>{
   let out=0;
   for(let i=0;i<n;i++){
    const l=spins(x,i), y=x^(1<<i), ni=spins(x,i-1)+spins(x,i+1);
    const prob=1/(1+Math.exp(2*beta*l*ni));
    out+=prob*(z-g[y]);
   }
   return out;
  });
 }
 const dot=(a,b)=>a.reduce((v,x,i)=>v+x*b[i]*mu[i]/Z,0);
 ck(Math.abs(dot(F,apply(G))-dot(apply(F),G))<1e-9);
 ck(dot(F,apply(F))>0);
 let v=G;for(let k=1;k<=n/2;k++){v=apply(v);ck(Math.abs(dot(F,v))<1e-8);}
}
for(const s of [0,.1,.5,1,3,6])for(const beta of [1,2,4,8,12,24]){
 let Z=0,m=0,f=0;
 for(let j=0;j<16000;j++){
  const t=Math.PI*(j+.5)/16000,x=Math.cos(t),y=Math.sin(t)**2;
  const w=y*Math.exp(beta*s*(x-1));Z+=w;m+=x*w;f+=s*s*y*w;
 }
 ck(Math.abs(beta*f/Z-3*s*m/Z)<1e-10*(1+s));
}
for(const d of [8,16,32,64,128,256,512]){
 const Dt=d/32;let u=1;
 for(let j=1;j<=d;j++)u*=Dt/j;
 const b=u/(1-Dt/(d+1));
 ck(b<Math.exp(-d));
}
console.log(count+" reversible locality and compact force checks passed");
