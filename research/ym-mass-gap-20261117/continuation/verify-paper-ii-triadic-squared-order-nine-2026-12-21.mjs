import fs from 'node:fs';
import assert from 'node:assert/strict';
const raw=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const cert=raw.at(-1).cert;
let checks=0;
const ck=(x,msg)=>{assert.ok(x,msg);checks++};
const mod=(x,k)=>((x%k)+k)%k;
const match=L=>L.length?L.slice(1).flatMap((j,i)=>match(L.slice(1).filter((_,k)=>k!==i)).map(P=>[[L[0],j],...P])):[[]];
const ps=match([0,1,2,3,4,5]);
const sg=ps.map(p=>p.flat().reduce((a,x,i,b)=>a*(b.slice(i+1).filter(y=>y<x).length%2?-1:1),1));
const masks=ps.map(P=>{
 let out=[[Array(6).fill(0),1]];
 for(const [i,j] of P){let next=[];for(const [a,c] of out)for(let t=0;t<3;t++){
 const b=a.slice();b[i]=t;b[j]=2-t;next.push([b,c*[1,-2,1][t]]);}out=next;}
 return out.map(([a,c])=>({a,c,k:a.reduce((s,x,i)=>s+x*5**i,0)}));
});
const deltaCenter=2*[0,1,2,3,4,5].reduce((s,i)=>s+5**i,0);
const offset=new Map();
for(const m of masks.flat())for(const n of masks.flat()){
 const k=m.k-n.k+deltaCenter;
 if(!offset.has(k))offset.set(k,m.a.map((x,i)=>x-n.a[i]));
}
function inverseCheck(M){
 const A=M.map(row=>row.map(x=>mod(x,3)));let r=0;
 for(let j=0;j<15;j++){const p=A.findIndex((z,i)=>i>=r&&z[j]);if(p<0)continue;[A[p],A[r]]=[A[r],A[p]];
 const k=A[r][j];A[r]=A[r].map(x=>mod(k*x,3));for(let i=r+1;i<15;i++){const v=A[i][j];A[i]=A[i].map((x,l)=>mod(x-v*A[r][l],3));}r++;}
 return r;
}
const Gram=masks.map(P=>masks.map(Q=>P.reduce((s,{k,a,c})=>s+c*(Q.find(z=>z.k===k)?.c??0)*a.reduce((d,t)=>d*(t===1?1:2),1),0)/8));
for(const row of Gram)for(const x of row)ck(Number.isInteger(x)&&x%3===0,'raw Gram indivisible');
ck(inverseCheck(Gram.map(R=>R.map(x=>x/3)))===15,'Gram/3 rank');
const rootOrders=[];
for(const m of [243,729,2187]){
 const scale=m/9, dec=Array.from({length:10},(_,i)=>i%2?m-(i>>1)*scale:(i>>1)*scale), C=[];
 let b=1n;for(let k=0;k<=m;k++){C.push(Number(b%6561n)*((m-k)%2?-1:1));b=b*BigInt(m-k)/BigInt(k+1);}
 let eta=0;
 const M=Array.from({length:15},()=>Array(15).fill(0));
 for(const [key,w] of cert.witness){
  const t=String(key).padStart(6,'0').split('').map(z=>dec[Number(z)]);
  const compat=ps.map((P,i)=>[P,sg[i]]).filter(([P])=>P.every(([i,j])=>t[i]+t[j]===m));
  if(!compat.length)continue;
  const D=new Int16Array(5**6);
  for(const [k,d] of offset){const n=t.map((x,j)=>x+d[j]);if(n.some(x=>x<0||x>m))continue;
   let a=0;for(const [P,s] of compat)if(P.every(([i,j])=>d[i]+d[j]===0)){
    let z=s;for(const [i] of P)z=(z*C[n[i]])%6561;a=(a+z)%6561;
   }
   ck(a%27===0,'theta coefficient division');D[k]=mod(a,6561)/27;
  }
  eta=mod(eta+w*D[deltaCenter],243);
  const derivative=masks.map(P=>P.map(({a,c,k})=>{
   let z=c;for(let i=0;i<6;i++){
    const n=t[i]+a[i], ny=m-t[i]+2-a[i];
    for(let j=0;j<a[i];j++)z=z*(n-j)%243;
    for(let j=0;j<2-a[i];j++)z=z*(ny-j)%243;
   }return [k,z];
  }));
  for(let i=0;i<15;i++)for(let j=0;j<15;j++){let a=0;
   for(const [k,z] of derivative[i])for(const {c,k:l} of masks[j])a+=z*c*D[k-l+deltaCenter];
   M[i][j]=mod(M[i][j]+a*w*152,243); // 8 * 152 ≡ 1 mod 243
  }
 }
 ck(eta%27===18,'wrong eta digit');
 for(let i=0;i<15;i++)for(let j=0;j<15;j++){
  ck(M[i][j]%27===0,'detector does not land in 9A/81 after divide');
  if(m>=2187)ck(M[i][j]===mod(eta*Gram[i][j],243),'scaled matched-mask product');
 }
 const rank=inverseCheck(M.map(row=>row.map(x=>x/27)));
 ck(rank===15,'coefficient matrix fails to detect all order-nine directions');
 rootOrders.push({m,eta,rank});
}
console.log(JSON.stringify({checks,rootOrders}));
