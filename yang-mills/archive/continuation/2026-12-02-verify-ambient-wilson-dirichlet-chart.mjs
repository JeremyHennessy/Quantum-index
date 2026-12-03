import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++;};
const points=(dim,H)=>dim?points(dim-1,H).flatMap(p=>Array.from({length:H+1},(_,i)=>[...p,i])):[[]];
for(const H of [3,4,5,6,8]){
 const V=points(4,H), key=x=>x.join(",");
 const inside=x=>x.every(t=>t>=0&&t<=H), strict=x=>x.every(t=>t>0&&t<H);
 const move=(x,d,s=1)=>x.map((z,i)=>z+(i===d?s:0));
 const parents=new Map();
 for(const x of V){
   if(x.every(t=>t===0))continue;
   const b=x.slice(0,3), trans=b.every(t=>t>0&&t<H);
   let d;
   if(x[3]===0)d=b.findLastIndex(t=>t!==0);
   else if(!trans)d=3;
   else if(x[3]===H)d=0;
   else d=3;
   const y=move(x,d,-1);
   ok(inside(y));
   if(!strict(x))ok(!strict(y));
   parents.set(key(x),y);
 }
 ok(parents.size===V.length-1);
 for(const x of V)if(!strict(x)){
   let y=x;for(let j=0;j<=5*H&&parents.has(key(y));j++)y=parents.get(key(y));
   ok(y.every(t=>t===0));
 }
 for(const x of V)for(let d=0;d<4;d++){
    const y=move(x,d);
    if(!inside(y)||!strict(x)&&!strict(y))continue;
    for(let e=0;e<4;e++)if(e!==d)for(const s of [-1,1])
      ok(inside(move(x,e,s))&&inside(move(y,e,s)));
 }
 for(const x of V)if(strict(x)){
   let y=x;for(let i=0;i<x[3];i++)y=parents.get(key(y));
   ok(y[3]===0 && y.slice(0,3).join()===x.slice(0,3).join());
 }
}
for(const eta of [0,.001,.002,.004,.005,.00625,.008]) {
  ok(.2-4*eta>.1+8*eta);
  ok(6*eta-.45<-.4);
  ok(4*eta<.2);
}
console.log(checks+" conditional geometry, boundary-tree, and cutoff-power checks");
