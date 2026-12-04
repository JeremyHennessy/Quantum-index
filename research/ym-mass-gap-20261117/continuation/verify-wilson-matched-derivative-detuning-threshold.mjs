// Exact finite checks (BigInt fractions): not Wilson sampling.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a||1n};
const r=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero");if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const sum=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const minus=a=>[-a[0],a[1]];
const mul=(a,b)=>r(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>r(a[0]*b[1],a[1]*b[0]);
const pow=(a,j)=>r(a[0]**BigInt(j),a[1]**BigInt(j));
const one=r(1),zero=r(0);
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const check=(ok)=>{if(!ok)throw Error("certificate");checks++};
let checks=0,seed=3972853;
const rr=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)>>>16)%19-9;

const mat=(a,b,c,d)=>[[a,b],[c,d]];
const id=mat(one,zero,zero,one);
const plus=(A,B)=>A.map((row,i)=>row.map((z,j)=>sum(z,B[i][j])));
const neg=A=>A.map(x=>x.map(minus));
const scale=(s,A)=>A.map(x=>x.map(z=>mul(s,z)));
const prod=(A,B)=>A.map(x=>B[0].map((_,j)=>x.reduce((u,v,k)=>sum(u,mul(v,B[k][j])),zero)));
const same=(A,B)=>A.every((x,i)=>x.every((z,j)=>eq(z,B[i][j])));
for(let k=48;k<=420;k++){
 const t=r(1,k), T=mat(one,zero,zero,sum(one,mul(r(-6),t)));
 const S=mat(r(rr(),3),r(2,3),r(2,3),r(rr(),5));
 const epsilon=mul(t,r(1,19));
 const E=scale(mul(r(1,2),epsilon),plus(prod(S,T),prod(T,S)));
 const L=plus(plus(T,neg(id)),scale(pow(t,2),mat(zero,r(1,23),r(1,23),zero)));
 for(const [xi,eta] of [[1,1],[1,0],[0,1],[-1,2],[1,-1]]){
  const B=plus(scale(r(xi),plus(L,neg(E))),scale(r(eta),E));
  check(same(B,plus(scale(r(xi),L),scale(r(eta-xi),E))));
  const d=mul(r(eta-xi),mul(epsilon,mul(r(2,3),sum(one,mul(r(-3),t)))));
  check(eq(B[1][0],sum(mul(r(xi,23),pow(t,2)),d)));
 }
}
let numerical=0;
for(const beta of [256,512,1024,2048,4096]){
 const points=5000, d=Array(7).fill(0);
 let z=0;
 for(let j=1;j<points;j++){
  const theta=12*j/(points*Math.sqrt(beta));
  const w=(j%2?4:2)*Math.sin(theta)**2*Math.exp(-2*beta*Math.sin(theta/2)**2);
  z+=w;
  for(let n=0;n<d.length;n++)d[n]+=w*(1-Math.sin((n+1)*theta)/((n+1)*Math.sin(theta)));
 }
 const rs=d.map(x=>1-x/z);
 for(let j=0;j<=6;j++)for(let k=0;k<=6;k++){
  const r0=rs[1]**j*rs[2]**k, lead=1.5*j+4*k;
  if(Math.abs(beta*(1-r0)-lead)>1300/beta)throw Error("product rate");
  numerical++;
 }
}
console.log(JSON.stringify({exact:checks,numerical}));
