
import assert from 'node:assert/strict';
const PI=Math.PI;
function complexImage(e,N,n,theta){
 const q=Math.exp(-N*e), c=Math.cos(theta), s=Math.sin(theta), den=(1-q)**2+2*q*(1-c);
 const f=Math.exp(-n*e), b=Math.exp(-(N-n)*e);
 return [(f*(1-q*c)+b*(c-q))/den,(f*q*s-b*s)/den];
}
function explicitImage(e,N,n,theta){
 let x=0,y=0;
 for(let k=-100;k<=100;k++){
  const a=Math.exp(-Math.abs(n+k*N)*e);
  x+=a*Math.cos(k*theta); y+=a*Math.sin(k*theta);
 }
 return [x,y];
}
function close(a,b,t=3e-12){assert.ok(Math.abs(a-b)<=t*(1+Math.abs(b)),[a,b,t].join(" "));}
let imageChecks=0;
for(const e of [0.07,0.12,0.43,1.6,3.8])for(const N of [10,18,42])
for(const n of [0,1,4,N-1,N])for(let j=0;j<=32;j++){
 const theta=PI*j/32, a=complexImage(e,N,n,theta), b=explicitImage(e,N,n,theta);
 close(a[0],b[0]);close(a[1],b[1]);imageChecks+=2;
}
function modes(l){
 const ret=[];
 for(const [d,parity] of [[3,1],[5,-1]]){
  const disc=Math.hypot(4-l*d,2*Math.sqrt(l)), top=(4+l*d+disc)/2;
  const bot=l*(4*d-1)/top, r=Math.sqrt(l)/(4-bot), w=r*r/(1+r*r)/2;
  for(const [z,self] of [[bot,w],[top,0.5-w]]){
   const v=Math.sqrt(z/(z+4));
   ret.push({e:2*Math.asinh(Math.sqrt(z)/2),s:self*v,a:parity*self*v});
  }
 }
 return ret;
}
function limitingModes(){
 return [11,19].map((j,i)=>{const e=Math.sqrt(j)/2;return {e,s:e/64,a:(1-2*i)*e/64};});
}
function estimates(ms,N,n,scale){
 let Z=0, first=0, mean=0, mean2=0;
 const angular=4096;
 for(let j=0;j<angular;j++){
  const theta=PI*(j+0.5)/angular, t=Math.sin(theta/2)**2;
  let w=t, re=0, im=0, ax=0, dv=0;
  for(const {e,s,a} of ms){
   const q=Math.exp(-N*e), den=(1-q)**2+4*q*t;
   w*=((1-q)**2)/den;
   const p=complexImage(e,N,n,theta);
   re+=a*p[0]; im+=a*p[1];
   ax+=a*complexImage(e,N,n,0)[0];
   dv-=s*(1+q)/(1-q)*4*q*t/den;
  }
  // Identical end conditional means in the reflection-symmetric two-face block.
  // Their twist-dependent shift is the change in each transverse variance.
  const d=dv/scale,c=0.5*((ax/scale)**2+2*(re/scale)**2+2*(im/scale)**2);
  Z+=w;first+=w*c;mean+=w*d;mean2+=w*d*d;
 }
 return [first/Z,mean2/Z-(mean/Z)**2];
}
const rows=[];
for(const T of [0.5,1,2,4])for(const frac of [0,0.17,0.5,0.83,1]){
 const predicted=estimates(limitingModes(),T,frac*T,1);
 assert.ok(predicted[1]>0 && predicted[0]>=0);
 for(const l of [1e-4,1e-6,1e-8]){
  const N=Math.round(T/Math.sqrt(l)),n=Math.round(frac*N);
  const finite=estimates(modes(l),N,n,l**1.5);
  for(let j=0;j<2;j++) close(finite[j], predicted[j],l===1e-8?1e-5:1e-3);
  rows.push({T,frac,l,predicted,finite});
 }
}
const reference=estimates(limitingModes(),1,0.5,1);
const highT=estimates(limitingModes(),4,2,1);
const vacuum=estimates(limitingModes(),26,0,1);
const c=(Math.sqrt(19)-Math.sqrt(11))/128;
close(vacuum[0],1.5*c*c,2e-11);
console.log(JSON.stringify({imageChecks,covariancePairs:rows.length,angularSamples:4096*(rows.length+20+3),reference,highT,vacuum},null,2));

const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2;
const smallExact=(1+4*a*b/(a+b)**2)/8192;
const largeExact=(a/64)**2;
let normal=0,g=0,g2=0;
for(let j=0;j<16384;j++){
 const u=(j+0.5)*PI/(2*16384),z=Math.tan(u),z2=z*z;
 const w=z2/((z2+a*a)*(z2+b*b))*(1+z2);
 const v=0.5*(z2/(z2+a*a)+z2/(z2+b*b));
 normal+=w;g+=w*v;g2+=w*v*v;
}
close(normal*PI/(2*16384),PI/(2*(a+b)),1e-12);
close(g/normal,0.75,1e-12);
close((g2/normal-(g/normal)**2)/256,smallExact,1e-12);
const largeCheck=estimates(limitingModes(),12,6,1)[1]*Math.exp(24*a);
assert.ok(Math.abs(largeCheck/largeExact-1)<0.01);
console.log(JSON.stringify({smallExact,largeExact,largeCheck,smallAngleQuadrature:16384},null,2));
