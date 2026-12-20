"use strict";
let checks=0;
const ck=(ok,msg="assertion")=>{if(!ok)throw Error(msg);checks++};
const L=[16,8,8,8], s=[1,16,128,1024], N=L.reduce((a,b)=>a*b,1), P=32, period=2*P,area=L[2]*L[3];
const coord=(n,i)=>Math.floor(n/s[i])%L[i];
const next=(n,i)=>n+s[i]*(coord(n,i)===L[i]-1?1-L[i]:1);
const mod=(n,q)=>((n%q)+q)%q;
const phi=(w)=>mod(w+P,period)-P;
const rows=[];
for(let n=0;n<N;n++)for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)
 rows.push({n,i,j,edges:[4*n+i,4*next(n,i)+j,4*next(n,j)+i,4*n+j]});
function pval(u,{edges:e}){return phi(u[e[0]]+u[e[1]]-u[e[2]]-u[e[3]])}
function sign(w){ck(Math.abs(w)!==P/2,"unexpected zero trace");return Math.abs(w)>P/2?1:0}
function magnitude(w){const q=mod(w,P);return Math.min(q,P-q)}
const swapMask=n=>{const t=coord(n,0);return 1<=t&&t<=7};
function lift(k){
 const a=new Int16Array(4*N);
 for(let n=0;n<N;n++){
  const t=coord(n,0),x=coord(n,1);
  a[4*n]=(k[t]-k[(t+1)%16])*x;
  a[4*n+1]=x===7?8*k[t]:0;
 }return a
}
const a=new Int16Array(4*N),c=lift([0,0,0,1,2,3,4,4,4,4,4,3,2,1,0,0]);
const hst=[0,1,7,8];
for(const t of hst)for(let n=t;n<N;n+=L[0])for(let d=1;d<4;d++)ck(mod(c[4*n+d],P)===0,"not shared projected slice");
const glued=[Int16Array.from(a,(x,e)=>swapMask(e>>2)?c[e]:x),Int16Array.from(c,(x,e)=>swapMask(e>>2)?a[e]:x)];
const counts=[],weak=[];
for(const [id,u] of glued.entries()){
 const neg=[],minimumCases=[];
 for(const p of rows){
  const x=pval(a,p), y=pval(c,p), z=pval(u,p),zz=pval(glued[1-id],p);
  ck(sign(x)===0&&sign(y)===0,"original configurations not all positive");
  ck(magnitude(z)+magnitude(zz)===magnitude(x)+magnitude(y),"wrong inherited magnitude");
  ck(magnitude(z)<=1,"unexpected curvature");
  if(sign(z))neg.push(p);if(z!==0&&magnitude(z)===1)minimumCases.push(p);
 }
 ck(neg.length===area&&neg.every(p=>p.i===0&&p.j===1&&magnitude(pval(u,p))===0),"cut sheet count");
 ck(new Set(neg.map(p=>coord(p.n,0))).size===1);
 const start=coord(neg[0].n,0),end=coord(minimumCases[0].n,0),column=coord(minimumCases[0].n,1);
 ck(column===0,"unexpected fixture first weak column");
 // Move the sheet both in space and time using a centre primitive on a spanning strip.
 // First move from the original spatial seam to x=0 with temporal links on the cut.
 let move=Int16Array.from(u);
 for(let n=0;n<N;n++)if(coord(n,0)===start&&coord(n,1)===0)move[4*n]+=P;
 // Then change its time coordinate, using spatial links at x=0.
 for(let t=(start+1)%16;t!==(end+1)%16;t=(t+1)%16)
   for(let n=t;n<N;n+=16)if(coord(n,1)===0)move[4*n+1]+=P;
 const shifted=rows.filter(p=>sign(pval(move,p)));
 ck(shifted.length===area&&shifted.every(p=>magnitude(pval(move,p))===1),"minimum weight sheet not reached");
 weak.push([start,end,shifted.length]);counts.push(neg.length);
 // Independent parity under arbitrary centre lifts; count each complete t-x1 plane.
 let rng=123+id;
 for(let rep=0;rep<12;rep++){
  const w=Int16Array.from(u,x=>{rng=(Math.imul(rng,1664525)+1013904223)>>>0;return x+P*(rng>>>31)});
  const parity=new Uint8Array(area);
  for(const p of rows)if(p.i===0&&p.j===1)parity[coord(p.n,2)+8*coord(p.n,3)]^=sign(pval(w,p));
  for(const x of parity)ck(x===1,"centre relift changed temporal-spatial parity");
 }
}
const d=lift([0,0,0,1,2,1,0,0,0,0,0,1,2,1,0,0]);
for(let twist=0;twist<8;twist++){
 const vertex=Uint8Array.from({length:N},(_,n)=>(Math.imul(n+1,0x45d9f3b)>>>13)&1);
 const z=Uint8Array.from({length:4*N},(_,e)=>{
  const n=e>>2,i=e%4,closed=i>0&&coord(n,i)===L[i]-1?(twist>>(i-1))&1:0;
  return vertex[n]^vertex[next(n,i)]^closed
 });
 const b=Int16Array.from(d,(x,e)=>x+P*z[e]);
 const K=(u,e)=>phi(u[e]+P*z[e]);
 const t1=Int16Array.from(a,(x,e)=>swapMask(e>>2)?K(b,e):x);
 const t2a=Int16Array.from(b,(x,e)=>swapMask(e>>2)?a[e]:K(b,e));
 const t2=Int16Array.from(t2a,(x,e)=>phi(x+P*z[e]));
 const back1=Int16Array.from(t1,(x,e)=>swapMask(e>>2)?K(t2,e):x);
 const back2=Int16Array.from(t2,(x,e)=>phi((swapMask(e>>2)?t1[e]:K(t2,e))+P*z[e]));
 for(let e=0;e<4*N;e++){
  ck(back1[e]===phi(a[e])&&back2[e]===phi(b[e]),"not involutive");
  ck(mod(t1[e],P)===mod(swapMask(e>>2)?b[e]:a[e],P));
 }
 for(const p of rows){
  ck(pval(d,p)===pval(b,p),"not flat multiplier");
  const x=[pval(a,p),pval(b,p)].sort((a,b)=>a-b).join(),y=[pval(t1,p),pval(t2,p)].sort((a,b)=>a-b).join();
  ck(x===y,"aligned cut changed pair face multiset");
 }
}

