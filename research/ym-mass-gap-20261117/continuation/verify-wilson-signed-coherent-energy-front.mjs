// node verify-wilson-signed-coherent-energy-front.mjs
import assert from 'node:assert/strict';
let seed=232323;function rnd(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;}
const pick=()=>2*rnd()-1;
const vv=(f)=>[f(0),f(1)], dot=(x,y)=>x[0]*y[0]+x[1]*y[1];
const g=x=>[4*Math.sin(x[0])*Math.cos(x[0])*Math.sin(x[1])**2,4*Math.sin(x[1])*Math.cos(x[1])*Math.sin(x[0])**2];
const h=x=>[[4*Math.cos(2*x[0])*Math.sin(x[1])**2,8*Math.sin(x[0])*Math.cos(x[0])*Math.sin(x[1])*Math.cos(x[1])],[8*Math.sin(x[0])*Math.cos(x[0])*Math.sin(x[1])*Math.cos(x[1]),4*Math.cos(2*x[1])*Math.sin(x[0])**2]];
const close=(x,y)=>assert(Math.abs(x-y)<3e-10*(1+Math.abs(y)),x+' != '+y);
let fluxCases=0,diffCases=0,quadratureCases=0,waveModes=0;
for(const n of [6,9,16])for(const a of [.007,.03,.08,.2])for(const c of [.7,1.3])for(let r=0;r<15;r++){
 const mu=.8+3*rnd(), M=1.1, om=.9;
 const q0=Array.from({length:n},()=>vv(()=>a*M*pick())),q1=Array.from({length:n},()=>vv(()=>a*M*pick()));
 const p0=Array.from({length:n},()=>vv(()=>a*M*pick())),p1=Array.from({length:n},()=>vv(()=>a*M*pick()));
 const u=q0.map((x,j)=>vv(k=>(q1[j][k]-x[k])/a)),v=p0.map((x,j)=>vv(k=>(p1[j][k]-x[k])/a));
 const ep=j=>(j+1)%n,em=j=>(j+n-1)%n;
 const dist=x=>Math.min(x,n-x)*a;
 const w=Array.from({length:n},(_,j)=>Math.exp(2*mu*dist(j)));
 const m=Array.from({length:n},(_,j)=>Math.exp(2*mu*dist(j+.5)));
 const bond=(q,j,k)=>q[ep(j)][k]-q[j][k];
 const bb=q0.map((_,j)=>vv(k=>{
  const x=bond(q0,j,k),y=bond(q1,j,k),d=(y-x)/2;
  return Math.cos((y+x)/2)*(d?Math.sin(d)/d:1);
 }));
 const db=q0.map((_,j)=>vv(k=>{
  let z=0;for(let s of [0,.5,1]){
   const v=(1-s)*bond(q0,j,k)+s*bond(q1,j,k),d=(1-s)*bond(p0,j,k)+s*bond(p1,j,k);
   z-=(s===.5?4:1)*Math.sin(v)*d/6;
  }return z;
 }));
 const D=u.map((x,j)=>vv(k=>(u[ep(j)][k]-x[k])/a));
 const V=v.map((x,j)=>vv(k=>(v[ep(j)][k]-x[k])/a));
 let EE=0, direct=0, flux=0, rem=0;
 for(let j=0;j<n;j++){
  const a0=g(q0[j]),a1=g(q1[j]);
  const acc=vv(k=>c*c*(Math.sin(bond(q1,j,k))-Math.sin(bond(q1,em(j),k))-Math.sin(bond(q0,j,k))+Math.sin(bond(q0,em(j),k))-a1[k]+a0[k])/a**3);
  const rest=vv(k=>-c*c*(a1[k]-a0[k])/a**3);
  const hm=[0,0];
  // Independent four-point Gauss–Legendre for the exact mean Hessian.
  const dx=[-.8611363115940526,-.3399810435848563,.3399810435848563,.8611363115940526],dw=[.3478548451374538,.6521451548625461,.6521451548625461,.3478548451374538];
  for(let l=0;l<4;l++){
   const H=h(vv(k=>q0[j][k]+(dx[l]+1)*a*u[j][k]/2));
   for(let k=0;k<2;k++) hm[k]+=dw[l]*dot(H[k],u[j])/2;
  }
  for(let k=0;k<2;k++){
   assert(bb[j][k]>=.5&&bb[j][k]<=1+1e-15);
   close(acc[k],c*c*(bb[j][k]*D[j][k]-bb[em(j)][k]*D[em(j)][k])/a+rest[k]);diffCases++;
   assert(Math.abs(rest[k]+c*c*hm[k]/a**2)<2e-6);quadratureCases++;
   EE+=a*(w[j]*(v[j][k]**2+om**2*u[j][k]**2)+c*c*m[j]*bb[j][k]*D[j][k]**2)/2;
   direct+=a*w[j]*v[j][k]*(acc[k]+om**2*u[j][k])+a*c*c*m[j]*(bb[j][k]*D[j][k]*V[j][k]+.5*db[j][k]*D[j][k]**2);
   flux+=c*c*((w[j]-m[j])*v[j][k]-(w[ep(j)]-m[j])*v[ep(j)][k])*bb[j][k]*D[j][k];
   rem+=a*w[j]*v[j][k]*(rest[k]+om**2*u[j][k])+a*c*c*m[j]*.5*db[j][k]*D[j][k]**2;
  }
 }
 close(direct,flux+rem);
 assert(Math.abs(flux)<= 4*c/a*Math.sinh(mu*a/2)*EE + 1e-9);fluxCases++;
}
for(const a of [.01,.03,.1])for(let j=0;j<=1000;j++){
 const p=Math.PI*j/1001;
 const t=1e-5,c=1.2,k=p/a+t;
 const omega=x=>2*c/a*Math.sin(a*x/2), numeric=(omega(k+t)-omega(k-t))/(2*t);
 assert(Math.abs(numeric-c*Math.cos(a*k/2))<3e-8 && numeric<=c+3e-8);waveModes++;
}
console.log(JSON.stringify({fluxCases,diffCases,quadratureCases,waveModes}));
