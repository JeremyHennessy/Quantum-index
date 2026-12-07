// Brute-force conditioning on a four-state reversible symmetric chain.
let checks=0;
const ensure=(x,s)=>{if(!x)throw Error(s);checks++};
const close=(x,y)=>Math.abs(x-y)<3e-13;
const dot=(v,w)=>v.reduce((s,x,i)=>s+x*w[i]/4,0);
const mul=(P,v)=>P.map(row=>row.reduce((s,x,i)=>s+x*v[i],0));
const pow=(P,t)=>{let A=P.map((r,i)=>r.map((_,j)=>+(i===j)));for(let k=0;k<t;k++)A=A.map(v=>mul(P,v));return A};
const sig=[1,1,-1,-1];
for(let caseId=1;caseId<=40;caseId++){
 const angle=caseId/61;
 const w=[1,-1,-1,1],even=[1,-1,1,-1];
 const oo=sig.map((x,i)=>x*Math.cos(angle)+w[i]*Math.sin(angle));
 const z=sig.map((x,i)=>-x*Math.sin(angle)+w[i]*Math.cos(angle));
 const r=.31+caseId/1000,q=.09,a0=.46;
 const P=sig.map((_,i)=>sig.map((_,j)=>(1+r*oo[i]*oo[j]+q*z[i]*z[j]+a0*even[i]*even[j])/4));
 const v=[1,3,-1,-3]; // genuine odd source in paired state order
 for(let m=0;m<6;m++)for(let l=1;l<=16;l++){
  const f=mul(pow(P,m),v),L=pow(P,l);
  const mass=[0,0,0,0],left=[0,0,0,0],right=[0,0,0,0];
  let full=0;
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const index=2*(sig[i]>0)+(sig[j]>0),p=L[i][j]/4;
   mass[index]+=p;left[index]+=p*f[i];right[index]+=p*f[j];full+=p*f[i]*f[j];
  }
  const observed=mass.reduce((s,v,i)=>s+left[i]*right[i]/v,0);
  const k=dot(sig,mul(L,sig)),a=dot(f,sig),b=dot(f,mul(L,sig));
  ensure(close(observed,(2*a*b-(a*a+b*b)*k)/(1-k*k)),"binary formula");
  ensure(close(full,dot(f,mul(L,f))),"direct full covariance");
  if(m===5&&l===14){
   const u=dot(oo,sig),frac=2*u*u-u**4;
   ensure(Math.abs(observed/full-frac)<.002,"leading fraction");
  }
 }
}
// Radial quadrature in the unit-variance three-color Gaussian control.
let e=0,prob=0;const h=1/4096,N=12/h;
for(let j=0;j<=N;j++){const x=j*h,w=(j===0||j===N)?1:j%2?4:2;
 const t=w*h/3*Math.sqrt(2/Math.PI)*x*x*Math.exp(-x*x/2);e+=x*t;prob+=t;}
ensure(Math.abs(prob-1)<5e-13,"Maxwell normalization");
ensure(Math.abs(e*Math.sqrt(2/Math.PI)-4/Math.PI)<5e-13,"sign overlap");
const u2=16/(3*Math.PI**2);console.log({checks,u2,retained:2*u2-u2*u2,conditional:(1-u2)**2});
