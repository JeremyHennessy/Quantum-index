// Independent original spinor chart, without the Segre quotient, for pair-overlap relations.
const prim=65521,B=32,p=x=>((x%prim)+prim)%prim,W=[1,32,1024],zero=new Map(),one=new Map([[0,1]]),v=i=>new Map([[W[i],1]]);
const check=(x,m)=>{if(!x)throw Error(m)};
function ins(R,k,x){const y=p((R.get(k)||0)+x);if(y)R.set(k,y);else R.delete(k);}
const add=(A,B,c=1)=>{const R=new Map(A);for(const[k,x]of B)ins(R,k,c*x);return R;};
const mul=(A,B)=>{const R=new Map();for(const[i,x]of A)for(const[j,y]of B)ins(R,i+j,x*y);return R;};
const pow=(A,n)=>{let r=one;for(let i=0;i<n;i++)r=mul(r,A);return r;};
const x=[zero,one,one,one,one,one],y=[one,zero,one,v(0),v(1),v(2)],E=[];
const inv=(n)=>{let a=n,r=1;for(let t=prim-2;t;t>>=1){if(t&1)r=p(r*a);a=p(a*a)}check(p(r*n)===1,"inverse");return r;};
const mx=T=>{let j=-1;for(const k of T.keys())if(k>j)j=k;return j;};
function insert(A,r){while(r.size){const j=mx(r),a=r.get(j),v=A.get(j);if(!v){const m=inv(a);A.set(j,new Map([...r].map(([k,x])=>[k,p(x*m)])));return true;}
 for(const[k,x]of v)ins(r,k,-a*x);
}return false;}
const bracket=Array.from({length:6},(_,i)=>Array.from({length:6},(_,j)=>add(mul(x[i],y[j]),mul(x[j],y[i]),-1)));
for(const i of [0,1])for(const j of [2,3,4,5])E.push([i,j]);E.push([0,1],[2,3]);
const dis=(e,f)=>e.every(i=>!f.includes(i));
const pairs=[];const triples=[];
for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++)if(dis(E[i],E[j])){
 pairs.push([i,j]);for(let k=j+1;k<E.length;k++)if(dis(E[i],E[k])&&dis(E[j],E[k]))triples.push([i,j,k]);
}
check(pairs.length===17&&triples.length===2,"graph");
check(triples[0].filter(x=>triples[1].includes(x)).length<2,"independent cycle families");
function noncrossing(deg){
 const out=[];function go(i,S,A){
  if(i===6){if(S.length===0)out.push(A);return;}
  for(let closes=0;closes<=Math.min(deg[i],S.length);closes++){
    const a=S.slice(0,S.length-closes),f=S.slice(S.length-closes).map(j=>[j,i]);
    a.push(...Array(deg[i]-closes).fill(i));go(i+1,a,[...A,...f]);
  }
 }go(0,[],[]);return out;
}
function dim(ds){
 let D=[1n];for(const t of ds){const S=Array(D.length+t).fill(0n);for(let i=0;i<D.length;i++)for(let j=0;j<=t;j++)S[i+j]+=D[i];D=S;}
 const n=(D.length-1)/2;return Number(D[n]-(D[n-1]??0n));
}
const mom=n=>((n+1)**3+n+1)/2;
const fm=n=>n*32*32+n*32+n;
function bare(mm){return mm.reduce((P,[i,j])=>mul(P,bracket[i][j]),one);}
function spec(n,q){
 const m=n-q,Z=new Map(),joint=new Map(),Bcap=32768;
 const aa=mom(n),sp=dim([q,q,n,n,n,n]),dd=dim([q,q,q,q,n,n]),tt=dim([q,q,q,q,q,q]);
 const singles=[];
 const f=E.map(([i,j])=>pow(bracket[i][j],m));
 for(let j=0;j<E.length;j++){
  const d=Array(6).fill(n);for(const a of E[j])d[a]=q;const U=new Map();
  for(const M of noncrossing(d)){
   const b=mul(f[j],bare(M));insert(U,new Map(b));insert(joint,new Map(b));
  }
  check(U.size===sp,"all original single ranges");singles.push(U.size);
 }
 for(const [i,j] of pairs){
  const d=Array(6).fill(n);for(const a of [...E[i],...E[j]])d[a]=q;
  const f2=mul(f[i],f[j]),two=new Map();
  for(const M of noncrossing(d)){
   const b=mul(f2,bare(M));check(mx(b)<=fm(n),"multidegree");insert(two,new Map(b));
   const c=new Map();for(const [k,x] of b){ins(c,i*Bcap+k,x);ins(c,j*Bcap+k,-x);}
   insert(Z,c);
  }
  check(two.size===dd,"all original disjoint double ranges");
 }
 const upper=17*dd-2*tt;check(Z.size===upper,"certified upper for relation image");
 return {n,q,ambient:aa,single:sp,double:dd,triple:tt,rankDirect:joint.size,matchingOverlapRelations:Z.size,relationQuotient:10*sp-joint.size-Z.size};
}
const edgeIx=new Map(E.map(([i,j],k)=>[i+":"+j,k]));
const mapedge=(g,e)=>{const a=g[E[e][0]],b=g[E[e][1]];return edgeIx.get(Math.min(a,b)+":"+Math.max(a,b));};
const block=32768;
const put=(F,P,i,c=1)=>{for(const[k,x]of P)ins(F,block*i+k,c*x);return F;};
const gWord=(M,g)=>M.reduce((P,[i,j])=>mul(P,bracket[g[i]][g[j]]),one);
function symmetry(n,q,mask,known){
 const g=[0,1,2,3,4,5];for(let i=0;i<3;i++)if(mask&(1<<i))[g[2*i],g[2*i+1]]=[g[2*i+1],g[2*i]];
 const gp=E.map((_,i)=>mapedge(g,i));check(gp.every((x,i)=>Number.isInteger(x)&&gp[x]===i),"true graph involution");
 const m=n-q,A=[new Map(),new Map()],Y=[new Map(),new Map()],R=[new Map(),new Map()];
 const f=E.map(([i,j])=>pow(bracket[i][j],m)), ff=E.map(([i,j])=>pow(bracket[g[i]][g[j]],m));
 for(let i=0;i<E.length;i++){
  const d=Array(6).fill(n);for(const a of E[i])d[a]=q;
  for(const M of noncrossing(d)){
   const P=mul(f[i],bare(M)),Q=mul(ff[i],gWord(M,g));
   for(let s=0;s<2;s++){
    const si=1-2*s;
    insert(A[s],put(put(new Map(),P,i),Q,gp[i],si));
    insert(Y[s],add(P,Q,si));
   }
  }
 }
 for(const [i,j]of pairs){
  const d=Array(6).fill(n);for(const a of [...E[i],...E[j]])d[a]=q;
  const f2=mul(f[i],f[j]),g2=mul(ff[i],ff[j]);
  for(const M of noncrossing(d)){
   const P=mul(f2,bare(M)),Q=mul(g2,gWord(M,g));
   for(let s=0;s<2;s++){const si=1-2*s;insert(R[s],put(put(put(put(new Map(),P,i),P,j,-1),Q,gp[i],si),Q,gp[j],-si));}
  }
 }
 const dom=A.map(x=>x.size),rem=Y.map(x=>x.size),over=R.map(x=>x.size);
 const sum=z=>z[0]+z[1];
 check(sum(dom)===known[0]&&sum(rem)===known[1]&&sum(over)===known[2],"exact totals lock each characteristic-zero sector");
 const hidden=dom.map((v,i)=>v-rem[i]-over[i]);
 check(hidden.every(v=>v>=0),"valid exact sector H");
 return {n,q,mask,dom,rem,over,hidden,chi:hidden[0]-hidden[1]};
}
const Z=0n,O=1n,BB=32768;
const ad=(A,B,sg=O)=>{for(const[k,x]of B){const q=(A.get(k)||Z)+sg*x;if(q)A.set(k,q);else A.delete(k);}return A;};
const mm=(A,B)=>{let R=new Map();for(const[i,a]of A)for(const[j,b]of B){const q=(R.get(i+j)||Z)+a*b;if(q)R.set(i+j,q);else R.delete(i+j);}return R;};
const iu=new Map([[0,O]]);
const bb=bracket.map(x=>x.map(y=>new Map([...y].map(([i,c])=>[i,BigInt(c>prim/2?c-prim:c)]))));
const mp=(A,n)=>{let Q=iu;for(let i=0;i<n;i++)Q=mm(Q,A);return Q;};
const ei=new Map(E.map(([i,j],k)=>[i+":"+j,k]));
const perms=[];
for(let mask=0;mask<8;mask++){
 let g=[0,1,2,3,4,5],su=O;for(let i=0;i<3;i++)if(mask&(1<<i)){[g[2*i],g[2*i+1]]=[g[2*i+1],g[2*i]];su=-su;}perms.push([g,su]);
}
function shape(gen){
 const {e,N}=gen, [a,b]=E[e],RT=new Map(),actual=new Map();
 for(const [g,sg]of perms){
  const F=N.reduce((P,[i,j])=>mm(P,bb[g[i]][g[j]]),mp(bb[g[a]][g[b]],8));
  ad(RT,F,sg);
  const p=g[a],q=g[b],ix=ei.get(Math.min(p,q)+":"+Math.max(p,q));
  for(const[k,x]of F){const h=ix*BB+k,v=(actual.get(h)||Z)+sg*x;if(v)actual.set(h,v);else actual.delete(h);}
 }
 return [RT,actual];
}
const witness=[
 [4,504,[[1,2],[12,3],[15,5],[23,6],[25,1],[34,1],[35,3],[45,1]]],
 [4,-2604,[[5,2],[12,3],[15,7],[23,7],[34,2],[35,1]]],
 [4,-8652,[[1,1],[5,1],[12,2],[15,7],[23,7],[25,1],[34,2],[35,1]]],
 [2,728,[[5,2],[12,1],[13,7],[14,1],[15,1],[23,1],[34,2],[45,7]]],
 [4,-1477,[[1,1],[5,1],[15,9],[23,9],[24,1],[34,1]]],
 [2,-1936,[[5,2],[13,7],[14,2],[15,1],[23,2],[34,1],[45,7]]],
 [4,1176,[[1,2],[12,3],[15,5],[23,5],[25,2],[34,2],[35,3]]],
 [2,-10080,[[5,2],[13,3],[14,2],[15,5],[23,2],[34,5],[45,3]]],
 [2,7056,[[5,2],[12,1],[13,3],[14,1],[15,5],[23,1],[34,6],[45,3]]],
 [2,-13104,[[5,2],[12,2],[13,3],[15,5],[34,7],[45,3]]],
 [2,-10752,[[5,2],[13,5],[14,2],[15,3],[23,2],[34,3],[45,5]]],
 [2,-10752,[[5,2],[12,2],[13,5],[15,3],[34,5],[45,5]]],
 [2,16128,[[5,2],[12,1],[13,5],[14,1],[15,3],[23,1],[34,4],[45,5]]],
 [2,-6576,[[5,2],[13,6],[14,2],[15,2],[23,2],[34,2],[45,6]]],
 [2,7008,[[5,2],[12,1],[13,6],[14,1],[15,2],[23,1],[34,3],[45,6]]],
 [2,-5016,[[5,2],[12,2],[13,2],[15,6],[34,8],[45,2]]],
 [2,-3510,[[5,2],[14,2],[15,8],[23,2],[34,8]]],
 [2,-3720,[[1,1],[5,1],[14,1],[15,8],[23,2],[34,8],[45,1]]],
 [2,-280,[[1,1],[5,1],[12,1],[15,8],[25,1],[34,10]]],
 [2,-140,[[1,1],[5,1],[15,9],[23,1],[24,1],[34,9]]],
 [2,-316,[[5,2],[12,2],[15,8],[34,10]]],
 [2,-1012,[[5,2],[12,1],[14,1],[15,8],[23,1],[34,9]]],
 [2,-1440,[[5,2],[12,2],[13,1],[15,7],[34,9],[45,1]]],
 [2,-3924,[[5,2],[12,1],[13,1],[14,1],[15,7],[23,1],[34,8],[45,1]]],
 [2,-4056,[[5,2],[12,2],[13,6],[15,2],[34,4],[45,6]]],
 [2,-2272,[[1,1],[5,1],[12,1],[15,8],[23,1],[34,9],[45,1]]],
 [2,-3924,[[1,1],[5,1],[12,1],[13,1],[15,7],[23,1],[34,8],[45,2]]],
 [2,-1296,[[1,1],[5,1],[12,2],[15,7],[34,9],[35,1],[45,1]]],
 [2,-696,[[5,2],[12,2],[13,7],[15,1],[34,3],[45,7]]],
 [2,-16800,[[1,1],[5,1],[13,2],[14,1],[15,6],[23,2],[34,6],[45,3]]],
 [2,-16800,[[5,2],[13,2],[14,2],[15,6],[23,2],[34,6],[45,2]]],
 [2,-13200,[[1,1],[5,1],[13,1],[14,1],[15,7],[23,2],[34,7],[45,2]]],
 [2,-13200,[[5,2],[13,1],[14,2],[15,7],[23,2],[34,7],[45,1]]],
 [2,-1536,[[1,1],[5,1],[12,1],[13,2],[15,6],[23,1],[34,7],[45,3]]],
 [2,-1536,[[5,2],[12,1],[13,2],[14,1],[15,6],[23,1],[34,7],[45,2]]],
 [2,-144,[[1,1],[5,1],[12,2],[13,1],[15,6],[34,8],[35,1],[45,2]]],
 [4,-4872,[[5,2],[12,3],[13,1],[15,6],[23,7],[34,1],[35,1],[45,1]]],
 [2,1008,[[1,1],[5,1],[12,2],[13,2],[15,5],[34,7],[35,1],[45,3]]],
 [4,588,[[5,2],[12,5],[15,5],[23,5],[34,2],[35,3]]],
 [4,-12600,[[1,1],[5,1],[12,3],[15,6],[23,6],[25,1],[34,2],[35,2]]],
 [2,-7728,[[1,1],[5,1],[13,3],[14,1],[15,5],[23,2],[34,5],[45,4]]],
 [4,1666,[[5,2],[12,1],[14,1],[15,8],[23,9],[34,1]]],
 [4,1554,[[1,1],[5,1],[12,3],[13,1],[15,5],[23,7],[35,2],[45,2]]],
 [4,-11172,[[1,1],[5,1],[12,4],[15,5],[23,5],[25,1],[34,2],[35,3]]],
 [4,2940,[[5,2],[12,5],[13,1],[15,4],[23,5],[34,1],[35,3],[45,1]]],
 [2,-8232,[[5,2],[13,4],[14,2],[15,4],[23,2],[34,4],[45,4]]],
 [2,16464,[[5,2],[12,1],[13,4],[14,1],[15,4],[23,1],[34,5],[45,4]]],
 [2,-16464,[[5,2],[12,2],[13,4],[15,4],[34,6],[45,4]]],
 [4,-5880,[[1,1],[5,1],[12,5],[15,4],[23,4],[25,1],[34,2],[35,4]]],
 [4,-2016,[[5,2],[12,3],[13,2],[15,5],[23,7],[35,1],[45,2]]],
 [4,1071,[[5,2],[12,1],[13,1],[14,1],[15,7],[23,9],[45,1]]]
];

