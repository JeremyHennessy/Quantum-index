import assert from 'node:assert/strict';
const P=65521, mod=x=>(x%P+P)%P;
const choose=(n,k)=>{ if(k<0||k>n)return 0; let out=1;for(let i=1;i<=k;i++)out=out*(n-i+1)/i;return out; };
const pow=(a,n)=>{let r=1;while(n){if(n%2)r=mod(r*a);a=mod(a*a);n>>=1;}return r;};
const rank=columns=>{if(!columns.length)return 0;let rs=columns.map(c=>c.map(mod));let k=0;
for(let j=0;j<rs[0].length&&k<rs.length;j++){let i=rs.findIndex((r,h)=>h>=k&&r[j]);if(i<0)continue;[rs[i],rs[k]]=[rs[k],rs[i]];let u=pow(rs[k][j],P-2);for(let h=k+1;h<rs.length;h++){let a=mod(u*rs[h][j]); for(let l=j;l<rs[h].length;l++)rs[h][l]=mod(rs[h][l]-a*rs[k][l]);}k++;}return k;};
const cols=(N,t,k)=>Array.from({length:Math.max(0,N+1-t)},(_,i)=>Array.from({length:N+1},(_,s)=>k===0?+(s===t+i):k===1?+(s===i):choose(t,s-i)*((-1)** Math.max(0,s-i))));
let wt=0, cuts=0, bins=0, defects=0;
for(let a=0;a<=6;a++)for(let b=0;b<=6;b++)for(let c=0;c<=6;c++)for(let d=0;d<=6;d++){
const x=[a,b,c,d],S=a+b+c+d;if(S%2||Math.max(...x)>S/2)continue;
const L=x.map((v,i)=>x.map((w,j)=>i!==j?Math.max(0,v+w-S/2):0));
const cap=x.map((v,i)=>v-L[i].reduce((s,u)=>s+u,0));
assert.ok(cap.every(v=>v===cap[0]&&v>=0));const N=cap[0];wt++;
for(let i=1;i<=3;i++){
const [u,v]=[1,2,3].filter(k=>k!==i).map(k=>x[k]);
const left=Array.from({length:Math.min(a,x[i])+1},(_,k)=>a+x[i]-2*k);
const right=Array.from({length:Math.min(u,v)+1},(_,k)=>u+v-2*k);
for(let s=-1;s<=S+1;s++){
const t=Math.max(0, Math.ceil((a+x[i]-s)/2)-L[0][i]);
assert.equal(Math.max(0,N+1-t),left.filter(j=>j<=s&&right.includes(j)).length);cuts++;
}
}
}
for(let N=0;N<=10;N++)for(let a=0;a<=N+2;a++)for(let b=0;b<=N+2;b++)for(let c=0;c<=N+2;c++){
 const ts=[a,b,c],C=ts.map((t,i)=>cols(N,t,i)),r0=N+1;
 const r=t=>Math.max(0,r0-t);
 const R=rank(C.flat());assert.equal(R,Math.min(r0,ts.reduce((s,t)=>s+r(t),0)));
 let B1=0;
 const pairs=[[0,1],[0,2],[1,2]];
 for(const [i,j] of pairs)assert.equal(C[i].length+C[j].length-rank([...C[i],...C[j]]),r(ts[i]+ts[j]));
 B1=pairs.reduce((s,[i,j])=>s+r(ts[i]+ts[j]),0)-r(a+b+c);
 const h=C.flat().length-R-B1;assert.ok(h>=0);if(h>0)defects++;bins++;
}
console.log({wt,cuts,bins,defects});