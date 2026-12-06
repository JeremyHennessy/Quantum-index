// Exact fixture: original four-edge prerequisite, followed by two separately scoped checks.
const pairs=a=>a.flatMap((i,k)=>a.slice(k+1).map(j=>[i,j]));
const triples=a=>a.flatMap((i,k)=>pairs(a.slice(k+1)).map(([j,l])=>[i,j,l]));
const all=[0,1,2,3,4,5], slots=pairs(all), find=(i,j)=>slots.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const cuts=[...slots,...triples(all).filter(row=>row[0]===0)];
const n=8,K=2,D=369;
const B=64, akeys=[1,B,B*B,0,0,0];
const diagrams=[];
function gen(i,stack,exps,levels){
 if(i===6){if(!stack.length)diagrams.push([exps,levels]);return;}
 for(let r=0;r<=Math.min(n,stack.length);r++){
  const L=stack.length-r;
  if(L+n-r>(5-i)*n)continue;
  const e=[...exps], ss=stack.slice(0,L);
  for(const j of stack.slice(L))e[find(i,j)]++;
  for(let j=0;j<n-r;j++)ss.push(i);
  gen(i+1,ss,e,[...levels,ss.length]);
 }
}
gen(0,[],slots.map(()=>0),[]);
if(diagrams.length!==D)throw Error('ambient basis');
function poly(e){
 let P=new Map([[0,1n]]);
 for(let k=0;k<e.length;k++){let [i,j]=slots[k]; if(j===5)continue;
  for(let m=0;m<e[k];m++){const Q=new Map;
   const add=(h,a)=>Q.set(h,(Q.get(h)||0n)+a);
   for(const [h,a] of P){if(j!==4)add(h+akeys[j],a);add(h+akeys[i],-a);}
   P=new Map([...Q].filter(x=>x[1]));
  }
 }
 return P;
}
const abs=x=>x<0n?-x:x, gcd=(a,b)=>{a=abs(a);b=abs(b);while(b)[a,b]=[b,a%b];return a;};
const prim=v=>{let g=0n;for(const a of v.values()){g=gcd(g,a);if(g===1n)break;}if(g>1n)for(const [h,a] of v)v.set(h,a/g);};

function cols(list){
 const map=new Map;
 for(const a of list){
  const ord=[...a,...all.filter(x=>!a.includes(x))];
  for(const [e,l] of diagrams)if(l[a.length-1]<=K){
   const v=slots.map(()=>0);
   for(let i=0;i<slots.length;i++)v[find(ord[slots[i][0]],ord[slots[i][1]])]=e[i];
   map.set(v.join(),v);
  }
 }
 return [...map.values()];
}
function add(v,k,value){const t=(v.get(k)||0n)+value;if(t)v.set(k,t);else v.delete(k);}
function flatten(rows){
 const piv=new Map;
 for(const {v:src,tags} of rows){
  const v=new Map(src);
  if(tags)for(const [k,c] of tags)v.set(-k-1,c);
  while(true){
   const pos=[...v.keys()].filter(k=>k>=0);
   if(!pos.length){if(tags) kernel.push(new Map([...v].map(([k,c])=>[-k-1,c])));break;}
   const h=Math.min(...pos),a=v.get(h),u=piv.get(h);
   if(!u){prim(v);piv.set(h,v);break;}
   const b=u.get(h),g=gcd(a,b);
   for(const [k,c] of v)v.set(k,c*(b/g));
   for(const [k,d] of u)add(v,k,-d*(a/g));
   prim(v);
  }
 }
 return piv.size;
}
const require=x=>{if(!x)throw Error("assert");};
let kernel=[];
const T=cols(cuts.slice(15)),F=cols([[0,1],[0,2],[1,2]]), P=cols(slots);
const wrap=a=>a.map(e=>({v:poly(e)}));
require(T.length===100&&F.length===99&&P.length===443);
require(flatten(wrap(F))===99);
require(flatten([...wrap(T),...F.map((e,i)=>({v:poly(e),tags:[[i,1n]]}))])===197);
require(kernel.length===2&&kernel.every(v=>v.size));
const orbit=[];
for(const X of triples(all)){
 const g=[...X,...all.filter(i=>!X.includes(i))];
 for(const kw of kernel){
  const p=new Map, expr=[];
  for(const [i,c] of kw){
   const e=F[i],r=Array(15).fill(0);let coef=c;
   for(const [j,[a,b]] of slots.entries()){
    r[find(g[a],g[b])]=e[j];
    if(g[a]>g[b]&&e[j]%2)coef=-coef;
   }
   expr.push([r,coef]);
   for(const [k,v] of poly(r))add(p,k,coef*v);
  }
  orbit.push({v:p,expr});
 }
}
require(flatten(orbit)===40);
require(flatten([...wrap(T),...orbit])===100);
require(flatten(wrap(P))===295);
require(flatten([...wrap(T),...wrap(P)])===335);
let seed=91843;
const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%1009;};
const points=Array.from({length:83},()=>all.map(()=>[rand(),rand()]));
const dense=orbit.map(o=>points.map(point=>{
  let s=0;
  for(const [e,c] of o.expr){
   let x=Number(c%1009n);
   for(const [j,[a,b]] of slots.entries()){
    const d=(point[a][0]*point[b][1]-point[a][1]*point[b][0])%1009;
    for(let k=0;k<e[j];k++)x=x*d%1009;
   }
   s=(s+x)%1009;
  }
  return (s+1009)%1009;
}));
let Dm=new Map;
for(const r of dense){
 for(let i=0;i<r.length;i++)if(r[i]){
  if(!Dm.has(i)){let z=1;while(z*r[i]%1009!==1)z++; for(let j=i;j<r.length;j++)r[j]=r[j]*z%1009; Dm.set(i,r);break;}
  const x=r[i],p=Dm.get(i);
  for(let j=i;j<r.length;j++)r[j]=((r[j]-x*p[j])%1009+1009)%1009;
 }
}
require(Dm.size===40);
console.log({exactTriangleOrbitRank:40,independentEvaluationRank:Dm.size,exactPair:295,exactTriple:100,exactTotal:335,mixed:60,residual:20});

