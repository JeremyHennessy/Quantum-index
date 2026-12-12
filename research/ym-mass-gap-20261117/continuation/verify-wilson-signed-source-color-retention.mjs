import assert from "node:assert/strict";
const n=4, all=[0,1,2,3], tau=2*Math.PI;
const mat=f=>all.map(i=>all.map(j=>f(i,j)));
const diag=v=>mat((i,j)=>i===j?v[i]:0);
const trans=M=>mat((i,j)=>M[j][i]);
const mul=(M,N)=>mat((i,j)=>all.reduce((z,k)=>z+M[i][k]*N[k][j],0));
const scale=(M,c)=>mat((i,j)=>M[i][j]*c);
const add=(M,N,c=1)=>mat((i,j)=>M[i][j]+c*N[i][j]);
const hs=M=>Math.hypot(...M.flat());
const trace=M=>all.reduce((t,i)=>t+M[i][i],0);
const identity=diag(all.map(()=>1)), zero=scale(identity,0);
function eig(M) {
 let X=M.map(row=>row.slice());
 for(let q=0;q<100;q++){
  let i=0,j=1;for(const a of all)for(const b of all)if(a<b&&Math.abs(X[a][b])>Math.abs(X[i][j])){i=a;j=b}
  if(Math.abs(X[i][j])<=1e-15*Math.max(...X.flat().map(Math.abs),1e-200))break;
  const t=Math.atan2(2*X[i][j],X[i][i]-X[j][j])/2,c=Math.cos(t),s=Math.sin(t);
  const G=identity.map(v=>v.slice());G[i][i]=G[j][j]=c;G[i][j]=-s;G[j][i]=s;
  X=mul(trans(G),mul(X,G));
 }
 assert(Math.max(...X.flatMap((row,i)=>row.map((v,j)=>i!==j?Math.abs(v):0)))<1e-11*Math.max(...X.flat().map(Math.abs),1e-200));
 return all.map(i=>Math.max(0,X[i][i]));
}
const sch=(M,p)=>eig(mul(trans(M),M)).reduce((z,u)=>z+u**(p/2),0)**(1/p);
const mag=z=>Math.hypot(z[0],z[1]);
const norm=Z=>Math.hypot(hs(Z[0]),hs(Z[1]));
const sandwich=(P,Z,R)=>Z.map(X=>mul(P,mul(X,R)));
const csub=(A,B)=>[add(A[0],B[0],-1),add(A[1],B[1],-1)];
const clock=(X,t,s,es)=>[mat((i,j)=>X[i][j]*Math.cos(t*es[i]+s*es[j])),mat((i,j)=>X[i][j]*Math.sin(t*es[i]+s*es[j]))];
const ip=(A,B)=>[all.reduce((z,i)=>z+all.reduce((t,j)=>t+A[0][i][j]*B[0][i][j]+A[1][i][j]*B[1][i][j],0),0),all.reduce((z,i)=>z+all.reduce((t,j)=>t+A[0][i][j]*B[1][i][j]-A[1][i][j]*B[0][i][j],0),0)];
const cdec=(a,b)=>[a[0]-b[0],a[1]-b[1]];
let seed=314159265;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function proj(){let B=identity;for(let k=0;k<7;k++){const i=k%4,j=(k+1)%4,t=tau*rand(),G=identity.map(v=>v.slice());G[i][i]=G[j][j]=Math.cos(t);G[i][j]=-Math.sin(t);G[j][i]=Math.sin(t);B=mul(B,G)}return mul(B,mul(diag([1,rand()<.5?1:0,0,0]),trans(B)))}
const checks={two_endpoint:0,both_discarded:0,one_endpoint_ALT:0,clock:0,orthogonal_loss:0,noncommuting:0,cancel:0};
const le=(a,b)=>assert(a<=b*(1+2e-9)+2e-12,JSON.stringify([a,b]));
for(let k=0;k<450;k++){
 const N=4*(5+k%3),d=2, s=1+(k%(N/2-d-1)),r=N/2-d-s;
 const u=Math.min(s-1,N/4-d),v=N/4-d-u;
 const ell=s-u,m=r-v;assert(ell>=1&&m>=1&&ell+m===N/4);
 const lam=[1,.25+.7*rand(),.4+.45*rand(),.6+.37*rand()],E=lam.map(x=>-Math.log(x));
 const A=x=>diag(lam.map(t=>t**x)),Z=trace(A(N)),D=mat(()=>2*rand()-1);
 const W=mul(A(u),mul(D,A(v))),Y=scale(mul(A(ell),mul(W,A(m))),1/Math.sqrt(Z));
 const B=sch(W,4)/Z**.25;
 le(hs(Y),B);
 const Q=proj(),R=proj(),P=add(identity,Q,-1),S=add(identity,R,-1);
 if(hs(add(mul(Q,A(1)),mul(A(1),Q),-1))>1e-6)checks.noncommuting++;
 const eL=trace(mul(Q,A(N)))/Z,eR=trace(mul(R,A(N)))/Z;
 const l=eL**(ell/N),rr=eR**(m/N),delta=B*Math.hypot(l,rr);
 le(sch(mul(Q,A(ell)),N/ell),Z**(ell/N)*l);le(sch(mul(A(m),R),N/m),Z**(m/N)*rr);checks.one_endpoint_ALT+=2;
 const PY=mul(P,mul(Y,S));
 for(const [t,h] of [[0,0],[1,-5],[-34,83],[1098,-31415]]){
  const X=clock(Y,t,h,E),V=clock(PY,t,h,E),L=sandwich(Q,X,identity),Rr=sandwich(identity,X,R),J=sandwich(Q,X,R);
  le(norm(L),B*l);le(norm(Rr),B*rr);le(norm(J),B*l*rr);checks.two_endpoint+=2;checks.both_discarded++;
  const leftover=csub(X,sandwich(P,X,S));le(norm(leftover),delta);
  const exact=ip([Y,zero],X), truncated=ip([PY,zero],V);
  le(mag(cdec(exact,truncated)),3*delta**2);checks.clock++;
  const nX=norm(X),pX=norm(sandwich(P,X,S));
  assert(Math.abs(nX**2-pX**2-norm(leftover)**2)<1e-10);checks.orthogonal_loss++;
 }
}
// Reducing the offdiagonal transition weight increases a signed reflected trace.
for(const x of [.1,.3,.6,.9]){const f=t=>2-2*t*t;assert(f(.5*x)>f(x));checks.cancel++}
assert.equal(checks.noncommuting,450);

