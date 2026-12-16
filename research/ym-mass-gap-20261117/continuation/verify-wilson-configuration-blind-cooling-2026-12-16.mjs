// Integer spectral cross-check. Run: node verify-wilson-configuration-blind-cooling-2026-12-16.mjs
import assert from 'node:assert/strict';
let checks=0,pairs=0;
for(let d=4;d<=48;d++){
 const e=(m,n)=>d*(m*m+n*n+(m+n)**2)+n*n;
 const uv=(u,v)=>d*(3*u*u+v*v)/2+(u-v)**2/4;
 let low=[];
 for(let m=-2*d;m<=2*d;m++) for(let n=-2*d;n<=2*d;n++){
   const a=e(m,n), b=e(m+1,n-1), diff=b-a;
   assert.equal(a,uv(m+n,m-n));
   assert.equal(diff,2*d*(m-n+1)+1-2*n);
   assert.ok((m===0&&n===0)?a===0:a>=2*d);
   checks+=3;
   if(Math.abs(diff)>=1&&Math.abs(diff)<=2){
     pairs++;
     if(m-n+1===0) low.push([m,n,m+1,n-1]);
     else assert.ok(Math.min(a,b)>=d*(d/2-1)**2);
   }
 }
 assert.deepEqual(low,[[-1,0,0,-1],[0,1,1,0]]);
 assert.equal(e(1,-1),2*d+1);
 checks+=2;
 // A discrete character quadrature independently reconstructs the two 1/2 transitions.
 const M=13;
 for(const [m,n,mp,np] of [...low,[0,0,1,0]]){
   let re=0,im=0;
   for(let i=0;i<M;i++)for(let j=0;j<M;j++){
     const x=2*Math.PI*i/M,y=2*Math.PI*j/M;
     const theta=(m-mp)*x+(n-np)*y;
     re+=Math.cos(x-y)*Math.cos(theta)/M**2;
     im+=Math.cos(x-y)*Math.sin(theta)/M**2;
   }
   assert.ok(Math.abs(re-(n!==np?0.5:0))<1e-14 && Math.abs(im)<1e-14);
   checks++;
 }
}
console.log(JSON.stringify({checks,pairs,range:'1/48 through 1/4, up to two denominator lengths per electric index'}));
