import assert from "node:assert/strict";
let checks=0;
const close=(a,b,tol=1e-9)=>{assert.ok(Math.abs(a-b)<tol,[a,b]);++checks};
const yes=b=>{assert.ok(b);++checks};
const q=(a,b)=>[a[0]*b[0]-a[1]*b[1]-a[2]*b[2]-a[3]*b[3],a[0]*b[1]+a[1]*b[0]+a[2]*b[3]-a[3]*b[2],a[0]*b[2]-a[1]*b[3]+a[2]*b[0]+a[3]*b[1],a[0]*b[3]+a[1]*b[2]-a[2]*b[1]+a[3]*b[0]];
const star=a=>a.map((v,i)=>i?-v:v);
const exp=(t,x)=>[Math.cos(t),...x.slice(1).map(v=>v*Math.sin(t))];
const I=[0,1,0,0], K=[0,0,0,1];
for(const L of [[4,4,5],[6,4,7],[3,4,5],[6,6,8]]){
 const inc=(x,k)=>x.map((v,i)=>i===k?(v+1)%L[i]:v);
 const sites=[];for(let x=0;x<L[0];x++)for(let y=0;y<L[1];y++)for(let z=0;z<L[2];z++)sites.push([x,y,z]);
 for(const m of [1,2,L[0]*L[1]/4]){
  const phi=2*Math.PI*m/(L[0]*L[1]), F=exp(phi,K), J=q(star(F),I), c=F[0];
  const energy=(u,v,t)=>{
   const link=(x,i)=>{
    const f=exp(i===0?-phi*x[1]:i===1&&x[1]===L[1]-1?phi*L[1]*x[0]:0,K);
    return x[0]===0&&x[1]===0&&i<2?q(exp(t*(i===0?u:v)[x[2]],i===0?I:J),f):f;
   };
   let W=0;
   for(const x of sites)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){
    const P=q(q(q(link(x,i),link(inc(x,i),j)),star(link(inc(x,j),i))),star(link(x,j)));
    W+=1-P[0];
   }
   return W;
  };
  for(let seed=0;seed<20;seed++){
   const u=Array.from({length:L[2]},(_,z)=>Math.sin(z+seed)),v=u.map((_,z)=>Math.cos(z*2-seed)),t=.015*(seed+1);
   const delta=u.reduce((s,x,z)=>{
    const y=v[z],a=Math.cos(t*x),b=Math.cos(t*y),zz=(z+1)%L[2];
    return s+c*(3-a*b-a-b)-Math.sin(t*x)*Math.sin(t*y)+2-Math.cos(t*(x-u[zz]))-Math.cos(t*(y-v[zz]));
   },0);
   close(energy(u,v,t)-sites.length*(1-c),delta);
  }
  if(Math.abs(c)<1e-10){
   const u=Array.from({length:L[2]},(_,z)=>[.5,1,.5][z]??0);
   yes(energy(u,u,.5)-sites.length*(1-c)<=-13/128+1e-9);
  }
 }
}
for(let l=3;l<=120;l++)for(let k=0;k<l;k++){
 const w=Array.from({length:l},(_,i)=>Math.cos(i*k*2*Math.PI/l));
 const sq=w.reduce((r,v)=>r+v*v,0),grad=w.reduce((r,v,i)=>r+(v-w[(i+1)%l])**2,0);
 close(grad/sq,4*Math.sin(Math.PI*k/l)**2);
}
console.log(checks+" checks of exact periodic Wilson action, six-link lowering and axial spectrum");
