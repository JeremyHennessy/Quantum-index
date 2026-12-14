// Actual class-sector one-square clock controls on a fixed graph.
// This fixture is separate from the full Gauss reduced-trace proof.
const assert=(x,m)=>{if(!x)throw Error(m)};
const R=n=>Array.from({length:n},(_,i)=>i);
const times=[0,.2,.5,.8];
function free(h,t){
 let z=0,re=0,im=0,m1=0,m2=0;
 for(let j=0;j<=Math.ceil(7/h);j++){
  const e=4*h*h*j*(j+2),w=Math.exp(-e);z+=w;
  for(const k of [j-1,j+1])if(k>=0){
   const u=(4*h*h*k*(k+2)-e)/h;
   re+=w*Math.cos(t*u)/4;im+=w*Math.sin(t*u)/4;m1+=w*u/4;m2+=w*u*u/4;
  }
 }return [re/z,im/z,m1/z,m2/z];
}
const freeSummary=[];
for(const h of [.18,.09,.045,.0225,.01125]){
 const probes=times.map(t=>free(h,t));const e0=Math.max(...times.map((t,i)=>Math.abs(probes[i][0]-.5*Math.exp(-4*t*t))));
 freeSummary.push({h,e0,imag:Math.max(...probes.map(p=>Math.abs(p[1]))),second:probes[0][3]});
}
assert(freeSummary.at(-1).e0<.014&&Math.abs(freeSummary.at(-1).second-4)<.14,"free clock and second moment");
assert(freeSummary.at(-1).e0<freeSummary[0].e0/3,"free convergence");
function eig(A){
 const n=A.length,I=R(n),V=I.map(i=>I.map(j=>Number(i===j)));
 let sweep=0,peak=Infinity;
 for(;sweep<70;sweep++){
  peak=0;
  for(let p=0;p<n;p++)for(let q=p+1;q<n;q++){
   const b=A[p][q];peak=Math.max(peak,Math.abs(b));if(Math.abs(b)<3e-14)continue;
   const a=A[p][p],d=A[q][q],r=(d-a)/(2*b),t=(r<0?-1:1)/(Math.abs(r)+Math.hypot(1,r)),c=1/Math.hypot(1,t),s=t*c;
   A[p][p]=a-t*b;A[q][q]=d+t*b;A[p][q]=A[q][p]=0;
   for(const k of I){
    if(k!==p&&k!==q){const x=A[k][p],y=A[k][q];A[k][p]=A[p][k]=c*x-s*y;A[k][q]=A[q][k]=s*x+c*y;}
    const x=V[k][p],y=V[k][q];V[k][p]=c*x-s*y;V[k][q]=s*x+c*y;
   }
  }if(peak<1e-12)break;
 }
 assert(peak<1e-11,"Jacobi convergence");return {E:I.map(i=>A[i][i]),V};
}
function quantum(h,z,n){
 const I=R(n),A=I.map(i=>I.map(j=>i===j?4*h*h*i*(i+2)+z:Math.abs(i-j)===1?-z/2:0));
 const {E,V}=eig(A.map(row=>[...row]));const weights=E.map(e=>Math.exp(-e)),Z=weights.reduce((s,v)=>s+v,0);
 const norm=Math.max(...I.map(j=>Math.hypot(...I.map(i=>I.reduce((u,k)=>u+A[i][k]*V[k][j],0)-E[j]*V[i][j]))));
 assert(norm<1e-8,"eigenvector residual");
 const F=I.map(i=>I.map(j=>R(n-1).reduce((s,k)=>s+(V[k][i]*V[k+1][j]+V[k+1][i]*V[k][j])/2,0)));
 const mean=I.reduce((s,i)=>s+weights[i]*F[i][i],0)/Z;
 const val=times.map(t=>{let re=0,im=0;for(const i of I)for(const j of I){
  const u=(E[j]-E[i])/h,w=weights[i]*F[i][j]**2/Z;re+=w*Math.cos(t*u);im+=w*Math.sin(t*u);
 }return [re-mean**2,im]});
 return {re:val.map(v=>v[0]),im:Math.max(...val.map(v=>Math.abs(v[1]))),mean,norm};
}
function classical(z,N,K,step){
 let Z=0,mean=0,C=times.map(()=>0),err=0;
 for(let i=0;i<N;i++)for(let j=0;j<K;j++){
  const x0=2*Math.PI*(i+.5)/N,p0=6*(j+.5)/K-3,w=Math.exp(-4*p0*p0-z*(1-Math.cos(x0))),xC=Math.cos(x0);
  Z+=w;mean+=w*xC;
  let x=x0,p=p0,prev=0;
  for(let ti=0;ti<times.length;ti++){
   const t=times[ti],n=Math.ceil((t-prev)/step),dt=n?(t-prev)/n:0;prev=t;
   for(let k=0;k<n;k++){p-=dt*z*Math.sin(x)/2;x+=dt*8*p;p-=dt*z*Math.sin(x)/2;}
   C[ti]+=w*xC*Math.cos(x);
  }
  err=Math.max(err,Math.abs(4*p*p+z*(1-Math.cos(x))-4*p0*p0-z*(1-Math.cos(x0))));
 }
 return {re:C.map(x=>x/Z-(mean/Z)**2),mean:mean/Z,err};
}
const z=.4,c=classical(z,64,84,.004),fine=classical(z,80,104,.002);
assert(Math.max(...c.re.map((x,i)=>Math.abs(x-fine.re[i])))<.00004,"classical quadrature and trajectory refinement");
const interacting=[];
for(const h of [.2,.1,.055,.035,.0225]){
 const n=Math.ceil(3.6/h),q=quantum(h,z,n),q2=quantum(h,z,n+4);
 assert(Math.max(...q.re.map((x,i)=>Math.abs(x-q2.re[i])))<1e-10,"label boundary replay");
 interacting.push({h,n,error:Math.max(...q.re.map((x,i)=>Math.abs(x-fine.re[i]))),imag:q.im,mean:q.mean,residual:q.norm});
}
assert(interacting.at(-1).error<.027&&interacting.at(-1).error<interacting[0].error*.45,"interacting finite-time clock");

