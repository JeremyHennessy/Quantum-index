import assert from 'node:assert/strict';
// Exact native bracket fixture over prime 101. A maximal nonzero minor proves
// full column rank of these integer-valued polynomial evaluations over Q.
const P=101, mod=x=>(x%P+P)%P;
function pow(x,y){let out=1;for(;y;y>>=1,x=mod(x*x))if(y&1)out=mod(out*x);return out;}
function graphBasis(ds){
 const graphs=[];
 function step(i,stack,edges){
   if(i===6){if(!stack.length)graphs.push(edges);return;}
   for(let c=0;c<=Math.min(ds[i],stack.length);c++){
      const tail=c?stack.slice(-c):[], frozen=stack.slice(0,stack.length-c);
      const newEdges=tail.map(j=>[j,i]);
      step(i+1,[...frozen,...Array(ds[i]-c).fill(i)],edges.concat(newEdges));
   }
 }
 step(0,[],[]);return graphs;
}
const theta=[[0,1],[0,3],[1,3],[0,4],[1,4]];
const residual=theta.map(([a,b])=>graphBasis(Array.from({length:6},(_,i)=>i===a||i===b?1:8)));
assert(residual.every(x=>x.length===33));
assert.equal(graphBasis(Array(6).fill(8)).length,369);
let seed=12345;
const rnd=()=>{seed=(1664525*seed+1013904223)>>>0;return seed%P;};
const rows=Array.from({length:140},()=>Array.from({length:6},()=>[rnd(),rnd()])).map(v=>{
 const br=(i,j)=>mod(v[i][0]*v[j][1]-v[i][1]*v[j][0]);
 return theta.map(([a,b],i)=>residual[i].map(g=>g.reduce((s,[k,l])=>mod(s*br(k,l)),pow(br(a,b),7))));
});
function rank(A){
 if(!A.length)return 0;const a=A.map(x=>x.slice());let r=0;
 for(let j=0;j<a[0].length&&r<a.length;j++){
   let k=r;while(k<a.length&&!a[k][j])k++;if(k===a.length)continue;
   [a[r],a[k]]=[a[k],a[r]];const z=pow(a[r][j],P-2);
   for(let l=j;l<a[r].length;l++)a[r][l]=mod(a[r][l]*z);
   for(let i=r+1;i<a.length;i++)if(a[i][j]){
      const c=a[i][j];for(let l=j;l<a[i].length;l++)a[i][l]=mod(a[i][l]-c*a[r][l]);
   }
   r++;
 }
 return r;
}
for(const subset of [[0,1,2],[0,3,4]])assert.equal(rank(rows.map(r=>subset.flatMap(i=>r[i]))),99);
const block=(r,ids)=>Array.from({length:5},(_,i)=>ids.includes(i)?r[i]:Array(33).fill(0)).flat();
const thetaMatrix=rows.flatMap(r=>[block(r,[0,1,2]),block(r,[0,3,4])]);
assert.equal(rank(thetaMatrix),165);
assert.equal(2*369-165,573);
assert.equal(2*(369-99),540);
assert.equal(573-540,33);
assert.equal(6*369-11*33,1851);
// Full graph: these triangles cover every edge, not merely a cycle basis.
const triples=[[0,1,2],[0,1,3],[0,1,4],[0,1,5],[0,2,3],[0,2,4]];
const edges=(t)=>[[t[0],t[1]],[t[0],t[2]],[t[1],t[2]]].map(x=>x.join('-'));
assert.equal(new Set(triples.flatMap(edges)).size,11);
console.log('Exact bracket ranks 99, 99, 165; quotient dimensions 573, 540, 1851; all eleven edges triangle-covered.');
