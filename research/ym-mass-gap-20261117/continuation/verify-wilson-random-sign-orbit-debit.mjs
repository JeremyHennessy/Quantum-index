import assert from "node:assert/strict";
const Q=[0,0,1,0], exp=(t)=>[Math.cos(t),0,Math.sin(t),0];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
let seed=1541728;
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
function unit(){const x=Q.map(()=>rnd()-.5),n=Math.hypot(...x);return x.map(v=>v/n);}
let word=0,deriv=0,signCases=0,flips=0,maskSecond=0,taylor=0;
const close=(a,b,t=4e-13)=>assert(Math.abs(a-b)<t*Math.max(1,Math.abs(a),Math.abs(b)),JSON.stringify([a,b]));
function coeff(A,B,s,t){
 const Z=conj(B),w=mul(A,Z)[0], d=-mul(Q,mul(A,mul(Q,Z)))[0];
 const lin=s*mul(Q,mul(A,Z))[0]-t*mul(A,mul(Q,Z))[0];
 return {constant:(w+s*t*d)/2,C:(w-s*t*d)/2,S:lin/2,w,d};
}
for(let n=0;n<600;n++){
 const A=unit(),B=unit(),Z=conj(B),q=mul(A,Z);
 for(const s of [-1,1])for(const t of [-1,1]){
  const a=coeff(A,B,s,t);
  for(const h of [-1.4,-.01,0,.1,.73,1.6,3.5]){
   close(mul(exp(s*h),mul(A,mul(exp(-t*h),Z)))[0],a.constant+a.C*Math.cos(2*h)+a.S*Math.sin(2*h));word++;
  }
  assert(Math.abs(2*a.S)<=2*Math.sqrt(2*(1-q[0]))+3e-14);deriv++;
 }
}
const edges=[];for(let i=0;i<8;i++)for(const j of [1,2,4])if((i^j)>i)edges.push([i,i^j,2*rnd()-1]);
let mean=0,ms=0;
for(let code=0;code<256;code++){
 const e=i=>code>>i&1?1:-1, v=edges.reduce((z,[i,j,d])=>z+e(i)*e(j)*d,0);
 mean+=v/256;ms+=v*v/256;signCases++;
 for(let i=0;i<8;i++){
  const rep=edges.reduce((z,[j,k,d])=>z+e(j)*e(k)*d*((j===i||k===i)?-1:1),0);
  assert(Math.abs(rep-v)<=2*edges.filter(([x,y])=>i===x||i===y).length+1e-12);flips++;
 }
}
close(mean,0);close(ms,edges.reduce((z,e)=>z+e[2]*e[2],0));
for(let i=0;i<64;i++){
 const a=Array.from({length:8},()=>2*rnd()-1);let total=0;
 for(let code=0;code<256;code++){const x=a.reduce((v,e,j)=>v+e*((code>>j&1)?1:-1),0);total+=x*x/256;}
 close(total,a.reduce((x,u)=>x+u*u,0));maskSecond++;
}
// Local polynomial angular test: independent of the linear face covariance
// formula. Weighted quadrature uses the exact summed quaternion law.
for(let n=0;n<84;n++){
 const choices=Array.from({length:9},()=>coeff(unit(),unit(),rnd()<.5?-1:1,rnd()<.5?-1:1));
 const beta=[1,4,18,72,400,1600][n%6],cs=choices.reduce((s,q)=>s+beta*q.C,0),ss=choices.reduce((s,q)=>s+beta*q.S,0);
 const rho=Math.hypot(cs,ss),phi=Math.atan2(ss,cs),w=[.4,-.2,.6,-.1,.2,-.8,.3,0,.5];
 const run=ph=>{
   let a=0,b=0;for(let j=0;j<choices.length;j++){
    const q=choices[j],c=q.constant+q.C*Math.cos(ph)+q.S*Math.sin(ph);
    a+=beta*w[j]*c*c;b+=2*beta*w[j]*c*(-q.C*Math.sin(ph)+q.S*Math.cos(ph));
   }return [a,b];
 };
 let z=0,m=0,v=0,d=0,theta2=0;
 for(let i=0;i<3072;i++){
   const theta=2*Math.PI*(i/3072-.5),[x,xx]=run(theta+phi),p=Math.exp(rho*(Math.cos(theta)-1));
   z+=p;m+=p*x;v+=p*x*x;d+=p*xx*xx;theta2+=p*theta*theta;
 }
 const modesh=run(phi)[1],max2=4*beta*w.reduce((a,v)=>a+Math.abs(v),0);
 assert(modesh*modesh<=2*d/z+2*max2*max2*theta2/z+2e-9);
 assert(v/z-(m/z)**2<=20*(modesh*modesh/(1+rho)+max2*max2/(1+rho)**2)+1e-7);
 taylor++;
}
let forestFaces=0,forestControls=0,blankScaling=0;
for(const slab of [4,6,8,12,16])for(const k of [1,2,3]){
 const dims=[6,6,6,6];dims[k]=slab;
 const cuts=new Set(Array.from({length:slab/2},(_,j)=>2*j+1));
 const comp=i=>Math.floor(i/2),r=s=>s%2===0?1:-1;
 const axes=Array.from({length:slab/2},()=>unit().slice(1)).map(a=>{const n=Math.hypot(...a);return a.map(x=>x/n);});
 const shift=(x,d)=>x.map((v,i)=>i===d?(v+1)%dims[i]:v);
 const link=(x,d,t)=>{
  if(d!==k||!cuts.has(x[k]))return [1,0,0,0];
  const eps=r(x.reduce((z,v,i)=>z+(i===k?0:v),0)),a=axes[comp(x[k])];
  return [Math.cos(t),...a.map(u=>eps*u*Math.sin(t))];
 };
 let sum=0, count=0;
 for(let a=0;a<dims[0];a++)for(let b=0;b<dims[1];b++)for(let c=0;c<dims[2];c++)for(let d=0;d<dims[3];d++){
  const x=[a,b,c,d],t=.371;
  for(const e of [0,1,2,3])if(e!==k){
   assert(comp(x[k])===comp(shift(x,e)[k]));
   const w=mul(link(x,k,t),mul(link(shift(x,k),e,t),mul(conj(link(shift(x,e),k,t)),conj(link(x,e,t)))))[0];
   close(w,cuts.has(x[k])?Math.cos(2*t):1);
   if(cuts.has(x[k])){sum+=1-w;count++;}forestFaces++;
  }
 }
 const M=3*cuts.size*dims.reduce((a,x,i)=>i===k?a:a*x,1);assert(count===M);close(sum,M*(1-Math.cos(2*.371)),5e-12);forestControls++;
 const sourceRatio=1/cuts.size, a=1/slab;
 close(sourceRatio,2*a);blankScaling++;
}
console.log(JSON.stringify({word,deriv,signCases,flips,maskSecond,taylor,forestFaces,forestControls,blankScaling}));
