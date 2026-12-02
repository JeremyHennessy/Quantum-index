import assert from "node:assert/strict";
let n=0; const ok=x=>{assert.ok(x);n++;};
function radialOU(t) {
  const N=12000, h=28/N; let w=0,v=0,z=0;
  for(let i=0;i<N;i++){
    const x=-14+(i+.5)*h, p=Math.exp(-x*x/8);
    w+=p;v+=p*Math.exp(-((x+t)**2)/2);z+=p*Math.exp(-x*x/2);
  }
  return (v/w)*(z/w)**2;
}
for(let j=0;j<=30;j++){
  const t=j/5;
  ok(Math.abs(radialOU(t)-5**(-1.5)*Math.exp(-t*t/10))<1e-11);
}
for(let nballs=2;nballs<9;nballs++)for(let cut=0;cut<nballs;cut++){
  const p=Array.from({length:nballs},(_,i)=>(i+1)/(nballs*(nballs+1)/2));
  const sep=1-p.reduce((a,x)=>a+x*x,0);
  ok(1-p[cut]+1e-14>=sep/2);
}
console.log(n+" Gaussian bump and independent-concentration checks");
