import assert from 'node:assert/strict';
let exact=0,numeric=0;
const eq=(a,b)=>{assert.equal(a,b);exact++};
for(let m=2;m<=9;m++)for(let W=2n;W<=6n;W++)for(let V=1n;V<W;V++)for(let A=1n;A<=3n;A++)for(let B=1n;B<=3n;B++){
 let z=0n,t=0n,varnum=0n;
 const Y=(s,r)=>3n*s+2n*r;
 const local=(s,r)=>s===r?A:B;
 for(let word=0;word<1<<(m+1);word++){
  const S=Array.from({length:m+1},(_,j)=>word&(1<<j)?1n:-1n);
  let w=1n;
  for(let k=0;k<m;k++)w*=S[k]===S[k+1]?2n*W:W+V;
  for(const x of [-1n,1n])for(const y of [-1n,1n]){
   // Two private signs per end; the two unused sums are each A+B.
   const l=w*local(S[0],x)*local(S[m],y)*(A+B)**2n;
   z+=l; t+=l*Y(S[0],x)*Y(S[m],y);
   if(S[0]===1n)varnum+=l*Y(S[0],x)**2n;
  }
 }
 const F=3n*(A+B)+2n*(A-B);
 eq(z,2n*(3n*W+V)**BigInt(m)*(A+B)**4n);
 eq(t*(A+B)**2n*(3n*W+V)**BigInt(m),z*F**2n*(W-V)**BigInt(m));
 eq(2n*varnum*(A+B)**2n-z*F**2n,z*16n*A*B);
}
const solve=(fn,l,r)=>{for(let i=0;i<60;i++){const t=(l+r)/2;if(fn(t)>0)r=t;else l=t;}return (l+r)/2;};
for(const d of [.1,.5,.9])for(const a of [.2,1.4])for(const beta of [10,100,1e4,1e8]){
 const D=d/Math.sqrt(beta),A=a/Math.sqrt(beta),K=u=>2*beta*Math.cos(A)*Math.sin(D)*Math.sin(u);
 const u=solve(u=>Math.tan(u)*Math.tanh(K(u))-Math.tan(D),0,Math.PI/2);
 const f=(s,r)=>-beta*Math.sin(A)*Math.sin(D*s+u*r);
 const p=(1-Math.tanh(K(u)))/2;
 const mu=p*f(1,1)+(1-p)*f(1,-1);
 const vv=p*f(1,1)**2+(1-p)*f(1,-1)**2-mu**2;
 assert.ok(Math.abs(mu)<1e-12&&vv>0);
 assert.ok(Math.abs(vv-(beta*Math.sin(A)*Math.cos(D)*Math.sin(u)/Math.cosh(K(u)))**2)<1e-12);
 const root=solve(t=>t*Math.tanh(2*d*t)-d,0,10);
 if(beta===1e8) assert.ok(Math.abs(u*Math.sqrt(beta)-root)<1e-7);
 numeric++;
}
console.log(exact+' exact marginal/pair/variance checks; '+numeric+' numerical root checks');
