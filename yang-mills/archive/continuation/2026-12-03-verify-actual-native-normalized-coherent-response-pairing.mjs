import assert from "node:assert/strict";
const close=(x,y,t=1e-9)=>assert.ok(Math.abs(x-y)<t,[x,y,t]);
let seed=892472;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const cov=(w,x,y)=>{let ax=0,ay=0,axy=0;for(let i=0;i<w.length;i++){ax+=w[i]*x[i];ay+=w[i]*y[i];axy+=w[i]*x[i]*y[i];}return axy-ax*ay;};
let forms=0;
for(let trial=0;trial<256;trial++){
 const raw=Array.from({length:7},()=>r()+.1),Z=raw.reduce((x,y)=>x+y),w=raw.map(x=>x/Z);
 const n=2**((trial%80)-4),m=2**((trial%48)-1);
 const sign=trial%2?-1:1,ell=w.map(()=>r()/5),v=w.map(()=>r()/2);
 const imag1=w.map(()=>r()*.02-.01),imag2=w.map(()=>r()*.02-.01);
 const Mk=(s)=>ell.map((c,i)=>sign*n*(s*c/Math.sqrt(n))**2*(1+imag1[i]));
 const Nj=(s)=>v.map((c,i)=>m*(s*c/Math.sqrt(m))**2*(.5+imag2[i]));
 for(let i=0;i<w.length;i++){
  close(Mk(1)[i]+Mk(-1)[i]-2*Mk(0)[i],2*sign*ell[i]**2*(1+imag1[i]));
  close(Nj(1)[i]+Nj(-1)[i]-2*Nj(0)[i],2*v[i]**2*(.5+imag2[i]));
 }
 const sgn=[1,-2,1], t=[-1,0,1];
 let mixed=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++) mixed+=sgn[i]*sgn[j]*cov(w,Mk(t[i]),Nj(t[j]));
 close(mixed,cov(w,Mk(1).map((x,i)=>x+Mk(-1)[i]-2*Mk(0)[i]),Nj(1).map((x,i)=>x+Nj(-1)[i]-2*Nj(0)[i])));
 forms++;
}
console.log("PASS: "+forms+" arbitrary-amplitude same-exterior response and mixed covariance identities.");
