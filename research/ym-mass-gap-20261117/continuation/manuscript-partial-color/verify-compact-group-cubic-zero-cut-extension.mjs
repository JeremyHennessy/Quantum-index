import assert from "node:assert/strict";
// Independent contravariant tensor contractions in a rational orthogonal su(3) basis.
const I=[0,1],R=[1,0],Z=[0,0];
const m=()=>Array.from({length:3},()=>Array.from({length:3},()=>Z));
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[0],-a[1]];
const mul=(a,b)=>[a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0]];
const mm=(a,b)=>a.map((r,i)=>r.map((_,j)=>r.reduce((p,x,k)=>plus(p,mul(x,b[k][j])),Z)));
const bracket=(a,b)=>{let x=mm(a,b),y=mm(b,a);return x.map((r,i)=>r.map((w,j)=>plus(w,neg(y[i][j]))));};
const dot=(a,b)=>-mm(a,b).reduce((s,x,i)=>s+x[i][0],0);
const basis=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=m(),b=m();a[i][j]=R;a[j][i]=neg(R);b[i][j]=b[j][i]=I;basis.push(a,b);}
for(const row of [[1,-1,0],[1,1,-2]]){let a=m();row.forEach((k,i)=>a[i][i]=[0,k]);basis.push(a);}
const d=basis.length,g=basis.map(x=>dot(x,x)),pts=Array.from({length:6},(_,i)=>d**i);
let checks=0;const eq=(p,q)=>{assert.equal(p,q);checks++;};
for(let i=0;i<d;i++)for(let j=0;j<d;j++)eq(dot(basis[i],basis[j]),i===j?g[i]:0);
const C=Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>basis.map(z=>dot(bracket(basis[i],basis[j]),z))));
const t=[];
for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let k=0;k<d;k++){
 eq(C[i][j][k],-C[j][i][k]||0);eq(C[i][j][k],C[j][k][i]);
 if(C[i][j][k])t.push([[i,j,k],BigInt(C[i][j][k]*(6/g[i])*(6/g[j])*(6/g[k]))]);
}
const kencode=x=>x.reduce((s,v,i)=>s+v*pts[i],0);
const digit=(k,i)=>Math.floor(k/pts[i])%d;
const set=(m,k,v)=>{const p=(m.get(k)||0n)+v;if(p)m.set(k,p);else m.delete(k);};
const X=new Map();for(const [a,x] of t)for(const [b,y] of t)set(X,kencode([...a,...b]),x*y);
const H=new Map(),A=new Map();
for(const [l,v] of X){
 set(H,l,-3n*v);set(A,l,9n*v);
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  const id=l+(digit(l,j)-digit(l,i))*(pts[i]-pts[j]);set(H,id,-v);set(A,id,v);
 }
}
function traceSum(X){
 const Y=new Map();
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  for(const [k,b] of X){
   const u=digit(k,i);if(u!==digit(k,j))continue;
   for(let r=0;r<d;r++)set(Y,k+(r-u)*(pts[i]+pts[j]),b*BigInt(g[u]*(6/g[r])));
  }
 }
 return Y;
}
function pair(X,Y,n=6){let s=0n;for(const [k,w] of X){const v=Y.get(k);if(v)s+=w*v*Array.from({length:n},(_,i)=>BigInt(g[digit(k,i)])).reduce((a,b)=>a*b,1n);}return s;}
const TH=traceSum(H),TR=traceSum(A);
eq(TH.size,0); // Actual universal trace sum annihilates hook, not just a formula for Jacobi.
const first=pair(A,TR),second=pair(TR,TR),nn=pair(A,A),a=6n*BigInt(d-4),b=18n*BigInt(d-2);
eq((first*(a+b)-second)*22n,7n*nn*a*b); // two nonzero roots, exact c_R=7/22
// Independently enumerate tetrahedral equality patterns for the S_(d+1) standard cubic.
for(let d=5;d<=15;d++){
 const m=d+1;let raw=0n,norm=0n;
 for(let i=0;i<m;i++)for(let j=0;j<m;j++){
  norm+=BigInt(i===j?d:-1)**3n;
  for(let k=0;k<m;k++)for(let l=0;l<m;l++){
   const a=[i,j,k,l];let prod=1n;
   for(let p=0;p<4;p++)for(let q=p+1;q<4;q++)prod*=BigInt(a[p]===a[q]?d:-1);
   raw+=prod;
  }
 }
 eq(raw*BigInt(d*(d-1)),norm*norm*BigInt(d-2));
}
console.log(JSON.stringify({checks,adjointDimension:d,su3Hook:"0",su3Rectangle:"7/22",simplex:"(d-2)/(d(d-1))"}));
