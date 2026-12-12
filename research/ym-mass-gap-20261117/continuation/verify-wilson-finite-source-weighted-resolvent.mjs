import assert from 'node:assert/strict';
const T0=[[1.4,.32,.23],[.32,1.1,.16],[.23,.16,.8]], W=[.3,-.51,.17];
const N=8,H=N/2,d=1,l=1,r=1;
let checks={gluedDerivative:0,variance:0,clock:0,boundedVariation:0,geometry:0};
const adj=(i,j)=>W[i]/2+W[j]/2;
const mat=(fn)=>W.map((_,i)=>W.map((_,j)=>fn(i,j)));
const mark=(i,j,t)=> (i-1.4*j)+t*(i+j-1)/5;
function half(t){
 const u=mat(()=>0),b=mat(()=>0),up=mat(()=>0),bp=mat(()=>0),u2=mat(()=>0);
 for(let x=0;x<3;x++)for(let y=0;y<3;y++)for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++){
  const v=[x,i,j,k,y];let q=1,s=0;
  for(let z=0;z<H;z++){let a=v[z],b0=v[z+1];s+=adj(a,b0);q*=T0[a][b0];}
  q*=Math.exp(t*s);
  const m=mark(j,k,t),mp=(j+k-1)/5;
  u[x][y]+=q;up[x][y]+=q*s;u2[x][y]+=q*s*s;b[x][y]+=q*m;bp[x][y]+=q*(mp+m*s);
 }
 let Z=0,Zp=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){Z+=u[i][j]**2;Zp+=2*u[i][j]*up[i][j];}
 return {u,b,up,bp,u2,Z,Zp};
}
for(const t of [-.7,-.35,0,.15,.37,.8]){
 const {u,b,up,bp,u2,Z,Zp}=half(t),dt=1e-5,A=half(t+dt),B=half(t-dt);
 let cond=0,means=0,e2=0;
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
   const der=(bp[i][j]-.5*Zp/Z*b[i][j])/Math.sqrt(Z);
   const diff=(A.b[i][j]/Math.sqrt(A.Z)-B.b[i][j]/Math.sqrt(B.Z))/(2*dt);
   assert.ok(Math.abs(der-diff)<2e-9); checks.gluedDerivative++;
   const m=u[i][j]**2/Z,c=up[i][j]/u[i][j],v=u2[i][j]/u[i][j]-c*c;
   cond+=m*v;means+=m*(c-.5*Zp/Z)**2;e2+=m*(2*v+4*c*c);
 }
 assert.ok(Math.abs(e2-(Zp/Z)**2-(2*cond+4*means))<1e-11); checks.variance++;
}
// In a diagonal commuting clock, independently compare gauged derivative
// with the derivative of the explicitly normalized complex Cauchy factor.
for(const h of [1,2,4,8])for(const c of [-.9,-.3,0,.4,.91])for(const delta of [.02,.1,.75]){
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){
  const q=t=>Math.tanh(h*(Math.log(T0[i][i]/T0[j][j])+t*(W[i]-W[j]))/2);
  const x=q(0)-c, a=h*(W[i]-W[j])*(1-q(0)**2)/2, den=x*x+delta*delta;
  const val=t=>{const b=q(t)-c,e=b*b+delta*delta;return [delta*b/e,delta*delta/e];};
  const e=1e-7,P=val(e),M=val(-e);
  assert.ok(Math.abs((P[0]-M[0])/(2*e)-delta*a*(delta*delta-x*x)/(den*den))<2e-6);
  assert.ok(Math.abs((P[1]-M[1])/(2*e)+2*delta*delta*a*x/(den*den))<2e-6);
  checks.clock++;
 }
}
// Polygonal total variation of the complex damped resolvent,
// measured in y=tanh(w/2), cannot exceed the integral bound pi.
for(const c of [-1.1,-.9,-.1,0,.1,.9,1.1])for(const delta of [.001,.01,.2,1]){
 let sum=0,last;
 for(let j=0;j<=2000;j++){let x=-1+.001*j-c,den=x*x+delta*delta;let a=[delta*x/den,delta*delta/den];if(last)sum+=Math.hypot(a[0]-last[0],a[1]-last[1]);last=a;}
 assert.ok(sum<=Math.PI+1e-10);checks.boundedVariation++;
}
for(const n of [8,12,16,24,32,64])for(let h=1;h<=n/4-1;h++)for(let r0=1;r0+h<=n/4;r0++)for(let j=0;j<=h;j++){
 const p=n/(r0+j),q=n/(n/2-r0-j);
 assert.ok(p>=4&&q>=2&&q<=4&&Math.abs(1/p+1/q-.5)<1e-14);
 checks.geometry++;
}

