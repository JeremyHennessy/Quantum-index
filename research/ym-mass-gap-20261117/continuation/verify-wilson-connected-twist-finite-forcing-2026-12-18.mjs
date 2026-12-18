import assert from "node:assert/strict";
let checks=0;const ok=v=>{assert(v);checks++};
const S=[1,0,3,2];
const K=[[6,2,1,3],[2,6,3,1],[1,3,8,2],[3,1,2,8]].map(r=>r.map(BigInt));
const mat=f=>Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>f(i,j)));
const sum=a=>a.reduce((s,x)=>s+x,0n), mul=(a,b)=>mat((i,j)=>sum(a[i].map((z,k)=>z*b[k][j]))),tr=w=>sum(w.map((r,i)=>r[i]));
const I=mat((i,j)=>BigInt(i===j)),U=mat((i,j)=>BigInt(j===S[i])),diag=v=>mat((i,j)=>i===j?v[i]:0n);
function pow(a,k){let p=I;while(k--)p=mul(p,a);return p;}
const mark=(A,X,Y,F,G,sgn)=>tr(mul(mul(mul(mul(A,X),diag(F)),Y),diag(G.map(g=>sgn*g))));
function source(A,X,Y,F,G,sgn){
 let x=0n;for(let i=0;i<4;i++)for(let j=0;j<4;j++){
  const n=A[i].findIndex(v=>v===1n);
  x+=X[n][j]*Y[j][i]*(F[j]+sgn*G[i])**2n;
 }
 return x;
}
let nonzero=0;
for(let u=1;u<=8;u++)for(let v=1;v<=8;v++){
 const X=pow(K,u),Y=pow(K,v),Z=tr(mul(X,Y)),Zg=tr(mul(U,mul(X,Y)));
 ok(Zg<=Z);
 for(let f=-3;f<=3;f++)for(let g=-3;g<=3;g++){
  const F=[f,f,2-f,2-f].map(BigInt),G=[g,g,1+g,1+g].map(BigInt);
  const x=source(U,X,Y,F,G,1n)-source(U,X,Y,F,G,-1n);
  const y=source(I,X,Y,F,G,1n)-source(I,X,Y,F,G,-1n);
  ok(x===4n*mark(U,X,Y,F,G,1n));ok(y===4n*mark(I,X,Y,F,G,1n));
  if(x*Z-y*Zg!==0n)nonzero++;
 }
}
ok(nonzero>0);
// Taylor coefficients at 0 of T_n under T_(n+1)=2x T_n−T_(n−1).
let a=[1n,0n,0n],b=[0n,1n,0n];
for(let n=2;n<=200;n++){
 const v=[-a[0],2n*b[0]-a[1],2n*b[1]-a[2]];
 if(n%2===0)ok((v[2]*2n)**2n===BigInt(n)**4n);else ok(v[2]===0n);
 a=b;b=v;
}
console.log("Exact marked-transfer polarization and Chebyshev checks: "+checks);