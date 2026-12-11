// Independent finite quadratures/atomic checks of the one-sided clock filter.
// The exponentiated estimates themselves follow from the analytic proof.
const pi=Math.PI, sinc=u=>u===0?1:Math.sin(u)/u;
const need=(v,msg)=>{if(!v)throw Error(msg);};
function h(n,x,step=1/48){
 const R=32*n,m=Math.ceil(R/step/2)*2,d=R/m;let s=0;
 for(let i=0;i<=m;i++){
  let u=d*i;
  const f=sinc(u/2)*sinc(u/8)*Math.exp(-u*u/(512*n))*Math.cos(u*(x-.75))/pi;
  s+=(i===0||i===m?1:i%2?4:2)*f;
 }
 return s*d/3;
}
const K=(n,x,w,tau)=>4*Math.sin(.5*x)**2*4*Math.sin(.5*tau*w)**2*h(n,x)**2;
const trap=x=>Math.max(0,Math.min(1,8*(x-1/8)/2,8*(11/8-x)/2));
function h2(n,x){
 // Spatial convolution, genuinely independent of oscillatory Fourier quadrature.
 const s=1/(16*Math.sqrt(n)),N=8192,d=24/N;let z=0;
 for(let i=0;i<=N;i++){
  const y=-12+i*d;const v=trap(x+s*y)*Math.exp(-y*y/2)/Math.sqrt(2*pi);
  z+=(i===0||i===N?1:i%2?4:2)*v;
 }
 return z*d/3;
}
let pass=0,outside=0,gauss=0,zeros=0,wrap=0,laplace=0,ratios=[];
for(const n of [2,3,5,8,12,20]){
 for(let j=0;j<=32;j++){
  const x=.5+j/64,y=h(n,x);
  need(y>=1-5*Math.exp(-2*n)-1e-10,"shell core gain");pass++;
 }
 for(const x of [-8,-2,-1,-.5,-.1,0,1/16,1.5,2,3,6]){
  const y=h(n,x);
  need(Math.abs(y)<=5*Math.exp(-n/2)+1e-10,"far-side leakage");outside++;
 }
 for(const x of [-.1,1/8,1/4,3/8,.5,.75,1,9/8,5/4,11/8,1.5]){
  const a=h(n,x),b=h2(n,x);
  need(Math.abs(a-b)<=3*Math.exp(-2*n)+1e-6,"independent Gaussian transform");gauss++;
 }
 for(const p of [.1,.25,.62,1.3])for(const delta of [.001,.008,.02,.05]){
  const tau=.3;
  need(K(n,0,p,tau)===0&&K(n,-p/delta,0,tau)===0,"exact both notches");zeros+=2;
  const w=p+.75*delta, forward=K(n,.75,w,tau);
  // Inverse temperature/image varies independently; no claim a true finite law is vacuum hidden.
  for(const period of [2,4,16]){
   const rw=K(n,(-w-p)/delta,-w,tau)*Math.exp(-(period-2)*w);
   need(rw<=400*Math.exp(-n)+1e-12&&forward>0,"original backwards atom");
   wrap++;
  }
 }
}
// Separate Laplace time-tail + Taylor degree estimates, evaluated in log space.
const a=.7,b=1.55,R=b-a,eps=.01;
for(const M of [.1,1,32,5000,1e10,1e28,1e120]){
 const L=Math.log(Math.max(Math.E,M/eps)), T=L/a,d=Math.ceil(Math.max(2*Math.E*T*R,L/Math.log(2)));
 const m=d+1; let fact=0;for(let j=2;j<=m;j++)fact+=Math.log(j);
 const tail=Math.log(M)-a*T, poly=Math.log(M)+m*Math.log(T*R)-fact;
 need(tail<=Math.log(eps)+1e-11&&poly<=Math.log(eps)+1e-11,"TV cutoff/projector budget");laplace++;
 ratios.push(d/L);
}
console.log({pass,outside,gauss,zeros,wrap,laplace,minDegreeScale:Math.min(...ratios)});