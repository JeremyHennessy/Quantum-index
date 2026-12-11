import assert from "node:assert/strict";
export function verify(assert) {
 const cache=new Map();
 const ratio=k=>{if(cache.has(k))return cache.get(k);const M=Math.ceil(8*k)+400,r=new Float64Array(M+2);
   for(let n=M;n>=0;n--)r[n]=k/(2*(n+1)+k*r[n+1]);cache.set(k,r);return r;};
 const N=16;
 const ann=(...groups)=>{
  let a=1;const t=[a];for(let n=1;n<=N;n++){a*=Math.exp(groups.reduce((s,[k,F])=>s+F*Math.log(ratio(k)[n]),0));t.push(a);}
  return {t,w:t[1],L:groups.reduce((s,[k,F])=>s+F/k,0)};
 };
 const chi=x=>{const a=[1,x];for(let n=2;n<=N;n++)a.push(x*a.at(-1)-a.at(-2));return a;};
 const tail=(t,a,b)=>t.reduce((s,w,i)=>i?s+w*a[i]*b[i]:s,0);
 const value=(t,a,b)=>1+tail(t,a,b);
 const c=Math.asinh(1.5);
 let rectangles=0,series=0;
 const a=ann([4,20]),b=ann([5,26]),two=ann([4,20],[5,26]);
 const H=(B,M)=>{
  const radius=[],w=[];
  for(let i=1;i<=M;i++){const th=Math.PI*i/(M+1),x=2*Math.cos(th);
   radius.push(x);w.push(2*Math.sin(th)**2/(M+1)*Math.exp(B*(x/2-1)));}
  const z=w.reduce((s,u)=>s+u,0),p=w.map(u=>u/z),m=p.reduce((s,u,i)=>s+u*radius[i],0);
  return {radius,p,m,varx:p.reduce((s,u,i)=>s+u*(radius[i]-m)**2,0),ch:radius.map(chi)};
 };
 for(const x of [-2,-1.9,-.2,.45,1.97])for(const y of [-1.98,-.4,.45,1.9]){
  const A=chi(x),B=chi(y),h=H(0,64);
  const sum=h.p.reduce((z,p,i)=>z+p*value(a.t,A,h.ch[i])*value(b.t,h.ch[i],B),0);
  assert(Math.abs(sum-value(two.t,A,B))<4e-14);series++;
 }
 for(const x of [-2,-.8,.4,1.2,2])for(const y of [-1.9,-.45,.06,1.83]){
  for(const dx of [.01,.001,-.06])for(const dy of [.07,-.03,.001]){
   if(Math.abs(x+dx)>2||Math.abs(y+dy)>2)continue;
   const X=chi(x),Q=chi(x+dx),Y=chi(y),R=chi(y+dy);
   let signed=0;
   for(let n=0;n<=N;n++)for(let m=n+1;m<=N;m++)
    signed+=a.t[n]*a.t[m]*(X[n]*Q[m]-X[m]*Q[n])*(Y[n]*R[m]-Y[m]*R[n]);
   const direct=value(a.t,X,Y)*value(a.t,Q,R)-value(a.t,X,R)*value(a.t,Q,Y);
   assert(Math.abs(signed-direct)<2e-15);
   assert(Math.abs(signed/(dx*dy)/a.w-1)<25*Math.exp(-c*a.L));rectangles++;
  }
 }
 function pair(correction,p,q){
  // Center under the independent end measures before summing the signed correction.
  let z=1,u=0,v=0,k=0;
  for(let i=0;i<p.p.length;i++)for(let j=0;j<q.p.length;j++){
   const w=p.p[i]*q.p[j]*correction(p.ch[i],q.ch[j]),x=p.radius[i]-p.m,y=q.radius[j]-q.m;
   z+=w;u+=w*x;v+=w*y;k+=w*x*y;
  }
  return k/z-u*v/(z*z);
 }
 const pinned=[[0,0],[15,25],[125,225],[325,625]].map(([x,y])=>{
  const u=H(x,176),v=H(y,176),cv=pair((i,j)=>tail(a.t,i,j),u,v);
  return {x,y,cv,relative:cv/(a.w*u.varx*v.varx)-1};
 });
 assert(Math.abs(pinned[0].relative)<2e-12);
 assert(pinned.every(x=>x.cv>0&&Math.abs(x.relative)<25*Math.exp(-c*a.L)));
 const q=H(0,64),gamma=.35;
 const target=pair((i,j)=>Math.expm1(gamma*i[1]*j[1]),q,q);
 const parallel=[8,12,16,20].map(F=>{
  const v=ann([2,F]),m=Math.floor(gamma/v.w);
  assert(Number.isSafeInteger(m));
  const cv=pair((i,j)=>Math.expm1(m*Math.log1p(tail(v.t,i,j))),q,q);
  return {F,m,w:v.w,cv};
 });
 assert(target>0.2&&Math.abs(parallel.at(-1).cv-target)<1e-6);
 // Four truly coupled nodes: two distinct paths in a diamond.
 const edges=[[0,1,a],[1,3,b],[0,2,b],[2,3,a]],p=[H(2,12),H(0,12),H(5,12),H(1,12)];
 const W=Array.from({length:4},()=>Array(4).fill(0));
 for(const [i,j,c] of edges)W[i][j]=W[j][i]=8*c.w;
 const qmax=Math.max(...W.map(r=>r.reduce((z,v)=>z+v,0)));
 let v=[0,0,0,1],walk=0;
 for(let k=0;k<40;k++){v=W.map(r=>r.reduce((s,x,i)=>s+x*v[i],0));walk+=v[0];}
 assert(qmax<1&&walk>0);
 let z=0,x=0,y=0,xy=0;
 for(let a0=0;a0<12;a0++)for(let a1=0;a1<12;a1++)for(let a2=0;a2<12;a2++)for(let a3=0;a3<12;a3++){
  const i=[a0,a1,a2,a3];let w=p.reduce((s,q,k)=>s*q.p[i[k]],1);
  for(const [a,b,c] of edges)w*=value(c.t,p[a].ch[i[a]],p[b].ch[i[b]]);
  const u=p[0].radius[a0],v=p[3].radius[a3];z+=w;x+=w*u;y+=w*v;xy+=w*u*v;
 }
 const actual=xy/z-x*y/(z*z);
 assert(actual>0&&actual<=4*walk&&4*walk<=4*qmax*qmax/(1-qmax));
 return {rectangles,series,pinned,parallel,target,network:{actual,walkBound:4*walk,qmax}};
}
console.log(JSON.stringify(verify(assert),null,2));
