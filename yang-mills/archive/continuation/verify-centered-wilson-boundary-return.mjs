import assert from 'node:assert/strict';
let seed=90131,forms=0,series=0,bands=0;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)%79)/79;
const dot=(u,v)=>u.reduce((s,x,i)=>s+x*v[i],0);
for(let t=0;t<600;t++){
 const n=2+t%6,A=Array.from({length:n},()=>Array.from({length:n},()=>0));
 const W=A.map(r=>r.slice());
 for(let i=0;i<n;i++)for(let j=i;j<n;j++){A[i][j]=A[j][i]=rand()+.08;W[i][j]=W[j][i]=2*rand()-1;}
 const mu=A.map(r=>r.reduce((s,x)=>s+x,0)),z=mu.reduce((s,x)=>s+x,0);
 const m=A.map((a,i)=>dot(a,W[i])/mu[i]);
 const f=A.map(()=>2*rand()-1),g=A.map(()=>2*rand()-1);
 let a=0,ef=0,eg=0,fg=0;
 for(let i=0;i<n;i++)for(let j=0;j<n;j++){
  const p=A[i][j]/z,df=f[i]-f[j],dg=g[i]-g[j];
  a+=p*W[i][j]*f[i]*g[j];ef+=p*df*df/2;eg+=p*dg*dg/2;fg-=p*W[i][j]*df*dg/2;
 }
 const end=dot(f,g.map((v,i)=>v*m[i]*mu[i]/z));
 assert(Math.abs(a-end-fg)<1e-13&&Math.abs(fg)<=Math.sqrt(ef*eg)+1e-13);forms++;
}
for(const r of [.02,.1,.3,.5,.7,.87,.95,.98,.995])for(const x of [0,.01,.1,.3,.6,.9,.99,1]){
 const s=r*(1-x)/((1-r)*(1-r*x));
 let rec=0,R=1,X=1;
 for(let k=1;k<10000;k++){R*=r;X*=x;rec+=R*(1-X);}
 assert(Math.abs(s-rec)<1e-10*(1+s));series++;
}
for(const beta of [1,2,8,16,32,64,128,256])for(const E of [0,.5,1,2,5,8,12]){
 const a=Math.exp(-beta-10),u=a*E,c=1.5/beta,logr0=-2*Math.log1p(c),logr=logr0+u;
 const z0=-Math.expm1(logr0),z=-Math.expm1(logr),dl=-Math.expm1(-u);
 const form=Math.exp(logr)*dl/(z*z0),shift=Math.exp(logr0)*Math.expm1(u)/(z*z0);
 assert(form<=5*u*beta*beta&&shift<=5*u*beta*beta);bands++;
}
console.log({reversibleSignedForms:forms,summedGeometricChecks:series,lowBandAndVacuumChecks:bands});
