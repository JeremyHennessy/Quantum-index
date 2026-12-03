import assert from 'node:assert/strict';
const fac=[1n];for(let i=1;i<=52;i++)fac.push(fac[i-1]*BigInt(i));
function add(p,i,j,c){if(!c)return;const key=100*i+j;p.set(key,(p.get(key)??0n)+c);}
const pts=p=>[...p].map(([k,v])=>[Math.floor(k/100),k%100,v]);
function multiply(p,q){const r=new Map;for(const [i,j,v] of pts(p))for(const [k,l,w] of pts(q))add(r,i+k,j+l,v*w);return r;}
function diff(p,a,b){const r=new Map;for(const [i,j,v] of pts(p))if(i>=a&&j>=b)add(r,i-a,j-b,v*(fac[i]/fac[i-a])*(fac[j]/fac[j-b]));return r;}
function adj(p,q){const r=new Map;for(const [i,j,v] of pts(p))for(const [k,l,w] of pts(diff(q,i,j)))add(r,k,l,v*w);return r;}
const norm=p=>pts(p).reduce((s,[i,j,v])=>s+fac[i]*fac[j]*v*v,0n);
function poly(u){const p=new Map;for(let i=0;i<=3;i++)for(let j=0;i+j<=3;j++)add(p,i,j,BigInt((u*(i+2*j+3)+i*i*j+11*j)%13-6));return p;}
let cases=0,haar=0;
for(let u=1;u<=28;u++)for(let v=2;v<=11;v++){
 const p=poly(u),f=poly(v);let sum=0n;
 for(let i=0;i<=3;i++)for(let j=0;i+j<=3;j++){
  const z=norm(adj(diff(p,i,j),f)),d=fac[i]*fac[j];assert.equal(z%d,0n);sum+=z/d;
 }
 assert.equal(sum,norm(multiply(p,f)));cases++;
}
for(let n=0;n<=50;n++)for(let i=0;i<=n;i++)for(let j=0;j<=n;j++){
 const a=fac[n]/(fac[i]*fac[n-i]),b=fac[n]/(fac[j]*fac[n-j]);
 assert.equal(a*b*fac[i]*fac[n-i]*fac[j]*fac[n-j],fac[n]*fac[n]);haar++;
}
console.log(JSON.stringify({normalOrderCases:cases,rankOneNormalizationCases:haar}));