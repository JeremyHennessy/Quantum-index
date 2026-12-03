import assert from 'node:assert/strict';
const transpose=A=>A[0].map((_,i)=>A.map(row=>row[i]));
const mul=(A,B)=>A.map(row=>B[0].map((_,j)=>row.reduce((z,s,k)=>z+s*B[k][j],0)));
const trace=A=>A.reduce((s,r,i)=>s+r[i],0), sq=A=>mul(A,A);
let checks=0;
for(let b=1;b<=50;b++)for(let li=0;li<=80;li++){
 const l=li/4;
 const T=[[1,0],[0,.1+b/100]], A=[[1,0],[0,T[1][1]**l]];
 const B=[[b%7-3,b%11-5],[-3+b%5,2-b%4]];
 const K=mul(A,B), C=mul(B,transpose(B));
 const short=trace(sq(mul(K,transpose(K))));
 const cycle=trace(sq(mul(C,sq(A))));
 const long=trace(mul(sq(C),sq(sq(A))));
 assert.ok(Math.abs(short-cycle)<1e-8&& short<=long+1e-8);checks++;
}
for(let k=2;k<=30;k++)for(let n=2;n<=32;n++){
 const K=[[1,.5],[.5,.8]], scale=1/k;
 const D=K.map((r,i)=>r.map((x,j)=>x*scale*(i===j?.9:.8)));
 let powK=K,powD=D;
 for(let m=1;m<n;m++){powK=mul(powK,K);powD=mul(powD,D);}
 assert.ok(trace(powD)<=scale**n*trace(powK)+1e-18);checks++;
}
console.log(checks);
