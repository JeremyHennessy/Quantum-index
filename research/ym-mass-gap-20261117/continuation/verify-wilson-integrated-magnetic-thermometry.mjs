import assert from 'node:assert/strict';
const arr=(n,f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const id=n=>arr(n,(i,j)=>i===j?1n:0n);
const diag=v=>arr(v.length,(i,j)=>i===j?v[i]:0n);
const mm=(A,B)=>arr(A.length,(i,j)=>A[i].reduce((u,a,k)=>u+a*B[k][j],0n));
const tr=A=>A.reduce((x,r,i)=>x+r[i],0n);
const p=(A,n)=>Array(n).fill(A).reduce(mm,id(A.length));
const vecs=[[1n,2n,3n],[2n,2n,1n],[4n,1n,5n],[6n,3n,1n],[3n,1n,1n],[2n,3n,2n]];
let counts={slice:0,half:0,noncommuting:0,curvature:0,sharpControl:0};
for(let i=0;i<8;i++)for(let j=0;j<7;j++){
 const T=[[20n+BigInt(i),2n,3n],[2n,18n+BigInt(j),BigInt(j+1)],[3n,BigInt(j+1),15n]];
 for(const v of vecs)for(const N of [2,4,6,8,10,12]){
  const D=diag(v),W=mm(D,D),Z=tr(p(T,N)),R=mm(D,mm(T,D)),ZT=tr(p(R,N));
  const expectation=tr(mm(W,p(T,N)));
  assert.ok(ZT*Z**BigInt(N-1)>=expectation**BigInt(N));counts.slice++;
  const R2=p(R,N/2),T2=p(T,N/2),b=tr(mm(R2,T2));
  assert.ok(b*b<=Z*ZT);counts.half++;
  if(mm(W,T)[0][1]!==mm(T,W)[0][1])counts.noncommuting++;
 }
}
// Area of Taylor remainder uses the integral of a positive curvature.
// Independent quadrature across sigmoids with widely differing widths.
const fn=(t,k,b)=>{
 const x=k*(t-b), y=Math.exp(-Math.abs(x));
 const value=Math.log1p(y)+Math.max(x,0);
 const deriv=k*(x<0?y/(1+y):1/(1+y));
 return [value,deriv];
};
for(const k of [1,4,16,64,128,256])for(const b of [-.7,-.11,0,.37,.79])for(const z of [-.2,-.04,.04,.2]){
 const a=-.5,c=.5,cc=fn(c+Math.abs(z),k,b)[1]-fn(a-Math.abs(z),k,b)[1];
 let avg=0;
 for(let j=0;j<8192;j++){const t=a+(j+.5)/8192,[x,y]=fn(t,k,b);avg+=(fn(t+z,k,b)[0]-x-z*y)/8192;}
 assert.ok(avg>=-1e-10&&avg<=z*z*cc/2+1e-8);counts.curvature++;
}
for(const N of [2,4,12,50,200,250])for(const m of [2,16,128,1024]){
 const T=[[BigInt(100*N),1n],[1n,BigInt(100*N)]],R=p(T,N),Z=tr(R);
 assert.equal(R[0][0]*2n,Z);
 // Zero-switch histories already carry > 0.99 of loop probability.
 assert.ok(2n*T[0][0]**BigInt(N)*100n>99n*Z);
 // V takes exactly 0 or m, hence Var(V) = m^2/4 in both halves of the mix.
 const k=BigInt(m);assert.equal(4n*tr(mm(diag([0n,k*k]),R))*Z-4n*tr(mm(diag([0n,k]),R))**2n,k*k*Z*Z);counts.sharpControl++;
}
console.log(JSON.stringify(counts));
