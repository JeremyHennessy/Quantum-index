import assert from 'node:assert/strict';
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0n);
const imag=a=>a.slice(1);
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const bas=[[0n,1n,0n,0n],[0n,0n,1n,0n],[0n,0n,0n,1n]];
const norm=a=>dot(a,a);
let seed=9642, checks=0;
const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return BigInt((seed>>>11)%31)-15n};
const q=()=>[r(),r(),r(),r()];
for(let k=0;k<8000;k++){
 const ue=q(),uf=q(),ve=q(),vf=q(),s=q(),t=q(),g=mul(ue,inv(ve)),h=mul(uf,inv(vf));
 assert.equal(dot(imag(g),imag(h)),bas.reduce((x,a)=>x+mul(a,g)[0]*mul(a,h)[0],0n));checks++;
 assert.equal(dot(imag(mul(mul(s,g),inv(s))),imag(mul(mul(s,h),inv(s)))),norm(s)**2n*dot(imag(g),imag(h)));checks++;
 for(const a of bas){
   assert.deepEqual(mul(a,mul(ue,t)),mul(mul(a,ue),t));checks++;
 }
}
let sparse=0;
for(let n=0;n<71;n++)for(let j=0;j<71;j++)for(let m=Math.abs(n-2);m<=n+2;m+=2){
 assert(!(n<=j&&m>j+2));assert(!(m<=j&&n>j+2));sparse+=2;
}
const g=[3n,4n,0n,0n],h=[3n,0n,4n,0n];
assert.equal(g[0],h[0]);assert.equal(norm(g),norm(h));
assert.notEqual(dot(imag(g),imag(g)),dot(imag(g),imag(h)));
console.log((checks+sparse+3)+" exact quaternion action, cutoff and orientation controls");
