import assert from 'node:assert/strict';
const matchings=v=>{
 if(!v.length)return [[]];
 const [i,...s]=v;
 return s.flatMap((j,k)=>matchings(s.filter((_,l)=>l!==k)).map(T=>[[i,j],...T]));
};
const M=matchings([0,1,2,3,4,5]), N=3**6, q=(x,p)=>(x%p+p)%p;
let checks=0;
const check=v=>{assert.ok(v);checks++};
function terms(m){
 let f=new Map([[0,1]]);
 for(const [i,j] of m){
  const g=new Map;
  for(const [k,t] of f){
   for(const [a,e] of [[i,1],[j,-1]])g.set(k+3**a,(g.get(k+3**a)??0)+e*t);
  }
  f=g;
 }
 return f;
}
function prod(p,q){
 const out=new Map;
 for(const [k,c] of p)for(const [j,d] of q)out.set(k+j,(out.get(k+j)??0)+c*d);
 return out;
}
const W=Array.from({length:N},(_,k)=>{let t=1;for(let j=0;j<6;j++){if(k%3!==1)t*=2;k=Math.floor(k/3)}return t});
const fs=M.map(terms),sq=fs.map(f=>prod(f,f));
const mix=fs.flatMap((f,i)=>fs.slice(i).map(g=>prod(f,g)));
const gr=(A,B)=>[...A].reduce((s,[k,t])=>s+t*(B.get(k)??0)*W[k],0);
function rank(A,p) {
 const a=A.map(r=>r.map(x=>q(x,p)));let k=0;
 for(let j=0;j<a[0].length&&k<a.length;j++){
  const i=a.findIndex((r,h)=>h>=k&&r[j]);if(i<0)continue;
  [a[i],a[k]]=[a[k],a[i]];
  const inv=Array.from({length:p},(_,m)=>m).find(m=>m*a[k][j]%p===1);
  a[k]=a[k].map(x=>q(x*inv,p));
  for(let i=k+1;i<a.length;i++){const t=a[i][j];a[i]=a[i].map((x,l)=>q(x-t*a[k][l],p));}
  k++;
 }
 return k;
}
for(const f of mix)for(const g of mix)check(gr(f,g)%3===0);
const d=sq.map(f=>sq.map(g=>{
 const a=gr(f,g);
 check(a%3===0);return a/3;
}));
check(rank(d,3)===15);
check(rank(sq.map(f=>Array.from({length:N},(_,j)=>f.get(j)??0)),3)===15);
// Independent partial trace: actual contractions at site 0, not just full divisibility.
for(const f of mix)for(const g of mix){
 const T=Array.from({length:3},()=>[0,0,0]);
 for(const [i,c] of f)for(let b=0;b<3;b++){
  const j=i-i%3+b;
  T[i%3][b]+=c*(g.get(j)??0)*W[j];
 }
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)check(i===j?T[i][j]===T[0][0]:T[i][j]===0);
 check(gr(f,g)===3*T[0][0]);
}
for(const eta of [18,45,72])for(const f of mix)for(const g of mix){
 const residue=q(eta*gr(f,g),81);
 check(residue%27===0&&q(3*residue,81)===0);
}
console.log(checks+" exact assertions: raw derivative Gram, local partial trace, normalized detection and saturation");
