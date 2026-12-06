import assert from 'node:assert/strict';
// Coefficients are derivatives at zero (integer jets). Products use Leibniz.
const M=6, d=5, z=()=>Array(M+1).fill(0n);
const jet=(n=0,i=0)=>{const a=z();a[i]=BigInt(n);return a;};
const add=(a,b)=>a.map((x,i)=>x+b[i]), sc=(a,s)=>a.map(x=>x*BigInt(s));
const bin=Array.from({length:M+1},(_,n)=>Array.from({length:n+1},(_,k)=>{let s=1n;for(let j=1;j<=k;j++)s=s*BigInt(n+1-j)/BigInt(j);return s;}));
const mul=(a,b)=>a.map((_,n)=>bin[n].reduce((s,k,i)=>s+k*a[i]*b[n-i],0n));
const td=(a)=>a.map((v,i)=>BigInt(i)*v);
const mat=f=>Array.from({length:d},(_,i)=>Array.from({length:d},(_,j)=>f(i,j)));
const id=()=>mat((i,j)=>jet(Number(i===j)));
const mt=A=>mat((i,j)=>A[j][i]);
const ma=(A,B)=>mat((i,j)=>add(A[i][j],B[i][j]));
const ms=(A,k)=>mat((i,j)=>sc(A[i][j],k));
const mm=(A,B)=>mat((i,j)=>A[i].reduce((s,x,k)=>add(s,mul(x,B[k][j])),z()));
const all=(A,B)=>assert.deepEqual(A,B);
const comm=(A,B)=>ma(mm(A,B),ms(mm(B,A),-1));
const fact=[1n,1n,2n,6n,24n,120n,720n];
function rot(i,j,f,p){
 const a=id(),c=z(),s=z();
 for(let n=0;p*n<=M;n++){
   const k=p*n,v=fact[k]/fact[n]*BigInt(f)**BigInt(n)*(n%4>=2?-1n:1n);
   (n%2?s:c)[k]=v;
 }
 a[i][i]=a[j][j]=c;a[i][j]=sc(s,-1);a[j][i]=s;return a;
}
let cases=0, neg=0, nonzero=0;
for(let m=-3;m<=3;m++)for(let k=-3;k<=3;k++)for(let s=-2;s<=2;s++)for(const split of [1,2,4]){
 const R=[rot(0,2,m,1),rot(1,3,k,1),rot(0,4,s,2),rot(0,1,m-k+1,2)].reduce(mm);
 all(mm(mt(R),R),id());
 const p=[1,1,-1,-1,1];
 for(let i=0;i<d;i++)for(let j=0;j<d;j++)for(let n=0;n<=M;n++) assert.equal(R[i][j][n]*BigInt(n%2?-1:1),R[i][j][n]*BigInt(p[i]*p[j]));
 const L=mat((i,j)=>i===j?add(jet(i<2?20:8-i),jet(i===0?2:i===1?2+2*split:i,2)):z());
 const A=mm(mm(R,L),mt(R));
 for(const bad of [0,1]){
  const D=mat((i,j)=>jet(i===0&&j===4?2:i===4&&j===0?-2:i===1&&j===4?3:i===4&&j===1?-3:i===2&&j===3?1:i===3&&j===2?-1:i===0&&j===1?bad:i===1&&j===0?-bad:0));
  const raw=ma(ms(A.map(r=>r.map(td)),-1),comm(D,A)); // twice the score
  const exact=mm(mm(mt(R),raw),R)[0][1];
  const con=mm(mt(R),R.map(r=>r.map(td)))[0][1];
  const geo=mm(mm(mt(R),D),R)[0][1];
  const diff=add(L[1][1],sc(L[0][0],-1));
  all(exact,mul(diff,add(sc(con,-1),geo)));
  if(bad){assert.notEqual(exact[2],0n);neg++;continue;}
  assert.equal(exact[0],0n);assert.equal(exact[1],0n);assert.equal(exact[2],0n);assert.equal(exact[3],0n);assert.equal(exact[5],0n);
  if(exact[4])nonzero++;
  cases++;
 }
}
assert.equal(cases,735);assert.equal(neg,735);assert.ok(nonzero>0);
console.log({cases,negative_controls:neg,nonzero_quartic_cases:nonzero});
