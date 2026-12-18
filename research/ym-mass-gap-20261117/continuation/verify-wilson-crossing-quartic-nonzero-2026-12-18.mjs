import assert from "node:assert/strict";

const E=([x,y,z],i)=>((x+8)*17*17+(y+8)*17+z+8)*3+i;
const V=(x=0,y=0,z=0)=>[x,y,z],axes=[0,1,2],shift=(v,i,t=1)=>v.map((x,k)=>x+(i===k?t:0));
const F=(x,i,j)=>[E(x,i),E(shift(x,i),j),E(shift(x,j),i),E(x,j)];
const sx=z=>z.slice().sort((a,b)=>a-b), key=z=>sx(z).join(","), xx=(a,b)=>a.filter(z=>!b.includes(z)).concat(b.filter(z=>!a.includes(z)));
let arr=[], byEdge=new Map(),byLoop=new Map(),seeds=[];
const typ=(i,t)=>"r"+i+t,tw=(t,si,sj)=>"c"+t+si+sj;
const af=(x,i,t)=>xx(F(x,i,t),F(shift(x,i),i,t));
function chair(x,t,si,sj){const [i,j]=axes.filter(p=>p!==t);return xx(F(shift(x,i,si),t,j),F(shift(x,j,sj),t,i));}
for(let x=-6;x<=6;x++)for(let y=-6;y<=6;y++)for(let z=-6;z<=6;z++){
 const v=[x,y,z], zero=x===0&&y===0&&z===0;
 for(const i of axes)for(const j of axes)if(i!==j){
  if(i<j){const edges=F(v,i,j),id=arr.length;arr.push(edges);for(const e of edges)byEdge.set(e,[...(byEdge.get(e)||[]),id]);}
  const k=typ(i,j),edges=af(v,i,j);byLoop.set(key(edges),[k,v]);if(zero)seeds.push([k,edges]);
 }
 for(const t of axes)for(const i of [0,1])for(const j of [0,1]){
  const k=tw(t,i,j),edges=chair(v,t,i,j);byLoop.set(key(edges),[k,v]);if(zero)seeds.push([k,edges]);
 }
}
const nb=arr.map((p,i)=>[...new Set(p.flatMap(e=>byEdge.get(e)))].filter(j=>j!==i));
const stats={}, top={}, ls=[];
for(const [kind,edges] of seeds){
 if(!kind.startsWith("r"))continue; // output always a rectangle; input may be chair by symmetry
 let p=new Map();
 for(const i of new Set(edges.flatMap(e=>byEdge.get(e))))p.set(String(i),[i]);
 for(let k=1;k<=4;k++){
  const np=new Map();
  for(const a of p.values()){
   const odd=(k===1||k===3)?(k===1?[[],a]:a.map((i)=>a.filter(j=>i!==j))):k===2?[[],a]:[a];
   // Four insertions: k=1 (4), k=2 (3+1 or 2+2), k=3 (2+1+1), k=4 (1+1+1+1).
   if(k===1)odd.splice(1,1);
   for(const o of odd){const dest=byLoop.get(key(o.reduce((y,j)=>xx(y,arr[j]),edges)));
    if(!dest)continue;
    const [t,coord]=dest;const d=coord.reduce((a,b)=>a+b);const code=kind+"->"+t;
    stats[k]=(stats[k]||0)+1;
    top[code]=Math.max(top[code]??-999,d);
    ls.push({kind,t,d,coord,support:a.map(j=>arr[j]),k,odd:o.map(j=>arr[j]),edges});
   }
   if(k<4)for(const j of a.flatMap(i=>nb[i])){if(a.includes(j))continue;const z=sx([...a,j]),sig=z.join(",");if(!np.has(sig))np.set(sig,z);}
  }
  p=np;
 }
}


