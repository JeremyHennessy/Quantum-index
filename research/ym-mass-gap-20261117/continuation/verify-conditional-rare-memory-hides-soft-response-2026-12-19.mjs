import assert from 'node:assert/strict';
let checks=0;const ck=x=>{assert(x);++checks};
const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
function f(n,d=1n){n=BigInt(n);d=BigInt(d);const g=gcd(n,d);return [n/g,d/g]}
const add=([n,d],[m,e])=>f(n*e+m*d,d*e);
const neg=([n,d])=>[-n,d];
const sub=(a,b)=>add(a,neg(b));
const mul=([n,d],[m,e])=>f(n*m,d*e);
const div=(a,[n,d])=>n<0n?mul(a,[-d,-n]):mul(a,[d,n]);
const pow=([n,d],k)=>[n**BigInt(k),d**BigInt(k)];
const eq=(a,b)=>sub(a,b)[0]===0n;
const le=(a,b)=>sub(a,b)[0]<=0n;
const sum=a=>a.reduce(add,f(0));const one=f(1),b=f(1,3),half=f(1,2);
for(let q=2;q<=18;q++)for(let k=1;k<=10;k++){
 const d=f(1,2n**BigInt(q)),a=f(1,k),p=pow(d,4),eps=mul(a,d),u=sub(one,eps),alpha=div(p,sub(one,p));
 const r=div(sub(b,mul(u,alpha)),sub(one,alpha));
 ck(le(f(1,5),r));ck(le(r,b));
 const pi=[p,sub(half,p),half], A=[[one,f(0),f(0)],[f(0),div(pi[1],sub(one,p)),div(pi[2],sub(one,p))],
   [f(0),div(pi[1],sub(one,p)),div(pi[2],sub(one,p))]];
 const P=pi.map((_,i)=>pi.map((v,j)=>sum([mul(eps,v),mul(sub(u,r),A[i][j]),i===j?r:f(0)])));
 const F=[one,one,f(-1)];
 const pip=(x,y)=>sum(pi.map((v,i)=>mul(v,mul(x[i],y[i]))));
 const dot=(M,v)=>M.map(row=>sum(row.map((z,i)=>mul(z,v[i]))));
 for(const [i,row] of P.entries()){ck(eq(sum(row),one));for(const [j,z] of row.entries()){ck(z[0]>0n);ck(eq(mul(pi[i],z),mul(pi[j],P[j][i])));}}
 ck(eq(pip(F,dot(P,F)),b));
 for(let n=0;n<=24;n++){
  const exact=add(mul(alpha,pow(u,n)),mul(sub(one,alpha),pow(r,n)));
  ck(le(pow(b,n),exact));ck(le(sub(exact,pow(b,n)),alpha));
  if(n<=6){let y=F;for(let j=0;j<n;j++)y=dot(P,y);ck(eq(pip(F,y),exact));}
 }
 ck(le(f(1n,128n),mul(mul(pow(u,2),alpha),div(d,pow(mul(f(2),d),5)))));
}
console.log(checks+' exact transition, conditional projection, time and weighted-shell checks');
