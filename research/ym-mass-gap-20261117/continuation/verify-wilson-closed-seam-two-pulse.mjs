// Compact-cycle Gaussian check: direct integration over the tree and vertex noises,
// against the projected formula. Run: node verify-wilson-closed-seam-two-pulse.mjs
const dot = (x,y) => x.reduce((t,a,i)=>t+a*y[i],0);
const solve = (M, rhs) => {
  const a=M.map((r,i)=>[...r,rhs[i]]);
  const n=rhs.length; let logdet=0;
  for(let i=0;i<n;i++){
    const p=a[i][i];
    if(!(p>0)) throw Error("nonpositive pivot");
    logdet += Math.log(p);
    for(let j=i+1;j<n;j++) {
      const s=a[j][i]/p;
      for(let k=i+1;k<=n;k++) a[j][k]-=s*a[i][k];
    }
  }
  const x=Array(n).fill(0);
  for(let i=n-1;i>=0;i--) x[i]=(a[i][n]-dot(a[i].slice(i+1,n),x.slice(i+1)))/a[i][i];
  return [x,logdet];
};
const check = (x,y) => {
 if(Math.abs(x-y)>1e-9*Math.max(1,Math.abs(x),Math.abs(y))) throw Error(x+" != "+y);
};
let count=0, seed=1729;
const random = () => ((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32-.5)*4;
for(let m=3;m<=22;m++){
 const U=Array.from({length:m},(_,i)=>Array.from({length:2*m-1},(_,j)=>{
    if(j<m-1) return i===m-1 ? -1 : Number(i===j);
    j-=m-1; return Number(j===(i+1)%m)-Number(j===i);
 }));
 const P0=U[m-1].map((x,j)=>j<m-1?x:0);
 const M=Array.from({length:2*m-1},(_,i)=>Array.from({length:2*m-1},(_,j)=>
  Number(i===j)+U.reduce((t,r)=>t+r[i]*r[j],0)+P0[i]*P0[j]));
 const C=Array.from({length:m},(_,i)=>Array.from({length:m},(_,j)=>
  4*Number(i===j)-Number((i+1)%m===j)-Number((j+1)%m===i)));
 for(let k=0;k<60;k++){
   const a=random(), d=U.map(random), f=d.map((v,i)=>v+(i===m-1?a:0));
   const dm=d.reduce((t,x)=>t+x,0)/m, d0=d.map(x=>x-dm);
   const r=M.map((_,j)=>a*P0[j]+U.reduce((t,row,i)=>t+row[j]*f[i],0));
   const [x,ld]=solve(M,r), [y,lc]=solve(C,d0);
   check(a*a+dot(f,f)-dot(r,x),a*a/m+(a+m*dm)**2/m+dot(d0,y));
   check(ld,Math.log(m)+lc-Math.log(2));
   count++;
 }
}
console.log(JSON.stringify({jointQuadraticAndDeterminantChecks:count,scalarComponentEach:true}));
