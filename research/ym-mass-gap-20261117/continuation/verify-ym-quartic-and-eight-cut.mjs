import assert from 'node:assert/strict';
let count=0;
function ok(x){assert.ok(x);count++}
for(let n=16;n<=480;n++) {
 const K=Math.floor(n/4), k=K-((n-K)%2), delta=Math.floor(K/2)+1, h=n-k-delta;
 ok(h>0);ok(5*delta<=n+1);ok(2*(n-k)/2>=4*delta);
 let bound=0;
 for(let ell=k;ell>=0;ell-=2) {
  const d=(3*n-ell)/2-3*delta, half=(n+k)/2, M=n-ell-4*delta;
  const u=half-2*delta-M, p=(n-ell)/2-2*delta;
  ok(d<=2*h-2);
  ok(2*d===2*(n-delta)+M);
  ok(u-p===(k+3*ell)/2-n+4*delta);
  ok(u-p<=4-3*(k-ell)/2);
  bound+=Math.max(0,u-p+1)*(ell+1);
 } 
 ok(bound<=7*(n+1));
}
for(let h=1;h<=72;h++)for(let s=0;s<=2*h-2;s++){
 const x=Math.min(s,h-1);ok(x>=0&&x<h&&s-x<h);
}
for(let d=2;d<=25;d++){
 // Exact fixture for near-collinear signed masses; W may oppose or align.
 const D=BigInt(d)**4n, J=[D,0n], W=[-1n,1n], Q=J.map((j,i)=>j+W[i]);
 const norm=v=>v.reduce((s,x)=>s+x*x,0n);
 const x=norm(Q)-norm(J);ok((x<0n?-x:x)<=4n*D);
 const inner=Q[0]*J[0];
 ok(norm(Q)*norm(J)-inner**2n===norm(J));
}
console.log(count+" exact cutoff, support, and mass assertions passed.");