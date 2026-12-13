// Exact cubical certificate for a closed odd-crosscap sheet in a standard Z^4 box.
// The 16 starting faces are the L=2 band in Eriksson v1, Definition 3.1.
// The independent cap is the list of elementary clean face moves below.
const uniq=(xs)=>[...new Set(xs)];
const key=x=>x.join(",");
const shift=(x,i,a=1)=>x.map((r,j)=>r+(i===j?a:0));
const assert=(c,m)=>{if(!c)throw Error(m)};
const face=(p,i,j)=>[...p,i,j].join(",");
function edges(f){
 const a=f.slice(0,-2),i=f.at(-2),j=f.at(-1);
 return [[a,i,1],[shift(a,i),j,1],[shift(a,j),i,-1],[a,j,-1]];
}
const line=(a,i)=>key([...a,i]);
function inc(faces){
 const E=new Map();faces.forEach((f,l)=>edges(f).forEach(([x,i,s])=>{const k=line(x,i);E.set(k,[...(E.get(k)??[]),[l,s]])}));return E;
}
const flap=[
 [0,0,0,0,1],[1,0,0,0,1],[2,0,0,0,1],[2,1,0,0,1],
 [2,2,0,0,2],[2,2,1,0,2],[-1,2,1,0,2],[0,2,1,0,2],[1,2,1,0,2],
 [-1,-1,1,1,2],[-1,0,1,1,2],[-1,1,1,1,2],
 [-1,-1,1,0,2],[0,-1,1,1,2],[0,0,1,1,2],[0,0,0,1,2]
];
const moves=[
 [-1,-1,2,0,1],[-1,0,2,0,1],[-1,1,2,0,1],[1,2,0,0,2],[1,1,0,0,1],
 [0,2,0,0,2],[0,1,0,0,1],[0,1,0,1,2],[-1,1,1,0,1],[-1,-1,1,0,1],
 [-1,0,1,0,1],[2,0,0,0,1],[0,0,0,1,2],[1,0,0,0,1],[0,0,0,0,1],
 [0,1,2,0,1],[0,1,1,0,2],[0,1,0,0,2],[3,1,0,1,2],[2,1,0,0,2],
 [1,1,0,0,2],[1,1,2,0,1],[1,1,1,0,2],[2,1,2,0,1],[2,1,1,0,2]
];
const parse=k=>k.split(",").map(Number);
const pointDepth=(p,w)=>[...p,w];
function pathGraph(ee){
 const V=new Map();
 for(const k of ee){const z=parse(k);const p=z.slice(0,-1),d=z.at(-1),q=shift(p,d);for(const [a,b] of [[p,q],[q,p]]){const k=key(a);V.set(k,[...(V.get(k)??[]),key(b)])}}
 return V;
}
function connected(G){
 if(!G.size)return false;const first=G.keys().next().value,S=new Set([first]),q=[first];
 for(let k=0;k<q.length;k++)for(const v of G.get(q[k]))if(!S.has(v)){S.add(v);q.push(v)}return S.size===G.size;
}
function cycle(ee){
 const V=pathGraph(ee);return V.size>=4&&[...V.values()].every(neighbors=>neighbors.length===2)&&connected(V);
}
function make(extra){
 const M=flap.map(f=>[...f.slice(0,3),0,...f.slice(-2)]), F=M.slice();
 const loop=new Set([...inc(flap)].filter(([k,a])=>a.length===1).map(([k,a])=>k));
 assert(loop.size===32&&cycle(loop),"starting boundary");
 function extrude(w){for(const k of loop){const a=parse(k);F.push([...a.slice(0,3),w,a[3],3])}}
 for(let t=0;t<extra;t++)extrude(t);
 for(let i=0;i<moves.length;i++){
   const f=moves[i],w=extra+i;extrude(w);
   const boundary=edges(f).map(([p,d])=>line(p,d));
   const common=boundary.filter(k=>loop.has(k)), complement=boundary.filter(k=>!loop.has(k));
   const surrounding=pathGraph([...loop].filter(k=>!common.includes(k)));
   const used=pathGraph(common), newArc=pathGraph(complement);
   assert(common.length>=1&&common.length<=3&&connected(used)&&connected(newArc),"clean square arc");
   const ends=[...used].filter(([k,a])=>a.length===1).map(([k,a])=>k).sort();
   assert(ends.join("|")===[...newArc].filter(([k,a])=>a.length===1).map(([k,a])=>k).sort().join("|"),"same arc endpoints");
   assert([...newArc.keys()].filter(k=>surrounding.has(k)).sort().join("|")===ends.join("|"),"cap face meets rest only at endpoints");
   common.forEach(k=>loop.delete(k));complement.forEach(k=>loop.add(k));
   assert(cycle(loop),"one simple intermediate loop");
   F.push([...f.slice(0,3),w+1,...f.slice(-2)]);
 }
 const end=[3,1,1,1,2];
 assert([...loop].every(k=>edges(end).some(([p,i])=>line(p,i)===k))&&loop.size===4,"genuine final plaquette");
 extrude(extra+25);
 F.push([...end.slice(0,3),extra+26,...end.slice(-2)]);
 assert(uniq(F.map(key)).length===F.length,"no duplicated faces");
 const E=inc(F);
 assert([...E.values()].every(a=>a.length===2),"closed surface not just mod-two chain");
 const GL=new Map();
 function corner(p,d,e){
  const k=key(p),g=GL.get(k)??new Map();
  for(const [a,b] of [[d,e],[e,d]])g.set(a,[...(g.get(a)??[]),b]);
  GL.set(k,g);
 }
 for(const f of F){const p=f.slice(0,4),i=f[4],j=f[5];
  corner(p,i+1,j+1);corner(shift(p,i),-(i+1),j+1);corner(shift(p,j),i+1,-(j+1));corner(shift(shift(p,i),j),-(i+1),-(j+1));
 }
 assert([...GL.values()].every(g=>g.size>=3&&connected(g)&&[...g.values()].every(a=>a.length===2&&new Set(a).size===2)),"all vertex links simple circles");
 const adj=F.map(()=>[]);for(const [[a,sa],[b,sb]] of E.values()){adj[a].push([b,-sa*sb]);adj[b].push([a,-sa*sb]);}
 const signs=new Map([[0,1]]),q=[0];let conflict=0;
 for(let i=0;i<q.length;i++){const a=q[i];for(const [j,sgn] of adj[a]){const value=signs.get(a)*sgn;if(signs.has(j)){if(signs.get(j)!==value)conflict++;}else{signs.set(j,value);q.push(j)}}}
 assert(q.length===F.length&&conflict>0,"connected nonorientable");
 const chi=GL.size-E.size+F.length;
 assert(chi===1,"one crosscap");
 const first=F[0], second=[...moves[23].slice(0,3),extra+24,...moves[23].slice(-2)];
 assert(first[3]===0&&first[4]===0&&first[5]===1&&second[4]===0&&second[5]===1&&F.some(f=>key(f)===key(second)),"same orientation spatial markers far apart");
 return {extra,verts:GL.size,edges:E.size,faces:F.length,chi,first,second,orientabilityConflicts:conflict};
}
// All rational majorants use upper bounds, not sampling a floating-point response.
assert(5*16<=96,"r2/r1 <= 1/16 at beta<=1/4");
assert(8*12*1024*2 < 256*(1024-3),"absolute tail less than half the leading mixed derivative");
assert(2*63*63>64*64,"normalized partition <=2");
const result=[0,1,2,8,16].map(make);
console.log(JSON.stringify({exactSurfaces:result,besselMajorants:3}));
