// Independent literal joint-raise and original multigrade polynomial checks.
const P=65521, mod=x=>((x%P)+P)%P,assert=(v,s)=>{if(!v)throw Error(s)};
const range=n=>Array.from({length:n},(_,i)=>i);
const pow=(x,e)=>{let r=1;x=mod(x);for(;e;e>>=1,x=mod(x*x))if(e&1)r=mod(r*x);return r;};
const inv=x=>pow(x,P-2),fac=[1];for(let i=1;i<=100;i++)fac.push(mod(fac[i-1]*i));
const fi=fac.map(inv),C=(n,k)=>k<0||k>n?0:mod(mod(fac[n]*fi[k])*fi[n-k]),F=(n,k)=>k<0||k>n?0:mod(fac[n]*fi[n-k]);
const counts={jointColumns:0,jointWeights:0,raiseEntries:0,bracketColumns:0,bracketValues:0,matchingLedger:0};
const decode=(id,ds)=>ds.map(d=>{const i=id%(d+1);id=Math.floor(id/(d+1));return i;});
const encode=(is,ds)=>{let a=0,b=1;for(let k=0;k<is.length;k++){a+=is[k]*b;b*=ds[k]+1;}return a;};
function table(ds){
 const t=range(ds.reduce((a,b)=>a+b,0)+1).map(()=>[]);
 const max=ds.reduce((a,b)=>a*(b+1),1);
 for(let id=0;id<max;id++){const w=decode(id,ds).reduce((a,b)=>a+b,0);t[w].push(id);}
 return t;
}
function eliminate(map,v){
 for(let p=0;p<v.length;p++)if(v[p]){
  const w=map.get(p);if(w){const a=v[p];v[p]=0;for(let i=p+1;i<v.length;i++)v[i]=mod(v[i]-a*w[i]);}
  else{const a=inv(v[p]);for(let i=p;i<v.length;i++)v[i]=mod(v[i]*a);map.set(p,v);return;}
 }
}
function joint(n,q){
 const s=q+1,N=n-2*s, source=[q,q,N,N],ops=[[0,2],[1,3],[1,2],[0,3]];
 let stages=[source];
 for(const [a,b] of ops){const d=stages.at(-1).slice();d[a]+=s;d[b]-=s;stages.push(d);}
 const target=stages.at(-1),tin=table(source),tout=table(target);
 let dim=0,rank=0;
 for(let w=0;w<tin.length;w++){
  const ids=tout[w],ix=new Map(ids.map((a,i)=>[a,i])),piv=new Map();
  for(const id of tin[w]){
   let pol=new Map([[id,1]]);
   for(let j=0;j<ops.length;j++){
    const [a,b]=ops[j],old=stages[j],next=stages[j+1],pp=new Map();
    for(const [key,value] of pol){
     const v=decode(key,old),d=v[b];
     for(let z=Math.max(0,s-(old[b]-d));z<=Math.min(s,d);z++){
      const t=v.slice();t[a]+=z;t[b]-=z;const h=encode(t,next);
      const k=mod(mod(C(s,z)*F(d,z))*F(old[b]-d,s-z));
      pp.set(h,mod((pp.get(h)||0)+k*value));counts.raiseEntries++;
     }
    }
    pol=pp;
   }
   const row=new Int32Array(ids.length);for(const [i,v] of pol)row[ix.get(i)]=v;
   eliminate(piv,row);counts.jointColumns++;
  }
  dim+=tin[w].length;rank+=piv.size;counts.jointWeights++;
 }
 return {n,q,N,dim,rank,kernel:dim-rank};
}
const bracketBasis=(degrees)=>{
 const out=[],future=degrees.map((_,i)=>degrees.slice(i+1).reduce((a,b)=>a+b,0));
 function dfs(i,open,word){
  if(i===6){if(!open.length)out.push(word);return;}
  const h=degrees[i];for(let r=0;r<=Math.min(open.length,h);r++){
   const o=open.slice(0,open.length-r).concat(range(h-r).map(()=>i));
   if(o.length<=future[i])dfs(i+1,o,word.concat(open.slice(open.length-r).map(j=>[j,i])));
  }
 }
 dfs(0,[],[]);return out;
};
const spokes=[[0,2],[0,3],[0,4],[0,5],[1,2],[1,3],[1,4],[1,5]],center=[0,1],chord=[2,3];
function calc(n,q){
 const R=(n+1)*(q+1)**2-q*(q+1)*(q+2)/2,J=(q+1)**2+q*(q+1)*(2*q+1)/3,D=((q+1)**3+q+1)/2;
 return [R,J,D,8*R-12*J,9*R-12*J,10*R-17*J+2*D];
}
function original(n,q,seed,rows){
 const br=(x,y)=>x*6+y, pvs=new Map(),ns=[],[R,J,D,sp,r9,r10]=calc(n,q);
 const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%P};
 const powerBank=range(rows).map(()=>{
  const verts=[[1,0],[0,1],[1,1],...range(3).map(()=>[1,random()])];
  const r=range(36).map(()=>null);
  for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){const [a,b]=verts[i],[c,d]=verts[j];const z=mod(a*d-b*c);r[br(i,j)]=range(n+1).map(i=>pow(z,i));}
  return r;
 });
 for(const [a,b] of [...spokes,center,chord]){
  const ds=range(6).map(i=>i===a||i===b?q:n),B=bracketBasis(ds);
  assert(B.length===R,"actual one-cut original dimension");
  for(const w of B){
   const m=new Map([[br(a,b),n-q]]);
   for(const [i,j] of w){const k=br(i,j);m.set(k,(m.get(k)||0)+1);}
   const row=Int32Array.from(powerBank, bank=>{let v=1;for(const [k,e] of m)v=mod(v*bank[k][e]);return v;});
   eliminate(pvs,row);counts.bracketColumns++;counts.bracketValues+=rows;
  }
  ns.push(pvs.size);
 }
 assert(ns[7]===sp&&ns[8]===r9&&ns[9]===r10,"exact modular matching upper reached");
 return {n,q,rows,R,J,D,spokes:sp,nine:r9,ten:r10};
}
const cases=[];
for(let q=1;q<=3;q++){const x=joint(6*q+4,q);assert(x.rank===x.dim,"literal joint operator injective at critical line");cases.push(x);}
const smaller=[joint(4,0),joint(9,1),joint(14,2),joint(15,2),joint(21,3)];
assert(smaller[3].kernel===0,'exact joint finite extension at n=15,q=2');
assert(smaller[0].kernel>0,"q=0 joint test cannot be promoted");
const full=[original(4,0,491331,64),original(4,0,81299,61),original(10,1,65515,380),original(9,1,20261213,370)];
// Independently enumerate the graph intersections used in the characteristic-zero upper.
const touches=(e,f)=>e.some(x=>f.includes(x));
const E=[...spokes,center,chord];
const disjoint=E.flatMap((e,i)=>E.slice(i+1).filter(f=>!touches(e,f)).map(f=>[e,f]));
const triples=E.flatMap((e,i)=>E.slice(i+1).flatMap((f,j)=>E.slice(i+2+j).filter(g=>!touches(e,f)&&!touches(e,g)&&!touches(f,g)).map(g=>[e,f,g])));
assert(disjoint.length===17&&triples.length===2,"exact matching ledger");counts.matchingLedger=19;
const newLower=[15,21].map((n,k)=>({n,q:k+2,ten:calc(n,k+2).at(-1)}));
assert(newLower[0].ten===1027&&newLower[1].ten===2540,"computed lower-line exact rank arithmetic");
console.log(JSON.stringify({counts,cases,smaller,full,newLower}));
