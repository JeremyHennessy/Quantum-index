import assert from "node:assert/strict";
let checks=0;const ok=x=>{assert.ok(x);checks++;};
function pts(d,H){if(!d)return [[]];return pts(d-1,H).flatMap(p=>Array.from({length:H+1},(_,i)=>[...p,i]));}
function move(x,i,d=1){return x.map((u,j)=>u+(j===i?d:0));}
for(const H of [3,4,5,7,9]){
 const a=pts(4,H), tree=new Map(), pos=x=>x.join(","), int=x=>x.every(x=>x>0&&x<H);
 const B=(i,j)=>i<j?(i+1)*(j+2):-(j+1)*(i+2);
 const w=(x,j)=>x.slice(0,j).reduce((s,u,i)=>s+B(i,j)*u,0);
 function pref(x){
  if(x.every(v=>v===0))return 0;
  const q=pos(x);if(tree.has(q))return tree.get(q);
  const trans=x.slice(0,3).every(v=>v>0&&v<H);
  let d=x[3]===0?x.slice(0,3).findLastIndex(v=>v>0):x[3]===H&&trans?0:3;
  const y=move(x,d,-1),v=pref(y)+w(y,d);
  tree.set(q,v);return v;
 }
 const h=(x,j)=>w(x,j)+pref(x)-pref(move(x,j));
 const star=new Map();
 const key=(x,j)=>[...x,j].join(",");
 for(const x of a) for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
  if(x[i]===H||x[j]===H)continue;
  const xi=move(x,i),xj=move(x,j);
  ok(h(x,i)+h(xi,j)-h(xj,i)-h(x,j)===B(i,j));
  for(const [y,d,s] of [[x,i,1],[xi,j,1],[xj,i,-1],[x,j,-1]]){
   const k=key(y,d);star.set(k,(star.get(k)||0)+s*B(i,j));
  }
 }
 for(const x of a) for(let i=0;i<4;i++) if(x[i]<H&&(int(x)||int(move(x,i))))ok(star.get(key(x,i))===0);
}
for(const x of [-8,-2,.2,4])for(const y of [-3,.1,2.4]){
 const f=(x,y)=>x*x-y*y;
 const t=.01;
 ok(Math.abs(f(x+t,y+t)+f(x-t,y-t)-2*f(x,y))<1e-12);
}
console.log(checks+" fixed-tree, harmonic boundary and signed response checks");
