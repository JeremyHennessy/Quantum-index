import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert.ok(x);checks++;};
function moments(k){
 let z=0,a=0,b=0;const m=30000,s=Math.min(60,2*k);
 for(let i=0;i<m;i++){const x=s*(i+.5)/m,v=Math.exp(-x)*Math.sqrt(x*(2-x/k));z+=v;a+=x*v;b+=x*x*v;}
 return [1-a/(k*z),(b/z-(a/z)**2)/k**2];
}
for(const beta of [20,40,80,160,640,2048,10000]){
 const t=beta**(-.5);
 const k=beta*(4+2*Math.cos(t)), [r,v]=moments(k);
 const pos=beta**2*moments(6*beta)[1];
 const neg=beta**2*(-r*Math.sin(t)**2/k+v*Math.cos(t)**2);
 ck(pos>.03&&pos<.06);ck(neg<-.10&&neg>-.15);
 if(beta===10000){ck(Math.abs(pos-1/24)<1e-5);ck(Math.abs(neg+1/8)<1e-5);}
}
for(const L of [4,6,8])for(let d=0;d<4;d++){
 const pivots=[];
 for(let i=0;i<4;i++)if(i!==d)for(const s of [-1,1]){
  const p=[0,0,0,0];p[i]=(L+s)%L;pivots.push(p);
 }
 for(let i=0;i<pivots.length;i++)for(let j=0;j<i;j++){
  const x=pivots[i], y=pivots[j];
  ck(x.reduce((a,b,k)=>a+Math.min(Math.abs(b-y[k]),L-Math.abs(b-y[k])),0)>=2);
 }
}
console.log(checks+" covariance radial and independent pivot checks passed");
