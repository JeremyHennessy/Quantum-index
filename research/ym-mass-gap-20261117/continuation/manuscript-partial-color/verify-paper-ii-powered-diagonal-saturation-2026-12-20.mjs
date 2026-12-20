import assert from "node:assert/strict";
let checks=0;const eq=(a,b)=>{assert.equal(a,b);checks++},P=101,mod=x=>(x%P+P)%P;
const pow=(x,y)=>{let out=1;for(;y;y>>=1,x=mod(x*x))if(y&1)out=mod(out*x);return out};
const bin=(n,k)=>{if(k<0||k>n)return 0;let a=1;for(let j=1;j<=k;j++)a=mod(a*(n-j+1)*pow(j,P-2));return a};
function rank(a){
 if(!a.length)return 0;let r=0;
 for(let j=0;j<a[0].length&&r<a.length;j++){
  let u=r;while(u<a.length&&!a[u][j])u++;if(u===a.length)continue;
  [a[r],a[u]]=[a[u],a[r]];const inv=pow(a[r][j],P-2);
  for(let k=j;k<a[r].length;k++)a[r][k]=mod(a[r][k]*inv);
  for(let i=r+1;i<a.length;i++)if(a[i][j]){const s=a[i][j];for(let k=j;k<a[i].length;k++)a[i][k]=mod(a[i][k]-s*a[r][k])}
  r++;
 }return r;
}
const exponents=(p,d)=>Array.from({length:p},(_,i)=>i).filter(i=>0<=d-i&&d-i<p);
const multiplication=(p,d,k)=>exponents(p,d).map(x=>exponents(p,d-k).map(y=>bin(k,x-y)));
for(let p=3;p<=20;p++){
 const t=Math.floor((3*p-3)/2);
 for(let d=0;d<=2*p-2;d++){
  const E=exponents(p,d),M=multiplication(p,d,p),k=rank(M.map(row=>row.slice()));
  eq(k,Math.min(E.length,exponents(p,d-p).length));
  if(d>t)eq(E.length-k,0);
 }
 const E=exponents(p,t),M=multiplication(p,t,p),lower=exponents(p,t-1);
 const full=M.map((r,i)=>[...r,...lower.map(y=>Number(E[i]===y+1))]);
 eq(rank(full),E.length);
}
const bracketCount=(ds)=>{
 let state=[1];for(let i=0;i<ds.length;i++){
  let next=Array(state.length+ds[i]).fill(0);
  for(let j=0;j<state.length;j++)for(let c=0;c<=Math.min(j,ds[i]);c++)next[j+ds[i]-2*c]+=state[j];
  state=next;
 }return state[0];
};
for(const n of [8,9]){
 const p=n-1,t=Math.floor((3*p-3)/2);
 eq(2*t+p-1,3*n);
 eq(mod(p),p);
 const ambient=bracketCount(Array(6).fill(n));
 eq(ambient,((n+1)**3+n+1)/2);
 const residual=bracketCount([1,1,n,n,n,n]);
 assert.ok(ambient-11*residual>0);checks++;
 console.log({n,p,t,ambient,residual,survivorsAtLeast:ambient-11*residual});
}
console.log(checks+" exact rank and support checks");
