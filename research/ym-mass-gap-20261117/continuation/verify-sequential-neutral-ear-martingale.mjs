import assert from 'node:assert/strict';
let n=0;
for(let j=1;j<=128;j++){
 const k=5,latent=[.2,.35,.45],F=[-2,j*.01+.3,1.1],G=[.8,-j*.02,2];
 const u=(p,x)=>x.reduce((r,v,i)=>r+v*p[i],0);
 let nodes=[{p:latent,w:1}],s=0,r=0;
 const zero=u(latent,F)*u(latent,G);
 for(let i=0;i<k;i++){
  const ep=.15*Math.exp(-i/2),next=[];
  for(const {p,w} of nodes){
   const a=u(p,F),b=u(p,G);
   for(const y of [-1,1]){
    const v=p.map((x,h)=>x*(1+y*ep*Math.sin(j+h+i))),z=v.reduce((a,x)=>a+x,0),q=v.map(x=>x/z);
    s+=w*z/2*(u(q,F)-a)*(u(q,G)-b);
    next.push({p:q,w:w*z/2});
   }
  }
  r+=(ep/(1-ep))**2*Math.sqrt(u(latent,F.map(x=>x*x))*u(latent,G.map(x=>x*x)));
  assert.ok(Math.abs(s)<=r+1e-12);n++;
  nodes=next;
 }
 const t=nodes.reduce((s,{p,w})=>s+w*u(p,F)*u(p,G),0);
 assert.ok(Math.abs(t-zero-s)<1e-12);n++;
}
console.log(n+" sequential posterior orthogonality and source increment checks passed");
