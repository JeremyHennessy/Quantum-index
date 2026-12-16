import assert from 'node:assert/strict';
let n=0;const ok=x=>{assert.ok(x);n++};
const axes=[0,1,2], perms=axes.flatMap(i=>axes.filter(j=>j!==i).map(j=>[i,j,axes.find(k=>k!==i&&k!==j)]));
const G=perms.flatMap(p=>Array.from({length:8},(_,m)=>({p,s:axes.map(i=>m>>i&1?-1:1)})));
const r=axes.flatMap(i=>axes.filter(j=>i!==j).map(j=>[i,j]));
const chair=Array.from({length:8},(_,x)=>axes.filter(j=>!(x>>j&1)).map(j=>[x,x^(1<<j)])).flat();
const antip=Array.from({length:4},(_,a)=>[a,a^7]);
const kpair=([x,y])=>Math.min(x,y)+","+Math.max(x,y);
const moveV=(g,x)=>axes.reduce((y,i)=>y|(((x>>i&1)^Number(g.s[i]<0))<<g.p[i]),0);
const prod=a=>a.reduce((x,y)=>x*y,1);
const signed=(g,center,target)=>{const c=Array(3).fill(0);for(const i of axes)c[g.p[i]]=g.s[i]*center[i];const diff=c.map((x,i)=>x-target[i]);ok(diff.every(Number.isInteger));return (-1)**diff.reduce((a,x)=>a+x,0)};
const compose=(h,g)=>({p:g.p.map(i=>h.p[i]),s:g.p.map((i,j)=>g.s[j]*h.s[i])});
const act=(g,key)=>{
 if(key[0]==="r"){const [i,j]=Array.from(key.slice(1),Number), c=axes.map(a=>a===i?1:a===j?.5:0), target=axes.map(a=>a===g.p[i]?1:a===g.p[j]?.5:0);return ["r"+g.p[i]+g.p[j],signed(g,c,target)]}
 const [x,y]=key.slice(1).split(",").map(Number);return [key[0]+kpair([moveV(g,x),moveV(g,y)]),signed(g,[.5,.5,.5],[.5,.5,.5])];
};
const keys=r.map(([i,j])=>"r"+i+j).concat(chair.map(x=>"c"+kpair(x)),antip.map(x=>"a"+kpair(x)));
const mult=[];
for(const g of G){
 const eps=prod(g.s), fixed=axes.filter(i=>g.p[i]===i);
 const swap=i=>axes.some(j=>j!==i&&g.p[j]!==j)?-1:1;
 const ch=[
  fixed.reduce((x,j)=>x+g.s[j],0),fixed.reduce((x,j)=>x+swap(j)*g.s[j],0),
  eps*(fixed.length-1),
  fixed.reduce((x,i)=>x+eps*g.s[i],0),fixed.reduce((x,i)=>x+eps*g.s[i]*swap(i),0)
 ];
 const trace=(prefix)=>keys.filter(k=>k[0]===prefix).reduce((x,k)=>{const [v,s]=act(g,k);return x+(v===k?s:0)},0);
 ok(trace("r")===ch[0]+ch[1]);ok(trace("c")-trace("a")===ch[2]+ch[3]+ch[4]);
 mult.push(ch);
 for(const h of G)for(const u of keys){
  const [a,v]=act(g,u),[b,w]=act(h,a),[c,x]=act(compose(h,g),u);
  ok(b===c&&v*w===x);
 }
}
for(let i=0;i<5;i++)for(let j=0;j<5;j++)ok(mult.reduce((m,c)=>m+c[i]*c[j],0)===48*Number(i===j));
console.log(n+" exact Bloch-phase, group-action, trace and irrep orthogonality assertions");