const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(a,b=1n)=>{a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g]};
const plus=([a,b],[c,d])=>Q(a*d+c*b,b*d),times=([a,b],[c,d])=>Q(a*c,b*d), inv=([a,b])=>Q(b,a),minus=(a,b)=>plus(a,times(Q(-1),b));
const sum=(...a)=>a.reduce(plus,Q(0)),prod=(...a)=>a.reduce(times,Q(1));
const eq=(a,b)=>a.join('/')===b.join('/');const power=(r,n)=>n<0?power(inv(r),-n):Array(n).fill(r).reduce(times,Q(1));
const xy=(e)=>{const i=e%3,v=(e-i)/3;return [v,v+[289,17,1][i]]};
function cycle(edges){
 const rest=new Set(edges),g=new Map();
 for(const e of edges){const [a,b]=xy(e);g.set(a,[...(g.get(a)||[]),[b,e,0]]);g.set(b,[...(g.get(b)||[]),[a,e,1]]);}
 if([...g.values()].some(a=>a.length!==2))throw Error("non-simple");
 const first=xy(edges[0])[0];let v=first;const out=[];
 do{const next=g.get(v).find(([w,e])=>rest.has(e));if(!next)throw Error("not connected");rest.delete(next[1]);out.push(next.slice(1));v=next[0];}while(v!==first);
 if(rest.size)throw Error("not connected");return out;
}
function pairTrace(loops, special, pairing){
 const seen=new Map(),g=[],signs=new Set(),sp=[];
 for(const h of loops){const off=g.length;for(let i=0;i<h.length;i++)g.push([]);
 for(let i=0;i<h.length;i++){const [key,dir]=h[i],l=off+i,r=off+(i+1)%h.length,occ=dir===0?[l,r,0]:[r,l,1];
 if(key===special)sp.push(occ);else seen.set(key,[...(seen.get(key)||[]),occ]);}}
 if(sp.length!==4)throw Error("bad special link count");
 const flip=i=>{if(!signs.delete(i))signs.add(i);};let occPairs=[...seen.values(),pairing.slice(0,2).map(i=>sp[i]),pairing.slice(2).map(i=>sp[i])];
 for(const os of occPairs){if(os.length!==2)throw Error("bad ordinary link count");
 const [p,q]=os,k=1^(p[2]^q[2]);for(let i=0;i<2;i++){g[p[i]].push([q[i],k]);g[q[i]].push([p[i],k]);if(k)flip(p[i]);}}
 const as=Array(g.length).fill(-1);let components=0,sign=0;
 for(let i=0;i<as.length;i++)if(as[i]<0){components++;let parity=0;const qu=[i];as[i]=0;
 for(let j=0;j<qu.length;j++){const v=qu[j];if(signs.has(v)){parity^=1;sign^=as[v];}
 for(const [w,k] of g[v]){const b=as[v]^k;if(as[w]<0){as[w]=b;qu.push(w);}else if(as[w]!==b)return Q(0);}}
 if(parity)return Q(0);
 }
 return prod(Q(sign?-1:1),power(Q(2),components-occPairs.length));
}
const perms=(x)=>x.length?x.flatMap((j,i)=>perms(x.filter((k,m)=>m!==i)).map(t=>[j,...t])):[[]];
const pairs=[[0,1,2,3],[0,2,1,3],[0,3,1,2]];
function dag(o, rev=false){
 const dest=o.support.reduce((a,p)=>xx(a,p),o.edges), all=[o.edges,...o.support,dest];
 const count={};for(const e of all.flat())count[e]=(count[e]||0)+1;
 const spec=Object.keys(count).filter(e=>count[e]===4);
 if(spec.length!==1||Object.values(count).some(n=>n!==2&&n!==4))throw Error("top multidegree");
 const special=Number(spec[0]);const cc=all.map(cycle);
 const turns=rev?cc.map(a=>a.slice().reverse().map(([e,d])=>[e,1-d])):cc;
 const checkMoments=pairs.map(p=>pairTrace(turns,special,p));
 const full=prod(sum(...checkMoments),Q(2,3));
 let d=Q(0), nb=Q(0);
 for(const ps of ORD){
  let S=o.edges,m=Number(S.includes(special));const cut=[];
  for(const j of ps.slice(0,3)){const face=o.support[j-1];S=xx(S,face);m+=Number(face.includes(special));cut.push([3*S.length,m]);}
  const channels=cut.some(u=>u[1]===2)?[0,1]:[0];
  // In occurrence order, the initial two special traversals are the two to the left of every 2/2 cut.
  for(const j of channels){
   const poles=cut.map(([r,k])=>18-r-(k===2?8*j:0));
   // Monomial order is the trace-path order, not the stored face order.
   const order=[0,...ps,5].filter(i=>all[i].includes(special)).slice(0,2).sort((a,b)=>a-b);
   const host=all.map((q,i)=>q.includes(special)?i:-1).filter(i=>i>=0);
   const aa=host.map((k,i)=>order.includes(k)?i:-1).filter(i=>i>=0);
   const pp=channels.length===1?0:pairs.findIndex(p=>[p.slice(0,2),p.slice(2)].some(pair=>pair[0]===aa[0]&&pair[1]===aa[1]));
   const w=channels.length===1?full:j===0?checkMoments[pp]:minus(full,checkMoments[pp]);
   const [u,v,z]=poles;
   if(u&&v&&z)d=plus(d,prod(w,Q(8,u*v*z)));
   if(u&&!v&&z)nb=plus(nb,prod(w,plus(Q(8,u*u*z),Q(8,u*z*z))));
  }
 }
 return [prod(d,Q(1,16)),prod(nb,Q(1,16)),prod(minus(d,prod(nb,Q(1,2))),Q(1,16))].map(x=>x.map(String));
}
const ORD=perms([1,2,3,4]);
const results=[];
for(const o of ls.filter(x=>Math.abs(x.d)===2)){
 const w=dag(o),w2=dag(o,true);if(w.toString()!==w2.toString())throw Error("orientation check");
 results.push({...o,w});
}

