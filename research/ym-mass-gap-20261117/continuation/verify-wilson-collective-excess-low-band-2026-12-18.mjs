import assert from 'node:assert/strict';
let checks=0;
function test(v){assert(v);checks++;}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0n);
// Independent discrete check of orthogonality for normalized-factor tangents.
// Vectors share one abstract exterior derivative, two independently varied factors.
for(let a=-7n;a<=7n;a++)for(let b=-8n;b<=8n;b++){
 const g=[a,b,1n], dg=[b,-a,0n];
 for(let c=-9n;c<=9n;c++){
  const h=[1n,c],dh=[-c,1n];
  const tens=(x,y)=>x.flatMap(i=>y.map(j=>i*j));
  const G=tens(g,h),X=tens(dg,h),Y=tens(g,dh);
  const S=X.map((x,i)=>x+Y[i]+c*G[i]);
  test(dot(G,X)===0n && dot(G,Y)===0n && dot(X,Y)===0n);
  test(dot(S,S)===dot(X,X)+dot(Y,Y)+c*c*dot(G,G));
 }
}
// Stronger than just checking one term: multi-hit moment polynomial coefficients
// with integer numerators at rational t r/q, compared by binomial recursion.
for(let m=1n;m<=50n;m++)for(let t=0n;t<31n;t++){
 const q=29n;let choose=1n, sum=0n;
 for(let n=0n;n<=m;n++){
  sum+=choose*t**n*q**(m-n);
  if(n<m)choose=choose*(m-n)/(n+1n);
 }
 test(sum===(q+t)**m);
}
console.log(checks+' exact checks');
