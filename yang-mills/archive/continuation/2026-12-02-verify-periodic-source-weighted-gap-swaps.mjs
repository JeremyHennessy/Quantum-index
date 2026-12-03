import assert from "node:assert/strict";

const sum = xs => xs.reduce((a,b)=>a+b,0);
const norm = A => { const s=sum(A.flat()); return A.map(row=>row.map(x=>x/s)); };
const cols = A=>A[0].map((_,j)=>A.map(row=>row[j]));
const close=(x,y,tol=2e-11)=>assert.ok(Math.abs(x-y)<tol, [x,y]);
function analyze(J,h,g) {
  const nx=h.length, ny=g.length, px=J.map(sum), py=cols(J).map(sum);
  const mh=sum(h.map((v,i)=>v*px[i])), mg=sum(g.map((v,j)=>v*py[j]));
  const vh=sum(h.map((v,i)=>(v-mh)**2*px[i])), vg=sum(g.map((v,j)=>(v-mg)**2*py[j]));
  const cov=sum(J.flatMap((row,i)=>row.map((v,j)=>v*(h[i]-mh)*(g[j]-mg))));
  let det=0, wh=0, wg=0;
  for(let i=0;i<nx;i++)for(let k=0;k<nx;k++)for(let j=0;j<ny;j++)for(let l=0;l<ny;l++){
    const d=J[i][j]*J[k][l]-J[i][l]*J[k][j];
    const x=h[i]-h[k], y=g[j]-g[l];
    det+=x*y*d/4; wh+=x*x*Math.abs(d)/4; wg+=y*y*Math.abs(d)/4;
  }
  close(cov,det);
  assert.ok(Math.abs(cov)<=Math.sqrt(wh*wg)+1e-11);
  assert.ok(wh<=vh+1e-11 && wg<=vg+1e-11);
  return {cov,wh,wg,vh,vg};
}
let seed=1024312;
const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
for(let t=0;t<600;t++) {
  const n=2+t%4, m=2+(t>>2)%4;
  const h=Array.from({length:n},()=>4*rand()-2), g=Array.from({length:m},()=>4*rand()-2);
  // Each state stands for a pair of endpoints. Independent positive window and gap factors.
  const wx=h.map(()=>.01+rand()), wy=g.map(()=>.01+rand());
  const d=h.map(()=>g.map(()=>.01+rand())), e=g.map(()=>h.map(()=>.01+rand()));
  const J=norm(h.map((_,i)=>g.map((_,j)=>wx[i]*wy[j]*d[i][j]*e[j][i])));
  const eta=.3*rand(), D=d.map(row=>row.map(v=>v*Math.exp((2*rand()-1)*eta/2))),
    E=e.map(row=>row.map(v=>v*Math.exp((2*rand()-1)*eta/2)));
  const Q=norm(h.map((_,i)=>g.map((_,j)=>wx[i]*wy[j]*D[i][j]*E[j][i])));
  const a=analyze(J,h,g), b=analyze(Q,h,g), eps=Math.expm1(2*eta);
  assert.ok(Math.abs(a.cov-b.cov)<=(eps+eps*eps)*Math.sqrt(a.vh*a.vg)+1e-11);
  assert.ok(Math.abs(a.wh-b.wh)<=Math.expm1(4*eta)*a.vh+1e-11);
  assert.ok(Math.abs(a.wg-b.wg)<=Math.expm1(4*eta)*a.vg+1e-11);
  for(let i=1;i<n;i++)for(let j=1;j<m;j++){
    const c=T=>Math.log(T[i][j]*T[0][0]/(T[i][0]*T[0][j]));
    close(c(J),c(d)+c(cols(e)));
    assert.ok(Math.abs(c(J)-c(Q))<=4*eta+1e-11);
  }
}
// Rare stationary state with exactly persistent source covariance at arbitrary rarity.
for(const p of [1e-2,1e-4,1e-8,1e-12]){
  const pi=[1-p,p], u=[-Math.sqrt(p/(1-p)),Math.sqrt((1-p)/p)];
  for(const rho of [.1,.5,.95]){
    const J=pi.map((v,i)=>pi.map((w,j)=>v*w*(1+rho*u[i]*u[j])));
    const z=analyze(J,u,u);
    close(z.cov,rho); close(z.wh,rho);
    assert.ok(sum(J.flatMap((row,i)=>row.map((v,j)=>Math.abs(v-pi[i]*pi[j]))))/2 <= 2*p);
  }
}
console.log("PASS: 600 signed periodic strip controls, 12 rare-source sharpness cases");
