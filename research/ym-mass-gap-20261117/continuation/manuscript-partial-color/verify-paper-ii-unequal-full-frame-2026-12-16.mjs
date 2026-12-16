import assert from 'node:assert/strict';
let checks=0;
for(let n=8;n<=160;n++){
 const q=Math.floor(n/8);
 for(let d=0;d<=q;d++)for(let e=0;e<=q;e++){
  const M=[n,n+2*d,n+2*e],l=M.map(x=>Math.sqrt((x/n)**2-1/9));
  const c=(l[2]**2-l[0]**2-l[1]**2)/(2*l[0]*l[1]),s=Math.sqrt(1-c*c);
  const U=[[l[0],0,1/3],[l[1]*c,l[1]*s,1/3],[-l[0]-l[1]*c,-l[1]*s,1/3]];
  for(let i=0;i<3;i++){assert.ok(Math.abs(U[i].reduce((a,v)=>a+v*v,0)-(M[i]/n)**2)<1e-13);checks++;}
  assert.ok(Math.abs(U.reduce((a,v)=>a+v[0],0))<1e-14 && Math.abs(U.reduce((a,v)=>a+v[1],0))<1e-14);
  assert.ok(n+n+2*d<=5*n/2 && n+n+2*e<=5*n/2);checks+=2;
 }
 let j=q+1,log=0;
 for(let i=0;i<j;i++)log+=Math.log((n-i)/(n+i+1));
 const f=x=>(1-x)*Math.log1p(-x)+(1+x)*Math.log1p(x);
 assert.ok(log+n*f(1/8)<1);checks++;
}
for(let n=8;n<=48;n++){
 let q=Math.floor(n/8);
 for(const k of [n,n+2*q]){
  // Integer spinor numerators: axial direction is n/(3k).
  const p=BigInt(3*k+n), den=BigInt(6*k);
  for(const isDown of [false,true]){
   let coeff=[1n],a=1;
   for(const [N,P,Q] of [[k,p,den],[n,isDown?0n:2n,3n]]) for(let j=0;j<N;j++){
    coeff=Array.from({length:coeff.length+1},(_,i)=>(Q-P)*(coeff[i]||0n)+P*(coeff[i-1]||0n));a*=Number(Q);
   }
   const m=(k+n)/2,prob=coeff.slice(m-q,m+q+1).reduce((v,x)=>v+x,0n);
   assert.ok(Number(prob)/a<=Math.exp(-5*n/144)*(1+1e-12));checks++;
  }
 }
}
console.log({checks});
