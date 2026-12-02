import assert from 'node:assert/strict';
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...x])=>[a,...x.map(v=>-v)],I=[1,0,0,0];
const q=(t,k)=>[Math.cos(t),...[0,1,2].map(i=>i===k%3?Math.sin(t)*(k<3?1:-1):0)];
const d=(x,y)=>Math.hypot(...x.map((v,i)=>v-y[i]));
let n=0;
for(let j=1;j<=384;j++){
 const A=q(.42*j,j%6),B=q(.21*j+1,(2*j)%6),T=q(.83*j,j%4),eta=p(B,adj(A)),L=.31*(j%15)+.02,M=.25*(j%11)+.2;
 const l=q(L,j%6),m=q(M,(j+1)%6),Z=p(p(m,B),adj(p(l,A))),C=p(adj(B),Z),X=adj(A).map((x,k)=>L*x+M*C[k]);
 assert.ok(d(Z,p(p(m,eta),adj(l)))<1e-12);n++;
 assert.ok(d(eta,p(p(B,T),adj(p(A,T))))<1e-12);n++;
 assert.ok(Math.abs(Math.hypot(...X)**2-(L*L+M*M+2*L*M*p(adj(eta),Z)[0]))<1e-11);n++;
 let sum=[0,0,0,0];
 for(let h=0;h<6;h++)for(let k=0;k<6;k++){
  const X=p(p(q(M,h),eta),adj(q(L,k)));sum=sum.map((v,i)=>v+X[i]/36);
 }
 assert.ok(d(sum,eta.map(x=>x*Math.cos(M)*Math.cos(L)))<1e-12);n++;
}
console.log(n+" compact relative-center, trunk gauge, and exact conditional mean checks passed");
