import assert from 'node:assert/strict';
let n=0;
const near=(a,b)=>{
 assert.ok(Math.abs(a-b)<1e-10*(1+Math.abs(a)+Math.abs(b)));
 n++;
};
for(let N=2;N<=17;N++){
 const e=Array.from({length:N},(_,i)=>i*i/8),B=0.3+N/8;
 const raw=e.map(x=>Math.exp(-B*x)), Z=raw.reduce((x,y)=>x+y,0),p=raw.map(x=>x/Z);
 const q=(i,j)=>(((31*i+17*j+3)%19)-7)/9;
 let ll=0,rr=0,forward=0,backward=0;
 for(let j=0;j<N;j++)for(let i=0;i<N;i++){
  const d=e[i]-e[j];
  ll+=p[j]*(d*q(i,j)**2+(e[i]-e[j])*q(j,i)**2);
  const v=(p[j]-p[i])*d*q(i,j)**2;
  assert.ok(v>=0);n++;
  rr+=v; if(d>0)forward+=v;else if(d<0)backward+=v;
 }
 near(ll,rr);near(rr,forward+backward);
 for(let shift=1;shift<=7;shift++){
  const eta=2**(-shift);
  let mass=0;
  for(let j=0;j<N;j++)for(let i=j+1;i<N;i++){
   const d=e[i]-e[j];
   if(d>=eta&&d<=2*eta)mass+=(p[j]-p[i])*q(i,j)**2;
  }
  assert.ok(eta*mass<=forward+1e-12);n++;
 }
}
for(const B of [1,2,4,8,16,32])for(const g of [0.01,0.03,0.1]){
 const eps=0.25, moments=[];
 for(let j=1;j<=120;j++){
  const d=g*2**(-j), z=1+Math.exp(-B)+Math.exp(-B*(1+d));
  const mu=g*g*2**(-eps*j)*Math.exp(-B)*(-Math.expm1(-B*d))/z;
  moments.push(mu/d**(1+eps));assert.ok(d*mu<=g**3*Math.exp(-B)*2**(-(1+eps)*j));n++;
 }
 near(moments[100],moments[115]);
}
for(let B=1;B<=22;B++){
 const c=0.3,d=2, R=((2*d/c)*B)**2;
 for(let j=0;j<30;j++){
  const h=Math.ceil(R)+17*j;
  assert.ok(Math.exp(-c*Math.sqrt(h))<=Math.exp(-d*B-(c/2)*Math.sqrt(h))*(1+1e-10));n++;
 }
}
console.log(n+' exact-structure and numerical consistency checks passed');
