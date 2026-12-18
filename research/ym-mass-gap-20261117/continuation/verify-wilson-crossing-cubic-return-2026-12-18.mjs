import assert from "node:assert/strict";
const V=(x,y,z)=>[x,y,z].join(","),C=v=>v.split(",").map(Number),add=(v,i,k=1)=>{const a=C(v);a[i]+=k;return V(...a);};
const eid=(a,b)=>a<b?a+";"+b:b+";"+a, sign=z=>[...z].sort().join("|");
const edgeSeq=h=>h.map((a,i)=>eid(a,h[(i+1)%h.length]));
const xor=(a,b)=>a.filter(x=>!b.includes(x)).concat(b.filter(x=>!a.includes(x)));
const inter=(a,b)=>a.filter(x=>b.includes(x));
const origin=V(0,0,0), axes=[0,1,2],cube=[];
for(let x=0;x<2;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)cube.push(V(x,y,z));
const chairs=new Map(),anti=new Map();
function walk(h){
 const v=h.at(-1);
 if(h.length===6){
  const z=edgeSeq(h),missing=cube.filter(q=>!h.includes(q)),w=C(missing[0]),q=C(missing[1]);
  if(C(v).reduce((d,x,i)=>d+Math.abs(x-C(h[0])[i]),0)!==1)return; const gap=w.filter((x,i)=>x!==q[i]).length;if(gap===3)anti.set(sign(z),{h,z,missing});if(gap!==1)return;
  chairs.set(sign(z),{h,z,t:w.findIndex((x,i)=>x!==q[i]),missing});return;
 }
 for(const i of axes)for(const k of [-1,1]){
  const w=add(v,i,k);if(cube.includes(w)&&!h.includes(w)&&w>=h[0])walk([...h,w]);
 }
}
for(const v of cube)walk([v]);
const efaces=new Map(),faceIndex=new Map(),rect=[];
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)for(let z=-4;z<=4;z++){
 const v=V(x,y,z);
 for(const i of axes)for(const j of axes)if(i!==j){
  const a=add(v,i),b=add(a,i),c=add(b,j),d=add(a,j),e=add(v,j);
  if(i<j){const h=[v,a,d,e],f=edgeSeq(h);faceIndex.set(sign(f),{h,f});for(const t of f)efaces.set(t,[...(efaces.get(t)||[]),{h,f}]);}
  const h=[v,a,b,c,d,e];rect.push({h,z:edgeSeq(h),i,j});
 }
}

const hist3={}, rout=[];
for(const a of anti.values()) for(const b of rect) {
 if(!a.h.some(v=>b.h.includes(v)))continue;
 const d=xor(a.z,b.z);const around=new Map(d.flatMap(e=>(efaces.get(e)||[]).map(x=>[sign(x.f),x])));
 const p=[...around.values()]; const seen=new Set();
 for(let i=0;i<p.length;i++){if(!p[i].f.includes(d[0]))continue;for(let j=0;j<p.length;j++){if(j===i)continue;
 const r=faceIndex.get(sign(xor(xor(d,p[i].f),p[j].f)));if(!r||sign(r.f)===sign(p[i].f)||sign(r.f)===sign(p[j].f))continue;
 const trip=[p[i],p[j],r];const id=trip.map(z=>sign(z.f)).sort().join("~");if(seen.has(id))continue;seen.add(id);
 for(let l=0;l<3;l++)for(let m=0;m<3;m++){if(l===m)continue;const P=trip[l].f,Q=trip[3-l-m].f,S=trip[m].f;
 const A=inter(a.z,P),B=inter(b.z,S);
 const undecA=A.filter(e=>!Q.includes(e)&&B.includes(e)),undecB=B.filter(e=>!Q.includes(e)&&A.includes(e));
 const sideA=A.filter(e=>Q.includes(e)||B.includes(e)),sideB=B.filter(e=>Q.includes(e)||A.includes(e));
 const key=[A.length,B.length,sideA.length,sideB.length,xor(a.z,P).length,xor(b.z,S).length].join(',');
 hist3[key]=(hist3[key]||0)+1;
 rout.push({a,b,P,Q,S,A,B,sideA,sideB});
 }
 }}
}

