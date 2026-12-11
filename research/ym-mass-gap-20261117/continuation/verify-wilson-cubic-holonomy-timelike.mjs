import assert from 'node:assert/strict';
const Z=[0,0], C=(a,b=0)=>[a,b], add=(a,b)=>[a[0]+b[0],a[1]+b[1]], mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const abs=a=>Math.hypot(...a), scale=(a,r)=>a.map(x=>x*r), conj=a=>[a[0],-a[1]], neg=a=>scale(a,-1), div=(a,b)=>scale(mul(a,conj(b)),1/abs(b)**2), phase=t=>[Math.cos(t),Math.sin(t)];
const qa=(a,b)=>a.map((x,i)=>add(x,b[i])), qs=(a,t)=>a.map(x=>scale(x,t)), qm=(a,b)=>{
 const [a0,x,y,z]=a,[b0,u,v,w]=b;
 return [add(mul(a0,b0),neg(add(add(mul(x,u),mul(y,v)),mul(z,w)))),
   add(add(mul(a0,u),mul(x,b0)),add(mul(y,w),neg(mul(z,v)))),
   add(add(mul(a0,v),mul(y,b0)),add(mul(z,u),neg(mul(x,w)))),
   add(add(mul(a0,w),mul(z,b0)),add(mul(x,v),neg(mul(y,u))))];
}, one=[C(1),Z,Z,Z], zero=[Z,Z,Z,Z], constant=x=>[x,zero,zero,zero];
function jet(x){const x2=qm(x,x);return [one,x,qs(x2,1/2),qs(qm(x2,x),1/6)];}
function prod(a,b){return Array.from({length:4},(_,i)=>{let s=zero;for(let j=0;j<=i;j++)s=qa(s,qm(a[j],b[i-j]));return s;});}
const d=(a,p)=>scale(add(phase(a*p),C(-1)),1/a);
function vertex(a,u,k,l){
 const soft=[Z,C(1),C(0,-1),Z],hard=[Z,C(1),C(0,1),Z],neutral=[Z,Z,Z,C(1)];
 const V=[C(Math.cos(a*u/2)),Z,Z,C(Math.sin(a*u/2))], I=[V[0],Z,Z,neg(V[3])];
 const pol=neg(div(conj(d(a,-u)),conj(d(a,k)))), nrm=1/Math.sqrt(1+abs(pol)**2);
 function field(i,x,mask){let v=zero;
  if(i===1&&mask&1)v=qa(v,soft);
  if(mask&2){const f=mul(phase(x*a*k),i===1?pol:C(1));v=qa(v,hard.map(z=>scale(mul(z,f),nrm)));}
  if(i===2&&mask&4)v=qa(v,neutral.map(z=>mul(z,phase(x*a*l))));
  return v;
 }
 let ans=Z;
 for(let m=0;m<8;m++){
   const t=[jet(qs(field(1,0,m),a)),jet(qs(field(2,1,m),a)),constant(V),
    jet(qs(field(1,0,m),-a)),constant(I),jet(qs(field(2,0,m),-a))].reduce(prod);
   const s=[0,1,2,1,2,1,2,3][m];ans=add(ans,scale(t[3][0],s%2?1:-1));
 }
 return scale(ans,1/a**4);
}
const E=(a,p,q=0)=>2/a*Math.asinh(Math.hypot(Math.sin(a*p/2),Math.sin(a*q/2)));
const L=2*Math.PI,V=L**3,B=L,k=1,l=2,Q=k+l,c=(k**3+l**3)/12+0.5;
let rows=[];
for(const N of [24,32,48,64,96,128,192,256,384,512]){
 const a=L/N,u=c*a*a, w=[E(a,0,u),E(a,k,-u),E(a,l)],v=vertex(a,u,k,l),v0=vertex(a,0,k,l);
 const exact=scale(mul(C(0,4),add(phase(a*k),neg(phase(a*l)))),1/a);
 // Check the closed X,Y translation coefficient up to the unimportant orientation sign.
 assert.ok(Math.min(abs(add(v0,exact)),abs(add(v0,neg(exact))))<2e-10);
 assert.ok(abs(v)>1.0);
 const f=w.reduce((p,x)=>p+x,0),s=f*f-Q*Q;
 assert.ok(s>=2*a*a&&s<=4*a*a,[N,s/a**2]);
 const wt=w.reduce((p,x)=>p*(a/2/Math.sinh(a*x)/(-Math.expm1(-B*x))),abs(v)**2/V**2)*Math.exp(-f);
 assert.ok(wt*a**4>8e-8&&wt*a**4<1e-7);
 rows.push({N,s_over_a2:s/a**2,vertex:abs(v),normalized_line_weight_times_a4:wt*a**4});
}
console.log(JSON.stringify(rows,null,2));

let samples=0;
for(const b of [0,.01,.1,1,2,5,10,20,40,80,160,320]){
 // Integrate Haar S^3 class density directly, with shifted exponent.
 let Z=0,M=0,Q=0;
 const NN=12000;
 for(let i=0;i<NN;i++){
  const x=(i+.5)*Math.PI/NN,c=Math.cos(x);
  const d=Math.exp(b*(c-1))*Math.sin(x)**2*2/NN;
  Z+=d;M+=d*c;Q+=d*(4*c*c-1)/3;
 }
 const r1=M/Z,r2=Q/Z;
 assert.ok((1-Math.max(r1,r2))*(1+b)>.4);
 assert.ok(1/Z<3*(1+b)**1.5);
 if(b>0)assert.ok(Math.abs(1-r2-4*r1/b)<1e-09);
 samples++;
}
console.log(JSON.stringify({directHaarAngles:samples, note:"Full raw loop density proof uses the Fourier convolution bound, not this one-link fixture."}));
