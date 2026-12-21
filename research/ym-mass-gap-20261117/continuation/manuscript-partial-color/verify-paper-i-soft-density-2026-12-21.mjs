import assert from 'node:assert/strict';
let checks=0,minRatio=Infinity;
const ck=(b,msg)=>{assert(b,msg);checks++};
const dot=(x,y)=>x.reduce((s,t,i)=>s+t*y[i],0);
const kron=(A,B)=>A.flatMap(row=>B.map(r=>row.flatMap(x=>r.map(y=>x*y))));
const frob=A=>Math.sqrt(A.flat().reduce((s,t)=>s+t*t,0));
const normSq=x=>dot(x,x);
const tensor=(a,b)=>a.flatMap(x=>b.map(y=>x*y));
const trip=[[3/5,4/5],[5/13,12/13],[8/17,15/17]];
for(let trial=0;trial<24;trial++){
 const m=2+(trial%6),M=1<<m, locals=Array.from({length:m},(_,i)=>{
  const [x,y]=trip[(trial+i)%3],d=0.2+0.07*((trial+i)%4);
  const G=[[1,d],[d,0.75]],j=[Math.cos(i+trial/5),Math.sin(i+trial/5)];
  const p=[1,-1].map(s=>{const v=[x,s*y];return {thermal:dot(v,G.map(row=>dot(row,v)))/frob(G),band:dot(v,j)**2};});
  return {x,y,G,j,p};
 });
 const w=locals.map((_,i)=>1+(trial+i)%4),W=w.reduce((a,b)=>a+b);
 const p0=Math.max(...locals.flatMap(i=>i.p.map(t=>t.thermal))),p1=Math.max(...locals.flatMap(i=>i.p.map(t=>t.band)));
 const A=locals.reduce((a,l)=>kron(a,l.G),[[1]]),v=locals.reduce((a,l)=>tensor(a,l.j),[1]),Z=frob(A);
 ck(locals.some(({x,y,G})=>G[0][1]*(x*x-y*y)!==0),'no fake commutation with transfer');
 ck(locals.some(({x,y})=>x*y*(x*x-y*y)!==0),'same-star projections do not commute');
 for(let mask=1;mask<M;mask++){
  let tv=1,bv=1,k=0;
  for(let i=0;i<m;i++)if(mask&(1<<i)){k++;tv*=Math.max(...locals[i].p.map(p=>p.thermal));bv*=Math.max(...locals[i].p.map(p=>p.band));}
  ck(tv<=p0**k+1e-12,'subset thermal');ck(bv<=p1**k+1e-12,'subset band');
 }
 let ss=[];
 for(let mask=0;mask<M;mask++){
  let s=0;for(let i=0;i<m;i++){const j=m-1-i;s+=w[i]*((mask&(1<<j))?locals[i].y**2:locals[i].x**2);}ss.push(s);
 }
 for(const rho of [0.5,0.7,0.8,0.9,0.98,1])for(const theta of [0.08,0.3,1,1.8]){
  const files=ss.map((x,i)=>x>=rho*W?i:-1).filter(i=>i>=0);
  const thermal=Math.sqrt(files.reduce((s,i)=>s+files.reduce((t,j)=>t+A[i][j]**2,0),0))/Z;
  const band=normSq(files.map(i=>v[i]));
  const bound=p=>Math.exp(-theta*rho*W)*w.reduce((s,x)=>s*(1+p*Math.expm1(theta*x)),1);
  ck(thermal<=bound(p0)+1e-11,'native positive defect Schatten test');
  ck(band<=bound(p1)+1e-11,'vector-uniform projector test');
 }
}
for(const m of [1,3,8,25])for(const p of [0.01,0.07,0.37,0.7])for(const r of [0.08,0.25,0.5,0.8,0.95])if(r>p){
 const t=Math.log(r*(1-p)/(p*(1-r))),d=r*Math.log(r/p)+(1-r)*Math.log((1-r)/(1-p));
 ck(Math.abs(-t*r+Math.log1p(p*Math.expm1(t))+d)<1e-12,'Chernoff optimizer');
 let f=1;const c=[];for(let i=0;i<=m;i++){c.push(f*p**i*(1-p)**(m-i));f*=((m-i)/(i+1));}
 ck(c.slice(Math.ceil(m*r)).reduce((s,x)=>s+x,0)<=Math.exp(-m*d)+1e-12,'binomial threshold comparator');
}
for(const t of [0.1,0.01,0.001,0.0001]){
 const eps=(1-Math.sqrt(1-t*t))/2;ck(eps>0&&eps<t*t,'full union cannot be priced by small soft projector');
}
console.log(JSON.stringify({checks,method:'noncommuting tensor transfer and threshold congruence, subset expansion, optimized Bernoulli controls'}));
