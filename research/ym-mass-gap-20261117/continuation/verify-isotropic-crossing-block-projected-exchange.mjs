
import assert from 'node:assert/strict';
const a=Math.sqrt(11)/2,b=Math.sqrt(19)/2, u=a/64,v=b/64, d2=u*v;
const f=q=>q/(1-q), g=q=>q/(1-q)**2;
function spectral(T,t){
 const q1=Math.exp(-T*a),q2=Math.exp(-T*b);
 const N1=2*f(q1*q1)+f(q1*q2),N2=2*f(q2*q2)+f(q1*q2);
 const ex=2*q1*(q1+q2)/((1-q1*q1)*(1-q2*q2));
 const w=[u*u*(6+4*N1)/(4*(1-q1*q1)), v*v*(6+4*N2)/(4*(1-q2*q2)), -d2*(3+N1+N2)/(1-q1*q2), -d2*ex];
 const om=[2*a,2*b,a+b,b-a];
 const plateau=4*u*u*g(q1*q1)+(u+v)**2*g(q1*q2)+4*v*v*g(q2*q2);
 const value=plateau+w.reduce((x,y,i)=>x+y*(Math.exp(-t*om[i])+Math.exp(-(T-t)*om[i])),0);
 return {value,plateau,w,om,ex};
}
function twist(T,t,panels=8192){
 let norm=0,cond=0,m=0,m2=0;
 const q=[Math.exp(-T*a),Math.exp(-T*b)];
 for(let j=0;j<panels;j++){
  const th=Math.PI*(j+0.5)/panels,s=Math.sin(th/2)**2,c=Math.cos(th),st=Math.sin(th);
  let w=s,kX=0,kY=0,kZ=0,shift=0;
  for(let i=0;i<2;i++){
   const e=[a,b][i],mass=[u,v][i],signed=(i?-mass:mass);
   const r=q[i],den=(1-r)**2+4*r*s,ff=Math.exp(-t*e),bb=Math.exp(-(T-t)*e);
   w*=(1-r)**2/den;
   kX+=signed*(ff*(1-r*c)+bb*(c-r))/den;
   kY+=signed*(ff*r*st-bb*st)/den;
   kZ+=signed*(ff+bb)/(1-r);
   shift-=mass*(1+r)/(1-r)*4*r*s/den;
  }
  norm+=w;cond+=w*0.5*(kZ*kZ+2*(kX*kX+kY*kY));m+=w*shift;m2+=w*shift*shift;
 }
 const shared=m2/norm-(m/norm)**2;return {value:cond/norm+shared,shared};
}
let comparisons=0,maxError=0;
for(const T of [0.25,0.5,0.8,1,1.5,2,4,8,16])for(let j=0;j<=16;j++){
 const t=T*j/16,p=spectral(T,t),q=twist(T,t);
 const err=Math.abs(p.value-q.value);maxError=Math.max(err,maxError);assert.ok(err<3e-13);
 assert.ok(p.plateau>q.shared&&p.ex>0);comparisons++;
}
function logHigh(l,d){
 const z=(4+l*d+Math.hypot(4-l*d,2*Math.sqrt(l)))/2;
 return {z,e:2*Math.asinh(Math.sqrt(z)/2)};
}
const htests=[];
for(const l of [1e-1,1e-2,1e-3,1e-4,1e-5]){
 const dh=(logHigh(l,5).e-logHigh(l,3).e)/l**2;
 assert.ok(Math.abs(dh-1/(8*Math.sqrt(32)))<0.0145);
 htests.push({l,dh});
}
const ex=spectral(1,0.5),sh=twist(1,0.5);
console.log(JSON.stringify({comparisons,maxError,angularPoints:comparisons*8192,htests,reference:{...ex,...sh}},null,2));
