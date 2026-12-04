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

const sub=(a,b)=>sum(a,minus(b)), times=(c,a)=>mul(r(c),a);
for(let k=1;k<271;k++){
 const y=r(k%29-14,14), R2=r(16+k%11,31),R4=r(1+k%12,30), y2=pow(y,2), y4=pow(y,4);
 const W=sub(sum(times(10,one),mul(R4,sum(sub(times(16,y4),times(12,y2)),one))),times(5,mul(R2,sub(times(4,y2),one))));
 const W1=sum(sub(r(10),times(15,R2)),times(5,R4));
 const slope=times(40,sub(R4,R2));
 const direct=div(sub(sub(W,W1),mul(slope,sub(y,one))),r(16));
 const coef=sub(mul(R4,sum(sum(y2,times(2,y)),r(3))),div(sum(times(5,R2),times(3,R4)),r(4)));
 check(eq(direct,mul(pow(sub(one,y),2),coef)));
}
function pmul(a,b){const o=Array(a.length+b.length-1).fill(zero);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)o[i+j]=sum(o[i+j],mul(a[i],b[j]));return o}
for(let j=1;j<=405;j++){
 const variance=r(j%4+5,30),m=r(rr(),6),c=r(Math.abs(rr()),8);
 const U=[sum(pow(m,2),c),times(2,m),one], P=pmul(U,U);
 const Herm=[times(3,pow(variance,2)),zero,times(-6,variance),zero,one];
 const moment=k=>{if(k%2)return zero;let c=1;for(let i=1;i<k;i+=2)c*=i;return times(c,pow(variance,k/2));};
 const E=p=>p.reduce((s,x,i)=>sum(s,mul(x,moment(i))),zero);
 const norm=times(24,pow(variance,4));
 check(eq(E(Herm),zero));check(eq(E(pmul(P,Herm)),norm));
 check(eq(E(pmul(Herm,Herm)),norm));
 check(sub(sub(E(pmul(P,P)),pow(E(P),2)),norm)[0]>=0n);
}
console.log(JSON.stringify({checks}));