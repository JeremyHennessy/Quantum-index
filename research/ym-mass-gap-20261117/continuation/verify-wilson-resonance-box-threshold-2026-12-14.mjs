// Exact finite controls for the geometry and the physical expanding channel.
// No numerical eigenvalues and no dependencies.
const ck=(ok,s)=>{if(!ok)throw Error(s)};
const pos=(x,L)=>(x%L+L)%L;
const vals=[0,1,2], axes=vals.map(i=>vals.map(j=>Number(i===j)));
const mv=(x,i,s=1)=>x.map((z,j)=>z+s*axes[i][j]), pkey=x=>x.join(",");
const ekey=(x,y)=>[pkey(x),pkey(y)].sort().join("|");
const sum=a=>a.reduce((u,v)=>u+v,0);
const norm1=x=>sum(x.map(Math.abs));
const cd=(a,b,L)=>Math.min(pos(a-b,L),pos(b-a,L));
const dist=(a,b,L)=>Math.max(...a.map((x,i)=>cd(x,b[i],L)));
const c=j=>j*(j+2);  // twice the kinetic energy
let grade=0;
for(let j=1;j<=24;j++)for(let s of [-1,1]){
 ck((c(j+s)-c(j)+9===0)===(j===4&&s===-1),"wrong one-edge resonance");
 grade++;
}
let layers=0;
for(const i of vals){
 const u=[0,0,0],v=mv(u,i);
 const around=(x,omit)=>vals.flatMap(j=>[-1,1].map(t=>mv(x,j,t))).filter(y=>pkey(y)!==pkey(omit));
 const A=around(u,v),B=around(v,u);
 for(const a of A)for(const b of B){
  ck(!A.some(z=>B.some(w=>pkey(z)===pkey(w))),"first layers share a vertex");
  ck((norm1(a.map((x,k)=>b[k]-x))===1)===(a[i]===0&&pkey(mv(a,i))===pkey(b)),"nontransverse neighbor channel");
  layers++;
 }
}
let labelLists=0, below33=0;
for(let n1=0;n1<=14;n1++)for(let n2=0;n2<=5;n2++)for(let n3=0;n3<=2;n3++)for(let n4=0;n4<=1;n4++){
 const n=[n1,n2,n3,n4],lab=sum(n.map((z,i)=>z*(i+1))),E=24+sum(n.map((z,i)=>z*c(i+1)));
 if(lab<12||lab%2||E>66)continue;labelLists++;
 if(E<66){ck(lab===12,"below 33 violates forced two-layer equality");below33++;}
}
let channels=0, minimizers=0,minK=Infinity;
const parts=[];
for(let a=0;a<=4;a++)for(let b=0;b<=4-a;b++)for(let d=0;d<=4-a-b;d++){
 const x=[a,b,d,4-a-b-d];if(!x.includes(0))continue;
 const K=(24+3*sum(x.map(c)))/2;
 channels++;parts.push({x,K});minK=Math.min(minK,K);
}
ck(minK===33,"sharp channel cost");
for(const p of parts)if(p.K===minK){ck(String(p.x.slice().sort())==="0,1,1,2","wrong minimizing fan");minimizers++}

const fan=new Map;
function add(x,y,j){if(fan.has(ekey(x,y)))throw Error("fan edges overlap");fan.set(ekey(x,y),j);}
const u=[0,0,0],v=[1,0,0];
const geom=[[[0,-1,0],2],[[0,0,-1],1],[[0,0,1],1]];
add(u,v,4);
for(const [a,j] of geom){const b=mv(a,0);add(u,a,j);add(a,b,j);add(b,v,j);}
const nxt=new Map(fan),a=[0,1,0],b=[1,1,0];nxt.set(ekey(u,v),3);
for(const [x,y] of [[u,a],[a,b],[b,v]]){
 ck(!nxt.has(ekey(x,y)),"fourth route already occupied");nxt.set(ekey(x,y),1);
}
function inv(labels){
 let w=new Map([[0,1]]);
 for(const j of labels){const n=new Map;for(const [k,b] of w)for(let s=Math.abs(k-j);s<=k+j;s+=2)n.set(s,(n.get(s)||0)+b);w=n}
 return w.get(0)||0;
}
function vertices(F){
 const m=new Map;
 for(const [e,j]of F)for(const v of e.split("|"))m.set(v,[...(m.get(v)||[]),j]);
 return m;
}
function kin(F){return sum([...F.values()].map(c))/2;}
function box(F){
 const p=[...vertices(F).keys()].map(k=>k.split(",").map(Number));
 return [vals.map(i=>Math.min(...p.map(x=>x[i]))),vals.map(i=>Math.max(...p.map(x=>x[i])))];
}
ck(kin(fan)===33&&kin(nxt)===33,"fan does not stay at the true kinetic energy");
ck([...vertices(fan).values()].every(x=>inv(x)>0)&&[...vertices(nxt).values()].every(x=>inv(x)>0),"fan fails Gauss");
ck(box(fan)[1][1]===0&&box(nxt)[1][1]===1,"fan fails actual box expansion");

