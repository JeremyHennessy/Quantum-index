import assert from 'node:assert/strict';
const qmul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const dirs=[[1,0,0,0],[0,1,0,0],[0,0,1,0],[0,0,0,1],[0,1,1,1],[1,2,-2,1],[1,-1,3,1]];
let checks=0;
for(const U of dirs)for(const A of dirs)for(const B of dirs)for(const n of dirs)for(const [c,s] of [[5,0],[4,3],[3,4],[0,5]]){
 const R=[c,s*n[1],s*n[2],s*n[3]], trace=x=>qmul(qmul(A,x),B)[0];
 const plus=qmul(U,R),minus=qmul(U,conj(R)),base=trace(U);
 assert(trace(plus)+trace(minus)===2*c*base);
 assert(trace(conj(plus))+trace(conj(minus))===2*c*trace(conj(U)));
 checks+=2;
}
for(let k=2;k<=120;++k)for(let j=1;j<k;++j){
 const p=j/k,u=.1*p,u2=.3*p,beta=20,q=2;
 const X=[0,beta*u,beta*u2],v=[p/2,1-p,p/2],J=X.map(Math.exp);
 const EJ=v.reduce((s,x,i)=>s+x*J[i],0), E2=v.reduce((s,x,i)=>s+x*J[i]**q,0);
 const tv=.5*v.reduce((s,x,i)=>s+x*Math.abs(J[i]/EJ-1),0);
 assert(tv<=1-1/EJ+1e-13);
 assert(v.reduce((s,x,i)=>s+x*(J[i]-1)**q,0)<=E2-1+1e-13);
 checks+=2;
}
console.log(checks+' checks (exact integer quaternions, then weighted-measure numerics)');
