import assert from 'node:assert/strict';
let n=0;const a=x=>{assert.ok(x);n++};
const eq=(x,y)=>a(x===y);
const df=n=>{let v=1n;for(let i=n;i>0;i-=2)v*=BigInt(i);return v};
const E=(i,j,k)=>[df(2*i-1)*df(2*j-1)*df(2*k-1),df(2*(i+j+k)+1)];
const plus=(a,b)=>[a[0]*b[1]+a[1]*b[0],a[1]*b[1]], mul=(a,b)=>[a[0]*b[0],a[1]*b[1]], minus=(a,b)=>plus(a,[-b[0],b[1]]);
const ck=(x,y)=>eq(x[0]*y[1],y[0]*x[1]);
ck(E(2,0,0),[1n,5n]);ck(E(1,1,0),[1n,15n]);ck(E(4,0,0),[1n,9n]);ck(E(2,2,0),[1n,105n]);
ck(mul(minus(plus(E(4,0,0),mul([2n,1n],E(2,2,0))),mul(E(2,0,0),mul([3n,1n],E(2,0,0)))),[1n,64n]),[1n,6300n]);
const tr=(A,B)=>A.flat().reduce((s,x,i)=>s+x*B.flat()[i],0n);
const outer=(a,b)=>a.map(x=>b.map(y=>x*y));
const add=(a,b,m=1n)=>a.map((r,i)=>r.map((x,j)=>x+m*b[i][j]));
for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let z=-6;z<=6;z++){
 const u=[x,y,z].map(BigInt),r2=u.reduce((s,x)=>s+x*x,0n),r=BigInt(Math.floor(Math.sqrt(Number(r2))));
 if(!r||r*r!==r2)continue;
 const I=[0,1,2].map(i=>[0,1,2].map(j=>i===j?r2:0n)), P=add(I,outer(u,u),-1n);
 const X=[[0n,-u[2],u[1]],[u[2],0n,-u[0]],[-u[1],u[0],0n]];
 const vs=P.map((t,i)=>({S:add(outer(t,t),outer(X[i].map(x=>r*x),X[i].map(x=>r*x))),D:add(outer(t,t),outer(X[i].map(x=>r*x),X[i].map(x=>r*x)),-1n)}));
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
 const l=r2-u[i]*u[i],m=r2-u[j]*u[j],e=i===j?r2-u[i]*u[j]:-u[i]*u[j];
 eq(tr(vs[i].S,vs[j].S),2n*l*m*r2*r2);
 eq(tr(vs[i].S,vs[j].D),0n);
 eq(tr(vs[i].D,vs[j].D),(4n*e*e-2n*l*m)*r2*r2);
 }}
console.log(n+' exact angular, Jacobian and signed transverse Gram checks');
