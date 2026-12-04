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

const sub=(a,b)=>sum(a,minus(b));
for(let dc=1;dc<=20;dc++)for(let L=3;L<=25;L++){
 const V=L**4, s=r(V-1,2*V);
 for(const tau of [r(1,6),one]){
  const moment=k=>{let z=pow(s,k);for(let j=0;j<k;j++)z=mul(z,r(dc+2*j));return z};
  const variance=sub(moment(2),pow(moment(1),2));
  const C=sub(moment(3),mul(moment(2),moment(1)));
  const a=div(sub(C,mul(mul(r(2*(dc+2)),tau),variance)),variance);
  check(eq(a,mul(r(2*(dc+2)),sub(s,tau))));
 }
}
const as=r(10,3),at=r(-5);
for(let k=2;k<=601;k++){
 const r0=r(k,k+2),v=pow(r0,2),iv=div(one,v);
 const cosh=div(sum(r0,div(one,r0)),r(2));
 const ef=div(sum(sum(v,iv),r(2)),r(4));
 check(eq(ef,pow(cosh,2)));
 const actual=sum(sum(pow(as,2),mul(pow(at,2),ef)),mul(mul(r(2),mul(as,at)),cosh));
 check(eq(actual,pow(sum(as,mul(at,cosh)),2)));
 const K2=sub(sum(r0,div(one,r0)),r(2));
 check(eq(K2,div(pow(sub(one,r0),2),r0)));
}
const out=[];
for(const t of [8,16,32,64,128]){
 const m=44,dx=12/m;let c=0;
 for(let a=0;a<m;a++)for(let b=0;b<m;b++)for(let d=0;d<m;d++){
  const K=Math.hypot(...[a,b,d].map(x=>2*Math.sin((x+.5)*dx/(2*t))));
  const O=2*Math.asinh(K/2);
  c+=3*K**4/(Math.sinh(O)**2)*Math.exp(-2*O*t)*(10/3-5*Math.cosh(O))**2;
 }
 const z=c*dx**3*t*t/(Math.PI**3);
 if(t>=16&&Math.abs(z/(25/(8*Math.PI**2))-1)>0.25)throw Error("quadrature");
 out.push([t,z]);
}
console.log(JSON.stringify({checks,numerical:out}));