function choose(a,k){return k===0?[[]]:a.flatMap((x,i)=>choose(a.slice(i+1),k-1).map(y=>[x,...y]));}
function perms(a){return a.length?a.flatMap(x=>perms(a.filter(y=>x!==y)).map(z=>[x,...z])):[[]];}
const vertexActions=perms(all).map(g=>slots.map(([i,j])=>find(g[i],g[j])));
const classKey=e=>Math.min(...vertexActions.map(g=>e.reduce((s,j)=>s+(1<<g[j]),0)));
const by=new Map();
for(const e of choose(slots.map((_,i)=>i),4)){const k=classKey(e);if(!by.has(k))by.set(k,[]);by.get(k).push(e);}
const scan=[];
for(const type of by.values()){
 const indices=type[0], E=indices.map(i=>slots[i]);
 const U=wrap(cols(E));
 const pure=flatten(U), tri=flatten([...U,...orbit]), total=flatten([...U,...wrap(T)]);
 const intersection=pure+100-total, explained=pure+40-tri; 
 require(intersection>=explained&&explained>=0);
 scan.push({E,orbitSize:type.length,pure,tri,total,intersection,explained,new:intersection-explained});
}
require(scan.reduce((a,x)=>a+x.orbitSize,0)===1365);
console.log(scan);
const S=cols([[0,1],[0,2],[0,3],[0,4]]);
kernel=[];
require(flatten([...wrap(T),...S.map((e,i)=>({v:poly(e),tags:[[i,1n]]}))])===231 && kernel.length===1);
const starOrbit=[];
const starWitness=kernel[0];
for(const center of all)for(const omit of all.filter(i=>i!==center)){
 const g=[center,...all.filter(i=>i!==center&&i!==omit),omit];
 const p=new Map, expr=[];
 for(const [i,c] of starWitness){
  const e=S[i],r=Array(15).fill(0);let coef=c;
  for(const [j,[a,b]] of slots.entries()){
   r[find(g[a],g[b])]=e[j];
   if(g[a]>g[b]&&e[j]%2)coef=-coef;
  }
  expr.push([r,coef]);
  for(const [k,v] of poly(r))add(p,k,coef*v);
 }
 starOrbit.push({v:p,expr});
}
const starRank=flatten(starOrbit), starPlusTriRank=flatten([...orbit,...starOrbit]);
require(flatten([...wrap(T),...starOrbit])===100);
console.log({starRank,starPlusTriRank,new:starPlusTriRank-40});

