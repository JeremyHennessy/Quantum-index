// Arithmetic check, not Wilson sampling nor an estimate of the fine law.
let seed=1;
const random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const dot=(a,b)=>a.reduce((x,v,i)=>x+v*b[i],0);
const mul=(a,b)=>[
 a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],
 a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],
 a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],
 a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const unit=a=>{let n=Math.sqrt(dot(a,a));return a.map(x=>x/n);};
const chain=a=>a.reduce(mul,[1,0,0,0]);
const delta=(a,b)=>Math.max(0,2-2*dot(a,b));
const z=[1,0,0,0], w=[.2,.3,.5];
let biggest=0;
for(let i=0;i<256;i++){
 const Y=Array.from({length:4},()=>Array.from({length:3},()=>unit(Array.from({length:4},()=>2*random()-1))));
 const means=Y.map(e=>z.map((_,j)=>e.reduce((a,y,k)=>a+w[k]*y[j],0)));
 let B=0;
 for(let j=0;j<4;j++){
  const b=1-Math.sqrt(dot(means[j],means[j]));B+=b;
  let fb=0;
  for(let x=0;x<3;x++)for(let a=0;a<3;a++)fb+=w[x]*w[a]*delta(Y[j][x],Y[j][a]);
  if(Math.abs(fb-2*(1-dot(means[j],means[j])))>2e-15)throw Error("fallback identity");
 }
 const rough=w.reduce((s,a,k)=>s+a*delta(chain(Y.map(e=>e[k])),z),0);
 for(let branches=0;branches<16;branches++){
  let mean=0;
  for(let idx=0;idx<81;idx++){
   let n=idx,prob=1,Q=[];
   for(let j=0;j<4;j++){let t=n%3;n=(n-t)/3;prob*=w[t];Q.push((branches>>j)&1?unit(means[j]):Y[j][t]);}
   mean+=prob*delta(chain(Q),z);
  }
  biggest=Math.max(biggest,mean/(5*rough+20*B));
  if(mean>5*rough+20*B+1e-12) throw Error("mixed branch bound");
 }
}
console.log({ensembles:4096,largestRatio:biggest});
