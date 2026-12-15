import assert from "node:assert/strict";
const Klist=[.4,1,3], mass=[0,.2,1,3], thermal=[.7,2,5];
const n=(B,E)=>1/Math.expm1(B*E);
const L=(K,w,m)=>(K*Math.sqrt(1+4*m*m/(K*K-w*w))-w)/2;
function simpson(f,a,b,N=2048){const h=(b-a)/N;let s=f(a)+f(b);for(let j=1;j<N;j++)s+=(j%2?4:2)*f(a+j*h);return s*h/3;}
function F(B,A,w){return (Math.log1p(-Math.exp(-B*(A+w)))-Math.log1p(-Math.exp(-B*A)))/(B*(-Math.expm1(-B*w)));}
const near=(x,y,t)=>assert.ok(Math.abs(x-y)<=t*Math.max(1e-16,Math.abs(y)),[x,y,t].join(" "));
let geom=0,cuts=0,pol=0,soft=0;
for (const K of Klist) for(const m of mass) for(const f of [.03,.13,.32,.49,.8]){
 const w=f*K;
 const diff=x=>Math.hypot(x+K,m)-Math.hypot(x,m);
 let lo=-100*K-100*m,hi=100*K+100*m;for(let j=0;j<85;j++){const x=(lo+hi)/2;if(diff(x)<w)lo=x;else hi=x;}
 near(L(K,w,m),Math.hypot((lo+hi)/2,m),2e-12);geom++;
 for(const B of thermal){const a=L(K,w,m);
 const quadr=simpson(E=>n(B,E)*(1+n(B,E+w)),a,a+38/B,32768);
 near(F(B,a,w),quadr,5e-8);cuts++;
 const tiny=1e-6*K;
 near(F(B,L(K,tiny,m),tiny),n(B,L(K,0,m))/B,5e-5);soft++;
 }}
const dot=(a,b)=>a.reduce((s,x,j)=>s+x*b[j],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
for (let j=1;j<41;j++){
 const angle=j*Math.PI/41,p=[1,0,0],q=[Math.cos(angle),Math.sin(angle),0],z=[0,0,1];
 const bp=[z,cross(z,p)],bq=[z,cross(z,q)];let sum=0;
 for(const e of bp)for(const h of bq)sum+=(dot(e,h)-dot(cross(p,e),cross(q,h)))**2;
 near(sum,2*(1-dot(p,q))**2,1e-10);pol++;
}
console.log(JSON.stringify({geometry_cases:geom,thermal_quadratures:cuts,zero_frequency_limits:soft,transverse_polarization_cases:pol}));
