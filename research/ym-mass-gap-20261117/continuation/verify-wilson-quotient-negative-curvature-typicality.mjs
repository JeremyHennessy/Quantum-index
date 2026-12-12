import assert from 'node:assert/strict';
// Finite checks for the true gauge-horizontal construction; no Wilson
// sampling or statement about the actual long-distance decay is implied.
const d=4,N=23,V=N**d,R=16,step=[1,N,N**2,N**3],m=8;
const inp=(x,j,s)=>{const i=Math.floor(x/step[j])%N;return x+(s>0?(i===N-1?1-N:1):(i===0?N-1:-1))*step[j];};
const ax=(e)=>[Math.floor(e/d),e%d],id=(x,j)=>d*x+j;
const add=(M,k,v)=>{const w=(M.get(k)??0)+v;if(w)M.set(k,w);else M.delete(k);};
const sqsum=X=>[...X.values()].reduce((z,a)=>z+BigInt(a)**2n,0n);
const D0=X=>{const y=new Map();for(const [x,v] of X)for(let j=0;j<d;j++){add(y,id(inp(x,j,-1),j),v);add(y,id(x,j),-v);}return y;};
const coD1=X=>{const y=new Map();for(const [i,v] of X){const [x,j]=ax(i);add(y,inp(x,j,1),v);add(y,x,-v);}return y;};
const Lap=X=>{const y=new Map();for(const [i,v] of X){const [x,j]=ax(i);add(y,i,8*v);for(let k=0;k<d;k++)for(const s of [-1,1])add(y,id(inp(x,k,s),j),-v);}return y;};
const Lazy=X=>{const y=new Map();for(const [i,v] of X){const [x,j]=ax(i);add(y,i,8*v);for(let k=0;k<d;k++)for(const s of [-1,1])add(y,id(inp(x,k,s),j),v);}return y;};
const face=(x,i,j)=>16*x+4*i+j;
const curl=X=>{
 const y=new Map();
 for(const [k,v] of X){const [x,i]=ax(k);for(let j=0;j<d;j++)if(i<j){
  add(y,face(x,i,j),v);add(y,face(inp(x,j,-1),i,j),-v);
 }else if(i>j){
  add(y,face(x,j,i),-v);add(y,face(inp(x,j,-1),j,i),v);
 }}
 return y;
};
const root=id(Math.floor(V/2),0),delta=new Map([[root,1]]);
let Y=Lap(delta);for(const [k,v] of D0(coD1(delta)))add(Y,k,-v);
const W=new Map(),E=R**m;
for(let i=0;i<m;i++){
 for(const [k,v] of Y)add(W,k,v*R**(m-1-i));
 Y=Lazy(Y);
}
assert.equal(coD1(W).size,0);assert.ok(sqsum(W)<=BigInt(E)**2n);
const curlW=curl(W),de=curl(delta),err=new Map(curlW);
for(const [k,v] of de)add(err,k,-E*v);
const den=BigInt(E)**2n,errn=sqsum(err);
assert.ok(80n*errn<den); // eta=1/20 => squared error below eta/4
let neg=0n,pos=0n;
for(const [k,v] of curlW)if(de.has(k))neg+=BigInt(v)**2n;else pos+=BigInt(v)**2n;
assert.ok((40n*pos-neg)*5n < -den); // exact action form at w=-1/40 is < -1/200
const fact=[1n];for(let k=1;k<=2*m;k++)fact[k]=BigInt(k)*fact[k-1];
function pathCount(n,one){
 let total=0n;
 for(let a=0;2*a+one<=n;a++)for(let b=0;2*(a+b)+one<=n;b++)for(let c=0;2*(a+b+c)+one<=n;c++)for(let e=0;2*(a+b+c+e)+one<=n;e++){
 const h=n-2*(a+b+c+e)-one;total+=(fact[n]/(fact[h]*fact[a+one]*fact[a]*fact[b]**2n*fact[c]**2n*fact[e]**2n))*8n**BigInt(h);
 }
 return total;
}
assert.equal(6n*(pathCount(2*m,0)-pathCount(2*m,1)),errn);
const P=65521,M=x=>(x%P+P)%P,inv=x=>{let y=1,k=P-2;for(;k;k>>=1,x=M(x*x))if(k&1)y=M(y*x);return y;};
function graph(sides){
 const v=sides.reduce((z,d)=>z*d,1),mult=sides.map((_,i)=>sides.slice(0,i).reduce((z,d)=>z*d,1));
 const g=Array.from({length:v},()=>[]),es=[];
 for(let a=0;a<v;a++)for(let j=0;j<mult.length;j++)if(Math.floor(a/mult[j])%sides[j]<sides[j]-1){
  const b=a+mult[j],n=es.length;es.push([a,b]);g[a].push([b,n,1]);g[b].push([a,n,-1]);
 }
 return {g,es};
}
let cyclesTested=0,graphs=[];
for(const shape of [[2,3],[3,3],[2,2,2],[2,2,2,2]]){
 const {g,es}=graph(shape),[x,y]=es[0],seen=new Set([x]),piv=[],path=[];
 function rec(v){
  if(v===y){
   cyclesTested++;
   const r=new Int32Array(es.length);r[0]=1;for(const [i,s] of path)r[i]=-s;
   const dd=new Int32Array(g.length);for(let i=0;i<es.length;i++){dd[es[i][0]]+=r[i];dd[es[i][1]]-=r[i];}
   assert.ok(dd.every(x=>x===0));
   for(let i=0;i<r.length;i++){const v=M(r[i]);if(v!==0){const q=piv[i];if(!q){const a=inv(v);for(let j=i;j<r.length;j++)r[j]=M(a*r[j]);piv[i]=r;break;}for(let j=i;j<r.length;j++)r[j]=M(r[j]-v*q[j]);}}
   return;
  }
  for(const [to,i,s] of g[v])if(i!==0&&!seen.has(to)){
   seen.add(to);path.push([i,s]);rec(to);path.pop();seen.delete(to);
  }
 }
 rec(x);const k=piv.filter(Boolean).length;assert.equal(k,es.length-g.length+1);graphs.push([shape,k]);
}
let cubes=0;
for(let i=1;i<d;i++)for(let j=i+1;j<d;j++)for(const si of [-1,1])for(const sj of [-1,1]){
 const vertices=Array.from({length:8},(_,n)=>[n&1,si*((n>>1)&1),sj*((n>>2)&1)]);
 const faceVertices=[...Array(3)].flatMap((_,i)=>[0,1].map(c=>vertices.map((v,j)=>({v,j})).filter(({j})=>((j>>i)&1)===c).map(v=>v.j)));
 const selected=faceVertices.filter(f=>!(f.includes(0)&&f.includes(1)));
 const edges=new Map(),ids=new Set();
 for(const f of selected){f.forEach(x=>ids.add(x));for(const u of f)for(const v of f)if(u<v&&[1,2,4].includes(u^v))add(edges,u+8*v,1);}
 const B=[...edges].filter(([,n])=>n===1).map(([b])=>b).sort((a,b)=>a-b);
 const key=(u,v)=>Math.min(u,v)+8*Math.max(u,v);
 assert.deepEqual(B,[key(0,2),key(2,3),key(3,1),key(0,4),key(4,5),key(5,1)].sort((a,b)=>a-b));
 assert.equal(ids.size-edges.size+selected.length,1);
 assert.ok(!edges.has(key(0,1)));cubes++;
}
const Q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const qc=a=>[a[0],-a[1],-a[2],-a[3]],mul=(a,b)=>Q(Q(a,b),qc(a)),qa=(a,b)=>a.map((v,i)=>v+b[i]),sc=(a,s)=>a.map(v=>s*v),mag=a=>Math.hypot(...a);
const exp=(s,u)=>[Math.cos(s*mag(u)),...sc(u.slice(1),Math.sin(s*mag(u))/(mag(u)||1))];
const lie=(a,b)=>qa(Q(a,b),sc(Q(b,a),-1)),I=[1,0,0,0];
let seed=20261212;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return 2*seed/2**32-1;};
const qrand=()=>{let q=Array.from({length:4},rnd);return sc(q,1/mag(q));};
let loopChecks=0,verticalChecks=0;
for(let t=0;t<240;t++){
 const k=3+t%6,ls=Array.from({length:k},qrand),prefix=[I];
 for(const u of ls)prefix.push(Q(prefix.at(-1),u));
 const H=prefix.at(-1),n=[0,...H.slice(1)];if(mag(n)<.1)continue;
 const normalized=sc(n,1/mag(n)),grad=ls.map((_,j)=>mul(qc(prefix[j]),normalized));
 for(let j=0;j<k;j++){
  const nxt=grad[(j+1)%k];
  assert.ok(mag(qa(mul(qc(ls[j]),grad[j]),sc(nxt,-1)))<1e-13);
  const ang=s=>Math.acos(Q(Q(prefix[j],Q(exp(s,grad[j]),ls[j])),ls.slice(j+1).reduce(Q,I))[0]);
  assert.ok(Math.abs((ang(1e-5)-ang(-1e-5))/2e-5-1)<1e-8);
  loopChecks++;
 }
 const U=qrand(),X=qa(qrand(),[0,0,0,0]);X[0]=0;
 const x=qrand(),y=qrand();x[0]=y[0]=0;
 const truth=sc(lie(X,qa(x,mul(U,y))),-.5);
 const expr=s=>mul(exp(-s/2,X),qa(x,sc(mul(Q(exp(s,X),U),y),-1)));
 assert.ok(mag(qa(sc(qa(expr(1e-5),sc(expr(-1e-5),-1)),1/2e-5),sc(truth,-1)))<1e-8);
 verticalChecks++;
}
console.log(JSON.stringify({hodgeSupport:W.size,hodgeDiscardedSquared:Number(errn)/Number(den),idealSignedCost:Number(40n*pos-neg)/(40*Number(den)),graphs,cyclesTested,cubes,loopChecks,verticalChecks}));
