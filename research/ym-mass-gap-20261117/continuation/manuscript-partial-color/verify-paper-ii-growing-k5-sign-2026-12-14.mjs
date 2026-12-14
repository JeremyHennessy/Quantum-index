
const max=3000, count=(L)=>{const a=Array(max+1).fill(0n);a[0]=1n;for(const w of L)for(let i=w;i<=max;i++)a[i]+=a[i-w];return a;};
const p=count([2,3,4,5]),r=count([2,3]);
const at=(A,i)=>i<0?0n:A[i];
function m(n,q){
 const a0=at(p,2*n-10)-Array.from({length:5},(_,i)=>at(p,n-7-i)).reduce((a,b)=>a+b,0n);
 const K=Array.from({length:q+1},(_,i)=>i).filter(k=>(k+n)%2===1);
 const multip=t=>at(r,n-t-3)-at(r,-t-2)-at(r,-t-3)-at(r,-t-4);
 let a1=0n;for(const k of K)for(let t=-k;t<=k;t++)a1+=multip(t);
 let a2=BigInt(K.length*(K.length-1)/2);
 for(let t=1;t<=q;t++)a2+=BigInt(K.filter(k=>k>=t).length)**2n;
 return {a0,a1,a2,delta:a1-a2-a0};
}
function diffs(x){const out=[];for(;x.length;x=x.slice(1).map((a,i)=>a-x[i]))out.push(x[0]);return out;}

const ck=(x,s)=>{if(!x)throw Error(s);};
const expected={2:[3,3693,18000,16200,0],3:[6,4102,18690,16200,0],4:[1,3444,17580,16200,0],5:[5,3864,18270,16200,0]};
for(const sh of [2,3,4,5]){
 const A=Array.from({length:60},(_,i)=>diffs(Array.from({length:5},(_,j)=>{const q=i+4+60*j;return m(3*q+sh,q).delta})));
 const M=A[0].map((_,j)=>Math.min(...A.map(x=>Number(x[j]))));
 ck(String(M)===String(expected[sh])&&A.every(x=>x[4]===0n),"exact cubic grid certificate");
 const small=[1,2,3].map(q=>String(m(3*q+sh,q).delta));
 ck(String(small)===({2:"0,1,2",3:"1,2,4",4:"0,0,1",5:"1,2,3"}[sh]),"boundary ray check");
 console.log({ray:sh,residueGrids:A.length,minima:M,small});
}
const literal=Array.from({length:396},(_,i)=>{const n=i+4;return[n,m(n,n>>3).delta]}).filter(x=>x[1]>0n);
ck(literal.length===1&&literal[0][0]===8&&literal[0][1]===1n,"literal-quarter Euler audit");

function wedge(D,k){
 const t=Array.from({length:k+1},()=>new Map);
 t[0].set(0,1n);
 for(const w of D)for(let j=k;j>0;j--)for(const [v,c] of t[j-1])t[j].set(v+w,(t[j].get(v+w)||0n)+c);
 return t[k];
}
const w=n=>Array.from({length:n+1},(_,i)=>2*i-n);
const mult=(A,n)=>(A.get(n)||0n)-(A.get(n+2)||0n);
function cal(n,q){
 const wa=w(n),a0=mult(wedge(wa,5),n),W=Array.from({length:q+1},(_,i)=>i).filter(i=>(i+n-q)%2===1).map(i=>2*q-2*i),v=wedge(wa,3);
 const a1=W.reduce((b,j)=>b+w(j).reduce((s,k)=>s+mult(v,n+k),0n),0n);
 const a2=wedge(W.flatMap(w),2).get(0)||0n;
 return [n,q,String(a0),String(a1),String(a2),String(a1-a2-a0)];
}

for(const [n,q] of [[5,0],[5,1],[6,1],[8,1],[9,1],[11,3],[16,2],[33,10],[49,15],[65,18],[173,54]]){
 const b=cal(n,q), a=m(n,q);
 ck(String(b.slice(2))===String(Object.values(a).map(String)),"independent exterior weight mismatch");
}
console.log({literalPositive:[[8,1]],independentExteriorCases:11});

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

const jj=edges.flatMap((v,i)=>v.every(x=>x<5)?[i]:[]);
for(const n of [9,10,11,12,13,14,15,16]){
 const q=Math.floor(n/8),D=Array(6).fill(n),Q=edges.map(()=>n-q);let R=jj.reduce((a,i)=>a+dim(deg(D,Q,[i])),0);
 for(const i of jj)for(const j of jj)if(i<j&&dis(i,j))R-=dim(deg(D,Q,[i,j]));
 const r=rankF(jj.flatMap(i=>cols(D,Q,[i],n%2===0)),65521);
 if(r!==R)throw Error("literal rank deficiency "+[n,r,R]);
 console.log({n,q,r,R});
}