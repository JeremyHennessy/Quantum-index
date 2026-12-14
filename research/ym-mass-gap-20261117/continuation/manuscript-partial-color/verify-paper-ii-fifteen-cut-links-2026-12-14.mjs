// Node.js; exact original four-leaf chart; no external packages.
const edges=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)edges.push([i,j]);
const bracket=(i,j)=>6*i+j, B=32;
function* basis(D, i=0, stack=[], p=[]){
 if(i===6){if(!stack.length)yield p;return;}
 if(D[i]<0)return;
 const rest=D.slice(i+1).reduce((a,b)=>a+b,0);
 for(let c=0;c<=Math.min(D[i],stack.length);c++){
  if(stack.length+D[i]-2*c>rest)continue;
  const t=stack.slice(),v=p.slice();
  for(let k=0;k<c;k++)v.push(bracket(t.pop(),i));
  for(let k=c;k<D[i];k++)t.push(i);
  yield* basis(D,i+1,t,v);
 }
}
function dim(d){
 if(d.some(x=>x<0))return 0;
 let w=new Map([[0,1]]);
 for(const t of d){const z=new Map;for(const [j,c] of w)for(let k=-t;k<=t;k+=2)z.set(j+k,(z.get(j+k)||0)+c);w=z;}
 return (w.get(0)||0)-(w.get(2)||0);
}
function cols(D, Q, cuts, rev){
 const R=D.slice();
 for(const I of cuts)for(const k of edges[I])R[k]-=Q[I];
 if(R.some(x=>x<0))return [];
 const ans=[];
 for(const p of basis(rev?R.slice().reverse():R)){
  const f=p.map(i=>rev?bracket(5-i%6,5-Math.floor(i/6)):i);
  for(const I of cuts)for(let q=0;q<Q[I];q++)f.push(bracket(...edges[I]));
  let a=new Map([[0,1n]]);
  for(const u of f){
   const i=Math.floor(u/6),j=u%6, t=j<2?0:B**(j-2),s=i<2?0:B**(i-2);
   if(i===0&&j===1)continue;
   if(i===0){a=new Map([...a].map(([k,v])=>[k+t,v]));continue;}
   if(i===1){a=new Map([...a].map(([k,v])=>[k,-v]));continue;}
   const b=new Map;
   function add(k,v){const val=(b.get(k)||0n)+v;if(val)b.set(k,val);else b.delete(k);}
   for(const [k,v] of a){add(k+t,v);add(k+s,-v);}
   a=b;
  }
  ans.push(a);
 }
 if(ans.length!==dim(R))throw Error("wrong exact noncrossing dimension");
 return ans;
}
function rankQ(C){
 const Z=new Map;
 const gcd=(a,b)=>{if(a<0n)a=-a;if(b<0n)b=-b;while(b)[a,b]=[b,a%b];return a;};
 for(const d of C){
  const v=new Map(d);
  while(v.size){
   let k=Math.max(...v.keys()), z=Z.get(k);
   if(!z){Z.set(k,v);break;}
   const u=v.get(k),a=z.get(k);
   for(const [l,c] of v)v.set(l,a*c);
   for(const [l,c] of z){const x=(v.get(l)||0n)-u*c;if(x)v.set(l,x);else v.delete(l);}
   let g=0n;for(const v0 of v.values()){g=gcd(g,v0);if(g===1n)break;}
   if(g>1n)for(const [l,c] of v)v.set(l,c/g);
  }
 }
 return Z.size;
}
function rankF(C,p){
 const O=new Map;
 function pw(a,k){let b=1;for(;k;k>>=1,a=a*a%p)if(k&1)b=b*a%p;return b;}
 for(const d of C){
  const a=new Map([...d].map(([k,x])=>[k,(Number(x%BigInt(p))+p)%p]).filter(x=>x[1]));
  while(a.size){
   let k=Math.max(...a.keys()), b=O.get(k),x=a.get(k);
   if(!b){const y=pw(x,p-2);for(const [i,h] of a)a.set(i,h*y%p);O.set(k,a);break;}
   for(const [i,h] of b){const v=((a.get(i)||0)-x*h)%p;if(v)a.set(i,(v+p)%p);else a.delete(i);}
  }
 }
 return O.size;
}
const dis=(i,j)=>edges[i].every(k=>!edges[j].includes(k));
const deg=(D,Q,List)=>{let r=D.slice();for(const i of List)for(const j of edges[i])r[j]-=Q[i];return r;};
function calc(n,delta,eps,p,rev,all=false){
 const R=[0,0,delta,0,0,eps],q=Math.floor(n/8),D=R.map(x=>n+2*x),Q=edges.map(([i,j])=>n-q+R[i]+R[j]),f=C=>p?rankF(C,p):rankQ(C);
 const u=edges.map((_,i)=>dim(deg(D,Q,[i]))),degs=[];
 for(let i=0;i<15;i++){
  const J=edges.map((_,j)=>j).filter(j=>dis(i,j));
  const c=J.flatMap(j=>cols(D,Q,[i,j],rev));
  let expected=c.length;
  for(const j of J)for(const k of J)if(j<k&&dis(j,k))expected-=dim(deg(D,Q,[i,j,k]));
  const z=f(c);if(z!==expected)throw Error("link rank failed "+[n,delta,eps,i,z,expected]);degs.push(z);
 }
 let whole=null;
 if(all){
  let expect=u.reduce((a,b)=>a+b,0);
  for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)if(dis(i,j)){
    expect-=dim(deg(D,Q,[i,j]));
    for(let k=j+1;k<15;k++)if(dis(i,k)&&dis(j,k))expect+=dim(deg(D,Q,[i,j,k]));
  }
  whole={rank:f(edges.flatMap((_,i)=>cols(D,Q,[i],rev))),expect};
  if(whole.rank>expect)throw Error("full rank exceeds alternating bound");
 }
 return {n,delta,eps,p,rev,links:degs,whole,ambient:dim(D)};
}

