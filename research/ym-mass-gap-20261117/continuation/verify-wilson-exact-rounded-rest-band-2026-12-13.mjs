import assert from "node:assert/strict";

function gcd(a,b){a=a<0n?-a:a;b=b<0n?-b:b;while(b)[a,b]=[b,a%b];return a;}
function r(a,b=1n){a=BigInt(a);b=BigInt(b);if(b<0n){a=-a;b=-b;}const g=gcd(a,b);return [a/g,b/g];}
const z=r(0),one=r(1),plus=(a,b)=>r(a[0]*b[1]+b[0]*a[1],a[1]*b[1]);
const times=(a,b)=>r(a[0]*b[0],a[1]*b[1]), neg=a=>[-a[0],a[1]];
const same=(a,b)=>a[0]===b[0]&&a[1]===b[1];

let d=0;
const mat=f=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const Z=()=>mat(()=>z), I=()=>mat((i,j)=>i===j?one:z), tr=A=>mat((i,j)=>A[j][i]);
const ad=(A,B)=>mat((i,j)=>plus(A[i][j],B[i][j]));
const scl=(A,s)=>mat((i,j)=>times(A[i][j],s));
const mul=(A,B)=>mat((i,j)=>A[i].reduce((v,a,k)=>plus(v,times(a,B[k][j])),z));
const br=(A,B)=>ad(mul(A,B),scl(mul(B,A),r(-1)));
const eq=(A,B)=>A.every((a,i)=>a.every((v,j)=>same(v,B[i][j])));

const zero=n=>Array.from({length:n+1},Z);
const prod=(A,B,n,fn)=>Array.from({length:n+1},(_,k)=>A.slice(0,k+1).reduce((m,a,i)=>ad(m,fn(a,B[k-i])),Z()));
const addPoly=(A,B)=>A.map((a,j)=>ad(a,B[j]));
const scalePoly=(A,s)=>A.map(a=>scl(a,s));
const Lie=(A,H,n,sign)=>{
 let P=H,T=H;
 for(let r0=1;r0<=n;r0++){T=scalePoly(prod(A,T,n,br),r(sign,r0));P=addPoly(P,T);}
 return P;
};
const Exp=(A,n,sign)=>{
 let P=zero(n),T=zero(n);P[0]=I();T[0]=I();
 for(let r0=1;r0<=n;r0++){T=scalePoly(prod(A,T,n,mul),r(sign,r0));P=addPoly(P,T);}
 return P;
};

