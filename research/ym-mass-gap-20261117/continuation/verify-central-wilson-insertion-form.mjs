import assert from 'node:assert/strict';
const add=(A,B)=>A.map((x,i)=>x+B[i]),sc=(A,c)=>A.map(x=>c*x),mm=([a,b,c,d],[e,f,g,h])=>[a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h],tr=A=>A[0]+A[3];
const E=[.5,.5,.5,.5],O=[.5,-.5,-.5,.5],D=[1,0,0,-1];
let n=0;
for(let j=1;j<=256;j++){
 const l=Math.exp(-j/29),x=.005+(j%7)*.008,K=add(E,sc(O,l)),V=sc(mm(mm(D,K),D),x),G=add(E,sc(O,Math.sqrt(l)));
 assert.ok(Math.abs(tr(mm(mm(O,V),O))-x)<1e-13);n++;
 assert.ok(Math.abs(tr(mm(mm(O,K),O))-l)<1e-13);n++;
 assert.ok(Math.abs(tr(mm(mm(G,G),O))-l)<1e-13);n++;
 assert.ok(V.every((v,i)=>Math.abs(v)<=x*K[i]+1e-14));n++;
 const N=add(sc(E,Math.sin(j)),sc(O,Math.cos(j))),ordinary=tr(mm(N,N)),buffer=tr(mm(mm(N,K),N));
 const v=tr(mm(mm(N,V),N));
 assert.ok(Math.abs(v)<=x*ordinary+1e-13);n++;
 assert.ok(buffer<=ordinary+1e-13);n++;
}
console.log(n+" central insertion, same-period amplification and transfer-bound checks passed");
