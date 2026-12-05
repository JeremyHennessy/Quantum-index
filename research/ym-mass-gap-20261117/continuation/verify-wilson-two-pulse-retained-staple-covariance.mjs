// Diagnostics only; actual Wilson-law estimates are analytic.
const yes=(v,m)=>{if(!v)throw Error(m);};
let capChecks=0, shellChecks=0, gramChecks=0;
for(const beta of [128,512,2048,8192])for(let d=2;d<=6;d++)for(let j=0;j<400;j++){
 const v=Array.from({length:d},(_,i)=>[0,1,2].map(k=>2*Math.sin((1+j)*(2+3*i+k)*.131)));
 const a=v.reduce((s,q)=>s+Math.sqrt(1-q.reduce((w,z)=>w+z*z,0)/beta),0);
 const z=[0,1,2].map(k=>v.reduce((s,q)=>s+q[k],0));
 const m=z.reduce((s,t)=>s+t*t,0);
 const ell=m/(Math.hypot(a,Math.sqrt(m/beta))+a),target=m/(2*d);
 yes(Math.abs(ell-target)<100*d/beta,"actual quaternion cap approximation");capChecks++;
}
for(let j=1;j<=1200;j++){
 const r=j/73,h=(1+j%71)/600;
 const shell=(4*Math.PI/3)*((r+h)**1.5-r**1.5);
 yes(shell<=2*Math.PI*Math.sqrt(r+h)*h+1e-11,"radial shell");shellChecks++;
}
for(let j=1;j<=275;j++){
 const x=[.25,1+j/137,3+1/j],l=[.5/j,1.5+j/900,3+j/500],p=[.22,.45,.33];
 const F=Array.from({length:7},(_,i)=>x.map(t=>Math.exp(-t/4)*t**i));
 const a=[1];for(let i=1;i<F.length;i++)a.push(a[i-1]/(4*(2*i)*(2*i+1)));
 let Z=0,N=0,ML=0,det=0;const u=F.map(row=>row.reduce((s,v,k)=>s+v*p[k],0));
 const v=F.map(row=>row.reduce((s,w,k)=>s+w*p[k]*l[k],0));
 for(let i=0;i<x.length;i++)for(let k=0;k<x.length;k++){
  const w=p[i]*p[k]*F.reduce((s,row,m)=>s+a[m]*row[i]*row[k],0);
  Z+=w;ML+=w*l[i];N+=w*l[i]*l[k];
 }
 for(let i=0;i<a.length;i++)for(let k=i+1;k<a.length;k++)det+=a[i]*a[k]*(u[i]*v[k]-u[k]*v[i])**2;
 yes(Math.abs(N*Z-ML*ML-det)<1e-11,"paired exterior Gram covariance");
 yes(det>=a[1]*(u[0]*v[1]-u[1]*v[0])**2,"first two features lower");gramChecks+=2;
}
console.log(JSON.stringify({capChecks,shellChecks,gramChecks}));