// Independent Clebsch-Gordan check via the polynomial-slot Casimir.
const z=n=>Array.from({length:n},()=>Array(n).fill(0));
const addM=(a,b)=>a.map((r,i)=>r.map((v,j)=>v+b[i][j]));
const sc=(a,s)=>a.map(r=>r.map(v=>s*v));
const mm=(a,b)=>a.map((r,i)=>r.map((_,j)=>sum(a[i].map((v,k)=>v*b[k][j]))));
const eq=(a,b)=>String(a)===String(b);
const id=z(10),H=z(10),E=z(10),F=z(10);
for(let i=0;i<=4;i++)for(let j=0;j<=1;j++){
 const k=2*i+j;id[k][k]=1;H[k][k]=5-2*i-2*j;
 if(i)E[k-2][k]=i;if(j)E[k-1][k]=j;
 if(i<4)F[k+2][k]=4-i;if(j<1)F[k+1][k]=1-j;
}
const CAS=addM(mm(H,H),sc(addM(mm(E,F),mm(F,E)),2));
const N=addM(sc(id,35),sc(CAS,-1));
ck(eq(mm(N,N),sc(N,20)),"lower projector not idempotent");
ck(eq(mm(CAS,N),sc(N,15)),"lower projection not on V3");
ck(eq(mm(CAS,addM(sc(id,20),sc(N,-1))),sc(addM(sc(id,20),sc(N,-1)),35)),"upper projection not on V5");
const tr=sum(N.map((r,i)=>r[i]));
ck(tr===80&&tr/(20*10*4)===.1,"wrong normalized plaquette norm");

// Torus lifting check: all two-side geometries, including seams, stay in
// the same lifted plaquette corner box. The separated-box lemma itself is analytic.
let plaquetteMasks=0,separatedMoves=0;
for(const L of [86,88,120])for(const x0 of [0,1,L-2,L-1])for(const x1 of [0,1,L-2,L-1])for(const x2 of [0,3,L-1])for(const [i,j]of [[0,1],[0,2],[1,2]]){
 const x=[x0,x1,x2],y=mv(x,i),v=mv(x,j),q=mv(y,j),all=[x,y,v,q],ed=[[x,y],[y,q],[q,v],[v,x]];
 for(let a=0;a<4;a++)for(let b=a+1;b<4;b++){
  const used=[...ed[a],...ed[b]];
  for(const i of vals){
   ck(Math.min(...used.map(p=>p[i]))===Math.min(...all.map(p=>p[i]))&&Math.max(...used.map(p=>p[i]))===Math.max(...all.map(p=>p[i])),"two sides fail to span the corner box");
  }
  ck(used.every(a=>used.every(b=>dist(a,b,L)<=1)),"shared-face endpoints allow distant boxes");
  plaquetteMasks++;
 }
}
console.log(JSON.stringify({oneEdgeFusionChecks:grade,neighborPairChecks:layers,below33LabelLists:below33,allLowLabelLists:labelLists,threeOrFewerTransverseChannels:channels,exactMinimizers:minimizers,firstExpandingEnergy:minK,fanEnergyBefore:kin(fan),fanEnergyAfter:kin(nxt),lowerFusionRank:tr/20,physicalWilsonEdgeWeightSquared:"1/10",periodicCornerMasks:plaquetteMasks}));
