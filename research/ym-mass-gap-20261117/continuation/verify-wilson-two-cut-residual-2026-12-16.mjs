// Original-period two-cut identities checked in the exact rational four-state comparator.
const I=(n)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>BigInt(i===j)));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mul=(A,B)=>A.map(r=>tr(B).map(c=>r.reduce((s,v,i)=>s+v*c[i],0n)));
const pow=(A,n)=>{let B=I(A.length);while(n--)B=mul(B,A);return B;};
const add=(A,B,s=1n)=>A.map((r,i)=>r.map((v,j)=>v+s*B[i][j]));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0n);
const T=[[11n,3n,1n,1n],[3n,11n,1n,1n],[1n,1n,9n,5n],[1n,1n,5n,9n]]; // divide by 16
const P=[[0n,0n,1n,-1n],[0n,0n,-1n,1n],[1n,-1n,0n,0n],[-1n,1n,0n,0n]]; // u v^t + v u^t up to scale
let checks=0;
const ok=(q)=>{if(!q)throw Error("failed at "+checks);checks++;};
for(let m=2;m<=36;m++){
 const K=pow(T,m),Z=trace(pow(T,2*m));
 for(let r=0;2*r+1<m;r++){
  const J=mul(mul(pow(T,r),P),pow(T,m-1-r)), A=add(J,tr(J),-1n);
  const W=A.map((row,i)=>row.map((a,j)=>a*K[i][j]));
  ok(Z>0n);
  for(let i=0;i<4;i++){
   ok(W[i].reduce((s,x)=>s+x,0n)===0n);
   for(let j=0;j<4;j++) ok(W[i][j]===-W[j][i]);
  }
  let norm=trace(mul(A,tr(A)));
  const C=(s)=>trace(mul(mul(mul(P,pow(T,s-1)),P),pow(T,2*m-s-1)));
  ok(norm>0n);
  ok(norm===2n*(C(2*r+1)-C(m)));
  const u=[1n,-1n,0n,0n],v=[0n,0n,1n,-1n];
  ok(norm===8n*(8n**BigInt(r)*4n**BigInt(m-1-r)-4n**BigInt(r)*8n**BigInt(m-1-r))**2n);
 }
}
console.log(checks+" exact integer assertions");
