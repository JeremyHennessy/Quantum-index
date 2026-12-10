// Node.js or a standard JS engine. No dependencies; no sampled Wilson fields.
// Exact finite support/parity and floating-point Bessel/transfer checks.
const assert=(x,m)=>{if(!x)throw Error(m)};
const near=(x,y,t,m)=>assert(Math.abs(x-y)<=t,m+': '+x+' vs '+y);
let exact=0,numeric=0;
const mod=(n,m)=>((n%m)+m)%m;
const mask=(dir,x,t)=>dir==='x'?mod(t,2):2+mod(x,2);
for(const m of [4,6,10,18])for(const N of [16,32,64,128]){
 for(let x=0;x<m;x++)for(let t=0;t<N;t++){
  const p=[mask('x',x,t),mask('x',x,mod(t+1,N)),mask('t',x,t),mask('t',mod(x+1,m),t)];
  assert(new Set(p).size===4,'one per original plaquette');exact++;
  for(let c=0;c<N;c++){
   assert(mask('x',x,t)===mask('x',x,mod(2*c-t,N)),'horizontal site reflection');
   assert(mask('t',x,t)===mask('t',x,mod(2*c-t-1,N)),'vertical site reflection');
   exact+=2;
  }
 }
}
function ratios(beta,maxN){
 const vals=[];let q=0;
 // ratios I_(nu+1)/I_nu via positive continued fraction from Bessel recurrence
 for(let nu=Math.ceil(beta+maxN+80);nu>=1;nu--){
  q=beta/(2*(nu+1)+beta*q);
  if(nu<=maxN)vals[nu]=q;
 }
 return vals;
}
const lratio=(q,n)=>{let v=0;for(let k=1;k<=n;k++)v+=Math.log(q[k]);return v};
function integralRatio(beta,j){
 const ymax=Math.min(Math.PI*Math.sqrt(beta),14),n=4096;
 let norm=0,val=0;
 for(let i=0;i<=n;i++){
  const t=ymax*i/n/Math.sqrt(beta), si=Math.sin(t), half=Math.sin(t/2);
  const weight=(i===0||i===n?1:i%2?4:2)*Math.exp(-2*beta*half*half);
  norm+=weight*si*si;
  val+=weight*si*Math.sin((j+1)*t)/(j+1);
 }
 return val/norm;
}
for(const beta of [1,2,4,8,16,32,64,128,256,512,1024,4096,8192]){
 const q=ratios(beta,75), larger=ratios(beta*1.125,75);
 for(let j=1;j<75;j++){
  assert(0<q[j]&&q[j]<1&&q[j+1]<q[j]&&larger[j]>q[j],'strict Bessel order and coupling');
  const qp=1-q[j]*q[j]-(2*j+1)*q[j]/beta;
  assert(qp>0,'Riccati derivative');numeric+=2;
 }
 for(const j of [1,2,3,4,6,8,16]){
  near(Math.exp(lratio(q,j)),integralRatio(beta,j),5e-13,'independent Haar quadrature');numeric++;
 }
 const P=128, z=Array.from({length:75},(_,j)=>Math.exp(P*lratio(q,j)));
 let correction=0,dlog=0;
 for(let j=1;j<75;j++){
  dlog+=(1-q[j]*q[j]-(2*j+1)*q[j]/beta)/q[j];
  correction+=z[j]*dlog;
 }
 correction/=z.reduce((x,y)=>x+y,0);
 assert(correction>0&&1-q[1]-correction>0,'finite torus defect is smaller than free defect');numeric++;
}
let finest=[];
for(const N of [128,256,512,1024,2048])for(const m of [4,16,N/4]){
 const a=4/N,h=N/4,d=h/8,beta=m/a, q=ratios(beta,100);
 const E=Array.from({length:81},(_,j)=>-m/a*lratio(q,j));
 near(E[1],1.5,5/beta,'Casimir E1');numeric++;
 for(let k=0;k<78;k++){
  assert(E[k+2]-E[k]>=E[2]-1e-8&&E[k+2]-E[k]>3,'all same-parity Bohr differences above 3');numeric++;
 }
 const b=k=>Math.max(0,1-32*Math.abs(k)/h);
 const w=t=>b(t-h/2-d)+b(t-h/2+d)-b(t-h/2-2*d)-b(t-h/2+2*d);
 let W=0;
 for(let t=0;t<=h;t++){
  assert(w(t)===w(h-t),'midpoint even');exact++;
  if(w(t)!==0){assert(t>0&&t<h,'strict interior');exact++}
  W+=w(t);
 }
 assert(W===0,'exact zero plateau');exact++;
 const Z=E.reduce((v,e)=>v+Math.exp(-4*e),0);
 assert(Z<=1/(1-Math.exp(-4*E[1]))+1e-10,'actual partition trace geometric envelope');numeric++;
 for(const j of [2,4,6]){
  let elem=0,atom=0,diagonal=0;
  for(let t=0;t<=h;t++){
   elem+=a*w(t)*Math.exp(-a*(h-t)*E[j]);
   diagonal+=a*w(t)*Math.exp(-a*h*E[j]);
   atom+=a*b(t-h/2)*Math.exp(a*(t-h/2)*E[j]);
  }
  const form=2*Math.exp(-a*h*E[j]/2)*atom*(Math.cosh(a*d*E[j])-Math.cosh(2*a*d*E[j]));
  near(elem,form,2e-14,'vacuum channel via shifted-weight factorization');
  near(diagonal,0,1e-15,'equal-energy insertion');
  assert(elem<0&&elem*elem/Z>0,'order-one nonzero vacuum channel');
  numeric+=3;
  if(N===2048&&m===N/4)finest.push({highest_weight:j,physical_energy:E[j],vacuum_matrix_element:elem,reflection_lower_bound:elem*elem/Z});
 }
}
const summary={exact_checks:exact,numerical_checks:numeric,finest_full_spatial_refinement:finest,limits:'Analytic proof, not a Monte Carlo run or an external referee.'};
console.log(JSON.stringify(summary,null,2));
