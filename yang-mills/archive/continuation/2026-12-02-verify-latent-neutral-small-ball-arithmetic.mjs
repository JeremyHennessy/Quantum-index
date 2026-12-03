import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
const R=x=>Math.sqrt(Math.max(0,1-x*x));
for(const k of [1,3,10,30,100,300,1000,3000])for(const a of [-1,-.98,-.8,0,.8,.98,1]){
  const b=R(a), N=16000;
  let Z=0;
  for(let j=0;j<N;j++){
    const x=-1+(j+.5)*2/N;
    Z+=R(x)*Math.exp(k*(x-1))*(2/N);
  }
  for(let j=0;j<1600;j++){
    const x=-1+(j+.5)*2/1600,r=R(x),z=k*b*r;
    const azi=z===0?1:-Math.expm1(-2*z)/(2*z);
    const den=r*Math.exp(-k*(1-a*x-b*r))*azi/Z;
    ck(den<8*(1+k));
  }
}
for(const w of [[1],[1,1],[1,2,3],[1,5,100],[2,4,5,7]])for(let mask=0;mask<1<<w.length;mask++){
 const W=w.reduce((s,a)=>s+a*a,0), p=w.map((_,i)=>(mask>>i)&1?.5:1/6);
 let favorable=0, total=0;
 for(let m=0;m<1<<w.length;m++){
   let q=1,l=0;
   for(let i=0;i<w.length;i++)if((m>>i)&1){q*=p[i];l+=w[i]**2;}else q*=1-p[i];
   total+=q;
   if(l>=W/12)favorable+=q;
 }
 ck(Math.abs(total-1)<1e-12);ck(favorable>=1/11);
}
console.log(checks+" oblique compact density and nonadaptive pivot checks passed");
