// Exact necessary label graph for P_33 F P_33. No recoupling signs assumed.
const ck=(b,s)=>{if(!b)throw Error(s)};
const i3=[0,1,2], dirs=i3.map(i=>i3.map(j=>Number(i===j)));
const plus=(a,b)=>a.map((v,i)=>v+b[i]), step=(a,d,e=1)=>a.map((v,i)=>v+e*dirs[d][i]), key=x=>x.join(",");
const u=[0,0,0],v=[1,0,0];
const c=j=>j*(j+2),ek=(p,d)=>key(p)+":"+d;
function edge(a,b){const d=a.findIndex((v,i)=>v!==b[i]);ck(d>=0&&Math.abs(a[d]-b[d])===1,"not adjacent");return ek(a[d]<b[d]?a:b,d);}
function parse(e){let [p,d]=e.split(":");return [p.split(",").map(Number),Number(d)];}
function face(p,i,j){return [ek(p,i),ek(p,j),ek(step(p,j),i),ek(step(p,i),j)];}
function allFaces(S){
 const out=new Map;
 for(const e of S.keys()){
  const [a,i]=parse(e);
  for(const j of i3)if(j!==i)for(const p of [a,step(a,j,-1)]){
   const q=face(p,Math.min(i,j),Math.max(i,j));out.set(key(p)+":"+Math.min(i,j)+Math.max(i,j),q);
  }
 }
 return out;
}
function validAt(S,p){
 const a=i3.flatMap(i=>[S.get(ek(p,i))||0,S.get(ek(step(p,i,-1),i))||0]),s=a.reduce((a,b)=>a+b,0);
 return s%2===0&&Math.max(...a)*2<=s;
}
function bounds(S){const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];for(const x of S.keys()){const [p,d]=parse(x);for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],p[j]);hi[j]=Math.max(hi[j],p[j]+Number(j===d));}}return {lo,hi};}
function canon(S){
 const {lo,hi}=bounds(S),arr=[...S].map(([e,j])=>{const [p,d]=parse(e);return ek(p.map((v,k)=>v-lo[k]),d)+":"+j;}).sort();
 return {k:arr.join(";"),a:lo,s:hi.map((x,i)=>x-lo[i])};
}
function state(k){return new Map(k.split(";").map(s=>[s.slice(0,s.lastIndexOf(":")),Number(s.slice(s.lastIndexOf(":")+1))]));}
function next(S){
 const out=[];
 for(const [fp,f]of allFaces(S)){
  const [a,str]=fp.split(":"),pos=a.split(",").map(Number),i=Number(str[0]),j=Number(str[1]);
  const vertices=[pos,step(pos,i),step(pos,j),step(step(pos,i),j)];
  const A=f.map(e=>S.get(e)||0),old=A.reduce((z,x)=>z+c(x),0);
  for(let m=0;m<16;m++){
   if(A.some((x,i)=>x===0&&((m>>i)&1)))continue;
   const b=A.map((x,i)=>x+(((m>>i)&1)?-1:1));
   if(b.reduce((z,x)=>z+c(x),0)!==old)continue;
   const T=new Map(S);for(let i=0;i<4;i++)if(b[i])T.set(f[i],b[i]);else T.delete(f[i]);
   if(!vertices.every(p=>validAt(T,p)))continue;
   const step=canon(T);out.push({...step,face:fp,old:A.join(""),after:b.join(""),single:A.filter(x=>x>0).length===1});
  }
 }
 return out;
}
function fan(colors=[0,2,1,1]){
 const S=new Map([[ek(u,0),4]]);
 for(const [i,d,s] of [[0,1,1],[1,1,-1],[2,2,1],[3,2,-1]])if(colors[i]){
  const a=step(u,d,s),b=step(v,d,s),j=colors[i];
  for(const [x,y] of [[u,a],[a,b],[b,v]])S.set(edge(x,y),j);
 }
 return S;
}
function walk(start,{limit=20000,stopAtCycle=true}={}){
 const a=canon(start),ordered=[a.k],marks=new Map([[a.k,{a:[0,0,0],p:null,move:null}]]);let n=0,links=0,singles=0,drifts=0,first=null;
 const lo=[0,0,0], hi=a.s.slice();
 for(;n<ordered.length&&n<limit;n++){
  const k=ordered[n],i=marks.get(k),S=state(k),bb=bounds(S);
  for(let j=0;j<3;j++){lo[j]=Math.min(lo[j],i.a[j]);hi[j]=Math.max(hi[j],i.a[j]+bb.hi[j]);}
  for(const m of next(S)){
   links++;if(m.single)singles++;
   const u=plus(i.a,m.a),j=marks.get(m.k);
   if(!j){ordered.push(m.k);marks.set(m.k,{a:u,p:k,move:m});}
   else if(key(j.a)!==key(u)){drifts++;if(!first)first={k, target:m.k, translation:u.map((x,i)=>x-j.a[i]),move:m};}
  }
  if(first&&stopAtCycle)break;
 }
 if(first){
  const trail=k=>{const a=[];for(let p=marks.get(k);p&&p.p!==null;p=marks.get(p.p))a.push({a:p.a,move:p.move});return a.reverse();};
  first={translation:first.translation,from:trail(first.k).map(s=>s.move),to:trail(first.target).map(s=>s.move),last:first.move};
 }
 return {n:n+(first&&stopAtCycle?1:0),states:marks.size,links,singles,drifts,first,box:{lo,hi},done:n===ordered.length};
}

