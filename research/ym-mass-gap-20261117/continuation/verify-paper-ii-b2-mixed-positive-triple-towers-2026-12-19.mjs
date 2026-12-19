// Run: node verify-paper-ii-b2-mixed-positive-triple-towers-2026-12-19.mjs
// Independent modular builder; all integer products are below the exact JS range.
import assert from 'node:assert/strict';
let checks=0;const ok=(x,m)=>{assert.ok(x,m);checks++};
const expected={5:[210,215,360,365],7:[270,275,480,485]};
const J=[0,1,2,3,4,5], pairs=L=>L.flatMap((a,i)=>L.slice(i+1).map(b=>[a,b]));
const bx=[0,1,2,4,5],ex=[3,6,7,8,9],coef=[[1,-1,1,0,0],[-1,0,0,-1,1],[-1,1,-1,-1,1],[-1,0,-1,0,1],[1,-1,0,1,0]];
const primes=[5,7];
for(const p of primes){
 ok([5,7].includes(p),"unverified prime not admitted");
 const B=2*p+1,X=J.map(i=>B**i),unit=new Map([[0,1]]),m=x=>(x%p+p)%p;
 const set=(z,k,v,M)=>{const w=((z.get(k)||0)+v)%M;w?z.set(k,(w+M)%M):z.delete(k)};
 // Literal repeated multiplication differs from the earlier powered-binomial builder.
 const prod=(f,es,M)=>{for(const [u,v,n] of es)for(let i=0;i<n;i++){
   const z=new Map();for(const [k,a] of f){set(z,k+X[u],a,M);set(z,k+X[v],-a,M);}f=z;
 }return f;};
 const digits=k=>{const out=[];let v=k;
  for(let j=0;j<6;j++){out.push(v%B);v=Math.floor(v/B);}ok(v===0,"degree overflow");
  return out;};
 // Use keyed caching below: indices can approach B^6.
 const digcache=new Map;
 const dd=k=>{let a=digcache.get(k);if(!a){a=digits(k);digcache.set(k,a)}return a};
 const pro=q=>{const z=new Map;for(const [k,v] of q)if(dd(k).filter(i=>i%p!==0).length===2 && m(v))z.set(k,m(v));return z};
 const cp=q=>{const z=new Map;for(const [k,v] of q){const ds=dd(k);if(ds.every(a=>a%p===0))z.set(ds.reduce((u,a,i)=>u+a/p*X[i],0),v);}return z};
 const same=(a,b)=>a.size===b.size&&[...a].every(([k,v])=>b.get(k)===v);
 const R=[], S=[], U0=[], U1=[];
 for(const [i,j] of pairs(J)){
  const [u,v,w,z]=J.filter(x=>x!==i&&x!==j);
  for(let a=0;a<=2*p;a++){
   const q=pro(prod(unit,[[i,j,2*p],[u,v,a],[w,z,a],[u,w,2*p-a],[v,z,2*p-a]],p));if(q.size)R.push(q);
  }
  for(let a=0;a<2*p;a++){
   const q=new Map(), b=prod(unit,[[i,j,2*p],[u,v,a],[w,z,a],[u,w,2*p-1-a],[v,z,2*p-1-a]],p);
   for(const [k,x] of b){set(q,k+X[u]+X[z],x,p);set(q,k+X[v]+X[w],x,p);}
   S.push(pro(q));
  }
 }
 const cuts=pairs(J.slice(1)), tri=(A,V,k)=>[...pairs(A),...pairs(V)].map(([i,j])=>[i,j,k]);
 const F0=[], Fp=[];
 for(const [i,j] of cuts){
  const A=[0,i,j], V=J.filter(x=>!A.includes(x)), edges=tri(A,V,p-1);
  const lift=g=>prod(g,edges,p);
  F0.push(prod(unit,tri(A,V,1),p*p));Fp.push(prod(unit,tri(A,V,p),p*p));
  for(const a of A)for(const b of V){
   const [u,v]=A.filter(x=>x!==a),[w,z]=V.filter(x=>x!==b);
   const g=prod(unit,[[u,v,2],[w,z,2],[a,b,2]],p), H=lift(g);
   const expectedG=new Map(), sq=prod(unit,[[u,v,2],[w,z,2]],p);
   for(const [k,x] of sq)set(expectedG,k+X[a]+X[b],-2*x,p);
   ok(same(cp(H),expectedG),"closed form for balanced residue");
   ok(same(cp(lift(expectedG)),expectedG),"second extraction changed the image");
   U0.push(pro(H));U1.push(pro(lift(expectedG)));
  }
 }
 const W=ex.map((j,i)=>{
   const relation=(F,M)=>{const r=new Map(F[j]);for(const [u,c] of coef[i].entries())for(const [k,x] of F[bx[u]])set(r,k,-c*x,M);return r};
   ok(relation(F0,p*p).size===0,"exponent-one relation mismatch");
   const r=relation(Fp,p*p);for(const [k,v] of r){ok(v%p===0,"invalid p^2 division");r.set(k,v/p);}
   return pro(r);
 });
 const inv=Array.from({length:p},(_,a)=>Array.from({length:p},(_,b)=>b).find(b=>a*b%p===1)||0);
 const pairRank=(rows,flip)=>{
    const base=new Map;
    const add=row=>{const z=new Map(row);while(z.size){
      let k=flip?-Infinity:Infinity;for(const u of z.keys())if(flip?u>k:u<k)k=u;
      const v=z.get(k),b=base.get(k);
      if(!b){const d=inv[v];ok(v*d%p===1,"nonunit pivot");base.set(k,new Map([...z].map(([i,w])=>[i,d*w%p])));return;}
      for(const [i,w] of b){const t=(p*p+(z.get(i)||0)-v*w)%p;t?z.set(i,t):z.delete(i);}
    }};
    rows.forEach(add);const r=base.size;W.forEach(add);return [r,base.size];
 };
 for(const flip of [false,true]){
  const result=[...pairRank([...R,...U0],flip),...pairRank([...R,...S,...U1],flip)];
  ok(String(result)===String(expected[p]),"rank mismatch p="+p+" "+result);
 }
 console.log(p,expected[p],checks);
}
console.log(checks+" exact coefficient, projection, and rank assertions");

let triangleChecks=0;
const cube=Array.from({length:27},(_,i)=>[i%3,Math.floor(i/3)%3,Math.floor(i/9)]);
const sum3=a=>a.reduce((s,x)=>s+x,0);
for(const p of [5,7,11,13,17,19,23,29,31]){
  const d=p-1, bn=Array.from({length:p},(_,i)=>i%2?-1:1); // binom(p-1,i) modulo p
  for(const b of cube)for(const a of cube){
    const [X,Y,Z]=a.map((v,i)=>p*v-b[i]);
    let out=0;
    if(Math.min(X,Y,Z)>=0&&X+Y+Z===3*d)for(let i=0;i<=d;i++){
      const j=X-i,k=Y-d+i;
      if(j>=0&&j<=d&&k>=0&&k<=d)out+=( (3*d-i-j-k)%2?-1:1 )*bn[i]*bn[j]*bn[k];
    }
    const m=x=>(x%p+p)%p;
    const bEdge=sum3(b)===3&&b.some(x=>x===2);
    const expected=bEdge?(String(a)===String(b)?1:String(a)==="1,1,1"?-1:0):0;
    ok(m(out)===m(expected),"triangle box coefficient");
    triangleChecks++;
  }
}
console.log(triangleChecks+" direct triangle-box assertions");

