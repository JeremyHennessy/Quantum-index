
const need=(q,m)=>{if(!q)throw Error(m)};
const A=256,grid=Array.from({length:A},(_,i)=>(i+.5)*Math.PI/A);
let n=0;
for(const D of [.012,.03,.1,.4]) {
 const weights=grid.map(t=>2*Math.sin(t)**2/A);
 const chars=grid.map(t=>Array.from({length:48},(_,j)=>Math.sin((j+1)*t)/Math.sin(t)));
 for(const dist of [1,2,4,8,16]){
  let mean=0,second=0;
  const eig=Array.from({length:48},(_,j)=>Math.exp(-D*dist*j*(j+2)));
  for(let i=0;i<A;i++)for(let k=0;k<A;k++){
   let trans=0;for(let j=0;j<48;j++)trans+=eig[j]*chars[i][j]*chars[k][j];
   const w=weights[i]*weights[k]*trans;
   mean+=w;second+=w*(chars[i][2]-chars[k][2])**2;
  }
  need(Math.abs(mean-1)<2e-12,"normalized bridge chain");n++;
  need(Math.abs(second-2*(1-Math.exp(-8*D*dist)))<2e-12,"exact adjoint variance on paths");n++;
 }
}
for(const lam of [.2,.5,1])for(const r of [.08,.22,Math.pow(Math.sqrt(2)-1,2)]){
 const q=r**8,m=Math.round(lam/q);let Z=0,E=0;
 for(let k=0;k<A;k++){
  const th=grid[k],u=Math.cos(2*th),w=2*Math.sin(th)**2/A;
  const wq=w*Math.exp(m*Math.log1p(-2*q*(1-u)/(1-2*q*u+q*q)));
  Z+=wq;E+=wq*(1+2*u);
 }
 need(E/Z>0,"spectator-biased first-order char");n++;
}
console.log(n+" diagnostics passed.");