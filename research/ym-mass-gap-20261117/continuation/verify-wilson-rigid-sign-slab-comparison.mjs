import assert from 'node:assert/strict';
const eig=(x,y,z)=>[(x+z+Math.hypot(x-z,2*y))/2,(x+z-Math.hypot(x-z,2*y))/2];
let margins=0,blocks=0,negs=0;
for(const r of [.01,.1,.3,.52,.7,.88,.98,.999])for(const cut of [.0001,.01,.05,.15,.24,.3]){
 const x=(1+r)/2,y=(1-r)/2,z=x;
 const p=x*(1-cut),q=y*(1-cut/2),s=z*(1-cut*.4);
 const v=eig(p,q,s);
 const diff=eig(x-p,y-q,z-s),δ=Math.max(...diff.map(Math.abs));
 assert(v[0]>=1-δ-1e-14&&v[0]<=1+1e-14&&v[1]>=-δ-1e-14);
 const d=eig(x-p/v[0],y-q/v[0],z-s/v[0]);
 assert(Math.max(...d.map(Math.abs))<=2*δ+1e-14);
 if(r>δ)assert(Math.abs(Math.log(v[1]/v[0])-Math.log(r))<=3*δ/(r-δ)+1e-13);
 for(const k of [1,2,10,30,100,300]){
  assert(Math.abs(r**k-(v[1]/v[0])**k)<=2*k*δ+1e-14);blocks++;
 }
 margins++;
}
for(const u of [.1,.2,.3]){const e=eig(0,u,0);assert(e[1]<0);negs++;}
console.log({operatorPerturbationMargins:margins,blockPowerChecks:blocks,positionPositiveNotPSD:negs});
