import assert from 'node:assert/strict';
let checks=0;
function ok(x){assert.ok(x);checks++}
const edges=[[1,3],[1,2],[2,4],[4,5]];
for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){
 const shared=edges[i].filter(x=>edges[j].includes(x));
 ok(shared.length===(j===i+1?1:0));
 if(!shared.length)ok([1,2,3,4,5].filter(x=>!edges[i].includes(x)&&!edges[j].includes(x)).length===1);
}
const slack=[4,1,2,-1,0,1,-2,-1];
for(let n=16;n<=450;n++){
 const K=Math.floor(n/4),delta=Math.floor(K/2)+1,k=K-((n-K)%2),h=n-k-delta;
 ok(2*k+4*delta-n===slack[n%8]);
 let g=0;
 for(let ell=k;ell>=0;ell-=2){
  const D=(3*n-ell)/2-3*delta,m=n-ell-4*delta,U=(n+k)/2-2*delta-m,power=(n-ell)/2-2*delta;
  ok(D<=2*h-2);
  ok(m<=h-1);
  ok(2*D===2*(n-delta)+m);
  ok(U-power===slack[n%8]-3*(k-ell)/2);
  g+=Math.max(0,U-power+1)*(ell+1);
 }
 ok(3*g<=21*(n+1));
 if([3,6,7].includes(n%8))ok(g===0);
}
for(let h=2;h<=50;h++)for(let a=0;a<=2*h-3;a++)for(let b=0;b<=2*h-3-a;b++){
 const c=2*h-3-a-b;
 ok([a,b,c].filter(x=>x>=h-1).length<=1);
}
console.log(checks+" exact path, cap, derivative-support and rank-budget assertions passed.");