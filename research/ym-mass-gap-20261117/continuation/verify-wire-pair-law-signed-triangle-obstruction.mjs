// Exact Paley sign checks and numerical same-period negative control (double precision).
const Ndim=6;
const ix=[0,1,2,3,4,5];
const eye=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const add=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const sc=(A,k)=>A.map(r=>r.map(x=>k*x));
const tr=A=>A[0].map((_,j)=>A.map(r=>r[j]));
const mul=(A,B)=>A.map(r=>tr(B).map(s=>r.reduce((x,v,i)=>x+v*s[i],0)));
const kron=(A,B)=>A.flatMap(r=>B.map(s=>r.flatMap(x=>s.map(y=>x*y))));
const norm=A=>A.flat().reduce((s,x)=>s+x*x,0);
const dot=(x,y)=>x.reduce((s,v,i)=>s+v*y[i],0);
const close=(a,b,t=3e-13)=>{if(Math.abs(a-b)>t*(1+Math.abs(a)+Math.abs(b))) throw Error(`${a} != ${b}`);};
const C=ix.map(i=>ix.map(j=>i===j?0:(i*j===0?1:([1,4].includes((i-j+5)%5)?1:-1))));
if(JSON.stringify(mul(C,C))!==JSON.stringify(sc(eye(6),5)))throw Error("integer conference square");
const labels=[0,1,3,2,4,5];
const C1=ix.map(i=>ix.map(j=>C[labels[i]][labels[j]]));
const P=C=>sc(add(eye(6),sc(C,1/Math.sqrt(5))),.5);
const U=[P(C),P(C1)],J=eye(6).map((r,i)=>r.map((x,j)=>x-U[0][i][j]));
const Y=[[.5,.5],[.5,.5]],Yb=[[.5,-.5],[-.5,.5]],lambda=.5;
const I6=eye(6);
const rank1=(v)=>v.map(x=>v.map(y=>x*y));
function X(U,p){return add(sc(U,1-lambda**p),sc(I6,lambda**p));}
function Q(r,p){return add(Y,sc(Yb,r**p));}
const tag=i=>rank1(i);
function plusWord(B,k){const F=mul(mul(B[0],B[k]),B[1]);return add(F,tr(F));}
function source(U,r,g){
 const B=tr(X(U,.5)).map(tag), bt=tag(tr(Q(r,.5))[0]);
 const V=add(plusWord(B,2),sc(plusWord(B,5),-1));
 const raw=kron(V,mul(bt,mul(bt,bt)));
 const guard=kron(X(U,g),Q(r,g));
 return mul(guard,mul(raw,guard));
}
let seam=0, complex=0, clauses=0, thermal=0;
for(const n of [16,32,96,256]){
 const a=1/n;
 for(const delta of [1/8,1/257,1/4096]){
  const r=Math.exp(-a*delta),g=Math.max(0,Math.floor(n/16)-1);
  if(!(n>4*(3+2*g)))throw Error("period clearance");
  const P0=source(U[0],r,g),P1=source(U[1],r,g);
  close(norm(P0),0);
  const capX=U[1];
  const active=mul(kron(capX,Y),mul(P1,kron(capX,Yb)));
  const e=norm(active);
  const b=(1-lambda)/(2*Math.sqrt(5)),d=(1+r)/2;
  close(e,4*b**4*(3/5)*r**(2*g)*d**4*r/4,1e-14);
  if(e<4e-5)throw Error("unexpected vanishing witness");
  clauses++;
  for(const m of [0,1,2]){
   const theta=Math.exp(-m*a);const Z=3*(1+lambda**n)*(1+r**n);
   const phys=m?1+theta**n*Z:Z;
   const lower=theta**n*e/phys;
   if(!(lower>0))throw Error("expected strictly positive lower bound");
   thermal++;
  }
  for(const p of [0,1,Math.floor((n-2)/2),n-2]){
   const q=n-2-p;
   const L=U.map(x=>kron(X(x,p+1),Q(r,p+1)));
   const R=U.map(x=>kron(X(x,q+1),Q(r,q+1)));
   for(let i=0;i<12;i++)for(let j=0;j<12;j++){close(L[0][i][j]*R[0][i][j],L[1][i][j]*R[1][i][j]);seam++;}
  }
  for(const t of [-190,0,0.3,19,2000]){
   const p=n/2, lr=lambda**p, z=t/a*Math.log(lambda), col=tr(Y);
   for(let i=0;i<6;i++)for(let j=0;j<6;j++){
    const intensity=U.map(u=>{const rest=(+(i===j)-u[i][j])*lr;return (u[i][j]+rest*Math.cos(z))**2+(rest*Math.sin(z))**2;});
    close(intensity[0],intensity[1]);
    complex++;
   }
  }
 }
}
// The obstruction relies on the signed triangle, not a different marginal or source coefficient.
const tau=(A,i,j,k)=>A[i][j]*A[j][k]*A[k][i];
if(tau(C,0,2,1)!==1 || tau(C1,0,2,1)!==-1 || tau(C1,0,5,1)!==1)throw Error("signed triangle");
console.log(JSON.stringify({seam,complex,clauses,thermal,integerRows:Ndim,unusedVacuumLimit:"3 exp(-Lm)/(32000(1+6 exp(-Lm)))"}));
