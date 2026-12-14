// Deterministic checks for the two-leg center-pressure localization.
// Run: node verify-wilson-ambient-center-middle-2026-12-14.mjs
const assert=(v,m)=>{if(!v)throw Error(m)};
const eta=(u,R)=>{const x=u/(2*R);return Math.abs(x)<1e-10?1:(Math.sin(x)/x)**2;};
const range=n=>Array.from({length:n},(_,i)=>i);
const frob=A=>Math.sqrt(A.flat().reduce((s,x)=>s+x*x,0));
const dist=(A,B)=>Math.max(...A.flatMap((r,i)=>r.map((x,j)=>Math.abs(x-B[i][j]))));
let seed=59228713;
const random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
let matrices=0,quadric=0,profiles=0,high=0,controls=0,maxIntegrationError=0;
for(let run=0;run<64;run++){
 const n=3+run%5,I=range(n),E=I.map(()=>8*random()-3).sort((a,b)=>a-b),R=0.7+5*random();
 const v=I.map(()=>random()-.5), vn=Math.hypot(...v);
 const J=I.map(i=>I.map(j=>Number(i===j)-2*v[i]*v[j]/vn**2));
 const D=I.map(i=>I.map(j=>I.reduce((s,k)=>s+J[i][k]*E[k]*J[k][j],0)-Number(i===j)*E[i]));
 const W=(i,j,k)=>E[k]-(E[i]+E[j])/2;
 const M=I.map(i=>I.map(j=>I.reduce((s,k)=>s+W(i,j,k)*eta(W(i,j,k),R)*J[i][k]*J[k][j],0)));
 const L=I.map(i=>I.map(j=>eta((E[i]-E[j])/2,R)*D[i][j]));
 const Q=I.map(i=>I.map(j=>M[i][j]-L[i][j]));
 const Mquad=I.map(()=>I.map(()=>0)), Qquad=I.map(()=>I.map(()=>0));
 const N=384;
 for(let t=0;t<=N;t++){
  const u=t/N,weight=2*(1-u)/N*(t===0||t===N?.5:1),s=u/R;
  // Direct matrix products D(t/2)*[J(t/2)J(-t/2)-I] and its right cousin.
  const A=I.map(i=>I.map(j=>I.reduce((v,k)=>{
    const x=-s*W(i,j,k),a=J[i][k]*J[k][j];
    return [v[0]+Math.cos(x)*a,v[1]+Math.sin(x)*a];
  },[-Number(i===j),0])));
  for(const i of I)for(const j of I){
   Mquad[i][j]+=weight*I.reduce((v,k)=>v+W(i,j,k)*Math.cos(s*W(i,j,k))*J[i][k]*J[k][j],0);
   Qquad[i][j]+=weight*.5*I.reduce((v,k)=>{
    const a=(E[i]-E[k])*s/2,b=-(E[k]-E[j])*s/2;
    return v+D[i][k]*(Math.cos(a)*A[k][j][0]-Math.sin(a)*A[k][j][1])
     +D[k][j]*(A[i][k][0]*Math.cos(b)-A[i][k][1]*Math.sin(b));
   },0);
  }
 }
 maxIntegrationError=Math.max(maxIntegrationError,dist(M,Mquad),dist(Q,Qquad));
 assert(dist(M,Mquad)<2e-4&&dist(Q,Qquad)<2e-4,"time integral against independent product");
 const translated=E.map(e=>e+100000);
 assert(dist(M,I.map(i=>I.map(j=>I.reduce((s,k)=>{
   const x=translated[k]-(translated[i]+translated[j])/2;
   return s+x*eta(x,R)*J[i][k]*J[k][j];
 },0))))<2e-10,"large common energy invariance");
 high++;matrices++;
 const budget=frob(D)**2/(3*R);
 for(let p=0;p<12;p++){
  const x=I.map(()=>2*random()-1);
  const q=I.reduce((s,i)=>s+x[i]*I.reduce((v,j)=>v+Q[i][j]*x[j],0),0);
  assert(Math.abs(q)<=budget*x.reduce((s,y)=>s+y*y,0)+1e-10,"relative increment budget");quadric++;
 }
 const h=.1+8*random(),b=.2+2*random(),weights=E.map(e=>Math.exp(-b*e));
 const norm=A=>Math.sqrt(I.reduce((s,i)=>s+I.reduce((z,j)=>z+(E[i]>E[j]&&E[i]-E[j]<=h?weights[j]*A[i][j]**2:0),0),0)/weights.reduce((s,v)=>s+v,0));
 assert(Math.abs(norm(I.map(i=>I.map(j=>D[i][j]-M[i][j]))))<=norm(Q)+Math.min(1,h*h/(16*R*R))*norm(D)+1e-9,"positive band triangle");profiles++;
}
for(const B of [0.4,1,2,4])for(const R of [2,3,8])for(let j=1;j<=6;j++){
 const eps=Math.exp(-j*j),E=[j,j+1,j+1+eps],J=[[1/3,-2/3,-2/3],[-2/3,1/3,-2/3],[-2/3,-2/3,1/3]];
 const amt=E.reduce((s,k,i)=>{const r=k-(E[1]+E[2])/2;return s+r*eta(r,R)*J[1][i]*J[i][2]},0);
 const expected=-4/9*(1+eps/2)*eta(1+eps/2,R);
 assert(Math.abs(amt-expected)<1e-12&&Math.abs(amt)>.41,"homogeneous onsite comparator pressure");
 assert(Number.isFinite(-B*(j+1)+j*j+2*Math.log(Math.abs(amt))),"log weighted comparator"); controls++;
}
console.log(JSON.stringify({matrices,quadric,profiles,high,controls,maxIntegrationError}));
