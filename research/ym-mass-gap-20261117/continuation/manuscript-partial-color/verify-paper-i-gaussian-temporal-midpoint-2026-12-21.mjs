import assert from "node:assert/strict";
let checks=0;
function near(a,b){assert(Math.abs(a-b)<2e-9*(1+Math.abs(b)),[a,b]);checks++}
function eq(a,b){assert.equal(a,b);checks++}
function yes(a){assert(a);checks++}
const h=[[-Math.sqrt(3),1/6],[0,2/3],[Math.sqrt(3),1/6]];
const cube=h.flatMap(a=>h.flatMap(b=>h.flatMap(c=>h.map(d=>[[a[0],b[0],c[0],d[0]],a[1]*b[1]*c[1]*d[1]]))));
for(const beta of [1,2,5,17,31,100])for(let j=0;j<=80;j++){
 const t=j/40-1,u=[1,0,0,0],v=[t,Math.sqrt(1-t*t),0,0],m=u.map((x,i)=>Math.sqrt(beta)*(x+v[i]));
 let first=0,second=0,den=0;
 for(const [x,w] of cube){const Y=(4+4*beta-x.reduce((a,g,i)=>a+(m[i]+g)**2,0))/2;first+=w*Y;second+=w*Y*Y;den+=w;}
 near(den,1);near(first,beta*(1-t));near(second-first**2,2+2*beta*(1+t));
}
const dot=(x,y)=>x.reduce((a,v,i)=>a+v*y[i],0n),transpose=A=>A[0].map((_,i)=>A.map(r=>r[i]));
const mul=(A,B)=>{const T=transpose(B);return A.map(r=>T.map(c=>dot(r,c)));};
const trace=A=>A.reduce((a,r,i)=>a+r[i],0n),pow=(A,p)=>{let X=A;while(--p)X=mul(X,A);return X;};
const diag=q=>q.map((v,i)=>q.map((w,j)=>i===j?v:0n));
for(let seed=1;seed<=350;seed++){
 const R=Array.from({length:4},(_,i)=>Array.from({length:3},(_,j)=>BigInt((seed*(i+2)*(j+3)+i+2*j+seed%17)%21-10)));
 const m=[-1n,3n,-2n,0n].map((x,i)=>x*BigInt(1+(seed+i)%7)),D=m.map(x=>x<0n?-x:x);
 const U=mul(mul(transpose(R),diag(D)),R),V=mul(mul(transpose(R),diag(m)),R),B=mul(R,transpose(R));
 for(let s=1;s<=8;s++){
  const L=trace(pow(U,s)),rhs=trace(mul(diag(D.map(x=>x**BigInt(s))),pow(B,s)));
  yes(L<=rhs);
  if(s%2===0)yes(trace(pow(V,s))<=L);
  if(s===1)eq(L,rhs);
 }
}
console.log(JSON.stringify({checks}));
