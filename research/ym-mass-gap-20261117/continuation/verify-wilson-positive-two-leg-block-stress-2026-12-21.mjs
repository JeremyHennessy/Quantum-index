import assert from 'node:assert/strict';
let n=0;
const check=(x)=>{assert.ok(x);n++};
const tr=A=>A[0]+A[3];
const mul=(A,B)=>[A[0]*B[0]+A[1]*B[2],A[0]*B[1]+A[1]*B[3],A[2]*B[0]+A[3]*B[2],A[2]*B[1]+A[3]*B[3]];
const t=A=>[A[0],A[2],A[1],A[3]];
const mid=(A,X,Y)=>tr(mul(mul(mul(A,X),A),t(Y)));
const sub=(X,Y)=>X.map((x,i)=>x-Y[i]);
const K=X=>[0n,X[1],-X[2],0n], F=X=>[0n,X[1],X[2],0n];
const A0=[2n,1n,1n,1n], J0=[-2n,1n,1n,0n];
check(tr(mul(A0,A0))===7n);
check(mid(A0,F(J0),J0)===-2n);
check(mid(A0,K(J0),K(J0))===2n);
for(let a=1n;a<=10n;a++)for(let d=1n;d<=10n;d++)for(let b=-5n;b<=5n;b++){
  if(a*d<=b*b)continue;
  const A=[a,b,b,d], U=[-a,d,d,b], V=[b,a,a,d], W=sub(U,V);
  const Q=X=>mid(A,X,X);
  check(Q(U)>=0n&&Q(V)>=0n&&Q(W)>=0n);
  check((Q(U)-Q(V)-Q(W))**2n<=4n*Q(V)*Q(W));
  check(mid(A,K(U),K(U))===2n*(a*d-b*b)*d*d);
  check(sub(K(U),K([0n,d,d,0n])).every(x=>x===0n));
  const D=[a,0n,0n,d];
  check(mid(D,K(U),K(U))===mid(D,F(U),U));
}
const sinc=x=>x===0?1:Math.sin(x)/x;
for(const m of [5,6,8,12])for(let j=-50;j<=50;j++){
 const x=j/10, g=x*sinc(x/(4*m))**m;
 check(Math.abs(g*g-x*x*sinc(x/(4*m))**(2*m))<1e-11);
 check(Math.abs(g-x*sinc(-x/(4*m))**m)<1e-11);
}
console.log(n+' checks: exact matrix fixtures and labeled scalar smoke checks');
