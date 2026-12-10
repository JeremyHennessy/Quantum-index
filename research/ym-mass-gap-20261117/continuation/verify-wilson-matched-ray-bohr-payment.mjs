// Independent checks: one-plaquette SU(2) label changes and finite-beta kinetic secant.
const assert=(ok,msg)=>{if(!ok)throw Error(JSON.stringify(msg));};
let labelChecks=0,resonant=0;
for(let sites=0;sites<16;sites++){
 const tuple=Array.from({length:4},(_,i)=>(sites>>i)&1),t=tuple.reduce((a,b)=>a+b,0);
 const C=x=>x*(x+2);
 function visit(i,v,up){
  if(i===4){
   const actual=v.reduce((s,x,j)=>s+C(x)-C(tuple[j]),0);
   assert(actual===12-6*t+8*up,{tuple,v,actual});
   if(actual===0){resonant++;assert(t===2&&up===0&&v.every(x=>x===0||x===1),{tuple,v});}
   labelChecks++;return;
  }
  visit(i+1,[...v,1+tuple[i]],up+tuple[i]);
  if(tuple[i])visit(i+1,[...v,0],up);
 }
 visit(0,[],0);
}
function evalMom(beta,h=0,mu0=0){
 // y=beta(1-t); exponential scaling avoids cancellation/overflow.
 // z=sqrt(y) removes endpoint singularity at t=1.
 const upper=Math.sqrt(Math.min(2*beta,72)),N=4096,step=upper/N,out=[0,0,0,0];let delta=0;
 for(let i=0;i<=N;i++){
  const z=i*step,y=z*z;
  const w=(i===0||i===N?1:i%2===1?4:2)*2*y*Math.sqrt(Math.max(0,2-y/beta))*Math.exp(-y);
  const e=Math.expm1(-h*y/beta);
  for(let p=0;p<=3;p++)out[p]+=w*(1+e)*y**p;
  delta+=w*(mu0-y)*e/beta;
 }
 const [mu,raw2,raw3]=out.slice(1).map(x=>x/out[0]);
 const variance=raw2-mu*mu,third=raw3-3*mu*raw2+2*mu**3;
 const r=1-mu/beta,rp=variance/beta**2,rpp=-third/beta**3;
 return {r,rp,rpp,mu,delta:delta/out[0]};
}
let secants=0, maxSec=0, momentChecks=0;
for(const beta of [8,12,16,20,24,28,32,64,128,512,1024,4096]){
 const a=evalMom(beta);
 assert(a.r>0&&a.r<1&&a.rp>0,{beta,a});
 assert(beta**2*a.rp<2&&beta**3*Math.abs(a.rpp)<4,{beta,a});
 if(beta>=128)assert(Math.abs(beta**2*a.rp-1.5)<.03,{beta,a});
 momentChecks++;
 if(beta>32)continue; // double-precision subtraction at the even smaller steps would be unsafe
 for(const stepFactor of [1,2,4])for(const nx of [1,4,6,8]){
  const s=stepFactor*beta**(-8), b=evalMom(beta,beta*beta*s,a.mu);
  const sec=Math.expm1(nx*Math.log1p(b.delta/a.r))/s;
  const deri=nx*(1+b.delta/a.r)**nx*beta**2*b.rp/b.r;
  const scaled=Math.abs(sec-deri)/(beta*s);
  assert(scaled<150,{beta,s,nx,sec,deri,scaled});
  maxSec=Math.max(maxSec,scaled);secants++;
 }
}
console.log(JSON.stringify({labelChecks,resonant,momentChecks,secants,maxScaledSecantDerivativeDifference:maxSec}));
