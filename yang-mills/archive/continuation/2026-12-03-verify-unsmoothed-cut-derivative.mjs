import assert from 'node:assert/strict';
let checks=0;
for(let h=1;h<=40;h++)for(let i=-100;i<=100;i++){
 const b=h/40,w=i/10,t=1/Math.sqrt(b),q=-b/2;
 const sum=Math.exp(w*t+q*t*t/2)+Math.exp(-w*t+q*t*t/2);
 assert.ok(Math.abs(w)<=Math.sqrt(b)*sum);
 assert.ok(Math.abs(w*w+q)<=2*b*sum);checks+=2;
}
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((s,x,i)=>s+x*B[i][j],0)));
const tr=A=>A.reduce((s,r,i)=>s+r[i],0),tp=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const pow=(A,n)=>{let Z=A;for(let i=1;i<n;i++)Z=mul(Z,A);return Z};
for(let m=2;m<=10;m++)for(let j=1;j<=35;j++){
 const T=[[j/11+.1,.15,.4],[.2,.9+j/19,.2],[.17,.6,1.3]],P=[T[1],T[0],T[2]];
 const M=T.map((r,i)=>r.map((x,k)=>x+P[i][k]));
 const D=M.map((r,i)=>r.map((x,k)=>(-1)**(i+k)*x*.6));
 const s=A=>tr(pow(mul(A,tp(A)),m))**(1/(2*m));
 assert.ok(Math.abs(s(T)-s(P))<1e-10);
 assert.ok(s(D)<=s(M)+1e-10 && s(M)<=2*s(T)+1e-10);checks+=2;
}
console.log(checks);
