import assert from 'node:assert/strict';
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0), norm=x=>Math.sqrt(dot(x,x)), sub=(x,y)=>x.map((v,i)=>v-y[i]), sc=(x,t)=>x.map(v=>v*t);
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...x])=>[a,...sc(x,-1)];
const unit=(i)=>{const v=[Math.cos(i),Math.sin(i+.1),Math.sin(.61*i),Math.cos(.71*i+.1)];return sc(v,1/norm(v));};
const W=[.1,.2,.3,.4];let n=0;
for(let j=1;j<=256;j++){
 const Y=W.map((_,i)=>unit(j*.1+i*(.02+j%14/9)));
 const m=[0,1,2,3].map(k=>Y.reduce((s,v,i)=>s+W[i]*v[k],0)),u=norm(m),q=sc(m,1/u),e=1-u;
 const E=Y.reduce((s,v,i)=>s+W[i]*norm(sub(v,q))**2,0);
 assert.ok(Math.abs(E-2*e)<1e-12);n++;
 for(const cut of [.01,.06,.3,.9]){
  const best=e<cut,Z=best?sc(q,u):m;
  assert.ok(norm(sub(Z,m))<1e-12);n++;
 }
 const v=p(unit(j+1.65),q);
 for(let k=0;k<Y.length;k++){
  const R=p(Y[k],adj(q)),a=p(R,v),b=p(p(p(R,unit(j+1.65)),adj(R)),Y[k]);
  assert.ok(norm(sub(a,b))<1e-12);n++;
 }
 const H=Y.map((_,i)=>unit(.71*j-1.88*i)),F=(a,b)=>p(a,b)[0]**2;
 const lhs=Y.reduce((t,y,i)=>t+W[i]*F(y,H[i]),0),rhs=Y.reduce((t,y,i)=>t+W[i]*H.reduce((s,h,k)=>s+W[k]*F(y,h),0),0);
 const mu=H[0].map((_,k)=>H.reduce((s,h,i)=>s+W[i]*h[k],0)),pair=Math.sqrt((1-u*u)*(1-dot(mu,mu)));
 assert.ok(Math.abs(lhs-rhs)<8*pair+1e-12);n++;
}
console.log(n+" compact selector, jitter, and repeated-link overlap checks passed");
