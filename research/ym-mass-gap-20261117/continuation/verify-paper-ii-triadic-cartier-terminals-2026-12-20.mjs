import fs from "node:fs";
import assert from "node:assert/strict";
const [statesFile,rawFile]=process.argv.slice(2), basis=JSON.parse(fs.readFileSync(statesFile,"utf8"));
const dualData=JSON.parse(fs.readFileSync(rawFile,"utf8")), cert=dualData.at(-1).cert,M=243,p=81;
const coord=k=>Array.from({length:4},(_,j)=>Math.floor(k/128**j)%128);
const encode=t=>t.reduce((s,x,j)=>s+x*256**j,0);
const residue=x=>((x%p)+p)%p;
const C=[];
for(let d=0;d<=M;d++){let z=1n;C[d]=[];for(let j=0;j<=d;j++){C[d].push(residue(Number(((d-j)%2?-z:z)%81n)));z=z*BigInt(d-j)/BigInt(j+1);}}
let cacheHits=0;
function coef(Q,h,k,t,mem){
 if(t.some(i=>i<0||i>Q)||t.reduce((x,y)=>x+y,0)!==2*Q)return 0;
 const index=encode(t);if(mem.has(index)){cacheHits++;return mem.get(index);}
 const [e,f,g,j]=t,lo=Math.max(0,e-k,h-f,e+g-k-h),hi=Math.min(h,e,h-f+k,e+g-k);let r=0;
 for(let a=lo;a<=hi;a++){const x=C[h][a];if(!x)continue;
    const b=e-a,c=f-h+a,d=g-k+b;const y=C[h][d];if(y)r=(r+(x*y%81)*C[k][b]*C[k][c])%81;}
 mem.set(index,r);return r;
}
const E=Array.from({length:10},(_,i)=>i%2?M-27*(i>>1):27*(i>>1));
const witness=cert.witness.map(([x,w])=>[String(x).padStart(6,"0").split("").map(i=>E[+i]),w]);
const sets=[];
for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
 const agg=new Map(),co=new Map();
 for(const [a,w] of witness){
   if(a[i]+a[j]!==M)continue;
   const t=a.filter((_,k)=>k!==i&&k!==j),key=encode(t);
   co.set(key,t);agg.set(key,residue((agg.get(key)||0)+w*C[M][a[i]]));
 }
 sets.push({pair:[i,j],terms:[...agg].filter(([,a])=>a).map(([k,w])=>[co.get(k),w])});
}
let checks=0;
for(const carry of [0,1]){
 const S=carry?basis:[[[0,1]]];
 const all=S.map(P=>P.map(([k,c])=>{const t=coord(k);assert.equal(t.reduce((x,y)=>x+y,0),54*carry);assert(t.every(x=>x<=27*carry));return [t,c];}));
 for(let b=0;b<=9-carry;b++){
  const a=9-carry-b,H=27*a,J=27*b;
  const lead=new Map(), exact=new Map(), L=new Map();
  const pts=[...new Map(sets.flatMap(({terms})=>terms.map(([t])=>[encode(t),t]))).values()];
  for(const {pair,terms} of sets)if(terms.some(([,w])=>w%3))for(const [t,w] of terms)if(w%3)L.set(encode(t),t);
  const dotSet=sets.map(()=>new Int32Array(all.length)),fast=new Map();
  for(const t of pts){
   const tf=t.map(x=>x/3),id=encode(t),isUnit=L.has(id);
   const fn=new Array(all.length).fill(0);
   for(let n=0;n<all.length;n++){
    let sum=0;
    for(const [k,c] of all[n]){
     const main=k.every(x=>x%3===0)?coef((H+J)/3,H/3,J/3,tf.map((x,i)=>x-k[i]/3),lead):0;
     let x=main;
     if(isUnit && c%3!==0){
      x=coef(H+J,H,J,t.map((x,i)=>x-k[i]),exact);
      assert.equal(residue(x-main)%27,0);
     }
     sum=(sum+c*x)%81;
    }
    fn[n]=sum;
   }
   // For an output whose correction is retained globally, this full row is safe
   // even for nonunit column weights. Otherwise all its weights kill the 27 term.
   fast.set(id,fn);
  }
  for(const [i,{pair,terms}] of sets.entries()){
   let r=dotSet[i];
   for(const [t,w] of terms){const v=fast.get(encode(t));for(let n=0;n<r.length;n++)r[n]+=w*v[n];}
   for(const [n,x] of r.entries()){assert.equal(x%81,0,JSON.stringify({carry,b,pair,n,x}));checks++;}
  }
 }
}
console.log(JSON.stringify({basis:basis.length,tests:checks,cacheHits}));

// Independent target calculation modulo 729, before exact division by nine.
function tripleResidue(m){
 let b=1n;const C=[];
 for(let j=0;j<=m;j++){const x=(m-j)%2?-b:b;C.push((x%729n+729n)%729n);b=b*BigInt(m-j)/BigInt(j+1);}
 const q=m/9,ex=Array.from({length:10},(_,i)=>i%2?m-(i>>1)*q:(i>>1)*q);
 const pairs=(a)=>a.length?a.slice(1).flatMap(j=>pairs(a.filter(i=>i!==j&&i!==a[0])).map(p=>[[a[0],j],...p])):[[]];
 const P=pairs([0,1,2,3,4,5]).map(s=>[s,s.flat().reduce((v,x,i,a)=>v*((a.slice(i+1).filter(y=>x>y).length%2)?-1n:1n),1n)]);
 let out=0n;
 for(const [n,a] of cert.witness){
  const t=String(n).padStart(6,"0").split("").map(i=>ex[+i]);let s=0n;
  for(const [pair,sgn] of P){
   let z=sgn;for(const [i,j] of pair){if(t[i]+t[j]!==m){z=0n;break;}z=z*C[t[i]]%729n;}s=(s+z)%729n;
  }
  assert(s%9n===0n);out=(out+BigInt(a)*(s/9n))%81n;
 }
 return Number((out+81n)%81n);
}
const targets=[81,243,729,2187].map(m=>[m,tripleResidue(m)]);
for(const [m,t] of targets)assert.equal(t,54,"triple residue at "+m);
console.log(JSON.stringify({certifiedTripleResidues:targets}));
