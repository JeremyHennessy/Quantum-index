import assert from "node:assert/strict";
let checks=0;
const ck=x=>{assert(x);checks++;};
const G=(x,y,s)=>x.map((n,i)=>Math.min(n,s)-Math.min(y[i],s)).reduce((a,b)=>a+b,0);
for(let r=1;r<=4;r++)for(let cap=1;cap<=13;cap++)for(let n=0;n<=16;n++)for(let j=0;j<2**r;j++){
 const x=Array.from({length:r},(_,i)=>n+i%2),y=x.map((v,i)=>Math.max(0,v+((j>>i)&1?1:-1)));
 const d=G(x,y,cap);ck(Math.abs(d)<=r);
 const s=.21,u=(Math.exp(s*d)+Math.exp(-s*d))/2-1;
 ck(u>=-1e-15&&u<=Math.cosh(4*s)-1+1e-15);
}
for(const k of [1,2,5,40,200,1024])for(const a of [1/2,1/8,1/64,1/1024])for(const e of [.08,.3,.9,1])for(let n=0;n<=120;n++){
 ck(e*n/Math.sqrt(k)<=a*n*(n+2)/(2*k)+e*e/(2*a)+1e-12);
}
function singularLogWitness(x,y){
 for(let j=0;j<x.length;j++) ck(x.slice(0,j+1).reduce((a,b)=>a+b,0)<=y.slice(0,j+1).reduce((a,b)=>a+b,0)+1e-13);
 for(const p of [.125,.4,1,2,4]){
  ck(x.reduce((a,b)=>a+Math.exp(p*b),0)<=y.reduce((a,b)=>a+Math.exp(p*b),0)+1e-13);
 }
}
// Contracted logarithmic spectrum: unequal positive/negative directions, relative prefix order.
for(let n=1;n<=100;n++)for(let j=1;j<=9;j++){
 const y=[2+n/50,.5+j/20,-.3,-2-n/80];
 const x=[y[0]-.5,y[1]+.2,y[2]-.3,y[3]+.1].sort((a,b)=>b-a);
 singularLogWitness(x,y);
}
for(let n=1;n<=20;n++)for(let j=0;j<=20;j++){
 const theta=.2+j/12,p=Math.exp(-n/10);
 const w=p*p/4,full=(1-w)+w*Math.exp(theta*n);
 ck(w<=Math.exp(-theta*n)*full+1e-14);
}
console.log(JSON.stringify({checks,scope:"capped multishift costs, thermal Young inequality, weak logarithmic majorization and tail normalization"}));
