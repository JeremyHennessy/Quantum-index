// node verify-wilson-hot-positive-band-2026-12-14.mjs
// Deterministic independent compact-force and sum-rule algebra checks.
let seed=0xfc1248aa;
const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)+.5)/2**32;
const ck=(s,label)=>{if(!s)throw Error(label)};
const close=(a,b,t=1e-9)=>Math.abs(a-b)<=t*(1+Math.abs(a)+Math.abs(b));
const one=[1,0,0,0],axes=[[0,1,0,0],[0,0,1,0],[0,0,0,1]];
const qmul=([a,b,c,d],[p,q,r,s])=>[a*p-b*q-c*r-d*s,a*q+b*p+c*s-d*r,a*r+c*p+d*q-b*s,a*s+d*p+b*r-c*q];
const inv=([a,b,c,d])=>[a,-b,-c,-d], neg=x=>x.map(v=>-v);
const rand=()=>{const q=Array.from({length:4},()=>2*r()-1);return q.map(x=>x/Math.hypot(...q));};
const n=5, move=(i,d)=>i+(Math.floor(i/n**d)%n===n-1?1-n:1)*n**d;
const face=[];
for(let i=0;i<n**3;i++)for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)face.push([[3*i+a,1],[3*move(i,a)+b,1],[3*move(i,b)+a,-1],[3*i+b,-1]]);
const e=0,star=face.filter(f=>f.some(x=>x[0]===e));
ck(star.length===4,"actual spatial star");
const op=star.map(f=>f[(f.findIndex(d=>d[0]===e)+2)%4][0]);
ck(new Set(op).size===4&&op.every(x=>star.filter(f=>f.some(v=>v[0]===x)).length===1),"independent opposite-center flips");
function h(f,Q){return 1-f.reduce((p,[i,s])=>qmul(p,s===1?Q[i]:inv(Q[i])),one)[0];}
function grad(f,Q){
 return axes.map(b=>-f.reduce((p,[i,s])=>{
   let x=s===1?Q[i]:inv(Q[i]);
   if(i===e)x=s===1?qmul(b,x):neg(qmul(x,b));
   return qmul(p,x);
 },one)[0]);
}
let forces=0,haar=0,band=0,fsum=0,col=0;
for(let j=0;j<64;j++){
 const Q=Array.from({length:3*n**3},rand), x=Q[e], b=star.map(()=>2*r()-1);
 const d=1e-5;
 for(const face of star){
   const g=grad(face,Q),w=1-h(face,Q);
   ck(close(g.reduce((a,p)=>a+p*p,0),1-w*w),"actual normalized gradient");
   for(let k=0;k<3;k++){
     const u=[...axes[k]].map(v=>v*Math.sin(d));u[0]=Math.cos(d);Q[e]=qmul(u,x);const p=h(face,Q);
     u[1]*=-1;u[2]*=-1;u[3]*=-1;Q[e]=qmul(u,x);const m=h(face,Q);Q[e]=x;
     ck(close((p-m)/(2*d),g[k]),"differentiate forward and inverse plaquette");forces++;
   }
 }
 let avg=0;
 for(const u of [one,...axes]){
  Q[e]=u;
  for(let mask=0;mask<16;mask++){
   const L=Q.slice();op.forEach((k,i)=>{if((mask>>i)&1)L[k]=neg(L[k]);});
   const g=[0,0,0];star.forEach((f,i)=>grad(f,L).forEach((v,j)=>g[j]+=b[i]*v));avg+=g.reduce((a,v)=>a+v*v,0)/64;
  }
 }
 ck(close(avg,.75*b.reduce((a,v)=>a+v*v,0)),"exact Haar second-design and four sign cancellations");haar++;
}
// Standard thermal double commutator with both endpoint orientations; no hidden zero block.
for(let j=0;j<96;j++){
 const b=.003+(j%12)*.004,z=.15+j/125,R=Array.from({length:5},()=>r()*3).sort((a,b)=>a-b);
 const p=R.map(x=>Math.exp(-x));const Z=p.reduce((a,b)=>a+b);for(let i=0;i<5;i++)p[i]/=Z;
 let m1=0,m3=0,d1=0,d3=0;
 const A=Array.from({length:5},()=>Array(5).fill(0));for(let i=0;i<5;i++)for(let k=0;k<=i;k++)A[i][k]=A[k][i]=2*r()-1;
 for(let i=0;i<5;i++)for(let k=0;k<5;k++){const w=R[k]-R[i],a=A[i][k]**2;
  d1+=p[i]*2*w*a;d3+=p[i]*2*w*w*w*a;
  if(w>0){m1+=p[i]*w*(-Math.expm1(-w))*a;m3+=p[i]*w*w*w*(-Math.expm1(-w))*a;} }
 ck(close(d1,2*m1)&&close(d3,2*m3),"first and third detailed balance");fsum++;
 const vals=[[.2*Math.sqrt(b),8*z*z],[Math.sqrt(b),2*z*z],[2*Math.sqrt(b),z*z],[12*Math.sqrt(b),.005*z*z]];
 const q=w=>w*(-Math.expm1(-w));
 const lo=vals.filter(([w])=>w<=3*Math.sqrt(b)).reduce((t,[w,x])=>t+x*q(w),0);
 const total=vals.reduce((t,[w,x])=>t+x*q(w),0),third=vals.reduce((t,[w,x])=>t+x*q(w)*w*w,0);
 const mu=vals.filter(([w])=>w<=3*Math.sqrt(b)).reduce((t,[w,x])=>t+x,0);
 ck(total-lo<=third/(9*b)+1e-12&&mu+1e-12>=lo/(9*b),"shrinking positive-band inequalities");band++;
 const soft=Math.sqrt(b)*2**(-j/9), huge=b*z*z/q(soft);
 ck(close(huge*q(soft),b*z*z)&&huge*q(soft)*soft*soft<=b*b*z*z+1e-10,"soft concentrated countercontrol");col++;
}
console.log(JSON.stringify({forces,haarAverages:haar,thermalMomentIdentities:fsum,bandChecks:band,softControls:col}));