// Eight distinct first neighbors. Exhaust all four edge-disjoint terminal paths.
function terminalStates(){
 const A=[[-1,0,0],[0,-1,0],[0,0,-1],[0,0,1]],B=[[2,0,0],[1,-1,0],[1,0,-1],[1,0,1]],T=[...A,...B];
 const ss=new Map([[ek(u,0),4]]);
 for(const x of A)ss.set(edge(u,x),1);for(const y of B)ss.set(edge(v,y),1);
 const out=new Map,excluded=edge([0,1,0],[1,1,0]),pair=new Map;
 let pairings=0;
 function paths(p,q,L,O,V){
  if(key(p)===key(q)){O.push(L);return;}
  if(L.length===3||norm1(p.map((z,i)=>z-q[i]))>3-L.length)return;
  for(let i=0;i<3;i++)for(const s of [-1,1]){
   const t=step(p,i,s),z=key(t);
   if(V.has(z)||z===key(u)||z===key(v))continue;
   const e=edge(p,t);
   if(e!==excluded)paths(t,q,[...L,e],O,new Set([...V,z]));
  }
 }
 const norm1=x=>x.reduce((a,b)=>a+Math.abs(b),0);
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const O=[];paths(T[i],T[j],[],O,new Set([key(T[i])]));pair.set(i*8+j,O);}
 function recurse(J,Es,ls){
   if(!J.length){
    if(Es.size!==6)return;
    const S=new Map(ss);for(const e of Es)S.set(e,1);
    ck([...S.values()].reduce((a,b)=>a+c(b),0)===66,"terminal energy");
    ck([...S.keys()].every(e=>{const [p,d]=parse(e);return validAt(S,p)&&validAt(S,step(p,d));}),"terminal Gauss");
    const k=canon(S).k;out.set(k,{S,lengths:ls.slice().sort()});pairings++;return;
   }
   const [i,...R]=J;
   for(const j of R)for(const p of pair.get(i*8+j)){
    if(p.some(e=>Es.has(e))||Es.size+p.length+(R.length-1)/2>6)continue;
    recurse(R.filter(x=>x!==j),new Set([...Es,...p]),[...ls,p.length]);
   }
 }
 recurse([0,1,2,3,4,5,6,7],new Set,[]);
 return {classes:[...out.values()],pairings,pathCandidates:[...pair.values()].reduce((x,a)=>x+a.length,0)};
}

