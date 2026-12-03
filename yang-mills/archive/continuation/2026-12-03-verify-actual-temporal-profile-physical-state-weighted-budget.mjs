import assert from "node:assert/strict";
let seed=34119;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const sum=a=>a.reduce((x,y)=>x+y,0);
for(let j=0;j<1024;j++){
 const n=4,beta=3+r()*2;
 let raw=Array.from({length:n},()=>Array.from({length:n},()=>.1+r()));
 raw=raw.map((row,x)=>row.map((p,y)=>(p+raw[y][x])/2));
 const Z=sum(raw.flat()),P=raw.map(row=>row.map(p=>p/Z));
 const f=raw.map(()=>r()*2-1);
 const F=raw.map(row=>row.map(()=>2*beta*r()));
 const k=(g)=>sum(P.flatMap((row,x)=>row.map((p,y)=>p*g(x,y))));
 const D=k((x,y)=>(f[x]-f[y])**2)/2;
 for(const h of [1,2]){
  const q=k((x,y)=>F[x][y]**h*f[x]**2),cross=k((x,y)=>F[x][y]**h*f[x]*f[y]);
  assert.ok(Math.abs(q-cross)<=Math.sqrt(q*2*D*(2*beta)**h)+1e-10);
  const H=[[0,1],[2,3]];
  for(const inds of H){
   const mask=x=>inds.includes(x)?1:0;
   const w=k(x=>mask(x)),mu=k((x,y)=>mask(x)*F[x][y])/w,fs=k(x=>mask(x)*f[x])/w;
   const Q_H=k(x=>mask(x)*(f[x]-fs)**2);
   const left=k(x=>mask(x)*mu**h*f[x]**2);
   const right=2*k((x,y)=>mask(x)*F[x][y]**h*f[x]**2)+3*(2*beta)**h*Q_H;
   assert.ok(left<=right+1e-10);
  }
 }
}
console.log("PASS: 2048 one-step action-weight and 4096 conditional profile tests.");
