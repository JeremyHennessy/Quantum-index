// Node >=18. No external data or dependencies.
import assert from 'node:assert/strict';
const bits=(x)=>{let z=0;for(;x;x&=x-1n)z++;return z};
const one=x=>1n<<BigInt(x);
const pm=(xs)=>xs.reduce((z,x)=>z^one(x),0n);
const cap=(d)=>{const a=2*Math.asin(d);return (a-Math.sin(a)*Math.cos(a))/Math.PI};
let state=20261210;const rnd=()=>state=(Math.imul(state,1664525)+1013904223)>>>0;
const count={plaquettes:0,projectedRows:0,affineSupport:0,graphCorrelations:0,cartanSigns:0,forestOrbits:0,gaugeCaps:0};
function torus(L) {
 const d=L.length, vv=[];const add=(x,c)=>x.map((y,j)=>j===c?(y+1)%L[j]:y);
 function gen(x){if(x.length===d){vv.push(x);return;}for(let j=0;j<L[x.length];j++)gen([...x,j]);}gen([]);
 const ix=new Map(vv.map((x,i)=>[x.join(),i]));const id=x=>ix.get(x.join());
 const links=vv.flatMap((x,i)=>L.map((_,a)=>[i,id(add(x,a))]));
 const faces=[];const deg=vv.map(()=>0);
 for(let i=0;i<vv.length;i++)for(let a=0;a<d;a++)for(let b=a+1;b<d;b++) {
   const x=vv[i],ia=id(add(x,a)),ib=id(add(x,b)),iab=id(add(add(x,a),b));
   const es=[d*i+a,d*ia+b,d*ib+a,d*i+b];
   assert.equal(new Set(es).size,4);
   const vs=[i,ia,iab,ib];
   for(const v of vs)deg[v]++;
   faces.push({es,vs,a,b,base:i});count.plaquettes++;
   const c=v=>vv[v].reduce((u,w)=>u+w,0)%2;
   for(let color=0;color<2;color++){
     let live=0;
     for(let j=0;j<4;j++)for(let k=j+1;k<4;k++){
       const f=[es[j],es[k]].map(e=>links[e].find(v=>c(v)===color));
       if(f[0]!==f[1]){live++;assert.deepEqual([...f].sort(),vs.filter(v=>c(v)===color).sort());}
       count.projectedRows++;
     }
     assert.equal(live,4);
     assert.equal(pm(es.map(e=>links[e].find(v=>c(v)===color))),0n);
   }
 }
 assert(deg.every(x=>x===2*d*(d-1)));
 return {faces,links,vv};
}
for(const L of [[4,4],[4,6,4],[4,4,6,4],[6,4,6,4]]) torus(L);

// Check the necessary graph connections for members of the literal row span.
const z=torus([4,4,4]);const ps=z.faces[0],qs=z.faces.find(p=>p.vs.every(v=>!ps.vs.includes(v)));
const ids=[...new Set([...ps.es,...qs.es,...z.faces.slice(1,8).flatMap(p=>p.es)])].slice(0,20);
const id=new Map(ids.map((e,j)=>[e,j]));const src=[ps,qs].map(p=>p.es.map(e=>id.get(e)));
const rows=z.faces.filter(p=>p.es.every(e=>id.has(e))).flatMap(p=>{
 const v=p.es.map(e=>id.get(e));return [pm(v),...v.flatMap((u,j)=>v.slice(j+1).map(w=>pm([u,w])))];
});
const color=v=>z.vv[v].reduce((u,w)=>u+w,0)%2;
const projected=(mask,c)=>pm(ids.flatMap((e,j)=>mask&one(j)?[z.links[e].find(v=>color(v)===c)]:[]));
const oddChars=es=>Array.from({length:16},(_,j)=>es.filter((_,k)=>j&(1<<k))).filter(a=>a.length%2).map(pm);
for(let rep=0;rep<1024;rep++){
 const rr=rows.filter(()=>rnd()>>>30===0).slice(0,12);
 let space=new Set([0n]);for(const r of rr)for(const x of [...space])space.add(x^r);
 for(let c=0;c<2;c++){
   const par=z.vv.map((_,j)=>j);const root=(i)=>par[i]===i?i:root(par[i]);
   for(const r of rr){const q=projected(r,c);const v=Array.from(par.keys()).filter(x=>q&one(x));assert(v.length===0||v.length===2);if(v.length)par[root(v[0])]=root(v[1]);}
   const ends=src.map(a=>a.map(i=>root(z.links[ids[i]].find(v=>color(v)===c))));
   const joined=ends[0].some(v=>ends[1].includes(v));
   for(const x of oddChars(src[0]))for(const y of oddChars(src[1])){
      if(space.has(x^y))assert(joined);
      count.affineSupport++;
   }
 }
}

