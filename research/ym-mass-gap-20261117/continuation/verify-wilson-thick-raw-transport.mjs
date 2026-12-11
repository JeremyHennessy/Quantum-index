import assert from "node:assert/strict";
let seed=0x89d2f31e;
const rand=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/2**32);
const quat=()=>{const q=[0,1,2,3].map(()=>2*rand()-1);return q.map(x=>x/Math.hypot(...q))};
const dot=(a,b)=>a.reduce((s,x,k)=>s+x*b[k],0);
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const conj=([r,x,y,z])=>[r,-x,-y,-z];
const mul=(a,b)=>{const x=a.slice(1),y=b.slice(1),c=cross(x,y);return [a[0]*b[0]-dot(x,y),...x.map((v,i)=>a[0]*y[i]+b[0]*v+c[i])]};
const u=()=>{const q=quat().slice(1);return q.map(x=>x/Math.hypot(...q))};
const e=(n,theta)=>[Math.cos(theta),...n.map(x=>x*Math.sin(theta))];
const ne=(x,y,tol=2e-12)=>assert.ok(Math.abs(x-y)<=tol*Math.max(1,Math.abs(x),Math.abs(y)),x+" vs "+y);
let spatial=0,temporal=0,geometry=0,entropy=0,bessel=0,maxwell=0;
for(let a=0;a<3600;a++){
 const q=quat(), A=u(), B=u(), angle=(rand()-.5)*2;
 const qp=mul(mul(e(B,angle),q),e(A,-angle)), qm=mul(mul(e(B,-angle),q),e(A,angle));
 const sin=Math.sin(angle)**2;
 const want=sin*((1-dot(A,B))*q[0]+dot(cross(B,A),q.slice(1)));
 ne(q[0]-(qp[0]+qm[0])/2,want);spatial++;
 const t=quat(),tn=mul(mul(conj(t),[0,...B]),t);
 const moved=mul(mul(t,tn),conj(t)).slice(1);
 const f=rand(),g=rand();
 const forward=mul(mul(e(B,angle*f),q),e(moved,-angle*g));
 const reverse=mul(mul(e(B,-angle*f),q),e(moved,angle*g));
 ne((forward[0]+reverse[0])/2,Math.cos(angle*(f-g))*q[0]);temporal++;
}
const L=[4,6,8,12];
for(const N of L)for(let ax=0;ax<4;ax++)for(let i=0;i<4;i++)if(i!==ax){
 for(let z=0;z<N**4;z++){
  const x=[0,1,2,3].map(j=>Math.floor(z/N**j)%N);
  const link=(v,k)=>v.join(",")+";"+k;
  const step=(v,k)=>v.map((b,j)=>j===k?(b+1)%N:b);
  for(let mu=0;mu<4;mu++)if(mu!==i){
   const ee=[[x,i],[step(x,i),mu],[step(x,mu),i],[x,mu]];
   assert.equal(new Set(ee.map(([v,k])=>link(v,k))).size,4);
   assert.equal(ee.filter(([,k])=>k===i).length,2);
   if(mu===ax){const q=ee.filter(([,k])=>k===ax);assert.equal(q[0][0][ax],q[1][0][ax]);assert.notDeepEqual(q[0][0].filter((_,j)=>j!==ax),q[1][0].filter((_,j)=>j!==ax));}
   geometry++;
  }
 }
}
const relative=(p,q)=>p.reduce((r,x,i)=>r+x*Math.log(x/q[i]),0);
for(let a=0;a<160;a++){
 const N=9, raw=Array.from({length:2*N},()=>1+Math.exp(9*(rand()-.5)));
 const mark=[.15+rand(),.15+rand()];
 const norm=raw.reduce((s,x,i)=>s+x*mark[Math.floor(i/N)],0);
 const prob=raw.map((x,i)=>x*mark[Math.floor(i/N)]/norm);
 const move=(p,t)=>p.map((_,i)=>p[Math.floor(i/N)*N+(i%N+t+N)%N]);
 const plus=move(prob,1),minus=move(prob,-1), mix=plus.map((x,i)=>(x+minus[i])/2);
 const D=relative(mix,prob), avg=(relative(plus,prob)+relative(minus,prob))/2;
 ne(D,avg-(relative(plus,mix)+relative(minus,mix))/2);
 assert(D>=avg-Math.log(2)-2e-12);
 assert(Math.log(mix.reduce((s,x,i)=>s+x*x/prob[i],0))>=D-2e-12);
 const r0=prob.reduce((s,x,i)=>s+x*(Math.log(raw[i])-Math.log(raw[Math.floor(i/N)*N+(i%N+1)%N])),0);
 const r1=prob.reduce((s,x,i)=>s+x*(Math.log(raw[i])-Math.log(raw[Math.floor(i/N)*N+(i%N-1+N)%N])),0);
 ne(avg,(r0+r1)/2);entropy++;
}
for(const k of [0,.01,.1,.3,1,2,5,10,20,50,100,250,1000]){
 const N=16000;let n2=0,d=0;for(let j=1;j<N;j++){
  const theta=Math.PI*j/N,s=Math.sin(theta)**2;
  const w=s*Math.exp(k*(Math.cos(theta)-1))*(j%2?4:2);
  n2+=w*s;d+=w;
 }
 const q=1-4*n2/(3*d);assert(q>=-2e-13&&q<1);assert((1-q)*(1+k)>1);bessel++;
}
for(const N of [8,16,32,64,128,256,512,1024]){
 const a=1/N,beta=2+Math.log(N),alpha=a/Math.sqrt(beta), M=N**3;
 const f=Array.from({length:N},(_,j)=>Math.sin(2*Math.PI*j/N));
 const electric=f.reduce((s,x,j)=>s+(x-f[(j+1)%N])**2,0)*beta*alpha**2*M;
 const mass=f.reduce((s,x)=>s+x*x,0)*beta*alpha**2*M*a*a;
 ne(electric,2*N*N*Math.sin(Math.PI/N)**2);
 ne(mass,.5);
 assert(electric<20&&electric>18.7);
 const nonabelianScale=beta*alpha**2*N**4;
 ne(nonabelianScale,N*N);
 maxwell++;
}
console.log(JSON.stringify({spatial,temporal,geometry,entropy,bessel,maxwell}));
