import assert from 'node:assert/strict';
let seed=11942726;
const r=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2**32);
const q=()=>{let z=[r()-.5,r()-.5,r()-.5,r()-.5];let l=Math.hypot(...z);return z.map(x=>x/l);};
const p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X];
const t=([x,...v])=>[x,...v.map(y=>-y)],I=[1,0,0,0],d=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]));
const act=(h,u,k)=>p(p(h,u),t(k));
const edges=[[0,1],[1,2],[2,3],[3,0],[0,2]],tol=1e-12;
let n=0;
for(let i=0;i<512;i++){
 const Q=edges.map(q),V=edges.map(q),g=Array.from({length:4},q),W=edges.map(q);
 const R=[I],S=[I],h=[g[0]];
 for(let j=0;j<3;j++){R.push(p(R[j],Q[j]));S.push(p(S[j],V[j]));h.push(p(p(t(R[j+1]),h[0]),S[j+1]));}
 for(let j=0;j<edges.length;j++){
  const [x,y]=edges[j],z=act(h[x],V[j],h[y]),H=p(p(R[x],Q[j]),t(R[y])),J=p(p(S[x],V[j]),t(S[y]));
  assert.ok(Math.abs(d(Q[j],z)-d(H,act(h[0],J,h[0])))<tol);n++;
  if(j<3){assert.ok(d(Q[j],z)<tol);n++;}
  const a=act(g[x],p(W[j],Q[j]),g[y]),b=p(act(g[x],W[j],g[x]),act(g[x],Q[j],g[y]));
  assert.ok(d(a,b)<tol);n++;
 }
}
console.log(n+" compact gauge, tree-holonomy and conjugated-noise checks passed");
