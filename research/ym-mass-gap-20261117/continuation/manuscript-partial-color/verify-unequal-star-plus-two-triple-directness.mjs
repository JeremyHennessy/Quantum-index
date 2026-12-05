import assert from 'node:assert/strict';
const sum=a=>a.reduce((s,v)=>s+v,0);
const C=(a,b)=>Array.from({length:Math.min(a,b)+1},(_,j)=>Math.abs(a-b)+2*j);
function cg(w){let v=[1n];for(const n of w){const z=Array(v.length+n).fill(0n);for(let i=0;i<v.length;i++)if(v[i])for(const t of C(i,n))z[t]+=v[i];v=z;}return v;}
function weights(w,k){
 const d=(sum(w)-k)/2;if(d<0||!Number.isInteger(d))return 0n;
 let v=[1n];
 for(const n of w){const z=Array(v.length+n).fill(0n);let running=0n;
 for(let j=0;j<z.length;j++){running+=(v[j]||0n)-(v[j-n-1]||0n);z[j]=running;}v=z;}
 return (v[d]||0n)-(v[d-1]||0n);
}
let inequalities=0,comparisons=0;const examples=[];
for(let m=4;m<=70;m++){
 const n=[8*m,8*m,9*m,9*m,8*m],s=8*m,kStar=2*m;
 const q=n.map(x=>Math.ceil((x+s-kStar)/2)),a=n.map((x,i)=>x-q[i]),delta=a.map(x=>x+1);
 const ck=x=>{assert(x);inequalities++;};
 ck(sum(q.map(x=>s-x+1))<=s+1);
 const sides=[[[0,1],[2,3,4],2*m],[[2,3],[0,1,4],3*m]];
 let t=0n;
 for(const [B,A,K] of sides){
  const b=B.map(i=>n[i]),ellA=A.map(i=>n[i]),mu=cg(ellA),nu=cg([...b,s]);
  for(let j=0;j<=K;j++)if((mu[j]||0n)>0n&&(nu[j]||0n)>0n){
   const H=(sum(ellA)-j)/2,base=(sum(b)-s-j)/2;assert(Number.isInteger(H)&&Number.isInteger(base));
   for(const u of A){const rem=A.filter(v=>u!==v);ck(H-1>n[u]+a[rem[0]]+a[rem[1]]);ck(j<n[u]-a[u]);}
   ck(base>=sum(B.map(x=>delta[x])));
   assert.equal(mu[j],weights(ellA,j));assert.equal(nu[j],weights([...b,s],j));comparisons+=2;
   t+=mu[j]*nu[j];
  }
 }
 ck((n[4]+s-5*m)/2>delta[4]);
 let rank=t,D=cg([...n,s])[0];assert.equal(D,weights([...n,s],0));comparisons++;
 for(let i=0;i<5;i++){const w=[...n,s];w[i]-=q[i];w[5]-=q[i];const d=cg(w)[0];assert.equal(d,weights(w,0));comparisons++;rank+=d;}
 assert(rank<D);
 if(m===4||m===5||m===8)examples.push({m,rank:String(rank),survivors:String(D-rank),D:String(D)});
}
console.log(JSON.stringify({inequalities,comparisons,examples}));
