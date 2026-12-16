import assert from 'node:assert/strict';
let checks=0;const ok=x=>{assert.ok(x);checks++};
const perm=a=>a.length?a.flatMap((x,i)=>perm(a.filter((_,j)=>j!==i)).map(y=>[x,...y])):[[]];
const sign=p=>p.reduce((r,x,i)=>r*((p.slice(i+1).filter(y=>y<x).length%2)?-1:1),1);
const fx=(a,f)=>a.filter(x=>f(x)).length;
const id4=[0,1,2,3],G=perm(id4),pairs=id4.flatMap(x=>id4.filter(y=>y!==x).map(y=>[x,y]));
const match=[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]];
const sortM=m=>m.map(a=>[...a].sort().join("")).sort().join("/");
const matchKey=match.map(sortM);
for(const p of G){
 const fixed=fx(id4,i=>p[i]===i), f2=fx(id4,i=>p[p[i]]===i), sg=sign(p);
 const fixedPairs=fx(pairs,([i,j])=>p[i]===i&&p[j]===j), twistedPairs=fx(pairs,([i,j])=>p[i]===j&&p[j]===i);
 const matchp=match.map(m=>matchKey.indexOf(sortM(m.map(a=>a.map(x=>p[x])))));
 ok(matchp.every(x=>x>=0));ok(sign(matchp)===sg);
 const E=fx([0,1,2],i=>matchp[i]===i)-1;
 ok((fixedPairs+twistedPairs)/2-fixed===E);
 ok((fixedPairs-twistedPairs)/2===(fixed-1)*(1+sg));
 ok(((fixed-1)**2-(f2-1))/2===sg*(fixed-1));
 const a=[0,1,2],rect=a.flatMap(x=>a.filter(y=>y!==x).map(y=>[x,y]));
 const traceSix=fx(rect,([i,j])=>matchp[i]===i&&matchp[j]===j);
 ok(traceSix===1+sg+2*E);
}
const E=p=>match.filter(m=>sortM(m.map(a=>a.map(j=>p[j])))===sortM(m)).length-1;
const irreps=[()=>1,sign,E,p=>fx(id4,i=>p[i]===i)-1,p=>sign(p)*(fx(id4,i=>p[i]===i)-1)];
for(let i=0;i<5;i++)for(let j=0;j<5;j++)ok(G.reduce((s,p)=>s+irreps[i](p)*irreps[j](p),0)===24*Number(i===j));
const verts=Array.from({length:8},(_,i)=>i), adj=(u,v)=>[1,2,4].includes(u^v), cycles=new Map();
for(const start of verts){
 const go=(p)=>{if(p.length===6){if(adj(p.at(-1),start)){const ed=p.map((u,i)=>[u,p[(i+1)%6]].sort().join("")).sort().join("/");cycles.set(ed,p)}return}for(const v of verts)if(v>start&&!p.includes(v)&&adj(v,p.at(-1)))go([...p,v]);};go([start]);
}
ok(cycles.size===16);
let opposite=0,edges=0;
for(const p of cycles.values()){const [u,v]=verts.filter(x=>!p.includes(x));if((u^v)===7)opposite++;if(adj(u,v))edges++;}
ok(opposite===4&&edges===12);
const C=Array.from({length:4},(_,i)=>pairs.map(([a,b])=>Number(i===a||i===b)));
for(let i=0;i<4;i++)for(let j=0;j<4;j++)ok(C[i].reduce((s,x,a)=>s+x*C[j][a],0)===(i===j?6:2));
console.log(checks+' cycle, character and multiplicity assertions');
