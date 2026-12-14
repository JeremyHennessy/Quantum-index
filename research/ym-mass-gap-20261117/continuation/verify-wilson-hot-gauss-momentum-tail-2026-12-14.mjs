// Independent arithmetic/geometry checks for the conditional momentum tail (Node >=18).
import assert from "node:assert/strict";
const close=(x,y,t=5e-10)=>assert(Math.abs(x-y)<t,[x,y].join(" "));
const I=[1,0,0,0,1,0,0,0,1];
const mul=(a,b)=>a.map((_,k)=>{const i=(k-k%3)/3,j=k%3;return [0,1,2].reduce((s,m)=>s+a[3*i+m]*b[3*m+j],0);});
const tr=a=>a[0]+a[4]+a[8],T=a=>a.map((_,k)=>a[3*(k%3)+((k-k%3)/3)]);
const rot=(axis,t)=>{
 const m=[...I],c=Math.cos(t),s=Math.sin(t);const a=(axis+1)%3,b=(axis+2)%3;
 m[3*a+a]=c;m[3*b+b]=c;m[3*a+b]=-s;m[3*b+a]=s;return m;
};
let pathChecks=0;
const L=4,wrap=x=>(x+L)%L;
const U=(p,d)=>rot((d+p[0]+2*p[1])%3,.1+.15*d+.07*p[2]);
const next=(p,d,s)=>p.map((x,i)=>i===d?wrap(x+s):x);
for(const start of [[0,0,0],[3,0,2],[2,3,1]]){
 const suite=Array.from({length:7},()=>[0,0]);
 const walk=(p,m,k)=>{
  if(p.every((x,i)=>x===start[i])){suite[k][0]+=tr(m);suite[k][1]++;}
  if(k===6)return;
  for(let d=0;d<3;d++)for(const s of [-1,1]){
   const q=next(p,d,s),n=s===1?U(p,d):T(U(q,d));
   walk(q,mul(m,n),k+1);
  }
 };
 walk(start,I,0);
 for(const [matrix,count] of suite){assert(matrix<=3*count+1e-8);pathChecks++;}
 assert(suite[4][0]<3*suite[4][1]);
}
function fejer(n,s){if(s===0)return 1;const theta=2*Math.asin(Math.sqrt(s/12));return (Math.sin(n*theta/2)/(n*Math.sin(theta/2)))**2;}
let kernelChecks=0;
for(let n=1;n<=32;n++)for(let j=0;j<=500;j++){
 const s=12*j/500, c=1-s/6, a=[1,c];for(let k=2;k<n;k++)a.push(2*c*a[k-1]-a[k-2]);
 let polynomial=1/n;for(let k=1;k<n;k++)polynomial+=2*(n-k)*a[k]/n**2;
 const f=fejer(n,s);close(f,polynomial,1e-10);assert(f<=Math.min(1,s===0?1:12/(n*n*s))+1e-12);kernelChecks++;
}
const flat=[];
for(const l of [8,16,24,32])for(const n of [2,4,8].filter(x=>x<=l)){
 const a=Array.from({length:l},(_,j)=>4*Math.sin(Math.PI*j/l)**2);
 let w=0;
 for(const x of a)for(const y of a)for(const z of a){if(x+y+z>0)w+=3*fejer(n,x+y+z)**2;}
 flat.push([l,n,n**3*w/l**3]);
}
let evenChecks=0;
for(const b of [.2,.7,1.4,2.5])for(const v of [.1,.5,1])for(const q of [-1,-.7,-.1,0,.1,.7,1]){
 const a=1.3,c=q*v,actual=Math.exp(-(a*a+b*b)*v/2)*(Math.cosh(a*b*c)-1);
 assert(actual<=(a*b)**2*c*c/2+1e-12);evenChecks++;
}
console.log(JSON.stringify({pathChecks,kernelChecks,evenChecks,flat}));
