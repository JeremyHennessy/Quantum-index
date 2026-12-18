import assert from "node:assert/strict";
const a=20505n,h=17078n,p=1367n,mod=n=>((n%p)+p)%p;
let checks=0,count=0,prev=2n,cur=h;
for(let m=1;m<=320;m++){
 assert.notEqual(mod(cur),0n);checks++;
 const next=h*cur-a*a*prev;prev=cur;cur=next;
 if(m%2===0){assert.notEqual(prev,2n*a**BigInt(m));checks++;count++;}
}
const edge=(x,y,z,i)=>[x,y,z,i].join(",");
for(let n=8;n<=44;n+=2){
 const pts=new Set();
 for(let x=0;x<n;x+=2)for(let y=0;y<n;y+=2)for(let z=0;z<n;z++){
  for(const k of [edge(x,y,z,0),edge(x,y+1,z,0),edge(x,y,z,1),edge(x+1,y,z,1)]){
   assert(!pts.has(k));pts.add(k);checks++;
  }
 }
 assert.equal(pts.size,n**3);checks++;
 const N=BigInt(n);
 // Native admissible t <= L^-24; width at most a given constant times t.
 assert(8n*N<N**24n);checks++;
}
const B0=[0.2,0.5,1,2],deltas=[-.5,.01,.2],ts=[1e-4,1e-5,1e-6];
for(const B of B0)for(const delta of deltas)for(const t of ts){
 const d=Math.abs(delta),di=.7,HH=9+.11*t;
 const freq=t*d*(1+.2*t),Z=2.3;
 const cost=Math.exp(-B*HH)*(-Math.expm1(-B*freq))*(4*t*t*di)**2/(Z*freq**5);
 const lim=16*B*Math.exp(-9*B)*di**2/(Z*d**4);
 assert(Math.abs(cost/lim-1)<2*t);checks++;
}
console.log(JSON.stringify({checks,evenRootOfUnityChecks:count,tests:"modular Chebyshev, disjoint plaquette packing, and detailed balance arithmetic"}));