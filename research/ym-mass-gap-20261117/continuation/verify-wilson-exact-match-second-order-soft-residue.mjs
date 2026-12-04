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

for(let j=0;j<129;j++){
 const m=Array.from({length:j+1},(_,i)=>2*i-j), J=j*(j+2);
 const m2=r(m.reduce((s,l)=>s+l*l,0),j+1);
 const m4=r(m.reduce((s,l)=>s+l**4,0),j+1);
 check(eq(m2,r(J,3)));
 check(eq(m4,r(J*(3*J-4),15)));
 const A=mul(r(-3,2),m2),B=sum(mul(r(-1,4),m2),mul(r(15,24),m4));
 const derivative2=sum(mul(r(5,4),m4),mul(r(-1,2),m2));
 check(eq(derivative2,mul(r(2),B)));
 const log2=sum(B,minus(mul(r(1,2),pow(A,2))));
 check(eq(A,r(-J,2)));check(eq(log2,r(-J,4)));
}
const mat=(a,b,c,d)=>[[a,b],[c,d]];
const add=(A,B)=>A.map((x,i)=>x.map((v,j)=>sum(v,B[i][j])));
const neg=A=>A.map(x=>x.map(minus)),sc=(k,A)=>A.map(x=>x.map(v=>mul(v,k)));
const mm=(A,B)=>A.map(x=>B[0].map((_,j)=>x.reduce((s,v,k)=>sum(s,mul(v,B[k][j])),zero)));
const same=(A,B)=>A.every((x,i)=>x.every((v,j)=>eq(v,B[i][j])));
for(let s=0;s<360;s++){
 const H=mat(r(rr(),3),zero,zero,r(rr(),4));
 const q=r(rr(),5), V=mat(r(rr(),5),q,q,r(rr(),3)), D=add(H,V);
 const kin=sc(r(1,2),add(mm(D,D),neg(D)));
 const spa=add(sc(r(-1,2),mm(V,V)),sc(r(-1,2),add(mm(V,H),mm(H,V))));
 const remainder=add(kin,spa);
 check(same(remainder,sc(r(1,2),add(mm(H,H),neg(D)))));
 for(const alpha of [zero,r(1,2),one,r(-1,3)]) {
  const z=add(remainder,sc(alpha,V));
  check(eq(z[0][1],mul(sum(alpha,r(-1,2)),V[0][1])));
 }
}
console.log(JSON.stringify({checks}));