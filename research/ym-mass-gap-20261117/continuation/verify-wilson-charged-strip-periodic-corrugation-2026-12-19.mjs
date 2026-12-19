import assert from 'node:assert/strict';
const A=(u,v)=>[u[0]+v[0],u[1]+v[1]], B=(u,v)=>[u[0]*v[0]-u[1]*v[1],u[0]*v[1]+u[1]*v[0]], e=x=>[Math.cos(x),Math.sin(x)], abs=u=>u[0]*u[0]+u[1]*u[1];
let checks=0;const check=v=>{assert(v);checks++};let cap=0,rough=0;const runs=[];
const patterns=[[1,-1],[1,0,-1,0],[1,1,1,0,-1,-1,-1,0],[1,-2,3,-2]];
for(const L of [256,512,1024,2048,4096])for(const k of [1,4,7])for(const amp of [0.03,0.2,0.45,0.7,1.3])for(const pattern of [0,1,2,3]){
 const p=2*Math.PI*k/L**2, ep=Math.sqrt(p), M=Math.ceil(1/ep)+2, f=x=>Math.max(0,1-Math.abs(ep*x));
 const b=patterns[pattern],d=x=>amp*ep*b[(x%b.length+b.length)%b.length];const adj=b.reduce((s,v,i)=>s+v*b[(i+1)%b.length],0)/b.length,expected=-1.3+2*amp*amp*adj;
 let h=0,h0=0,sum=0,dnorm=0;
 for(let x=-M;x<=M;x++){
  const u=f(x),v=f(x+1);
  const pprime=p+d(x+1)-d(x);rough=Math.max(rough,Math.abs(pprime)/p);
  const second=(ph,th)=>{
   const w=[[u,0],[0,-v],B([-u,0],e(2*th)),B([0,u],e(2*ph))];
   check(w.every(x=>x.every(Number.isFinite)));
   const S=w.reduce(A,[0,0]);let C=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)C+=w[i][1]*w[j][0]-w[i][0]*w[j][1];
   return Math.cos(ph)*abs(S)-2*Math.sin(ph)*C;
  };
  h+=second(pprime,p*(x+1)+d(x+1));h0+=second(p,p*(x+1));sum+=2*u*u;dnorm+=d(x)**2;
 }
 const r=h/(p*sum);cap=Math.max(cap,Math.abs((h-h0)/(p*sum)));
 check(Math.abs(r-expected)<90*ep);check(dnorm<=10*amp*amp*p*(2*M+1));if(L===4096&&k===1&&amp===1.3)runs.push([pattern,r,expected]);
}
console.log(JSON.stringify({checks,cap,rough,runs}));
