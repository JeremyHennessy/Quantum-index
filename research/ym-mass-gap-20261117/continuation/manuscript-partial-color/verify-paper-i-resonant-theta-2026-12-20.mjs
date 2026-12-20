// Exact independent Racah-sum verification; all spins and magnetic weights are doubled.
let checks=0, terms=0;
function check(x){if(!x)throw Error("check "+checks);checks++}
const f=[1n];for(let i=1;i<350;i++)f.push(f[i-1]*BigInt(i));
const abs=x=>x<0n?-x:x;
function gcd(a,b){for(a=abs(a),b=abs(b);b;)[a,b]=[b,a%b];return a}
function rat(a,b=1n){if(!b)throw Error("zero denominator");const g=gcd(a,b)*(b<0n?-1n:1n);return [a/g,b/g]}
const add=(a,b)=>rat(a[0]*b[1]+b[0]*a[1],a[1]*b[1]), mul=(a,b)=>rat(a[0]*b[0],a[1]*b[1]), div=(a,b)=>rat(a[0]*b[1],a[1]*b[0]),eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
function isqrt(n){if(n<2n)return n;let a=n,b=(a+1n)/2n;while(b<a)[a,b]=[b,(b+n/b)/2n];return a}
function cg(a,m,b,q,c,t){
 if(m+q!==t||Math.abs(m)>a||Math.abs(q)>b||Math.abs(t)>c||c>a+b||c<Math.abs(a-b)||((a+b-c)|(a+m)|(b+q)|(c+t))&1)return [0,[0n,1n]];
 const A=(a+b-c)/2,B=(a-m)/2,C=(b+q)/2,D=(c-b+m)/2,E=(c-a-q)/2;
 let s=[0n,1n];
 for(let k=Math.max(0,-D,-E);k<=Math.min(A,B,C);k++)s=add(s,rat(k%2?-1n:1n,f[k]*f[A-k]*f[B-k]*f[C-k]*f[D+k]*f[E+k]));
 let sq=rat(BigInt(c+1)*f[(c+a-b)/2]*f[(c-a+b)/2]*f[A]*f[(c+t)/2]*f[(c-t)/2]*f[(a-m)/2]*f[(a+m)/2]*f[(b-q)/2]*f[(b+q)/2],f[(a+b+c)/2+1]);
 sq=mul(sq,mul(s,s));return [s[0]<0n?-1:s[0]>0n?1:0,sq];
}
for(let n=0;n<=64;n++)for(const mirror of [false,true])for(const M of [-1,1]){
 const a=n+(mirror?0:1),b=n+(mirror?1:0),ap=b,bp=a;
 const expected=rat(1n,2n*BigInt((n+1)*(n+2)));
 let old=[0n,1n],target=[0n,1n],rec=[0n,1n];
 for(let m=-a;m<=a;m+=2)old=add(old,cg(a,m,b,M-m,1,M)[1]);
 for(let m=-ap;m<=ap;m+=2)target=add(target,cg(ap,m,bp,M-m,1,M)[1]);
 check(eq(old,[1n,1n]));check(eq(target,[1n,1n]));
 let pos=0,neg=0;
 for(let m=-a;m<=a;m+=2)for(const alpha of [-1,1]){
   const q=M-m,gamma=-alpha,ma=m+alpha,mb=q+gamma;
   const coeffs=[cg(a,m,b,q,1,M),cg(1,alpha,1,gamma,0,0),cg(a,m,1,alpha,ap,ma),cg(b,q,1,gamma,bp,mb),cg(ap,ma,bp,mb,1,M)];
   const sign=coeffs.reduce((x,[s])=>x*s,1); if(!sign)continue;
   if(sign===1)pos++;else neg++;terms++;
   const x=div(coeffs.reduce((x,[,s])=>mul(x,s),[1n,1n]),expected);
   const u=isqrt(x[0]),v=isqrt(x[1]);check(u*u===x[0]&&v*v===x[1]);
   rec=add(rec,rat(BigInt(sign)*u,v));
 }
 check(abs(rec[0])===1n&&rec[1]===1n);
 if(n>0){check(pos>0);check(neg>0)}
 const Wilson=mul([2n,1n],mul(expected,mul(rec,rec)));
 check(eq(Wilson,rat(1n,BigInt((n+1)*(n+2)))));
 // Exact abstract application to arbitrary positive kinetic multipliers.
 for(const N of [1,2,3,7,16]){
   const a=BigInt(2*n+1),b=BigInt(2*n+3),d=BigInt(3*n+4);
   const left=rat(a*a*b*b, d**4n),right=rat(b*b*a*a,d**4n);
   check(eq(left,right));
   let x=[0n,1n];for(let j=0;j<N;j++)x=add(x,mul(Wilson,mul(rat(left[0]**BigInt(j),left[1]**BigInt(j)),rat(right[0]**BigInt(N-j),right[1]**BigInt(N-j)))));
   check(eq(x,mul(rat(BigInt(N)*left[0]**BigInt(N),left[1]**BigInt(N)),Wilson)));
 }
}
console.log(JSON.stringify({checks,terms,max_highest_weight:64}));
