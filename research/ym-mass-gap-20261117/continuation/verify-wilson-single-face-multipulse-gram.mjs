import assert from 'node:assert/strict';
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const inv=q=>[q[0],-q[1],-q[2],-q[3]];
const conj=(a,b)=>mul(mul(a,b),inv(a)), path=(...xs)=>xs.reduce(mul);
const pair=(a,b,c)=>a.slice(1).reduce((s,x,i)=>s+x*conj(b,c)[i+1],0);
const imag=q=>[0,...q.slice(1)], pull=(a,v,b)=>path(a,v,inv(b));
const units=[];
for(let i=0;i<4;i++) for(const s of [-1,1]) units.push(Array.from({length:4},(_,j)=>i===j?s:0));
for(let m=0;m<16;m++) units.push(Array.from({length:4},(_,j)=>(m>>j)&1?.5:-.5));
const check = (v)=>assert(v);
const basis=Array.from({length:3},(_,i)=>[0,...[0,1,2].map(j=>i===j?1:0)]);
const adj=units.map(g=>basis.map(a=>conj(g,a).slice(1)));
const gi=units.findIndex(g=>g[0]===1);
const comp=units.map(a=>units.map(b=>{const p=mul(a,b);return units.findIndex(q=>q.every((z,j)=>z===p[j]));}));
const zero=d=>Array.from({length:d},()=>Array(d).fill(0));
const times=(A,B)=>A.map(row=>row.map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
function tensorAdd(A,ids,w){
 for(let inx=0;inx<A.length;inx++){
  let i=inx,out=0,place=1,sign=w;
  for(const g of ids){
   const x=i%3;i=Math.floor(i/3);const column=adj[g][x];
   const j=column.findIndex(v=>v!==0);sign*=column[j];out+=place*j;place*=3;
  }
  A[out][inx]+=sign;
 }
}
let exact=0,quad=0;let seed=84010;
for(let k=1;k<=3;k++){
 const dim=3**k,direct=zero(dim),mats=[];
 const rec=(ids,w)=>{
  if(ids.length===k){tensorAdd(direct,ids,w);return;}
  for(let g=0;g<24;g++){
   const gn=ids.length?comp[ids.at(-1)][g]:g;
   rec(ids.concat(gn),w*(ids.length&&g===gi?25:1));
  }
 };rec([],1);
 for(let s=0;s<k;s++){
  const mat=zero(dim);
  for(let g=0;g<24;g++)tensorAdd(mat,Array.from({length:k},(_,j)=>j<s?gi:g),s&&g===gi?25:1);
  mats.push(mat);
 }
 const P=mats.reduce(times);
 for(let i=0;i<dim;i++)for(let j=0;j<dim;j++){assert.equal(P[i][j],direct[i][j]);assert.equal(P[i][j],P[j][i]);exact+=2;}
 for(let a=0;a<1000;a++){
  const v=Array.from({length:dim},()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0; return (seed%15)-7;});
  check(v.reduce((s,x,i)=>s+x*P[i].reduce((t,p,j)=>t+p*v[j],0),0)>=0);quad++;
 }
}
console.log(JSON.stringify({exact,quad}));
