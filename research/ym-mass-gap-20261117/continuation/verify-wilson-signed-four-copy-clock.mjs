// Node >=18; finite arithmetic controls for original-period Wilson source debits.
// No Monte Carlo, no selected-stress coefficients, and no continuum claim.
import assert from 'node:assert/strict';
const add=(x,y)=>[x[0]+y[0],x[1]+y[1]], neg=x=>[-x[0],-x[1]];
const mul=(x,y)=>[x[0]*y[0]-x[1]*y[1],x[0]*y[1]+x[1]*y[0]];
const conj=x=>[x[0],-x[1]], abs=x=>Math.hypot(...x);
const matrix=vals=>vals.map(x=>Array.isArray(x)?x:[x,0]);
const prod=(A,B)=>[0,1,2,3].map(i=>add(mul(A[i&2],B[i&1]),mul(A[(i&2)+1],B[(i&1)+2])));
const adj=A=>[A[0],A[2],A[1],A[3]].map(conj);
const tr=A=>add(A[0],A[3]);
const scale=(a,A)=>A.map(z=>[a*z[0],a*z[1]]);
const heat=(s,h)=>matrix([Math.exp(-s*h[0]),0,0,Math.exp(-s*h[1])]);
const rot=(u,h,A)=>A.map((z,i)=>{const v=u*(h[i>>1]-h[i&1]);return mul([Math.cos(v),Math.sin(v)],z);});
const gram=A=>prod(adj(A),A);
function sp(A,p){
  const G=gram(A), t=tr(G)[0];
  const disc=Math.hypot(G[0][0]-G[3][0],2*abs(G[1]));
  // det(A*A)=|det(A)|^2, giving a stable small eigenvalue.
  const x=(t+disc)/2, det=abs(add(mul(A[0],A[3]),neg(mul(A[1],A[2]))));
  const y=x===0?0:(det*det)/x;
  return (x**(p/2)+y**(p/2))**(1/p);
}
const le=(x,y)=>assert(x<=y*(1+1e-10)+1e-13, String(x)+' > '+String(y));
const eq=(x,y)=>{le(x,y);le(y,x);};
let geometries=0, traceDebits=0, altChecks=0, interpolation=0, signedEven=0, rare=0;
// Independent direct 2x2 trace products: both signed source orientations and complex real-time phases.
for(let i=0;i<96;i++){
  const B=24, s=5+i%7, r=12-s-1, d=Math.min(s,r)/3;
  if(r<1)continue;
  const p=B/d, q=1/(.5-1/p), h=[.025*(i%3),.21+.037*(i%9)];
  const Z=tr(heat(B,h))[0];
  const F=matrix([1-(i%7)/3,[.15,.33],[-.4,.19],.3]);
  const G=matrix([-.42,[.41,.09],[.15,.23],.48]);
  const a1=rot(.7+i*.13,h,F), a2=rot(-.9+i*.07,h,G);
  // Several different signs, but W is always a real-spectrum Hermitian tilt.
  const W=rot(.15*i,h,matrix([.2,-.09,-.09,-.43]));
  const source=(l,M,m)=>prod(prod(heat(l,h),M),heat(m,h));
  const A=scale(Z**(-.5),source(s,a1,r));
  const C=scale(Z**(-.5),source(s,a2,r));
  const WP=scale(Z**(-1/p),prod(W,heat(d,h)));
  const L=scale(Z**(-1/q),source(s-d,a2,r));
  const R=scale(Z**(-1/q),source(r-d,adj(a1),s));
  const t1=tr(prod(prod(W,C),adj(A)));
  const t2=tr(prod(prod(W,adj(A)),C));
  le(abs(add(t1,neg(tr(prod(prod(WP,L),adj(A)))))),0);
  le(abs(add(t2,neg(tr(prod(prod(WP,R),C))))),0);
  le(abs(t1),sp(WP,p)*sp(L,q)*sp(A,2));
  le(abs(t2),sp(WP,p)*sp(R,q)*sp(C,2));
  traceDebits+=2;
  // Explicit spectral functional calculus of W, independent of singular values of WQ_d.
  const c=(W[0][0]+W[3][0])/2, f=Math.hypot((W[0][0]-W[3][0])/2,abs(W[1]));
  const lam1=c+f,lam2=c-f;
  const P=W.map((v,j)=>scale(1/(2*f),[add(v,[j===0||j===3?-lam2:0,0])])[0]);
  const moment=[0,3].reduce((m,j)=>m+((Math.abs(lam1)**p)*P[j][0]+(Math.abs(lam2)**p)*(1-P[j][0]))*Math.exp(-B*h[j===0?0:1]),0);
  le(sp(WP,p),(moment/Z)**(1/p)); altChecks++;
  const x=s-d,y=r,t=4*d/B;
  const x2=x*(B/2-1)/(x+y), y2=y*(B/2-1)/(x+y);
  const x4=x*(B/4-1)/(x+y), y4=y*(B/4-1)/(x+y);
  const norm=(j,z,w)=>sp(source(z,a2,w),j)/Z**(1/j);
  le(sp(L,q),norm(2,x2,y2)**(1-t)*norm(4,x4,y4)**t);
  for(const j of [2,4]){
    const l=j===2?x2:x4, g=j===2?y2:y4, k=Math.floor(l);
    const t=l-k, total=l+g;
    if(t>0)le(norm(j,l,g),norm(j,k,total-k)**(1-t)*norm(j,k+1,total-k-1)**t);
    const PP=source(l,a2,g), X=gram(PP);
    eq(norm(j,l,g)**j,tr(j===2?X:prod(X,X))[0]/Z);
    signedEven++;
  }
  interpolation+=3;
}
// Exact integral ticks and guard arithmetic. All comparisons use integer cross products.
for(let N=64;N<=256;N+=4)for(let core=1;core<=N/8;core+=2)
for(let rho=16;rho*2+core<=N/2;rho+=4)for(let d=1;d<=rho/2;d+=2){
  const u=rho-d,v=N/2-core-rho,L=u+v;
  for(const j of [2,4]){
    const M=N/j-core;
    const floorU=Math.floor(u*M/L), floorV=Math.floor(v*M/L);
    assert(16*floorU>=rho && 16*floorV>=rho);
    assert.equal((N-4*d)*(N/2-core)+4*d*(N/4-core),N*L);
    geometries++;
  }
}
// Absolute common energy can diverge while its true transition difference tends to zero.
// Both original HS packets are public unit rank-one controls; source itself is not uniformly bounded.
for(const M of [2,4,8,16,32,64])for(const k of [1,4,16,64]){
  const d=.25,B=2,eps=1/k,E=M+eps,Z=1+Math.exp(-B*M)+Math.exp(-B*E);
  const p=B/d,q=1/(.5-1/p);
  const clock=1/Z, Wnorm=Math.exp(-d*E)/Z**(1/p);
  const hot=Math.exp(d*E)/Z**(1/q), old=1/Math.sqrt(Z);
  eq(Wnorm*hot*old,clock);
  assert(clock>0.96 && Wnorm<old && eps<=1);
  rare++;
}
console.log(JSON.stringify({geometries,traceDebits,altChecks,interpolation,signedEven,rare}));
