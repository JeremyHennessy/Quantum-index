import assert from 'node:assert/strict';
// Quaternion reflection in an axial bottom-and-vertical spanning tree.
const conj=([a,b,c,d])=>[a,-b,-c,-d];
const mul=([a,b,c,d],[e,f,g,h])=>[a*e-b*f-c*g-d*h,a*f+b*e+c*h-d*g,a*g-b*h+c*e+d*f,a*h+b*g-c*f+d*e];
const exp=(a,b,c)=>{const t=Math.hypot(a,b,c),u=t?Math.sin(t)/t:1;return [Math.cos(t),a*u,b*u,c*u]};
let reflect=0;
for(let k=1;k<=128;k++){
 const g=exp(Math.sin(k),Math.cos(2*k),Math.sin(3*k));
 const F=Array.from({length:4},(_,i)=>exp(Math.sin(k+i),Math.cos(k-2*i),Math.sin(k*i)));
 const a=F.map(x=>mul(mul(g,x),conj(g)));
 const b=[...a].reverse().map(conj);
 for(let i=0;i<4;i++){
  const expected=mul(mul(g,conj(F[3-i])),conj(g));
  assert.ok(Math.hypot(...b[i].map((v,j)=>v-expected[j]))<4e-15);
  assert.ok(Math.abs((1-b[i][0])-(1-a[3-i][0]))<4e-15);
  reflect++;
 }
}
let jet=0;
// Algebraic shape criterion: square of the traceless wedge, divided by ||K||².
// Commutator check uses rational numerators with no diagonalization.
for(let a=-4;a<=4;a++)for(let b=-4;b<=4;b++)for(let u=-4;u<=4;u++)for(let v=-4;v<=4;v++){
 if(!a&&!b)continue;
 const mul2=(A,B)=>A.map((x,i)=>B[0].map((_,j)=>x[0]*B[0][j]+x[1]*B[1][j]));
 const K=[[a,b],[b,-a]],L=[[u,v],[v,-u]],kl=mul2(K,L),lk=mul2(L,K);
 const A=kl.map((x,i)=>x.map((y,j)=>y-lk[i][j]));
 assert.equal(A[0][1],2*(a*v-b*u));assert.equal(A[1][0],-A[0][1]);
 assert.equal(A.flat().reduce((x,y)=>x+y*y,0),8*(a*v-b*u)**2);
 jet++;
}
console.log({rooted_quaternion_checks:reflect,shape_commutator_checks:jet});
