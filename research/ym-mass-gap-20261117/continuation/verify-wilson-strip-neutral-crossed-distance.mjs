import assert from 'node:assert/strict';
const alpha=1/Math.sqrt(12),l0=Math.acosh(2),uc=Math.sqrt(2*alpha);
const approx=u=>-(1-u*u/(2*alpha))*Math.exp(-u*u/(4*alpha))/(4*Math.sqrt(Math.PI*alpha));
function greensum(d,n,i=Infinity,b=Infinity){
 const h=.004,stop=Math.min(Math.PI*Math.sqrt(d),18),kmax=Math.ceil(stop/h),dx=stop/kmax;
 let out=0;
 for(let k=0;k<=kmax;k++){
  const y=k*dx,t=4*Math.sin(y/(2*Math.sqrt(d)))**2,l=Math.acosh(2+t/2);
  const ratio=(1-Math.exp(-2*l*i))*(1-Math.exp(-2*l*b))/(1-Math.exp(-2*l*(i+d+b)));
  const x=-d*t*Math.cos(n*y/Math.sqrt(d))*Math.exp(-d*(l-l0))*ratio/Math.sqrt((4+t)**2-4)/Math.PI;
  out+=(k===0||k===kmax?.5:1)*x;
 }
 return out*dx;
}
let exact=0, numeric=0;
for(let m=2;m<=12;m++)for(let t=0;t<=6;t++){
 const z=BigInt(4+t),P=[1n,z];for(let k=2;k<=m;k++)P[k]=z*P[k-1]-P[k-2];
 for(let j=1;j<=m;j++)for(let i=1;i<=m;i++){
  const N=(i,j)=>i<1||i>m?0n:P[Math.min(i,j)-1]*P[m-Math.max(i,j)];
  assert(z*N(i,j)-N(i-1,j)-N(i+1,j)===(i===j?P[m]:0n));++exact;
 }
}
for(let m=3;m<=10;m++)for(let d=1;d<=m-1;d++)for(let n=0;n<=4;n++){
 const j=d+1,C=Array.from({length:m},(_,k)=>{
  const x=Math.PI*(k+1)/(m+1),c=4-2*Math.cos(x),s=Math.sqrt(c*(c+4));
  return 2/(m+1)*Math.sin(x)*Math.sin(j*x)*c/s*(2/(c+2+s))**n;
 }).reduce((a,b)=>a+b,0),quad=greensum(d,n,1,m+1-j)*Math.exp(-l0*d)/d**1.5;
 assert(Math.abs(C-quad)<1e-10);++numeric;
}
let envelope=0, quiet=0;
for(const d of [64,128,256,512,1024,2048,4096,8192])for(const u of [0,.2,.5,.9,1.1,1.6,3]){
 const n=Math.round(u*Math.sqrt(d)),err=Math.abs(greensum(d,n)-approx(n/Math.sqrt(d)));
 envelope=Math.max(envelope,d*err);
 assert(d*err<4);++numeric;
}
for(const n of [8,12,16,24,32,48,64,96]){
 const d=Math.round(n*n/(2*alpha)),b=Math.ceil(Math.log(d)/(2*l0))+1;
 const value=greensum(d,n,b,b);
 quiet=Math.max(quiet,d*Math.abs(value));
 assert(d*Math.abs(value)<4);++numeric;
}
console.log({exact,numeric,scaledErrorEnvelope:envelope,scaledQuietEnvelope:quiet});
