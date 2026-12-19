import assert from 'node:assert/strict';
let count=0;const eq=(a,b)=>{count++;assert.deepEqual(a,b);};
const choose=(n,k)=>{let z=1n;for(let t=1;t<=k;t++)z=z*BigInt(n-t+1)/BigInt(t);return z;};
const rank=q=>{const Q=BigInt(q+1);return (Q**3n+Q)/2n;};
function check(q,m,i,j,k){
 const a=Math.max(j-i,0),b=Math.max(i-j,0),l=i+j+k,p=m-q+l;
 const F=[[0,1,i],[2,3,j],[1,3,k],[0,4,q-i-a],[0,5,a],[1,4,q-i-k],[2,5,q-j-b],[2,4,b],[3,5,q-j-k],[4,5,p]];
 const deg=Array(6).fill(0);for(const [u,v,e] of F){eq(e>=0,true);deg[u]+=e;deg[v]+=e;}
 eq(deg,[q,q,q,q,m+q,m+q]);
 // Expand the nine non-yz factors. Store actual integer coefficients;
 // choose the leading active tuple after multiplying by the yz factor and truncating.
 let poly=new Map([['0,0,0,0,0,0',1n]]);
 for(const [u,v,e] of F.slice(0,-1)){
  const next=new Map();
  for(const [key,c] of poly)for(let r=0;r<=e;r++){const x=key.split(',').map(Number);x[u]+=e-r;x[v]+=r;const key2=x.join(',');next.set(key2,(next.get(key2)||0n)+c*choose(e,r)*(r%2?-1n:1n));}
  poly=next;
 }
 let top=null,coef=0n;const cmp=(a,b)=>{for(let k=0;k<a.length;k++)if(a[k]!==b[k])return a[k]-b[k];return 0;};
 for(const [key,c] of poly)if(c!==0n)for(let r=0;r<=p;r++){
  const x=key.split(',').map(Number);x[4]+=p-r;x[5]+=r;
  if(x[4]>=m||x[5]>=m||m+q-x[4]>=m||m+q-x[5]>=m)continue;
  const u=[x[0],q-x[2],x[1],q-x[3],x[4]];const z=top===null?1:cmp(u,top);
  if(z>0){top=u;coef=0n;}if(z>=0)coef+=c*choose(p,r)*(r%2?-1n:1n);
 }
 eq(top,[q,q,q-i,q-j,p+b]);eq(coef<0n?-coef:coef,1n);return top.join(',');
}
for(const m of [7,8,13,16,23,31,37,49]) {
 const q=Math.floor(m/7),seen=new Set();
 for(let i=0;i<q;i++)for(let j=0;j<q;j++)for(let k=0;k+2*Math.max(i,j)<q;k++){
  const t=check(q,m,i,j,k);eq(seen.has(t),false);seen.add(t);
 }
 eq(seen.size,Array.from({length:Math.ceil(q/2)},(_,t)=>(2*t+1)*(q-2*t)).reduce((a,b)=>a+b,0));
}
for(let q=1;q<=401;q++){
 const t=BigInt(q>>1),s=Array.from({length:Math.ceil(q/2)},(_,i)=>BigInt((2*i+1)*(q-2*i))).reduce((a,b)=>a+b,0n);
 eq(s,q%2?(t+1n)*(2n*t*t+4n*t+3n)/3n:t*(t+1n)*(2n*t+1n)/3n);
 eq(14n*s-rank(q),q%2?(t+1n)*(16n*t*t+32n*t+27n)/3n:(16n*t**3n+24n*t*t+2n*t-3n)/3n);
 eq(14n*s>rank(q),true);
}
console.log(JSON.stringify({integerChecks:count}));
