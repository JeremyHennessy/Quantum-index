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

const N=1800, end=14, ns=[0,1,2,3,4,6,8,12,16,24,32,48,64,96,128,192,256];
let numerical=0,worst=0;
for(const beta of [32,48,64,96,128,192,256,384,512,768,1024,1536,2048]){
 let Z=0, C=0;
 const D=ns.map(()=>0), DC=ns.map(()=>0);
 for(let q=1;q<N;q++){
  const th=end*q/(N*Math.sqrt(beta)),S=Math.sin(th),c=2*Math.sin(th/2)**2;
  const w=(q%2?4:2)*S*S*Math.exp(-beta*c);
  Z+=w;C+=w*c;
  for(let l=0;l<ns.length;l++){
   const k=ns[l]+1,d=1-Math.sin(k*th)/(k*S);
   D[l]+=w*d;DC[l]+=w*d*c;
  }
 }
 const ds=D.map(x=>x/Z), dr=DC.map((x,i)=>-beta*(x/Z-ds[i]*C/Z));
 for(let l=1;l<ns.length;l++){
  const ratio=Math.abs(dr[l]+ds[l])/ds[l]**2;
  if(!Number.isFinite(ratio)||ratio>8||ds[l]<=0)throw Error("character check");
  worst=Math.max(worst,ratio);numerical++;
 }
 for(let k=1;k<ns.length;k++)for(let l=1;l<ns.length;l++){
  const delta=ds[k]+ds[l]-ds[k]*ds[l];
  const dR=dr[k]*(1-ds[l])+dr[l]*(1-ds[k]);
  const ratio=Math.abs(dR+delta)/delta**2;
  if(!Number.isFinite(ratio)||ratio>20)throw Error("product check");
  numerical++;
 }
}
const id=[[one,zero],[zero,one]];
const neg=A=>A.map(x=>x.map(minus)), plus=(A,B)=>A.map((x,i)=>x.map((z,j)=>sum(z,B[i][j])));
const scale=(s,A)=>A.map(x=>x.map(z=>mul(s,z)));
const prod=(A,B)=>A.map(x=>B[0].map((_,j)=>x.reduce((u,v,k)=>sum(u,mul(v,B[k][j])),zero)));
const same=(A,B)=>A.every((x,i)=>x.every((z,j)=>eq(z,B[i][j])));
for(let k=1;k<=420;k++){
 const M=[[r(2+k,2+k),r(1,k+2)],[r(1,k+2),r(k+3,k+2)]];
 const K=[[r(k,k+1),zero],[zero,r(k+5,k+9)]];
 const V=[[r(rr(),10),r(rr(),8)],[r(rr(),8),r(rr(),9)]];
 const M2=prod(M,M),T=prod(prod(M,K),M),D=plus(id,neg(K));
 const R=prod(prod(D,[[r(rr(),11),zero],[zero,r(rr(),11)]]),D);
 const KP=plus(neg(D),R), t=r(1,k+1), a=div(t,r(2));
 const A=scale(a,plus(prod(V,T),prod(T,V))), tTP=plus(A,prod(prod(M,KP),M));
 const left=plus(tTP,plus(id,neg(T))),right=plus(plus(prod(prod(M,R),M),plus(id,neg(M2))),A);
 check(same(left,right));check(same(prod(prod(M,D),M),plus(M2,neg(T))));
}
console.log(JSON.stringify({exact:checks,numerical,worst}));
