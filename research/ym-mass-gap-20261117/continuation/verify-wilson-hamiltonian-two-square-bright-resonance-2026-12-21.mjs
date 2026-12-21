import { strict as assert } from 'node:assert';

const ABC = (a,b,c)=> a>=0&&b>=0&&c>=0&& c>=Math.abs(a-b)&&c<=a+b&&(a+b+c)%2===0;
const Cas=a=>a*(a+2), energy=([a,b,c])=>3*Cas(a)+3*Cas(b)+Cas(c);
const key=t=>t.join(',');
const steps=t=>{
 let maps=[];
 for(const start of [0,1]){
  const a=t[start],b=t[2],c=t[1-start], q=Cas(c)-Cas(a)-Cas(b);
  for(const u of [-1,1])for(const v of [-1,1]){
   const n=t.slice();n[start]+=u;n[2]+=v;
   if(!ABC(...n))continue;
   const x=a+(u===1?2:0),y=b+(v===1?2:0);
   // coefficient 2*probability = (2xy-uv(q))/(4(a+1)(b+1))
   const num=2*x*y-u*v*q, den=4*(a+1)*(b+1);
   if(num)maps.push({t:n,num,den});
  }
 }
 return maps;
};
const abs=a=>a<0n?-a:a, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a};
const Q=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(!b)throw Error('zero denominator');if(b<0n){a=-a;b=-b}const g=gcd(a,b);return [a/g,b/g]};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]);
const sub=(a,b)=>add(a,[-b[0],b[1]]);
const matmul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((r,x,l)=>add(r,mul(x,B[l][j])),Q(0))));
const pretty=a=>a.map(r=>r.map(x=>x.join('/')));
function block(E){
 const ts=[];for(let a=0;3*Cas(a)<=E;a++)for(let b=0;3*(Cas(a)+Cas(b))<=E;b++)for(let c=0;3*(Cas(a)+Cas(b))+Cas(c)<=E;c++)if(ABC(a,b,c)&&energy([a,b,c])===E)ts.push([a,b,c]);
 if(!ts.length)return null;
 const id=new Map(ts.map((x,i)=>[key(x),i])),n=ts.length, A=ts.map(()=>ts.map(()=>Q(0))),C=ts.map(()=>ts.map(()=>Q(0)));
 for(let i=0;i<n;i++)for(const d of steps(ts[i])){
  const j=id.get(key(d.t)), e=energy(d.t), x=Q(d.num,d.den);
  if(j!==undefined){A[j][i]=add(A[j][i],x);continue;}
  for(const l of steps(d.t)){const k=id.get(key(l.t));if(k!==undefined)C[k][i]=add(C[k][i],mul(x,Q(l.num,l.den*(E-e))));}
 }
 const U=matmul(A,C),V=matmul(C,A), K=U.map((r,i)=>r.map((x,j)=>sub(x,V[i][j])));
 return {ts,A,C,K,n};
}

let checks=0;
const ck=(v,m)=>{assert.ok(v,m);checks++};
const eq=(a,b)=>a[0]===b[0]&&a[1]===b[1];
const dims=t=>t.reduce((s,x)=>s*(x+1),1);
for(let a=0;a<=28;a++)for(let b=0;b<=28;b++)for(let c=Math.abs(a-b);c<=a+b;c+=2){
 const t=[a,b,c], ns=steps(t);
 for(const l of ns){
  ck(l.num>=0,'negative projector probability');
  const r=steps(l.t).find(x=>key(x.t)===key(t));ck(!!r,'unpaired matrix element');
  ck(eq(Q(l.num,l.den*dims(l.t)),Q(r.num,r.den*dims(t))),'Haar-adjoint relation');
 }
 for(const s of [0,1])ck(eq(ns.filter(o=>o.t[s]!==t[s]).reduce((a,l)=>add(a,Q(l.num,l.den)),Q(0)),Q(2)),'projector sum');
}
ck(!block(1));const b=block(96);
ck(JSON.stringify(b.ts)===JSON.stringify([[0,4,4],[1,4,3],[4,0,4],[4,1,3]]),'full band');
const a2=matmul(b.A,b.A);
for(let i=0;i<4;i++)for(let j=0;j<4;j++){
 ck(eq(a2[i][j],i===j?Q(2,5):Q(0)),'two slopes');
 ck(eq(b.C[i][j],i!==j?Q(0):i%2===0?Q(-247,9900):Q(-601,8568)),'full Schur second coefficient');
}
const d=sub(b.C[0][0],b.C[1][1]);ck(eq(d,Q(106489,2356200)));
ck(eq(b.K[0][1],Q(-106489,4712400)));
const filtered=mul(Q(25,32),mul(d,d));ck(eq(filtered,Q(11339907121n,7106148403200n)));
console.log(JSON.stringify({checks,band:b.ts,A:pretty(b.A),C:pretty(b.C),difference:d.join('/'),limitFactor:filtered.join('/')}));
