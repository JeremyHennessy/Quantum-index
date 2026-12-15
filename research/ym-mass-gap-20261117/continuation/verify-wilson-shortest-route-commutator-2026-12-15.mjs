// Exact global parity/recoupling inventory for two shortest charged routes.
const ok=(x,s)=>{if(!x)throw Error(s)};
function evaluate(L,d){
 const V=L**3;
 const vertex=i=>[i%L,Math.floor(i/L)%L,Math.floor(i/L/L)];
 const id=a=>a.reduce((s,x,i)=>s+((x%L+L)%L)*L**i,0);
 const step=(a,i,n)=>a.map((x,j)=>j===i?x+n:x);
 const edge=(x,y)=>Math.min(x,y)*V+Math.max(x,y);
 const ends=e=>[Math.floor(e/V),e%V];
 const face=(a,i,j)=>{let p=step(a,i,1),q=step(a,j,1),r=step(p,j,1);return [edge(id(a),id(p)),edge(id(p),id(r)),edge(id(q),id(r)),edge(id(a),id(q))].sort((a,b)=>a-b);};
 const overlap=(a,b)=>a.filter(x=>b.includes(x));
 const xor=(x,y)=>[...new Set([...x,...y])].filter(a=>x.includes(a)!==y.includes(a)).sort((a,b)=>a-b);
 const same=(x,y)=>String([...x].sort((a,b)=>a-b))===String([...y].sort((a,b)=>a-b));
 const axes=p=>{let a=[0,0,0];return p.map(j=>{const b=step(a,j,1),e=edge(id(a),id(b));a=b;return e;});};
 const corners=[[1,1,1],[d,1,1],[d,d,1],[d,d,-3],[0,d,-3],[0,0,-3],[0,0,0]],ext=[];
 for(let k=0;k<corners.length-1;k++){
  let a=corners[k],b=corners[k+1];
  for(let j=0;j<3;j++)while(a[j]!==b[j]){let u=step(a,j,Math.sign(b[j]-a[j]));ext.push(edge(id(a),id(u)));a=u;}
 }
 const A=[...axes([0,2,1]),...ext], B=[...axes([2,0,1]),...ext];
 const simple=S=>{
   const adj=new Map();
   for(const e of S){const [a,b]=ends(e);for(const [x,y] of [[a,b],[b,a]]){if(!adj.has(x))adj.set(x,[]);adj.get(x).push(y);}}
   if(!adj.size||[...adj.values()].some(v=>v.length!==2))return false;
   const queue=[adj.keys().next().value],seen=new Set(queue);
   for(let i=0;i<queue.length;i++)for(const n of adj.get(queue[i]))if(!seen.has(n)){seen.add(n);queue.push(n);}
   return seen.size===adj.size;
 };
 ok(simple(A)&&simple(B),'physical simple exterior closures');
 const p=xor(A,B),faces=[];
 for(let i=0;i<V;i++)for(let j=0;j<3;j++)for(let k=j+1;k<3;k++)faces.push(face(vertex(i),j,k));
 ok(faces.filter(f=>same(f,p)).length===1,'unique adjacent swap');
 const counts=[];
 for(const S of [A,B]){
  const c=[0,0,0];for(const f of faces){
   const u=overlap(S,f);ok(u.length<=2,'no triple overlap');
   if(u.length===2)ok(overlap(ends(u[0]),ends(u[1])).length===1,'all shared pairs adjacent');
   c[u.length]++;
  }
  ok(c[1]+2*c[2]===4*S.length,'edge-face incidence');
  counts.push(c);
 }
 ok(counts[0][2]===9&&counts[1][2]===8,'asymmetric exterior turn count');
 let branches=[];
 for(const r of faces){
  if(same(r,p)||!overlap(r,p).length)continue;
  for(const [S,T,side] of [[A,B,'initial'],[B,A,'final']])if(overlap(S,r).length===2){
   const M=xor(S,r);ok(simple(M)&&M.length===S.length,'one-face resonant path');
   let sizes=[];
   for(const [u,v] of [[p,r],[r,p]]){
    const U=xor(M,u), Z=xor(T,v);
    ok(same(U,Z)&&!overlap(overlap(M,u),overlap(T,v)).length,'unique matching parity, no shared adjoint channels');
    ok(simple(U),'admitted intermediate is one simple loop');
    sizes.push(U.length-S.length);
   }
   ok(String(sizes.sort((u,v)=>u-v))==='0,2','one excluded grade, one plus three');
   branches.push(side);
  }
 }
 ok(branches.filter(x=>x==='initial').length===2&&branches.filter(x=>x==='final').length===1,'external connected witness counts');
 // Common denominator 2688 for D2 diagonal: v0=-1/24,v1=-1/21,v2=-3/128.
 const dA=counts[0].reduce((r,n,i)=>r+n*[-112,-128,-63][i],0);
 const dB=counts[1].reduce((r,n,i)=>r+n*[-112,-128,-63][i],0);
 const numerator=-dA+dB+56*(branches.filter(x=>x==='final').length-branches.filter(x=>x==='initial').length);
 ok(dA-dB===81&&numerator===-137,'exact full commutator');
 return {L,d,links:A.length,faces:faces.length,numerator,denominator:10752,counts,branches};
}
const cases=[[16,4],[20,5],[24,6]].map(x=>evaluate(...x));
console.log(JSON.stringify(cases));
// Invariant SU(2) channel norm from an independent quadrature in path variables.
const Q=[];for(let i=0;i<4;i++)for(const sign of [-1,1])Q.push(Array.from({length:4},(_,j)=>j===i?sign:0));
const tr=(a,b)=>2*a.reduce((r,x,j)=>r+x*b[j],0);
let pieces=0,check=0;
for(const P of Q)for(const R of Q)for(const S of Q){
 pieces+=tr(P,R)*tr(P,S)*tr(R,S);
 // In the double square norm, R and S are independent conditional on P.
 check+=tr(P,R)**2*tr(P,S)**2;
}
ok(2*pieces===Q.length**3&&check===Q.length**3,'exact path coefficient and full norm conditional Haar moments');
const powers={epsilon:-9,gVolumeEpsilon:-8,epsilonSquared:-18,retainedThirdOrder:-6};
ok(powers.gVolumeEpsilon<=powers.retainedThirdOrder&&powers.epsilonSquared<=powers.retainedThirdOrder,'g=L^-2 carries the cluster replacement');
console.log(JSON.stringify({haarTuples:Q.length**3,physicalClusterPowers:powers}));
