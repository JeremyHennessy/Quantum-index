// Check noisy route factorization into prefix-conjugated group noises.
const I=[1,0,0,0], inv=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
let seed=29022,worst=0,checks=0;
const u=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/2147483648-1;};
const q=()=>{const a=Array.from({length:4},u),s=Math.hypot(...a);return a.map(x=>x/s);};
for(let k=1;k<=24;k++)for(let trial=0;trial<8;trial++){
 let base=I,full=I,noise=I;
 for(let j=0;j<k;j++){
   const w=q(),v=q(),sgn=(j+trial)%3?1:-1;
   const predicted=sgn>0?v:inv(v);
   const direct=sgn>0?mul(w,v):inv(mul(w,v));
   const pulled=sgn>0?w:mul(mul(inv(v),inv(w)),v);
   const moved=mul(mul(base,pulled),inv(base));
   full=mul(full,direct); noise=mul(noise,moved); base=mul(base,predicted);
 }
 const target=mul(full,inv(base));const err=Math.hypot(...target.map((a,i)=>a-noise[i]));
 if(err>1e-13)throw Error("prefix noise order");checks++;worst=Math.max(worst,err);
}
console.log(checks+" compact route factorizations passed; max residual "+worst+".");
