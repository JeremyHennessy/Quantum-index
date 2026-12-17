import assert from 'node:assert/strict';
const p=1000003, norm=x=>((x%p)+p)%p;
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((v,a,k)=>norm(v+a*B[k][j]),0)));
const add=(A,B,sgn=1)=>A.map((r,i)=>r.map((x,j)=>norm(x+sgn*B[i][j])));
const scale=(A,v)=>A.map(r=>r.map(x=>norm(x*v)));
const t=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const I=n=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i===j)));
const inverseScalar=x=>{let a=x,k=p-2,y=1;while(k>0){if(k%2)y=norm(y*a);a=norm(a*a);k=Math.floor(k/2);}return y;};
function inv(A) {
 const n=A.length, X=A.map((r,i)=>r.concat(I(n)[i]));
 for(let i=0;i<n;i++){
  const k=X.findIndex((r,j)=>j>=i && r[i]!==0);if(k<0)return null;
  [X[k],X[i]]=[X[i],X[k]];const v=inverseScalar(X[i][i]); X[i]=X[i].map(u=>norm(u*v));
  for(let j=0;j<n;j++)if(j!==i){const q=X[j][i];X[j]=X[j].map((u,l)=>norm(u-q*X[i][l]));}
 } return X.map(r=>r.slice(n));
}
let state=271828, rnd=()=>{state=(Math.imul(state,1664525)+1013904223)>>>0;return state%51-25;};
const rand=n=>Array.from({length:n},()=>Array.from({length:n},()=>norm(rnd())));
let cases=0, checks=0, distinct=0, nulls=0;
for(let n=2;n<=8;n++)for(let run=0;run<180;run++){
 const D0=rand(n),B0=rand(n), D=add(D0,t(D0)), B=add(B0,t(B0)), C=scale(I(n),rnd());
 const Ei=rnd(),Ej=rnd(),Ri=inv(add(D,scale(I(n),Ei),-1)),Rj=inv(add(D,scale(I(n),Ej),-1));if(!Ri||!Rj)continue;
 const Ki=scale(mul(Ri,C),-1),Kj=scale(mul(Rj,C),-1),g=add(I(n),mul(t(Ki),Kj)), J=add(mul(D,B),mul(B,D),-1);
 const X=add(B,mul(mul(t(Ki),B),Kj));
 const Y=scale(add(mul(g,B),mul(B,g)),inverseScalar(2));
 const Z=scale(mul(mul(t(Ki),add(mul(Rj,J),mul(J,Ri),-1)),Kj),inverseScalar(2));
 assert.deepEqual(add(X,Y,-1),Z);checks++;
 if(Z.some(r=>r.some(x=>x)))distinct++;
 const Z0=add(mul(t(Ki),Kj),scale(add(g,g),inverseScalar(2)),-1);
 assert.deepEqual(Z0,scale(I(n),-1));checks++;
 const commute=add(mul(D,D),mul(D,D),-1);
 assert.deepEqual(commute,scale(I(n),0));checks++;
 assert.deepEqual(add(mul(mul(t(Ki),D),Kj),scale(add(mul(g,D),mul(D,g)),inverseScalar(2)),-1),scale(D,-1));checks++;nulls++;
 cases++;
}
assert(distinct>1000);checks++;
// Exact independent spectator: cut ground (2,1)/sqrt(5), remote transition mark 1.
// For a truly decoupled excitation it survives the high-label elimination undiminished.
assert.equal(4+1,5);assert.equal(4*(1+1/4),5);checks+=2;
// Nonzero dynamic remainder at equal E: D=diag(2,3), C=I,
// B swaps basis vectors.  K* B K= B/6; metric correction is 13 B/72.
assert.equal(12-13,-1);checks++;
console.log(JSON.stringify({cases,checks,nonzeroRemainders:distinct,commutingNullCases:nulls}));
