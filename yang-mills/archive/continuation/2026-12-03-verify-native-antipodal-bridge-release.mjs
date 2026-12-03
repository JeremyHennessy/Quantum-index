import assert from 'node:assert/strict';
let checks=0;
const kernel=p=>[[1-p,p],[p,1-p]];
const power=(p,n,x,y)=>x===y?(1+(1-2*p)**n)/2:(1-(1-2*p)**n)/2;
for(let j=1;j<=12;j++)for(let k=4;k<=30;k+=2){
 const p=j/50,beta=.5*Math.log((1-p)/p),N=k,Q=N/2;const Z=2*power(p,N,0,0);
 const G=(w,q)=>1+2*w-4*q,F=(w,q)=>2-w+q;
 const fk=(H,l,w,x)=>[0,1].reduce((s,q)=>s+power(p,Q-l,x,q)*power(p,N-Q,q,w)*H(w,q),0)/power(p,N-l,x,w);
 const m=(l,w,x)=>power(p,l,w,x)*power(p,N-l,x,w)/Z;
 const norm=(H,l)=>[0,1].flatMap(w=>[0,1].map(x=>m(l,w,x)*fk(H,l,w,x)**2)).reduce((x,y)=>x+y,0);
 const residual=(H,l)=>[0,1].flatMap(w=>[0,1].map(x=>m(l,w,x)*(fk(H,l,w,x)-fk(H,0,w,w))**2)).reduce((x,y)=>x+y,0);
 let sf=0,sg=0,cross=0;
 for(let l=2;l<Q;l++){
   const rf=residual(F,l),rg=residual(G,l); sf+=rf; sg+=rg;
   cross+=Math.abs([0,1].flatMap(w=>[0,1].map(x=>m(l,w,x)*(fk(F,l,w,x)-fk(F,0,w,w))*(fk(G,l,w,x)-fk(G,0,w,w)))).reduce((x,y)=>x+y,0));
   assert.ok(rf<=Math.cosh(beta)**2*(norm(F,l)-norm(F,l-1))+1e-9);
   assert.ok(rg<=Math.cosh(beta)**2*(norm(G,l)-norm(G,l-1))+1e-9);
   checks+=2;
 }
 assert.ok(sf<=Math.cosh(beta)**2*norm(F,Q)+1e-9 && sg<=Math.cosh(beta)**2*norm(G,Q)+1e-9); assert.ok(cross<=Math.cosh(beta)**2*Math.sqrt(norm(F,Q)*norm(G,Q))+1e-9); checks+=2;
}
console.log(checks);
