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
const q=[1,2,3,4], cs=[[2,1,-1,-2,-1,1],[2,0,-2,0],[2,-1,-1],[2,-2]];
const time=Array.from({length:12},(_,m)=>r(cs.reduce((s,c,i)=>s+[1,-3,3,-1][i]*c[m%c.length],0),12));
check(eq(time[0],zero)); check(eq(time.reduce(sum,zero),zero));
for(let k=1;k<=20;k++) for(let j=k;j<=24;j++){
 const z=r(k,j), z2=pow(z,2), base=pow(sum(one,minus(z)),2);
 const den=q.reduce((p,a)=>mul(p,sum(base,mul(z,r(a)))),r(2));
 const kappa=div(mul(mul(sum(one,minus(pow(z,12))),sum(one,minus(z2))),z2),den);
 let direct=zero;for(let m=1;m<12;m++)direct=sum(direct,mul(time[m],pow(z,m-1)));
 check(eq(direct,kappa));check(kappa[0]>=0n);
}
for(let s=0;s<150;s++){
 const ls=[one,r(2+(s%4),6),r(1+s%3,8)];
 const F=Array.from({length:9},()=>r(rr(),3)),H=Array.from({length:9},()=>r(rr(),5));
 const D=F.map((a,i)=>sum(a,minus(H[i])));const Z=ls.map(a=>pow(a,12)).reduce(sum,zero);
 function dot(A,B){
  let o=zero;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let m=1;m<12;m++){
   const g=mul(mul(pow(ls[i],m-1),pow(ls[j],11-m)),time[m]);
   o=sum(o,mul(g,mul(A[3*i+j],B[3*i+j])));
  }
  return div(o,Z)
 }
 const f=dot(F,F),h=dot(H,H),d=dot(D,D),fh=dot(F,H);
 check(f[0]>=0n&&h[0]>=0n&&d[0]>=0n);
 check(eq(d,sum(sum(f,h),minus(mul(r(2),fh)))));
 check(sum(mul(f,h),minus(pow(fh,2)))[0]>=0n);
}
// Weighted exact projection with unequal conditional probabilities.
for(let s=0;s<250;s++){
 const groups=Array.from({length:4},()=>Array.from({length:6},()=>{
  return {w:Math.abs(rr())+1, f:rr(), g:rr()};
 }));
 for(const xs of groups){
  const w=xs.reduce((a,x)=>a+x.w,0),m=r(xs.reduce((a,x)=>a+x.w*x.f,0),w);
  const U=xs.map(x=>sum(r(x.f),minus(m)));
  check(eq(xs.reduce((a,x,i)=>sum(a,mul(r(x.w),U[i])),zero),zero));
  const V=sum(m,r(rr(),3));
  check(eq(xs.reduce((a,x,i)=>sum(a,mul(r(x.w),mul(U[i],V))),zero),zero));
 }
}
console.log(JSON.stringify({checks}));
