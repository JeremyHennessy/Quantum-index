// Discrete quadrature check of positive capped moment matching.
const lin=(M,y)=>{let A=M.map((r,i)=>[...r,y[i]]),n=y.length;
 for(let k=0;k<n;k++){
  let p=k;for(let j=k+1;j<n;j++)if(Math.abs(A[j][k])>Math.abs(A[p][k]))p=j;
  [A[k],A[p]]=[A[p],A[k]];
  const d=A[k][k];A[k]=A[k].map(x=>x/d);
  for(let j=0;j<n;j++)if(j!==k){const g=A[j][k];A[j]=A[j].map((x,i)=>x-g*A[k][i]);}
 }return A.map(x=>x[n]);};
let checks=0,max=0;
for(const K of [1,2,3])for(const lambda of [60,90,120])for(const cap of [.35,.5]){
 const y=Array.from({length:12000},(_,i)=>(i+.5)*2*lambda/12000);
 const raw=y.map(t=>Math.exp(-t)*Math.sqrt(t*(2-t/lambda))), z=raw.reduce((a,b)=>a+b,0);
 const p=raw.map(x=>x/z), seg=i=>y.map((t,j)=>[t,j]).filter(([t])=>Math.abs(t-(.55+i))<.13).map(([,j])=>j);
 const sets=Array.from({length:K+1},(_,i)=>seg(i));
 const mass=sets.map(S=>S.reduce((s,j)=>s+p[j],0));
 const M=Array.from({length:K+1},(_,k)=>sets.map((S,i)=>S.reduce((s,j)=>s+p[j]*y[j]**k,0)/mass[i]));
 const lose=Array.from({length:K+1},(_,k)=>p.reduce((s,v,i)=>s+(y[i]>lambda*cap?v*y[i]**k:0),0));
 const D=lin(M,lose), out=p.map((v,i)=>y[i]>lambda*cap?0:v);
 if(D.some((x,i)=>x < -mass[i]))throw Error("positivity");
 sets.forEach((S,i)=>S.forEach(j=>out[j]+=p[j]*D[i]/mass[i]));
 for(let k=0;k<=K;k++){
  const base=p.reduce((s,v,j)=>s+v*y[j]**k,0), got=out.reduce((s,v,j)=>s+v*y[j]**k,0);
  const rel=Math.abs(base-got)/Math.max(1,Math.abs(base));
  if(rel>2e-12)throw Error("moment calibration");checks++;max=Math.max(max,rel);
 }
}
console.log(checks+" capped moment checks; max relative residual "+max+".");
