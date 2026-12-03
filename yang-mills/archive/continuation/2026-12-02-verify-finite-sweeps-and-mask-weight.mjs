import assert from "node:assert/strict";
let seed=12373;function r(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0),sub=(x,y)=>x.map((v,i)=>v-y[i]),norm=x=>dot(x,x);
let checks=0;
for(let k=0;k<150;k++){
 const v=Array.from({length:7},()=>2*r()-1);
 let cur=v.slice(),loss=0,bound=0;
 for(let j=0;j<40;j++){
  const a=Array.from({length:7},()=>2*r()-1);const n=Math.sqrt(norm(a));const e=a.map(v=>v/n);
  const pr=dot(cur,e);cur=cur.map((v,i)=>v-pr*e[i]);loss+=pr*pr;
  bound+=dot(v,e)**2;
  assert.ok(norm(sub(v,cur))<=bound+1e-12);
  assert.ok(Math.abs(norm(v)-norm(cur)-loss)<1e-11);
  checks+=2;
 }
}
for(let i=0;i<100;i++){
 const [x,y,z]=[0,0,0].map(()=>2*r()-1);
 assert.ok(z*z<=2*Math.abs(x*y)+3*((x-z)**2+(y-z)**2));checks++;
}
console.log(checks+" noncommuting projection and central-weight arithmetic checks");
