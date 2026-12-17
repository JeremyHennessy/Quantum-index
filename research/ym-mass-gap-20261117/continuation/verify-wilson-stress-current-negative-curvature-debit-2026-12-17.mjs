import assert from 'node:assert/strict';
let checks=0;
function eq(a,b){assert.equal(a,b);checks++;}
function okay(a){assert.ok(a);checks++;}
function replay(L,c,trial){
 const [X,Y,Z]=L,V=X*Y*Z;
 function shift(x,i,d){
  let p=[x%X,Math.floor(x/X)%Y,Math.floor(x/(X*Y))];
  p[i]=(p[i]+d+L[i])%L[i];return p[0]+X*(p[1]+Y*p[2]);
 }
 const D=(f,i,j=1)=>f.map((v,x)=>(i===c?1:-1)*f[shift(x,i,j)]-v);
 const norm=f=>f.reduce((s,v)=>s+v*v,0);
 const add=(f,g)=>f.map((v,x)=>v+g[x]);
 const sub=(f,g)=>f.map((v,x)=>v-g[x]);
 const u=[0,1,2].map(i=>Array.from({length:V},(_,x)=>(((x+i*13)*(x+3*trial+2)+i*x*trial)%47)-23));
 let left=0,right=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  okay(D(D(u[i],i),j).every((v,k)=>v===D(D(u[i],j),i)[k]));
  right+=norm(D(u[i],j));
  if(i<j) left+=norm(sub(D(u[j],i),D(u[i],j)));
 }
 const div=D(u[0],0,-1).map((v,k)=>v+D(u[1],1,-1)[k]+D(u[2],2,-1)[k]);
 eq(left+norm(div),right);
 // Exact adjoint identity in independently chosen scalar direction.
 for(let i=0;i<3;i++){
  const f=u[(i+1)%3],g=u[(i+2)%3];
  eq(D(f,i).reduce((t,v,k)=>t+v*g[k],0),D(g,i,-1).reduce((t,v,k)=>t+v*f[k],0));
 }
 for(let i=0;i<3;i++){
  // D_i repeated shifts use sign^L, equal -1 for anti-periodic odd axes:
  const sign=i===c?1:-1;
  const result=Array.from({length:L[i]}).reduce(f=>add(D(f,i),f),u[i]);
  okay(result.every((v,k)=>v===sign**L[i]*u[i][k]));
 }
}
for(let a of [3,5,7])for(let b of [3,5])for(let d of [3,5]){
 for(let c=0;c<3;c++)for(let t=1;t<=6;t++)replay([a,b,d],c,t);
}
for(let c=0;c<3;c++)replay([4,4,4],c,2);
// Separate integer plane-wave parity: t_i=1 iff the root solves
// 2k=0 (plus) or 2k=L (minus).  The latter has no odd-L solution.
for(let L=3;L<200;L++)for(let sign of [1,-1]){
 const matches=Array.from({length:L},(_,k)=>k).filter(k=>2*k===(sign===1?0:L));
 eq(matches.length,sign===1||L%2===0?1:0);
}
// Rational I>= (u-E)^2/(16u): fixed density 3*k*V, E<=k*V.
for(let k=1;k<=31;k++)for(let V=1;V<=250;V++)for(let e of [0,1,2,3,4]){
 const u=3*k*V, E=e*k*V/4; okay(12*(u-E)**2>=16*u*k*V);
}
console.log(checks+' exact checks');