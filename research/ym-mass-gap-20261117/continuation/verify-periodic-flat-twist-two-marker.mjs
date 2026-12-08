// Finite-grid checks of the twisted curl projector and its origin discontinuity.
// The O(N^-4) uniform estimate is analytic, not fitted from these outputs.
let checks=0;
function check(a,b,t=2e-10){if(Math.abs(a-b)>t)throw Error(JSON.stringify([a,b,t]));checks++;}
const planes=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
function grid(n,theta,shift=[0,0,0,0],x=[0,0,0,0]){
 let tr=0, a=0,b=0;
 for(let i=0;i<n**4;i++){
  let v=i;const p=theta.map((t,j)=>{const k=v%n;v=Math.floor(v/n);return (2*Math.PI*(k+shift[j])+t)/n;});
  const u=p.map(t=>4*Math.sin(t/2)**2), m=u.reduce((a,b)=>a+b);
  if(m<1e-27)continue;
  tr+=planes.reduce((s,[j,k])=>s+(u[j]+u[k])/m,0);
  a+=(u[0]+u[1])*Math.cos(p.reduce((s,v,j)=>s+v*x[j],0))/m;
  b+=(u[0]+u[1])*Math.sin(p.reduce((s,v,j)=>s+v*x[j],0))/m;
 }
 return [tr/n**4,a/n**4,b/n**4];
}
for(const n of [4,6,8,10,12])for(const t of [[0,0,0,0],[1e-8,0,0,0],[0,0,-1e-8,0],[0.3,-1.2,2.7,1.4],[Math.PI,0,0,0]]){
 const x=[1,2,-1,0], z=grid(n,t,[0,0,0,0],x), g=grid(n,t,[1,-2,4,-3],x), w=grid(n,t.map(v=>-v),[0,0,0,0],x);
 check(z[0],3- (t.every(v=>!v)?3/n**4:0));
 check(z[0],g[0]);check(z[1],g[1]);check(z[2],g[2]);check(z[1],w[1]);check(z[2],-w[2]);
 const seam=grid(n,t,[0,0,0,0],[1+n,2,-1,0]);
 check(seam[1],z[1]*Math.cos(t[0])-z[2]*Math.sin(t[0]));
 check(seam[2],z[1]*Math.sin(t[0])+z[2]*Math.cos(t[0]));
}
console.log({checks,grids:25});