// Independent Dyson/Fourier-period trace check with exact polynomials in the
// unknown period parameter t; only exp(j*t)=1 is imposed at the end.
const inc=(M,k,x)=>{const y=plus(M.get(k)||z,x);if(y[0])M.set(k,y);else M.delete(k);};
const pmat=f=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const pz=()=>pmat(()=>new Map());
const pa=(A,B)=>pmat((i,j)=>{const w=new Map(A[i][j]);for(const [k,v] of B[i][j])inc(w,k,v);return w;});
const ps=(A,c)=>pmat((i,j)=>new Map([...A[i][j]].filter(()=>c[0]).map(([k,v])=>[k,times(c,v)])));
const pm=(A,B)=>pmat((i,j)=>{const w=new Map();for(let k=0;k<d;k++)for(const [u,x] of A[i][k])for(const [v,y] of B[k][j])inc(w,u+v,times(x,y));return w;});
const pp=(A,B,n)=>Array.from({length:n+1},(_,k)=>A.slice(0,k+1).reduce((m,a,i)=>pa(m,pm(a,B[k-i])),pz()));
function dysonLog(ks,V,n){
 const expKey=(j,p)=>j+10000*p, byKey=k=>[k%10000,Math.floor(k/10000)];
 const U=[pmat((i,j)=>new Map(i===j?[[expKey(ks[i],0),one]]:[]))];
 for(let r0=1;r0<=n;r0++)U.push(pmat((i,j)=>{
  const w=new Map();
  for(let l=0;l<d;l++)if(V[i][l][0])for(const [tag,wgt] of U.at(-1)[l][j]){
   const [j0,p]=byKey(tag),q=ks[i],x=times(V[i][l],wgt);
   if(j0===q){inc(w,expKey(q,p+1),times(x,r(1,p+1)));continue;}
   const diff=j0-q;
   let c=times(x,r(1,diff));
   for(let h=p;h>=0;h--){
    inc(w,expKey(j0,h),c);if(h===0)inc(w,expKey(q,0),neg(c));else c=times(c,r(-h,diff));
   }
  }return w;
 }));
 const D=U.map(A=>pmat((i,j)=>{const w=new Map();for(const [k,v] of A[i][j])inc(w,byKey(k)[1],v);return w;}));
 D[0]=pz(); // exp(2π i k) - I = 0
 let P=D,log=Array.from({length:n+1},pz);
 for(let j=1;j<=n;j++){
  log=log.map((x,k)=>pa(x,ps(P[k],r(j%2===1?1:-1,j))));P=pp(P,D,n);
 }
 return log;
}
const cases=[
 {k:[0,0,3,8],V:(i,j)=>r([[1,2,3,0],[2,-1,0,4],[3,0,3,1],[0,4,1,0]][i][j],4),n:5},
 {k:[0,3,8,15],V:(i,j)=>r([[1,-2,0,1],[-2,2,3,1],[0,3,0,1],[1,1,1,-1]][i][j],5),n:5},
 {k:[0,12,32,60,96,140],V:(i,j)=>r(i===j?2:Math.abs(i-j)===1?-1:0,2),n:5}
];
let formalEntries=0, higherTermChecks=0;
for(const {k,V:at,n} of cases){
 d=k.length;
 const K=mat((i,j)=>i===j?r(k[i]):z),V=mat(at),G=A=>mat((i,j)=>k[i]===k[j]?z:times(A[i][j],r(1,k[i]-k[j])));
 const H=zero(n),Kp=zero(n);H[0]=K;H[1]=V;Kp[0]=K;
 const A=zero(n);for(let j=1;j<=n;j++)A[j]=G(Lie(A.slice(0,j+1),H.slice(0,j+1),j,1)[j]);
 const Q=Lie(A,Kp,n,-1), L=dysonLog(k,V,n);
 for(let j=1;j<=n;j++)for(let m=0;m<d;m++)for(let l=0;l<d;l++){
  const x=L[j][m][l];
  for(const k of x.keys())assert.ok(k===1);higherTermChecks+=Math.max(1,x.size);
  assert.ok(same(x.get(1)||z,plus(j===1?V[m][l]:z,neg(Q[j][m][l]))));formalEntries++;
 }
}
let tailCases=0;
for(const D of [1,4,17])for(const C0 of [2,10,4096])for(const N of [100,1000,10000,100000]){
 const eta=Math.min(1/(256*Math.PI),Math.log(8)/(8*D*(1+Math.log(C0))));
 const x=eta/(2*N),m=Math.floor(1/(4*D*x)),gamma=Math.log(8)/(8*D);
 assert.ok(32*Math.PI*x*N<=1/8);
 const log=(m+1)*Math.log(32*Math.PI*x*N)+N*Math.log(C0);
 assert.ok(log<=-gamma/x);tailCases++;
}
function eigs(x,jMax,num){
 const diag=Array.from({length:jMax+1},(_,j)=>4*j*(j+2)),gamma=(x/2)**2;
 const below=t=>{let piv=diag[0]-t,n=0;
  for(let j=0;j<=jMax;j++){
   if(j)piv=diag[j]-t-gamma/piv;
   if(Math.abs(piv)<1e-200)piv=-1e-200;
   if(piv<0)n++;
  }return n;
 };
 return Array.from({length:num},(_,i)=>{let a=diag[i]-Math.abs(x)-1,b=diag[i]+Math.abs(x)+1;
  for(let j=0;j<55;j++){const t=(a+b)/2;if(below(t)>i)b=t;else a=t;}return (a+b)/2;});
}
let productFloors=0;
for(const x of [0.015,0.025,0.05,0.08,0.12]){
 const [e0,e1]=eigs(x,12,2),[f0,f1]=eigs(x,20,2),delta=e1-e0-12;
 assert.ok(Math.abs(f0-e0)<2e-13&&Math.abs(f1-e1)<2e-13);
 assert.ok(delta>0&&Math.abs(delta/x**2-7/240)<5e-5);
 const copies=Math.round(1/(2*delta));
 assert.ok(Math.abs(copies*delta-1/2)<=delta/2+1e-12);
 assert.ok(2*Math.abs(Math.sin(Math.PI*copies*delta))>1.99);productFloors++;
}
console.log(JSON.stringify({formalEntries,higherTermChecks,tailCases,productFloors}));
