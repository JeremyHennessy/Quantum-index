import assert from 'node:assert/strict';
const logZ=l=>{const n=4096,s=Math.PI/n;let a=0;for(let i=0;i<n;i++){const t=(i+.5)*s;a+=Math.exp(l*(Math.cos(t)-1))*Math.sin(t)**2;}return l+Math.log(a*s*2/Math.PI);};
let tests=0;
for(let i=1;i<=48;i++)for(const u of [-4,-.25,1,1.25,3]){
 const l=.4+i*.18,d=.01+1.8*(i%23)/23,t=u*(u-1)*d*d;
 assert.ok(logZ(l*Math.sqrt(1+t))-logZ(l)<=.5*l*t+1e-10);tests++;
}
for(let j=1;j<=64;j++){
 const N=6,Budget=5e-5*j,E=Array.from({length:2**N},(_,i)=>{
  let p=1,R=1,K=0;
  for(let k=0;k<N;k++){
   const prefix=i&(2**k-1),shift=.04*Math.sqrt(Budget)*(1+(prefix%3))/3;
   const b=.4+.06*((k+prefix)%3),v=(i>>k)&1;
   p*=v?b:1-b;R*=v?(b+shift)/b:(1-b-shift)/(1-b);K+=32*shift**2;
  }return{p,R,K,H:i===0?10+50*j:1/(i+1)};
 });
 const m=E.reduce((a,{p,H})=>a+p*H,0),w=Math.max(...E.map(v=>v.H/m)),K=Math.max(...E.map(v=>v.K));
 for(const u of [-3,1.5,4]){
  const m=E.reduce((a,{p,R})=>a+p*R**u,0);assert.ok(m<=Math.exp(u*(u-1)*K/2));tests++;
 }
 const val=E.reduce((a,{p,R,H})=>a+p*H*R/m,0),J=1+Math.log(w),a=Math.sqrt(K*J);
 assert.ok(Math.abs(Math.log(val))<=Math.log(w)/J+(J+1)*K/2);tests++;
 const abs=E.reduce((a,{p,R,H})=>a+p*H*Math.abs(R-1)/m,0);
 if(a<=.5){assert.ok(abs<=4*Math.E*a);tests++;}
}
console.log(tests+" SU2 pressure and adaptive likelihood arithmetic checks passed");
