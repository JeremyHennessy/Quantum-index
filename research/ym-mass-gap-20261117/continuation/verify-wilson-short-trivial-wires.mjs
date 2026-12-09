import assert from 'node:assert/strict';
const fact=n=>{let p=1n;for(let i=2;i<=n;i++)p*=BigInt(i);return p};
const reduction=w=>{const s=[];for(const a of w){if(s.at(-1)===-a)s.pop();else s.push(a)}return s.length};
const rev=w=>w.map(x=>-x).reverse();
const roots=(w,needle)=>{
 if(w.length!==needle.length)return 0;
 let n=0;for(const c of [w,rev(w)])for(let i=0;i<c.length;i++){
  if(needle.every((p,k)=>p===c[(i+k)%c.length]))n++;
 }
 return n;
};
function enumeration(vertices,edges,m,needles){
 const legs=[],at=Array.from({length:vertices},()=>[]);
 for(const [e,[x,y]] of edges.entries())for(let k=0;k<m[e];k++){
  const j=legs.length;legs.push([j+1,e+1],[j,-e-1]);at[x].push(j);at[y].push(j+1);
 }
 if(at.some(x=>x.length%2))return {coef:0n,marked:0n,scanned:0};
 const pair=[],result={coef:0n,marked:0n,scanned:0};
 function visit(){
  const seen=new Set(),circuits=[];
  for(let i=0;i<legs.length;i++){
   if(seen.has(i))continue;
   let j=i,w=[];
   do{const [other,e]=legs[j];seen.add(j);seen.add(other);w.push(e);j=pair[other];}while(j!==i);
   circuits.push(w);
  }
  // An independent nonlinear spectator weight: ignore freely trivial words
  // only. This makes an incorrect replacement of the retained weight detectable.
  const likelihood=BigInt(1+circuits.filter(w=>reduction(w)>0).reduce((s,w)=>s+w.length*w.length,0));
  const weight=(4n**BigInt(circuits.length))*likelihood;
  result.coef+=weight;result.scanned++;
  if(needles.length===1)result.marked+=weight*BigInt(circuits.reduce((acc,w)=>acc+roots(w,needles[0]),0));
  if(needles.length===2)for(const [i,w] of circuits.entries())for(const [j,y] of circuits.entries())if(i!==j){
   result.marked+=weight*BigInt(roots(w,needles[0])*roots(y,needles[1]));
  }
 }
 function choose(x,rest=at[x]||[]){
  if(x===vertices){visit();return}
  if(!rest.length){choose(x+1);return}
  const [i,...r]=rest;
  for(let k=0;k<r.length;k++){const j=r[k];pair[i]=j;pair[j]=i;choose(x,r.filter((_,l)=>l!==k))}
 }
 choose(0);
 return result;
}
const fixtures=[
 {v:2,e:[[0,1]],m:[[0],[1],[2],[4],[6]],w:[[[1,-1]],[[1,-1],[1,-1]]]},
 {v:3,e:[[0,1],[1,2]],m:[[0,0],[2,0],[0,2],[2,2],[1,1]],w:[[[1,-1]],[[1,2,-2,-1]],[[1,2,-2,-1],[2,-2]],[[1,-1],[2,-2]]]},
 {v:3,e:[[0,1],[1,2],[2,0]],m:[[0,0,0],[1,1,1],[2,0,0],[2,2,0],[2,2,2]],w:[[[1,-1]],[[1,2,-2,-1]],[[1,-1],[2,-2]],[[2,-2],[2,-2]]]}
];
let checked=0,enumerated=0,nonzero=0;
for(const f of fixtures)for(const m of f.m){
 const base=enumeration(f.v,f.e,m,[]);enumerated+=base.scanned;
 for(const words of f.w){
  const q=m.map((_,i)=>words.flat().filter(x=>Math.abs(x)===i+1).length);
  if(m.reduce((a,b)=>a+b,0)+q.reduce((a,b)=>a+b,0)>8)continue;
  const n=m.map((x,i)=>x+q[i]),hit=enumeration(f.v,f.e,n,words);
  const rel=n.reduce((p,x,i)=>p*fact(x)/fact(m[i]),1n);
  assert.equal(hit.marked,4n**BigInt(words.length)*base.coef*rel);
  checked++;enumerated+=hit.scanned;if(hit.marked>0n)nonzero++;
 }
}
assert.equal(roots([1,-1],[1,-1]),2);
assert.equal(roots([1,2,-2,-1],[1,2,-2,-1]),2);
assert(reduction([1,2,-2,-1])===0&&reduction([1,2,3])===3);
let tails=0;
for(let j=1;j<=250;j++){
 const k=BigInt(j),b=4n*k,good=4n+2n*k;
 // beta/(4+2k) <=2 throughout the admissible vertex sector.
 assert(b<=2n*good);
 const s=j/(4*250),t=-Math.log1p(-s);
 assert(-s+t/2<=-s/3+1e-15);
 tails++;
}
console.log(JSON.stringify({checked,enumerated,nonzero,tails}));