function cycles(edges){
 const rest=new Set(edges);const graph=new Map();
 for(const e of edges){const [a,b]=e.split(";");graph.set(a,[...(graph.get(a)||[]),b]);graph.set(b,[...(graph.get(b)||[]),a]);}
 if([...graph.values()].some(a=>a.length!==2))throw Error("not simple cycles");
 const loops=[];
 while(rest.size){const [a,b]=[...rest][0].split(";");const v=[a,b]; rest.delete(eid(a,b));
  while(true){const c=graph.get(v.at(-1)).find(q=>q!==v.at(-2));if(!rest.delete(eid(v.at(-1),c)))throw Error("bad walk");if(c===a)break;v.push(c);}
  loops.push(v);
 }
 return loops;
}
function expTrace(loops){
 const seen=new Map(),g=[],signs=new Set();const flip=i=>{if(!signs.delete(i))signs.add(i);};
 for(const h of loops){const off=g.length;for(const v of h)g.push([]);
 for(let i=0;i<h.length;i++){const a=h[i],b=h[(i+1)%h.length],l=off+i,r=off+(i+1)%h.length,key=eid(a,b);
 const occ=a<b?[l,r,0]:[r,l,1];seen.set(key,[...(seen.get(key)||[]),occ]);}}
 for(const [key,os] of seen){if(os.length!==2)throw Error("bad exposed edge "+key);
 const [p,q]=os,k=1^(p[2]^q[2]);for(let i=0;i<2;i++){g[p[i]].push([q[i],k]);g[q[i]].push([p[i],k]);if(k)flip(p[i]);}}
 const as=Array(g.length).fill(-1);let components=0,sign=0;
 for(let i=0;i<as.length;i++)if(as[i]<0){components++;let parity=0;const qu=[i];as[i]=0;
 for(let j=0;j<qu.length;j++){const v=qu[j];if(signs.has(v)){parity^=1;sign^=as[v];}
 for(const [w,k] of g[v]){const b=as[v]^k;if(as[w]<0){as[w]=b;qu.push(w);}else if(as[w]!==b)return null;}}
 if(parity)return null;
 }
 return [sign?-1:1,components-seen.size];
}
const db=new Map();const pieces={};let calc=0,traceReversalChecks=0;
for(const u of rout){
 if(u.sideA.length||u.sideB.length)throw Error("doubled link not forced");
 const one=x=>x.length<2||x[0].split(";").some(a=>x[1].split(";").includes(a));
 if(!one(u.A) || (u.B.length>1&&u.B.length!==3))throw Error("unproved common path");
 if(u.A.length===2)continue;
 if(u.B.length>1)throw Error("not excluded by A side");
 const [a,b]=[u.a,u.b],LA=u.A.length?cycles(xor(a.z,u.P)):[a.h,...cycles(u.P)],LB=u.B.length?cycles(xor(b.z,u.S)):[b.h,...cycles(u.S)],LQ=cycles(u.Q);
 if(LA.length!==(u.A.length?1:2)||LB.length!==(u.B.length?1:2))throw Error("non-simple contracted loops");
 const ei=9-1.5*xor(a.z,u.P).length,ej=9-1.5*xor(b.z,u.S).length;
 const loops=[...LA,...LQ,...LB],e=expTrace(loops);
 for(let j=0;j<loops.length;j++){const rotated=loops.map((h,k)=>k===j?[...h.slice(1),h[0]].reverse():h);assert.deepEqual(expTrace(rotated),e);traceReversalChecks++;}
 if(!e)throw Error("zero Haar term");
 const [sg,ex]=e;
 const c=sg*2**(ex-3-u.A.length-u.B.length)*2304/ei/ej;assert(Number.isSafeInteger(c));
 const nm=[u.A.length,u.B.length,sg,ex,ei,ej,c].join(",");pieces[nm]=(pieces[nm]||0)+1;
 if(!db.has(a))db.set(a,new Map());
 const v=db.get(a); v.set(b,(v.get(b)||0)+c);
 calc++;
}
const schur=[]; for(const dark of axes){
for(const [a,fs] of db){
 const pol={};for(const [r,c] of fs){const s=C(r.h[0]).reduce((a,b)=>a+b);const f=r.j===dark?(r.i===axes.find(j=>j!==dark)?1:-1):0;pol[s]=(pol[s]||0)+c*f;}
 assert(Object.values(pol).every(x=>x===0));schur.push([dark,C(a.missing[0]),pol,fs.size]);
}
}
assert.equal(anti.size,4);
assert.equal(rout.length,576);
assert.deepEqual(pieces,{"0,0,1,-3,-6,-6,1":48,"0,1,1,-2,-6,-3,2":48,"1,1,1,-1,-3,-3,4":96});
assert.equal(calc,192);
assert.equal(schur.length,12);
console.log(JSON.stringify({unorderedWitnesses:rout.length/6,ordered:rout.length,paid:calc,paidHaarClasses:pieces,exactZeroPolynomials:schur.length,orderedOverlapClasses:hist3,traceReversalChecks}));