import assert from 'node:assert/strict';
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const inv=([a,b,c,d])=>[a,-b,-c,-d];
const unit=x=>x.map(v=>v/Math.hypot(...x));
const id=[1,0,0,0];
let seed=51905881;const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const make=()=>unit(Array.from({length:4},()=>2*rand()-1));
let checks=0,shared=0,maxMeanError=0;
for(let k=0;k<240;k++){
 const m=1+k%4,beta=0.2+5*rand(),h=Array.from({length:m},make);
 const configs=Array.from({length:7},(_,i)=>{
  const a=i%m,b=m>1&&(i%3===0)?(i+1)%m:-1;
  if(b>=0)shared++;
  return [a,b,make(),make(),make(),make()];
 });
 let total=0,esum=0,baseline=0,cosS=0;
 const counts=Array(m).fill(0);
 for(const [a,b,U,V,g,j] of configs){const U0=mul(mul(g,U),inv(j)),t=mul(inv(V),U0)[0];baseline+=t;cosS+=t*h[a][0]*(b<0?1:h[b][0]);counts[a]++;if(b>=0)counts[b]++;}
 for(let x=0;x<2**m;x++){
  let s=0;
  for(const [a,b,U,V,g,j] of configs){
   const L=x&(1<<a)?h[a]:inv(h[a]),R=b<0?id:(x&(1<<b)?h[b]:inv(h[b]));
   const W=mul(mul(g,mul(mul(L,U),inv(R))),inv(j));
   s+=mul(inv(V),W)[0];
  }
  total+=Math.exp(beta*(s-baseline));esum+=s;
 }
 const mean=esum/2**m;maxMeanError=Math.max(maxMeanError,Math.abs(mean-cosS));
 assert(Math.abs(mean-cosS)<1e-12);
 const claimed=Math.exp(-beta*counts.reduce((s,n,i)=>s+n*(1-h[i][0]),0));
 assert(total/2**m+1e-14>=claimed);
 checks++;
}
function I(b){
 const N=32768,h=Math.PI/N;
 let s=0;
 for(let i=1;i<N;i++){const x=i*h;s+=(i%2?4:2)*Math.sin(x)**2*Math.exp(-b*(1-Math.cos(x)));}
 return 2*h*s/(3*Math.PI);
}
let haar=0;
for(const b of [1,2,6,20,100,200,1000,2500,10000]) {
 const x=I(b), y=x*b**1.5;
 assert(y>8*Math.exp(-0.5)/(3*Math.PI**3));
 assert(y<Math.sqrt(2/Math.PI)+1e-12);
 if(b>=2500)assert(Math.abs(y-Math.sqrt(2/Math.PI))<0.00015);
 haar++;
}
console.log({noncommutingSeamCases:checks,sharedLinkIncidences:shared,haarCases:haar,maxMeanError});
