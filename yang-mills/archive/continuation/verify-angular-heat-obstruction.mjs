import assert from 'node:assert/strict';
let seed=83531, angular=0,budgets=0;
const r=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2**32;};
const norm=x=>Math.hypot(...x);
const mul=([a,b,c,d],[x,y,z,w])=>[a*x-b*y-c*z-d*w,a*y+b*x+c*w-d*z,a*z-b*w+c*x+d*y,a*w+b*z-c*y+d*x];
for(const beta of [1,2,5,10,100,1e3,1e4,1e6])for(let i=0;i<1500;i++){
 const b=Math.sqrt(beta),I=[1,0,0,0];let U=I,A=0;
 for(let j=0;j<4;j++){
   const xi=I.map(()=>12*(r()-0.5)); if(i%13===0)xi[0]-=2*b;
   const X=xi.map((x,k)=>x+2*b*I[k]);const W=X.map(x=>x/norm(X));
   assert(norm(W.map((x,k)=>x-I[k]))<=norm(xi)/b+1e-12);
   U=mul(U,j<2?W:W.map((x,k)=>k?-x:x));A+=norm(xi);
 }
 assert(1-U[0] <= A*A/(2*beta)+1e-12);
 angular++;
}
for(const s of [0.1,0.3,0.7,1.1])for(const exponent of [0.2,1,2,3,7,10,50])for(let j=2;j<=20;j++){
 const loga=-j,beta=-s*loga,C=Math.sqrt(8*(exponent+5)/s);
 // Includes O(a^-3) marked links, O(a^-1) steps, and constant 16.
 const logprice=Math.log(16)-4*loga-C*C*beta/8;
 assert(logprice<=Math.log(16)+exponent*loga);
 assert(1/((2+C)**2*beta)>0);
 budgets++;
}
console.log({quaternionGeometry:angular,denseBudgetMargins:budgets});
