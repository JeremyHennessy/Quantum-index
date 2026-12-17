const E=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5],[2,3],[2,4],[0,1]], n=11,q=1,d=1,e=1,D=[11,11,13,11,11,13];
const ck=(t,m)=>{if(!t)throw Error(m)};
const bits=m=>E.flatMap((x,i)=>m>>i&1?[i]:[]);
const edges=m=>bits(m).map(i=>E[i]);
const ct=m=>bits(m).length;
const mats=[...Array(2048).keys()].filter(m=>new Set(edges(m).flat()).size===2*ct(m));
ck([0,1,2,3].map(k=>mats.filter(m=>ct(m)===k).length).join()==="1,11,22,4","matching count");
const perm=g=>[g&1?1:0,g&1?0:1,2,g&2?4:3,g&2?3:4,5];
function action(m,g){const p=perm(g);return bits(m).reduce((v,i)=>{let [a,b]=E[i].map(j=>p[j]).sort((a,b)=>a-b);const k=E.findIndex(([x,y])=>x===a&&y===b);ck(k>=0,"edge");return v|(1<<k)},0)}
function dimCG(R){let r=[1];for(const d of R){const s=[];for(let j=0;j<r.length;j++)if(r[j])for(let k=Math.abs(j-d);k<=j+d;k+=2)s[k]=(s[k]||0)+r[j];r=s;}return r[0]||0}
function trace(m,g){let R=D.slice(),sign=1,p=perm(g);for(const i of bits(m)){const [x,y]=E[i],P=n-q+(x===2||y===2?d:x===5||y===5?e:0);R[x]-=P;R[y]-=P;if(p[x]>p[y]&&(P&1))sign=-sign;}
 const vis=new Set();let a=new Map([[0,1]]);
 for(let i=0;i<6;i++)if(!vis.has(i)){let L=0;for(let j=i;!vis.has(j);j=p[j]){ck(R[i]===R[j],"cycle degree");vis.add(j);L++}
   const b=new Map();for(const [t,c] of a)for(let k=-R[i];k<=R[i];k+=2)b.set(t+L*k,(b.get(t+L*k)||0)+c);
   a=b;
 }
 const v=sign*((a.get(0)||0)-(a.get(2)||0));if(!g)ck(v===dimCG(R),"CG check");return v;
}
let links=0,refusals=0;const W=new Map;
for(const g of [0,1,2,3]){
 const fixed=mats.filter(m=>action(m,g)===m).sort((a,b)=>ct(b)-ct(a));const w=new Map();
 for(const m of fixed){w.set(m,trace(m,g)-fixed.filter(s=>s!==m&&(m&s)===m).reduce((v,s)=>v+w.get(s),0));}
 for(const m of fixed)ck(trace(m,g)===fixed.filter(s=>(m&s)===m).reduce((v,s)=>v+w.get(s),0),"trace reconstruction");
 W.set(g,w);
}
const core=1<<10,ab=1<<8,ac=1<<9,critical=core|ab|ac;const center=[0,1,2,3].map(g=>W.get(g).get(core));
const chord=[0,1].map(g=>W.get(g).get(ab));
const centerPP=center.reduce((v,z)=>v+z,0)/4,chordP=(chord[0]+chord[1])/2;
ck(centerPP>0&&chordP>0,"available equivariant slots");
for(let J=0;J<2048;J++){
 const d=Array(4).fill(0);for(const M of mats)if((M&J)===M)d[ct(M)]+=trace(M,0);
 const clean=mats.filter(m=>(m&J)!==0).reduce((a,m)=>a+W.get(0).get(m),0);
 ck(clean===d[1]-d[2]+d[3],"clean inclusion exclusion");
 // Literal replacement vectors are (1,1), (1,0), (0,1); all pairs independent.
 const selected=[core,ab,ac].filter(k=>J&k);
 const vv=selected.map(j=>j===core?[1,1]:j===ab?[1,0]:[0,1]);
 const r=vv.length<2?vv.length:vv.some(([a,b],i)=>vv.slice(i+1).some(([c,d])=>a*d-b*c!==0))?2:1;
 const rank=clean-selected.length+r;
 ck(clean-rank===Number((J&critical)===critical),"planted homology");
 if(clean!==rank)refusals++;
 // Every selected two-edge overlap (the entire local link input) is unchanged.
 for(const M of mats)if(ct(M)>=2&&(J&M)===M){const retained=mats.filter(N=>(N&M)===M).reduce((z,N)=>z+W.get(0).get(N),0);
   // In the replacement plane the intersection of two distinct slot lines is zero,
   // and unmarked ranges have zero plane component.
   const labels=bits(M).map(i=>1<<i), independentlyZero=labels.some(k=>![core,ab,ac].includes(k))||labels[0]!==labels[1];
   ck(independentlyZero&&retained===trace(M,0),"preserved overlap");links++}
}
ck(refusals===256,"exact bad-subfamily count");
console.log({mats:mats.length,center,chord,centerPP,chordP,links,allSubsets:2048,plantedDefects:refusals,cleanSurvivors:W.get(0).get(0)});
