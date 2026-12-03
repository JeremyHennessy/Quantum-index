import assert from "node:assert/strict";
let checked=0;const ok=x=>{assert.ok(x);checked++;};
const cadd=(a,b)=>[a[0]+b[0],a[1]+b[1]];
const cn=a=>[-a[0],-a[1]], cc=a=>[a[0],-a[1]];
const cm=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const norm=a=>Math.hypot(...a);
const ds=[[0,1],[0,2],[0,3],[1,2],[1,3],[2,3]];
for(let n=1;n<74;n++) {
 const k=Array.from({length:4},(_,i)=>((n*([3,14,23,31][i]))%79)/79*2*Math.PI);
 const q=k.map(t=>[Math.cos(t)-1,Math.sin(t)]),denom=q.reduce((s,x)=>s+norm(x)**2,0);
 const D=ds.map(([i,j])=>[0,1,2,3].map(l=>l===j?q[i]:l===i?cn(q[j]):[0,0]));
 const P=D.map(row=>D.map(r=>row.reduce((s,v,k)=>cadd(s,cm(v,cc(r[k]))),[0,0]).map(x=>x/denom)));
 const tr=P.reduce((s,row,i)=>s+row[i][0],0);
 ok(Math.abs(tr-3)<1e-12);
 for(let i=0;i<6;i++)for(let j=0;j<6;j++){
  const v=P[i].reduce((s,x,k)=>cadd(s,cm(x,P[k][j])),[0,0]);
  ok(norm(cadd(v,cn(P[i][j])))<1e-12);
 }
}
for(const H of [6,8,12,20]) {
 let z=0;
 for(let i=0;i<H;i++)for(let j=0;j<H;j++)for(let k=0;k<H;k++)for(let l=0;l<H;l++)
   z+=(i-j)**2;
 ok(1<=4*H**-3*Math.sqrt(z));
}
console.log(checked+" curvature projection and harmonic scale checks");
