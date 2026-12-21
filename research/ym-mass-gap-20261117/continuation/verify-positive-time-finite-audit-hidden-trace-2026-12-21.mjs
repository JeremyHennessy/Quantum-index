// Exact finite rational analogue of the positive-time transcript obstruction.
import { strict as A } from 'node:assert';
let checks=0;
const ck=v=>{A.ok(v);checks++;};
const abs=v=>v<0n?-v:v;
const gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const Q=(a,b=1n)=>{if(!b)throw Error('zero');if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];};
const plus=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const neg=a=>[-a[0],a[1]];
const minus=(a,b)=>plus(a,neg(b));
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]);
const pow=(a,j)=>Q(a[0]**BigInt(j),a[1]**BigInt(j));
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
const sum=a=>a.reduce(plus,Q(0n));
for(let d=1;d<=12;d++) for(let t=0;t<5;t++){
 const nodes=Array.from({length:d},(_,i)=>Q(BigInt(32+3*t+2*i),32n));
 const tail=Array.from({length:20+t},(_,i)=>{const j=BigInt(i+2); return [Q(1n,2n**j),Q(1n,j*2n**j),j];});
 const ws=nodes.map((x,i)=>sum(tail.map(([u,w])=>mul(w,nodes.reduce((p,z,k)=>k===i?p:mul(p,div(minus(u,z),minus(x,z))),Q(1n))))));
 let size=0;for(const w of ws)while(!lt(mul(Q(1n,2n**BigInt(size)),Q(abs(w[0]),w[1])),Q(1n,2n)))size++;
 const eps=Q(1n,2n**BigInt(size+3));
 const gapped=nodes.map(x=>[x,Q(1n)]);
 const changed=nodes.map((x,i)=>[x,minus(Q(1n),mul(eps,ws[i]))]);
 for(const [,w] of changed)ck(lt(Q(1n,2n),w));
 changed.push(...tail.map(([u,w])=>[u,mul(w,eps)]));
 const moment=(ys,k)=>sum(ys.map(([u,w])=>mul(w,pow(u,k))));
 for(let k=0;k<d;k++)ck(eq(moment(gapped,k),moment(changed,k)));
 for(const [u,w,j] of tail){
  const trace=mul(w,pow(u,4));
  ck(eq(trace,Q(1n,j*2n**(5n*j))));
  ck(eq(div(trace,pow(u,4)),w));
  ck(eq(div(trace,pow(u,5)),Q(1n,j)));
 }
 for(const j of [2,3,4,5,6,7,8,9,10,12,16,20]){
  const a=BigInt(j);
  let group=Q(0n);for(let k=a;k<2n*a;k++)group=plus(group,Q(1n,k));
  ck(lt(Q(1n,2n),group));
 }
}
console.log(checks+' exact assertions');
