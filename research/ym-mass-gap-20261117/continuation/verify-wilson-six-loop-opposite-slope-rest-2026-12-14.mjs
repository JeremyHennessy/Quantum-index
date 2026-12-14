// Node: node verify-wilson-six-loop-opposite-slope-rest-2026-12-14.mjs
const ok=(v,s)=>{if(!v)throw Error(s)};
const vertices=[];for(let x=0;x<=2;x++)for(let y=0;y<=1;y++)for(let z=0;z<=1;z++)vertices.push([x,y,z]);
const adj=vertices.map((v,i)=>vertices.flatMap((w,j)=>v.reduce((n,x,k)=>n+Math.abs(x-w[k]),0)===1?[j]:[]));
const ed=[]; for(let i=0;i<adj.length;i++) for(const j of adj[i])if(j>i)ed.push([i,j]);
const bit=(i,j)=>1<<ed.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const pop=v=>{let n=0;for(;v;v&=v-1)n++;return n};
const step=(walk,m,list)=>{
  if(walk.length===6){if(adj[walk[5]].includes(walk[0]))list.add(m|bit(walk[0],walk[5]));return}
  for(const j of adj[walk.at(-1)])if(j>walk[0]&&!walk.includes(j))step([...walk,j],m|bit(walk.at(-1),j),list)
};
const allLoops=new Set();vertices.forEach((_,i)=>step([i],0,allLoops));
const edges=m=>ed.filter((_,j)=>m&(1<<j)), sites=m=>new Set(edges(m).flat());
const face=[];
for(let i=0;i<vertices.length;i++)for(let ax=0;ax<3;ax++)for(let ay=ax+1;ay<3;ay++){
  const j=adj[i].find(j=>vertices[j][ax]===vertices[i][ax]+1&&vertices[j].every((x,k)=>k===ax||x===vertices[i][k]));
  const k=adj[i].find(j=>vertices[j][ay]===vertices[i][ay]+1&&vertices[j].every((x,k)=>k===ay||x===vertices[i][k]));
  if(j===undefined||k===undefined)continue;
  const l=adj[j].find(l=>adj[k].includes(l)&&l!==i);
  face.push(bit(i,j)|bit(i,k)|bit(j,l)|bit(k,l));
}
ok(face.length===11,'actual adjacent-cube faces');
const cs=[0,1].map(x=>[...allLoops].filter(m=>[...sites(m)].every(i=>vertices[i][0]>=x&&vertices[i][0]<=x+1)));
const isB=(m,x)=>{
 const minus=vertices.flatMap((p,i)=>p[0]>=x&&p[0]<=x+1&&!sites(m).has(i)?[i]:[]);
 return adj[minus[0]].includes(minus[1]);
};
for(let x=0;x<=1;x++){
  const loops=cs[x], h=loops.filter(m=>!isB(m,x)),b=loops.filter(m=>isB(m,x));
  ok(h.length===4&&b.length===12,'antipodal/adjacent omissions');
  const C=h.map(a=>b.map(c=>+face.includes(a^c)));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)ok(C[i].reduce((s,c,k)=>s+c*C[j][k],0)===(i===j?6:2),'exact bipartite gram');
}
let pairCount=0,eight=0,ten=0;
for(const L of cs[0])for(const R of cs[1]){
 const pairs=face.flatMap((p,i)=>face.slice(i+1).flatMap(q=>(L^R)===(p^q)?[[p,q]]:[]));
 if(!pairs.length)continue;
 ok(pairs.length===1&&isB(L,0)&&isB(R,1),'opposite-slope witnesses touch only chairs');
 let [p,q]=pairs[0];if(pop(L^p)!==4)[p,q]=[q,p];
 ok(pop(L^p)===4&&(L^p)===(R^q),'common square channel');
 ok((L&p&R&q)===0&&(L&q&R&p)===0,'no surviving shared adjoint links in either ordered product');
 let k=pop(L^q);ok((L^q)===(R^p)&&[8,10].includes(k),'other channel');
 if(k===8)eight++;else ten++;
 pairCount++;
}
ok(pairCount===16&&eight===12&&ten===4,'exact ordered channel counts');
// Ordered time-continuum energies: 6,12,15 relative to cluster 9.
const surviving=1/16*(1/(9-6)+1/(9-15));
ok(surviving===1/96&&1/(9-6)+1/(9-12)===0,'resolvent cancellation');
ok(Math.abs(ten*surviving*(-1/24)+1/576)<1e-15,'opposite slope coefficient');
// Degree-two-in-each-argument cubature for the reduced ten-link Haar contraction.
const signedAxes=Array.from({length:8},(_,i)=>Array.from({length:4},(_,k)=>(i>>1)===k?(i%2?-1:1):0));
const chi=(a,b)=>2*a.reduce((s,x,k)=>s+x*b[k],0);
let sum=0;
for(const A of signedAxes)for(const B of signedAxes)for(const C of signedAxes)for(const E of signedAxes)
  sum+=chi(A,B)*chi(C,E)*chi(A,C)*chi(B,E);
ok(sum===1024&&sum/4096/4===1/16,'independent ten-channel Haar overlap');
const spatial=[];
for(const L of [8,10,12,20]) {
 let s=0,ss=0;
 for(let x=0;x<L;x++)for(let y=0;y<L;y++)for(let z=0;z<L;z++){
  const c=Math.cos(2*Math.PI*x/L)+Math.cos(2*Math.PI*y/L)+Math.cos(2*Math.PI*z/L); s+=c;ss+=c*c;
 }
 ok(Math.abs(s/L**3)<1e-12&&Math.abs(ss/L**3-1.5)<1e-12,'nonzero harmonic cannot be canceled by onsite constant');
 spatial.push(L**3);
}
console.log(JSON.stringify({status:'PASS',screenedPairs:256,pairCount,eight,ten,exactHaarTuples:4096,spatial}));
