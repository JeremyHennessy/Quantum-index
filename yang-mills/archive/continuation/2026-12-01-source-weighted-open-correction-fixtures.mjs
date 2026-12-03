// Dense finite positive transfer fixtures; not a simulated Wilson ensemble.
import assert from 'node:assert/strict';
const n=3,A=(f)=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>f(i,j)));
const mul=(X,Y)=>A((i,j)=>X[i].reduce((s,x,k)=>s+x*Y[k][j],0));
const plus=(X,Y,c=1)=>A((i,j)=>X[i][j]+c*Y[i][j]);
const dot=(x,y)=>x.reduce((s,q,i)=>s+q*y[i],0);
const tr=X=>X.reduce((r,row,i)=>r+row[i],0);const mv=(X,v)=>X.map(x=>dot(x,v));
let N=0;
for(let z=1;z<=512;z++){
 const eig=[1,.3+.6*Math.abs(Math.sin(2*z)),.25*Math.abs(Math.sin(3*z))+.1],pow=k=>A((i,j)=>i===j?eig[i]**k:0);
 const M=A((i,j)=>Math.sin((i+1)*(j+1)*z)/4);M[0][0]=0;
 const epL=.3*Math.abs(Math.sin(z)),epR=.35*Math.abs(Math.cos(z)),aL=Math.sqrt(1-epL**2),aR=Math.sqrt(1-epR**2);
 const L=[aL,epL,0],R=[aR,0,epR],d=z%3+1,s=z%2+1,P=17;
 const B=mul(mul(M,pow(d)),M),c=B[0][0],B2=mul(mul(pow(s),B),pow(s));
 const off=Math.hypot(B[1][0]*eig[1]**s,B[2][0]*eig[2]**s),c2=mul(mul(M,pow(2*s)),M)[0][0];
 const D=dot(L,mv(pow(d+2*s),R)), cr=aL*epR+aR*epL, q=epL*epR;
 const l=dot(L,mv(mul(mul(pow(s),M),pow(s+d)),R))/D;
 const r=dot(L,mv(mul(mul(pow(s+d),M),pow(s)),R))/D;
 const open=dot(L,mv(B2,R))/D-l*r;
 assert.ok(Math.abs(open-c)<=(cr*off+q*(1+c))/D+((cr*Math.sqrt(c2)+q)/D)**2+1e-12);
 const t=.1*Math.sin(z),At=plus(M,pow(0),t),Bt=plus(mul(mul(At,pow(d)),At),pow(d),-.04),Z=tr(pow(P));
 const H2=tr(mul(mul(mul(pow(P-2*s),At),pow(2*s)),At))/Z;
 const H4=tr(mul(mul(mul(pow(P-2*s-2*d),Bt),pow(2*s)),Bt))/Z;
 assert.ok(H2+1e-12>=c2/Z);
 assert.ok(off<=Math.sqrt(Math.max(0,H4*Z))+2*Math.abs(t)*Math.sqrt(H2*Z)+1e-12);
 N++;
}
console.log(JSON.stringify({checked:N}));
