import assert from "node:assert/strict";
const p=1009,mod=x=>((x%p)+p)%p,ids=[0,1,2,3,4,5],nod=[];
for(let j=1;j<6;j++)for(let k=j+1;k<6;k++)nod.push(ids.map(i=>[0,j,k].includes(i)?1:-1));
const pow=(a,n)=>{let z=1;a=mod(a);for(;n;n>>=1,a=a*a%p)if(n&1)z=z*a%p;return z;};
const Q=(s,x)=>mod(s.reduce((v,j,i)=>v+j*x[i]*x[i],0));
const comp=(n,k)=>k===1?[[n]]:Array.from({length:n+1},(_,i)=>comp(n-i,k-1).map(a=>[i,...a])).flat();
function quotientRank(k,b){
 const B=comp(k,4),V=10*B.length,piv=Array(V).fill(null),check=nod[0];
 let seed=927133;
 const rand=()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed%p;};
 let rank=0;
 for(let it=0;it<2*V+50&&rank<V;it++){
  const y=[0,rand(),rand(),rand(),rand(),0];y[5]=mod(-y.reduce((s,x)=>s+x,0));
  const q=Q(check,y);if(!q)continue;
  const c=mod(y.reduce((s,x)=>s+x*x*x,0)), z=mod(-c*pow(3*q,p-2));
  const x=y.map((x,i)=>mod(x+z*check[i]));
  assert.ok((x.reduce((s,j)=>s+j*j*j,0)%p)===0);
  const row=new Int32Array(V);let zc=0;
  for(const s of nod){
   const base=pow(Q(s,x),b);
   const L=[1,-1].flatMap(u=>{const [i,j,k]=ids.filter(i=>s[i]===u);return [mod(x[i]-x[k]),mod(x[j]-x[k])];});
   const powers=L.map(x=>{const a=[1];for(let d=1;d<=k;d++)a.push(a[d-1]*x%p);return a;});
   for(const [a,b,c,d] of B)row[zc++]=base*powers[0][a]%p*powers[1][b]%p*powers[2][c]%p*powers[3][d]%p;
  }
  for(let j=0;j<V;j++){
   const t=row[j];if(t===0)continue;
   const v=piv[j];if(v){for(let h=j;h<V;h++)row[h]=(row[h]+p*p-t*v[h])%p;}
   else{const ti=pow(t,p-2);for(let h=j;h<V;h++)row[h]=row[h]*ti%p;piv[j]=row;rank++;break;}
  }
 }
 return [k,b,V,rank];
}
for(const [k,b] of [[3,4],[3,5],[5,6],[5,7],[6,8],[6,9]]){const result=quotientRank(k,b);assert.equal(result[2],result[3]);console.log(...result);}
