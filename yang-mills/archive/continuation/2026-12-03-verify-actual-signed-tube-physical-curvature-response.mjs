import assert from "node:assert/strict";
const dot=(a,b)=>a.reduce((p,z,i)=>p+z*b[i],0);
const mul=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z, a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X];
const close=(a,b,t)=>assert.ok(Math.abs(a-b)<t,[a,b,t]);
let seed=483219;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let i=0;i<256;i++){
 const beta=1e8,zeta=2*r()-1,j=[1,0,0],Z=[0,0,0];
 const zs=[Z,...Array.from({length:9},()=>Array.from({length:3},()=>2*r()-1)),Z];
 const q=zs.map(z=>[Math.sqrt(1-dot(z,z)/beta),...z.map(x=>x/Math.sqrt(beta))]);
 const cs=Math.cos(zeta/Math.sqrt(beta)),ss=Math.sin(zeta/Math.sqrt(beta));
 let linear=0;
 for(let k=0;k<q.length-1;k++){
  const x=q[k],y=q[k+1],b=zs[k+1].map((p,i)=>p-zs[k][i]);
  const v=mul([cs,ss,0,0],y),v1=mul([-ss,cs,0,0],y),v2=v;
  const f=beta*(1-dot(x,v)),g=-Math.sqrt(beta)*dot(x,v1),h=dot(x,v2);
  const dv=b.map((x,i)=>x+zeta*j[i]);
  close(f,dot(dv,dv)/2,.001);close(g,dot(dv,j),.001);close(h,1,.001);
  linear+=dot(b,j);
 }
 close(linear,0,1e-10);
}
console.log("PASS: 256 true quaternion C² product expansions and finite-chain telescopes.");