// Exact Q8 lifts: two flat unguided Wilson configurations with unequal relative
// collar holonomies, obtained by an ordinary SU(2) gauge transformation.
function qm(a,b){
 const q=a&3,r=b&3,sign=(a^b)&4;
 if(!q)return sign^r;if(!r)return sign^q;if(q===r)return sign^4;
 return sign^(q^r)^((q%3)+1===r?0:4)
}
const qi=x=>(x&3)?x^4:x;
const x1=3,x0=1;
const u=Uint8Array.from({length:4*N},(_,e)=>e%4===1&&coord(e>>2,1)===7?x1:0);
const g=n=>{const t=coord(n,0);return t>=4&&t<=10?x0:0};
const v=Uint8Array.from(u,(x,e)=>qm(qm(g(e>>2),x),qi(g(next(e>>2,e%4)))));
function qp(src,p){
 const e=p.edges;
 return qm(qm(qm(src[e[0]],src[e[1]]),qi(src[e[2]])),qi(src[e[3]]))
}
for(const p of rows)ck(qp(u,p)===0&&qp(v,p)===0,"flat original had nonidentity plaquette");
for(const t of hst)for(let n=t;n<N;n+=L[0])for(let d=1;d<4;d++)ck((v[4*n+d]&3)===(u[4*n+d]&3),"flat projected strips differ");
const flatGlues=[Uint8Array.from(u,(x,e)=>swapMask(e>>2)?v[e]:x),Uint8Array.from(v,(x,e)=>swapMask(e>>2)?u[e]:x)];
const flatCounts=[];
for(const f of flatGlues){
 const parity=new Uint8Array(area);let neg=0;
 for(const p of rows){
  const w=qp(f,p);ck(w===0||w===4,"SO3 glue not flat");
  if(w===4){ck(p.i===0&&p.j===1);parity[coord(p.n,2)+8*coord(p.n,3)]^=1;neg++}
 }
 ck(neg===area);for(const q of parity)ck(q===1);
 let h0=0,h1=0,n=0;for(let i=0;i<L[0];i++){h0=qm(h0,f[n*4]);n=next(n,0)}
 n=0;for(let i=0;i<L[1];i++){h1=qm(h1,f[n*4+1]);n=next(n,1)}
 ck(qm(qm(qm(h0,h1),qi(h0)),qi(h1))===4,"nontrivial corner commutator was not -I");
 flatCounts.push(neg);
}


const clean=(x,e)=>qm(qm(qi(g(e>>2)),x),g(next(e>>2,e%4)));
const unclean=(x,e)=>qm(qm(g(e>>2),x),qi(g(next(e>>2,e%4))));
let correctedFlatNeg=0;
const stab1=Uint8Array.from(u,(x,e)=>swapMask(e>>2)?clean(v[e],e):x);
const stab2=Uint8Array.from(v,(x,e)=>unclean(swapMask(e>>2)?u[e]:clean(x,e),e));
for(let e=0;e<u.length;e++)ck(clean(v[e],e)===u[e],"gauge stabilizer did not align flat strips");
for(const p of rows) {ck(qp(stab1,p)===0&&qp(stab2,p)===0,"stabilizer corrected cost not zero");correctedFlatNeg+=qp(stab1,p)===4?1:0}
ck(correctedFlatNeg===0);
console.log(JSON.stringify({correctedFlatNeg,flatCounts,checks,torus:L,unmatchedMinimumNegativePlaquettes:counts,minimizedSheets:weak,matchedClasses:8,reliftsPerUnmatchedCopy:12,temporalSpatialPlanes:area,exponentUnit:"pi/32",paidBy:"finite analytic Wilson trace deficit, not fixture probability"}));
