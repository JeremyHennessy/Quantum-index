// Numerical calibration, plus exact rational low-frequency kernel envelopes.
// No interacting ensemble sampling, no use as proof of an asymptotic estimate.
let numeric=0, exact=0;
function ck(x){if(!x)throw Error("control")}
function simpson(beta){
 let d=0, ds=[0,0,0,0];
 const N=6000,L=14;
 for(let j=0;j<=N;j++){
  const t=L*j/N, th=t/Math.sqrt(beta);
  const v=(j===0||j===N?1:j%2?4:2)*Math.exp(-2*beta*Math.sin(th/2)**2);
  d+=v*Math.cos(th);
  for(let k=2;k<=3;k++)ds[k]+=v*(2*Math.sin(k*th/2)**2-2*Math.sin(th/2)**2);
 }
 return [ds[2]/d,ds[3]/d];
}
for(const beta of [64,128,256,512,1024,2048,4096,8192,16384]){
 const [d1,d2]=simpson(beta), r1=1-d1, rp=r1**4;
 ck(Math.abs(beta*d1-1.5)<9/beta);numeric++;
 ck(Math.abs(beta*d2-4)<32/beta);numeric++;
 ck(Math.abs(beta*(1-rp)-6)<40/beta);numeric++;
 for(const h of [2,4,8,16]){
  const M=Math.ceil(beta*beta/h), z=h*Math.log(rp), r=Math.exp(z);
  const den=Array.from({length:4},(_,i)=>Math.expm1(z)**2+r*4*Math.sin(Math.PI*(i+1)/M)**2).reduce((a,b)=>a*b,1);
  const value=h**7*(-Math.expm1(M*z))*(-Math.expm1(2*z))*r*r/(2*den);
  const y=value/(beta/6)**7;
  ck(y>0.65&&y<3.0);numeric++; if(beta>=256){ck(y<1.5);numeric++;}
 }
}
for(let beta=128n;beta<=256n;beta++)for(const h of [2n,4n,8n]){
 // Surrogate r=1−6h/beta used only to certify the scalar kernel power
 // from rational comparison bounds matching the proof's asymptotic range.
 const x=6n*h, rn=beta-x, M=(beta*beta+h-1n)/h;
 ck(M*x>=2n*beta);exact++; // via (1-x/beta)^M <= 1/(1+Mx/beta)
 ck(rn*2n>=beta);exact++;
 ck(640n*beta*beta<=M*M*x*x);exact++;
 // q_l <= 16*4^2/M^2*pi^2/4 <  640/M^2 using pi^2<10.
 ck(640n*beta*beta < M*M*x*x);exact++; // q_l below (1-r)^2
 // (1-r²) is between 1−r and twice that value.
 const a=beta*beta-rn*rn;
 ck(a>=x*beta&&a<=2n*x*beta);exact++;
}
console.log(JSON.stringify({exact,numeric}));