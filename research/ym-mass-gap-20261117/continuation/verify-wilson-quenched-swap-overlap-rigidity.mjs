import assert from 'node:assert/strict';
const I=[1,0,0,0],mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d], len=x=>Math.hypot(...x), dist=(x,y)=>len(x.map((a,i)=>a-y[i])), prod=x=>x.reduce(mul,I);
let seed=65821340;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const unit=()=>{const x=Array.from({length:4},()=>2*rand()-1),r=len(x);return x.map(a=>a/r);};
let orbit=0;
for(let i=0;i<160;i++)for(let mask=1;mask<15;mask++){
 const u=Array.from({length:4},unit),v=Array.from({length:4},unit),g=Array.from({length:4},unit);
 const x=Array.from({length:4},(_,j)=>j).find(j=>Boolean(mask&(1<<j))!==Boolean(mask&(1<<((j+3)%4))));
 assert(x!==undefined);
 const a=unit(),b=unit();
 const h=q=>prod(v.map((v0,j)=>mask&(1<<j)?mul(mul(j===x?q:g[j],v0),inv((j+1)%4===x?q:g[(j+1)%4])):u[j]));
 assert(Math.abs(dist(h(a),h(b))-dist(a,b))<1e-12);
 orbit++;
}
let marg=0;
for(let i=0;i<70;i++){
 const w=Array.from({length:16},(_,m)=>BigInt(1+(m*(2*i+1)+i)%53));const Z=w.reduce((a,b)=>a+b,0n);
 for(const [a,b] of [[0,1],[0,2],[1,2],[1,3],[2,3]]){
  const sign=x=>((x>>a)^(x>>b))&1?-1n:1n;
  const bilin=w.reduce((v,wt,x)=>v+wt*sign(x),0n);
  let E=0n,mix=0n;
  const m2=new Array(16).fill(0n);
  for(let j=0;j<16;j++)for(let k=0;k<16;k++){
   E+=w[j]*w[k]*sign(j^k);m2[k]+=w[j]*w[k];if((j^k)!==0&&(j^k)!==15)mix+=w[j]*w[k];
  }
  assert(m2.every((x,j)=>x===Z*w[j]));
  assert(E===bilin**2n&&Z*Z-E<=2n*mix);
  marg++;
 }
}
let packing=0;
for(const L of [4,5,7]){
 const pts=Array.from({length:L**4},(_,j)=>[j%L,Math.floor(j/L)%L,Math.floor(j/L**2)%L,Math.floor(j/L**3)%L]);
 const index=z=>z.reduce((v,a,k)=>v+a*L**k,0);
 const off=(x,i,j=-1)=>index(x.map((a,k)=>(a+Number(k===i)+Number(k===j))%L));
 const fs=[];
 for(const x of pts)for(let a=0;a<4;a++)for(let b=a+1;b<4;b++)fs.push([index(x),off(x,a),off(x,b),off(x,a,b)]);
 const seen=Array.from({length:pts.length},()=>[]);
 fs.forEach((f,j)=>f.forEach(x=>seen[x].push(j)));assert(seen.every(x=>x.length===24));
 for(const f of fs){const d=new Set(f.flatMap(x=>seen[x]));assert(d.size<=96);packing++;}
 const half=fs.filter((_,i)=>i%3===0),chosen=new Set();
 let n=0;
 for(const f of half)if(f.every(x=>!chosen.has(x))){n++;f.forEach(x=>chosen.add(x));}
 assert(n>=Math.ceil(half.length/96));
}
console.log({orbitIsometries:orbit,exactPosteriorChecks:marg,periodicFaceDegrees:packing});
