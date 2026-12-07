const need=(x,m)=>{if(!x)throw Error(m)};
function moments(h,N,g=2){
 const eps=Array.from({length:h-1},(_,i)=>2*Math.asinh(Math.sqrt(g)*Math.sin(Math.PI*(i+1)/(2*h))));
 const r=eps.map(e=>Math.exp(-N*e)),d=eps.map(e=>-Math.expm1(-N*e));
 const alpha=N/h, bins=320, step=Math.min(Math.PI/alpha,40)/bins;
 const avg=Array(eps.length).fill(0); let Z=0;
 for(let k=0;k<bins;k++){
  const x=(k+.5)*step,s4=4*Math.sin(alpha*x/2)**2;
  let L=Math.log(s4/alpha**2);
  for(let j=0;j<r.length;j++)L-=Math.log1p(r[j]*s4/d[j]**2);
  const a=Math.exp(L);Z+=a;
  for(let j=0;j<r.length;j++)avg[j]+=a/(1+r[j]*s4/d[j]**2);
 }
 let cost=0;
 for(let j=0;j<eps.length;j++){
  const e=eps[j],v=Math.tanh(e/2),z=4*Math.sinh(e/2)**2;
  const m=(2+4*avg[j]/Z)/d[j]**2;
  need(m>=2/d[j]**2&&m<=6/d[j]**2*(1+1e-12),'projected squeeze bounds');
  cost+=r[j]*v*v*z*z*m/(256*e**5);
 }
 return cost/(h-1);
}
const expected=3/(512*Math.PI*Math.sqrt(2));
const timings=[];
for(const N of [2,4,8]){
 const a=moments(512,N),b=moments(4096,N);
 const slope=N*N*(b-a)/Math.log(8);
 need(Math.abs(slope/expected-1)<.045,'log slope');
 timings.push({N,a,b,slope});
}
const physical=[64,128,256].map(h=>({h,scaled:h*h*moments(h,h)}));
need(Math.abs(physical[2].scaled/physical[1].scaled-1)<.04,'proportional-period scaling');
console.log(JSON.stringify({expected,timings,physical}));
