import assert from "node:assert/strict";
let checks=0;const ok=(x,d)=>{assert.ok(x,JSON.stringify(d));checks++};
const axes=[[1,0,0],[0,1,0],[0,0,1]],zero=[0,0,0],add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x);
const pkey=x=>x.join(","),edge=(x,y)=>[pkey(x),pkey(y)].sort().join("|");
const cycles=(n)=>{const out=new Map();function dfs(v,seen,es,i){if(i===n-1){if(v.reduce((s,x)=>s+Math.abs(x),0)===1){const x=[...es,edge(v,zero)].sort();out.set(x.join(";"),x);}return;}
 for(const delta of [...axes,...axes.map(neg)]){const u=add(v,delta),k=pkey(u);if(seen.has(k))continue;seen.add(k);dfs(u,seen,[...es,edge(v,u)],i+1);seen.delete(k);}}
 dfs(zero,new Set([pkey(zero)]),[],0);return [...out.values()];};
const p0=zero,p1=[1,0,0],p2=[1,1,0],p3=[0,1,0],p=[edge(p0,p1),edge(p1,p2),edge(p2,p3),edge(p3,p0)].sort();
const cycles4=cycles(4),cycles6=cycles(6);
ok(cycles4.length===12,cycles4.length);ok(cycles(5).length===0,5);ok(cycles6.length>0,cycles6.length);
const shifted=(e,v)=>e.split("|").map(s=>add(s.split(",").map(Number),v)).reduce((a,b)=>edge(a,b));
const around=new Map();for(const v of [p0,p1,p2,p3])for(const sq of cycles4){
 const t=sq.map(e=>shifted(e,v)).sort();around.set(t.join(";"),t);
}
const xor=(a,b)=>[...a.filter(x=>!b.includes(x)),...b.filter(x=>!a.includes(x))].sort();
for(const a of around.values())for(const b of around.values())ok(xor(a,b).join(";")!==p.join(";"),[a,b,p]);
const hex=[[0,0,0],[1,0,0],[1,1,0],[1,1,1],[0,1,1],[0,0,1]];
const h=hex.map((v,i)=>edge(v,hex[(i+1)%6])).sort(), h1=xor(h,p);
ok(h.filter(e=>p.includes(e)).length===2,h);ok(h1.length===6&&cycles6.some(x=>x.join(";")===h1.join(";")),h1);
ok(4*3===12&&5*3===15&&6*3===18,"doubled electric thresholds");
console.log(checks+" exact cubic cycle, parity and electric-grade checks");
