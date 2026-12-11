// Node/V8, dependency-free exact geometry and Haar-cubature verifier.
function verifySpatialScalarMagneticReturn(L=12){
 if(!Number.isInteger(L)||L<12||L%2)throw Error('use an even side at least 12');
 const need=(b,m)=>{if(!b)throw Error(m)};
 const gcd=(a,b)=>b===0n?(a<0n?-a:a):gcd(b,a%b);
 const rat=(a,b=1)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
 const add=(a,b)=>rat(a[0]*b[1]+a[1]*b[0],a[1]*b[1]);
 const scale=(a,n,d=1)=>rat(a[0]*BigInt(n),a[1]*BigInt(d));
 const fmt=a=>a.join("/");
 const Q=[];
 for(let k=0;k<4;k++)for(const s of [-2,2])Q.push(Array.from({length:4},(_,i)=>i===k?s:0));
 for(let z=0;z<16;z++)Q.push(Array.from({length:4},(_,i)=>(z>>i&1)?1:-1));
 const index=new Map(Q.map((a,i)=>[a.join(","),i])), unit=index.get("2,0,0,0");
 const mul=([a,b,c,d],[x,y,z,w])=>[(a*x-b*y-c*z-d*w)/2,(a*y+b*x+c*w-d*z)/2,(a*z-b*w+c*x+d*y)/2,(a*w+b*z-c*y+d*x)/2];
 const qm=Q.map(a=>Q.map(b=>index.get(mul(a,b).join(","))));
 const qi=Q.map(a=>index.get([a[0],-a[1],-a[2],-a[3]].join(",")));
 need(qm.every(row=>row.every(x=>Number.isInteger(x)))&&qi.every((x,i)=>qm[i][x]===unit),"24-node cubature closure");
 const moment=(i,j,k,l)=>{
  const a=[i,j,k,l];let m=Q.reduce((z,q)=>z+a.reduce((v,j)=>v*q[j],1),0);
  const e=Array.from({length:4},(_,j)=>a.filter(v=>v===j).length);
  need(m===(e.some(x=>x%2)?0:e.includes(4)?48:16),"Haar fourth moments")
 };
 for(let i=0;i<4;i++){
  for(let j=0;j<4;j++){
   need(Q.reduce((v,q)=>v+q[i]*q[j],0)===(i===j?24:0),"Haar second moments");
   for(let k=0;k<4;k++)for(let l=0;l<4;l++)moment(i,j,k,l);
  }
 }
 // Exact Haar conditional square norms. Gauge-fix a private forest disjoint
 // from all integrated edges. Characters are integer on the 24 nodes.
 function projectedWeights(words,marked){
  const edges=[...new Set(words.flat().map(a=>a[0]))],par=new Map(),inst=new Map(),set=new Set(marked);
  const root=v=>{if(!par.has(v))par.set(v,v);let q=par.get(v);if(q!==v){q=root(q);par.set(v,q)}return q};
  const free=[...marked];
  for(const e of edges)if(!set.has(e)){
   const [v,w]=endpoints(e),i=root(v),j=root(w);
   if(i!==j){par.set(i,j);inst.set(e,-1)}else free.push(e);
  }
  free.forEach((e,i)=>inst.set(e,i));need(free.length<=5,"unexpected fixture rank");
  const ww=words.map(a=>a.map(([e,s])=>[inst.get(e),s])),d=free.length,selection=Array(d).fill(unit);
  let terms=0,norm=0;const maps=Array.from({length:(1<<marked.length)-1},()=>new Map());
  function all(level){
   if(level<d){for(let j=0;j<24;j++){selection[level]=j;all(level+1)}return}
   let r=1;
   for(const w of ww){let x=unit;for(const [i,s] of w){let j=i<0?unit:selection[i];x=qm[x][s<0?qi[j]:j]}r*=Q[x][0]}
   terms++;norm+=r*r;
   for(let mask=1;mask<=maps.length;mask++){
    let key=0;for(let i=0;i<d;i++)if(!(mask>>i&1))key=24*key+selection[i];
    const m=maps[mask-1];m.set(key,(m.get(key)||0)+r)
   }
  }
  all(0);need(norm===terms || norm===2*terms,"unexpected product norm");
  const weights=maps.map((m,i)=>rat([...m.values()].reduce((s,v)=>s+v*v,0),terms*(24**((i+1).toString(2).replace(/0/g,"").length))));
  return {terms,weights,norm:rat(norm,terms)}
 }
 const V=L**3;
 const v=(x,y,z)=>((x+L)%L)*L*L+((y+L)%L)*L+((z+L)%L);
 const axis=(x,d,k=1)=>{let a=[Math.floor(x/(L*L)),Math.floor(x/L)%L,x%L];a[d]+=k;return v(...a)};
 const e=(x,d)=>x*3+d, endpoints=id=>[Math.floor(id/3),axis(Math.floor(id/3),id%3)];
 const word=(x,d,f,w=1)=>{
  let a=[],y=x;for(let i=0;i<w;i++){a.push([e(y,d),1]);y=axis(y,d)}
  a.push([e(y,f),1]);y=axis(y,f);
  for(let i=0;i<w;i++){y=axis(y,d,-1);a.push([e(y,d),-1])}
  y=axis(y,f,-1);a.push([e(y,f),-1]);need(y===x,"unclosed face");return a
 };
 const par=w=>{let a=new Set();for(const [k] of w)if(a.has(k))a.delete(k);else a.add(k);return a};
 const xor=(a,b)=>new Set([...a,...b].filter(x=>a.has(x)!==b.has(x)));
 const code=a=>[...a].sort((x,y)=>x-y).join(",");
 const fkey=(x,d,f)=>x+":"+Math.min(d,f)+Math.max(d,f);
 const faces=[],fByPosition=new Map(),fByEdges=new Map(),incident=new Map();
 for(let x=0;x<V;x++)for(let d=0;d<3;d++)for(let f=d+1;f<3;f++){
  const w=word(x,d,f),es=par(w),p={x,d,f,w,es,id:faces.length};
  faces.push(p);fByPosition.set(fkey(x,d,f),p);fByEdges.set(code(es),p);
  for(const k of es){if(!incident.has(k))incident.set(k,[]);incident.get(k).push(p)}
 }
 need(fByEdges.size===faces.length&&[...incident.values()].every(x=>x.length===4),"periodic geometry");
 const shape=(x,d,f)=>{
  const ps=[0,1,2].map(t=>fByPosition.get(fkey(axis(x,d,t),d,f)));
  return {ps, A:[ps[0].w,ps[2].w], B:[word(x,d,f,3)],
          EA:xor(ps[0].es,ps[2].es), EB:par(word(x,d,f,3))}
 };
 const base=shape(v(2,2,2),0,1), shapes=[];
 for(let x=0;x<V;x++)for(let d=0;d<3;d++)for(let f=0;f<3;f++)if(d!==f)shapes.push(shape(x,d,f));
 function intersection(a,b){return [...a].filter(k=>b.has(k))}
 const count=(a,b)=>intersection(a,b).length;
 const hs={},chosen={};
 for(const w of ["A","B"]){
  const h=Array(5).fill(0);
  for(const p of faces){let t=count(base["E"+w],p.es);h[t]++;chosen[w+t]??=p}
  hs[w]=h;
 }
 need(hs.A.join()===[faces.length-25,22,1,0,2].join(),"two-end histogram");
 need(hs.B.join()===[faces.length-27,24,1,2,0].join(),"perimeter histogram");
 const hb={"A0":[],"A1":["1/4"],"A2":["1/4","1/4","1/16"],"A4":["1/1"],"B0":[],"B1":["1/4"],"B2":["1/4","1/4","1/16"],"B3":["1/4"]};
 // For a coincident face only one locked edge is needed: its singlet
 // component has squared norm 1 by character orthogonality.

 const checks=[];
 for(const [key,want] of Object.entries(hb)){
  const [w,t]=key.split(""),p=chosen[key],shared=intersection(base["E"+w],p.es);
  const locked=Number(t)===2?shared:shared.slice(0,1);
  const z=projectedWeights([...base[w],p.w],locked);
  need(fmt(z.norm)===(key==="A4"?"2/1":"1/1"),"Haar full norm "+key);
  need(z.weights.map(fmt).join()===want.join(),"Haar marginal "+key+" "+z.weights.map(fmt));checks.push([key,z.terms,...z.weights.map(fmt)])
 }
 let sameA=0,sameB=0,allowedA=0,allowedB=0,centres=0;
 function delta(initial,final,p){return 3*(count(final,p.es)-count(initial,p.es))/2}
 for(const z of shapes){
  for(const w of ["A","B"]){
   const sta=base["E"+w],fin=z["E"+w],d=xor(sta,fin);
   if(d.size===0){if(w==="A")sameA++;else sameB++;continue}
   for(const p of incident.get(d.values().next().value)){
    const q=fByEdges.get(code(xor(d,p.es)));if(!q||p===q)continue;
    need(count(p.es,q.es)===0,"non-disjoint two-face return");
    const a=delta(sta,fin,p),b=delta(sta,fin,q),r=w==="A"?6:3;
    need(a===-b&&Math.abs(a)===r,"wrong uncancelled two-face virtual energies");
    if(w==="A")allowedA++;else allowedB++;
   }
  }
 }
 need(sameA===1&&sameB===1&&allowedA===6&&allowedB===2,"translation/rotation uniqueness and routes");
 // Periodic cochain changes sign on every face; therefore all A--B virtual
 // paths vanish, including face paths not represented by a local tree gauge.
 for(const p of faces){
  let prod=1;
  for(const [id] of p.w){
   const x=Math.floor(id/3),d=id%3;
   const a=[Math.floor(x/(L*L)),Math.floor(x/L)%L,x%L];
   prod*=(-1)**a.slice(0,d).reduce((s,x)=>s+x,0)
  }
  need(prod===-1,"periodic pi-flux sign");centres++
 }
 const contrib=(t,a)=>a.reduce((sum,[u,n,d])=>{const gap=6-3*t+4*u;return gap===0?sum:add(sum,rat(n,4*d*gap))},rat(0));
 const t0=contrib(0,[[0,1,1]]),t1=contrib(1,[[0,1,4],[1,3,4]]),t2=contrib(2,[[0,1,16],[1,6,16],[2,9,16]]),
  t3=contrib(3,[[0,1,4],[3,3,4]]),t4=contrib(4,[[0,1,1],[4,1,1]]);
 const a=add(add(scale(t0,hs.A[0]),scale(t1,22)),add(t2,scale(t4,2)));
 const b=add(add(scale(t0,hs.B[0]),scale(t1,24)),add(t2,scale(t3,2)));
 const diff=add(a,scale(b,-1)),overlap=scale(diff,1,2);
 need(fmt(t3)==="0/1"&&fmt(diff)==="-19/420"&&fmt(overlap)==="-19/840","signed price/cross-slope coefficient");
 return {L,translationsOrientations:shapes.length,centreFaces:centres,histograms:hs,haarChecks:checks,distinctBalancedVirtualPaths:[allowedA,allowedB],contributions:[t0,t1,t2,t3,t4].map(fmt),diagonalDifference:fmt(diff),slopeAmplitude:fmt(overlap)};
}
const result=[verifySpatialScalarMagneticReturn(12),verifySpatialScalarMagneticReturn(14)];
if(typeof console==="object")console.log(JSON.stringify(result));