const original=starOrbit[4];
function act(expr,g){
 const p=new Map;
 for(const [e,c] of expr){
  const r=Array(15).fill(0); let coef=c;
  for(const [j,[a,b]] of slots.entries()){
   r[find(g[a],g[b])]=e[j];
   if(g[a]>g[b]&&e[j]%2)coef=-coef;
  }
  for(const [k,v] of poly(r))add(p,k,coef*v);
 }
 return p;
}
function same(a,b,sgn){return a.size===b.size&&[...a].every(([k,v])=>b.get(k)===sgn*v);}
for(let i=1;i<=3;i++){const g=[...all];[g[i],g[i+1]]=[g[i+1],g[i]];require(same(act(original.expr,g),original.v,-1n));}
const rankDense=os=>{
 const basis=new Map;
 for(const o of os){
  const row=points.map(point=>{
   let sum=0;
   for(const [e,c] of o.expr){
    let x=Number(c%1009n);
    for(const [j,[a,b]] of slots.entries()){
     const d=(point[a][0]*point[b][1]-point[a][1]*point[b][0])%1009;
     for(let k=0;k<e[j];k++)x=x*d%1009;
    }
    sum=(sum+x)%1009;
   }
   return (sum+1009)%1009;
  });
  for(let i=0;i<row.length;i++)if(row[i]){
   const b=basis.get(i);
   if(!b){let z=1;while(z*row[i]%1009!==1)z++;for(let j=i;j<row.length;j++)row[j]=row[j]*z%1009;basis.set(i,row);break;}
   const c=row[i];for(let j=i;j<row.length;j++)row[j]=((row[j]-c*b[j])%1009+1009)%1009;
  }
 }
 return basis.size;
};
let denseStar=rankDense(starOrbit),denseJoint=rankDense([...orbit,...starOrbit]);
require(denseStar===5&&denseJoint===45);
console.log({leafTranspositionsVerified:3,denseStar,denseJoint});

{

require(starPlusTriRank===45);
const low=[...orbit,...starOrbit], wt=wrap(T), polyCache=new Map;
function cachedCols(e){return cols(e).map(v=>{const key=v.join();if(!polyCache.has(key))polyCache.set(key,{v:poly(v)});return polyCache.get(key);});}
const rows=[];
for(const k of [5,6,7,8]){
 const unseen=new Set(choose(slots.map((_,i)=>i),k).map(f=>f.reduce((m,i)=>m|(1<<i),0)));
 while(unseen.size){
  const mask=unseen.values().next().value, inds=slots.map((_,i)=>i).filter(i=>mask&(1<<i));
  const images=new Set(vertexActions.map(g=>inds.reduce((m,i)=>m|(1<<g[i]),0)));
  for(const y of images)unseen.delete(y);
  const E=inds.map(i=>slots[i]), U=cachedCols(E);
  const l=flatten([...U,...low]), w=flatten([...U,...wt]), inc=55+l-w;
  const clique=choose(all,4).some(v=>pairs(v).every(([a,b])=>mask&(1<<find(a,b))));
  require(inc===Number(clique));
  rows.push({k,inds,orbit:images.size,l,w,inc,clique});
 }
}
const counts=[5,6,7,8].map(k=>{const a=rows.filter(r=>r.k===k);return [a.length,a.reduce((s,r)=>s+r.orbit,0),a.filter(r=>r.inc).length]});
require(JSON.stringify(counts)===JSON.stringify([[15,3003,0],[21,5005,1],[24,6435,2],[24,6435,4]]));
const E=slots.filter(([a,b])=>[0,4,5].includes(a)!==[0,4,5].includes(b));
const U=cachedCols(E), k33=[flatten([...U,...low]),flatten([...U,...wt])];
require(k33[0]===255&&k33[1]===309);
console.log(JSON.stringify({counts,rows,k33}));
}
{

const low=[...orbit,...starOrbit]; const wt=wrap(T);
function testStabilizer(es,swaps){
 kernel=[];const C=cols(es);
 flatten([...wt,...C.map((e,i)=>({v:poly(e),tags:[[i,1n]]}))]);
 let wit;for(const rel of kernel){
  const expr=[...rel].map(([i,v])=>[C[i],v]);const v=new Map;
  for(const [e,c] of expr)for(const [k,f] of poly(e))add(v,k,c*f);
  if(flatten([...low,{v}])===46){wit={expr,v};break;}
 }
 require(wit);
 const signs=[];
 for(const [a,b] of swaps){const g=[...all];[g[a],g[b]]=[g[b],g[a]];const v=act(wit.expr,g),signsPassed=[];
  for(const c of [-1n,1n]){const v1=new Map(v);for(const [k,f] of wit.v)add(v1,k,-c*f);if(flatten([...low,{v:v1}])===45)signsPassed.push(Number(c));}
  require(signsPassed.length===1&& signsPassed[0]===-1);signs.push(signsPassed[0]);}
 return {relations:kernel.length,signs};
}
const k4=testStabilizer(pairs([0,1,2,3]),[[0,1],[1,2],[2,3]]);
const k33=testStabilizer(slots.filter(([a,b])=>[0,4,5].includes(a)!==[0,4,5].includes(b)),[[0,4],[4,5],[1,2],[2,3]]);
console.log(JSON.stringify({k4,k33}));
}
