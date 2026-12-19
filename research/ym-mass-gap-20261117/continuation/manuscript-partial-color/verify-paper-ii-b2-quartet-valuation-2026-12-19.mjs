// Independent arithmetic replay of the quartet lead coefficients; no CAS or field reduction.
import assert from "node:assert/strict";
const C=(n,k)=>{if(k<0||k>n)return 0n;let z=1n;for(let j=1;j<=k;j++)z=z*BigInt(n-j+1)/BigInt(j);return z;};
const fac=n=>{let z=1n;for(let j=2;j<=n;j++)z*=BigInt(j);return z;};
function det(x){
 const a=x.map(r=>r.slice());let last=1n,sign=1n;
 for(let i=0;i+1<a.length;i++){
  if(!a[i][i]){const j=a.findIndex((r,k)=>k>i&&r[i]);if(j<0)return 0n;[a[i],a[j]]=[a[j],a[i]];sign=-sign;}
  const p=a[i][i];
  for(let j=i+1;j<a.length;j++)for(let k=i+1;k<a.length;k++){
   const v=a[j][k]*p-a[j][i]*a[i][k];assert.equal(v%last,0n);a[j][k]=v/last;
  }
  for(let j=i+1;j<a.length;j++)a[j][i]=0n;
  last=p;
 }
 return sign*a.at(-1).at(-1);
}
let checks=0;
for(let m=1;m<=56;m++)for(let k=1;k<=Math.min(m,18);k++){
 const binmat=Array.from({length:k},(_,i)=>Array.from({length:k},(_,j)=>C(m,k+i-j)));
 const d=det(binmat);let N=1n,D=1n;
 for(let i=0;i<k;i++){N*=fac(m+i)*fac(i);D*=fac(k+i)*fac(m-k+i);}
 assert(d>0n);assert.equal(d*D,N);checks+=2;
}
function choose(a,k,i=0,r=[]){
 if(!k)return [r];
 return a.slice(i,a.length-k+1).flatMap((x,j)=>choose(a,k-1,i+j+1,r.concat(x)));
}
for(let m=1;m<=8;m++)for(let q=0;q<Math.min(m,4);q++)for(let k=1;k<=q+1;k++){
 const cols=choose(Array.from({length:q+1},(_,i)=>i),k);
 const rows=choose(Array.from({length:m},(_,i)=>i+q+1),k);
 let min=Infinity, hits=0;
 for(const a of rows)for(const b of cols){
  if(det(a.map(i=>b.map(j=>C(m,i-j))))===0n)continue;
  const e=a.reduce((s,x)=>s+x,0)-b.reduce((s,x)=>s+x,0);
  if(e<min){min=e;hits=0}if(e===min)hits++;
 }
 assert.equal(min,k*k);assert.equal(hits,1);checks+=2;
}
for(let n=8;n<=160;n++){
 const q=Math.floor(n/8),m=n-q;
 for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
  const deg=[n,n,n+2*d,n+2*e],sum=deg.reduce((a,b)=>a+b,0)/2;
  const ex=[deg[0]+deg[1]-sum,deg[0]+deg[2]-sum,deg[0]+deg[3]-sum];
  const h=(sum-ex.reduce((z,x)=>z+Math.abs(x),0))/2,M=m+Math.min(d,e),j=q-Math.max(d,e);
  assert.equal(m+d-Math.max(ex[1],0),M);
  assert.equal(m+e-Math.max(ex[2],0),M);
  assert.equal(h-M,j);
  assert(2*j+1<m);checks+=4;
 }
}
console.log(`${checks} exact lead-minor, valuation-minimum, and literal degree checks passed`);
