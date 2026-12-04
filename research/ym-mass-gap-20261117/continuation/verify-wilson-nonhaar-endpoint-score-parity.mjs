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

const Ladd=(A,B)=>{let o=new Map(A);for(const [j,c] of B)o.set(j,(o.get(j)||0n)+c);return o};
const Lmul=(A,B)=>{let o=new Map();for(const [i,x] of A)for(const [j,y] of B)o.set(i+j,(o.get(i+j)||0n)+x*y);return o};
const Lscale=(n,A)=>new Map([...A].map(([j,x])=>[j,n*x]));
const deriv=A=>new Map([...A].map(([j,x])=>[j,BigInt(j)*x]));
const dc=A=>A.get(0)||0n;
const same=(A,B)=>[...new Set([...A.keys(),...B.keys()])].every(k=>(A.get(k)||0n)===(B.get(k)||0n));
for(let i=0;i<240;i++){
 const b=new Map([[-2,BigInt(i%7-3)],[-1,BigInt(rr())],[0,BigInt(rr())]]);
 b.set(1,b.get(-1));b.set(2,b.get(-2));
 const q=new Map([[-1,1n],[0,BigInt(3+i%6)],[1,1n]]), rho=Lmul(q,q), a=Lmul(q,b);
 const s=Ladd(Lscale(2n,Lmul(b,deriv(q))),deriv(a));
 const two=Ladd(Lscale(2n,Lmul(a,deriv(q))),Lmul(deriv(a),q));
 check(same(two,Lmul(s,q)));
 check(dc(Lmul(rho,Lmul(s,s)))===-dc(Lmul(rho,Lmul(a,deriv(s)))));
 check(dc(Lmul(rho,s))===0n);
}
for(let k=0;k<300;k++){
 const n=2+k%8,h=1+k%(n-1);
 const x=r((k%8)+1,10), y=r((k%7)+1,11);
 if(eq(x,y))continue;
 const p=pow(x,h),q=pow(y,h),d=sum(q,minus(p)),s=sum(q,p);
 const u=r(rr(),7),v=r(rr(),11),even=mul(d,u),odd=mul(s,v);
 check(eq(sum(pow(sum(even,odd),2),pow(sum(even,minus(odd)),2)),mul(r(2),sum(pow(even,2),pow(odd,2)))));
 const heat=pow(mul(x,y),n-h), base=pow(mul(x,y),n);
 const sh=div(pow(d,2),mul(p,q)),ch=div(pow(s,2),mul(p,q));
 check(eq(div(mul(heat,pow(even,2)),sh),mul(base,pow(u,2))));
 check(eq(div(mul(heat,pow(odd,2)),ch),mul(base,pow(v,2))));
}
console.log(JSON.stringify({checks}));