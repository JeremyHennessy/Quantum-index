// Numerical checks of exact spherical conditional radial variance expansions.
import assert from 'node:assert/strict';
const moments=k=>{
 const n=16384,B=Math.min(8,Math.sqrt(2*k)),h=B/n,S=[0,0,0];
 for(let i=0;i<=n;i++){
  const z=i*h,y=z*z; const w=(i===0||i===n?1:i%2?4:2)*y*Math.exp(-y)*Math.sqrt(Math.max(0,1-y/(2*k)));
  S[0]+=w;S[1]+=w*y;S[2]+=w*y*y;
 }
 const m=S[1]/S[0];return {m,V:S[2]/S[0]-m*m};
};
const first=[32,64,128,256,512].map(k=>[k,k*(moments(k).V-1.5)]);
assert.ok(Math.abs(first.at(-1)[1]+.75)<.004);
const res=[];
for(const b of [16,32,64,128,256]){
 const r=6-5/b,V=moments(b*r).V-moments(6*b).V;
 res.push([b,V,b**3*(V+(6-r)/(48*b))]);
 assert.ok(V<0);
 assert.ok(Math.abs(res.at(-1)[2])<.25);
}
console.log(JSON.stringify({first,res}));
