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

const M=12, timeModes=[[2,1,-1,-2,-1,1],[2,0,-2,0],[2,-1,-1],[2,-2]], ps=[1,2,3,4];
const D=(x,q)=>sum(pow(sum(one,minus(x)),2),mul(x,r(q)));
for(let a=1;a<=40;a++)for(let b=a;b<=42;b++){
 const x=r(a,b), xn=pow(x,M);
 const amounts=[];
 for(let i=0;i<4;i++){
  let v=zero;
  for(let m=0;m<M;m++)v=sum(v,mul(r(timeModes[i][m%timeModes[i].length],2),sum(pow(x,m),pow(x,M-m))));
  check(eq(v,div(mul(sum(one,minus(xn)),sum(one,minus(pow(x,2)))),D(x,ps[i]))));
  amounts.push(v);
 }
 const score=div(amounts.reduce((s,z,i)=>sum(s,mul(r([1,-3,3,-1][i]),z)),zero),r(6));
 const f=div(mul(mul(sum(one,minus(xn)),sum(one,minus(pow(x,2)))),pow(x,3)),ps.reduce((s,q)=>mul(s,D(x,q)),one));
 check(eq(score,f));check(f[0]>=0n);
}
const records=[];
const E=p=>2*Math.asinh(Math.hypot(...p.map(x=>2*Math.sin(x/2)))/2);
for(const N of [32,64,128,256,512,1024]) {
 const r0=1/N,p1=[r0,0,0],p2=[0,r0,0];
 const mismatch=x=>E(p1)+E(p2)-E([r0+x,0,0])-E([-x,r0,0]);
 const eps=1e-4/N,d=(mismatch(eps)-mismatch(-eps))/(2*eps),expected=-Math.sin(r0)/Math.sinh(E(p1));
 if(Math.abs(d-expected)>1e-6||Math.abs(d)<0.9)throw Error("resonance");
 for(const b of [1,2,4])for(const v of [0.1,0.25,0.5,1]){
  const ω=v/N,z=-b*ω,r1=Math.exp(z),M=N/b;
  const exact=b**7*(-Math.expm1(M*z))*(-Math.expm1(2*z))*r1**3/[1,2,3,4].reduce((m,l)=>m*(Math.expm1(z)**2+4*r1*Math.sin(Math.PI*l/M)**2),1);
  const lim=2*v*(-Math.expm1(-v))/[1,2,3,4].reduce((z,l)=>z*(v*v+(2*Math.PI*l)**2),1);
  if(Math.abs(exact/(N**7*lim)-1)>300*(b/N)**2)throw Error("scaling");
  if(N>=256&&Math.abs(exact/(N**7*lim)-1)>0.06)throw Error("large N");
 }
 records.push([N,d]);
}
console.log(JSON.stringify({exact:checks,numerical:records}));