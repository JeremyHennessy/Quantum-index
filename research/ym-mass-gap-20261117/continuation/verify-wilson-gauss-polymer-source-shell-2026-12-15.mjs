// Exact symbolic Gauss/heat polymer grouping audit on a finite Z2 control.
// This tests the trace factorization and perturbation indexing, not SU(2) cluster constants.
const edges=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,2],[5,6],[6,7],[7,5]];
const E=edges.length,T=7,all=(1<<E)-1,base=2n**BigInt(T);
const gates=[
 {t:0,s:7,flip:7},{t:1,s:56,flip:56},{t:2,s:448,flip:448},
 {t:3,s:7,flip:7},{t:4,s:56,flip:56},{t:5,s:448,flip:448},
 {t:6,s:1,flip:0,sign:true}
];
const ok=(v,s)=>{if(!v)throw new Error(s);};
const nbit=x=>{let n=0;for(;x;x&=x-1)n++;return n;};
const vertices=x=>edges.reduce((b,[u,v],j)=>x>>j&1?b|1<<u|1<<v:b,0);
const gauss=x=>edges.reduce((b,[u,v],j)=>x>>j&1?b^(1<<u)^(1<<v):b,0)===0;
function run(mask,terms,start){
 let x=start,weight=1n;
 for(let t=0;t<T;t++){
  weight*=2n**BigInt(nbit(mask&~x));
  for(const g of terms)if(g.t===t){if(g.sign&&(x&g.s))weight=-weight;x^=g.flip;}
 }
 return x===start?weight:0n;
}
function components(items){
 let groups=[];
 for(const a of items){
  const v=vertices(a.s);let g=[a],cover=v,remain=[];
  for(const old of groups){if(old.v&cover){g=g.concat(old.g);cover|=old.v;}else remain.push(old);}
  remain.push({g,v:cover});groups=remain;
 }
 return groups;
}
let termsChecked=0,multi=0,signed=0,sums=0;
for(let b=0;b<(1<<gates.length);b++){
 const active=gates.filter((_,i)=>b>>i&1), a=active.reduce((q,g)=>q|g.s,0), inactive=all^a;
 let direct=0n,packed=0n;
 const byGhost=new Map();
 for(let x=0;x<=all;x++)if(gauss(x)){
  const w=run(all,active,x);direct+=w;const h=x&inactive;
  byGhost.set(h,(byGhost.get(h)??0n)+w);
 }
 for(let h=inactive;;h=(h-1)&inactive){
  const ghost=edges.flatMap((_,i)=>h>>i&1?[{s:1<<i,ghost:true}]:[]);
  const comps=components([...active,...ghost]);if(comps.length>1)multi++;
  let total=base**BigInt(E-nbit(a|h));
  for(const {g} of comps){
   const c=g.reduce((m,z)=>m|z.s,0), keep=g.filter(z=>!z.ghost), gh=g.filter(z=>z.ghost).reduce((m,z)=>m|z.s,0);
   let w=0n;for(let x=c;;x=(x-1)&c){
    if((x&gh)===gh&&gauss(x))w+=run(c,keep,x);
    if(x===0)break;
   }
   total*=w;
  }
  ok(total===(byGhost.get(h)??0n),"ghost-level mismatch");if(total<0n)signed++;
  packed+=total;termsChecked++;if(h===0)break;
 }
 ok(packed===direct,"exact projected trace reconstruction");sums++;
}
const ghosts=[0,1,2].map(i=>({s:1<<i,ghost:true}));
ok(gauss(7)&&ghosts.every(e=>!gauss(e.s)),"edge-only components lose cycle");
ok(components(ghosts).length===1,"vertex-overlap cycle retained");
const distinct=[...gates].filter(g=>g.t===0||g.t===3), adjacent=distinct.map(g=>g.t===3?{...g,t:1}:g);
const projected=terms=>Array.from({length:1<<E},(_,i)=>i).filter(gauss).reduce((a,x)=>a+run(all,terms,x),0n);
ok(projected(distinct)!==projected(adjacent),"do not collapse real heat positions");
console.log(JSON.stringify({exact_selected_traces:sums,ghost_terms:termsChecked,disconnected_terms:multi,signed_terms:signed,controls:["edge-only factorization loses a live Gauss cycle","same plaquette at different times is not interchangeable"]}));
// Check a mesh of power-law windows eta=g^a and the crossover g^5.
let powerIntervals=0;
for(let j=10;j<=50;j++){const a=j/10;
 ok(14-2*a>=4&&2+4*a>=4&&12>=4&&12+2*a>=4,"paired-window amplitude factor");
 powerIntervals++;
}
console.log(JSON.stringify({powerIntervals,firstWindow:"g^5 <= eta <= g",floor:"generic W variance, no claim of decay faster than B*eta"}));
