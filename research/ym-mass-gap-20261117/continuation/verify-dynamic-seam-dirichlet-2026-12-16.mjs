import assert from "node:assert/strict";
const P=1000003;
const m=x=>(x%P+P)%P;
const prod=(a,b)=>m(a*b);
const pow=(x,n)=>{let y=1;for(;n;n>>=1,x=prod(x,x))if(n&1)y=prod(y,x);return y};
const at=(a,i,j)=>i.map(x=>j.map(y=>a[x][y]));
const neg=a=>a.map(r=>r.map(x=>m(-x)));
const sub=(a,b)=>a.map((r,i)=>r.map((x,j)=>m(x-b[i][j])));
const mul=(a,b)=>a.map(r=>b[0].map((_,j)=>r.reduce((v,x,k)=>m(v+prod(x,b[k][j])),0)));
const t=a=>a[0].map((_,i)=>a.map(r=>r[i]));
const inv=a=>{
 let n=a.length, d=a.map((r,i)=>[...r,...a.map((_,j)=>+(i===j))]);
 for(let i=0;i<n;i++){const j=d.findIndex((r,k)=>k>=i&&r[i]);assert(j>=0);
  [d[i],d[j]]=[d[j],d[i]];let v=pow(d[i][i],P-2);d[i]=d[i].map(x=>prod(x,v));
  for(let j=0;j<n;j++)if(j!==i){const v=d[j][i];d[j]=d[j].map((x,k)=>m(x-prod(v,d[i][k])));}
 }return d.map(r=>r.slice(n));
};
function ring(n,z,c){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>m(i===j?z+2*c:(i-j+n)%n===1||(j-i+n)%n===1?-c:0)));}
let entries=0, identical=0, residues=0;
for(const n of [4,6,8,10,12,16,20]){
 let x=Array.from({length:n},(_,i)=>i), d=[0,n/2], A=x.filter(i=>0<i&&i<n/2), C=x.filter(i=>i>n/2), r=[...A,...C];
 for(const c of [1,4,9,16])for(const mass of [1,2,5])for(const v of [0,1,3,7]){
 const k=ring(n,mass**2+v**2,c), kr=at(k,r,r), ksd=at(k,r,d), mean=neg(mul(inv(kr),ksd));
 const sd=inv(sub(at(k,d,d),mul(neg(t(ksd)),mean)));
 const seam=mul(mul(mean,sd),t(mean)), full=at(inv(k),A,C);
 for(let i=0;i<A.length;i++)for(let j=0;j<C.length;j++){assert.equal(seam[i][j+A.length],full[i][j]);entries++;}
 }
 const zero=ring(n,0,1), E=neg(mul(inv(at(zero,r,r)),at(zero,r,d)));
 for(const row of E){assert.equal(m(row[0]+row[1]),1);identical++;}
 // The exact regularized resolvent at z=0: remove the rank-one projector,
 // invert K(0)+P0 on its complement, then reconstruct Laurent coefficients.
 const e=pow(n,P-2), Q=x.map(()=>x.map(()=>e));
 const S=inv(sub(zero,neg(Q)));
 assert.deepEqual(mul(zero,sub(S,Q)),sub(x.map(i=>x.map(j=>+(i===j))),Q));
 assert.deepEqual(mul(Q,sub(S,Q)),x.map(()=>x.map(()=>0)));
 for(const j of A)for(const k of C){assert.equal(Q[j][k],e);residues++;}
}
console.log(JSON.stringify({entries,identical,residues}));