function selected(n,d,e,js,p=0,rev=false){
 const R=[0,0,d,0,0,e],q=Math.floor(n/8),D=R.map(x=>n+2*x),Q=edges.map(([a,b])=>n-q+R[a]+R[b]);
 const J=edges.map((v,i)=>js.includes(v.join(""))?i:-1).filter(i=>i>=0);
 let bound=J.reduce((a,i)=>a+dim(deg(D,Q,[i])),0);
 for(const i of J)for(const j of J)if(j>i&&dis(i,j)){
   bound-=dim(deg(D,Q,[i,j]));
   for(const k of J)if(k>j&&dis(i,k)&&dis(j,k))bound+=dim(deg(D,Q,[i,j,k]));
 }
 const C=J.flatMap(i=>cols(D,Q,[i],rev)),rank=p?rankF(C,p):rankQ(C);
 if(rank>bound)throw Error("unexpected excess");
 return {J:js,rank,bound,defect:bound-rank};
}
const old=["02","03","04","05","12","13","14","15","23","24","01"], extra=["25","34","35","45"];
const cases=[];
for(const [d,e] of [[0,0],[1,0],[0,1],[1,1]])cases.push(calc(8,d,e,0,false,true));
for(const x of extra)cases.push(selected(8,0,0,[...old,x]));
for(const x of extra)cases.push(selected(8,0,0,[...old,...extra.filter(y=>y!==x)]));
for(let i=0;i<extra.length;i++)for(let j=i+1;j<extra.length;j++)cases.push(selected(8,0,0,[...old,extra[i],extra[j]]));
const cap=[300,305,305,306], got=[295,300,300,305];
for(let i=0;i<4;i++)if(cases[i].whole.rank!==got[i]||cases[i].whole.expect!==cap[i])throw Error("characteristic-zero full rank");
const actual=cases.slice(4).map(x=>x.defect), expected=[0,1,0,0,2,2,2,2,1,1,1,1,1,0];
if(String(actual)!==String(expected))throw Error("characteristic-zero subfamily rank");
for(const [d,e] of [[0,0],[1,0],[0,1],[1,1]])for(const [p,r] of [[10007,false],[65521,true]]){
 const k=cases.find(x=>x.delta===d&&x.eps===e), z=calc(8,d,e,p,r,true);
 if(z.whole.rank!==k.whole.rank||String(z.links)!==String(k.links))throw Error("independent modular readback");
}
console.log({exactLinkRanks:60, exactFullRanks:4, exactSubfamilies:14, modularFullRanks:8, cases});
// Independent S6 character obstruction on the actual equal-label n=8 pair-only grading.
function* perms(A){if(!A.length){yield [];return;}for(let i=0;i<A.length;i++)for(const t of perms(A.filter((_,j)=>i!==j)))yield [A[i],...t];}
const range=Array.from({length:6},(_,i)=>i),P=[...perms(range)];
function sign(p){let s=1;for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++)if(p[i]>p[j])s=-s;return s;}
function* partitions(n,m=n){if(n===0){yield [];return;}for(let t=Math.min(n,m);t>=1;t--)for(const r of partitions(n-t,t))yield [t,...r];}
const typ=[...partitions(6)], byType=new Map;
function cycles(p){const s=new Set,a=[];for(const i of range)if(!s.has(i)){let j=i,b=[];while(!s.has(j)){s.add(j);b.push(j);j=p[j];}a.push(b);}return a;}
for(const p of P){const C=cycles(p),k=C.map(x=>x.length).sort((a,b)=>b-a).join(",");if(!byType.has(k))byType.set(k,{p,C,n:0});byType.get(k).n++;}
function *matchings(i=0,L=[],V=0){
 if(i===edges.length){yield L;return;}
 yield*matchings(i+1,L,V);
 const [a,b]=edges[i],m=(1<<a)|(1<<b);
 if(!(V&m))yield*matchings(i+1,[...L,i],V+m);
}
const ML=[...matchings()], emap=new Map(edges.map((e,i)=>[e.join(""),i]));
function spanTrace(C,r){
 let t=new Map([[0,1]]);
 for(const c of C){const next=new Map,d=r[c[0]];if(c.some(i=>r[i]!==d))throw Error("non-invariant residual degree");for(const [j,n] of t)for(let k=-d;k<=d;k+=2){const u=j+c.length*k;next.set(u,(next.get(u)||0)+n);}t=next;}
 return (t.get(0)||0)-(t.get(2)||0);
}
function virtual(n,q,p,C){
 let ret=0,m=n-q;
 for(const L of ML){
  const img=L.map(i=>{const [a,b]=edges[i];return emap.get([p[a],p[b]].sort().join(""));});if(img.some(i=>!L.includes(i)))continue;
  const d=Array(6).fill(n);let sgn=sign(img.map(i=>L.indexOf(i)))*(-1)**L.length;
  for(const i of L){const [a,b]=edges[i];d[a]-=m;d[b]-=m;if(p[a]>p[b])sgn*=(-1)**m;}
  ret+=sgn*spanTrace(C,d);
 }
 return ret;
}
function schar(lambda,mu){
 let tgt=range.map(i=>(lambda[i]||0)+5-i);
 let mon=new Map([[0,1]]), b=range.map(i=>8**i);
 for(const w of mu){
  const neo=new Map;
  for(const [k,n] of mon)for(const x of b){const j=k+w*x;neo.set(j,(neo.get(j)||0)+n);}
  mon=neo;
 }
 let chi=0;
 for(const p of P){let k=0;for(const i of range){const a=tgt[i]-(5-p[i]);if(a<0||a>6){k=-1;break;}k+=a*b[i];}chi+=sign(p)*(mon.get(k)||0);}
 return chi;
}
const S=typ.map(l=>[...byType.values()].map(({C})=>schar(l,C.map(x=>x.length))));
const CL=[...byType.values()];
const ip=(a,b)=>a.reduce((h,x,i)=>h+x*b[i]*CL[i].n,0)/720;
for(let i=0;i<S.length;i++)for(let j=0;j<S.length;j++)if(ip(S[i],S[j])!==Number(i===j))throw Error("character orthogonality");
function isotypic(n,q){
 const a=CL.map(({p,C})=>virtual(n,q,p,C));
 const m=S.map(x=>ip(a,x));
 if(m.some(x=>!Number.isInteger(x)))throw Error("non-integral virtual decomposition");
 const id=CL.findIndex(t=>t.C.length===6);
 return {n,q,dim:a[id],negative:typ.flatMap((l,i)=>m[i]<0?[{l,m:m[i],d:S[i][id]}]:[]),m};
}
const scans=[8,9,10,12,15,16,20,24,32].map(n=>isotypic(n,Math.floor(n/8)));
if(scans[0].dim!==69||scans[0].negative.length!==1||String(scans[0].negative[0].l)!=="2,1,1,1,1"||scans[0].negative[0].m!==-1||scans[0].negative[0].d!==5)throw Error("pair-only S6 obstruction");
console.log(scans);
