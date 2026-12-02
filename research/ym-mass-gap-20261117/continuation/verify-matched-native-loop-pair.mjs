import assert from 'node:assert/strict';
const I=[1,0,0,0],mul=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...z])=>[a,...z.map(x=>-x)];
const chi=q=>4*q[0]**2-1;
const one=(t,k)=>[Math.cos(t),...Array.from({length:3},(_,i)=>i===k%3?Math.sin(t)*(k>=3?-1:1):0)];
let tests=0;
for(let j=1;j<=64;j++){
 const n=2+j%3,arr=Array.from({length:n},(_,k)=>({q:one(.16*j+.4*k,(j+2*k)%6),a:.11+.014*(j%17)+.02*k,b:.08+.016*((j+3)%11)+.018*k,rev:(j+k)%3===0,sign:(j+k)%5===0?-1:1}));
 let Q=I,alpha=1,gamma=1,s=1,t=1,meanA=1,meanB=1,pair=0,delta=0,selfA=0,selfB=0,l=0;
 for(const v of arr){
  const a=Math.cos(v.a),b=Math.cos(v.b),c=Math.cos(v.a-v.sign*v.b);
  Q=mul(Q,v.rev?adj(v.q):v.q);alpha*=c;gamma*=(4*a*b-c)/3;s*=(4*a*a-1)/3;t*=(4*b*b-1)/3;meanA*=a;meanB*=b;
 }
 for(let e=0;e<6**n;e++){
  let A=I,B=I,k=e;
  for(const v of arr){
   let X=mul(one(v.a,k%6),v.q),Y=mul(one(v.sign*v.b,k%6),v.q);
   A=mul(A,v.rev?adj(X):X);B=mul(B,v.rev?adj(Y):Y);k=Math.floor(k/6);
  }
  pair+=A[0]*B[0];delta+=2*(1-mul(A,adj(B))[0]);selfA+=A[0]**2;selfB+=B[0]**2;l++;
 }
 assert.ok(Math.abs(pair/l-(alpha+chi(Q)*gamma)/4)<1e-12);tests++;
 assert.ok(Math.abs(delta/l-2*(1-alpha))<1e-12);tests++;
 assert.ok(Math.abs(selfA/l-(1+chi(Q)*s)/4)<1e-12);tests++;
 assert.ok(Math.abs(selfB/l-(1+chi(Q)*t)/4)<1e-12);tests++;
}
console.log(tests+" SU2 mixed-character, relative-product and reversed-edge checks passed");
