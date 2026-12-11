// Exact finite arithmetic to check the weighted splitting, and numerical
// angular checks of the analytic SU(2) Haar-cap estimates. Not a Wilson simulation.
const eq=(a,b,s)=>{if(a!==b)throw Error(s+": "+a+" != "+b)};
const B=BigInt;
const tr=A=>A.reduce((s,row,i)=>s+row[i],0n);
const tp=A=>A[0].map((_,j)=>A.map(row=>row[j]));
const plus=(A,D)=>A.map((r,i)=>r.map((v,j)=>v+D[i][j]));
const times=(A,D)=>A.map(r=>D[0].map((_,j)=>r.reduce((s,v,i)=>s+v*D[i][j],0n)));
const dr=v=>v.map((x,i)=>v.map((_,j)=>i===j?x:0n));
const pow=(A,n)=>{let L=dr(A.map(()=>1n));for(let i=0;i<n;i++)L=times(L,A);return L};
const asStr=A=>A.map(x=>x.join(",")).join(";");
const sc=(s,A)=>A.map(x=>x.map(v=>s*v));
let layer=0, polar=0, rankChecks=0;
for(let k=0;k<40;k++){
 const R=[[1n,B(1+k%5),3n],[4n,2n,B(k%7+1)],[B(k%4+1),0n,2n],[3n,1n,4n]], Rt=tp(R);
 const v=[0,1+k%6,(2+k)%8,(7+k)%8],W=dr(v.map(x=>2n**B(x)));
 const X=times(times(Rt,W),R);let A=times(Rt,R);
 for(let j=0;j<Math.max(...v);j++){
  const D=dr(v.map(x=>Number(x>j)?1n:0n));
  A=plus(A,sc(2n**B(j),times(times(Rt,D),R)));
 }
 eq(asStr(X),asStr(A),"exact integral/layer reconstruction");layer++;
 const Aleft=times(times(W,R),Rt);
 for(let n=1;n<=8;n++){
  eq(tr(pow(X,n)),tr(pow(Aleft,n)),"same positive spectral trace through polar map");polar++;
 }
}
const dim=j=>(j+1)*(j+2)*(2*j+3)/6;
for(let j=0;j<500;j++){
 eq(dim(j),Array.from({length:j+1},(_,n)=>(n+1)**2).reduce((a,b)=>a+b,0),"Peter--Weyl rank");rankChecks++;
}
function integrate(f,N=10000){
 let z=0;for(let i=0;i<N;i++)z+=f((i+.5)*Math.PI/N)*Math.PI/N;
 return z;
}
const t=1/8;let radial=0,kernel=0,minRatio=Infinity,maxRatio=0;
for(const beta of [1,2,4,8,16,32,64,128,256,512,1024,4096]){
 const h=theta=>2*Math.sin(theta/2)**2;
 const w=theta=>Math.exp(-2*t*beta*h(theta));
 const dens=theta=>2/Math.PI*Math.sin(theta)**2;
 const mass=integrate(x=>w(x)*dens(x));
 const eta=1/(2*Math.sqrt(beta)),cap=(eta-Math.sin(2*eta)/2)/Math.PI;
 if(!(mass>0&&mass<=1&&mass>=w(eta)*cap))throw Error("Haar cap invariant");
 radial++;
 for(const j of [0,1,2,3,4,6,10,16,24,32,48,63].filter(j=>j+1<=Math.sqrt(beta))){
  const D=dim(j); const k=(theta)=>{let c=0;for(let p=1;p<=j+1;p++)c+=p*Math.sin(p*theta);return c/Math.sqrt(D)};
  const full=integrate(x=>2/Math.PI*k(x)**2);
  const target=integrate(x=>w(x)*2/Math.PI*k(x)**2);
  const lower=(2/Math.PI)**2*D*w(eta)*cap;
  if(Math.abs(full-1)>1e-10||target<lower||target>D*mass*(1+1e-12))throw Error("normalized physical class kernel");
  const ratio=target/(D*beta**(-1.5));minRatio=Math.min(minRatio,ratio);maxRatio=Math.max(maxRatio,ratio);
  kernel++;
 }
}
console.log(JSON.stringify({layer,polar,rankChecks,radial,kernel,minRatio,maxRatio}));
