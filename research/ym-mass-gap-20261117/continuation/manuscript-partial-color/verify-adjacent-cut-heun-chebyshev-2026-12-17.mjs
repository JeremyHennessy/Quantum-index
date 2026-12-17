// Independent modular and real-arithmetic checks for the J=j Racah fiber.
const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
const p=65521,mod=x=>((x%p)+p)%p;
function inv(x){let a=mod(x),n=p-2,y=1;assert(a,"unit");for(;n;n>>=1,a=mod(a*a))if(n&1)y=mod(y*a); return y;}
const dot=(x,y,w)=>x.reduce((s,a,i)=>mod(s+mod(a*y[i])*w[i]),0);
const matrix=(d,f)=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>mod(f(i,j))));
const mul=(a,b)=>matrix(a.length,(i,j)=>a[i].reduce((s,c,k)=>mod(s+c*b[k][j]),0));
const eql=(a,b)=>a.every((r,i)=>r.every((v,j)=>v===b[i][j]));
let cuts=0, nonzero=0, real=0;
for(let n=2;n<=22;n++){
 const d=n+1,xx=Array.from({length:d},(_,j)=>j*(j+1)),w=xx.map((_,j)=>mod((2*j+1)*inv(d*d)));
 const b=[],nm=[];
 for(let i=0;i<d;i++){
  let v=i?b[i-1].map((a,j)=>mod(a*xx[j])):xx.map(()=>1);
  for(let k=0;k<i;k++){const c=mod(dot(v,b[k],w)*inv(nm[k]));v=v.map((a,j)=>mod(a-c*b[k][j]));}
  b.push(v);nm.push(dot(v,v,w));assert(nm[i]!==0,"orthogonal norm");
 }
 const X=matrix(d,(i,j)=>w[j]*b.reduce((s,v,k)=>mod(s+mod(mod(v[i]*v[j])*xx[k])*inv(nm[k])),0));
 const Y=matrix(d,(i,j)=>i===j?xx[i]:0);
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)if(Math.abs(i-j)>1)assert(X[i][j]===0,"dual tridiagonal");
 for(const a of new Set([0,Math.floor(n/8),Math.floor(n/2),n-1]))for(const c of new Set([0,Math.floor(n/8),Math.floor(n/2),n-1])){
  const A=xx[a]+xx[a+1],C=xx[c]+xx[c+1];
  const H=matrix(d,(i,j)=>(xx[i]+xx[j]-C)*X[i][j]-(i===j?A*xx[i]:0));
  const P=matrix(d,(i,j)=>w[j]*b.slice(0,a+1).reduce((s,v,k)=>mod(s+mod(v[i]*v[j])*inv(nm[k])),0));
  const Q=matrix(d,(i,j)=>i===j&&i<=c?1:0);
  assert(eql(mul(P,H),mul(H,P))&&eql(mul(Q,H),mul(H,Q)),"commutators");
  for(let i=0;i<a;i++){assert(dot(b[i+1],H.map(r=>r.reduce((sum,v,j)=>mod(sum+v*b[i][j]),0)),w)!==0,"simple Jacobi");nonzero++;}
  cuts++;
 }
}
let rate=[];
for(const n of [32,64,128,256,512,1024,2048]){
 const k=Math.floor(n/8),x=j=>j*(j+1)/(n*(n+1)),z=x(k+1);
 const map=xj=>(2*xj-1-z)/(1-z);let retained=0,whole=0;
 for(let j=0;j<=n;j++){
  const y=map(x(j)), t=y<-1?Math.cosh(k*Math.acosh(-y)):Math.cos(k*Math.acos(Math.max(-1,Math.min(1,y))));
  const u=(2*j+1)*t*t/(n+1)**2;whole+=u;if(j>k)retained+=u;real++;
 }
 const ratio=retained/whole;
 assert(ratio<=(n+1)**2/Math.cosh(k*Math.acosh(-map(0)))**2,"Chebyshev leakage bound");
 rate.push([n,-Math.log(ratio)/n]);
}
console.log(JSON.stringify({cuts,nonzero,real,rate,analytic:Math.log(9/7)/4}));
