import assert from 'node:assert/strict';
const mul=([a,b,c,d],[w,x,y,z])=>[a*w-b*x-c*y-d*z,a*x+b*w+c*z-d*y,a*y-b*z+c*w+d*x,a*z+b*y-c*x+d*w];
const bar=([a,b,c,d])=>[a,-b,-c,-d];
const E=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1:0));
const Q=[...E,...E.map(q=>q.map(x=>-x))], one=E[0];
const tree=[[0,1],[1,2],[1,3]],off=[[2,0],[3,0],[3,2]],edges=[...tree,...off];
let total=0,traceChecks=0;
for(let k=0;k<8;k++){
 const q=edges.map((_,i)=>Q[(k*(i+1)+i*i+3*i)%8]),g=[one];
 for(let i=0;i<tree.length;i++)g[tree[i][1]]=mul(g[tree[i][0]],q[i]);
 const seen=new Set();
 for(const a of Q)for(const b of Q)for(const c of Q){
  const V=[...q.slice(0,3),...q.slice(3).map((u,j)=>mul(u,[a,b,c][j]))];
  const W=edges.map(([x,y],j)=>mul(mul(g[x],V[j]),bar(g[y])));
  const index=W.slice(3).map(q=>q.join(",")).join("/");
  assert.ok(!seen.has(index));seen.add(index);total++;
  for(const loop of [[0,1,3],[0,2,4],[2,5,-2]]){
   const h=Z=>loop.map(i=>i<0?bar(Z[-i-1]):Z[i]).reduce(mul)[0];
   assert.equal(h(V),h(W));traceChecks++;
  }
 }
 assert.equal(seen.size,512);
}
const B=2*Math.PI,N=131072;
let val=0;
for(let j=0;j<N;j++){
 const x=(j+0.5)/N;
 let w=0;for(let n=-7;n<=7;n++)w+=Math.exp(-2*B*(x+n-0.5)**2);
 val+=w*(Math.PI**2*Math.cos(Math.PI*x)**2-4*B*Math.sin(Math.PI*x)**2)/N;
}
const u=Math.exp(-Math.PI/4);
const analytical=(Math.PI**2*(1-u)-4*B*(1+u))/4;
assert.ok(Math.abs(val-analytical)<1e-12);assert.ok(val<0);
console.log(total+" exact reduced-move bijectivity checks, "+traceChecks+" exact cycle checks. Theta Hessian: "+val+" versus "+analytical);