// Independent closure scan in fixed absolute collar, using a full face grid.
function abskey(S){return [...S].sort((a,b)=>a[0]<b[0]?-1:a[0]>b[0]?1:0).map(([e,j])=>e+":"+j).join(";");}
function absbfs(start){
 const A=[1,2,2], cap=[...A], hull=[];
 for(let x=-1;x<=A[0]+1;x++)for(let y=-1;y<=A[1]+1;y++)for(let z=-1;z<=A[2]+1;z++)
  for(const [i,j] of [[0,1],[0,2],[1,2]])hull.push(face([x,y,z],i,j));
 const Q=[state(canon(start).k)], seen=new Set([abskey(Q[0])]);let arcs=0,ext=0,pairs=0;
 function allGauss(M){
  const cells=new Map;
  for(const [e,j] of M){const [p,d]=parse(e);for(const x of [p,step(p,d)]){const s=key(x),list=cells.get(s)||[];list.push(j);cells.set(s,list);}}
  return [...cells.values()].every(a=>a.reduce((x,y)=>x+y,0)%2===0&&Math.max(...a)*2<=a.reduce((x,y)=>x+y,0));
 }
 function moves(S,ed,j,change,net,label,b){
  if(j===4){
    if(net!==0)return;const F=new Map(S);
    for(let k=0;k<4;k++){if(b[k]===0)F.delete(ed[k]);else F.set(ed[k],b[k]);}
    if(!allGauss(F))return;
    const h=bounds(F);ck(h.lo.every(x=>x>=0)&&h.hi.every((x,i)=>x<=cap[i]),"independent scanner found actual geometric escape");
    if(change===1)ext++;
    if(change===3) pairs++;
    arcs++;
    const key=abskey(F);if(!seen.has(key)){seen.add(key);Q.push(F);}return;
  }
  for(const s of [-1,1])if(label[j]+s>=0){
   b.push(label[j]+s);moves(S,ed,j+1,change,net+c(label[j]+s)-c(label[j]),label,b);b.pop();
  }
 }
 for(let i=0;i<Q.length;i++){
  ck(Q.length<=200,"unexpected absolute closure size");
  const S=Q[i];
  for(const ed of hull){const a=ed.map(x=>S.get(x)||0),n=a.filter(x=>x).length;if(!n)continue;moves(S,ed,0,n,0,a,[]);}
 }
 return {states:Q.length,arcs,ext,threeOccupiedStarts:pairs};
}
const fanResults=[];
for(const j of [[0,2,1,1],[0,1,2,1],[0,1,1,2]]){
 const a=walk(fan(j)), b=absbfs(fan(j));
 ck(a.done&&a.drifts===0&&a.states===108&&a.links===330&&a.singles===3,"canonical fan closure mismatch");
 ck(b.states===a.states&&b.arcs===a.links&&b.ext===a.singles,"absolute fan closure mismatch");
 fanResults.push({j,normalizedStates:a.states,arcs:a.links,expanding:a.singles,absolute:b});
}

function checkLeafAbsolute(S,expected){
 const b=bounds(S), outs=[];
 for(let x=b.lo[0]-1;x<=b.hi[0]+1;x++)for(let y=b.lo[1]-1;y<=b.hi[1]+1;y++)for(let z=b.lo[2]-1;z<=b.hi[2]+1;z++)
 for(const [d,e] of [[0,1],[0,2],[1,2]]){
  const fs=face([x,y,z],d,e), a=fs.map(e=>S.get(e)||0);
  if(!a.some(v=>v))continue;
  for(const s0 of [-1,1])for(const s1 of [-1,1])for(const s2 of [-1,1])for(const s3 of [-1,1]){
   const v=a.map((j,i)=>j+[s0,s1,s2,s3][i]);
   if(v.some(j=>j<0)||v.reduce((l,t,i)=>l+c(t)-c(a[i]),0)!==0)continue;
   const H=new Map(S), vv=new Set;
   for(let i=0;i<4;i++){if(v[i])H.set(fs[i],v[i]);else H.delete(fs[i]);}
   for(const e of H.keys()){const [p,d]=parse(e);vv.add(key(p));vv.add(key(step(p,d)));}
   const inc=new Map([...vv].map(v=>[v,[]]));
   for(const [e,j] of H){const [p,d]=parse(e);for(const q of [p,step(p,d)])inc.get(key(q)).push(j);}
   if([...inc.values()].some(j=>{const a=j.reduce((p,q)=>p+q,0);return (a&1)||Math.max(...j)*2>a;}))continue;
   outs.push(abskey(H));
  }
 }
 ck(outs.length===1&&outs[0]===abskey(state(expected)),"independent absolute terminal leaf mismatch");
 return outs.length;
}

const terminal=terminalStates(),leafRecords=[];
ck(terminal.classes.length===3&&terminal.pairings===3&&terminal.pathCandidates===40,"exact terminal inventory");
for(const {S,lengths} of terminal.classes){
 const z=canon(S), st=state(z.k), mv=next(st);
 ck(String(lengths)==="1,1,2,2"&&String(z.s)==="3,1,2","terminal shape lost");
 ck(mv.length===1&&mv[0].single&&mv[0].old==="4000"&&mv[0].after==="3111","terminal is not degree one");
 const p=mv[0];
 ck(String(p.s)==="3,2,2"&&String(p.a)==="0,0,0","unexpected expanded terminal box");
 const back=next(state(p.k)).filter(v=>v.k===z.k&&String(v.a)==="0,0,0");
 ck(back.length===1,"missing exact box contraction");
 const absDegree=checkLeafAbsolute(st,p.k);
 leafRecords.push({absoluteDegree:absDegree,deducedPaths:lengths,degree:mv.length,first:p.old,second:p.after,smallSpan:z.s,expandedSpan:p.s});
}
console.log(JSON.stringify({fanResults,terminalPairCandidates:terminal.pathCandidates,terminalUnique:terminal.classes.length,leafRecords}));
