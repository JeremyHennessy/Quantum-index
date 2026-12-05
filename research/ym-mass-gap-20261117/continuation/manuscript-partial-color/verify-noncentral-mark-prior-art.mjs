import assert from 'node:assert/strict';
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const cj=([a,b,c,d])=>[a,-b,-c,-d];
let seed=1703;
const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt((seed>>>11)%31)-15n};
const q=()=>[r(),r(),r(),r()];
let checks=0;
for(let k=0;k<12000;k++){
 const p=q(),g=q(),v=q(),vp=mul(mul(v,g),cj(v));
 const s=p.slice(1).reduce((t,x,i)=>t+x*vp[i+1],0n);
 assert.equal(mul(p,vp)[0],p[0]*vp[0]-s); checks++;
 assert.equal(mul(p,mul(mul(v,cj(g).map((x,i)=>x-g[i])),cj(v)))[0],2n*s); checks++;
}
for(let nu=1n;nu<=256n;nu++){
 let a=1n,b=1n;
 for(let j=0n;j<70n;j++){
  assert(b>=a); checks++;
  a*=nu+j+1n; b*=nu+j+2n;
 }
}
console.log(checks+" exact SU(2) source identities and positive series coefficient checks");
