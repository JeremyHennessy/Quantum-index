import assert from 'node:assert/strict';
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
const sq=(x)=>x*x;
let checks=0;
for(let i=1;i<=19;i++)for(let j=1;j<=19;j++){
 const e=i/25,L=j/20,u=Math.sqrt(1-e*e),b=L*u*u,v=L*u*e,d=L*e*e;
 const A=[[b,v],[v,d]];let X=[[1,0],[0,1]],g=1;
 for(let n=1;n<=32;n++){
   X=mul(A,X);g*=b;
   assert.ok(Math.abs(X[0][0]-g)<=(n-1)*sq(e*L)/(1-e*L)+1e-12);checks++;
   const G=mul(mul(A,[[g,0],[0,0]]),A), U=mul(mul(A,X),A);
   const fn=Math.hypot(...U.flat().map((x,i)=>x-G.flat()[i]));
   assert.ok(fn<=(n+2)*sq(e*L)/(1-e*L)+1e-12); checks++;
 }
 for(const a of [0.1,0.2,0.5])for(const reg of [0.02,0.2,2]){
   const z=1+a*reg, diff=a/(z-b-sq(v)/(z-d))-a/(z-b);
   assert.ok(diff>=-1e-12 && diff<=sq(e*L)/(a*reg*reg*(z-e*L))+1e-12);checks++;
 }
}
for(let n=2;n<=30;n++){
 const a=1/n,e=Math.exp(-1/a),D=-Math.log1p(-e*e)/a;
 const m=1-e*e;
 assert.ok(D>0 && m*D<1 && m/D>1 && D**4/(1+D)**5<1); checks++;
}
console.log(checks);
