// Factorial unit arithmetic: cross-check relabeling the same dual without BigInt Pascal tables.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const [file,...scales]=process.argv.slice(2);
const saved=JSON.parse(fs.readFileSync(file,'utf8'));
const {cert}=saved.at(-1), M=729, P=81;
assert.equal(cert.modulus,P);
const pairs=Array.from({length:6},(_,i)=>Array.from({length:5-i},(_,d)=>[i,i+d+1])).flat();
const match=(a)=>a.length?a.slice(1).flatMap(j=>match(a.filter(x=>x!==a[0]&&x!==j)).map(p=>[[a[0],j],...p])):[[]];
const forests=match([0,1,2,3,4,5]).map(p=>[p,p.flat().reduce((s,k,i,a)=>s*((a.slice(i+1).filter(x=>x<k).length%2)?-1:1),1)]);
const inverses=new Uint16Array(M);
for(let i=1;i<M;i++)if(i%3)for(let j=1;j<M;j++)if(i*j%M===1){inverses[i]=j;break;}
for(const m of scales.map(Number)){
 const q=m/9;assert(Number.isInteger(q));
 const U=new Uint16Array(m+1),val=new Uint32Array(m+1);U[0]=1;
 for(let i=1;i<=m;i++){
  let j=i,k=0;while(j%3===0){j/=3;k++;}
  U[i]=U[i-1]*j%M;val[i]=val[i-1]+k;
 }
 const powers=[1,3,9,27,81,243];
 function C(d,k,p){
   if(k<0||k>d)return 0;
   const e=val[d]-val[k]-val[d-k];if(e>=(p===P?4:6))return 0;
   const a=((U[d]*inverses[U[k]]%p)*inverses[U[d-k]]%p)*powers[e]%p;
   return (d-k)%2?(p-a)%p:a;
 }
 const e=Array.from({length:10},(_,i)=>i%2?m-(i>>1)*q:(i>>1)*q);
 const W=cert.witness.map(([n,a])=>[String(n).padStart(6,'0').split('').map(x=>e[+x]),a]);
 let target=0;
 for(const [t,a] of W){
   let z=0;for(const [line,s] of forests){
    let v=s;for(const [i,j] of line){v=t[i]+t[j]===m?v*C(m,t[i],M)%M:0;if(!v)break;}
    z=(z+v)%M;
   }
   assert(z%9===0);target=(target+a*(z/9))%P;
 }
 assert.equal((target+P)%P,cert.value);
 // Evaluate the nonzero dual slice first, then all four-point basis columns.
 const cached=new Map();let checks=0;
 function values(t) {
   const key=t.join(',');if(cached.has(key))return cached.get(key);
   const arr=new Uint8Array(m+1),[e0,e1,e2,e3]=t;
   for(let j=0;j<=m;j++){
    const u=m-j,lo=Math.max(0,e0-j,u-e1,e0+e2-j-u),hi=Math.min(u,e0,u-e1+j,e0+e2-j);
    let s=0;
    for(let r0=lo;r0<=hi;r0++){
      const a=C(u,r0,P);if(!a)continue;
      const s0=e0-r0,s1=e1-u+r0,r1=e2-j+s0;
      if(e3!==u-r1+j-s1)continue;
      const b=C(u,r1,P);if(!b)continue;
      const c=C(j,s0,P);if(!c)continue;
      s=(s+(a*b%P)*c*C(j,s1,P))%P;
    } arr[j]=s;
   }
   cached.set(key,arr);return arr;
 }
 for(const [i,j] of pairs){
   const weights=new Map(), other=[0,1,2,3,4,5].filter(k=>k!==i&&k!==j);
   for(const [t,a] of W)if(t[i]+t[j]===m){
     const c=C(m,t[i],P);if(!c)continue;
     const k=other.map(k=>t[k]).join(',');
     weights.set(k,((weights.get(k)||0)+a*c)%P);
   }
   const totals=new Int32Array(m+1);
   for(const [k,a] of weights)if(a){const b=values(k.split(',').map(Number));for(let j=0;j<=m;j++)totals[j]+=a*b[j];}
   for(const v of totals){assert.equal(v%P,0);checks++;}
 }
 console.log(JSON.stringify({m,modulus:P,tripleValue:cert.value,columns:checks,uniqueDualSlices:cached.size}));
}
