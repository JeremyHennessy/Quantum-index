// node verify-paper-i-joint-high-color-2026-12-12.mjs
import assert from 'node:assert/strict';
function addLog(a,b) {let t=Math.max(a,b);return t+Math.log1p(Math.exp(Math.min(a,b)-t));}
function logI(n,b) {
 let t=n*Math.log(b/2);
 for(let k=1;k<=n;k++) t-=Math.log(k);
 let z=t;
 for(let k=1;k<20000;k++){
  t+=2*Math.log(b/2)-Math.log(k)-Math.log(k+n);
  z=addLog(z,t);
  if(k>=b/2 && t-z<-43) return z;
 }
 throw Error("series budget");
}
function ratio(n,b) {
 let u=0;
 for(let j=Math.ceil(n+b+150);j>=n;j--) u=b/(2*(j+1)+b*u);
 return u;
}
function root(j) {
 let lo=j*(j+2)/3, hi=2*lo+10;
 const G=b=>1-j/b-ratio(j+1,b);
 assert(G(lo)<0);
 while(G(hi)<0) hi*=2;
 for(let i=0;i<54;i++){const m=(lo+hi)/2; if(G(m)>0)hi=m;else lo=m;}
 return (lo+hi)/2;
}
function logDebit(beta,b,j){return (b-beta)+Math.log(b/beta)+logI(j+1,beta)-logI(j+1,b);}
const debitCache=new Map();
function debit(b,j){const key=b+":"+j; if(!debitCache.has(key))debitCache.set(key,j===0?1:Math.min(1,Math.exp(logDebit(b,Math.max(b,root(j)),j))));return debitCache.get(key);}
let ratioChecks=0, optChecks=0, asymChecks=0, wordChecks=0, fusionChecks=0;
for(const b of [0.25,1,4,16,48,128,256]) for(let n=0;n<=35;n++){
 assert(Math.abs(ratio(n,b)-Math.exp(logI(n+1,b)-logI(n,b)))<2e-12); ratioChecks++;
}
for(let j=1;j<=48;j++){
 const b0=root(j);
 assert(b0>j*(j+2)/3);
 assert(Math.abs(1-j/b0-ratio(j+1,b0))<2e-13);
 if(j>=24){assert(Math.abs(b0/j**2-1/3)<0.05); asymChecks++;}
 for(const beta of [1,2,10,50,200]){
  const b=Math.max(beta,b0), d=logDebit(beta,b,j);
  assert(d<=1e-10);
  for(const t of [.7,.85,1,1.25,1.75]) {
   const a=Math.max(beta,t*b); assert(logDebit(beta,a,j)>=d-2e-10); optChecks++;
  }
 }
}
const tr=(a)=>a.reduce((s,v,i)=>s+v[i],0);
const matmul=(a,b)=>a.map((r)=>b[0].map((_,j)=>r.reduce((s,w,k)=>s+w*b[k][j],0)));
const transpose=a=>a[0].map((_,i)=>a.map(r=>r[i]));
function weight(L,k){
 const G=matmul(L,transpose(L));let H=G;
 for(let j=1;j<k;j++) H=matmul(H,G);
 return tr(H);
}
for(const beta of [1,3,8,16,40]) for(const q of [3,4]) {
 const n=19, r=Array.from({length:n},(_,j)=>Math.exp(logI(j+1,beta)-logI(1,beta))**q);
 for(const mix of [0,.17,.37]){
  const L=r.map((a,i)=>r.map((b,j)=>Math.sqrt(a*b)*(i===j?1:Math.abs(i-j)===1?mix:0)));
  for(const k of [1,2,3,5]) for(const J1 of [1,2,4]) for(const J2 of [0,1,3]){
   const x=L.map((row,i)=>row.map((v,j)=>i>=J1&&j>=J2?v:0));
   const observed=weight(x,k)/weight(L,k);
   for(let m=1;m<=q;m++){assert(observed<=((debit(beta,J1)**m)*(debit(beta,J2)**q))**k+1e-10); wordChecks++;}
   if(!mix&&J1===J2){
    const y=L.map((row,i)=>row.map((v)=>i>=J1?v:0));
    assert(Math.abs(observed-weight(y,k)/weight(L,k))<1e-15);fusionChecks++;
   }
  }
 }
}
console.log(JSON.stringify({ratioChecks,optChecks,asymChecks,wordChecks,fusionChecks}));
