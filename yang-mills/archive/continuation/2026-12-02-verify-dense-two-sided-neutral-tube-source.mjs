import assert from "node:assert/strict";
const sum=x=>x.reduce((a,b)=>a+b,0);
const close=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,[a,b]);
let seed=674283;const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let c=0;c<384;c++){
 const n=2+c%4,m=2+(c>>2)%4, beta=1+(c%6)/3;
 const make=(L,M,f)=>Array.from({length:L},(_,i)=>Array.from({length:M},(_,j)=>f(i,j)));
 const xx=Array.from({length:n},()=>r()*2-1),yy=Array.from({length:m},()=>r()*2-1);
 const u=xx.map(()=>r()+.2),v=yy.map(()=>r()+.2);
 const raw=make(n,m,(i,j)=>u[i]*v[j]*Math.exp(beta*xx[i]*yy[j]));
 const z=sum(raw.flat()),p=raw.map(row=>row.map(x=>x/z));
 const px=p.map(sum),py=p[0].map((_,j)=>sum(p.map(row=>row[j])));
 const X=g=>p.map((row,i)=>sum(row.map((x,j)=>x*g[j]))/px[i]);
 const Y=f=>py.map((y,j)=>sum(p.map((row,i)=>row[j]*f[i]))/y);
 const F=make(n,m,(i,j)=>beta*(1-xx[i]*yy[j])+r()-.5);
 const mu=sum(F.flatMap((row,i)=>row.map((z,j)=>z*p[i][j])));
 const fx=p.map((row,i)=>sum(row.map((x,j)=>x*F[i][j]))/px[i]-mu);
 const fy=py.map((y,j)=>sum(p.map((row,i)=>row[j]*F[i][j]))/y-mu);
 const b=X(fy),h=fx.map((x,i)=>x-b[i]);
 let a=h.map(()=>0),term=h.slice();
 for(let k=0;k<1500;k++){
   a=a.map((x,i)=>x+term[i]);term=X(Y(term));
   if(Math.max(...term.map(Math.abs))<1e-12)break;
 }
 const ya=Y(a),bb=fy.map((x,j)=>x-ya[j]);
 const J=make(n,m,(i,j)=>F[i][j]-mu-a[i]-bb[j]);
 for(let i=0;i<n;i++)close(sum(p[i].map((x,j)=>x*J[i][j])),0);
 for(let j=0;j<m;j++)close(sum(p.map((row,i)=>row[j]*J[i][j])),0);
 for(let i=0;i<n;i++)for(let j=0;j<m;j++)assert.ok(p[i][j]/(px[i]*py[j])<=Math.exp(4*beta)+1e-8);
}
for(const k of [1,2,5,10]){
 const rho=.83;
 for(let mask=1;mask<2**k;mask++){
  const inds=Array.from({length:k},(_,i)=>i).filter(i=>mask&(1<<i));
  const rs=Array.from({length:k},()=>rho*(2*r()-1));
  const w=rs.map(()=>2*r()-1),a=rs.map(()=>2*r()-1);
  const direct=sum(inds.map(i=>w[i]*a[i]*inds.reduce((x,j)=>j===i?x:x*rs[j],1)));
  assert.ok(Math.abs(direct)<=inds.length*rho**(inds.length-1)+1e-12);
 }
}
console.log("PASS: 384 uncapped conditional normal-equation controls and 1058 tensor support bounds.");