// Noncommuting check: build the full four-dimensional two-sided clock by
// differentiating its defining unregularized Sylvester equation, without diagonalizing.
const arr=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mm=(A,B)=>arr(A.length,(i,j)=>A[i].reduce((s,a,k)=>s+a*B[k][j],0));
const add=(A,B,s=1)=>arr(A.length,(i,j)=>A[i][j]+s*B[i][j]);
const id=n=>arr(n,(i,j)=>+(i===j)), zero=n=>arr(n,()=>0);
const mv=(A,b)=>A.map(r=>r.reduce((s,a,k)=>s+a*b[k],0));
function inv(A){let n=A.length,b=A.map((r,i)=>[...r,...id(n)[i]]);
 for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(b[k][i])>Math.abs(b[p][i]))p=k;
 [b[p],b[i]]=[b[i],b[p]];let c=b[i][i];assert.ok(Math.abs(c)>1e-13);
 b[i]=b[i].map(x=>x/c);for(let k=0;k<n;k++)if(k!==i){let d=b[k][i];b[k]=b[k].map((x,j)=>x-d*b[i][j]);}}
 return b.map(x=>x.slice(n));
}
function twoClock(t,h){
 const U=arr(2,(i,j)=>T0[i][j]*Math.exp(t*(W[i]+W[j])/2)), Up=arr(2,(i,j)=>U[i][j]*(W[i]+W[j])/2);
 let P=id(2),Pp=zero(2);
 for(let k=0;k<h;k++){Pp=add(mm(Pp,U),mm(P,Up));P=mm(P,U);}
 const left=P=>arr(4,(i,j)=>i%2===j%2?P[i>>1][j>>1]:0);
 const right=P=>arr(4,(i,j)=>(i>>1)===(j>>1)?P[j%2][i%2]:0);
 let X=left(P),Y=right(P),Xp=left(Pp),Yp=right(Pp);
 let Si=inv(add(X,Y)),Q=mm(Si,add(X,Y,-1)),Qp=mm(Si,add(add(Xp,Yp,-1),mm(add(Xp,Yp),Q),-1));
 return [Q,Qp];
}
function packet(t,h,c,delta){
 const [Q,Qp]=twoClock(t,h),A=add(Q,id(4),-c);
 const Kinv=inv(add(mm(A,A),id(4),delta*delta)),v=[.4,.29+.16*t,-.6,.1],vp=[0,.16,0,0];
 const k=mv(Kinv,v), nr=mv(A,k).map(y=>delta*y), ni=k.map(y=>delta*delta*y);
 const Kp=add(mm(A,Qp),mm(Qp,A)), kp=mv(Kinv,vp.map((x,i)=>x-mv(Kp,k)[i]));
 const pr=mv(A,kp).map((y,i)=>delta*(y+mv(Qp,k)[i])),pi=kp.map(y=>delta*delta*y);
 return [nr.concat(ni),pr.concat(pi)];
}
checks.noncommuting=0;
for(const t of [-.25,0,.17])for(const h of [1,2,4])for(const c of [-.65,0,.5])for(const delta of [.08,.28]){
 const e=1e-6, [a]=packet(t+e,h,c,delta),[b]=packet(t-e,h,c,delta),[,p]=packet(t,h,c,delta);
 for(let i=0;i<p.length;i++){assert.ok(Math.abs((a[i]-b[i])/(2*e)-p[i])<3e-7);checks.noncommuting++;}
}


checks.wilsonIncidence=0;
for(const dims of [[3,3,3,8],[4,5,3,12]]){
 const key=(x,i)=>x.join(',')+':'+i;
 const next=(x,i)=>x.map((a,k)=>k===i?(a+1)%dims[k]:a);
 const edges=new Map();
 for(let a=0;a<dims[0];a++)for(let b=0;b<dims[1];b++)for(let c=0;c<dims[2];c++)for(let d0=0;d0<dims[3];d0++){
  const x=[a,b,c,d0];
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
   const face=[key(x,i),key(x,j),key(next(x,i),j),key(next(x,j),i)];
   assert.ok(new Set(face).size===4);
   for(const e of face)edges.set(e,(edges.get(e)??0)+1);
  }
 }
 for(const n of edges.values()){assert.ok(n===6);checks.wilsonIncidence++;}
}
console.log(JSON.stringify(checks));