let curvature=0, pressureBounds=0;
for(const d of [.004,.02,.13,.5])for(const zc of [.1,.2,.7])for(const z of [.02,.055,.12,.17,.29,.61,.9,1.1]){
 const x=z-zc,r=Math.hypot(d,x/2),gap=2*r,p=.5*(1+Math.tanh(r));
 const Noff=d*d/(4*r*r), m=4*z*z*p*Noff;
 const chiDerivative=d*d/(4*r**3)*Math.tanh(r)+x*x/(16*r*r)/Math.cosh(r)**2;
 const chiStatic=x*x/(16*r*r)/Math.cosh(r)**2;
 const divided=-Math.expm1(-gap)/gap;
 assert(Math.abs(chiDerivative-chiStatic-divided*m/(2*z*z))<1e-11,"two-sided pressure curvature");
 const R1=m*gap*gap*divided,R3=R1*gap*gap;
 const h=.13,low=.5*h,high=3*h;
 if(gap<low)assert(R1<=2*z*z*low**2*chiDerivative+1e-12,"soft lower cut debit");
 if(gap>high)assert(R1<=R3/high**2+1e-12,"third moment upper cut");
 curvature++;
}
for(const [a,b] of [[.02,.3],[.04,.2],[.2,.9]])for(const d of [.0003,.1,.5]){
 const slope=z=>{const x=z-.25,r=Math.hypot(d,x/2);return -.5+x*Math.tanh(r)/(4*r)};
 assert(slope(b)-slope(a)>=0&&slope(b)-slope(a)<=1,"bounded pressure slope");pressureBounds++;
}

console.log(JSON.stringify({times,freeSummary,interacting,reference:fine,curvature,pressureBounds}));
