// Node 20+. Exact verification of the excess encoding on compact four-torus chains.
import assert from "node:assert/strict";
let checks=0;function ok(x){assert(x);checks++;}
const L=4, axes=[0,1,2,3], V=L**4, N=L*L, A=L*L;
const vlist=Array.from({length:V},(_,k)=>[k%4,Math.floor(k/4)%4,Math.floor(k/16)%4,Math.floor(k/64)%4]);
const step=(v,k)=>v.map((z,i)=>i===k?(z+1)%L:z);
const faces=[],index=new Map(),edge=(v,i)=>v.join("")+":"+i;
const pk=(v,i,j)=>v.join("")+":"+Math.min(i,j)+Math.max(i,j);
for(const v of vlist)for(const i of axes)for(const j of axes.filter(a=>a>i)){
 index.set(pk(v,i,j),faces.length);faces.push({v,i,j,e:[edge(v,i),edge(v,j),edge(step(v,i),j),edge(step(v,j),i)]});
}
const id=(v,i,j)=>index.get(pk(v,i,j));
function cube(v,i,j,k){return [[i,j,k],[i,k,j],[j,k,i]].flatMap(([a,b,c])=>[id(v,a,b),id(step(v,c),a,b)]);}
const toggle=(s,f)=>{if(s.has(f))s.delete(f);else s.add(f);};
const sheet=(x,y)=>new Set(vlist.filter(v=>v[0]===x&&v[1]===y).map(v=>id(v,2,3)));
const column=v=>v[2]+L*v[3], label=v=>v[0]+L*v[1];
const key=(j,axis)=>j+":"+axis;
const advance=(j,axis)=>axis===2?(j%L+1)%L+L*Math.floor(j/L): (j+L)%A;
const prior=(j,axis)=>axis===2?(j%L+L-1)%L+L*Math.floor(j/L):(j+A-L)%A;
const normalized=s=>[...s].sort((a,b)=>a-b).join(",");
const samples=new Map();
function inspect(s){
 const groups=Array.from({length:A},()=>[]), parity=new Set();
 for(const f of s){
  const p=faces[f];for(const e of p.e)toggle(parity,e);
  if(p.i===2&&p.j===3)groups[column(p.v)].push(f);
 }
 ok(parity.size===0);ok(groups.every(g=>g.length%2===1));
 const E=s.size-A;ok(E>=0&&E%2===0);
 const chosen=groups.map(g=>g.sort((i,j)=>label(faces[i].v)-label(faces[j].v))[0]);
 const extras=new Set(s);for(const f of chosen)extras.delete(f);ok(extras.size===E);
 const cut=new Set();let epar=0,eother=0;
 for(const f of extras){
  const {v,i,j}=faces[f],g=column(v);
  if(i===2&&j===3){
   epar++;
   for(const z of [2,3]){cut.add(key(g,z));cut.add(key(prior(g,z),z));}
  }else{eother++;if(j>=2){const a=j===2?3:2;cut.add(key(prior(g,a),a));}}
 }
 ok(cut.size<=2*epar+eother);
 const used=new Set(), roots=[];
 for(let g=0;g<A;g++)if(!used.has(g)){
  const q=[g];used.add(g);roots.push(label(faces[chosen[g]].v));
  for(let k=0;k<q.length;k++) {
   const j=q[k];ok(label(faces[chosen[j]].v)===roots.at(-1));
   for(const a of [2,3])for(const [f,h] of [[j,advance(j,a)],[prior(j,a),prior(j,a)]])
    if(!cut.has(key(f,a))&&!used.has(h)){used.add(h);q.push(h);}
  }
 }
 ok(roots.length<=1+cut.size/2);
 const enc=JSON.stringify([normalized(extras),roots]), canon=normalized(s);
 if(samples.has(enc))ok(samples.get(enc)===canon);else samples.set(enc,canon);
 // Arbitrary mixed signs by time and face orientation; loose sup-norm bound is exact on the encoded extras.
 const weight=p=>(7*p.v[3]+3*p.i-5*p.j)%13;
 const actual=[...s].reduce((z,f)=>z+weight(faces[f]),0),base=chosen.reduce((z,f)=>z+weight(faces[f]),0);
 const reference=[...sheet(0,0)].reduce((z,f)=>z+weight(faces[f]),0);
 ok(base===reference);ok(Math.abs(actual-base)<=12*E);
}
const tests=[];
for(let i=0;i<N;i++)tests.push(sheet(i%L,Math.floor(i/L)));
let st=458751;const next=m=>{st=(Math.imul(1664525,st)+1013904223)>>>0;return st%m;};
for(let t=0;t<1200;t++){
 const x=t%L,y=Math.floor(t/L)%L,s=sheet(x,y);
 for(let k=0;k<1+t%25;k++){
  const v=vlist[next(V)].slice();
  if(k%3===0){v[0]=x;v[1]=y;}
  const miss=next(4),a=axes.filter(i=>i!==miss);
  for(const f of cube(v,...a))toggle(s,f);
 }
 inspect(s);
}
for(const s of tests)inspect(s);
function fac(x){let z=1n;for(let k=2;k<=x;k++)z*=BigInt(k);return z;}
for(let j=0;j<=40;j++)ok(fac(2*j)>=2n**BigInt(j)*fac(j));
console.log(JSON.stringify({checks,checkedChains:1216,distinctEncodings:samples.size,volume:V}));