const report=[];
for(const [n,q,wantH,r] of [[6,1,5,153],[7,1,0,198],[9,2,15,472],[10,2,1,576],[11,2,0,667]]) {
 const s=spec(n,q);
 check(s.relationQuotient===wantH&&s.rankDirect===r,"raw original overlap controls");report.push(s);
}
const chars=[];
for(const [n,q,tot,want] of [[6,1,[250,153,92],[0,0,0,2,0,1,0,2]],[10,2,[870,576,293],[0,0,0,0,0,0,0,1]]]){
 const a=Array.from({length:8},(_,i)=>symmetry(n,q,i,tot));
 const mult=Array.from({length:8},(_,j)=>a.reduce((z,b,i)=>{
  let c=0;for(let h=0;h<3;h++)if((i&j)&(1<<h))c++;return z+(c%2?-1:1)*b.chi;
 },0)/8);
 check(mult.every((x,i)=>x===want[i]),"locked characteristic-zero character");
 chars.push({n,q,actions:a,irreducibles:mult});
}
const N=10,Q=2,M=8;
const da=new Map();
for(const [i,j]of pairs){
 const d=Array(6).fill(N);for(const h of [...E[i],...E[j]])d[h]=Q;
 const f=mul(pow(bracket[E[i][0]][E[i][1]],M),pow(bracket[E[j][0]][E[j][1]],M));
 for(const w of noncrossing(d)){const u=mul(f,bare(w)),v=new Map();for(const[k,x]of u){ins(v,i*BB+k,x);ins(v,j*BB+k,-x);}insert(da,v);}
}
const full=new Map(),val=new Map();
for(const [j,c,factors] of witness){
 const deg=[8,0,0,0,0,0];deg[j]+=8;
 const M=[];
 for(const [k,v] of factors){const a=Math.floor(k/10),b=k%10;deg[a]+=v;deg[b]+=v;for(let i=0;i<v;i++)M.push([a,b]);}
 check(deg.every(a=>a===10),"every original witness term has exact multidegree");
 const [u,v]=shape({e:ei.get("0:"+j),N:M});ad(val,u,BigInt(c));ad(full,v,BigInt(c));
}
check(!val.size,"integer total polynomial cancels exactly");
check(new Set([...full.keys()].map(x=>Math.floor(x/BB))).size===8,"witness has all eight spokes and no extras");
const mr=new Map();for(const[i,a]of full)ins(mr,i,Number(a%BigInt(prim)));
check(da.size===293&&insert(new Map(da),mr),"explicit witness lifts rank of original overlap space by one");
console.log({report,chars,witnessTerms:witness.length,witnessComponents:8});