// Both projected paths may exist without the literal marked character.
{
 const [e0,e1,e2,e3]=src[0];
 const trueRow=pm([e1,e3]),target=pm([e0,e2]);
 assert(trueRow!==target);
 assert.equal(projected(trueRow,0),projected(target,0));
 assert.equal(projected(trueRow,1),projected(target,1));
 assert(projected(target,0)!==0n&&projected(target,1)!==0n);
}
// Compare the simple-path inequality with both expansion and direct Ising sums.
const es=[[0,1],[0,2],[1,2],[1,3],[2,4],[3,4],[3,5],[4,5],[0,5]];
for(let rep=0;rep<70;rep++){
 const t=es.map(()=>Number(rnd()>>>28)/16);
 let den=0, num=0;
 for(let m=0;m<(1<<es.length);m++){
   let degrees=0n,w=1;es.forEach(([u,v],j)=>{if((m>>j)&1){degrees^=pm([u,v]);w*=t[j];}});
   if(!degrees)den+=w;
   if(degrees===pm([0,5]))num+=w;
 }
 let dd=0,nn=0;
 for(let s=0;s<64;s++){
  const sig=(j)=>s&(1<<j)?-1:1;
  const w=es.reduce((x,[u,v],j)=>x*(1+t[j]*sig(u)*sig(v)),1);
  dd+=w;nn+=w*sig(0)*sig(5);
 }
 function paths(at,visited){
   if(at===5)return 1;
   let ans=0;es.forEach(([u,v],j)=>{const to=u===at?v:v===at?u:-1;if(to>=0&&!(visited&(1<<to)))ans+=t[j]*paths(to,visited|(1<<to));});return ans;
 }
 assert(Math.abs(nn/dd-num/den)<1e-13);
 assert(num/den<=paths(0,1)+1e-13);
 count.graphCorrelations++;
}

// Genuine Cartan plaquette: V=-I on every link. Two disjoint marks each have one defect.
for(const angle of [1/64,1/8,1/4,1/2]){
 const c=Math.cos(angle),s=Math.sin(angle);
 const zadd=([a,b],[x,y])=>[a+x,b+y],zsca=([a,b],k)=>[a*k,b*k],zmul=([a,b],[x,y])=>[a*x-b*y,a*y+b*x];
 const A=zsca(zadd([c,s],[-1,0]),.5), B=zsca(zadd([c,s],[1,0]),.5);
 for(let k=0;k<4;k++)for(let mask=0;mask<16;mask++){
   const signs=Array.from({length:4},(_,j)=>mask&(1<<j)?-1:1);
   const val=sgn=>signs.reduce((q,v,j)=>{
      const x=j===k?zadd(A,zsca(B,sgn*v)):[sgn*v,0];return zmul(q,j>=2?[x[0],-x[1]]:x);
   },[1,0])[0];
   const p=signs.reduce((x,y)=>x*y,1);
   assert(Math.abs(val(1)+val(-1)-(1+c)*p)<1e-13);
   assert(Math.abs(val(1)-val(-1)-(c-1)*p*signs[k])<1e-13);
   count.cartanSigns++;
 }
}
// Independent forest change-of-variables check in noncommuting S_3.
const permutations=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
const mult=(i,j)=>permutations.findIndex(v=>v.every((w,k)=>w===permutations[i][permutations[j][k]]));
const inv=i=>permutations.findIndex((_,j)=>mult(i,j)===0);
const forest=[[1,0,4],[1,2,5],[3,1,2]];
const out=new Map();
for(let n=0;n<6**4;n++){
 let j=n;const gs=Array.from({length:4},()=>{const v=j%6;j=Math.floor(j/6);return v});
 const k=forest.map(([a,b,u])=>mult(mult(gs[a],u),inv(gs[b]))).join();
 out.set(k,(out.get(k)??0)+1);count.forestOrbits++;
}
assert.equal(out.size,216);assert([...out.values()].every(v=>v===6));
for(let j=1;j<=100;j++){const d=j/200;assert(cap(d)>0&&cap(d)<=2*Math.PI**2/3*d**3);count.gaugeCaps++;}
console.log(JSON.stringify(count));
