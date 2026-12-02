import assert from 'node:assert/strict';
let k=0;const ok=x=>{assert.ok(x);k++};
for(const kap of [32,64,128,256,512]){
 const max=Math.floor(4*Math.sqrt(kap)),N=2400,step=12/(N*Math.sqrt(kap));
 const sum=new Array(max+1).fill(0); let z=0;
 for(let i=0;i<N;i++){
  const p=(i+.5)*step;
  const w=Math.sin(p)**2*Math.exp(kap*(Math.cos(p)-1));
  z+=w;for(let n=0;n<=max;n++)sum[n]+=w*Math.sin((n+1)*p)/((n+1)*Math.sin(p));
 }
 for(let n=0;n<=max;n++){
  const r=sum[n]/z;
  ok(r<=1+1e-12);
  if(n<=2*Math.sqrt(kap))ok(Math.abs(r-Math.exp(-((n+1)**2)/(2*kap)))<.055);
 }
 const s=sum.reduce((a,x,n)=>a+x*x*(n+1)**2,0);
 let inside=0;
 for(let n=0;n<=max;n++)if((n+1)/Math.sqrt(kap)>1&&(n+1)/Math.sqrt(kap)<2)inside+=sum[n]**2*(n+1)**2;
 ok(inside/s>.25&&inside/s<.8);
}
console.log(k+' angular integrals and thermal-row checks passed');
