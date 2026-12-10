// Direct bracket expansion in a two-variable Cartan jet plus one spectator derivative.
// The field reconstruction uses actual label swaps and one-cross matchings, not the pencil formulas.
import assert from "node:assert/strict";
const ep=[[[0,2],[1,5],[3,4]],[[1,2],[0,4],[3,5]],
          [[0,3],[1,5],[2,4]],[[1,3],[0,4],[2,5]]];
const pairs=[[0,1,2],[0,2,1],[1,2,0]];
const details=[];
let rawCols=0,rawArrayEntries=0,isoCheck=0;
for (const P of [1000003,1000033]) for (let q=0;q<=12;q++) {
 const scopeN=Math.max(29,6*q+((q%2)?7:5));
 const n=scopeN%2?scopeN:scopeN+1;
 const k=2*q-1,N=q+1,S=N*N,index=(x,y,t=0)=>t*S+x*N+y,mod=x=>(x%P+P)%P;
 const pow=(x,k)=>{let z=1;for(;k;k>>=1,x=x*x%P)if(k&1)z=z*x%P;return z;};
 const C=[0,3],cache=new Map();
 // x and y are opposed slopes in the first two pairs; t opens the third pair at infinity.
 const coords=[[[0,0,0,1]],[[0,0,0,C[0]],[1,0,0,1]],
               [[0,0,0,1]],[[0,0,0,C[0]],[1,0,0,-1]],
               [[0,0,0,1]],[[0,0,0,C[1]],[0,1,0,1]],
               [[0,0,0,1]],[[0,0,0,C[1]],[0,1,0,-1]],
               [[0,0,1,1]],[[0,0,0,1]],
               [[0,0,1,-1]],[[0,0,0,1]]];
 function bracket(a,b) {
   const id=6*a+b;if(cache.has(id))return cache.get(id);
   const v=new Int32Array(2*S);
   for (const [i,j,t,w] of coords[2*a])for(const [l,m,s,u] of coords[2*b+1])
     if(i+l<=q&&j+m<=q&&t+s<=1)v[index(i+l,j+m,t+s)]+=w*u;
   for (const [i,j,t,w] of coords[2*a+1])for(const [l,m,s,u] of coords[2*b])
     if(i+l<=q&&j+m<=q&&t+s<=1)v[index(i+l,j+m,t+s)]-=w*u;
   const terms=[];
   for(let t=0;t<2;t++)for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
    const z=v[index(i,j,t)];if(z)terms.push([i,j,t,z]);
   }
   cache.set(id,terms);return terms;
 }
 function mul(f,a,b) {
  const out=new Int32Array(2*S);
  for(const [l,m,s,factor] of bracket(a,b))
   for(let t=0;t+s<2;t++)for(let i=0;i+l<=q;i++)for(let j=0;j+m<=q;j++){
    const w=f[index(i,j,t)];if(w)out[index(i+l,j+m,t+s)]=mod(out[index(i+l,j+m,t+s)]+factor*w);
   }
  return out;
 }
 const piv=Array(S).fill(null);let rank=0;
 function push(f) {
  for(let j=0;j<S;j++){
    if(!f[j])continue;
    if(!piv[j]){const z=pow(f[j],P-2);for(let s=j;s<S;s++)f[s]=f[s]*z%P;piv[j]=f;rank++;return;}
    const z=f[j];for(let s=j;s<S;s++)f[s]=mod(f[s]-z*piv[j][s]);
  }
 }
 function actual(p,r,c,e,sw0,sw2) {
  const sw=i=>i<2&&sw0?i^1:i>=4&&sw2?i^1:i;
  const def=[p,r,c],f0=new Int32Array(2*S);
  // Divide the separate third matched bracket power before evaluating; keep its swap sign.
  f0[0]=pow(mod(sw2?-1:1),c);
  let f=f0;
  for(let i=0;i<2;i++)for(let l=0;l<def[i];l++)f=mul(f,sw(2*i),sw(2*i+1));
  for(const [i,j,k] of pairs) {
    const a=(n-def[i]-def[j]+def[k]-e)/2;
    assert.ok(Number.isInteger(a)&&a>=0);
    for(let l=0;l<a;l++){f=mul(f,sw(2*i),sw(2*j));f=mul(f,sw(2*i+1),sw(2*j+1));}
  }
  if(e){
   const g=new Int32Array(2*S);
   for(const matching of ep){
     let m=f;for(const [a,b] of matching)m=mul(m,sw(a),sw(b));
     for(let l=0;l<g.length;l++)g[l]=mod(g[l]+m[l]);
   }
   f=g;
  }
  return f;
 }
 // Earlier selected spans on the top layer of the physical hard cube.
 for(let i=0;i<=q;i++)for(let j=0;j<=q;j++){
   const e=(n-i-j-q)%2;if(i+j+q+e>k)continue;
   for (const sw of [false,true]) {push(actual(i,j,q,e,sw,false).slice(0,S));rawCols++;rawArrayEntries+=S;}
 }
 const old=rank;
 assert.equal(old,S-(q+1));
 if(q>0)for(let i=0;i<q;i++)for (const sw of [false,true]) {
   const j=q-1-i,c=q-1;
   const f=actual(i,j,c,1,sw,false),g=actual(i,j,c,1,sw,true);
   const sg=c%2?-1:1;
   for(let l=0;l<S;l++)assert.equal(mod(f[l]-sg*g[l]),0);
   const lead=f.slice(S).map((v,i)=>mod(v-sg*g[S+i]));
   assert.ok(lead.some(Boolean));
   isoCheck+=S;
   push(lead);rawCols++;rawArrayEntries+=S;
 }
 assert.equal(rank,S-(1-q%2));
 if(P===1000003)details.push({n,K:2*q,topOld:old,topRank:rank,netNew:rank-old,
       totalCubeRank:rank+q*N*N,wholeCube:N**3});
}
console.log(JSON.stringify({rawCols,rawArrayEntries,isoCheck,details}));

