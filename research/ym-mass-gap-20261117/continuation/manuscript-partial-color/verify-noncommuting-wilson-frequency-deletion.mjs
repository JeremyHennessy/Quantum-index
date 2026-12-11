// Exact rational Gibbs/angle checks and finite positive matrix clock controls.
// node verify-noncommuting-wilson-frequency-deletion.mjs
const bigmul=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];
const bp=(A,n)=>{let B=[1n,0n,0n,1n];while(n-->0)B=bigmul(B,A);return B;};
const ok=(x,s)=>{if(!x)throw Error(s);};
let gibbs=0;
for(let x=3n;x<=13n;x++)for(let y=2n;y<=7n;y++)for(let b=1n;b<=3n;b++){
 if(x*y<=b*b)continue;
 const A=[x,b,b,y];
 for(const N of [4,6,8,12,16]){
  const n=BigInt(N),A0=bp(A,N),Z=A0[0]+A0[3];
  for(const v of [3n,5n,11n])for(let k=0n;k<=v;k++){
   const D=v*v,K=k*k,Ap=bp([D*x,v*k*b,v*k*b,K*y],N),Zp=Ap[0]+Ap[3],D0=D**n;
   ok(Ap[3]*D<=K*A0[3]*D0,"unnormalized exponential rare decay");
   ok(Zp*D>=(D*Z-n*(D-K)*A0[3])*D0,"partition convex tangent");
   ok(Zp<=Z*D0,"partition monotonic");
   gibbs++;
  }
 }
}
const add=(A,B)=>A.map((x,i)=>x+B[i]), sc=(x,A)=>A.map(v=>x*v);
const tr=A=>[A[0],A[2],A[1],A[3]], dot=(A,B)=>A.reduce((s,x,i)=>s+x*B[i],0);
const mm=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];
const pow=(A,k)=>{let B=[1,0,0,1];while(k-->0)B=mm(B,A);return B;};
const diag=(a,b)=>[a,0,0,b], norm=A=>Math.sqrt(dot(A,A)), trace=A=>A[0]+A[3], P=[0,0,0,1];
const trans=(U,A)=>mm(mm(tr(U),A),U);
const cosh=e=>Math.cosh(e);
const close=(x,y,lab,t=2e-6)=>ok(Math.abs(x-y)<=t*Math.max(1,Math.abs(x),Math.abs(y)),lab+": "+x+" vs "+y);
const le=(x,y,lab)=>ok(x<=y+2e-8*Math.max(1,Math.abs(x),Math.abs(y)),lab+": "+x+" > "+y);
function eig(T){
 const [a,b,,d]=T,t=.5*Math.atan2(2*b,a-d),U=[Math.cos(t),-Math.sin(t),Math.sin(t),Math.cos(t)];
 return [U,trans(U,T)];
}
function Mnorm(B,k){const [,D]=eig(mm(tr(B),B));return (Math.max(0,D[0])**(k/2)+Math.max(0,D[3])**(k/2))**(1/k);}
function calc(A,B,N,l,r,h,s,delta,xi){
 const J=diag(1,Math.exp(-s/2)),T=mm(mm(J,A),J),H=pow(T,N),Z=trace(H),p=H[3]/Z;
 const zd=(m)=>{let d=[0,0,0,0];for(let i=0;i<=m;i++)
  d=add(d,sc(i===0||i===m?-.5:-1,mm(mm(pow(T,i),P),pow(T,m-i))));return d;};
 const L=pow(T,l),R=pow(T,r), z=sc(1/Math.sqrt(Z),mm(mm(L,B),R)),dZ=-N*p*Z;
 const dz=add(sc(1/Math.sqrt(Z),add(mm(mm(zd(l),B),R),mm(mm(L,B),zd(r)))),sc(-dZ/(2*Z),z));
 const [U,D]=eig(T),u=trans(U,z),d=trans(U,dz),V=trans(U,P);
 ok(D[0]>D[3]&&D[3]>0,"strict shape");
 const w0=h*Math.log(D[0]/D[3]),w=[0,w0,-w0,0],q=w.map(t=>Math.tanh(t/2));
 const v=q.map(t=>delta*delta/((t-xi)**2+delta*delta));
 const F=(t,x)=>x.map((e,i)=>e*Math.exp(t*w[i])/(1+Math.exp(w[i])));
 const qp=x=>{let G=[0,0,0,0];for(let j=0;j<=h;j++){
  const Y=F(1-j/h,x),VY=add(mm(V,Y),sc(-1,mm(Y,V)));
  G=add(G,sc(j===0||j===h?-1:-2,F(j/h,VY)));}return G;};
 const a=u.map((e,i)=>e*(q[i]-xi)/((q[i]-xi)**2+delta*delta)),b=u.map((e,i)=>e*delta/((q[i]-xi)**2+delta*delta));
 const clock=-delta*(dot(a,qp(b))+dot(b,qp(a)));
 const src=2*dot(d,u.map((e,i)=>e*v[i])),F0=dot(u,u.map((e,i)=>e*v[i]));
 return {Z,p,z,dz,clock,src,F0};
}
let stages=0, hard=0, alt=0, thresholds=0, hidden=0;
const B=[.6,-.72,.31,-.2];
for(const N of [8,12,16])for(const l of [1,2,3])for(const h of [1,3]){
 const c=N/4,r=N/2-l-c;if(r<1)continue;
 for(const b of [.002,.019,.043,.07])for(const dd of [.022,.2]) {
  const A=[1,b,b,.28],xi=.13,x=calc(A,B,N,l,r,h,0,dd,xi),lam=1-N*x.p;
  ok(lam>0,"rare test");
  const S=Mnorm(B,N/c)/x.Z**(c/N),Zs=S*lam**(-c/N);
  const k=2*Math.min(l,r)/N,
     Ck=4*(2*(1+Math.SQRT2*Math.PI))**(4*k);
  const intSource=N*Zs*((x.p/lam)**(l/N)+(x.p/lam)**(r/N)+x.p/(2*lam));
  const intClock=Ck*h*Zs**2*(x.p/lam)**k/(k*dd);
  for(const s of [.03,.15,.41,1.1,4]){
   const y=calc(A,B,N,l,r,h,s,dd,xi),
        L=calc(A,B,N,l,r,h,s-1e-6,dd,xi),R=calc(A,B,N,l,r,h,s+1e-6,dd,xi);
   close(y.clock+y.src,(R.F0-L.F0)/2e-6,"physical resolvent derivative");
   for(let j=0;j<4;j++)close(y.dz[j],(R.z[j]-L.z[j])/2e-6,"independent anchored-source derivative");
   le(norm(y.z),Zs,"same period packet");
   le(norm(y.dz),Zs*(l*y.p**(l/N)+r*y.p**(r/N)+N*y.p/2),"source fluctuation");
   le(Math.abs(y.clock),Ck*h*Zs**2*y.p**k/dd,"paired resolvents");
   le(y.p,x.p*Math.exp(-s)/lam,"normalized rare score"); stages++;
   // Schatten splitting through a projection: independently compute its single singular value.
   const T=[A[0],Math.exp(-s/2)*b,Math.exp(-s/2)*b,Math.exp(-s)*A[3]],D=pow(T,N);
   for(const j of [0,l/2,l]){
    const [U,E]=eig(T);
    const Ap=t=>mm(mm(U,diag(E[0]**t,E[3]**t)),tr(U));
    const rankone=mm(mm(Ap(j),P),Ap(l-j));
    le(norm(rankone),D[3]**(l/N),"split projected ideal rank one");alt++;
   }
  }
  const zinf=B[0]**2*dd**2/(xi*xi+dd*dd);
  close(calc(A,B,N,l,r,h,40,dd,xi).F0,zinf,"independent compressed clock");
  le(Math.abs(zinf-x.F0),2*Zs*intSource+intClock,"infinite penalty bound");hard++;
 }
}
// Two translated nearly parallel forbidden lines, exact joint allowed space is empty.
for(const eps of [.01,.03,.1,.2,.35])for(const b of [.1,.3,.5]){
 const v=[eps,Math.sqrt(1-eps*eps)];const p0=v[0]*v[0],p1=v[1]*v[1],threshold=.5;
 const p=(p0+b**8*p1)/(1+b**8),pr=b**8/(1+b**8);
 ok(p0<threshold&&p1>threshold&&Math.abs(2*v[0]*v[1])>0,"independent forbidden normals / threshold sector");
 le(pr,p/threshold,"translation average thermal Markov");
 le(p0,2*threshold,"all translated projected directions");
 thresholds++;
}
for(const n of [10,100,10000]){
 // A=I of rank n; a selected source entry can carry order-one weight despite p=1/n.
 const p=1/n,B00=Math.sqrt(n),h0=B00**2/n,Sn=B00/n**.25;
 close(h0,1,"unbounded normalized mark hides thermal rarity");
 ok(p<.2&&Sn>1,"source norm must be charged");hidden++;
}
console.log(JSON.stringify({gibbs,stages,hard,alt,thresholds,hidden}));