// A spectator factor cancels before estimating any normalized source norm;
// the unnormalized partition would grow exponentially with spectator count.
const N=20,z=1+.98**N, yn=[.21,.34], zl=1+.81**N;
for(const count of [0,1,2,5,8,12]){
 const states=[1];for(let i=0;i<count;i++)states.splice(0,states.length,...states.flatMap(x=>[x,.98*x]));
 const ZZ=states.reduce((sum,x)=>sum+x**N,0)*zl;
 const v4=states.reduce((sum,x)=>sum+yn.reduce((t,v)=>t+(v*x**(N/4))**4,0),0);
 assert(Math.abs(v4/ZZ-(yn[0]**4+yn[1]**4)/zl)<1e-12);
 assert(Math.abs(ZZ/(zl*z**count)-1)<1e-11);
}
assert(10000*Math.log(z)>1000);
// Every low line can be retained exactly while the desired moment diverges.
let direct=0,weaker=0;
for(let j=1;j<=400;j++){const s=2**(-j),w=2**(-2.5*j)/j;direct+=1/j;weaker+=2**(-j/2)/j;if(j<100)assert(Math.abs(w*s**(-2.5)-1/j)<1e-14);}
assert(direct>6.5&&weaker<1.3);
checks.spectator=6;checks.gaplessShells=400;

console.log(JSON.stringify(checks));
