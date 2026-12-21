import assert from "node:assert/strict";
const diag=(a,b,c)=>[[a,0n,0n],[0n,b,0n],[0n,0n,c]], trace=A=>A[0][0]+A[1][1]+A[2][2];
const mul=(A,B)=>A.map(r=>r.map((_,j)=>r.reduce((s,x,i)=>s+x*B[i][j],0n)));
const sum=(A,B)=>A.map((r,i)=>r.map((x,j)=>x+B[i][j]));
const scale=(A,c)=>A.map(r=>r.map(x=>c*x));
const prod=(...As)=>As.reduce(mul);
const P=[[1n,1n,0n],[1n,1n,0n],[0n,0n,0n]], J=diag(1n,-1n,1n);
const plus=[[0n,0n,1n],[0n,0n,1n],[1n,1n,0n]],minus=prod(J,plus,J);
const pow=n=>diag(4n**n,1n,16n**n);
const R=diag(2n,1n,4n),ret=prod(R,sum(diag(2n,2n,2n),scale(P,-1n)),R); // ret/32
let checks=0;const ck=x=>{assert.ok(x);checks++};
for(let N=2n;N<=160n;N++){
 const U=pow(N-1n),Z=trace(pow(N));
 const p=trace(prod(U,plus,ret,plus)),q=trace(prod(U,minus,ret,minus));
 ck(q-p===8n*16n**(N-1n)); // /128 gives 1/16 at Z=1
 ck(trace(prod(pow(N),P))===4n**N+1n);
 ck(16n**N<Z&&Z<2n*16n**N);
 for(let a=1n;a<=7n;a++)for(let b=1n;b<=7n;b++){
  ck(trace(prod(pow(a),plus,pow(b),plus))===trace(prod(pow(a),minus,pow(b),minus)));
  ck(trace(prod(P,pow(a),plus,pow(b),P))===0n&&trace(prod(P,pow(a),minus,pow(b),P))===0n)
 }
}
console.log({checks});