assert.equal(seeds.length,18);
assert.deepEqual(stats,{1:120,2:1158,3:660,4:1206});
assert.equal(Math.min(...ls.map(o=>o.d)),-2);
assert.equal(Math.max(...ls.map(o=>o.d)),2);
assert.equal(results.length,264);
assert(results.every(o=>o.k===4));
const byType={};
for(const a of results){const k=a.t[0]+"/"+a.d+"/"+a.w.map(x=>x.join('/')).join(":");byType[k]=(byType[k]||0)+1}
assert.deepEqual(byType,{
 "r/-2/-1/414720:0/1:-1/414720":48,"c/-2/-1/414720:0/1:-1/414720":72,"c/-2/17/145152:1/3456:-1/36288":12,
 "c/2/17/145152:1/3456:-1/36288":12,"c/2/-1/414720:0/1:-1/414720":72,"r/2/-1/414720:0/1:-1/414720":48
});
const edgePart=(records)=>{
const b=[1,-1,0], mu=Q(-7672,28177), alp=Q(193,1344),bet=Q(-31,1344),P={};
for(const {kind,t,d,w} of records){
 const [i,j]=kind.slice(1).split("").map(Number),f=b[i]-b[3-i-j];let coef=Q(0),odd=Q(0);
 if(t[0]==="r")coef=Q(b[Number(t[2])]);
 else {
  const [k,u,v]=t.slice(1).split("").map(Number), axes=[0,1,2].filter(i=>i!==k);
  coef=prod(mu,Q(b[k]));
  odd=prod(plus(Q(1),mu),Q(1,96),sum(...axes.map((j,ix)=>prod(Q(1-2*[u,v][ix]),minus(prod(Q(2*b[k]+b[j],2),inv(bet)),prod(Q(b[j],2),inv(alp)))))));
 }
 const val=prod(Q(...w[2]),Q(f));
 P[-d]=plus(P[-d]||Q(0),prod(val,coef));
 P[-d+1]=minus(P[-d+1]||Q(0),prod(Q(1,2),val,odd));
 P[-d-1]=plus(P[-d-1]||Q(0),prod(Q(1,2),val,odd));
}
return Object.fromEntries(Object.entries(P).map(([k,v])=>[k,v.join('/')]));
};
const {2:c2text,3:c3text}=edgePart(results),c2=Q(...c2text.split("/")),c3=Q(...c3text.split("/"));
assert.equal(c2text,"59503/1947594240");assert.equal(c3text,"12063775/388415211264");
const p=1367n,reduce=v=>((v%p)+p)%p;
for(let i=2n;i*i<=p;i++)assert.notEqual(p%i,0n);
const res=([a,b])=>{for(let i=1n;i<p;i++)if(reduce(i*b)===1n)return Number(reduce(a*i));throw Error("not integral");};
assert.equal(20505n%p,0n);assert.notEqual(20505n/p%p,0n);
assert.notEqual(17078n%p,0n);assert.equal(res(Q(1+0)),1);assert.equal(res(plus(Q(1),Q(-7672,28177))),0);
assert.equal(res(c3),0);assert.equal(res(c2),297);
assert.equal(res(prod(c3,Q(17078,20505))),1195);
assert.equal(res(plus(c2,prod(c3,Q(17078,20505)))),125);
console.log(JSON.stringify({range:[-2,2],geometricCases:ls.length,topCases:results.length,quartersPerTop:ORD.length,orientationReplays:results.length,c2:c2text,c3:c3text,prime:1367,residue:125}));
