import assert from "node:assert/strict";
let count=0, seed=32145;
const rnd=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
const ck=x=>{assert.ok(x);count++};
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]];}
const orders=perms([0,1,2,3]);
const edge=(u,d)=>u.join(",")+"|"+d;
function row(x,y){
 const a=new Map();
 for(const o of orders){
  const z=x.slice();
  for(const d of o)while(z[d]!==y[d]){
   const sign=Math.sign(y[d]-z[d]);
   if(sign<0)z[d]--;const k=edge(z,d);a.set(k,(a.get(k)||0)+1/24);if(sign>0)z[d]++;
  }
 }
 return a;
}
const sum=(m,p=1)=>[...m.values()].reduce((r,x)=>r+x**p,0);
const point=H=>Array.from({length:4},()=>Math.floor((2*H+1)*rnd())-H);
for(let j=0;j<384;j++){
 const H=2+j%8,x=point(H), ys=Array.from({length:8},()=>point(H)), D=new Map();
 let expect=0;
 for(const y of ys){
  const a=row(x,y), d=x.reduce((r,v,i)=>r+Math.abs(v-y[i]),0);
  ck(Math.abs(sum(a)-d)<1e-10);
  ck(sum(a,2)<=d+1e-10);
  expect+=d/ys.length;
  for(const [k,v] of a)D.set(k,(D.get(k)||0)+v/ys.length);
 }
 ck(Math.abs(sum(D)-expect)<1e-10);
 ck(sum(D,2)<=expect+1e-10);
 const E=row(ys[0],ys[1]);
 let product=0;for(const [k,v] of E)product+=v*(D.get(k)||0);
 ck(product<=Math.sqrt(sum(E,2)*sum(D,2))+1e-12);
}
console.log(count+" ordered route incidence and overlap checks passed");
