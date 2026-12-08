// Exact consistency checks. Complex root convergence is proved in the report.
const eq=(a,b)=>{if(a!==b)throw Error(String(a)+" != "+String(b))};
const ok=(x,msg)=>{if(!x)throw Error(msg)};
const abs=a=>a<0n?-a:a;
function gcd(a,b){a=abs(a);b=abs(b);while(b){[a,b]=[b,a%b]}return a}
function q(a,b=1n){a=BigInt(a);b=BigInt(b);if(!b)throw Error("zero denominator");if(b<0n){a=-a;b=-b}const d=gcd(a,b);return [a/d,b/d]}
function add(a,b){return q(a[0]*b[1]+a[1]*b[0],a[1]*b[1])}
function mul(a,b){return q(a[0]*b[0],a[1]*b[1])}
function neg(a){return q(-a[0],a[1])}
function div(a,b){return q(a[0]*b[1],a[1]*b[0])}
function check(a,b){eq(a[0],b[0]);eq(a[1],b[1])}
const Z=q(0),O=q(1);
function sum(xs){return xs.reduce(add,Z)}
function fact(n){let r=1n;for(let j=2;j<=n;j++)r*=BigInt(j);return r}
function binom(n,k){return fact(n)/(fact(k)*fact(n-k))}
const catalan=b=>binom(2*b,b)/BigInt(b+1);
const oddF=b=>{let v=1n;for(let i=1;i<=2*b-1;i+=2)v*=BigInt(i);return v};
function s3moment(a,b){return q(oddF(a)*oddF(b),2n**BigInt(a+b)*fact(a+b+1))}
function pow(v,n){let p=O;for(let i=0;i<n;i++)p=mul(p,v);return p}
let quaternion=0,beta=0,signed=0,exactSigns=0,checks=0;
for(let k=-180;k<=180;k++){
 const y=q(k,180),y2=pow(y,2),w=add(O,neg(y2)),raw=[O];
 for(let n=1;n<=4;n++){
  let acc=Z;
  for(let j=0;j<=Math.floor(n/2);j++){
   const term=mul(q(binom(n,2*j)),mul(pow(y,n-2*j),mul(pow(w,j),s3moment(n-j,j))));
   acc=add(acc,term);
  }
  raw.push(mul(q(4**n),acc));
 }
 check(raw[1],y);check(raw[2],mul(q(2,3),add(O,mul(q(2),y2))));
 check(raw[3],add(mul(q(3),y),mul(q(2),pow(y,3))));
 check(raw[4],div(sum([q(6),mul(q(48),y2),mul(q(16),pow(y,4))]),q(5)));
 const centered=n=>sum(raw.slice(0,n+1).map((m,j)=>mul(q(binom(n,j)),mul(pow(neg(y),n-j),m))));
 const V=centered(2),C=add(centered(4),neg(mul(q(3),pow(V,2))));
 check(V,div(add(q(2),y2),q(3)));check(C,mul(q(-2,15),pow(w,2)));
 quaternion+=6;
 for(let j=1;j<=16;j++){
  const n=2*j,m2=mul(q(n),V);
  const m4=add(mul(q(n),centered(4)),mul(q(6n*binom(n,2)),pow(V,2)));
  check(div(m2,q(n)),V);
  check(div(m4,q(n*n)),add(mul(q(3),pow(V,2)),div(C,q(n))));signed+=2;
 }
}
let term=O;
for(let j=0;j<=150;j++){
 const direct=q(catalan(j),4n**BigInt(j));check(term,direct);beta++;
 const c=div(term,q(fact(j))),next=mul(term,q(2*j+1,2*j+4)),nextCoeff=div(next,q(fact(j+1)));
 check(mul(q((j+1)*(j+2)),nextCoeff),mul(q(2*j+1,2),c));checks++;
 term=next;
}
const eV=q(3,4), eV2=div(sum([q(4),mul(q(4),q(1,4)),q(1,8)]),q(9)), eC=mul(q(-2,15),sum([q(1),q(-1,2),q(1,8)]));
for(let n=2;n<=1000;n+=2){
 const m4=add(mul(q(3),eV2),div(eC,q(n)));
 const cumulant=add(m4,neg(mul(q(3),pow(eV,2))));
 check(cumulant,q(n-4,48*n));
 ok((n<4&&cumulant[0]<0n)||(n===4&&cumulant[0]===0n)||(n>4&&cumulant[0]>0n),"finite sign mistake");
 exactSigns++;
}
console.log({quaternion,beta,signed,exactSigns,checks});
