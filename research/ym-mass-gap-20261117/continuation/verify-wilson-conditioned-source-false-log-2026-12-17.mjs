import assert from "node:assert/strict";
let checks=0;
const close=(a,b,t=1e-7)=>{assert.ok(Math.abs(a-b)<=t*Math.max(1,Math.abs(a),Math.abs(b)),[a,b]);checks++};
const normal=(fun)=>{let s=0;const h=1/64;for(let j=-576;j<=576;j++){const x=j*h;s+=Math.exp(-x*x/2)*fun(x)}return h*s/Math.sqrt(2*Math.PI)};
for(let j=1;j<=768;j++){
 const l=.035+1.8*(1+Math.sin(j))/2;
 const t=.08+1.2*(1+Math.cos(2*j))/2;
 const theta=.14+1.27*(1+Math.sin(4*j))/2, c=Math.cos(theta),s=Math.sin(theta);
 for(const [r,u] of [[c,s],[s,c]]){
  const d=r*r*l+u*u, k=r*u/d, q=u*u/d;
  const a=k*Math.sqrt(l); // one normalized soft coordinate in the conditional mean
  const fast=1-u*u/d; // retained variance
  close(q+fast,1);
  const bSq=Math.max(0,fast-a*a);
  const measured=normal(z=>Math.exp(-t*t*(q+bSq)/2)*Math.cos(t*a*z)*(z*z-1)/Math.sqrt(2));
  const predicted=-t*t*Math.exp(-t*t/2)*k*k*l/Math.sqrt(2);
  close(measured,predicted,3e-11);
  const signed=2*measured*(-measured);
  close(measured*measured+measured*measured+signed,0);
 }
}
// Independent Fourier normalization at finite L; reconstruct Fourier heat covariances directly
// and compare Wick norm to the paired-frequency mass, without assuming mode count.
for(let L=3;L<=7;L++){
 const k=[];for(let i=0;i<L;i++)for(let j=0;j<L;j++)for(let z=0;z<L;z++)k.push([i,j,z]);
 for(let j=1;j<=8;j++){
 const m=.02*j, time=j/40, l=k.map(p=>Math.sqrt(m*m+4*p.reduce((r,x)=>r+Math.sin(Math.PI*x/L)**2,0)));
 let wick=0;
 for(const site of k){
  let cov=0;
  for(let i=0;i<k.length;i++){
   const dot=k[i].reduce((r,v,k)=>r+v*site[k],0);
   cov+=l[i]*Math.exp(-time*l[i])*Math.cos(2*Math.PI*dot/L)/k.length;
  }
  wick+=2*cov*cov;
 }
 close(wick,2*l.reduce((r,x)=>r+x*x*Math.exp(-2*time*x),0)/k.length,1e-11);
 }
}
function cubicResolvent(m,L){
 const p=Array.from({length:L},(_,j)=>4*Math.sin(Math.PI*(j+.5-L/2)/L)**2);let sum=0;
 for(const a of p)for(const b of p)for(const c of p)sum+=(m*m+a+b+c)**(-1.5);
 return sum/L**3;
}
const coarse=cubicResolvent(.12,150),fine=cubicResolvent(.06,230),more=cubicResolvent(.03,320);
close((fine-coarse)/Math.log(2),1/(2*Math.PI**2),.0016);
close((more-fine)/Math.log(2),1/(2*Math.PI**2),.0016);
console.log(JSON.stringify({checks,cubicResolvent:[coarse,fine,more],slopes:[(fine-coarse)/Math.log(2),(more-fine)/Math.log(2)]}));
