import assert from 'node:assert/strict';
// Physical annulus checks for the signed, face-centered Wilson Hessian scalar.
// Only the free transverse law is used. No interacting simulation is inferred.
const sq=x=>x*x,dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
const mag=x=>Math.sqrt(dot(x,x)), scale=(x,s)=>x.map(y=>s*y);
const plus=(x,y)=>x.map((z,j)=>z+y[j]),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const unit=x=>scale(x,1/mag(x));
const Bose=(x,B)=>1/Math.expm1(B*x), log1=(x,B)=>Math.log(-Math.expm1(-B*x));
const simpson=(f,a,b,n=2048)=>{
 let s=f(a)+f(b); for(let i=1;i<n;i++)s+=(i%2?4:2)*f(a+(b-a)*i/n);
 return s*(b-a)/(3*n);
};
function thermal(q,s,B){
 const w=Math.sqrt(q*q+s),lo=Math.abs(s)/(2*(q+w)),hi=(q+w)/2,C=1+Bose(w,B);
 const th=C*(log1(hi,B)-log1(lo,B))/B;
 const formula=(s>0?q*C:0)+2*th;
 let numerical;
 if(s>0)numerical=2*simpson(y=>{const k=Math.exp(y);return k*(1+Bose(k,B))*(1+Bose(w-k,B));},Math.log(lo),Math.log(w/2));
 else numerical=2*simpson(y=>{const l=Math.exp(y);return l*Bose(l,B)*(1+Bose(l+w,B));},Math.log(lo),Math.log(lo+45/B),4096);
 return [formula,numerical,w,lo];
}
let checked=0, err=0, belt=0, logCoefficient=0;
for(const q of [.65,.93,1.12,1.8])for(const B of [.75,1.6,4,12])for(const sign of [-1,1]){
 const [a,b]=thermal(q, sign*1e-13*q*q,B);
 const [c,d]=thermal(q, sign*1e-10*q*q,B);
 const slope=(a-c)/Math.log(1000), expected=2*(1+Bose(q,B))/B;
 assert.ok(Math.abs(slope/expected-1)<2e-7,'thermal leading logarithm');
 logCoefficient++;
 for(const m of [2,3,4,6,7,8,10,11,13]){
  const s=sign*q*q*10**(-m), [f,n]=thermal(q,s,B);
  const rel=Math.abs(f-n)/Math.max(1,Math.abs(f));
  assert.ok(rel<4e-8,'thermal independent quadrature');err=Math.max(err,rel);checked++;
 }
 const eps=1e-10*q*q;
 const floor=simpson(z=>{
   const s=sign*Math.exp(z), [x]=thermal(q,s,B);
   return Math.sqrt(Math.abs(s))*x;
 },Math.log(eps*1e-6),Math.log(eps),256);
 assert.ok(floor>0 && floor<100*Math.sqrt(eps)*(1+Math.log(1/eps))*Math.max(q,1));
 belt++;
}
function eps_a(k,a){
 const hh=k.map(x=>2/a*Math.sin(a*x/2)), r=mag(hh);
 return {e:2/a*Math.asinh(a*r/2),r,hh};
}
function pair(q,e,r,theta,F,a,s){
 const X=unit(cross(e,Math.abs(e[2])<.91?[0,0,1]:[0,1,0])),Y=cross(e,X);
 const n=plus(scale(X,Math.cos(theta)),scale(Y,Math.sin(theta)));
 const value=R=>{
  const k=plus(scale(e,r),scale(n,R)), l=plus(scale(e,q-r),scale(n,-R));
  const u=eps_a(k,a),v=eps_a(l,a);
  const dk=dot(u.hh,k.map((x,i)=>Math.cos(a*x/2)*n[i]))/u.r/Math.hypot(1,a*u.r/2);
  const dl=-dot(v.hh,l.map((x,i)=>Math.cos(a*x/2)*n[i]))/v.r/Math.hypot(1,a*v.r/2);
  return {w:u.e+v.e,j:dk+dl,cos:dot(u.hh,v.hh)/(u.r*v.r),u,v};
 };
 const goal=Math.sqrt(q*q+s);
 let L=0,H=3*a*q*q; while(value(H).w<goal)H*=2;
 for(let i=0;i<56;i++){const m=(L+H)/2;if(value(m).w<goal)L=m;else H=m;}
 const R=(L+H)/2,z=value(R);
 assert.ok(R>0 && z.j>0&&Math.abs(z.w-goal)<1e-11,'shell root');
 const ce=(1+e.reduce((q,x)=>q+x**4,0))/24;
 const pred=s/(2*r*(q-r))+a*a*ce*q*(r**3+(q-r)**3)/(r*(q-r));
 const amount=(1-z.cos)/(s+a*a*q**4);
 assert.ok(amount>0 && Number.isFinite(amount));
 const aerr=Math.abs((1-z.cos)/pred-1);
 const norm=Math.cosh(a*goal/2)-z.cos;
 // Positive Abelian pair-creation weights. This computes a convenient hard
 // sector only; it never represents the omitted continuum soft coordinates.
 const ru=a/(2*Math.sinh(a*z.u.e)),rv=a/(2*Math.sinh(a*z.v.e));
 const w=R/z.j*(1+Bose(z.u.e,F))*(1+Bose(z.v.e,F))*(z.u.r*z.v.r)**2*ru*rv;
 return {aerr,amount,norm,w,R,cos:z.cos,centre:value(0).w,clock:eps_a(scale(e,q),a).e};
}
let roots=0, projections=0, worst=0, costLo=Infinity,costHi=0, clockLo=Infinity;
for(const q of [.7,1.05,1.6])for(const direction of [[1,0,0],[1,1,1],[1,-3,2],[3,4,1]])for(const a of [.006,.012,.023,.047])for(const m of [0,1/8,1/2,1]){
 const e=unit(direction),s=m*a*a*q**4,rows=[];
 for(const rf of [.338,.345,.3575,.422,.471,.491,.5,.509,.529,.578,.6425,.655,.662])for(let j=0;j<12;j++){
  const x=pair(q,e,q*rf,j*Math.PI/6,1.7,a,s);rows.push(x);
  worst=Math.max(worst,x.aerr);roots++;
  assert.ok(x.aerr<.14,'exact dispersion and angular asymptotic');
  const c=(x.centre-x.clock)/(a*a*q**3);
  assert.ok(c>.02,'hard pair not at lattice photon front');clockLo=Math.min(clockLo,c);
 }
 const total=rows.reduce((z,x)=>z+x.w,0);
 const mean=rows.reduce((z,x)=>z+x.w*x.cos,0)/total, second=rows.reduce((z,x)=>z+x.w*x.cos*x.cos,0)/total;
 const var0=rows.reduce((z,x)=>z+x.w*(x.cos-mean)**2,0)/total;
 const C=Math.cosh(a*Math.sqrt(q*q+s)/2), opt=C*mean/second;
 const exact=C*C*var0/second, direct=rows.reduce((z,x)=>z+x.w*(C-opt*x.cos)**2,0)/total;
 assert.ok(Math.abs(direct/exact-1)<1e-7,'independent least-squares projection');
 const factor=exact/(a*q)**4;
 assert.ok(factor>1e-7 && factor<1,'retuned scalar still leaves a fourth-power density floor');
 costLo=Math.min(costLo,factor);costHi=Math.max(costHi,factor);projections++;
}
const P=(n,x)=>{
 if(n===0)return 1;if(n===1)return x;
 let a=1,b=x;for(let k=1;k<n;k++){const c=((2*k+1)*x*b-k*a)/(k+1);a=b;b=c;}return b;
};
const polyDistances=[];
for(const m of [0,1,2,3,4,6,8,10]){
 let sum=0;const terms=[];
 for(let n=0;n<=m+2;n+=2){terms.push(n);sum+=(2*n+1)*P(n,3)**2;}
 const extremizer=y=>terms.reduce((z,n)=>z+(2*n+1)*P(n,3)*P(n,y),0)/sum;
 const norm=simpson(y=>extremizer(y)**2,-1,1,16384)/2;
 assert.ok(Math.abs(norm*sum-1)<3e-9,'Legendre finite-stencil distance');
 assert.ok(Math.abs(extremizer(3)-1)<1e-13&&Math.abs(extremizer(-3)-1)<1e-13);
 for(let j=0;j<=m;j++){
  const inner=simpson(y=>extremizer(y)*(9-y*y)*y**j,-1,1,16384)/2;
  assert.ok(Math.abs(inner)*Math.sqrt(sum)<1e-8,'Legendre extremizer residual');
 }
 if(m===0)assert.ok(sum===846);
 if(m===2)assert.ok(sum===928215);
 polyDistances.push([m,1/sum]);
}
console.log(JSON.stringify({polyDistances,thermalQuadrature:checked,worstQuadratureError:err,thermalLogCoefficients:logCoefficient,positiveInverseControls:belt,meshRoots:roots,compensationTests:projections,worstDispersionAngleError:worst,normalizedRetunedFloorRange:[costLo,costHi],smallestShiftedClockMargin:clockLo}));
