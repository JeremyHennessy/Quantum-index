// Exact incidence and Haar-index checks for the finite-torus quartic witness.
// This is not a Wilson Monte Carlo or a transfer eigensolver.
const assert=(v,s)=>{if(!v)throw Error(s);};
let pairs=0,grade6=0,cubes=0,chars=0;
const n=16, rem=x=>(x+n)%n, spos=x=>x.map(rem), plus=(x,i)=>x.map((v,k)=>v+(k===i?1:0));
const pt=x=>spos(x).join(":");
const ed=(x,d)=>pt(x)+"/"+d;
const f=(x,d,e)=>({x:spos(x),d,e,id:pt(x)+"/"+d+e,E:[ed(x,d),ed(plus(x,d),e),ed(plus(x,e),d),ed(x,e)]});
const fs=[], cs=[], byEdge=new Map;
for(let i=0;i<n;i++)for(let j=0;j<n;j++)for(let k=0;k<n;k++){
 const x=[i,j,k];
 for(const [d,e] of [[0,1],[0,2],[1,2]]){
  const y=f(x,d,e);fs.push(y);
  for(const l of y.E){if(!byEdge.has(l))byEdge.set(l,[]);byEdge.get(l).push(y);}
 }
 cs.push(x);
}
const p=f([0,0,0],1,2), q=f([1,0,0],1,2), r=f([8,0,0],1,2);
for(const x of fs)if(x.id!==p.id){assert(x.E.filter(e=>p.E.includes(e)).length<=1,"at most one shared edge");pairs++;}
const span6=x=>new Set(Array.from(new Map(x.E.flatMap(e=>byEdge.get(e)).filter(y=>y.id!==x.id).map(y=>[y.id,y])).values()).map(y=>{
 const parity=[...x.E.filter(e=>!y.E.includes(e)),...y.E.filter(e=>!x.E.includes(e))].sort();
 assert(parity.length===6,"grade-six candidate");return parity.join("|");}));
const H=span6(p);
for(const y of [q,r])for(const v of span6(y)){assert(!H.has(v),"disjoint faces share no such grade-six intermediate");grade6++;}
let a=0,b=0;
for(const x of cs){
 const faces=[f(x,0,1), f(plus(x,2),0,1), f(x,0,2), f(plus(x,1),0,2), f(x,1,2), f(plus(x,0),1,2)].map(y=>y.id);
 if(faces.includes(p.id)&&faces.includes(q.id))a++;
 if(faces.includes(p.id)&&faces.includes(r.id))b++;
 cubes++;
}
assert(a===1&&b===0,"different unique cube witnesses");
const pts=[[0,0,0],[0,0,1],[0,1,0],[0,1,1],[1,0,0],[1,0,1],[1,1,0],[1,1,1]];
// An oriented surface convention for the six cube faces, as cyclic vertex lists.
const surf=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
const entries=new Map, par=Array.from({length:24},(_,i)=>i);
const root=i=>par[i]===i?i:par[i]=root(par[i]);
const join=(i,j)=>par[root(i)]=root(j);
for(let i=0;i<6;i++)for(let j=0;j<4;j++){
 const u=surf[i][j],v=surf[i][(j+1)%4], id=[Math.min(u,v),Math.max(u,v)].join("/");
 if(!entries.has(id))entries.set(id,[]);
 entries.get(id).push([u,v,4*i+j,4*i+(j+1)%4]);
}
for(const list of entries.values()){
 assert(list.length===2,"two Haar factors");
 let [s,t]=list; assert(s[0]===t[1]&&s[1]===t[0],"opposite orientation"); join(s[2],t[3]);join(s[3],t[2]);
}
const loops=new Set(par.map((_,i)=>root(i))).size;
assert(loops===8&&entries.size===12,"eight free fundamental indices");
const denom=2**(entries.size-loops+4);
assert(denom===256,"quartic coefficient");
for(const L of [16,18,22,24,40,64]){
 const k=2*Math.PI/L;
 const sums=Array.from({length:L},(_,x)=>4*Math.cos(k*x));
 assert(Math.abs(sums[0]-sums[1])>0&&sums[0]!==sums[L/2],"source distinguishes both witness pairs");
 for(let j=0;j<L;j++){
  let re=0,im=0;for(let x=0;x<L;x++){re+=sums[x]*Math.cos(k*j*x)/L; im+=sums[x]*Math.sin(k*j*x)/L;}
  assert(Math.abs(re-(j===1||j===L-1?2:0))<1e-12&&Math.abs(im)<1e-12,"Fourier scope");
  chars++;
 }
}
console.log({pairs,grade6,cubes,loops,haarDenom:2**(entries.size-loops),denom,chars});