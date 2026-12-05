import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
const ch=(x,y)=>2*mul(y,inv(x))[0];
let checks=0,total=0,plateau=0,orient=0;
for(const x of units)for(const z of units){
 let sy=0;
 for(const y of units){const f=ch(x,y)*ch(y,z);sy+=f;total+=f*f;}
 assert.equal(2*sy,24*ch(x,z));checks++;plateau+=sy*sy;
}
assert.equal(total,24**3);assert.equal(4*plateau,24**4);checks+=2;
let seed=710487;
const q=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return units[Math.floor(seed/2**32*24)];};
for(let j=0;j<4096;j++){
 const L=q(),R=q(),X=q(),Y=q();
 assert.equal(path(L,Y,inv(R),inv(X))[0],path(inv(L),X,R,inv(Y))[0]);orient++;
}
let mixture=0;
for(let i=1;i<1000;i++){
 // K=(i I + (1000−i) Π)/1000: each nonconstant label has multiplier i/1000.
 const n=BigInt(i),d=1000n;
 const sharedScaled=n*n*(d+3n*n)*d;
 const independentScaled=4n*n**4n;
 assert(sharedScaled>independentScaled);mixture++;
}
let numeric=0;
for(const beta of [0.1,0.2,0.5,1,2,5,10,20,64,128,256]){
 let z=0,u=0,v=0,r=0,s=0;const n=16384;
 for(let i=1;i<n;i++){const t=Math.PI*i/n,x=Math.cos(t),h=(i%2?4:2)*Math.sin(t)**2*Math.exp(beta*(x-1));z+=h;u+=h*x;v+=h*x*x;r+=h*(4*x*x-1)/3;s+=h*(2*x)/2;}
 assert((1+3*r/z)/4-(s/z)**2>0);
 assert(Math.abs((1+3*r/z)/4-(s/z)**2-(v/z-(u/z)**2))<2e-12);numeric++;
}
console.log(JSON.stringify({checks,orient,mixture,numeric}));
