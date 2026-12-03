import assert from 'node:assert/strict';
const I=[1,0,0,0],p=([a,x,y,z],[b,X,Y,Z])=>[a*b-x*X-y*Y-z*Z,a*X+b*x+y*Z-z*Y,a*Y+b*y+z*X-x*Z,a*Z+b*z+x*Y-y*X],adj=([a,...w])=>[a,...w.map(x=>-x)];
const Q=Array.from({length:8},(_,i)=>[0,1,2,3].map((j)=>i%4===j?(i<4?1:-1):0));
const forest=[[0,1],[0,2],[2,3],[4,5]],counts=new Map();
for(let k=0;k<8**4;k++){
 let t=k;const g=[I,I,I,I,I,I];for(const i of [1,2,3,5]){g[i]=Q[t%8];t=Math.floor(t/8);}
 const key=forest.map(([x,y],i)=>p(p(g[x],Q[(i*3+1)%8]),adj(g[y])).join(',')).join('|');
 counts.set(key,(counts.get(key)||0)+1);
}
assert.equal(counts.size,8**4);
let n=0;for(const s of counts.values()){assert.equal(s,1);n++;}
for(const R of [2,3,4,5,6,7,8]){
 const E=Array.from({length:R},(_,i)=>[i,(i+1)%R]);
 for(let k=1;k<(1<<R)-1;k++){
  const deg=Array(R).fill(0);for(let i=0;i<R;i++)if(k&(1<<i)){deg[E[i][0]]++;deg[E[i][1]]++;}
  assert.ok(deg.includes(1));n++;
 }
}
console.log(n+" conditional forest fiber and cycle-support checks passed");
