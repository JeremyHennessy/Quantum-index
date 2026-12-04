// Exact integer identities for the matched two-step Wilson source decomposition.
import assert from 'node:assert/strict';
const add=(A,B)=>A.map((row,i)=>row.map((x,j)=>x+B[i][j]));
const neg=A=>A.map(row=>row.map(x=>-x));
const scale=(c,A)=>A.map(row=>row.map(x=>c*x));
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,k)=>s+x*B[k][j],0n)));
const anti=(A,B)=>add(mul(A,B),mul(B,A));
const comm=(A,B)=>add(mul(A,B),neg(mul(B,A)));
let state=135927n;
const random=()=>{state=(1664525n*state+1013904223n)%4294967296n;return state%41n-20n};
const sym=n=>{let A=Array.from({length:n},()=>Array.from({length:n},random));return A.map((r,i)=>r.map((x,j)=>x+A[j][i]));};
let checks=0;
for(let q=0;q<400;q++){
 const n=2+q%4,A=sym(n),S=sym(n),F=sym(n),B=sym(n),E=sym(n),g=random(),c=random();
 // Double the one-step insertion to avoid division by two.
 const twoD=add(add(scale(2n*c,A),scale(g,add(scale(2n,B),neg(anti(S,A))))),scale(2n,E));
 const lhs=add(scale(4n,mul(mul(A,F),A)),anti(twoD,A));
 const rhs=[scale(4n,mul(mul(A,add(F,scale(-g,S))),A)),scale(2n*g,anti(B,A)),scale(-g,comm(A,comm(A,S))),scale(4n*c,mul(A,A)),scale(2n,anti(E,A))].reduce(add);
 assert.deepEqual(lhs,rhs);checks++;
}
for(let i=1n;i<=20n;i++)for(let j=1n;j<=20n;j++){
 const A=[[i,0n],[0n,j]], S=[[5n,7n],[7n,3n]], C=comm(A,comm(A,S));
 assert.equal(C[0][1],(i-j)**2n*S[0][1]);checks++;
 for(let n=4n;n<=18n;n+=2n){
  // Product of both packet weights; identity after cancelling the geometric factor.
  const packet=(i*j)**(n/2n-2n)*C[0][1]**2n;
  assert.equal(packet*(i*j)**2n,(i*j)**(n/2n)*(i-j)**4n*S[0][1]**2n);checks++;
  assert.ok(2n*(i*j)**(n/2n)<=i**n+j**n);checks++;
 }
}
console.log(`${checks} exact matrix and clock assertions passed.`);
